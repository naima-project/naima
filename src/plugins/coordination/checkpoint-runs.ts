// The background runs of a checkpoint: the project's suites (the coordination option checkpointRuns, each on its host or
// here) and the verification of every formal property that is not current (on the option verifyHost), all started through
// `naima run`, read back through `naima run status`, and settled into the checkpoint record: a pass or a failure per run.
// A failed run blocks the gate through the record and files, or updates, a bug.
import {
  type CheckpointRecord,
  type CheckpointRun,
  type CheckpointRunSpec,
  checkpointTrunkRef,
  type Context,
  contextIn,
  createItem,
  gitOrNull,
  type Host,
  hostTreeLine,
  isOpen,
  type Item,
  joinProse,
  label,
  lowPriority,
  noHost,
  NOTES_HEADING,
  privateContext,
  projectHosts,
  readCheckpoints,
  readReadme,
  realExec,
  redactPrivate,
  saveProse,
  sendTipWith,
  sleepSync,
  splitProse,
  today,
  trackerFolder,
  trunk,
  updateCheckpoint,
} from "../../core/api.ts"
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { naimaHere } from "./land.ts"

export { type Exec, sendTipWith } from "../../core/api.ts"

/** How long a suite may run and stay silent, and the same for the verification of the properties. */
const SUITE = { budget: "2h", stale: "30m" }
const VERIFY = { budget: "6h", stale: "1h" }

/** The properties not current: the ones the properties gate blocks on, less those whose files are gone, which no run brings current. */
export async function notCurrentProperties(ctx: Context): Promise<Item[]> {
  const gate = ctx.registry.find<{ evaluate(c: Context): unknown }>("gates", "properties")
  if (!gate) return []
  const r = (await gate.value.evaluate(ctx)) as { blocking?: Item[]; stuck?: Item[] }
  const stuck = new Set((r.stuck ?? []).map((i) => i.slug))
  return (r.blocking ?? []).filter((i) => !stuck.has(i.slug))
}

/** Run `naima <command> <args>` here and collect what it printed. */
async function ask(ctx: Context, command: string, args: string[]): Promise<{ code: number; lines: string[] }> {
  const lines: string[] = []
  const cmd = ctx.registry.commands.get(command)
  if (!cmd) return { code: 1, lines: [`naima ${command} is not loaded: the long-work plugin provides it`] }
  const quiet = contextIn(ctx, ctx.root, { out: (l = "") => void lines.push(l), err: (l = "") => void lines.push(l), now: ctx.now })
  try {
    return { code: await cmd.run(args, quiet), lines }
  } catch (e) {
    return { code: 1, lines: [...lines, e instanceof Error ? e.message : String(e)] }
  }
}

const lastLine = (lines: string[]): string => lines.filter(Boolean).pop() ?? "nothing said"

/**
 * The word of the run for a host's shell: the command line the host runs, in the checkpoint's own checkout there, at the
 * checkpoint's tip, never in the host's own checkout.
 */
function hostLine(ctx: Context, host: string, tip: string, command: string): string {
  let h: Host | undefined
  try {
    h = projectHosts(ctx.config.plugins["long-work"]?.options ?? {}).get(host)
  } catch {
    // the host is reported where it is read
  }
  const windows = h?.shell === "cmd"
  if (!h) return lowPriority(command, windows)
  const tracker = trackerFolder(ctx.root, ctx.trackerRoot)
  return hostTreeLine(
    h,
    tip,
    lowPriority(command, windows),
    tracker && !tracker.startsWith("..") ? { trackerDir: tracker, ...lockOf(ctx, tip, tracker) } : {},
  )
}

/** What the tip's lock names (naima.json in the tracker's data): the source the program's origin on the host must be, and the commit the program is at; none of either when unread. */
function lockOf(ctx: Context, tip: string, tracker: string): { source?: string; lock?: string } {
  try {
    const text = gitOrNull(ctx.root, "show", `${tip}:${tracker}/naima-data/naima.json`)
    const read = JSON.parse(text ?? "") as { source?: unknown; commit?: unknown }
    return {
      ...(typeof read.source === "string" && read.source ? { source: read.source } : {}),
      ...(typeof read.commit === "string" && /^[0-9a-f]{40}$/.test(read.commit) ? { lock: read.commit } : {}),
    }
  } catch {
    return {}
  }
}

/** Start one run through `naima run`; its record, started or failed at once. */
async function start(
  ctx: Context,
  tip: string,
  name: string,
  kind: CheckpointRun["kind"],
  what: string,
  host: string | undefined,
  command: string[],
  limits: { budget: string; stale: string },
): Promise<CheckpointRun> {
  const run = `checkpoint-${tip.slice(0, 12)}-${name}`
  const base: CheckpointRun = { run, name, kind, what, ...(host ? { host } : {}), state: "running" }
  await ask(ctx, "run", ["clean", run])
  const r = await ask(ctx, "run", [run, ...(host ? ["--host", host] : []), "--budget-time", limits.budget, "--stale", limits.stale, "--", ...command])
  return r.code === 0 ? base : { ...base, state: "failed", why: clean(ctx, `could not start: ${lastLine(r.lines)}`) }
}

/**
 * Start every run of a checkpoint on `tip`: each configured suite, then one verification of every property not current.
 * A suite on a host gets the tip sent there first (the host's checkout is moved to it, a plain git push of a ref).
 */
export async function startRuns(
  ctx: Context,
  tip: string,
  suites: CheckpointRunSpec[],
  verifyOn: string | undefined,
  send: (ctx: Context, host: string, tip: string) => string | undefined = sendTip,
  opts: { verify?: boolean; metrics?: boolean } = {},
): Promise<CheckpointRun[]> {
  const runs: CheckpointRun[] = []
  for (const s of suites) {
    if (s.host) {
      const sent = send(ctx, s.host, tip)
      if (sent) {
        runs.push({
          run: `checkpoint-${tip.slice(0, 12)}-${s.name}`,
          name: s.name,
          kind: "suite",
          what: s.command,
          host: s.host,
          state: "failed",
          why: clean(ctx, sent),
        })
        continue
      }
    }
    runs.push(
      await start(ctx, tip, s.name, "suite", s.command, s.host, [s.host ? hostLine(ctx, s.host, tip, s.command) : lowPriority(s.command)], {
        budget: s.budget ?? SUITE.budget,
        stale: SUITE.stale,
      }),
    )
  }
  const stale = opts.verify === false ? [] : await notCurrentProperties(ctx)
  if (stale.length) {
    const slugs = stale.map((i) => i.slug)
    runs.push(
      await start(ctx, tip, "verify", "verify", `naima verify ${slugs.join(" ")}`, undefined, [
        // At low priority on this machine, as every heavy run; the verification on a host runs there as its Naima does.
        ...(process.platform === "win32" ? [] : ["nice", "-n", "10"]),
        ...naimaHere(ctx.trackerRoot),
        "verify",
        ...slugs,
        ...(verifyOn ? ["--host", verifyOn] : []),
      ], VERIFY),
    )
  }
  // The project's metrics: measured on the checkpoint's host, never on the machine the checkpoint starts from (the whole test suite and coverage are among them).
  if (opts.metrics && verifyOn) {
    const sent = send(ctx, verifyOn, tip)
    const name = "metrics"
    const what = "naima metrics run --record"
    runs.push(
      sent
        ? { run: `checkpoint-${tip.slice(0, 12)}-${name}`, name, kind: "metrics", what, host: verifyOn, state: "failed", why: clean(ctx, sent) }
        : await start(ctx, tip, name, "metrics", what, verifyOn, [hostLine(ctx, verifyOn, tip, metricsCommand(ctx, verifyOn))], METRICS),
    )
  }
  return runs
}

/** How long the metrics may run and stay silent: they are the whole of a project's measures. */
const METRICS = { budget: "4h", stale: "1h" }

/** The command the host runs in its checkout of the tip: the tip's own launcher, measuring and recording, ending with the record as one line. */
function metricsCommand(ctx: Context, host: string): string {
  let windows = false
  try {
    windows = projectHosts(ctx.config.plugins["long-work"]?.options ?? {}).get(host)?.shell === "cmd"
  } catch {
    // the host is reported where it is read
  }
  const tracker = trackerFolder(ctx.root, ctx.trackerRoot)
  const launcher = tracker && !tracker.startsWith("..") ? tracker : "naima-tracker"
  return windows ? `${launcher.split("/").join("\\")}\\naima.cmd metrics run --record --emit` : `sh ${launcher}/naima.sh metrics run --record --emit`
}

/** The line the host's run ends with, from `naima metrics run --record --emit`: followed by the record it wrote. */
const RECORD_LINE = "NAIMA-METRICS-RECORD "

/**
 * The metrics record a finished run printed, written beside the checkpoint's own record in the data directory, so it is
 * committed with it; the reason it could not be had, or none. A tip that already has a record is not written twice.
 */
export function keepMetricsRecord(ctx: Context, tip: string, tail: readonly string[]): string | undefined {
  const line = [...tail].reverse().find((l) => l.includes(RECORD_LINE))
  if (!line) return "the run ended without printing its record"
  let record: { commit?: unknown; values?: unknown }
  try {
    record = JSON.parse(line.slice(line.indexOf(RECORD_LINE) + RECORD_LINE.length)) as typeof record
  } catch {
    return "the record it printed could not be read"
  }
  if (record.commit !== tip || typeof record.values !== "object" || !record.values) {
    return `the record it printed is not of the checkpoint's tip ${tip.slice(0, 12)}`
  }
  const dir = join(ctx.trackerRoot, "metrics")
  if (existsSync(dir) && readdirSync(dir).some((f) => f.startsWith(`${tip}-`))) return undefined
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, `${tip}-${Math.random().toString(16).slice(2, 10)}.json`), JSON.stringify(record, null, 2) + "\n")
  return undefined
}

/** Push the tip to the host's checkout as a ref, for its suite to check out; the reason it could not, or none. */
export function sendTip(ctx: Context, host: string, tip: string): string | undefined {
  try {
    const hosts = projectHosts(ctx.config.plugins["long-work"]?.options ?? {})
    const h = hosts.get(host)
    if (!h) return noHost(host, hosts)
    const exec = realExec(ctx.root)
    const waiting = (ms: number) => {
      ctx.err(`waiting for ${host}: its link dropped, sending again in ${Math.round(ms / 1000)} s`)
      sleepSync(ms)
    }
    const sent = sendTipWith(ctx.root, h, tip, exec, waiting)
    if (sent) return sent
    // The trunk goes too, under a ref of its own: the checkpoint's check reads that trunk, never the host's, which can be stale.
    const main = trunk(ctx.root)
    const sha = (main && gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `refs/heads/${main}^{commit}`)) || tip
    return sendTipWith(ctx.root, h, sha, exec, waiting, () => checkpointTrunkRef(tip))
  } catch (e) {
    return `could not send ${tip.slice(0, 12)} to ${host}: ${e instanceof Error ? e.message : String(e)}`
  }
}

/** What `naima run status` says of a run, read once. */
async function state(ctx: Context, run: string): Promise<{ state: CheckpointRun["state"]; why?: string; tail?: string[] }> {
  const r = await ask(ctx, "run", ["status", run, "--json", "--tail", "60"])
  let v: { state?: string; over?: boolean; error?: string; tail?: string[] }
  try {
    v = JSON.parse(r.lines.join("\n")) as typeof v
  } catch {
    return { state: "failed", why: `its run could not be read: ${lastLine(r.lines)}` }
  }
  const last = (v.tail ?? []).filter(Boolean).pop()
  if (!v.over) return { state: "running", ...(last ? { why: last } : {}) }
  if (v.state === "succeeded") return { state: "passed", tail: v.tail ?? [] }
  return { state: "failed", why: `${v.state ?? "ended"}${v.error ? `: ${v.error}` : last ? `: ${last}` : ""}` }
}

const clean = (ctx: Context, text: string): string => redactPrivate(text.split(ctx.root).join("<root>"), privateContext())

/** File a bug for a failed run, or add a note to the open one of the same title; its label, or none when the project has no bugs. */
export function fileBug(ctx: Context, r: CheckpointRun, tip: string): string | undefined {
  const type = ctx.registry.types.get("bugs")
  if (!type) return undefined
  const title = `${r.kind === "check" ? "Landing check" : "Checkpoint run"} ${r.name} fails`
  const open = ctx.repo.items.find((i) => i.type === "bugs" && i.meta["title"] === title && isOpen(ctx, i))
  const said = clean(
    ctx,
    `The ${
      r.kind === "verify"
        ? "verification of the properties not current"
        : r.kind === "metrics"
        ? "measure of the project's metrics"
        : r.kind === "check"
        ? "landing check"
        : "suite"
    } \`${r.what}\`${r.host ? ` on ${r.host}` : ""} failed at the checkpoint of ${tip.slice(0, 12)}: ${
      r.why ?? "no reason read"
    }. Its log: naima run status ${r.run}.`,
  )
  if (open) {
    const prose = splitProse(readReadme(open))
    saveProse(ctx, open, joinProse({ ...prose, notes: [prose.notes || NOTES_HEADING, `### ${today(ctx)} — checkpoint\n\n${said}`].join("\n\n") }))
    return label(open)
  }
  const bug = createItem(ctx, type, title)
  saveProse(ctx, bug, joinProse({ ...splitProse(readReadme(bug)), description: said }))
  return label(bug)
}

/**
 * Read every running run of the record, and settle it when none is left: passed when the landing checks and every run
 * passed, else failed; each failed run files or updates a bug. Returns the record as it stands.
 */
export async function settle(ctx: Context, record: CheckpointRecord): Promise<CheckpointRecord> {
  if (!record.pending) return record
  // The check plan may have stopped it meanwhile, and written why: that record stands.
  const current = readCheckpoints(ctx).find((r) => r.id === record.id)
  if (current?.yielded) return current
  const runs: CheckpointRun[] = []
  for (const r of record.runs ?? []) {
    if (r.state !== "running") {
      runs.push(r)
      continue
    }
    const { tail, ...now } = await state(ctx, r.run)
    // The metrics were measured on the host: the record they made comes back through the run's last lines.
    const why = r.kind === "metrics" && now.state === "passed" ? keepMetricsRecord(ctx, record.tip, tail ?? []) : undefined
    runs.push(why ? { ...r, state: "failed", why } : { ...r, ...now })
  }
  const open = runs.some((r) => r.state === "running")
  if (open) return updateCheckpoint(ctx, record.id, { runs })
  const out = runs.map((r) => {
    if (r.state !== "failed" || r.bug) return r
    try {
      const bug = fileBug(ctx, r, record.tip)
      return bug ? { ...r, bug } : r
    } catch (e) {
      // On a development line tracker data is not written (the trunk's alone): the failure stays in the record, and the bug is filed from the trunk.
      const first = (e instanceof Error ? e.message : String(e)).split("\n")[0]!
      return { ...r, why: `${r.why ?? "failed"} — file the bug "Checkpoint run ${r.name} fails" from the trunk's checkout (${clean(ctx, first)})` }
    }
  })
  const failed = [...record.failed, ...out.filter((r) => r.state === "failed").map((r) => `${r.name}: ${r.why ?? "failed"}`)]
  return updateCheckpoint(ctx, record.id, { runs: out, pending: false, passed: failed.length === 0, failed, ended: ctx.now().toISOString() })
}

/** The lines `naima checkpoint --status` prints for a record. */
export function statusLines(record: CheckpointRecord): string[] {
  const runs = record.runs ?? []
  const over = runs.filter((r) => r.state !== "running").length
  const head = record.pending ? `running, ${over} of ${runs.length} runs over` : record.passed ? "passed" : "FAILED"
  const lines = [`checkpoint ${record.tip.slice(0, 12)}${record.gate ? ` for ${record.gate}` : ""}: ${head}`]
  for (const r of runs) {
    const mark = r.state === "passed" ? "✓" : r.state === "failed" ? "✗" : "…"
    lines.push(`  ${mark} ${r.run}${r.host ? ` on ${r.host}` : ""}: ${r.state}${r.why ? ` — ${r.why}` : ""}${r.bug ? ` (bug ${r.bug})` : ""}`)
  }
  if (!record.pending) { for (const f of record.failed) lines.push(`  ✗ ${f}`) }
  return lines
}
