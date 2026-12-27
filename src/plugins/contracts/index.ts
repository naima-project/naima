// Acceptance contracts: before the work starts, the owner and the agent agree what "done" means for an item, and Naima
// holds the result to that, not to what the agent left in the files. The verdict itself is the core's
// (core/acceptance.ts), one for every screen and command; this plugin writes contracts, runs their checks, records the
// owner's approvals, and brings the verdict to naima close, naima land, naima show and naima check.
//
// Options, all optional: { "mode": "report" | "enforce", "fixed": ["test/budgets.ts"], "kept": ["test/**/*.test.ts"] }

import { spawnSync } from "node:child_process"
import { randomUUID } from "node:crypto"
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import {
  acceptance,
  AGREED,
  agreedAt,
  type AgreedCheck,
  agreedFor,
  type Agreement,
  agreementIn,
  type Approval,
  APPROVALS,
  askedBy,
  type Change,
  changesOf,
  type Check,
  type Command,
  commitOn,
  type Context,
  CONTRACT,
  type ContractVerdict as Verdict,
  currentBranch,
  currentSession,
  EXIT,
  fieldValue,
  type Finding,
  fingerprint,
  gitOrNull,
  gitPath,
  isOpen,
  type Item,
  type ItemFacts,
  judged,
  type Judgement,
  JUDGEMENTS,
  label,
  mustGit,
  parse,
  pathMatches,
  type Plugin,
  proofVersion,
  readReadme,
  rulesIn,
  RUN_PREFIX,
  runGit,
  saveMeta,
  splitProse,
  STATE_SAYS,
  str,
  strs,
  textsAt,
  today,
  treeAt,
  trunk,
  usageError,
  verdictOf,
  writeFileAtomic,
  type WriteHook,
} from "../../core/api.ts"

const RUN_BY = { name: "runBy", kind: "string" } as const
const FIXED_ON = { name: "fixedOn", kind: "string" } as const

const verdictLines = (ref: string, v: Verdict): string[] => v.why.map((w) => `the contract of ${ref} is ${STATE_SAYS[v.state]}: ${w}`)

/** Only the trunk's checkout writes what was agreed: written on a branch, it would be the branch judging itself. */
function onTrunk(ctx: Context, what: string): string {
  const main = trunk(ctx.trackerGit)
  if (!main) throw new Error("no trunk (main, master, or origin's HEAD): a contract is agreed there")
  if (currentBranch(ctx.trackerGit) !== main) {
    throw new Error(`${what} is written on ${main}, never on a branch: run it from the main checkout, after the owner's yes`)
  }
  return main
}

const oneLine = (p: ReturnType<typeof parse>, flag: string): string | undefined => {
  const v = str(p, flag)?.trim()
  if (v?.includes("\n")) throw new Error(`--${flag} takes one line`)
  return v || undefined
}

const who = (ctx: Context): string => gitOrNull(ctx.root, "config", "user.name")?.trim() || "unknown"

const IMPORT = /(?:from\s+|import\s*\(\s*|import\s+)["'](\.{1,2}\/[^"']+)["']/g

/**
 * The files that decide what a check asks: those its command names, and the ones they import in turn from the same top
 * folder. The product's own files, in another folder, stay free to change: they are what the check judges.
 */
export function filesOfCheck(root: string, run: string, tree: ReadonlyMap<string, string>): string[] {
  const found = new Set<string>()
  const visit = (path: string, top: string): void => {
    if (found.has(path) || !tree.has(path) || path.split("/")[0] !== top) return
    found.add(path)
    const file = join(root, path)
    if (!existsSync(file)) return
    for (const m of readFileSync(file, "utf8").matchAll(IMPORT)) visit(gitPath(join(dirname(path), m[1]!)), top)
  }
  for (const word of run.split(/\s+/)) {
    const path = word.replace(/^["']|["']$/g, "").replace(/^\.\//, "")
    if (tree.has(path)) visit(path, path.split("/")[0]!)
  }
  return [...found].sort()
}

const text = (v: unknown): string => (typeof v === "string" ? v.trim() : "")

/**
 * What a proof asks, as text: its title and description, and for a property its formula, read from its file when it is in
 * one, and how it is checked. Its notes, its runs and its state are not part of it, nor is the model, which follows the code.
 */
function asksOf(ctx: Context, proof: Item): string {
  const prose = splitProse(readReadme(proof))
  const property = text(proof.meta["property"])
  const file = property && !property.includes("\n") ? join(ctx.root, property) : ""
  return JSON.stringify([
    proof.meta.title,
    prose.description,
    file && existsSync(file) && statSync(file).isFile() ? readFileSync(file, "utf8") : property,
    proof.meta["verifier"] ?? null,
    proof.meta["verifierOptions"] ?? null,
  ])
}

const GATE_KEYS = ["name", "result", "criterion", "evidence", "judge", "reads"]

/** The gates a judge decides, from a JSON list: each says what must be seen, how to tell, what to point at and who may say so. */
export function gatesFrom(source: string): AgreedCheck[] {
  let list: unknown
  try {
    list = JSON.parse(source)
  } catch (e) {
    throw new Error(`--gates is not JSON: ${(e as Error).message}`)
  }
  if (!Array.isArray(list) || !list.length) throw new Error("--gates takes a JSON list of gates")
  return list.map((v: unknown, i) => {
    const g = (v && typeof v === "object" ? v : {}) as Record<string, unknown>
    const name = text(g["name"])
    const at = name ? `the gate ${JSON.stringify(name)}` : `gate ${i + 1}`
    const odd = Object.keys(g).find((k) => !GATE_KEYS.includes(k))
    if (odd) throw new Error(`${at} has ${JSON.stringify(odd)}, which is none of ${GATE_KEYS.join(", ")}`)
    for (const k of ["name", "result", "criterion", "evidence"]) {
      if (!text(g[k])) throw new Error(`${at} has no ${k}: a gate says the result to be seen, the criterion to tell it by and the evidence to point at`)
    }
    if (name.includes("\n")) throw new Error(`${at}: its name is one line`)
    const judge = g["judge"] ?? "agent"
    if (judge !== "agent" && judge !== "owner") throw new Error(`${at}: its judge is "agent" or "owner", not ${JSON.stringify(judge)}`)
    const reads = g["reads"]
    if (reads !== undefined && (!Array.isArray(reads) || !reads.length || !reads.every((r) => text(r)))) {
      throw new Error(`${at}: reads is a list of paths or patterns, the files the result depends on`)
    }
    return {
      name,
      judge,
      result: text(g["result"]),
      criterion: text(g["criterion"]),
      evidence: text(g["evidence"]),
      ...(reads ? { reads: (reads as string[]).map(text) } : {}),
    }
  })
}

/** What shows that the case a property speaks of happens, from `--reaches "<property>=<item>"` or `"<property>=none: <why>"`. */
function reachesOf(ctx: Context, proof: Item, given: readonly string[]): AgreedCheck["reaches"] {
  for (const g of given) {
    const at = g.indexOf("=")
    const [ref, what] = [g.slice(0, at).trim(), g.slice(at + 1).trim()]
    if (at < 1 || !what) throw new Error(`--reaches takes "<property>=<item>" or "<property>=none: <why>"; got ${JSON.stringify(g)}`)
    if (ctx.repo.resolve(ref).meta.id !== proof.meta.id) continue
    const none = /^none:\s*(\S.*)$/.exec(what)?.[1]
    if (none) return { none }
    const other = ctx.repo.resolve(what)
    if (other.meta.id === proof.meta.id) throw new Error(`${label(proof)} cannot show that its own case happens`)
    return { proof: other.meta.id, version: proofVersion(ctx, other) }
  }
  throw new Error(
    `${
      label(proof)
    } would also hold if the case it speaks of never happened: name the property that shows it does, --reaches "${proof.slug}=<item>", or say why none is needed, --reaches "${proof.slug}=none: <why>"`,
  )
}

function show(ctx: Context, item: Item, agreement: Agreement, verdict: Verdict, mode: string): void {
  ctx.out(`${label(item)}: contract agreed on ${agreement.on}: ${agreement.words}`)
  for (const c of agreement.checks) {
    const proof = c.proof === undefined ? undefined : ctx.repo.byId.get(c.proof)
    if (c.judge) {
      ctx.out(`  judged ${c.name}, by ${c.judge === "owner" ? "the owner" : "an agent that did not do the work"}`)
      ctx.out(`    must be seen: ${c.result}`)
    } else ctx.out(`  check  ${c.name}: ${c.run ?? (proof ? label(proof) : c.proof)}`)
  }
  for (const path of Object.keys(agreement.fixed)) ctx.out(`  fixed  ${path}`)
  ctx.out(`  it is ${STATE_SAYS[verdict.state]}${mode === "enforce" || verdict.state === "accepted" ? "" : " (reported, nothing is refused yet)"}`)
  for (const why of verdict.why) ctx.out(`    ${why}`)
}

function agree(ctx: Context, args: string[]): number {
  const p = parse(args, {
    check: { type: "string", multiple: true },
    proof: { type: "string", multiple: true },
    reaches: { type: "string", multiple: true },
    gates: { type: "string" },
    fixed: { type: "string", multiple: true },
    reads: { type: "string", multiple: true },
    words: { type: "string" },
  })
  const [ref, ...rest] = p.positionals
  const words = oneLine(p, "words")
  if (!ref || rest.length || !words) throw usageError(contract)
  onTrunk(ctx, "a contract")
  const item = ctx.repo.resolve(ref)
  if (!isOpen(ctx, item)) throw new Error(`${label(item)} is ${item.meta.status}: a contract is agreed for open work`)
  if (fieldValue(item, FIXED_ON) !== undefined) throw new Error(`${label(item)} is already fixed: a contract is agreed before the work, not after`)
  const tree = treeAt(ctx.root, "HEAD")
  const reads = strs(p, "reads")
  const checks: AgreedCheck[] = strs(p, "check").map((c) => {
    const at = c.indexOf("=")
    const [name, run] = [c.slice(0, at).trim(), c.slice(at + 1).trim()]
    if (at < 1 || !name || !run || c.includes("\n")) throw new Error(`--check takes "<name>=<command>", on one line; got ${JSON.stringify(c)}`)
    return { name, run, ...(reads.length ? { reads } : {}) }
  })
  for (const r of strs(p, "proof")) {
    const proof = ctx.repo.resolve(r)
    if (proof.meta["verifier"] === undefined && fieldValue(proof, RUN_BY) !== "human") {
      throw new Error(
        `${label(proof)} is marked passed by hand, by the agent who does the work: agree the command that shows it, with --check "<name>=<command>"`,
      )
    }
    checks.push({
      name: proof.meta.title,
      proof: proof.meta.id,
      version: proofVersion(ctx, proof),
      ...(proof.meta["verifier"] === undefined ? {} : { reaches: reachesOf(ctx, proof, strs(p, "reaches")) }),
    })
  }
  const gates = str(p, "gates")
  if (gates) checks.push(...gatesFrom(readFileSync(gates === "-" ? 0 : gates, "utf8")))
  if (!checks.length) throw new Error("a contract names at least one check: --check, --proof or --gates")
  const twice = checks.find((c, i) => checks.some((d, j) => j < i && d.name === c.name))
  if (twice) throw new Error(`two checks are called ${JSON.stringify(twice.name)}`)
  const named = strs(p, "fixed").flatMap((pattern) => {
    const hit = [...tree.keys()].filter((path) => pathMatches(path, pattern))
    if (!hit.length) throw new Error(`--fixed ${pattern} matches no committed file`)
    return hit
  })
  const files = [...new Set([...named, ...checks.flatMap((c) => (c.run ? filesOfCheck(ctx.root, c.run, tree) : []))])].sort()
  const agreement: Agreement = { on: today(ctx), by: who(ctx), words, checks, fixed: Object.fromEntries(files.map((f) => [f, tree.get(f)!])) }
  const next: Item = { ...item, meta: { ...item.meta, [AGREED.name]: agreement } }
  saveMeta(ctx, next, { authored: true })
  item.meta = next.meta
  ctx.out(
    `${label(item)}: contract agreed, ${checks.length} check${checks.length > 1 ? "s" : ""}, ${files.length} file${
      files.length === 1 ? "" : "s"
    } that may not change`,
  )
  for (const f of files) ctx.out(`  ${f}`)
  ctx.out(`commit it ${commitOn(ctx.root)}: it counts from that commit`)
  return 0
}

/** The changes a branch makes to what was agreed, measured from the trunk. */
function changesOn(ctx: Context, branch: string): Change[] {
  const tip = gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `${branch}^{commit}`)
  if (!tip) throw new Error(`no branch ${branch}`)
  const main = trunk(ctx.root)
  const from = main ? gitOrNull(ctx.root, "merge-base", `refs/heads/${main}`, tip) : null
  if (!from) throw new Error(`${branch} has nothing in common with the trunk`)
  return changesOf(ctx, from, tip, trackerTip(ctx, branch, tip))
}

/** The tip of `branch` in the tracker's repository: the project's own when they are one. */
const trackerTip = (ctx: Context, branch: string, tip: string): string | null =>
  ctx.trackerGit === ctx.root ? tip : gitOrNull(ctx.trackerGit, "rev-parse", "--verify", "--quiet", `refs/heads/${branch}^{commit}`)

function approve(ctx: Context, args: string[]): number {
  const p = parse(args, { words: { type: "string" } })
  const [branch, ...paths] = p.positionals
  if (!branch) throw usageError(contract)
  const words = oneLine(p, "words")
  const all = changesOn(ctx, branch)
  const unknown = paths.find((path) => !all.some((c) => c.path === path))
  if (unknown) throw new Error(`${branch} has nothing to approve on ${unknown}`)
  const asked = paths.length ? all.filter((c) => paths.includes(c.path)) : all
  if (!asked.length) {
    ctx.out(`${branch} changes nothing that was agreed`)
    return 0
  }
  for (const c of asked) ctx.out(`  ${c.says}`)
  const can = asked.filter((c) => c.approvable)
  if (asked.length > can.length) ctx.out("a contract is changed by agreeing it again on the trunk (naima contract agree), and an approval by giving it there")
  if (!words) {
    ctx.out(
      `nothing approved: show the owner what changes (git diff ${
        trunk(ctx.root)
      }...${branch} -- <file>), then repeat with --words "<the owner's yes, restated>"`,
    )
    return can.length ? 1 : 0
  }
  onTrunk(ctx, "an approval")
  const dir = join(ctx.trackerRoot, APPROVALS)
  mkdirSync(dir, { recursive: true })
  const at = ctx.now().toISOString()
  for (const c of can) {
    const a: Approval = { path: c.path, version: c.version, words, by: who(ctx), at }
    writeFileAtomic(join(dir, `${today(ctx)}-${randomUUID()}.json`), JSON.stringify(a, null, 2) + "\n")
  }
  ctx.out(`approved ${can.length} change${can.length === 1 ? "" : "s"} of ${branch} as they are now: a later edit of the same file asks again`)
  ctx.out(`commit ${ctx.trackerDir}/${APPROVALS} ${commitOn(ctx.root)}, then bring the trunk into ${branch}`)
  return 0
}

/** The names an item's history on `rev` gives to the agents that worked on it, and the ones in the branch's own name. */
function workers(ctx: Context, item: Item, branch: string, rev: string | null): Set<string> {
  const names = branch.includes("/") ? branch.split("/") : []
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  const history = rev ? textsAt(ctx.trackerGit, [`${rev}:${data}${gitPath(relative(ctx.trackerRoot, item.dir))}/history.jsonl`])[0] : null
  for (const line of (history ?? "").split("\n")) {
    try {
      const h = JSON.parse(line) as { by?: unknown; agent?: unknown }
      if (h.agent === "worker" && typeof h.by === "string") names.push(h.by)
    } catch {
      // A line that cannot be read names nobody.
    }
  }
  return new Set(names.map((n) => n.trim().toLowerCase()))
}

function judge(ctx: Context, args: string[]): number {
  const p = parse(args, {
    on: { type: "string" },
    pass: { type: "boolean" },
    fail: { type: "boolean" },
    owner: { type: "boolean" },
    by: { type: "string" },
    why: { type: "string" },
    evidence: { type: "string", multiple: true },
  })
  const [ref, name, ...rest] = p.positionals
  if (!ref || !name || rest.length || (p.values["pass"] && p.values["fail"])) throw usageError(contract)
  const item = ctx.repo.resolve(ref)
  const found = agreedFor(ctx, item)
  if (!found) throw new Error(`${label(item)} has no contract on the trunk`)
  const check = found.agreement.checks.find((c) => c.name === name)
  if (!check?.judge) {
    const all = found.agreement.checks.filter((c) => c.judge).map((c) => JSON.stringify(c.name))
    throw new Error(`${label(item)} has no gate to judge called ${JSON.stringify(name)}${all.length ? `: it has ${all.join(", ")}` : ""}`)
  }
  const branch = str(p, "on") ?? trunk(ctx.root) ?? "HEAD"
  const commit = gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `${branch}^{commit}`)
  if (!commit) throw new Error(`no branch ${branch}`)
  if (!p.values["pass"] && !p.values["fail"]) {
    ctx.out(`${name}, of ${label(item)}, on ${branch} at ${commit}`)
    ctx.out(`  must be seen: ${check.result}`)
    ctx.out(`  criterion:    ${check.criterion}`)
    ctx.out(`  point at:     ${check.evidence}`)
    ctx.out(`  judge:        ${check.judge === "owner" ? "the owner" : "an agent that did not do the work"}`)
    ctx.out("judge what the project does at that commit, not what the author says of it, then repeat with --pass or --fail, --by, --why and --evidence")
    return 0
  }
  onTrunk(ctx, "a judgement")
  const as = p.values["owner"] ? "owner" : "agent"
  if (check.judge === "owner" && as !== "owner") throw new Error(`${name} is the owner's to judge: record what the owner said, with --owner`)
  const by = oneLine(p, "by") ?? (as === "owner" ? who(ctx) : undefined)
  if (!by) throw new Error("--by names the judge: the agent that looked at the result, by a name of its own")
  if (as === "agent" && workers(ctx, item, branch, gitOrNull(ctx.trackerGit, "rev-parse", "--verify", "--quiet", `${branch}^{commit}`)).has(by.toLowerCase())) {
    throw new Error(`${by} worked on ${label(item)}: its own judgement does not count, another agent looks at the result`)
  }
  const why = oneLine(p, "why")
  const evidence = strs(p, "evidence").map((e) => e.trim()).filter(Boolean)
  if (!why || !evidence.length) throw new Error(`a judgement says why (--why) and points at what shows it (--evidence): ${check.evidence}`)
  const session = currentSession(ctx.root)
  const j: Judgement = {
    item: item.meta.id,
    check: name,
    of: fingerprint(check, found.agreement, treeAt(ctx.root, commit), ctx.trackerPrefix),
    outcome: p.values["pass"] ? "pass" : "fail",
    as,
    by,
    why,
    evidence,
    criterion: check.criterion!,
    commit,
    at: new Date().toISOString(),
    ...(session ? { session } : {}),
  }
  const dir = join(ctx.trackerRoot, JUDGEMENTS)
  mkdirSync(dir, { recursive: true })
  writeFileAtomic(join(dir, `${today(ctx)}-${randomUUID()}.json`), JSON.stringify(j, null, 2) + "\n")
  const now = judged([...found.agreed.judgements.filter((o) => o.item === item.meta.id), j], check, j.of)
  ctx.out(`${name}: ${by} says it is ${j.outcome === "pass" ? "met" : "not met"} at ${commit.slice(0, 12)}`)
  if (typeof now === "object" && now.outcome !== j.outcome) {
    ctx.out(`it still counts as not met: ${now.by} refused it on the same files, which only a change or the owner's own word settles`)
  }
  ctx.out(`commit ${ctx.trackerDir}/${JUDGEMENTS} ${commitOn(ctx.root)}`)
  return 0
}

function run(ctx: Context, args: string[]): number {
  const p = parse(args, { only: { type: "string", multiple: true } })
  const [ref, ...rest] = p.positionals
  if (!ref || rest.length) throw usageError(contract)
  const item = ctx.repo.resolve(ref)
  const found = agreedFor(ctx, item)
  if (!found) throw new Error(`${label(item)} has no contract on the trunk: naima contract agree writes one, after the owner's yes`)
  const only = strs(p, "only")
  const checks = found.agreement.checks.filter((c) => c.run !== undefined && (!only.length || only.includes(c.name)))
  const missing = only.find((n) => !checks.some((c) => c.name === n))
  if (missing) throw new Error(`${label(item)} has no check with a command called ${JSON.stringify(missing)}`)
  if (!checks.length) {
    throw new Error(
      `the contract of ${label(item)} names no command to run: its proofs are recorded on their own items, its gates are judged with naima contract judge`,
    )
  }
  const data = ctx.trackerPrefix ? [`:(exclude)${ctx.trackerPrefix}`] : []
  // A result speaks for committed files: what is not committed would be judged and not recorded. Untracked files count too.
  const dirty = (): string => mustGit(ctx.root, "status", "--porcelain", "--", ".", ...data)
  if (dirty()) throw new Error("the checkout has changes not committed: commit them first, so that the result speaks for what a landing brings")
  const commit = mustGit(ctx.root, "rev-parse", "HEAD")
  const tree = treeAt(ctx.root, "HEAD")
  let failed = 0
  for (const check of checks) {
    ctx.out(`${check.name}: ${check.run}`)
    const start = Date.now()
    const r = spawnSync(check.run!, { cwd: ctx.root, shell: true, stdio: "inherit", windowsHide: true })
    if (r.error) throw new Error(`${check.run} did not run: ${r.error.message}`)
    if (dirty()) throw new Error(`${check.name} changed the project's files as it ran: its result speaks for no commit, and is not recorded`)
    const outcome = r.status === 0 ? "pass" : "fail"
    if (outcome === "fail") failed++
    const record = {
      check: check.name,
      of: fingerprint(check, found.agreement, tree, ctx.trackerPrefix),
      outcome,
      at: new Date().toISOString(),
      seconds: Math.round((Date.now() - start) / 100) / 10,
      commit,
    }
    const dir = join(item.dir, "attachments")
    mkdirSync(dir, { recursive: true })
    writeFileAtomic(join(dir, `${RUN_PREFIX}${randomUUID()}.json`), JSON.stringify(record, null, 2) + "\n")
    ctx.out(`${check.name}: ${outcome === "pass" ? "passed" : `failed (exit ${r.status ?? r.signal})`}`)
  }
  ctx.out(`commit the result${checks.length > 1 ? "s" : ""} with the work: ${ctx.trackerDir}/${item.type}/${item.slug}/attachments`)
  return failed ? EXIT.FAILED : 0
}

const contract: Command = {
  name: "contract",
  says:
    "what done means for an item, agreed with the owner before the work: the checks that must pass and the files that may not change; without a verb, says whether an item's contract is kept, or what this branch changes of what was agreed",
  enforces:
    "a contract and an approval are written only on the trunk, each with the owner's yes restated; a contract is agreed only for open work not yet fixed; an approval names one file at one version, so a later edit asks again; run records a result only for committed files, and a result stops counting when a file it depends on changes",
  usage:
    'contract [<item>] | contract agree <item> (--check "<name>=<command>" | --proof <item> [--reaches "<proof>=<item>"] | --gates <file>)... [--fixed <file>]... [--reads <file>]... --words "<the owner\'s yes, restated>" | contract judge <item> <gate> [--on <branch>] [--pass | --fail] [--by <name> | --owner] [--why "<reason>"] [--evidence "<what shows it>"]... | contract run <item> [--only <name>]... | contract approve <branch> [<file>...] [--words "<the owner\'s yes, restated>"]',
  options: [
    {
      name: "--check",
      says:
        "agree: a check by its name and the command that passes by exiting with 0; the test files the command names, and what they import from their own top folder, may not change either; repeat for several",
    },
    {
      name: "--proof",
      says:
        "agree: an item that proves the work instead of a command, a property or a test a person performs; what it asks is kept, so that rewriting it is a change of the contract; repeat for several",
    },
    {
      name: "--reaches",
      says:
        'agree: "<property>=<item>", the item that shows the case a property speaks of happens, since a property about a case that never comes holds for nothing; or "<property>=none: <why>"',
    },
    {
      name: "--gates",
      says:
        'agree: a JSON file, or - for standard input, with the gates no command decides: a list of { name, result, criterion, evidence, judge, reads }, where judge is "agent", one that did not do the work, or "owner"',
    },
    { name: "--on", says: "judge: the branch whose result is judged; the trunk when absent" },
    { name: "--pass", says: "judge: the result meets the criterion; without --pass or --fail, prints what the judge must look at" },
    { name: "--fail", says: "judge: it does not; another judge's pass on the same files does not cancel it" },
    { name: "--by", says: "judge: the name of the agent that judged, never one that worked on the item" },
    { name: "--owner", says: "judge: the judgement is the owner's own, which settles the gate whatever a judge said before" },
    { name: "--why", says: "judge: the reason, in one line" },
    { name: "--evidence", says: "judge: what shows it, such as a screenshot's name, a place on a screen or a file and line; repeat for several" },
    {
      name: "--fixed",
      says: "agree: a file, or a pattern, that may not change without the owner's yes, such as the one that holds the limits; repeat for several",
    },
    {
      name: "--reads",
      says:
        "agree: the files the commands' results depend on, as paths or patterns, so that a change elsewhere leaves a result current; every file outside the tracker when absent",
    },
    { name: "--only", says: "run: only the check of this name; repeat for several" },
    {
      name: "--words",
      says: "the owner's yes, restated: an agent passes it only after the owner said yes; approve without it only lists what waits for the yes",
    },
  ],
  examples: [
    'contract agree export-drops --check "export=deno test test/export.test.ts" --fixed test/limits.ts --words "Yes: the export test must pass, the limits stay"',
    'contract agree clear-home --gates gates.json --words "Yes: someone else must find my decision from Home"',
    "contract judge clear-home what-waits-for-me --on worker/home",
    'contract judge clear-home what-waits-for-me --on worker/home --pass --by "second reader" --why "Found the decision and opened it" --evidence "Home, first card"',
    "contract run export-drops",
    "contract export-drops",
    "contract approve worker/export",
    'contract approve worker/export test/limits.ts --words "Yes, 1.9 is fine for this screen"',
  ],
  run(args, ctx) {
    const [verb, ...rest] = args
    if (verb === "agree") return agree(ctx, rest)
    if (verb === "approve") return approve(ctx, rest)
    if (verb === "judge") return judge(ctx, rest)
    if (verb === "run") return run(ctx, rest)
    if (args.length > 1 || verb?.startsWith("-")) throw usageError(contract)
    if (verb === undefined) {
      const changes = changesOn(ctx, "HEAD")
      for (const c of changes) ctx.out(c.says)
      if (!changes.length) ctx.out("this branch changes nothing that was agreed")
      return 0
    }
    const item = ctx.repo.resolve(verb)
    const found = agreedFor(ctx, item)
    if (!found) {
      ctx.out(`${label(item)} has no contract on the trunk`)
      return 0
    }
    show(ctx, item, found.agreement, verdictOf(ctx, item, found.agreement, "HEAD", found.agreed), found.agreed.rules.mode)
    return 0
  },
}

/** Closing an item asks its contract: said while the project only reports, refused once it enforces, --force included. */
const closeKeepsContract: WriteHook = {
  name: "close-keeps-contract",
  says:
    "an item with a contract is closed only when the contract is kept; while the project only reports (options.mode), what is not kept is said and the close goes on",
  beforeWrite(write, ctx) {
    if (write.kind !== "move" || write.to?.id !== "closed" || write.item.meta.status !== "closed") return
    const a = acceptance(ctx, write.item)
    if (!a || a.verdict.state === "accepted") return
    const lines = verdictLines(label(write.item), a.verdict)
    if (a.mode === "enforce") return `${lines.join("; ")} — naima contract ${label(write.item)} says what is missing`
    for (const l of lines) ctx.out(`contract (reported only): ${l}`)
  },
}

/** What a landing breaks of what was agreed, and the contracts of the items it closes that are not kept. */
function landingLines(ctx: Context, landing: { branch: string; from: string; to: string; closes?: string[] }): { mode: string; lines: string[] } {
  const lines = changesOf(ctx, landing.from, landing.to, trackerTip(ctx, landing.branch, landing.to)).map((c) =>
    c.approvable ? `${c.says}: naima contract approve ${landing.branch}` : c.says
  )
  const main = trunk(ctx.trackerGit)
  const agreed = agreedAt(ctx, [...(main ? [main] : []), ...(ctx.trackerGit === ctx.root ? [landing.from] : [])])
  for (const id of landing.closes ?? []) {
    const c = agreed.contracts.get(id)
    const item = ctx.repo.byId.get(id)
    if (c && item) lines.push(...verdictLines(label(item), verdictOf(ctx, item, c.agreement, landing.to, agreed)))
  }
  return { mode: agreed.rules.mode, lines: [...new Set(lines)] }
}

const landingKeepsContracts = {
  name: "contracts",
  says:
    "refuses a landing that changes a protected file, removes a protected test, or closes an item whose contract is not kept, until the owner approves; while the project only reports (options.mode), it says so and the landing goes on",
  always: true,
  refuses(ctx: Context, landing: Parameters<typeof landingLines>[1]): string[] {
    const { mode, lines } = landingLines(ctx, landing)
    return mode === "enforce" ? lines : []
  },
  notes(ctx: Context, landing: Parameters<typeof landingLines>[1]): string[] {
    const { mode, lines } = landingLines(ctx, landing)
    return mode === "enforce" ? [] : lines.map((l) => `reported only: ${l}`)
  },
}

const contractsKept: Check = {
  name: "contracts-kept",
  says:
    "a branch that changes a file, a test or a contract the owner agreed on says so before it lands, and a fixed item says what its contract still lacks: a note while the project only reports (options.mode), a problem once it enforces",
  run(ctx) {
    const main = trunk(ctx.root)
    if (!main || !gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", "HEAD")) return []
    const mode = agreedAt(ctx, [trunk(ctx.trackerGit) ?? "HEAD"]).rules.mode
    const level: Finding["level"] = mode === "enforce" ? "problem" : "note"
    const out: Finding[] = []
    if (currentBranch(ctx.root) !== main && runGit(ctx.root, ["merge-base", `refs/heads/${main}`, "HEAD"]).ok) {
      for (const c of changesOn(ctx, "HEAD")) out.push({ level, message: c.says, subject: c.path })
    }
    for (const item of ctx.repo.items) {
      if (!agreementIn(item.meta) || !isOpen(ctx, item) || fieldValue(item, FIXED_ON) === undefined) continue
      const a = acceptance(ctx, item)
      if (a) { for (const message of verdictLines(label(item), a.verdict)) out.push({ level, message, item }) }
    }
    return out
  },
}

const contractFacts: ItemFacts = {
  name: "contract",
  says: "whether the item's contract is kept, and what is missing",
  facts(ctx, item) {
    if (!isOpen(ctx, item)) return []
    const a = acceptance(ctx, item)
    return a ? [`contract: ${STATE_SAYS[a.verdict.state]}`, ...a.verdict.why.map((w) => `  ${w}`)] : []
  },
}

export default function contracts(options: Record<string, unknown> = {}): Plugin {
  const mode = options["mode"]
  if (mode !== undefined && mode !== "report" && mode !== "enforce") {
    throw new Error(`contracts: options.mode is "report" or "enforce", not ${JSON.stringify(mode)}`)
  }
  for (const k of ["fixed", "kept"]) {
    const v = options[k]
    if (v !== undefined && (!Array.isArray(v) || !v.every((x) => typeof x === "string" && x.trim()))) {
      throw new Error(`contracts: options.${k} must be a list of paths or patterns`)
    }
  }
  rulesIn("contracts")
  askedBy(asksOf)
  return {
    name: "contracts",
    contract: CONTRACT,
    says: "what done means, agreed with the owner before the work: the checks that must pass, and the files an agent may not change without the owner's yes",
    about:
      "A contract is read from the trunk, never from the branch it judges, so a branch that raises a limit or removes a test is held to the limit and the test as agreed.\n\n" +
      "It stops an agent that works in good faith from loosening a check without asking. It does not stop one that means harm: agents run as the owner's user, and could edit Naima, the records or the history. What they do stays in the project's history.",
    options: [
      {
        name: "mode",
        says: "`report` says what breaks a contract and lets it through; `enforce` refuses the close and the landing until the owner approves",
        default: "`report`",
      },
      { name: "fixed", says: "files, as paths or patterns, that may not change without the owner's yes: the ones that hold limits", default: "none" },
      { name: "kept", says: "files, as paths or patterns, that may change but not be deleted without the owner's yes: the tests", default: "none" },
    ],
    dirs: [APPROVALS],
    commands: [contract],
    checks: [contractsKept],
    hooks: [closeKeepsContract],
    facts: [contractFacts],
    optional: ["landing-reports"],
    contributes: { "landing-reports": [landingKeepsContracts] },
  }
}
