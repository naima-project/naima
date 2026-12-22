// Landing: a branch enters the trunk as one marker commit — a merge whose
// first parent is the trunk, whose second is the branch tip that contains it,
// whose tree is the branch tip's, and whose message names the items it
// closes in `Closes:` trailers. `naima land` makes one; the check
// `landings-are-markers` reads the trunk's first-parent line for them. The
// command is a shortcut for `git merge --no-ff` after `git merge-base
// --is-ancestor`: the check, not the command, is the authority.

import { requireWriter } from "./handover.ts"
import { dirname, join, relative } from "node:path"
import { isDeepStrictEqual, stripVTControlCharacters } from "node:util"
import { randomUUID } from "node:crypto"
import { fileURLToPath } from "node:url"
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"
import {
  appliesTo,
  bool,
  type Check,
  checkMode,
  checkoutAt,
  checkpointAfter,
  CLI_TRAILER,
  code,
  CODE_TRAILER,
  type Command,
  commitTrackerPaths,
  type Context,
  contextIn,
  currentBranch,
  DATA_FILE,
  dropRef,
  type ExtensionPoint,
  fastChecks,
  filesAt,
  FILLED,
  type Finding,
  findPrivate,
  flagsOf,
  gitOrNull,
  gitReason,
  type GitRun,
  heavyVerdict,
  HISTORY,
  type Host,
  isAncestor,
  isUuid,
  type Item,
  KINDS,
  label,
  linked,
  message,
  META,
  mustGit,
  noHost,
  ORDERED_BY,
  orderedBy,
  owedTrailer,
  ownIdentity,
  parse,
  planActive,
  privateContext,
  progressFor,
  projectHosts,
  proves,
  realExec,
  refutes,
  runGit,
  saveMeta,
  sendTipWith,
  shellQuote,
  stateDir,
  str,
  strs,
  table,
  textsAt,
  TRACKER_TRAILER,
  trackerChanges,
  trackerFolder,
  trackerPath,
  trunk,
  usageError,
  WAIVERS,
  windowsArg,
  withTextsAt,
  worktrees,
} from "../../core/api.ts"
import { changeNoteTrailers, NO_CHANGE_NOTE } from "./changes.ts"
import { guardLandingMessages } from "./messages.ts"
import { startDue } from "./check-plan.ts"
import { hostLine, tipLauncher } from "./host-line.ts"
import { CLAIMS } from "./index.ts"
import { keepSubmoduleCommits, plural } from "./worktrees.ts"
import {
  abandonedLineOf,
  fixedOnLine,
  fixedOnLineAt,
  FIXES,
  gateOfLine,
  lineBranch,
  lineOf,
  lineWorkIn,
  openLines,
  SYNC,
  SYNC_PREFIX,
  UNFIXES,
  unlanded,
} from "./lines.ts"

/** A landing: the branch, the trunk before it, and every file it changed, from the project root. */
export interface Landing {
  branch: string
  from: string
  /** The marker, once landed; the branch tip while the landing is checked. */
  to: string
  changed: string[]
  /** The ids of the items it closes, when it lands on the trunk; a line's landing closes every item fixed on it. */
  closes?: string[]
  /**
   * A checkpoint's landing: a heavy check run for it reads every file of the tip as changed, not only those changed since the last passing
   * checkpoint, so that it runs in full and never reports "nothing found" for having had nothing to look at.
   */
  full?: boolean
}

/**
 * What a plugin says about a landing. `refuses` and `blocks` run before the trunk or the line moves, on the branch
 * tip's files: in the main checkout for a landing on the trunk, in a checkout of the tip for a landing on a line.
 * `refuses` names what is wrong with the branch, a check that fails: any line refuses the landing, and no flag lets it
 * through. `blocks` names what the landing changed whose proofs are not current: any line refuses the landing on the
 * trunk unless --stale-proofs gives a reason. `report` runs once the landing is made, and never refuses it. A `heavy`
 * check (browsers, a full suite) never runs inside naima land: it runs detached through naima run, in a checkout of
 * the tip, and is waited on: on the landing host through naima run --host, or on this machine when no landing host is
 * named or it is "here". A heavy check may say
 * up front, with `covers`, which of the files the landing changed it reads, where naima land runs and cheaply: when
 * it covers none, it is not needed, runs nowhere, and needs no landing host.
 */
export interface LandingReport {
  name: string
  says: string
  heavy?: boolean
  /** A light check that no landing puts off: it runs in checkpoint mode too, where the others are owed to the next checkpoint. */
  always?: boolean
  covers?(ctx: Context, landing: Landing): string[] | Promise<string[]>
  /** Lines said before the landing, on the same files as `refuses`, that never refuse it. */
  notes?(ctx: Context, landing: Landing): string[] | Promise<string[]>
  refuses?(ctx: Context, landing: Landing): string[] | Promise<string[]>
  blocks?(ctx: Context, landing: Landing): string[] | Promise<string[]>
  report?(ctx: Context, landing: Landing): string[] | Promise<string[]>
}

/** The trailer a marker carries when it landed with proofs not current, and why. */
export const STALE_PROOFS = "Stale-proofs"

/** The trailer of a marker that lands a branch changing only tracker data, closing no item if need be, and why. */
export const TRACKER_ONLY = "Tracker-only"

/** The trailer of a marker that lands a branch whose work meets a requirement: met by its passed test, never closed. */
export const MEETS = "Meets"

/** The type whose items a landing meets, rather than closes. */
const REQUIREMENTS = "requirements"

/** The files of `changed`, paths in the tracker's repository, that lie outside the tracker data. */
function outsideTracker(ctx: Context, changed: string[]): string[] {
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  return changed.filter((f) => !f.startsWith(data))
}

/** The refusal of a --tracker-only landing that changes files outside the tracker data, or null. */
function notTrackerOnly(branch: string, outside: string[]): string | null {
  if (!outside.length) return null
  const shown = outside.slice(0, 5).join(", ") + (outside.length > 5 ? `, and ${outside.length - 5} more` : "")
  return `${branch} changes files outside the tracker data (${shown}): --tracker-only lands only tracker data — land it with the items it closes, without --tracker-only: nothing landed`
}

/** The point this plugin declares: what `naima land` reports after a landing, any plugin contributing. */
export const landingReportsPoint: ExtensionPoint<LandingReport> = {
  id: "landing-reports",
  says:
    "what `naima land` checks before a branch lands, on the trunk or on a line, and reports once it has: `name`, `says`, and `refuses(ctx, { branch, from, to, changed }) → lines`, what fails on the branch, any line refusing the landing with no flag to let it through; `blocks(ctx, landing) → lines`, what the landing changed whose proofs are not current, any line refusing a landing on the trunk unless --stale-proofs gives the reason; or `report(ctx, landing) → lines`, printed after it, never blocking; `changed` is every file the landing changed, from the project root, and `ctx.root` holds the branch tip's files; `heavy: true` says the check runs heavy work (browsers, a full suite): naima land runs it detached and waits on it, in a checkout of the tip: on the host the coordination option landingHost names, through naima run --host, or on this machine through naima run when none is named or it is `here`; `always: true` says a light check runs at every landing, checkpoint mode included; `notes(ctx, landing) → lines` are said before the landing and never refuse it; a heavy check may give `covers(ctx, landing) → files`, the files of `changed` it reads, computed where naima land runs without heavy work: when it covers none, the check is not needed and needs no landing host; the landing host is the one the branch tip's configuration names, else the trunk's",
  noun: "landing report",
  key: (r) => r.name,
  validate: (v) => {
    const r = v as Partial<LandingReport> | null
    if (!r || typeof r !== "object" || typeof r.name !== "string") return "has no name"
    for (const k of ["refuses", "blocks", "report", "covers", "notes"] as const) {
      if (r[k] !== undefined && typeof r[k] !== "function") return `has a ${k} that is not a function`
    }
    if (r.heavy !== undefined && typeof r.heavy !== "boolean") return "has a heavy that is not true or false"
    if (r.always !== undefined && typeof r.always !== "boolean") return "has an always that is not true or false"
    if (r.always && r.heavy) return "is heavy and always: a check that runs at every landing is a light one"
    return r.refuses || r.blocks || r.report ? null : "has no refuses, blocks or report function"
  },
  gaps: (r) => (typeof r.says === "string" && r.says.trim() ? [] : ["does not say what it reports"]),
  document: (
    rs,
  ) => [
    "",
    "**Landing reports**, checked by `naima land` before a landing (refuses, or blocks until its proofs are current) or printed after it (reports)",
    ...table(
      ["Report", "When", "What it says"],
      rs.map((
        r,
      ) => [
        code(r.name),
        (r.refuses ? "refuses" : r.blocks ? "blocks" : "reports") +
        (r.heavy ? (r.covers ? ", through naima run when it changes a file it covers" : ", through naima run") : ""),
        r.says,
      ]),
    ),
  ],
}

/** git's empty tree: what a first checkpoint measures the changed files from, since there is no commit before it. */
export const EMPTY_TREE = "4b825dc642cb6eb9a060e54bf8d69288fbee4904"

/** Every file between two commits, from the project root. */
const changedFiles = (root: string, from: string, to: string): string[] =>
  (gitOrNull(root, "diff", "--name-only", "--no-renames", "-z", from, to) ?? "").split("\0").filter(Boolean)

/** Every file of a commit, from the project root: what a full run of a landing check reads as changed. */
const wholeTree = (root: string, tip: string): string[] => (gitOrNull(root, "ls-tree", "-r", "--name-only", "-z", tip) ?? "").split("\0").filter(Boolean)

/** What one landing check found: what fails (`refused`), what is not current (`notCurrent`), and what could not be asked (`said`). */
interface Found {
  refused: string[]
  notCurrent: string[]
  said: string[]
}

/** One landing check's `refuses` and `blocks` on `at`, whose root holds the branch tip's files. */
async function runCheck(at: Context, check: LandingReport, landing: Landing): Promise<Found> {
  const found: Found = { refused: [], notCurrent: [], said: [] }
  if (check.refuses) {
    try {
      found.refused.push(...(await check.refuses(at, landing)))
    } catch (e) {
      found.refused.push(`could not check: ${message(e)}`)
    }
  }
  if (check.notes) {
    try {
      found.said.push(...(await check.notes(at, landing)))
    } catch (e) {
      found.said.push(`could not check: ${message(e)}`)
    }
  }
  if (check.blocks) {
    try {
      found.notCurrent.push(...(await check.blocks(at, landing)))
    } catch (e) {
      // A check that could not run is not a pass: its proofs are not known current, so it asks for --stale-proofs like any other.
      found.notCurrent.push(`could not check: ${message(e)}`)
    }
  }
  return found
}

/**
 * The coordination option `landingHost`: the host, declared for naima run --host, that heavy landing checks run on. With
 * `at`, whose tracker holds the branch tip's files, the host its naima.json names comes first, so that the branch that
 * names the landing host lands by it; else the one `ctx`'s configuration names.
 */
export function landingHost(ctx: Context, at?: Context): string | undefined {
  const named = (v: unknown): string | undefined => (typeof v === "string" && v.trim() ? v.trim() : undefined)
  if (at) {
    let tip: unknown
    try {
      tip = (JSON.parse(readFileSync(join(at.trackerRoot, DATA_FILE), "utf8")) as { plugins?: Record<string, { options?: Record<string, unknown> }> })
        .plugins?.["coordination"]?.options?.["landingHost"]
    } catch {
      // no readable naima.json at the tip: the configuration naima land runs with decides
    }
    const host = named(tip)
    if (host) return host
  }
  return named((ctx.config.plugins["coordination"]?.options ?? {})["landingHost"])
}

/**
 * Whether a heavy check is needed on a landing: one with no `covers` always is; one with it is when it covers a file the
 * landing changed, or when `covers` throws, since then what it reads is not known.
 */
async function heavyNeeded(at: Context, check: LandingReport, landing: Landing): Promise<boolean> {
  if (!check.covers) return true
  try {
    return (await check.covers(at, landing)).length > 0
  } catch {
    return true
  }
}

/** The prefix of the line on which naima landing-check prints its findings, as JSON. */
export const LANDING_CHECK_LINE = "NAIMA-LANDING-CHECK "

/** The trailer naming the person who ordered the landing, when one is known (core/people.ts). */
const orderedTrailer = (ctx: Context): string[] => {
  const by = orderedBy(ctx)
  return by ? [`${ORDERED_BY}: ${by}`] : []
}

/** The ref a heavy check's commit is pushed to on the landing host, for the time of the check. */
const landingRef = (run: string): string => `refs/naima/landing/${run}`

/** How long a heavy landing check may run on the landing host unless the project gives its own (`heavyBudgets`), and how long it may stay silent. */
export const HEAVY_BUDGET = "1h"
const HEAVY_STALE = "15m"

/**
 * How long the heavy landing check `name` may run: the coordination option `heavyBudgets` gives a check its own time (`<n>s|m|h|d`),
 * the branch tip's naima.json first as for landingHost, else HEAVY_BUDGET. A value that is no duration is ignored.
 */
export function heavyBudget(ctx: Context, name: string, at?: Context): string {
  const own = (v: unknown): string | undefined => {
    const b = v && typeof v === "object" ? (v as Record<string, unknown>)[name] : undefined
    return typeof b === "string" && /^[1-9]\d*[smhd]$/.test(b) ? b : undefined
  }
  if (at) {
    try {
      const tip = (JSON.parse(readFileSync(join(at.trackerRoot, DATA_FILE), "utf8")) as { plugins?: Record<string, { options?: Record<string, unknown> }> })
        .plugins?.["coordination"]?.options?.["heavyBudgets"]
      if (own(tip)) return own(tip)!
    } catch {
      // no readable naima.json at the tip: the configuration naima land runs with decides
    }
  }
  return own((ctx.config.plugins["coordination"]?.options ?? {})["heavyBudgets"]) ?? HEAVY_BUDGET
}

/** The landingHost value that runs heavy landing checks on this machine, as an unset option does. */
export const LANDING_HERE = "here"

/** A budget `<n>s|m|h|d` in milliseconds. */
const heavyBudgetMs = (budget: string): number => Number(budget.slice(0, -1)) * ({ s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 }[budget.slice(-1)] ?? 1000)

/** The program that runs this Naima, as a command's words: what a heavy landing check run on this machine starts. */
export function naimaHere(data?: string): string[] {
  const program = fileURLToPath(new URL("../../../", import.meta.url))
  const deno = (globalThis as { Deno?: { execPath(): string } }).Deno
  const words = deno ? [deno.execPath(), "run", "-A", join(program, "naima.ts")] : [process.execPath, join(program, "src", "cli.ts")]
  // A run started from another folder (a checkout) does not find the tracker's data by itself when it is not <root>/naima-data.
  return data ? [...words, "--data", data] : words
}

/**
 * A heavy landing check, run detached through naima run and waited on with naima wait, its findings read from the
 * run's log, then the run removed. On the landing host the tip is pushed to the host's checkout first, `naima
 * landing-check` runs there through naima run --host, and the pushed ref is removed after. With no landing host named,
 * or the host "here", it runs on this machine, through naima run, in a checkout of the tip as on a host. The landing host
 * is the one the branch tip's files name (`at`), else the trunk's. With no long-work plugin, or a named host not
 * declared, it is not run, and it refuses the landing.
 */
async function heavyCheck(ctx: Context, name: string, landing: Landing, at: Context = ctx): Promise<Found & { where: string; ended?: string }> {
  const budget = heavyBudget(ctx, name, at)
  const refusal = (why: string): Found & { where: string } => ({ refused: [why], notCurrent: [], said: [], where: "" })
  const named = landingHost(ctx, at)
  const hostName = named === LANDING_HERE ? undefined : named
  const place = hostName ?? "this machine"
  const run = ctx.registry.commands.get("run")
  const wait = ctx.registry.commands.get("wait")
  if (!run || !wait) return refusal(`is heavy and runs on ${place} through naima run, which the long-work plugin provides, and it is not loaded`)
  let host: Host | undefined
  if (hostName) {
    try {
      const hosts = projectHosts(ctx.config.plugins["long-work"]?.options ?? {})
      host = hosts.get(hostName)
      if (!host) return refusal(`is heavy and its landing host is not declared: ${noHost(hostName, hosts)}`)
    } catch (e) {
      return refusal(`is heavy and its landing host cannot be read: ${message(e)}`)
    }
  }
  const runName = `landing-${name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(0, 40)}-${landing.to.slice(0, 12)}`
  if (host) {
    // As a checkpoint sends its tip: a push towards a POSIX host, a bundle towards a cmd one (whose path git's ssh quoting
    // breaks), and the commit the tip's product submodule pins along with it, which the host may not hold yet.
    const unsent = sendTipWith(ctx.root, host, landing.to, realExec(ctx.root), undefined, () => landingRef(runName))
    if (unsent) return refusal(`${unsent} — not run`)
  }
  const lines: string[] = []
  const quiet = contextIn(ctx, ctx.root, { out: (l = "") => void lines.push(l), err: () => {}, now: ctx.now })
  const checkArgs = (rev: string): string[] => ["landing-check", rev, "--from", landing.from, "--check", name, ...(landing.full ? ["--full"] : [])]
  // On a host, one command line for its shell; here, the program and its arguments, with no shell between them.
  const command = host ? [heavyHostLine(ctx, host, landing.to, runName, name, checkArgs)] : [...naimaHere(ctx.trackerRoot), ...checkArgs(landing.to)]
  const clean = async (): Promise<void> => {
    try {
      await run.run(["clean", runName], quiet)
    } catch {
      // no run of that name: nothing to clean
    }
  }
  try {
    await clean()
    lines.length = 0
    const started = await run.run(
      [runName, ...(host ? ["--host", host.name] : []), "--budget-time", budget, "--stale", HEAVY_STALE, "--", ...command],
      quiet,
    )
    if (started !== 0) return refusal(`could not start on ${place}: ${lines.filter(Boolean).pop() ?? `exit ${started}`}`)
    lines.length = 0
    // A little longer than the run's own budget, so that the wait ends on the run's end, which says why, and not just before it.
    await wait.run([runName, "--timeout", `${Math.ceil(heavyBudgetMs(budget) / 60_000) + 2}m`, "--tail", "200", "--json"], quiet)
    let view: { state?: string; tail?: string[] } = {}
    try {
      view = JSON.parse(lines.join("\n")) as typeof view
    } catch {
      return refusal(`ran on ${place}, and its run could not be read: ${lines.filter(Boolean).pop() ?? "no answer"}`)
    }
    const verdict = (view.tail ?? []).filter((l) => l.startsWith(LANDING_CHECK_LINE)).pop()
    if (view.state === "killed") {
      // It ran, and was ended by its time budget: said as that, not as a check that was not run.
      return {
        refused: [
          `ran on ${place} and was ended by its time budget of ${budget} before it finished, so what it found is not known; the project can give it more (the coordination option heavyBudgets)`,
        ],
        notCurrent: [],
        said: [],
        where: "",
        ended: place,
      }
    }
    if (view.state !== "succeeded") {
      return refusal(
        `ran on ${place}, and its run ${view.state ?? "could not be read"}: ${(view.tail ?? []).filter(Boolean).pop() ?? "nothing in its log"}`,
      )
    }
    if (!verdict) {
      return refusal(
        `ran on ${place} and its run succeeded, but its log holds no ${LANDING_CHECK_LINE.trim()} line, so what the check found is not known (not "no findings"; last line of its log: ${
          (view.tail ?? []).filter(Boolean).pop() ?? "none, the log is empty"
        })`,
      )
    }
    const found = JSON.parse(verdict.slice(LANDING_CHECK_LINE.length)) as Partial<Found>
    return { refused: found.refused ?? [], notCurrent: found.notCurrent ?? [], said: found.said ?? [], where: host ? `on ${host.name}` : "on this machine" }
  } catch (e) {
    return refusal(`could not run on ${place}: ${message(e)}`)
  } finally {
    await clean()
    if (host) dropRef(host, landingRef(runName), realExec(ctx.root))
  }
}

/**
 * The command line a landing check runs on a host's shell. The check runs in a checkout of the tip made for it, with the program
 * the tip's own lock names, as a checkpoint's suite does: a check that read the host's own program and checkout would run the
 * rules of whatever stance and Naima that host was left at (a stance pinned older than the tip's flagged what the tip's own
 * allows). A project with no program clone of its own in it runs the host's Naima, from the host's checkout.
 */
export function heavyHostLine(
  ctx: Context,
  host: Host,
  tip: string,
  runName: string,
  name: string,
  checkArgs: (rev: string) => string[],
): string {
  const quote = host.shell === "cmd" ? (w: string) => windowsArg(w) : shellQuote
  if (!hostRunsTip(ctx)) return [host.naima, ...checkArgs(landingRef(runName)).map(quote)].join(" ")
  return hostLine(ctx, host.name, tip, tipLauncher(ctx, host.shell === "cmd", checkArgs("refs/naima/tip"), quote), {
    name: `landing-${name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").slice(0, 40)}`,
    ref: landingRef(runName),
    trunk: false,
  })
}

/** Whether the project has a program clone of its own in it, which a checkout of the tip on a host then runs. */
function hostRunsTip(ctx: Context): boolean {
  const tracker = trackerFolder(ctx.root, ctx.trackerRoot)
  return Boolean(tracker) && !tracker.startsWith("..")
}

/** The one line a landing check prints: where it ran and what it found, or that it did not run. */
function checkedLine(name: string, where: string, f: Found & { ended?: string }): string {
  if (f.ended) return `${name}: ran on ${f.ended} and was ended by its time budget, so the landing is refused`
  if (!where) return `${name}: not run, so the landing is refused`
  const counts = [
    ...(f.refused.length ? [`${f.refused.length} failing`] : []),
    ...(f.notCurrent.length ? [`${f.notCurrent.length} not current`] : []),
  ]
  return `${name}: checked ${where}, ${counts.length ? counts.join(", ") : "nothing found"}`
}

/**
 * What the landing checks find before the trunk or the line moves, each line prefixed with its check's name: what fails
 * on the branch (`refused`, from `refuses`) and what has proofs not current (`notCurrent`, from `blocks`). `at` is the
 * context whose root holds the branch tip's files. A `blocks` that throws counts as proofs not current, which only --stale-proofs lets through; a `refuses` that
 * throws refuses the landing, since the branch was not checked; a heavy check runs on the landing host (heavyCheck),
 * unless its `covers` finds no file of the landing it reads.
 * Each check that ran prints one line, where it ran and what it found, so that a pass is seen.
 */
export async function landingChecks(
  ctx: Context,
  landing: Landing,
  at: Context = ctx,
  only?: readonly string[],
): Promise<{ refused: string[]; notCurrent: string[]; owed: string[] }> {
  ctx.reload()
  at.reload()
  const refused: string[] = []
  const notCurrent: string[] = []
  const owed: string[] = []
  // In checkpoint mode a landing runs only the checks the project names as fast and owes the rest; a checkpoint (`only`) runs exactly the ones it names.
  const checkpointing = !only && checkMode(ctx, at) === "checkpoint"
  const fast = checkpointing ? fastChecks(ctx, at) : []
  for (const c of ctx.registry.contributions("landing-reports")) {
    const check = c.value as LandingReport
    if (!check.refuses && !check.blocks) continue
    if (only && !only.includes(c.name)) continue
    // A heavy check runs as the project agreed (naima heavy-checks): a landing runs it only when the project said at every landing, or named it fast.
    if (check.heavy && !only && !fast.includes(c.name)) {
      const v = heavyVerdict(ctx, "landing", at)
      if (!v.run) {
        if (v.owe) owed.push(c.name)
        ctx.out(`${c.name}: ${v.why}`)
        continue
      }
    }
    if (checkpointing && !check.always && !fast.includes(c.name)) {
      owed.push(c.name)
      ctx.out(`${c.name}: owed at the next checkpoint, not run on this landing`)
      continue
    }
    if (only && check.heavy) {
      const v = heavyVerdict(ctx, "explicit", at)
      if (!v.run) {
        ctx.out(`${c.name}: ${v.why}`)
        continue
      }
      const found = { ...(await heavyCheck(ctx, c.name, landing, at)) }
      for (const line of found.said) ctx.out(`${c.name}: ${line}`)
      refused.push(...found.refused.map((l) => `${c.name}: ${l}`))
      notCurrent.push(...found.notCurrent.map((l) => `${c.name}: ${l}`))
      ctx.out(checkedLine(c.name, found.where, found))
      continue
    }
    if (check.heavy && !(await heavyNeeded(at, check, landing))) {
      ctx.out(`${c.name}: not needed, the landing changes no file it covers`)
      continue
    }
    const found = check.heavy ? await heavyCheck(ctx, c.name, landing, at) : { ...(await runCheck(at, check, landing)), where: "here" }
    for (const line of found.said) ctx.out(`${c.name}: ${line}`)
    refused.push(...found.refused.map((l) => `${c.name}: ${l}`))
    notCurrent.push(...found.notCurrent.map((l) => `${c.name}: ${l}`))
    ctx.out(checkedLine(c.name, found.where, found))
  }
  return { refused, notCurrent, owed }
}

/**
 * Whether this run may read the tree at `dir`: a worktree made while the program runs (a line sync's) is outside what
 * the launcher fenced the program to, and reading it is refused as outside the project, though git works in it.
 */
export function readableTree(dir: string): boolean {
  try {
    statSync(join(dir, ".git"))
    return true
  } catch {
    return false
  }
}

/**
 * The landing checks of a landing on a line, run on the branch tip's files: in the worktree that stands on the branch
 * when it is clean and at the tip, else in a checkout of the tip made for them. A failing check refuses the landing;
 * what is not current is said, since the line's landing on the trunk is the one that asks for it.
 */
async function lineLandingChecks(ctx: Context, landing: Landing): Promise<string[]> {
  const tree = worktrees(ctx.root).find((w) => w.branch === landing.branch && !w.self)
  const clean = tree && readableTree(tree.path) && gitOrNull(tree.path, "status", "--porcelain", "--untracked-files=no") === "" &&
    gitOrNull(tree.path, "rev-parse", "HEAD") === landing.to
  const made = clean ? null : checkoutAt(ctx, landing.to)
  try {
    const { refused, notCurrent, owed } = await landingChecks(ctx, landing, made ? made.ctx : contextIn(ctx, tree!.path))
    if (refused.length) throw refusedLanding(landing.branch, refused)
    for (const l of notCurrent) ctx.out(`${l} — not current: the line's landing on the trunk asks for it`)
    return owed
  } finally {
    made?.dispose()
  }
}

/**
 * The landing checks on the files of the branch tip, in a checkout of it made for them (each submodule at the commit the
 * tip pins) and removed after: the main checkout's submodule stays at the trunk's pointer however its files are synced,
 * so a check reading across it would see the trunk's product, not the branch's.
 */
async function landingChecksAtTip(ctx: Context, landing: Landing): ReturnType<typeof landingChecks> {
  const made = checkoutAt(ctx, landing.to)
  try {
    return await landingChecks(ctx, landing, made.ctx)
  } finally {
    made.dispose()
  }
}

/** The refusal of a branch a landing check finds failing: no flag lets it through. */
const refusedLanding = (branch: string, refused: readonly string[]): Error =>
  new Error(
    `${branch} fails a landing check:\n${refused.map((l) => `  ${l}`).join("\n")}\n` +
      `fix it on the branch and commit the fix: --stale-proofs does not let a failing check through, only proofs not yet run: nothing landed`,
  )

/** Each landing report's lines, each prefixed with the report's name; one that fails says so, and the landing stands. */
async function reportLanding(ctx: Context, landing: Landing): Promise<void> {
  ctx.reload()
  for (const c of ctx.registry.contributions("landing-reports")) {
    const report = (c.value as LandingReport).report
    if (!report) continue
    try {
      for (const line of await report(ctx, landing)) ctx.out(`${c.name}: ${line}`)
    } catch (e) {
      ctx.out(`${c.name}: could not report: ${message(e)}`)
    }
  }
}

/** The trailer a marker names each item it closes with. */
export const CLOSES = "Closes"

/** The trailer that lets one commit onto the trunk by hand past the trunk guard, and says why. */
export const TRUNK_REASON = "Trunk-reason"

/** The message of the marker landing `branch`: its subject, a blank line, one trailer per item, then any other trailer. */
export const markerMessage = (branch: string, ids: string[], trailers: string[] = []): string =>
  `Land ${branch}\n\n${[...ids.map((id) => `${CLOSES}: ${id}`), ...trailers].join("\n")}\n`

/** An item as the branch tip has it: where it is, and whether a landing may close it. */
interface Landed {
  id: string
  ref: string
  /** Done (its status's category), or fixed (fixedOn set): what a landing may close. */
  closable: boolean
  status: string
}

/** The claims directory, as git names it in the tracker's repository. */
const claimsDir = (ctx: Context): string => trackerPath(ctx.trackerPrefix, "claims")

/**
 * Release a finished branch's own claim before it lands, so that no separate naima release and commit is needed: when
 * the branch tip still holds claim files naming the branch and every item they name is fixed or done there, one commit
 * on the branch deletes them — made in the branch's worktree when one stands on it (refused when those files have
 * changes not committed there), else on the ref alone through a throwaway index, moved compare-and-swap. A claim on an
 * item still open is left, and the landing refuses it as before. Returns what it did, one line.
 */
export function releaseOwnClaim(ctx: Context, branch: string): string | null {
  const repo = ctx.trackerGit
  const tip = gitOrNull(repo, "rev-parse", "--verify", "--quiet", `refs/heads/${branch}^{commit}`)
  if (!tip) return null
  const dir = claimsDir(ctx)
  const held = filesAt(repo, tip, dir, ".json").map((f) => ({ f, c: claimOf(f.text) })).filter((x) => x.c?.branch === branch)
  if (!held.length) return null
  const open = held.flatMap((x) => x.c!.items).filter((e) => !itemAt(ctx, tip, e.id)?.closable)
  if (open.length) return null
  const paths = held.map((x) => `${dir}/${x.f.name}`)
  const message = `Release ${branch}'s claim: it lands\n\n${CLI_TRAILER}: land\n`
  const tree = worktrees(repo).find((w) => w.branch === branch && !w.self)
  if (tree) {
    // Git names the claim files from the top of the repository, and the worktree has the same layout.
    const top = mustGit(tree.path, "rev-parse", "--show-toplevel")
    if (gitOrNull(top, "status", "--porcelain", "--", ...paths)) {
      throw new Error(`${branch} still holds its claim, with changes not committed in ${tree.path}: commit them or release it there (naima release)`)
    }
    for (const args of [["rm", "-q", "--", ...paths], ["commit", "-q", "-F", "-", "--", ...paths]]) {
      const r = runGit(top, args, args[0] === "commit" ? { input: message } : {})
      if (!r.ok) throw new Error(`releasing ${branch}'s claim in ${tree.path}: git ${args[0]}: ${gitReason(r)}`)
    }
  } else {
    const state = stateDir(repo)
    if (!state) throw new Error("this is not a git repository")
    mkdirSync(state, { recursive: true })
    const env = { GIT_INDEX_FILE: join(state, `release-${randomUUID()}.index`) }
    try {
      for (const args of [["read-tree", tip], ["update-index", "--force-remove", "--", ...paths]]) {
        const r = runGit(repo, args, { env })
        if (!r.ok) throw new Error(`releasing ${branch}'s claim: git ${args[0]}: ${gitReason(r)}`)
      }
      const written = runGit(repo, ["write-tree"], { env })
      if (!written.ok) throw new Error(`releasing ${branch}'s claim: git write-tree: ${gitReason(written)}`)
      const made = runGit(repo, [...ownIdentity(repo), "commit-tree", written.out.trim(), "-p", tip, "-F", "-"], { input: message })
      if (!made.ok) throw new Error(`releasing ${branch}'s claim: git commit-tree: ${gitReason(made)}`)
      const moved = runGit(repo, ["update-ref", "-m", "land: release the branch's claim", `refs/heads/${branch}`, made.out.trim(), tip])
      if (!moved.ok) throw new Error(`${branch} moved meanwhile: ${gitReason(moved)}`)
    } finally {
      rmSync(env.GIT_INDEX_FILE, { force: true })
    }
  }
  return `released ${branch}'s claim (${held.map((x) => x.f.name).join(", ")}) on the branch: every item it names is fixed there`
}

/** The branch a claim file's text records, and its items' ids and refs; null for one that does not parse. */
function claimOf(text: string): { branch?: string; items: { id: string; ref?: string }[] } | null {
  try {
    const c = JSON.parse(text) as { branch?: unknown; items?: unknown }
    const items = Array.isArray(c.items) ? c.items.filter((e): e is { id: string; ref?: string } => typeof e?.id === "string") : []
    return { ...(typeof c.branch === "string" ? { branch: c.branch } : {}), items }
  } catch {
    return null
  }
}

/**
 * The items `branch` claimed in its own commits (those `base` lacks): for each
 * claim file of the branch, its newest version that held items — what it
 * held just before it was released. One `git log` and one batch read.
 */
export function claimedInHistory(ctx: Context, base: string, branch: string): { id: string; ref?: string }[] {
  const log = gitOrNull(ctx.trackerGit, "log", "--format=%x1e%H", "--name-status", "--no-renames", `${base}..${branch}`, "--", claimsDir(ctx)) ?? ""
  const names: string[] = []
  const paths: string[] = []
  for (const block of log.split("\x1e").filter((b) => b.trim())) {
    const [sha = "", ...lines] = block.trim().split("\n")
    for (const line of lines) {
      const [status = "", path = ""] = line.split("\t")
      if (!path) continue
      names.push(status.startsWith("D") ? `${sha}^:${path}` : `${sha}:${path}`)
      paths.push(path)
    }
  }
  const texts = textsAt(ctx.trackerGit, names)
  const done = new Set<string>()
  const out = new Map<string, { id: string; ref?: string }>()
  texts.forEach((text, i) => {
    const path = paths[i] ?? ""
    if (done.has(path) || text === null) return
    const c = claimOf(text)
    if (!c || c.branch !== branch || !c.items.length) return
    done.add(path) // newest first: the first version with items is the one released
    for (const e of c.items) if (!out.has(e.id)) out.set(e.id, e)
  })
  return [...out.values()]
}

/** The meta.json paths under the tracker, `<data>/<dir>/<slug>/meta.json`, at `rev` that contain `needle`. */
function metaPathsWith(ctx: Context, rev: string, needle: string): string[] {
  const r = runGit(ctx.trackerGit, ["grep", "-l", "-F", "-e", needle, rev, "--", ctx.trackerPrefix || "."])
  if (!r.ok) return []
  const depth = (ctx.trackerPrefix ? ctx.trackerPrefix.split("/").length : 0) + 3
  return r.out.split("\n").map((l) => l.slice(rev.length + 1)).filter((p) => p.endsWith("/meta.json") && p.split("/").length === depth)
}

/** An item's state as `rev` has it, found by its id. */
function itemAt(ctx: Context, rev: string, id: string): Landed | null {
  const paths = metaPathsWith(ctx, rev, id)
  const texts = textsAt(ctx.trackerGit, paths.map((p) => `${rev}:${p}`))
  for (const [i, text] of texts.entries()) {
    if (text === null) continue
    let meta: Record<string, unknown>
    try {
      meta = JSON.parse(text) as Record<string, unknown>
    } catch {
      continue
    }
    if (meta["id"] !== id) continue
    const [dir = "", slug = ""] = (paths[i] ?? "").slice(ctx.trackerPrefix ? ctx.trackerPrefix.length + 1 : 0).split("/")
    const type = [...ctx.registry.types.values()].find((t) => t.dir === dir)
    const status = typeof meta["status"] === "string" ? meta["status"] : ""
    const def = type?.statuses && Object.hasOwn(type.statuses, status) ? type.statuses[status] : undefined
    const fixed = typeof meta["fixedOn"] === "string" && meta["fixedOn"] !== ""
    return { id, ref: `${type?.id ?? dir}/${slug}`, closable: def?.category === "done" || fixed, status }
  }
  return null
}

/** The id `ref` names: an id, an item of this checkout, or `<type or dir>/<slug>` at `rev`. */
export function idOf(ctx: Context, rev: string, ref: string): string {
  if (isUuid(ref as unknown)) return ref
  try {
    return ctx.repo.resolve(ref).meta.id
  } catch {
    // Not here: an item filed on the branch, read from its tip.
  }
  const [head = "", slug = ""] = ref.split("/")
  const dir = ctx.registry.types.get(head)?.dir ?? head
  const text = slug ? textsAt(ctx.trackerGit, [`${rev}:${trackerPath(ctx.trackerPrefix, `${dir}/${slug}/meta.json`)}`])[0] : null
  try {
    const id = text ? (JSON.parse(text) as { id?: unknown }).id : undefined
    if (typeof id === "string") return id
  } catch {
    // falls through to the refusal
  }
  throw new Error(`no item ${ref}, here or on ${rev}: name it by its id, or as <type>/<slug>`)
}

/**
 * Move `trunk` from `old` to `marker`, and only from `old`: git's
 * compare-and-swap, so a trunk that moved meanwhile is never overwritten.
 */
export function moveTrunk(root: string, trunkName: string, marker: string, old: string, reason: string): void {
  const r = runGit(root, ["update-ref", "-m", reason, `refs/heads/${trunkName}`, marker, old])
  if (!r.ok) throw new Error(trunkNotMoved(root, trunkName, old, r))
}

/**
 * Why `trunk` did not move from `old`, in one line: a hook's refusal when the trunk is still at `old` — its own
 * lines, without the runtime's notices printed before them — and otherwise that the trunk moved meanwhile.
 */
export function trunkNotMoved(root: string, trunkName: string, old: string, r: GitRun): string {
  const now = gitOrNull(root, "rev-parse", "--verify", "--quiet", `refs/heads/${trunkName}`)
  if (now !== old) return `${trunkName} moved while landing (it is no longer ${old.slice(0, 12)}): nothing landed — run naima land again (${gitReason(r)})`
  const lines = stripVTControlCharacters(r.err).split("\n").map((l) => l.trim()).filter((l) => l && !/^(Info|Warning|Download|Check)\b/.test(l))
  // The refusal is the hook's last line of its own; notices Naima printed before it are not why.
  const own = lines.filter((l) => l.startsWith("naima: ")).slice(-1)
  const why = (own.length ? own : lines).map((l) => l.replace(/^(fatal|error): /, "")).join(" ") || gitReason(r)
  return `${trunkName} refused the landing, still at ${old.slice(0, 12)}: ${why} — nothing landed`
}

/** One repository's side of a landing: its trunk, the commit the trunk is at, and the branch tip (the trunk's commit when the branch is absent). */
interface Side {
  repo: string
  main: string
  old: string
  tip: string
}

/**
 * A repository's side of landing `branch`, refused unless run from its main checkout on its trunk, clean in tracked
 * files, with the trunk an ancestor of the branch. `name` says which repository when there are two; an `optional`
 * side may lack the branch: it then lands nothing.
 */
/** The note a landing keeps in the repository's git directory while the main checkout holds the branch tip's files. */
const LANDING_NOTE = "naima-landing.json"

/** In Naima's state folder in the git directory, the one place outside the tracker folder every command may write. */
const landingNote = (repo: string): string | null => {
  const dir = stateDir(repo)
  return dir ? join(dir, LANDING_NOTE) : null
}

/** Remember that the checkout of `repo` takes `tree` while the trunk stands at `old`; forgotten by `forgetLanding`. */
export function noteLanding(repo: string, old: string, tree: string): void {
  const file = landingNote(repo)
  if (!file) return
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, JSON.stringify({ old, tree }) + "\n")
}

function forgetLanding(repo: string): void {
  const file = landingNote(repo)
  if (file) rmSync(file, { force: true })
}

/**
 * A landing the session ended in the middle of leaves the branch tip's files staged in the main checkout, the trunk
 * where it was: the checkout goes back to the trunk's files, and the landing is run afresh. Returns what it did, or null.
 */
function recoverLanding(repo: string, old: string): string | null {
  const file = landingNote(repo)
  if (!file || !existsSync(file)) return null
  let note: { old?: string; tree?: string } = {}
  try {
    note = JSON.parse(readFileSync(file, "utf8")) as { old?: string; tree?: string }
  } catch { /* an unreadable note records nothing to undo */ }
  rmSync(file, { force: true })
  if (!note.old || !note.tree || note.old !== old) return null
  if (gitOrNull(repo, "write-tree") !== note.tree) return null
  const r = runGit(repo, ["read-tree", "-m", "-u", note.tree, old])
  return r.ok
    ? "an earlier landing was interrupted: the main checkout is back at the trunk's files"
    : `an earlier landing was interrupted and the main checkout could not go back to the trunk's files (${gitReason(r)}): git checkout -f`
}

function sideOf(repo: string, branch: string, name: string, optional: boolean, say: (line: string) => void = () => {}): Side {
  const main = trunk(repo)
  if (!main) throw new Error(`no trunk (main, master, or origin's HEAD)${name}: nothing to land on`)
  if (branch === main) throw new Error(`${branch} is the trunk: land a branch on it, not the trunk itself`)
  const trees = worktrees(repo)
  if (!trees[0]?.self || currentBranch(repo) !== main) {
    throw new Error(`land runs from the main checkout, on ${main}${name}: ${trees[0]?.path ?? "the main worktree"} — only the coordinator lands`)
  }
  const old = mustGit(repo, "rev-parse", `refs/heads/${main}`)
  const tip = gitOrNull(repo, "rev-parse", "--verify", "--quiet", `refs/heads/${branch}^{commit}`) ?? (optional ? old : null)
  if (!tip) throw new Error(`no branch ${branch}`)
  if (runGit(repo, ["merge-base", "--is-ancestor", old, tip]).ok === false) {
    // A line takes the trunk only by a sync, and refuses a merge made on it by hand.
    const gate = gateOfLine(branch)
    throw new Error(
      gate
        ? `${main}${name} is not an ancestor of ${branch}: bring the trunk into the line with naima line sync ${gate}, then land it again`
        : `${main}${name} is not an ancestor of ${branch}: merge ${main} into the branch (git merge ${main}, on the branch${name}) and run its gates again`,
    )
  }
  const recovered = recoverLanding(repo, old)
  if (recovered) say(recovered)
  const dirty = gitOrNull(repo, "status", "--porcelain", "--untracked-files=no") ?? ""
  if (dirty) throw new Error(`the main checkout${name} has uncommitted changes to tracked files: commit or set them aside first\n${dirty}`)
  return { repo, main, old, tip }
}

/** Every refusal `land` makes, in order, before anything is written; the trunk, its tip and the items when none applies. */
function preconditions(
  ctx: Context,
  branch: string,
  closes: string[],
  trackerOnly: boolean,
  meets: readonly string[] = [],
): { main: string; old: string; tip: string; items: Landed[]; met: Landed[] } {
  const { main, old, tip } = sideOf(ctx.root, branch, "", false, ctx.out)
  if (old === tip) throw new Error(`${branch} has nothing ${main} lacks: nothing to land`)
  if (trackerOnly) {
    const refusal = notTrackerOnly(branch, outsideTracker(ctx, changedFiles(ctx.trackerGit, old, tip)))
    if (refusal) throw new Error(refusal)
  }
  const met = metRequirements(ctx, branch, meets, old, tip)
  return { main, old, tip, met, items: landedItems(ctx, branch, closes, old, tip, trackerOnly, met.map((m) => m.id)) }
}

/**
 * The items a landing closes, read in the tracker's repository between its trunk `old` and the branch tip `tip`:
 * refused while the branch still holds its claim, when it names no item (unless the landing is tracker-only), or one
 * open and not fixed; a tracker-only landing leaves open, and does not close, an item it claimed and did not fix.
 */
function landedItems(
  ctx: Context,
  branch: string,
  closes: string[],
  old: string,
  tip: string,
  trackerOnly = false,
  met: readonly string[] = [],
): Landed[] {
  const held = filesAt(ctx.trackerGit, tip, claimsDir(ctx), ".json").filter((f) => claimOf(f.text)?.branch === branch)
  if (held.length) {
    throw new Error(
      `${branch} still holds its claim (${
        held.map((f) => f.name).join(", ")
      }): release it on the branch (naima release, or claim --not-preparing) and commit the deletion`,
    )
  }
  // A requirement the landing meets is met by its test, never closed: claimed or named, it is not among what it closes.
  // A line closes every item fixed on it: the Fixes: trailers of its markers, not a claim of its own.
  const named = closes.length
    ? closes.map((r) => idOf(ctx, tip, r))
    : gateOfLine(branch) && !ctx.sibling
    ? fixedOnLine(ctx.root, branch)
    : claimedInHistory(ctx, old, branch).map((e) => e.id)
  const ids = named.filter((id) => !met.includes(id))
  if (!ids.length && (trackerOnly || met.length)) return []
  if (!ids.length) {
    throw new Error(
      `${branch} claimed no item in its commits: name what it closes with --closes <item>, for a branch whose work meets a requirement land it with --meets <requirement>, or, for a branch that changes only tracker data, land it with --tracker-only "<reason>"`,
    )
  }
  const items = [...new Set(ids)].map((id) => {
    const it = itemAt(ctx, tip, id)
    if (!it) {
      const main = trunk(ctx.trackerGit)
      const there = main && main !== branch ? itemAt(ctx, `refs/heads/${main}`, id) : null
      if (there) {
        throw new Error(
          `${there.ref} is not on ${branch}: it was filed on ${main} after the branch was cut — bring it into the branch (git checkout ${main} -- <its folder>, and commit), or merge ${main} into a branch of the trunk, then mark it fixed there`,
        )
      }
      throw new Error(`${id} is not an item on ${branch}: a landing closes an item that exists`)
    }
    return it
  })
  // A tracker-only landing changes nothing but tracker data, so an item it claimed and did not fix is one whose prose
  // it edited (a discussion that waits for the owner): it stays open, and only an item it names must be closable.
  if (trackerOnly && !closes.length) {
    for (const i of items.filter((i) => !i.closable)) ctx.out(`${i.ref} [${i.status}] stays open: the tracker-only landing edits it and does not close it`)
    return items.filter((i) => i.closable)
  }
  const open = items.filter((i) => !i.closable)
  if (open.length) {
    throw new Error(
      `${
        open.map((i) => `${i.ref} [${i.status}]`).join(", ")
      } is open and not fixed on ${branch}: a landing closes what it names — set its fixedOn on the branch, or split off what is left (naima new)`,
    )
  }
  return items
}

/** The trailer a marker carries when it landed an item fixed with nothing that verifies it, and why. */
export const NO_PROOF = "No-proof"

/** The trailers of the commits a landing brings that name an item it fixes: `Fixes:` (a development line's markers) and `Closes:`. */
function trailerIds(ctx: Context, from: string, to: string): string[] {
  const format = `--format=%(trailers:key=${FIXES},key=${CLOSES},valueonly,separator=%x1d)%x1e`
  const out = gitOrNull(ctx.root, "log", format, `${from}..${to}`) ?? ""
  return out.replaceAll("\x1e", "\n").replaceAll("\x1d", "\n").split("\n").map((v) => v.trim()).filter(Boolean)
}

/** The items whose fixedOn a landing sets: fixed at `tip` in the tracker, not at `old`. */
function newlyFixed(ctx: Context, old: string, tip: string): string[] {
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  const paths = changedFiles(ctx.trackerGit, old, tip).filter((f) => f.startsWith(data) && f.endsWith(`/${META}`))
  if (!paths.length) return []
  const before = textsAt(ctx.trackerGit, paths.map((p) => `${old}:${p}`))
  const after = textsAt(ctx.trackerGit, paths.map((p) => `${tip}:${p}`))
  const meta = (text: string | null): Record<string, unknown> => {
    try {
      return text ? (JSON.parse(text) as Record<string, unknown>) : {}
    } catch {
      return {}
    }
  }
  return after.flatMap((text, i) => {
    const now = meta(text)
    return typeof now["id"] === "string" && now["fixedOn"] && !meta(before[i] ?? null)["fixedOn"] ? [now["id"]] : []
  })
}

/**
 * The items a landing fixes besides those it names (--closes, or the claims of the branch, or the items fixed on a
 * line): the claims the branch made in its commits, the `Fixes:` and `Closes:` trailers of the commits it lands, and
 * every item whose fixedOn it sets. Read before the trunk moves; which of them are fixed is asked once it has.
 */
function alsoFixed(
  ctx: Context,
  branch: string,
  named: readonly string[],
  claims: string,
  code: { old: string; tip: string },
  trk: { old: string; tip: string },
): string[] {
  const found = [...claimedInHistory(ctx, claims, branch).map((e) => e.id), ...trailerIds(ctx, code.old, code.tip), ...newlyFixed(ctx, trk.old, trk.tip)]
  return [...new Set(found)].filter((id) => !named.includes(id))
}

/** The ids of the items that verify item `id` as `rev` has them: the link stored on either side, whatever the verifier's status. */
function verifiersAt(ctx: Context, rev: string, id: string): Set<string> {
  const req = metaAt(ctx, rev, id)
  const ids = new Set(linksOf(req?.meta ?? {}).filter((l) => l.rel === "verified-by").map((l) => l.id))
  for (const path of metaPathsWith(ctx, rev, id)) {
    const text = textsAt(ctx.trackerGit, [`${rev}:${path}`])[0]
    try {
      const meta = text ? (JSON.parse(text) as Record<string, unknown>) : {}
      if (typeof meta["id"] === "string" && linksOf(meta).some((l) => l.rel === "verifies" && l.id === id)) ids.add(meta["id"])
    } catch {
      // not an item
    }
  }
  return ids
}

/**
 * The refusal of a landing that marks an item fixed, or closes one that is fixed, while nothing is linked that verifies
 * it, as `tip` has the items: the proof is written with the fix, not owed for later. Only the items the landing names or
 * sets fixed are asked; a branch that merely touches an older fixed item is not. `reason` (--no-proof) lets it through,
 * and is returned for the marker's trailer.
 */
function requireProofs(ctx: Context, branch: string, named: readonly string[], extra: readonly string[], tip: string, reason: string | undefined): string[] {
  const fixable = ctx.registry.fields.get("fixedOn")
  // A project with no tests to link (no relation verifies, or no tests type) has nothing to ask for.
  if (!fixable || !ctx.registry.relations.has("verifies") || !ctx.registry.types.has("tests")) return []
  const bare = [...new Set([...named, ...extra])].flatMap((id) => {
    const it = metaAt(ctx, tip, id)
    if (!it || it.type === "closed" || !appliesTo(fixable, it.type) || !it.meta["fixedOn"]) return []
    return verifiersAt(ctx, tip, id).size ? [] : [`${it.type}/${it.slug}`]
  })
  if (!bare.length) return []
  if (reason === undefined) {
    throw new Error(
      `${branch} marks ${bare.join(", ")} fixed with nothing that verifies ${bare.length > 1 ? "them" : "it"}: write the test with the fix and link it ` +
        `(naima new tests "<title>", then naima link <test> verifies ${
          bare[0]
        }, on the branch), or land with --no-proof "<reason>" when no test can show it: nothing landed`,
    )
  }
  return bare
}

/** An item's meta.json as `rev` has it, found by its id, with the type its folder names; null when there is none. */
function metaAt(ctx: Context, rev: string, id: string): { type: string; slug: string; meta: Record<string, unknown> } | null {
  const paths = metaPathsWith(ctx, rev, id)
  const texts = textsAt(ctx.trackerGit, paths.map((p) => `${rev}:${p}`))
  for (const [i, text] of texts.entries()) {
    let meta: Record<string, unknown>
    try {
      meta = text === null ? {} : (JSON.parse(text) as Record<string, unknown>)
    } catch {
      continue
    }
    if (meta["id"] !== id) continue
    const [dir = "", slug = ""] = (paths[i] ?? "").slice(ctx.trackerPrefix ? ctx.trackerPrefix.length + 1 : 0).split("/")
    return { type: [...ctx.registry.types.values()].find((t) => t.dir === dir)?.id ?? dir, slug, meta }
  }
  return null
}

/** The links an item's meta.json stores. */
const linksOf = (meta: Record<string, unknown>): { rel: string; id: string }[] =>
  Array.isArray(meta["links"]) ? (meta["links"] as { rel: string; id: string }[]).filter((l) => typeof l?.rel === "string" && typeof l?.id === "string") : []

/**
 * The proofs of requirement `id` as `rev` has them — every item that verifies it, the link stored on either side —
 * split into those whose status proves it (a passed test) and those whose status refutes it, by label.
 */
function proofsAt(ctx: Context, rev: string, id: string): { proving: Map<string, string>; refuting: string[] } {
  const proving = new Map<string, string>()
  const refuting: string[] = []
  const req = metaAt(ctx, rev, id)
  const ids = new Set(linksOf(req?.meta ?? {}).filter((l) => l.rel === "verified-by").map((l) => l.id))
  for (const path of metaPathsWith(ctx, rev, id)) {
    const text = textsAt(ctx.trackerGit, [`${rev}:${path}`])[0]
    try {
      const meta = text ? (JSON.parse(text) as Record<string, unknown>) : {}
      if (typeof meta["id"] === "string" && linksOf(meta).some((l) => l.rel === "verifies" && l.id === id)) ids.add(meta["id"])
    } catch {
      // not an item
    }
  }
  for (const pid of ids) {
    const proof = metaAt(ctx, rev, pid)
    if (!proof) continue
    const statuses = ctx.registry.types.get(proof.type)?.statuses
    const status = String(proof.meta["status"] ?? "")
    const flags = statuses && Object.hasOwn(statuses, status) ? flagsOf(statuses[status]!) : []
    const name = `${proof.type}/${proof.slug}`
    if (flags.includes("refutes")) refuting.push(name)
    else if (flags.includes("proves")) proving.set(pid, name)
  }
  return { proving, refuting }
}

/**
 * The ids of the requirements `refs` names that `branch` meets: each a requirement on the branch tip with an item that
 * verifies it and passed there, which did not prove it on the trunk at `old` (the branch marked it passed or linked
 * it), and none that refutes it; anything else is refused, nothing written.
 */
function metRequirements(ctx: Context, branch: string, refs: readonly string[], old: string, tip: string): Landed[] {
  return [...new Set(refs.map((r) => idOf(ctx, tip, r)))].map((id) => {
    const req = metaAt(ctx, tip, id)
    if (!req) throw new Error(`${id} is not an item on ${branch}: --meets names a requirement that exists`)
    const ref = `${req.type}/${req.slug}`
    if (req.type !== REQUIREMENTS) {
      throw new Error(`${ref} is not a requirement: --meets names a requirement, met by its passed test; a todo or a bug is closed, with --closes`)
    }
    const { proving, refuting } = proofsAt(ctx, tip, id)
    if (refuting.length) throw new Error(`${ref} is refuted on ${branch} by ${refuting.join(", ")}: a landing meets a requirement nothing refutes`)
    if (!proving.size) {
      throw new Error(
        `${ref} has no passed item that verifies it on ${branch}: naima link <test> verifies ${ref}, run it, set it passed on the branch and commit, then land with --meets`,
      )
    }
    const before = proofsAt(ctx, old, id).proving
    if ([...proving.keys()].every((p) => before.has(p))) {
      throw new Error(
        `${ref} was already proven on the trunk, by ${
          [...before.values()].join(", ")
        }: ${branch} marked no test of it passed, so its landing does not meet it — name what it closes with --closes`,
      )
    }
    return { id, ref, closable: false, status: String(req.meta["status"] ?? "") }
  })
}

/** The field an item names the commits that fixed it in, when a plugin declares it: a list of hashes. */
const COMMITS = "commits"

/** The subject of the commit that records a marker in the items it closes. */
const recordSubject = (marker: string): string => `Record ${marker.slice(0, 12)} in the items it closes`

/**
 * Add the marker to the commits of each item it closes whose type has that field, in one commit on the trunk right
 * after the marker: the marker cannot name itself, and close asks for a commit reachable from the trunk. A failure
 * leaves the landing standing and says the hand step.
 */
function recordMarker(ctx: Context, marker: string, ids: string[], alsoFixed: readonly string[] = []): void {
  const def = ctx.registry.fields.get(COMMITS)
  if (!def || def.kind !== "strings") return
  ctx.reload()
  const files: string[] = []
  const refs: string[] = []
  try {
    for (const id of [...ids, ...alsoFixed.filter((id) => !ids.includes(id))]) {
      const item = ctx.repo.byId.get(id)
      if (!item || !appliesTo(def, item.type)) continue
      // An item the landing does not name is recorded only when it is fixed: the marker is what fixed it.
      if (!ids.includes(id) && (!item.meta["fixedOn"] || item.type === "closed")) continue
      const had = Array.isArray(item.meta[COMMITS]) ? (item.meta[COMMITS] as unknown[]).filter((h): h is string => typeof h === "string") : []
      if (had.includes(marker)) continue
      saveMeta(ctx, { ...item, meta: { ...item.meta, [COMMITS]: [...had, marker] } })
      files.push(relative(ctx.trackerGit, join(item.dir, META)))
      // The line its history takes for the record, when it keeps one.
      if (existsSync(join(item.dir, HISTORY))) files.push(relative(ctx.trackerGit, join(item.dir, HISTORY)))
      refs.push(label(item))
    }
    if (!files.length) return
    // In sibling mode the record is a tracker commit: it names the code marker it records, as every tracker commit does.
    const text = ctx.sibling ? `${recordSubject(marker)}\n\n${CODE_TRAILER}: ${marker}\n${CLI_TRAILER}: land\n` : recordSubject(marker)
    const r = runGit(ctx.trackerGit, ["commit", "-q", "-m", text, "--", ...files])
    if (!r.ok) throw new Error(`git commit: ${gitReason(r)}`)
    ctx.out(`recorded ${marker.slice(0, 12)} in the commits of ${refs.join(", ")}`)
  } catch (e) {
    ctx.err(`could not record ${marker.slice(0, 12)} in the items it closes (${message(e)}): naima set <item> commits=${marker}, and commit it`)
  } finally {
    ctx.reload()
  }
}

/**
 * Whether a commit made on the trunk right after `marker` is the record land makes: it changes only the meta.json of
 * items the marker closes, and in each only adds the marker to commits.
 */
export function recordsMarker(ctx: Context, sha: string, files: { status: string; path: string }[], marker: { sha: string; closes: string[] }): boolean {
  if (!files.length) return false
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  for (const { status, path } of files) {
    if ((status === "M" || status === "A") && path.startsWith(data) && path.endsWith(`/${HISTORY}`)) continue // the line its history takes
    if (status !== "M" || !path.startsWith(data) || !path.endsWith(`/${META}`)) return false
    const [before, after] = textsAt(ctx.trackerGit, [`${sha}^:${path}`, `${sha}:${path}`])
    let a: Record<string, unknown>, b: Record<string, unknown>
    try {
      a = JSON.parse(before ?? "") as Record<string, unknown>
      b = JSON.parse(after ?? "") as Record<string, unknown>
    } catch {
      return false
    }
    // The items the marker closes, and the ones it fixed without closing (a fixedOn the branch set on an item it did not
    // name: waiting for its proof, or landed under --no-proof or --tracker-only).
    if (typeof b["id"] !== "string" || !(marker.closes.includes(b["id"]) || b["fixedOn"])) return false
    const had = Array.isArray(a[COMMITS]) ? a[COMMITS] as unknown[] : []
    if (!isDeepStrictEqual(b[COMMITS], [...had, marker.sha])) return false
    const { [COMMITS]: _a, ...restA } = a
    const { [COMMITS]: _b, ...restB } = b
    if (!isDeepStrictEqual(restA, restB)) return false
  }
  return true
}

/** The message of the code marker landing `branch` in sibling mode: no item, only the tracker commit it pairs with, and the code's own trailers. */
export const codeMarkerMessage = (branch: string, tracker: string, trailers: string[] = []): string =>
  `Land ${branch}\n\n${[`${TRACKER_TRAILER}: ${tracker}`, ...trailers].join("\n")}\n`

/** A first-parent commit of a trunk carrying the trailer asked for: its subject, its parents and the trailer's value. */
interface Paired {
  sha: string
  parents: string[]
  subject: string
  value: string
  closes: string[]
}

/** The newest `limit` first-parent commits of `main` in `repo` that carry the trailer `key`, newest first. */
function pairedOn(repo: string, main: string, key: string, limit = 500): Paired[] {
  const format = `%H%x1f%P%x1f%s%x1f%(trailers:key=${key},valueonly,separator=%x1d)%x1f%(trailers:key=${CLOSES},valueonly,separator=%x1d)%x1e`
  const out = gitOrNull(repo, "log", "--first-parent", `-n${limit}`, `--format=${format}`, `refs/heads/${main}`) ?? ""
  return out.split("\x1e").map((r) => r.replace(/^\n/, "")).filter(Boolean).flatMap((r) => {
    const [sha = "", parents = "", subject = "", value = "", closes = ""] = r.split("\x1f")
    const v = value.split("\x1d")[0]?.trim() ?? ""
    return v ? [{ sha, parents: parents.split(" ").filter(Boolean), subject, value: v, closes: closes.split("\x1d").map((c) => c.trim()).filter(Boolean) }] : []
  })
}

/** The branch a marker lands, from its subject `Land <branch>`. */
const landedBranch = (subject: string): string | null => subject.match(/^Land (\S+)$/)?.[1] ?? null

/** Read a branch tip's tree into a main checkout standing at `from`, refusing to overwrite an untracked file. */
const takeTree = (repo: string, from: string, tree: string) => runGit(repo, ["read-tree", "-m", "-u", from, tree])

/**
 * Land `branch` in sibling mode, both sides. The tracker's trunk takes a marker first — the items it closes in
 * `Closes:`, the code tip in `Code:` — then the code's trunk takes one naming that tracker marker in `Tracker:` and
 * nothing of the tracker else; last, the tracker records the code marker in the items it closes, in a commit whose
 * `Code:` names it. Two repositories cannot move at once: a failure after the tracker moved says the command that
 * finishes the landing, `land --repair`, and `landings-paired` notes it until then.
 */
async function landBoth(
  ctx: Context,
  branch: string,
  closes: string[],
  noChangeNote: string | undefined,
  stale: string | undefined,
  trackerOnly: string | undefined,
  meets: readonly string[] = [],
  noProof?: string,
): Promise<number> {
  const code = sideOf(ctx.root, branch, "", false, ctx.out)
  const trk = sideOf(ctx.trackerGit, branch, " in the tracker", true, ctx.out)
  if (code.old === code.tip && trk.old === trk.tip) throw new Error(`${branch} has nothing ${code.main} lacks, in the code or in the tracker: nothing to land`)
  if (trackerOnly !== undefined) {
    if (trk.old === trk.tip) throw new Error(`${branch} changes nothing in the tracker: --tracker-only has nothing to land`)
    const refusal = notTrackerOnly(branch, changedFiles(ctx.root, code.old, code.tip))
    if (refusal) throw new Error(refusal)
  }
  const met = metRequirements(ctx, branch, meets, trk.old, trk.tip)
  const items = landedItems(ctx, branch, closes, trk.old, trk.tip, trackerOnly !== undefined, met.map((m) => m.id))
  const ids = items.map((i) => i.id)
  const extra = alsoFixed(ctx, branch, ids, trk.old, code, trk)
  const unproven = requireProofs(ctx, branch, ids, extra, trk.tip, noProof)
  const codeMoves = code.old !== code.tip
  if (codeMoves) guardLandingMessages(ctx, branch, code.old, code.tip)
  const trailers = codeMoves ? changeNoteTrailers(ctx, branch, code.old, code.tip, noChangeNote) : []
  const codeTree = mustGit(ctx.root, "rev-parse", `${code.tip}^{tree}`)
  const trkTree = mustGit(ctx.trackerGit, "rev-parse", `${trk.tip}^{tree}`)
  const changed = [
    ...changedFiles(ctx.root, code.old, code.tip),
    ...changedFiles(ctx.trackerGit, trk.old, trk.tip).map((f) => `${ctx.trackerDir}/${f}`),
  ]
  // Both checkouts take the branch tips' files, the trunks still where they were: the landing checks read them there.
  noteLanding(ctx.root, code.old, codeTree)
  const synced = takeTree(ctx.root, code.old, codeTree)
  if (!synced.ok) {
    forgetLanding(ctx.root)
    throw new Error(`the main checkout could not take ${branch}'s files (${gitReason(synced)}): nothing landed`)
  }
  const backCode = (): void => {
    const r = takeTree(ctx.root, codeTree, code.old)
    if (r.ok) forgetLanding(ctx.root)
    if (!r.ok) ctx.err(`the main checkout could not go back to ${code.main}'s files (${gitReason(r)}): git checkout -f ${code.main}`)
  }
  const backTracker = (): void => {
    const r = takeTree(ctx.trackerGit, trkTree, trk.old)
    if (r.ok) forgetLanding(ctx.trackerGit)
    if (!r.ok) ctx.err(`the tracker could not go back to its ${trk.main}'s files (${gitReason(r)}): git -C ${ctx.trackerDir} checkout -f ${trk.main}`)
  }
  noteLanding(ctx.trackerGit, trk.old, trkTree)
  const trkSynced = takeTree(ctx.trackerGit, trk.old, trkTree)
  if (!trkSynced.ok) {
    forgetLanding(ctx.trackerGit)
    backCode()
    throw new Error(`the tracker could not take ${branch}'s files (${gitReason(trkSynced)}): nothing landed`)
  }
  let tm: string
  try {
    const { refused, notCurrent, owed } = await landingChecksAtTip(ctx, { branch, from: code.old, to: code.tip, changed })
    if (refused.length) throw refusedLanding(branch, refused)
    const own: string[] = [...owedTrailer(owed)]
    if (notCurrent.length && stale === undefined) {
      throw new Error(
        `${branch} changes what has proofs not current:\n${notCurrent.map((l) => `  ${l}`).join("\n")}\n` +
          `run them on the branch and commit their runs (naima verify, naima metrics run --record), or land with --stale-proofs "<reason>" when they cannot be made current before landing: nothing landed`,
      )
    }
    if (notCurrent.length) {
      // The reason may name tracker content: it is recorded in the tracker's marker only.
      own.push(`${STALE_PROOFS}: ${stale!.trim()}`)
      for (const l of notCurrent) ctx.out(`${l} — landed anyway: ${stale!.trim()}`)
    }
    if (trackerOnly !== undefined) own.push(`${TRACKER_ONLY}: ${trackerOnly}`)
    own.push(...meetsTrailers(met), ...orderedTrailer(ctx))
    if (unproven.length && noProof !== undefined) own.push(`${NO_PROOF}: ${noProof.trim()}`)
    const parents = trk.tip === trk.old ? ["-p", trk.old] : ["-p", trk.old, "-p", trk.tip]
    const made = runGit(ctx.trackerGit, [...ownIdentity(ctx.trackerGit), "commit-tree", trkTree, ...parents, "-F", "-"], {
      input: markerMessage(branch, ids, [`${CODE_TRAILER}: ${code.tip}`, ...own, `${CLI_TRAILER}: land`]),
    })
    if (!made.ok) throw new Error(`git commit-tree: ${gitReason(made)}`)
    tm = made.out.trim()
    moveTrunk(ctx.trackerGit, trk.main, tm, trk.old, `land: ${branch}`)
    forgetLanding(ctx.trackerGit)
  } catch (e) {
    backCode()
    backTracker()
    ctx.reload()
    throw e
  }
  ctx.out(`landed ${branch} on the tracker's ${trk.main}: ${tm.slice(0, 12)}, ${closingLine(items, trackerOnly, met)}`)
  let cm: string | null = null
  if (codeMoves) {
    try {
      const made = runGit(ctx.root, [...ownIdentity(ctx.root), "commit-tree", codeTree, "-p", code.old, "-p", code.tip, "-F", "-"], {
        input: codeMarkerMessage(branch, tm, trailers),
      })
      if (!made.ok) throw new Error(`git commit-tree: ${gitReason(made)}`)
      cm = made.out.trim()
      const r = runGit(ctx.root, ["update-ref", "-m", `land: ${branch}`, `refs/heads/${code.main}`, cm, code.old])
      if (!r.ok) throw new Error(trunkNotMoved(ctx.root, code.main, code.old, r))
      forgetLanding(ctx.root)
    } catch (e) {
      backCode()
      ctx.reload()
      throw new Error(`${message(e)} — the tracker has landed ${branch} and the code has not: naima land ${branch} --repair finishes it`)
    }
    ctx.out(`landed ${branch} on ${code.main}: ${cm.slice(0, 12)}, naming tracker commit ${tm.slice(0, 12)} and nothing else of the tracker`)
  } else {
    forgetLanding(ctx.root)
    ctx.out(`${branch} changes no code: ${code.main} stays at ${code.old.slice(0, 12)}, which the tracker's marker names`)
  }
  if (unproven.length) ctx.out(`${unproven.join(", ")} landed with nothing that verifies ${unproven.length > 1 ? "them" : "it"}: ${noProof!.trim()}`)
  recordMarker(ctx, cm ?? code.tip, ids, extra)
  await closeLanded(ctx, ids, changedFiles(ctx.trackerGit, trk.old, trk.tip))
  await reportLanding(ctx, { branch, from: code.old, to: cm ?? code.old, changed })
  if (cm) moveSubmodules(ctx, code.old, cm)
  ctx.out(nextAfterLanding(branch))
  await goalReached(ctx, branch, ids)
  return 0
}

/**
 * Land `branch` on the line of `gate` as one marker: a merge whose first parent is the line, whose tree is the branch
 * tip's, moved with the same compare-and-swap. It closes nothing: an item's work is recorded as fixed there, in a
 * `Fixes:` trailer per item, and closes when the line lands on the trunk; a branch that brings the trunk into the line
 * is a sync, recorded in a `Sync:` trailer naming the trunk commit it merged, and may carry no item's work. Neither the
 * main checkout nor the trunk is touched. The landing checks run first, on the branch tip's files (lineLandingChecks).
 */
export async function landOnLine(ctx: Context, branch: string, gate: string, closes: string[], noChangeNote?: string): Promise<number> {
  if (noChangeNote !== undefined && (!noChangeNote.trim() || noChangeNote.includes("\n"))) throw new Error(`--no-change-note takes the reason, on one line`)
  const line = lineBranch(gate)
  const trees = worktrees(ctx.root)
  if (!trees[0]?.self) throw new Error(`land runs from the main checkout: ${trees[0]?.path ?? "the main worktree"} — only the coordinator lands`)
  const on = trees.find((w) => w.branch === line)
  if (on) throw new Error(`${on.path} stands on ${line}: a line is moved by landings only — switch that worktree to another branch first`)
  const main = trunk(ctx.root)
  if (!main) throw new Error("no trunk (main, master, or origin's HEAD): nothing to measure the line against")
  const old = mustGit(ctx.root, "rev-parse", `refs/heads/${line}`)
  const tip = gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `refs/heads/${branch}^{commit}`)
  if (!tip) throw new Error(`no branch ${branch}`)
  if (!isAncestor(ctx.root, old, tip)) {
    throw new Error(`${line} is not an ancestor of ${branch}: merge ${line} into the branch (git merge ${line}, on the branch) and run its gates again`)
  }
  if (old === tip) throw new Error(`${branch} has nothing ${line} lacks: nothing to land`)
  const base = gitOrNull(ctx.root, "merge-base", main, tip)
  const sync = base && !isAncestor(ctx.root, base, old) ? base : null
  let ids: string[] = []
  let trailers: string[]
  if (sync) {
    if (closes.length || claimedInHistory(ctx, old, branch).length) {
      throw new Error(`${branch} brings ${main} into ${line} and claims items: a sync carries no item's work — land the items on their own branches`)
    }
    trailers = [`${SYNC}: ${sync}`]
  } else {
    ids = landedItems(ctx, branch, closes, old, tip).map((i) => i.id)
    trailers = ids.map((id) => `${FIXES}: ${id}`)
  }
  // A landing on a line asks for no change note: the line's landing on the trunk does. A reason given is kept on the marker.
  if (noChangeNote !== undefined) trailers.push(`${NO_CHANGE_NOTE}: ${noChangeNote.trim()}`)
  guardLandingMessages(ctx, branch, old, tip)
  trailers.push(...owedTrailer(await lineLandingChecks(ctx, { branch, from: old, to: tip, changed: changedFiles(ctx.root, old, tip), closes: ids })))
  trailers.push(...orderedTrailer(ctx))
  const made = runGit(ctx.root, [...ownIdentity(ctx.root), "commit-tree", `${tip}^{tree}`, "-p", old, "-p", tip, "-F", "-"], {
    input: `Land ${branch}\n\n${trailers.join("\n")}\n`,
  })
  if (!made.ok) throw new Error(`git commit-tree: ${gitReason(made)}`)
  const marker = made.out.trim()
  moveTrunk(ctx.root, line, marker, old, `land: ${branch}`)
  const refs = ids.map((id) => ctx.repo.byId.get(id)).map((i, n) => (i ? label(i) : ids[n]))
  ctx.out(
    `landed ${branch} on ${line}: ${marker.slice(0, 12)}, ${
      sync ? `syncing it with ${main} at ${sync.slice(0, 12)}` : `fixing ${refs.join(", ")} there: they close when ${line} lands on ${main}`
    }`,
  )
  if (sync && branch === `${SYNC_PREFIX}${gate}`) return removeSync(ctx, branch, line)
  ctx.out(nextAfterLanding(branch))
  // The landing that crosses a threshold of the line's milestone starts its checkpoint (in the line's checkout).
  await planAfterLanding(ctx, [gate])
  return 0
}

/** A sync branch landed on its line is done: its worktree, once clean, and the branch go, so that the next sync can start. */
function removeSync(ctx: Context, branch: string, line: string): number {
  const tree = worktrees(ctx.root).find((w) => w.branch === branch)
  if (tree) {
    const dirty = gitOrNull(tree.path, "status", "--porcelain", "--untracked-files=all")
    let unsaved: string | null = null
    try {
      if (dirty === "") { for (const l of keepSubmoduleCommits(ctx.root, tree.path)) ctx.out(l) }
    } catch (e) {
      unsaved = e instanceof Error ? e.message : String(e)
    }
    const removed = dirty === "" && !unsaved ? runGit(ctx.root, ["worktree", "remove", "--force", tree.path]) : null
    if (!removed?.ok) {
      ctx.out(
        `kept ${tree.path}: ${
          unsaved ?? (removed ? gitReason(removed) : "it holds files not committed")
        } — naima prune --branch ${branch} --write once it is clean`,
      )
      return 0
    }
  }
  mustGit(ctx.root, "branch", "-D", branch)
  ctx.out(`removed ${tree ? `${tree.path} and ` : ""}${branch}: its merge is on ${line}`)
  return 0
}

/**
 * Withdraw the fixed mark of `ref` on the line of `gate` (naima line unfix): one marker on the line, a merge whose first
 * parent is the line and whose second a commit of the line's tree with the item's fixedOn removed, its message giving
 * the reason and an Unfixes: trailer naming the item, so that fixedOnLine leaves it out and the line's landing on the
 * trunk leaves it open. The item's work stays on the line. Moved with the compare-and-swap of a landing; neither the main
 * checkout nor the trunk is touched.
 */
export function unfixOnLine(ctx: Context, gate: string, ref: string, reason: string): number {
  const why = reason.trim()
  if (!why || why.includes("\n")) throw new Error("--reason takes why the mark is withdrawn, on one line")
  const leaks = findPrivate(why, privateContext())
  if (leaks.length) {
    throw new Error(
      `the reason holds private infrastructure, which no repository carries: ${
        leaks.map((f) => `${KINDS[f.kind].says} ${JSON.stringify(f.text)} — write ${KINDS[f.kind].placeholder}`).join("; ")
      }: nothing withdrawn`,
    )
  }
  const line = lineBranch(gate)
  const trees = worktrees(ctx.root)
  if (!trees[0]?.self) throw new Error(`line unfix runs from the main checkout: ${trees[0]?.path ?? "the main worktree"} — only the coordinator moves a line`)
  const on = trees.find((w) => w.branch === line)
  if (on) throw new Error(`${on.path} stands on ${line}: a line is moved by markers only — switch that worktree to another branch first`)
  const main = trunk(ctx.root)
  if (!main) throw new Error("no trunk (main, master, or origin's HEAD): nothing to measure the line against")
  const old = mustGit(ctx.root, "rev-parse", `refs/heads/${line}`)
  const id = idOf(ctx, old, ref)
  const shown = ctx.repo.byId.get(id) ? label(ctx.repo.byId.get(id)!) : ref
  if (!fixedOnLine(ctx.root, line).includes(id)) {
    throw new Error(`${shown} is not fixed on ${line}: only a mark standing there is withdrawn — naima line list names the items fixed on it`)
  }
  let tree = mustGit(ctx.root, "rev-parse", `${old}^{tree}`)
  const paths = metaPathsWith(ctx, old, id)
  for (const [n, text] of textsAt(ctx.trackerGit, paths.map((p) => `${old}:${p}`)).entries()) {
    let meta: Record<string, unknown>
    try {
      meta = JSON.parse(text ?? "") as Record<string, unknown>
    } catch {
      continue
    }
    if (meta["id"] !== id || meta["fixedOn"] === undefined) continue
    delete meta["fixedOn"]
    tree = treeWith(ctx.root, old, paths[n]!, JSON.stringify(meta, null, 2) + "\n")
    break
  }
  const commit = (parents: string[], text: string): string => {
    const r = runGit(ctx.root, [...ownIdentity(ctx.root), "commit-tree", tree, ...parents.flatMap((p) => ["-p", p]), "-F", "-"], { input: text })
    if (!r.ok) throw new Error(`git commit-tree: ${gitReason(r)}`)
    return r.out.trim()
  }
  const side = commit([old], `Withdraw the fixed mark of ${shown} on ${line}\n\n${why}\n`)
  const marker = commit([old, side], `Unfix ${shown} on ${line}\n\n${why}\n\n${UNFIXES}: ${id}\n`)
  moveTrunk(ctx.root, line, marker, old, `unfix: ${id}`)
  ctx.out(`withdrew the fixed mark of ${shown} on ${line}: ${marker.slice(0, 12)} — it stays open when ${line} lands on ${main}`)
  return 0
}

/** The tree of `rev` with the file at `path` (from the repository's top) holding `text`, written through an index of its own. */
function treeWith(root: string, rev: string, path: string, text: string): string {
  const state = stateDir(root)
  if (!state) throw new Error("this is not a git repository")
  mkdirSync(state, { recursive: true })
  const env = { GIT_INDEX_FILE: join(state, `tree-${randomUUID()}.index`) }
  try {
    const blob = runGit(root, ["hash-object", "-w", "--stdin"], { input: text })
    if (!blob.ok) throw new Error(`git hash-object: ${gitReason(blob)}`)
    for (const args of [["read-tree", rev], ["update-index", "--cacheinfo", `100644,${blob.out.trim()},${path}`]]) {
      const r = runGit(root, args, { env })
      if (!r.ok) throw new Error(`git ${args[0]}: ${gitReason(r)}`)
    }
    const written = runGit(root, ["write-tree"], { env })
    if (!written.ok) throw new Error(`git write-tree: ${gitReason(written)}`)
    return written.out.trim()
  } finally {
    rmSync(env.GIT_INDEX_FILE, { force: true })
  }
}

/** The sorted JSON of a value: the same for the same pin whatever order its keys are written in. */
const canonical = (v: unknown): string =>
  JSON.stringify(
    v,
    (_k, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) : x),
  )

/** What decides the code a project's plugins run: each plugin's name, whether it is on, and its source or replacement, as naima.json says. */
export function pluginCode(plugins: Record<string, { enabled?: boolean; source?: unknown; replacedBy?: unknown }> | undefined): string {
  return canonical(
    Object.entries(plugins ?? {}).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map((
      [name, p],
    ) => [name, p?.enabled !== false, p?.source ?? null, p?.replacedBy ?? null]),
  )
}

/**
 * The context a landing check on the checkout `made` runs in: this one, when the checkout loads the same plugins at the same
 * pins; else the checkout opened as it is (its naima.json, its plugins at its pins), so that a check is the tip's own and not
 * the one of the program's or the host's checkout that happens to run it (a host's checkout that is left at an older stance
 * pin asked the UI stance's older rules of a tip that pins its newer ones).
 */
export async function tipContext(ctx: Context, made: Context): Promise<Context> {
  if (!ctx.reopen) return made
  let tip: string
  try {
    tip = pluginCode(
      (JSON.parse(readFileSync(join(made.trackerRoot, DATA_FILE), "utf8")) as {
        plugins?: Record<string, { enabled?: boolean; source?: unknown; replacedBy?: unknown }>
      }).plugins,
    )
  } catch {
    return made
  }
  if (tip === pluginCode(ctx.config.plugins)) return made
  return await ctx.reopen({ root: made.root, data: made.trackerRoot }, { out: ctx.out, err: ctx.err, now: ctx.now })
}

/** `naima landing-check`: one landing check on a commit's files, in a checkout of it, its findings on one line. */
export const landingCheckCommand: Command = {
  name: "landing-check",
  says:
    "run one landing check on a commit's files, in a checkout of that commit made for the check and removed after, and print what it found on one line: what naima land runs on the landing host, through naima run --host, for a heavy check",
  enforces:
    "reads only: the checkout is a detached worktree in Naima's state folder in the git directory, with each submodule it pins as a worktree of the submodule's own repository in this checkout at the pinned commit (nothing fetched), removed when the check ends; the findings are printed as JSON on the line that starts with NAIMA-LANDING-CHECK — what fails, what is not current, what could not be asked — and the exit is 0 whatever they are, other than 0 only when the check could not be run at all",
  usage: "landing-check <commit> --from <commit> --check <name> [--full]",
  long: { reports: "a line to $NAIMA_RUN_PROGRESS at each stage: the checkout of the commit, then the check" },
  options: [
    { name: "--from", says: "the commit the landing starts from, the trunk or the line before it: the files changed are those between it and the commit" },
    { name: "--check", says: "the landing check to run, by the name its plugin gives it" },
    {
      name: "--full",
      says: "read every file of the commit as changed, as a checkpoint runs a heavy check in full, instead of those between --from and the commit",
    },
  ],
  examples: ["landing-check refs/naima/landing/landing-ui-stance-checks-0123abcd4567 --from 89ab0123cdef --check ui-stance-checks"],
  async run(args, ctx) {
    const p = parse(args, { from: { type: "string" }, check: { type: "string" }, full: { type: "boolean" } })
    const [rev, ...rest] = p.positionals
    const from = str(p, "from")
    const name = str(p, "check")
    if (!rev || rest.length || !from || !name) throw usageError(this)
    const tip = gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `${rev}^{commit}`)
    const base = from === EMPTY_TREE ? from : gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `${from}^{commit}`)
    if (!tip || !base) throw new Error(`no commit ${tip ? from : rev} here`)
    const progress = progressFor(ctx.err)
    progress.overall(0, 2, "stages")
    progress.stage("checkout")
    const made = checkoutAt(ctx, tip)
    try {
      const own = await tipContext(ctx, made.ctx)
      const contribution = own.registry.contributions("landing-reports").find((c) => c.name === name)
      if (!contribution) throw new Error(`no landing check ${name} here: naima docs lists the landing reports the plugins contribute`)
      progress.overall(1, 2, "stages")
      progress.stage(name)
      const found = await runCheck(own, contribution.value as LandingReport, {
        branch: rev,
        from: base,
        to: tip,
        changed: bool(p, "full") ? wholeTree(ctx.root, tip) : changedFiles(ctx.root, base, tip),
        ...(bool(p, "full") ? { full: true } : {}),
      })
      progress.overall(2, 2, "stages")
      ctx.out(`${LANDING_CHECK_LINE}${JSON.stringify(found)}`)
    } finally {
      progress.end()
      made.dispose()
    }
    return 0
  },
}

/** The trailers naming each requirement a landing meets. */
const meetsTrailers = (met: readonly Landed[]): string[] => met.map((m) => `${MEETS}: ${m.id}`)

/** What a landing closes and meets, as its report says it; a tracker-only landing, or one that meets a requirement, may close nothing. */
const closingLine = (items: Landed[], trackerOnly: string | undefined, met: readonly Landed[] = []): string =>
  [
    ...(items.length ? [`closing ${items.map((i) => i.ref).join(", ")}`] : []),
    ...(met.length ? [`meeting ${met.map((m) => m.ref).join(", ")}`] : []),
    ...(trackerOnly !== undefined ? [`tracker data only: ${trackerOnly}`] : []),
  ].join("; ")

/** What follows a landing: the prune. Closing its proven items is the landing's own last step (closeLanded). */
/**
 * A line landing on the trunk is its goal reached: in checkpoint mode that runs the checkpoint for the gate. The landing
 * stands whatever the checkpoint finds; a failure is recorded, says so, and blocks the gate.
 */
async function goalReached(ctx: Context, branch: string, ids: readonly string[] = []): Promise<void> {
  const gate = gateOfLine(branch)
  if (gate) await checkpointAfter(ctx, gate)
  else await planAfterLanding(ctx, gatesOfItems(ctx, ids))
}

/** The gates the items name, read by name (the gates plugin owns the field). */
function gatesOfItems(ctx: Context, ids: readonly string[]): string[] {
  ctx.reload()
  const out = new Set<string>()
  for (const id of ids) {
    const g = ctx.repo.byId.get(id)?.meta["gate"]
    for (const v of Array.isArray(g) ? g : g === undefined ? [] : [g]) if (typeof v === "string") out.add(v)
  }
  return [...out]
}

/**
 * After a landing, in a project that plans its heavy checks: the planned point a landing's items cross starts now, detached
 * (naima check-plan --start), so the landing never waits for it. Whatever it finds is said; the landing stands.
 */
async function planAfterLanding(ctx: Context, gates: readonly string[]): Promise<void> {
  if (!planActive(ctx)) return
  try {
    for (const l of await startDue(ctx, { crossed: gates })) ctx.out(`check plan: ${l}`)
  } catch (e) {
    ctx.out(`check plan: not started — ${e instanceof Error ? e.message : String(e)}`)
  }
}

const nextAfterLanding = (branch: string): string => `next: naima prune --branch ${branch} --write`

/** Whether `item` is fixed and its proof has passed: fixedOn set, an item verifying it proves it and none refutes it. */
function provenFix(ctx: Context, item: Item): boolean {
  const fixable = ctx.registry.fields.get("fixedOn")
  if (!fixable || !appliesTo(fixable, item.type) || !item.meta["fixedOn"]) return false
  const proofs = linked(ctx, item, "verified-by")
  return proofs.some((p) => proves(ctx, p)) && !proofs.some((p) => refutes(ctx, p))
}

/**
 * The last step of a landing: close, through naima close and every check it makes, each item the landing names, or
 * whose proof it changed (`changed`, the tracker's files it changed, from its repository), that is fixed and whose
 * proof has passed, and commit the closes on the trunk in one commit that only closes items, as the trunk takes it.
 * An item it names that is fixed and whose proof has not passed is said, waiting for its proof: the landing of that
 * proof closes it. A close refused leaves the landing standing and says why.
 */
async function closeLanded(ctx: Context, ids: readonly string[], changed: readonly string[]): Promise<void> {
  const close = ctx.registry.commands.get("close")
  const fixable = ctx.registry.fields.get("fixedOn")
  if (!close || !fixable) return
  ctx.reload()
  const touched = new Set(changed)
  const changedItem = (i: Item): boolean => {
    const dir = relative(ctx.trackerGit, i.dir).replaceAll("\\", "/")
    return [...touched].some((f) => f.startsWith(`${dir}/`))
  }
  const named = new Set(ids)
  const live = ctx.repo.items.filter((i) => i.type !== "closed" && appliesTo(fixable, i.type) && !!i.meta["fixedOn"])
  const candidates = live.filter((i) => named.has(i.meta.id) || linked(ctx, i, "verified-by").some(changedItem))
  const ready = candidates.filter((i) => provenFix(ctx, i))
  for (const i of candidates.filter((c) => named.has(c.meta.id) && !ready.includes(c))) {
    const proofs = linked(ctx, i, "verified-by")
    ctx.out(
      proofs.length
        ? `${label(i)} is fixed, waiting for its proof (${
          proofs.map((p) => `${label(p)} [${p.meta.status}]`).join(", ")
        }): the landing that marks it passed closes it`
        : `${label(i)} is fixed, and nothing verifies it: link the test that proves it (verifies), and its landing closes it`,
    )
  }
  if (!ready.length) return
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  const before = trackerChanges(ctx.trackerGit)
  // All in one close, which reads the checks once; what it refuses it says, and the landing stands.
  let why = ""
  try {
    ctx.reload()
    await close.run(ready.map((i) => i.meta.id), ctx)
  } catch (e) {
    why = ` (${message(e)})`
  }
  ctx.reload()
  const closed: string[] = []
  for (const i of ready) {
    if (ctx.repo.byId.get(i.meta.id)?.type === "closed") closed.push(label(i))
    else ctx.err(`${label(i)} is fixed and proven, and was not closed${why}: naima close ${label(i)}`)
  }
  ctx.reload()
  const after = trackerChanges(ctx.trackerGit)
  const paths = [...after].filter(([p, s]) => before.get(p) !== s && p.startsWith(data)).map(([p]) => p)
  if (!closed.length || !paths.length) return
  const failed = commitTrackerPaths(ctx.trackerGit, "close", paths)
  if (failed) ctx.err(`closed ${closed.join(", ")}, and the close is not committed (${failed}): commit it on the trunk, as naima close made it`)
  else ctx.out(`closed ${closed.join(", ")}: fixed, and proven by a passed proof`)
  ctx.reload()
}

/** The ids of the items a tracker marker closes whose type records commits and that do not record `commit` yet. */
function unrecorded(ctx: Context, ids: string[], commit: string): string[] {
  const def = ctx.registry.fields.get(COMMITS)
  if (!def || def.kind !== "strings") return []
  ctx.reload()
  return ids.filter((id) => {
    const item = ctx.repo.byId.get(id)
    if (!item || !appliesTo(def, item.type)) return false
    const had = Array.isArray(item.meta[COMMITS]) ? item.meta[COMMITS] as unknown[] : []
    return !had.includes(commit)
  })
}

/**
 * `land <branch> --repair`: finish a landing that moved one repository and not the other. From the newest tracker
 * marker of `branch`: the code marker it lacks is made from the code commit its `Code:` trailer names, and the record
 * of the code marker in the items it closes is made when missing. Idempotent: a landing paired on both sides is left
 * as it is, and said.
 */
function repairLanding(ctx: Context, branch: string): number {
  const cmain = trunk(ctx.root)
  const tmain = trunk(ctx.trackerGit)
  if (!cmain || !tmain) throw new Error("no trunk (main, master, or origin's HEAD) in the code or in the tracker: nothing to repair")
  for (const [repo, main, name] of [[ctx.root, cmain, ""], [ctx.trackerGit, tmain, " in the tracker"]] as const) {
    const trees = worktrees(repo)
    if (!trees[0]?.self || currentBranch(repo) !== main) {
      throw new Error(`land --repair runs from the main checkout, on ${main}${name}: ${trees[0]?.path ?? "the main worktree"} — only the coordinator lands`)
    }
    const dirty = gitOrNull(repo, "status", "--porcelain", "--untracked-files=no") ?? ""
    if (dirty) throw new Error(`the main checkout${name} has uncommitted changes to tracked files: commit or set them aside first\n${dirty}`)
  }
  const tm = pairedOn(ctx.trackerGit, tmain, CODE_TRAILER).find((m) => landedBranch(m.subject) === branch && m.closes.length)
  if (!tm) throw new Error(`${branch} has no landing on the tracker's ${tmain}: naima land ${branch}`)
  let cm = pairedOn(ctx.root, cmain, TRACKER_TRAILER).find((m) => m.value === tm.sha)?.sha ?? null
  let did = false
  if (!cm && !isAncestor(ctx.root, tm.value, cmain)) {
    const old = mustGit(ctx.root, "rev-parse", `refs/heads/${cmain}`)
    if (!isAncestor(ctx.root, old, tm.value)) {
      throw new Error(
        `${cmain} moved past where the tracker landed ${branch}: ${
          tm.value.slice(0, 12)
        } does not contain it — merge ${cmain} into the branch and land it again`,
      )
    }
    const tree = mustGit(ctx.root, "rev-parse", `${tm.value}^{tree}`)
    const synced = takeTree(ctx.root, old, tree)
    if (!synced.ok) throw new Error(`the main checkout could not take ${branch}'s files (${gitReason(synced)}): nothing repaired`)
    try {
      const made = runGit(ctx.root, [...ownIdentity(ctx.root), "commit-tree", tree, "-p", old, "-p", tm.value, "-F", "-"], {
        input: codeMarkerMessage(branch, tm.sha),
      })
      if (!made.ok) throw new Error(`git commit-tree: ${gitReason(made)}`)
      cm = made.out.trim()
      moveTrunk(ctx.root, cmain, cm, old, `land --repair: ${branch}`)
    } catch (e) {
      takeTree(ctx.root, tree, old)
      throw e
    }
    ctx.out(`landed ${branch} on ${cmain}: ${cm.slice(0, 12)}, naming tracker commit ${tm.sha.slice(0, 12)} — the landing is paired`)
    did = true
  }
  const recorded = cm ?? tm.value
  const missing = unrecorded(ctx, tm.closes, recorded)
  if (missing.length) {
    recordMarker(ctx, recorded, missing)
    did = true
  }
  if (!did) ctx.out(`nothing to repair: ${branch} is landed on both sides, paired (tracker ${tm.sha.slice(0, 12)}, code ${recorded.slice(0, 12)})`)
  return 0
}

/**
 * Sibling mode: every landing is paired. A tracker marker whose `Code:` commit the code's trunk lacks is a landing
 * the code has not taken; a code marker whose `Tracker:` commit is not a marker on the tracker's trunk naming the code
 * tip it merged, a pairing that does not hold; and a landing whose record is missing, a note. Each names
 * `naima land <branch> --repair`. The newest 50 markers of each side are read.
 */
export const landingsPaired: Check = {
  name: "landings-paired",
  says:
    "with the tracker in a repository of its own, every landing is made on both sides and their trailers match: a tracker marker (Closes:, Code:) whose code commit the code's trunk does not hold, or a code marker (Tracker:) whose tracker commit is not a marker on the tracker's trunk naming the code it merged, is a problem naming naima land <branch> --repair, which finishes it; a landing whose code marker is not recorded in the commits of the items it closes is a note naming the same command",
  run(ctx) {
    if (!ctx.sibling) return []
    const cmain = trunk(ctx.root)
    const tmain = trunk(ctx.trackerGit)
    if (!cmain || !tmain) return []
    const tms = pairedOn(ctx.trackerGit, tmain, CODE_TRAILER, 50).filter((m) => landedBranch(m.subject) && m.closes.length)
    const cms = pairedOn(ctx.root, cmain, TRACKER_TRAILER, 50).filter((m) => landedBranch(m.subject))
    const out: Finding[] = []
    const repair = (b: string) => `naima land ${b} --repair`
    for (const tm of tms) {
      const b = landedBranch(tm.subject) ?? ""
      if (!isAncestor(ctx.root, tm.value, cmain)) {
        out.push({
          level: "problem",
          subject: tm.sha,
          message: `the tracker landed ${b} (${tm.sha.slice(0, 12)}) and the code did not: ${cmain} lacks ${
            tm.value.slice(0, 12)
          }, the code its Code: trailer names — ${repair(b)}`,
        })
        continue
      }
      const cm = cms.find((m) => m.value === tm.sha)
      const missing = unrecorded(ctx, tm.closes, cm?.sha ?? tm.value)
      if (missing.length) {
        out.push({
          level: "note",
          subject: tm.sha,
          message: `the landing of ${b} is not recorded in the commits of ${missing.length} item(s) it closes, so naima close cannot find it — ${repair(b)}`,
        })
      }
    }
    for (const cm of cms) {
      const b = landedBranch(cm.subject) ?? ""
      const tm = tms.find((m) => m.sha === cm.value)
      const onTrunk = tm !== undefined || isAncestor(ctx.trackerGit, cm.value, tmain)
      if (!onTrunk) {
        out.push({
          level: "problem",
          subject: cm.sha,
          message: `the code landed ${b} (${cm.sha.slice(0, 12)}) naming tracker commit ${cm.value.slice(0, 12)}, which is not on the tracker's ${tmain} — ${
            repair(b)
          }`,
        })
      } else if (tm && cm.parents[1] && tm.value !== cm.parents[1]) {
        out.push({
          level: "problem",
          subject: cm.sha,
          message: `the code marker of ${b} (${cm.sha.slice(0, 12)}) merged ${cm.parents[1].slice(0, 12)}, but its tracker marker names ${
            tm.value.slice(0, 12)
          } in Code: — the trailers do not match`,
        })
      }
    }
    return out
  },
}

export const land: Command = {
  name: "land",
  says:
    "land a branch on the trunk as one marker commit: a merge whose tree is the branch tip's and whose message names the items it closes (Closes: trailers); the shortcut for git merge --no-ff once the trunk is the branch's ancestor",
  enforces:
    "runs from the main checkout on the trunk, clean in tracked files; first releases the branch's own claim, by one commit on the branch (in its worktree when one stands on it), when every item it names is fixed or done there; refuses a branch the trunk is not an ancestor of, one still holding a claim, one whose commits carry private infrastructure in their messages — a home-directory path, a machine or user name — in the project or in a submodule whose pointer it moves (commits no remote-tracking branch holds), unless --allow-private gives the reason; one that names no item (unless --tracker-only gives the reason and the branch changes only tracker data, or --meets names a requirement it meets) or an item open and not fixed (under --tracker-only, an item the branch claimed and did not fix stays open instead); refuses --meets for an item that is not a requirement, one with no item that verifies it and passed on the branch tip, one whose proofs all passed on the trunk already, and one an item refutes, and one that changes a behaviour path of a repository with changes/config.json (the project, or a submodule) with no change note added, unless --no-change-note gives the reason; refuses, touching nothing, a branch a landing check finds failing, whatever flag is given, and one that changes what has proofs not current — a property or a test suite reading a file it changed, outside models in development — as the landing checks find them on the branch tip's files, unless --stale-proofs gives the reason; refuses, in a project whose items can be verified, one that marks an item fixed, or closes one that is fixed, with no item linked that verifies it, naming the item and the command that links a test, unless --no-proof gives the reason, which the marker records as a No-proof: trailer; moves the trunk only from the commit it read (compare-and-swap); once landed, adds the marker to the commits of each item it fixes, however named (--closes, a claim, a Fixes: or Closes: trailer of the commits it lands, a fixedOn it sets) whose type has that field, in one commit on the trunk right after the marker, so that naima close finds a commit reachable from the trunk; then closes, through naima close and every check it makes, each item it names, or whose proof it changed, that is fixed and whose proof has passed, in one commit on the trunk that only closes items, and says each item it names that is fixed and still waits for its proof, which the landing of that proof closes; then prints what every landing report says of the files the landing changed, never undoing it",
  usage:
    'land <branch> [--closes <item>]... [--no-change-note "<reason>"] [--stale-proofs "<reason>"] [--no-proof "<reason>"] [--tracker-only "<reason>"] [--meets <requirement>]... | land <branch> --repair | land <line> --already-merged',
  options: [
    {
      name: "--repair",
      says:
        "with the tracker in a repository of its own: finish a landing that moved one repository and not the other — make the code marker the tracker's marker names, and record it in the items it closes; does nothing to a landing already paired",
    },
    {
      name: "--already-merged",
      says:
        "for a development line the trunk merged by hand (a merge commit made on the trunk, not a landing): close the items fixed on the line against that merge commit, as the landing would have — records the merge commit in each item's commits, in one commit, then closes through naima close those whose proof has passed, and says each item it did not close and why (closed already, not marked fixed, waiting for its proof); refused when the line is not merged into the trunk, or reached it by a fast-forward, which leaves no merge commit to record",
    },
    { name: "--closes", says: "an item the landing closes, instead of those the branch claimed in its commits; repeat for several" },
    {
      name: "--no-change-note",
      says:
        "why the branch changes behaviour paths with no change note — a refactor, a test, nothing a person or an agent sees; recorded in the marker as a No-change-note: trailer. On a development line no change note is asked, since the line's landing on the trunk asks for it; a reason given is kept on the line's marker all the same",
    },
    {
      name: "--stale-proofs",
      says:
        "why the branch lands although proofs of what it changed are not current — a suite that runs for days, due as a long run the owner starts; recorded in the marker as a Stale-proofs: trailer",
    },
    {
      name: "--no-proof",
      says:
        "why the branch marks an item fixed with no test linked that verifies it — a defect no test can show; without it a landing that sets an item's fixedOn, or closes an item that is fixed, is refused until naima link <test> verifies <item> is on the branch; recorded in the marker as a No-proof: trailer. Asked only of the items the landing names or sets fixed, and on the landing on the trunk (a development line's landing on the trunk asks it of every item fixed on the line)",
    },
    {
      name: "--tracker-only",
      says:
        "why a branch that changes only tracker data lands — notes and decisions of a review, items filed or revised, the description of an item that must stay open; it may close no item, leaves open an item the branch claimed and did not fix (an item named with --closes must still be closable), and is refused when it changes any file outside the tracker data; recorded in the marker as a Tracker-only: trailer",
    },
    {
      name: "--meets",
      says:
        "a requirement the branch's work meets: met by an item that verifies it and was marked passed on the branch, never closed, so the landing may close no item; refused unless such a test passed on the branch tip, and did not already on the trunk; recorded in the marker as a Meets: trailer; repeat for several",
    },
  ],
  examples: [
    "land agent/export-alpha",
    "land agent/export-alpha --closes export-drops",
    'land agent/tidy-loader --no-change-note "a refactor of the loader: nothing a person or an agent sees changes"',
    'land agent/scheduler --stale-proofs "the liveness property runs for two days: it is due as a long run, and the owner will start it"',
    'land agent/tidy-notes --no-proof "a typo in a help line: no test can show it"',
    'land agent/review-notes --tracker-only "the notes and decisions of the review of the last two days"',
    "land agent/export-speed --meets export-under-a-second",
  ],
  async run(args, ctx) {
    const p = parse(args, {
      closes: { type: "string", multiple: true },
      "no-change-note": { type: "string" },
      "stale-proofs": { type: "string" },
      "no-proof": { type: "string" },
      "tracker-only": { type: "string" },
      meets: { type: "string", multiple: true },
      repair: { type: "boolean" },
      "already-merged": { type: "boolean" },
    })
    const branch = p.positionals[0]
    if (!branch || p.positionals.length > 1) throw usageError(this)
    requireWriter(ctx, `land ${branch}`)
    const stale = str(p, "stale-proofs")
    if (stale !== undefined && (!stale.trim() || stale.includes("\n"))) throw new Error("--stale-proofs takes the reason, on one line")
    const noProof = str(p, "no-proof")
    if (noProof !== undefined && (!noProof.trim() || noProof.includes("\n"))) throw new Error("--no-proof takes the reason, on one line")
    const trackerOnly = str(p, "tracker-only")?.trim()
    if (trackerOnly !== undefined && (!trackerOnly || trackerOnly.includes("\n"))) throw new Error("--tracker-only takes the reason, on one line")
    if (bool(p, "repair")) {
      if (trackerOnly !== undefined || strs(p, "meets").length) throw usageError(this)
      if (!ctx.sibling) {
        throw new Error("land --repair finishes a landing of a tracker kept in a repository of its own: this project's tracker is committed with its code")
      }
      return repairLanding(ctx, branch)
    }
    if (bool(p, "already-merged")) {
      if (trackerOnly !== undefined || strs(p, "meets").length || strs(p, "closes").length || stale !== undefined || noProof !== undefined) {
        throw usageError(this)
      }
      return await closeMergedLine(ctx, branch)
    }
    const meets = strs(p, "meets")
    // A finished branch's own claim is released by its landing: one commit on the branch, before anything is checked.
    const released = releaseOwnClaim(ctx, branch)
    if (released) ctx.out(released)
    if (!ctx.sibling) {
      // A branch of a line lands on its line; a line itself, and a branch of the trunk, on the trunk.
      const lines = openLines(ctx.root)
      const own = gateOfLine(branch)
      if (!(own && lines.some((l) => l.gate === own))) {
        const gate = lineOf(ctx.root, branch, lines)
        if (gate) {
          if (trackerOnly !== undefined || meets.length || stale !== undefined || noProof !== undefined) {
            throw new Error(
              `${branch} lands on ${
                lineBranch(gate)
              }, which closes nothing: --tracker-only, --meets, --stale-proofs and --no-proof belong to the landing of the line on the trunk`,
            )
          }
          ctx.out(`on line ${lineBranch(gate)}`)
          return await landOnLine(ctx, branch, gate, strs(p, "closes"), str(p, "no-change-note"))
        }
        const gone = abandonedLineOf(ctx.root, branch)
        if (gone) {
          throw new Error(
            `${branch} carries commits of ${
              lineBranch(gone)
            }, which was abandoned: it cannot land, and its items are open again on the trunk — drop it (naima prune --branch ${branch} --archive --write) and open them again from the trunk`,
          )
        }
      } else ctx.out(`landing the line ${branch} on the trunk`)
    }
    if (ctx.sibling) return await landBoth(ctx, branch, strs(p, "closes"), str(p, "no-change-note"), stale, trackerOnly, meets, noProof)
    const { main, old, tip, items, met } = preconditions(ctx, branch, strs(p, "closes"), trackerOnly !== undefined, meets)
    guardLandingMessages(ctx, branch, old, tip)
    const extra = alsoFixed(ctx, branch, items.map((i) => i.id), old, { old, tip }, { old, tip })
    const unproven = requireProofs(ctx, branch, items.map((i) => i.id), extra, tip, noProof)
    if (unproven.length && noProof !== undefined) {
      ctx.out(`${unproven.join(", ")} landed with nothing that verifies ${unproven.length > 1 ? "them" : "it"}: ${noProof.trim()}`)
    }
    // Tracker data holds no behaviour path: a tracker-only landing asks for no change note, and its reason is its trailer.
    const trailers = trackerOnly !== undefined ? [`${TRACKER_ONLY}: ${trackerOnly}`] : changeNoteTrailers(ctx, branch, old, tip, str(p, "no-change-note"))
    trailers.push(...meetsTrailers(met), ...orderedTrailer(ctx))
    if (unproven.length && noProof !== undefined) trailers.push(`${NO_PROOF}: ${noProof.trim()}`)
    const tree = mustGit(ctx.root, "rev-parse", `${tip}^{tree}`)
    const changed = changedFiles(ctx.root, old, tip)
    // The checkout takes the branch tip's files first, the trunk still where it was, refusing to overwrite an untracked
    // file: the landing checks read them there, and on a refusal the checkout goes back and nothing has moved.
    noteLanding(ctx.root, old, tree)
    const synced = runGit(ctx.root, ["read-tree", "-m", "-u", old, tree])
    if (!synced.ok) {
      forgetLanding(ctx.root)
      throw new Error(`the main checkout could not take ${branch}'s files (${gitReason(synced)}): nothing landed`)
    }
    const back = (): void => {
      const r = runGit(ctx.root, ["read-tree", "-m", "-u", tree, old])
      if (r.ok) forgetLanding(ctx.root)
      ctx.reload()
      if (!r.ok) ctx.err(`the main checkout could not go back to ${main}'s files (${gitReason(r)}): git checkout -f ${main}`)
    }
    let marker: string
    try {
      const { refused, notCurrent, owed } = await landingChecksAtTip(ctx, { branch, from: old, to: tip, changed, closes: items.map((i) => i.id) })
      if (refused.length) throw refusedLanding(branch, refused)
      trailers.push(...owedTrailer(owed))
      if (notCurrent.length && stale === undefined) {
        throw new Error(
          `${branch} changes what has proofs not current:\n${notCurrent.map((l) => `  ${l}`).join("\n")}\n` +
            `run them on the branch and commit their runs (naima verify, naima metrics run --record), or land with --stale-proofs "<reason>" when they cannot be made current before landing: nothing landed`,
        )
      }
      if (notCurrent.length) {
        trailers.push(`${STALE_PROOFS}: ${stale!.trim()}`)
        for (const l of notCurrent) ctx.out(`${l} — landed anyway: ${stale!.trim()}`)
      }
      const made = runGit(ctx.root, [...ownIdentity(ctx.root), "commit-tree", tree, "-p", old, "-p", tip, "-F", "-"], {
        input: markerMessage(branch, items.map((i) => i.id), trailers),
      })
      if (!made.ok) throw new Error(`git commit-tree: ${gitReason(made)}`)
      marker = made.out.trim()
      moveTrunk(ctx.root, main, marker, old, `land: ${branch}`)
      forgetLanding(ctx.root)
    } catch (e) {
      back()
      throw e
    }
    ctx.out(`landed ${branch} on ${main}: ${marker.slice(0, 12)}, ${closingLine(items, trackerOnly, met)}`)
    recordMarker(ctx, marker, items.map((i) => i.id), extra)
    await closeLanded(ctx, items.map((i) => i.id), changed)
    await reportLanding(ctx, { branch, from: old, to: marker, changed })
    moveSubmodules(ctx, old, marker)
    ctx.out(nextAfterLanding(branch))
    await goalReached(ctx, branch, items.map((i) => i.id))
    return 0
  },
}

/**
 * The submodules a landing moved the pointer of are brought to the commit the trunk now pins, in the main checkout: left
 * at the old commit they show as modified, and the next landing refuses on uncommitted changes. Says what it could not do.
 */
export function moveSubmodules(ctx: Context, old: string, marker: string): void {
  const lines = (gitOrNull(ctx.root, "diff-tree", "-r", "--no-commit-id", old, marker) ?? "").split("\n").filter(Boolean).map((l) => {
    const [head = "", path = ""] = l.split("\t")
    const [from = "", to = ""] = head.split(" ")
    return { from: from.slice(1), to, path }
  })
  const moved = lines.filter((l) => l.from === "160000" || l.to === "160000")
  if (!moved.length) return
  const paths = moved.filter((l) => l.to === "160000").map((l) => l.path)
  const done = paths.length ? runGit(ctx.root, ["submodule", "update", "--init", "--", ...paths]) : null
  if (done?.ok) ctx.out(`${plural(paths.length, "submodule")} moved, and updated in the main checkout`)
  else ctx.out(`${plural(moved.length, "submodule")} moved: git submodule update --init${done ? ` (it could not run here: ${gitReason(done)})` : ""}`)
}

/**
 * Close the items of a line the trunk merged by hand: the merge commit is the first on the trunk's first-parent line that
 * holds the line's tip, the line began at the merge base of that commit's first parent and the tip, and the items are
 * the ones fixed on it in between (the Fixes: trailers read as for a landing). Each gets the merge commit in its commits,
 * in one commit, and those proven are closed through naima close; the others are named with the reason.
 */
async function closeMergedLine(ctx: Context, branch: string): Promise<number> {
  if (ctx.sibling) throw new Error("--already-merged closes the items of a development line, and a tracker kept in a repository of its own has none")
  const main = trunk(ctx.root)
  if (!main) throw new Error("no trunk (main, master, or origin's HEAD): nothing was merged on it")
  const trees = worktrees(ctx.root)
  if (!trees[0]?.self || currentBranch(ctx.root) !== main) {
    throw new Error(`land runs from the main checkout, on ${main}: ${trees[0]?.path ?? "the main worktree"} — only the coordinator lands`)
  }
  const tip = gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `${branch}^{commit}`)
  if (!tip) throw new Error(`no branch ${branch}`)
  if (!runGit(ctx.root, ["merge-base", "--is-ancestor", tip, main]).ok) {
    throw new Error(`${branch} is not merged into ${main}: land it (naima land ${branch}); --already-merged closes the items of a line ${main} holds already`)
  }
  const first = (gitOrNull(ctx.root, "rev-list", "--first-parent", "--ancestry-path", "--reverse", `${tip}..${main}`) ?? "").split("\n").find(Boolean)
  const parents = first ? (gitOrNull(ctx.root, "rev-list", "--parents", "-n", "1", first) ?? "").split(" ").slice(1) : []
  if (!first || parents.length < 2) {
    throw new Error(
      `${branch} reached ${main} by a fast-forward, with no merge commit to record: name the commit with naima set <item> commits=<commit>, then naima close <item>`,
    )
  }
  const base = mustGit(ctx.root, "merge-base", parents[0]!, tip)
  const ids = [...fixedOnLineAt(ctx.root, tip, base).keys()]
  if (!ids.length) {
    throw new Error(`${branch} carries no item fixed on it (no Fixes: trailer between ${base.slice(0, 12)} and ${tip.slice(0, 12)}): nothing to close`)
  }
  ctx.reload()
  const def = ctx.registry.fields.get(COMMITS)
  const files: string[] = []
  const said: string[] = []
  const left: string[] = []
  for (const id of ids) {
    const item = ctx.repo.byId.get(id)
    if (!item) {
      left.push(`${id}: not on ${main}`)
      continue
    }
    if (item.type === "closed") {
      said.push(`${label(item)}: closed already`)
      continue
    }
    if (!item.meta["fixedOn"]) {
      left.push(`${label(item)}: not marked fixed on ${main} (fixedOn is not set)`)
      continue
    }
    if (!def || def.kind !== "strings" || !appliesTo(def, item.type)) continue
    const had = Array.isArray(item.meta[COMMITS]) ? (item.meta[COMMITS] as unknown[]).filter((h): h is string => typeof h === "string") : []
    if (had.includes(first)) continue
    saveMeta(ctx, { ...item, meta: { ...item.meta, [COMMITS]: [...had, first] } })
    files.push(relative(ctx.trackerGit, join(item.dir, META)))
    if (existsSync(join(item.dir, HISTORY))) files.push(relative(ctx.trackerGit, join(item.dir, HISTORY)))
  }
  if (files.length) {
    const failed = commitTrackerPaths(ctx.trackerGit, "land", files)
    if (failed) {
      throw new Error(
        `the merge commit ${first.slice(0, 12)} is recorded in the items and not committed (${failed}): commit the tracker's changes, then run this again`,
      )
    }
    ctx.out(`recorded the merge commit ${first.slice(0, 12)} in the commits of ${files.filter((f) => f.endsWith(META)).length} item(s)`)
  }
  ctx.reload()
  const live = ids.filter((id) => {
    const i = ctx.repo.byId.get(id)
    return !!i && i.type !== "closed" && !!i.meta["fixedOn"]
  })
  await closeLanded(ctx, live, [])
  ctx.reload()
  for (const id of live) {
    const item = ctx.repo.byId.get(id)
    if (item && item.type !== "closed") left.push(`${label(item)}: fixed, and not closed yet (the lines above say why)`)
  }
  for (const line of said) ctx.out(line)
  for (const line of left) ctx.out(`not closed — ${line}`)
  return 0
}

export interface FirstParent {
  sha: string
  parents: string[]
  tree: string
  subject: string
  closes: string[]
  /** The code commit a tracker commit names in its `Code:` trailer, in sibling mode; empty otherwise. */
  code: string
  /** Why the owner let it onto the trunk by hand, from its `Trunk-reason:` trailers; empty otherwise. */
  reason: string
  /** The command a tracker commit Naima made itself names, in its `Naima-Command:` trailer; empty otherwise. */
  cli: string
  /** Why a branch that changed only tracker data landed, from its `Tracker-only:` trailer; empty otherwise. */
  trackerOnly: string
  /** The requirements a landing met, from its `Meets:` trailers. */
  meets: string[]
}

/** The trunk's first-parent line, oldest first, in one `git log`. */
function firstParentLine(root: string, main: string): FirstParent[] {
  const format =
    `%H%x1f%P%x1f%T%x1f%s%x1f%(trailers:key=${CLOSES},valueonly,separator=%x1d)%x1f%(trailers:key=${CODE_TRAILER},valueonly,separator=%x1d)%x1f%(trailers:key=${TRUNK_REASON},valueonly,separator=%x1d)%x1f%(trailers:key=${CLI_TRAILER},valueonly,separator=%x1d)%x1f%(trailers:key=${TRACKER_ONLY},valueonly,separator=%x1d)%x1f%(trailers:key=${MEETS},valueonly,separator=%x1d)%x1e`
  const out = gitOrNull(root, "log", "--first-parent", "--reverse", `--format=${format}`, `refs/heads/${main}`) ?? ""
  return out.split("\x1e").map((r) => r.replace(/^\n/, "")).filter(Boolean).map((r) => {
    const [sha = "", parents = "", tree = "", subject = "", closes = "", code = "", reason = "", cli = "", trackerOnly = "", meets = ""] = r.split("\x1f")
    return {
      sha,
      parents: parents.split(" ").filter(Boolean),
      tree,
      subject,
      closes: closes.split("\x1d").map((c) => c.trim()).filter(Boolean),
      code: code.split("\x1d")[0]?.trim() ?? "",
      reason: reason.split("\x1d").map((c) => c.trim()).filter(Boolean).join("; "),
      cli: cli.split("\x1d")[0]?.trim() ?? "",
      trackerOnly: trackerOnly.split("\x1d")[0]?.trim() ?? "",
      meets: meets.split("\x1d").map((c) => c.trim()).filter(Boolean),
    }
  })
}

/** The tree of each commit, through one `git cat-file --batch-check`. */
function treesOf(root: string, commits: string[]): Map<string, string> {
  if (!commits.length) return new Map()
  const r = runGit(root, ["cat-file", "--batch-check=%(objectname)"], { input: commits.map((c) => `${c}^{tree}`).join("\n") + "\n" })
  const lines = r.ok ? r.out.split("\n") : []
  return new Map(commits.map((c, i) => [c, lines[i]?.trim() ?? ""]))
}

/** While the trunk is read: the lines each direct commit deleted from each file it changed, by commit and path, from one `git log --numstat`. */
let trunkDeleted: Map<string, Map<string, string>> | null = null

/** While the trunk is read: the files a merge on the first-parent line changed against its first parent, from one `git log -m`, read when first asked. */
let trunkMerged: ((sha: string) => string[] | undefined) | null = null

/** The files each merge on the trunk's first-parent line after `from` changed against its first parent, in one `git log --first-parent -m`. */
function mergedFiles(root: string, main: string, from: string): Map<string, string[]> {
  const out =
    gitOrNull(root, "log", "--first-parent", "-m", "--merges", "--no-renames", "--name-only", "-z", "--format=%x1e%H", `${from}..refs/heads/${main}`) ?? ""
  const merges = new Map<string, string[]>()
  for (const record of out.split("\x1e").filter(Boolean)) {
    const [head = "", ...rest] = record.split("\0")
    // With -z the hash is ended by a newline or by the first NUL: what follows the newline, if any, is the first file's name.
    const names = [head.includes("\n") ? head.slice(head.indexOf("\n") + 1) : "", ...rest].map((t) => t.replace(/^\n/, "")).filter(Boolean)
    merges.set(head.split("\n")[0]?.trim() ?? "", names)
  }
  return merges
}

/** The lines each commit made on the trunk after `from`, merges left out, deleted from each file, in one `git log --numstat`. */
function directDeleted(root: string, main: string, from: string): Map<string, Map<string, string>> {
  const out = gitOrNull(root, "log", "--first-parent", "--no-merges", "--no-renames", "--numstat", "-z", "--format=%x1e%H", `${from}..refs/heads/${main}`) ?? ""
  const commits = new Map<string, Map<string, string>>()
  for (const record of out.split("\x1e").filter(Boolean)) {
    const [head = "", ...rest] = record.split("\0")
    // The first token holds the hash, a newline and the first file's counts; the others hold one file's counts each.
    const lines = [head.includes("\n") ? head.slice(head.indexOf("\n") + 1) : "", ...rest].map((t) => t.replace(/^\n/, "")).filter((t) => t.includes("\t"))
    commits.set(
      head.split("\n")[0]?.trim() ?? "",
      new Map(lines.map((l) => {
        const [, deleted = "", ...path] = l.split("\t")
        return [path.join("\t"), deleted] as const
      })),
    )
  }
  return commits
}

/** Each commit made on the trunk after `from`, merges left out, with the status and path of every file it changed, in one `git log`. */
function directChanges(root: string, main: string, from: string): Map<string, { status: string; path: string }[]> {
  const out =
    gitOrNull(root, "log", "--first-parent", "--no-merges", "--no-renames", "--name-status", "-z", "--format=%x1e%H", `${from}..refs/heads/${main}`) ?? ""
  const commits = new Map<string, { status: string; path: string }[]>()
  for (const record of out.split("\x1e").filter(Boolean)) {
    const [sha = "", ...rest] = record.split("\0")
    const tokens = rest.map((t) => t.replace(/^\n/, "")).filter(Boolean)
    const files: { status: string; path: string }[] = []
    for (let i = 0; i + 1 < tokens.length; i += 2) files.push({ status: tokens[i] ?? "", path: tokens[i + 1] ?? "" })
    commits.set(sha.trim(), files)
  }
  return commits
}

/**
 * Whether a commit made on the trunk only adds to the tracker data: every file it changed is in the data directory,
 * outside rules, waivers and naima.json, and is new, or is an item's README.md to which it only adds lines (its
 * meta.json untouched, since a changed meta.json is a file that is not new), or is a claim, added, rewritten or
 * removed: claims are coordination state, the housekeeping naima claim, release and prune do on the branch checked
 * out, the trunk included; or is an item's meta.json changed only in fields Naima fills (FieldDef.filled: the
 * signature naima note leaves, the record naima attach writes). The READMEs and meta.json files are diffed only here.
 */
export function onlyAddsTrackerData(ctx: Context, sha: string, files: { status: string; path: string }[]): boolean {
  if (!files.length) return false
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  const kept = [ctx.registry.types.get("rules")?.dir ?? "rules", WAIVERS].map((d) => `${data}${d}/`)
  const claims = `${data}${CLAIMS}/`
  const itemDirs = new Set([...ctx.registry.types.values()].map((t) => t.dir))
  const readmes: string[] = []
  for (const { status, path } of files) {
    if (!path.startsWith(data) || path === `${data}${DATA_FILE}` || kept.some((k) => path.startsWith(k))) return false
    if (status === "A" || path.startsWith(claims)) continue
    const [dir = "", , name, ...more] = path.slice(data.length).split("/")
    if (status !== "M" || more.length || !itemDirs.has(dir)) return false
    if (name === META && onlyFilledChanged(ctx, sha, path)) continue
    // An item's notes and its history are append-only: a commit that only adds to them only adds tracker data.
    if (name !== "README.md" && name !== HISTORY) return false
    readmes.push(path)
  }
  if (!readmes.length) return true
  const known = trunkDeleted?.get(sha)
  if (known) return readmes.every((path) => known.get(path) === "0")
  const r = runGit(ctx.trackerGit, ["diff", "--numstat", "-z", `${sha}^`, sha, "--", ...readmes])
  if (!r.ok) return false
  const counts = r.out.split("\0").filter((l) => l.trim()).map((l) => l.replace(/^\n/, "").split("\t"))
  return counts.length === readmes.length && counts.every(([, deleted]) => deleted === "0")
}

/**
 * Whether a commit made on the trunk only closes items, as `naima close` does: every file it changed is in the data
 * directory, each item it removes from its type's folder is added under the closed archive with the same files, and
 * anything else it adds is new, outside rules, waivers and naima.json, as a commit that only adds to the tracker.
 */
export function onlyClosesItems(ctx: Context, sha: string, files: { status: string; path: string }[]): boolean {
  if (!files.length) return false
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  const closed = ctx.registry.types.get("closed")?.dir
  if (!closed) return false
  const itemDirs = new Set([...ctx.registry.types.values()].map((t) => t.dir).filter((d) => d !== closed))
  const kept = [ctx.registry.types.get("rules")?.dir ?? "rules", WAIVERS].map((d) => `${data}${d}/`)
  // A group's status follows its items (an epic's): closing its last item moves it, in the same commit.
  const groups = new Set([...ctx.registry.types.values()].filter((t) => t.traits?.includes("group")).map((t) => t.dir))
  const removed = new Set<string>()
  const added = new Set<string>()
  const slugs = new Set<string>()
  for (const { status, path } of files) {
    if (!path.startsWith(data)) return false
    const [dir = "", slug = "", ...rest] = path.slice(data.length).split("/")
    if (status === "D" && itemDirs.has(dir) && slug && rest.length) {
      removed.add(`${slug}/${rest.join("/")}`)
      slugs.add(slug)
    } else if (status === "A" && dir === closed && slug && rest.length) added.add(`${slug}/${rest.join("/")}`)
    else if (status === "A" && !kept.some((k) => path.startsWith(k)) && path !== `${data}${DATA_FILE}`) continue // a new record beside, as a metrics record
    else if (status === "M" && rest.join("/") === META && groups.has(dir) && onlyStatusChanged(ctx, sha, path)) continue // the epic the close finishes
    else if (status === "M" && rest.join("/") === HISTORY && groups.has(dir)) continue // and the line its history takes for it
    else return false
  }
  if (!removed.size) return false
  return [...removed].every((f) => added.has(f)) && [...added].every((f) => slugs.has(f.split("/")[0] ?? ""))
}

/** Whether a commit made on the trunk is naima init's: it adds the tracker's naima.json, so the tracker begins with it. */
export function initsTracker(ctx: Context, files: { status: string; path: string }[]): boolean {
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  return files.some(({ status, path }) => status === "A" && path === `${data}${DATA_FILE}`)
}

/**
 * Whether the commit changed nothing in the item file at `path` but fields Naima fills (FieldDef.filled), and perhaps
 * its status, to one whose type flags it `filled`: a status Naima sets together with such fields, as naima decide does.
 */
function onlyFilledChanged(ctx: Context, sha: string, path: string): boolean {
  const before = readJsonAt(ctx, `${sha}^`, path), after = readJsonAt(ctx, sha, path)
  if (!before || !after) return false
  const dir = path.slice(ctx.trackerPrefix ? ctx.trackerPrefix.length + 1 : 0).split("/")[0]
  const statuses = [...ctx.registry.types.values()].find((t) => t.dir === dir)?.statuses
  const to = String(after["status"])
  const filledStatus = !!statuses && Object.hasOwn(statuses, to) && flagsOf(statuses[to]!).includes(FILLED)
  const kept = (meta: Record<string, unknown>) =>
    Object.fromEntries(Object.entries(meta).filter(([k]) => !ctx.registry.fields.get(k)?.filled && !(k === "status" && filledStatus)))
  return isDeepStrictEqual(kept(before), kept(after))
}

/** The JSON object at `path` in revision `rev` of the tracker, or null. */
function readJsonAt(ctx: Context, rev: string, path: string): Record<string, unknown> | null {
  const text = textsAt(ctx.trackerGit, [`${rev}:${path}`])[0]
  try {
    return text != null ? (JSON.parse(text) as Record<string, unknown>) : null
  } catch {
    return null
  }
}

/** Whether the commit changed nothing in the item file at `path` but its status. */
function onlyStatusChanged(ctx: Context, sha: string, path: string): boolean {
  const read = (rev: string): Record<string, unknown> | null => {
    const text = textsAt(ctx.trackerGit, [`${rev}:${path}`])[0]
    try {
      return text != null ? (JSON.parse(text) as Record<string, unknown>) : null
    } catch {
      return null
    }
  }
  const before = read(`${sha}^`), after = read(sha)
  if (!before || !after) return false
  const { status: _b, ...restBefore } = before
  const { status: _a, ...restAfter } = after
  return isDeepStrictEqual(restBefore, restAfter)
}

/** The item a `Closes:` value names in this checkout: by id, else as a path whose type may have changed since (closing moves it). */
function closedItem(ctx: Context, value: string) {
  const byId = ctx.repo.byId.get(value)
  if (byId) return byId
  for (const ref of [value, value.split("/").pop() ?? value]) {
    try {
      return ctx.repo.resolve(ref)
    } catch {
      // the next form, or unknown
    }
  }
  return undefined
}

/** The note on a commit the owner let onto the trunk by hand, past the trunk guard, with its reason. */
const byHand = (main: string, c: FirstParent): string =>
  `${main} took ${c.sha.slice(0, 12)} "${c.subject}" by hand, past the trunk guard, with the reason: ${c.reason}`

/**
 * Whether a commit is an ancestor of another (or the same), answered from one `git rev-list --parents` of the trunk
 * read the first time it is asked, not from one `git merge-base --is-ancestor` process per merge. A commit the
 * trunk does not reach is asked of git itself.
 */
function ancestry(repo: string, main: string): (ancestor: string, of: string) => boolean {
  let parents: Map<string, string[]> | null = null
  return (ancestor, of) => {
    if (ancestor === of) return true
    if (!parents) {
      parents = new Map()
      const out = gitOrNull(repo, "rev-list", "--parents", `refs/heads/${main}`) ?? ""
      for (const line of out.split("\n")) {
        const [sha, ...ps] = line.trim().split(" ")
        if (sha) parents.set(sha, ps)
      }
    }
    if (!parents.has(ancestor) || !parents.has(of)) return runGit(repo, ["merge-base", "--is-ancestor", ancestor, of]).ok
    const seen = new Set([of])
    const todo = [of]
    for (let sha = todo.pop(); sha !== undefined; sha = todo.pop()) {
      for (const p of parents.get(sha) ?? []) {
        if (p === ancestor) return true
        if (!seen.has(p)) {
          seen.add(p)
          todo.push(p)
        }
      }
    }
    return false
  }
}

/** Why a first-parent commit is not a marker; empty when it is one. */
function notAMarker(ctx: Context, c: FirstParent, trees: Map<string, string>, contains: (a: string, b: string) => boolean): string[] {
  if (c.parents.length !== 2) return []
  const [first = "", second = ""] = c.parents
  const why: string[] = []
  if (!contains(first, second)) why.push("a merge not up to date: the branch did not contain the trunk")
  if (trees.get(second) !== c.tree) why.push("its tree is not the branch tip's")
  if (c.trackerOnly) {
    // A tracker-only marker may close nothing; what it changed must be tracker data, read from the merge itself.
    const changed = trunkMerged?.(c.sha) ??
      (gitOrNull(ctx.trackerGit, "diff", "--name-only", "--no-renames", "-z", first, c.sha) ?? "").split("\0").filter(Boolean)
    const outside = outsideTracker(ctx, changed)
    if (outside.length) why.push(`its ${TRACKER_ONLY}: trailer says it changes only tracker data, yet it changes ${outside.slice(0, 3).join(", ")}`)
  } else if (!c.closes.length && !c.meets.length) why.push(`it has no ${CLOSES}: trailer naming the item it closes`)
  for (const value of c.meets) {
    const item = closedItem(ctx, value)
    if (!item) why.push(`${MEETS}: ${value} names no item`)
    else if (item.type !== REQUIREMENTS && item.meta["closedFrom"] !== REQUIREMENTS) why.push(`${MEETS}: ${label(item)} is not a requirement`)
  }
  for (const value of c.closes) {
    const item = closedItem(ctx, value)
    if (!item) why.push(`${CLOSES}: ${value} names no item`)
    else if (ctx.registry.types.get(item.type)?.statuses?.[item.meta.status]?.category !== "done" && !item.meta["fixedOn"]) {
      why.push(`${CLOSES}: ${label(item)} is open and not fixed`)
    }
  }
  return why
}

/** What the trunk guard adds to the check while it is on: the commit it asks from, and the commits it also accepts. */
export interface Guarded {
  from(ctx: Context, repo: string, line: readonly FirstParent[]): number
  accepts(ctx: Context, sha: string, files: { status: string; path: string }[]): boolean
}

/**
 * Each open development line's first-parent line after the commit that opened it: every commit a landing, a merge up
 * to date whose tree is the branch tip's, with a Fixes:, a Sync: or an Unfixes: trailer; one note per commit that is not.
 */
function lineFindings(ctx: Context): Finding[] {
  if (ctx.sibling) return []
  const main = trunk(ctx.root)
  if (!main) return []
  const out: Finding[] = []
  for (const w of lineWorkIn(ctx.root, main)) {
    out.push({
      level: "problem",
      message: `${main} holds work of ${unlanded(w)}: a line's work reaches the trunk only when the line lands (naima land ${w.branch}), ` +
        `and an abandoned line's never — find the merge that brought it (git log --first-parent ${main}) and revert it on an item's branch`,
    })
  }
  for (const l of openLines(ctx.root)) {
    const log = gitOrNull(
      ctx.root,
      "log",
      "--first-parent",
      "--reverse",
      `--format=%H%x1f%P%x1f%T%x1f%s%x1f%(trailers:key=${FIXES},valueonly,separator=%x2C)%(trailers:key=${SYNC},valueonly,separator=%x2C)%(trailers:key=${UNFIXES},valueonly,separator=%x2C)%x1f%(trailers:key=${TRUNK_REASON},valueonly)%x1e`,
      `${main}..${l.branch}`,
    ) ?? ""
    const commits = log.split("\x1e").map((r) => r.replace(/^\n/, "")).filter(Boolean).map((r) => r.split("\x1f"))
    for (const [sha = "", parents = "", tree = "", subject = "", trailers = "", reason = ""] of commits.slice(1)) {
      const [first = "", second = ""] = parents.split(" ")
      const marker = !!second && !!trailers.trim() && gitOrNull(ctx.root, "rev-parse", `${second}^{tree}`) === tree && isAncestor(ctx.root, first, second)
      if (marker || reason.trim()) continue
      out.push({
        level: "note",
        subject: sha,
        message:
          `${l.branch} took ${
            sha.slice(0, 12)
          } "${subject}" without a landing marker: a line takes only landings (naima land, with Fixes: or Sync: trailers) and withdrawn marks (naima line unfix, with Unfixes:) — ` +
          `or accept it once: naima waive landings-are-markers ${sha} --reason "<why>" --as <who>`,
      })
    }
  }
  return out
}

export const landingsAreMarkers = (guarded: Guarded | null = null): Check => ({
  name: "landings-are-markers",
  says:
    "from the first landing marker on the trunk's first-parent line (a merge whose first parent the second contains, whose tree is the second's, with a Closes:, a Tracker-only: or a Meets: trailer), every first-parent commit is a marker: a fast-forward, a commit made on the trunk, a merge not up to date, or one without a Closes: naming an item done or fixed — or a Tracker-only: trailer giving why a merge that changes only tracker data lands, or a Meets: trailer naming the requirement a merge meets, closing nothing if need be — is a note naming it, one note per commit, with the commit as its subject so that a waiver can accept it. A commit made on the trunk that only adds to the tracker data — new files in the data directory outside rules/, waivers/ and naima.json, and lines added to an item's README.md, its meta.json untouched — is accepted without a note, and so is a commit that only closes items as naima close does (each moved whole from its type's folder to the closed archive), the commit right after a marker that only adds the marker to the commits of items it closes, the record naima land makes, and naima init's commit, the one that adds naima.json. Any other tracker step that changes more than it adds (an update of Naima, a waiver, a release record, an epic set done) is made on an item's branch and landed. Before the first marker nothing is asked, unless the trunk guard is on: then the check asks from the commit that added the guard's hook to the trunk, so a project is not noted for what it committed before the guard; a commit the owner let through the guard with a Trunk-reason: trailer is a note that gives the reason. In sibling mode, where Naima commits every write to the tracker itself with a Naima-Command: trailer naming the command, such a commit is accepted, and from the first of them on, a commit of the tracker's trunk without one is a note: it was made by hand",
  run(ctx) {
    return [...trunkFindings(ctx, guarded), ...lineFindings(ctx)]
  },
})

/** What landings-are-markers finds on the trunk's first-parent line. */
function trunkFindings(ctx: Context, guarded: Guarded | null): Finding[] {
  {
    // The markers that close items are the tracker's: the project's trunk, or the tracker's own in sibling mode.
    const repo = ctx.trackerGit
    const main = trunk(repo)
    if (!main) return []
    const line = firstParentLine(repo, main)
    const merges = line.filter((c) => c.parents.length === 2)
    const trees = treesOf(repo, merges.map((c) => c.parents[1] ?? ""))
    const contains = ancestry(repo, main)
    const firstMarker = line.findIndex((c) =>
      c.parents.length === 2 && (c.closes.length > 0 || !!c.trackerOnly || c.meets.length > 0) && trees.get(c.parents[1] ?? "") === c.tree &&
      contains(c.parents[0] ?? "", c.parents[1] ?? "")
    )
    // From the first marker, or from the commit that put the guard on the trunk when that is earlier.
    const guardStart = guarded ? guarded.from(ctx, repo, line) : -1
    // In sibling mode Naima commits the tracker itself: from its first such commit on, one made by hand is a note.
    const firstCli = ctx.sibling ? line.findIndex((c) => c.parents.length === 1 && !!c.cli) : -1
    const start = [firstMarker, guardStart, firstCli].filter((i) => i !== -1).reduce((a, b) => Math.min(a, b), Infinity)
    if (start === Infinity) return []
    const direct = directChanges(repo, main, line[start]?.sha ?? "")
    // What the loop below reads of each commit made on the trunk is read here, in a fixed number of git processes.
    const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
    const wanted = [...direct].flatMap(([sha, files]) =>
      files.filter((f) => f.status === "M" && (f.path.endsWith(`/${META}`) || f.path === `${data}${DATA_FILE}`)).flatMap((
        f,
      ) => [`${sha}^:${f.path}`, `${sha}:${f.path}`])
    )
    return withTextsAt(repo, wanted, () => {
      const from = line[start]?.sha ?? ""
      trunkDeleted = directDeleted(repo, main, from)
      let merged: Map<string, string[]> | null = null
      trunkMerged = (sha) => (merged ??= mergedFiles(repo, main, from)).get(sha)
      try {
        return trunkLoop(ctx, guarded, main, line, start, direct, trees, contains, firstCli)
      } finally {
        trunkDeleted = null
        trunkMerged = null
      }
    })
  }
}

function trunkLoop(
  ctx: Context,
  guarded: Guarded | null,
  main: string,
  line: readonly FirstParent[],
  start: number,
  direct: Map<string, { status: string; path: string }[]>,
  trees: Map<string, string>,
  contains: (a: string, b: string) => boolean,
  firstCli: number,
): Finding[] {
  {
    const waive = (sha: string) => `, or accept it once: naima waive landings-are-markers ${sha} --reason "<why>" --as <who>`
    const out: Finding[] = []
    /** A tracker marker of a branch that changed no tracker file: one parent, no change, Closes: and Code: trailers. */
    const emptyMarker = (c: FirstParent | undefined) => !!c && ctx.sibling && c.parents.length === 1 && c.closes.length > 0 && !!c.code
    for (const [i, c] of line.entries()) {
      if (i <= start) continue
      if (c.parents.length !== 2) {
        if (c.cli) continue
        const files = direct.get(c.sha) ?? []
        if (emptyMarker(c) && !files.length) continue
        if (firstCli !== -1 && i > firstCli) {
          out.push({
            level: "note",
            subject: c.sha,
            message: c.reason ? byHand(main, c) + waive(c.sha) : `the tracker's ${main} took ${c.sha.slice(0, 12)} "${c.subject}", a commit made by hand: ` +
              `Naima commits every write to a tracker kept as a repository of its own, with a ${CLI_TRAILER}: trailer, and tracker files are ` +
              `written through naima commands, never by hand${waive(c.sha)}`,
          })
          continue
        }
        if (initsTracker(ctx, files) || onlyAddsTrackerData(ctx, c.sha, files) || onlyClosesItems(ctx, c.sha, files)) continue
        if (guarded?.accepts(ctx, c.sha, files)) continue
        const prev = line[i - 1]
        const afterMarker = prev && (prev.parents.length === 2 || emptyMarker(prev))
        // In sibling mode the record names the code marker, in its Code: trailer; otherwise the marker just before it.
        if (afterMarker && recordsMarker(ctx, c.sha, files, { sha: ctx.sibling ? c.code : prev.sha, closes: prev.closes })) continue
        if (c.reason) {
          out.push({ level: "note", subject: c.sha, message: byHand(main, c) + waive(c.sha) })
          continue
        }
        out.push({
          level: "note",
          subject: c.sha,
          message: `${main} took ${c.sha.slice(0, 12)} "${c.subject}" without a landing marker — a fast-forward, or a commit made on ${main} ` +
            `that does more than add to the tracker data: land branches with naima land (or git merge --no-ff, the trunk an ancestor of the branch, ` +
            `with a ${CLOSES}: trailer)${waive(c.sha)}`,
        })
        continue
      }
      const why = notAMarker(ctx, c, trees, contains)
      if (why.length && c.reason) out.push({ level: "note", subject: c.sha, message: byHand(main, c) + waive(c.sha) })
      else if (why.length) {
        out.push({
          level: "note",
          subject: c.sha,
          message: `${main} took ${c.sha.slice(0, 12)} "${c.subject}", not a landing marker: ${why.join("; ")}${waive(c.sha)}`,
        })
      }
    }
    return out
  }
}
