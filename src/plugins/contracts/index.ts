// Acceptance contracts: before the work starts, the owner and the agent agree what "done" means for an item, and Naima
// holds the result to that, not to what the agent left in the files. The verdict itself is the core's
// (core/acceptance.ts), one for every screen and command; this plugin writes contracts, runs their checks, records the
// owner's approvals, and brings the verdict to naima close, naima land, naima show and naima check.
//
// Options, all optional: { "mode": "report" | "enforce", "fixed": ["test/budgets.ts"], "kept": ["test/**/*.test.ts"] }

import { spawnSync } from "node:child_process"
import { randomUUID } from "node:crypto"
import { existsSync, mkdirSync, readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import {
  acceptance,
  AGREED,
  AGREED_FIELD,
  type AgreedCheck,
  agreedFor,
  type Agreement,
  agreementIn,
  type Approval,
  APPROVALS,
  type Change,
  changesOf,
  type Check,
  type Command,
  commitOn,
  type Context,
  CONTRACT,
  type ContractVerdict as Verdict,
  currentBranch,
  EXIT,
  fieldValue,
  type Finding,
  fingerprint,
  gitOrNull,
  gitPath,
  isOpen,
  type Item,
  type ItemFacts,
  label,
  mustGit,
  parse,
  pathMatches,
  type Plugin,
  RUN_PREFIX,
  runGit,
  saveMeta,
  STATE_SAYS,
  str,
  strs,
  today,
  treeAt,
  trunk,
  usageError,
  verdictOf,
  writeFileAtomic,
  type WriteHook,
} from "../../core/api.ts"
import { agreedAt } from "../../core/acceptance.ts"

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

function show(ctx: Context, item: Item, agreement: Agreement, verdict: Verdict, mode: string): void {
  ctx.out(`${label(item)}: contract agreed on ${agreement.on}: ${agreement.words}`)
  for (const c of agreement.checks) {
    const proof = c.proof === undefined ? undefined : ctx.repo.byId.get(c.proof)
    ctx.out(`  check  ${c.name}: ${c.run ?? (proof ? label(proof) : c.proof)}`)
  }
  for (const path of Object.keys(agreement.fixed)) ctx.out(`  fixed  ${path}`)
  ctx.out(`  it is ${STATE_SAYS[verdict.state]}${mode === "enforce" || verdict.state === "accepted" ? "" : " (reported, nothing is refused yet)"}`)
  for (const why of verdict.why) ctx.out(`    ${why}`)
}

function agree(ctx: Context, args: string[]): number {
  const p = parse(args, {
    check: { type: "string", multiple: true },
    proof: { type: "string", multiple: true },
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
    checks.push({ name: proof.meta.title, proof: proof.meta.id })
  }
  if (!checks.length) throw new Error("a contract names at least one check: --check or --proof")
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
  if (!checks.length) throw new Error(`the contract of ${label(item)} names no command to run: its proofs are recorded on their own items`)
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
    'contract [<item>] | contract agree <item> (--check "<name>=<command>" | --proof <item>)... [--fixed <file>]... [--reads <file>]... --words "<the owner\'s yes, restated>" | contract run <item> [--only <name>]... | contract approve <branch> [<file>...] [--words "<the owner\'s yes, restated>"]',
  options: [
    {
      name: "--check",
      says:
        "agree: a check by its name and the command that passes by exiting with 0; the test files the command names, and what they import from their own top folder, may not change either; repeat for several",
    },
    { name: "--proof", says: "agree: an item that proves the work instead of a command, a property or a test a person performs; repeat for several" },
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
    "contract run export-drops",
    "contract export-drops",
    "contract approve worker/export",
    'contract approve worker/export test/limits.ts --words "Yes, 1.9 is fine for this screen"',
  ],
  run(args, ctx) {
    const [verb, ...rest] = args
    if (verb === "agree") return agree(ctx, rest)
    if (verb === "approve") return approve(ctx, rest)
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
    show(ctx, item, found.agreement, verdictOf(ctx, item, found.agreement, "HEAD", found.agreed.approvals), found.agreed.rules.mode)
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
    if (c && item) lines.push(...verdictLines(label(item), verdictOf(ctx, item, c.agreement, landing.to, agreed.approvals)))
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
    fields: [AGREED_FIELD],
    dirs: [APPROVALS],
    commands: [contract],
    checks: [contractsKept],
    hooks: [closeKeepsContract],
    facts: [contractFacts],
    optional: ["landing-reports"],
    contributes: { "landing-reports": [landingKeepsContracts] },
  }
}
