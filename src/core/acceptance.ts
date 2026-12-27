// The acceptance contract: what "done" means for a piece of work, agreed with the owner before the work starts. It names
// the checks that must pass and the files that say how strict they are. The verdict here is the only one: naima close,
// naima land, the gates, naima show and naima check all ask it. It reads what was agreed from the trunk, never from the
// branch being judged, so a branch that loosens a check is judged by the check as it was agreed. The model of the
// decision is develop/models/acceptance in the workshop.

import { createHash } from "node:crypto"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { pathMatches } from "./files.ts"
import { filesAt, gitOrNull, runGit, textsAt, trunk } from "./git.ts"
import { DATA_FILE } from "./layout.ts"
import { isOpen, proves, refutes } from "./lifecycle.ts"
import type { Context, FieldDef, Item } from "./types.ts"

/** The data directory the owner's approvals are written to, one file each. */
export const APPROVALS = "approvals"

/** The data directory the judgements of agreed gates are written to, one file each. */
export const JUDGEMENTS = "judgements"

/** What an approval names when the owner agreed that a file goes. */
export const DELETED = "deleted"

/** The field that holds an item's contract: a record Naima fills, never set by hand. */
export const AGREED = { name: "contract", kind: "object" } as const

export const AGREED_FIELD: FieldDef = {
  ...AGREED,
  filled: true,
  says:
    "what the owner agreed must hold for the item to be done, written by naima contract agree before the work: { on: the day, by: who recorded it, words: the owner's yes restated, checks: the checks that must pass, fixed: each file that may not change with the version agreed }",
}

/** One check the owner agreed on: a command Naima runs, or an item that proves it. */
export interface AgreedCheck {
  name: string
  /** The command that passes by exiting with 0. */
  run?: string
  /** The id of the item that proves it instead: a property, or a test a person performs. */
  proof?: string
  /** What that item asked when it was agreed, digested: rewritten since, it proves something else. */
  version?: string
  /** For a proof that could hold for want of a case: the item that shows the case happens, or why none is needed. */
  reaches?: { proof: string; version: string } | { none: string } | undefined
  /** Who judges the result against the criterion, for what no command decides: an agent that did not do the work, or the owner. */
  judge?: "agent" | "owner"
  /** What must be seen in the result, for a judged gate. */
  result?: string
  /** How to tell whether it is: the rubric the judge follows. */
  criterion?: string
  /** What the judge must point at. */
  evidence?: string
  /** The files the command's result, or the judgement, depends on, as paths or patterns; every file outside the tracker's data when absent. */
  reads?: string[]
}

export interface Agreement {
  on: string
  by?: string
  words: string
  checks: AgreedCheck[]
  /** Each file that may not change, with its version (the git object id) when it was agreed. */
  fixed: Record<string, string>
}

/** The owner's yes to one file as it is now on a branch. The newest one of a file is the one that counts. */
export interface Approval {
  path: string
  /** The git object id approved, or `deleted`. */
  version: string
  words: string
  by: string
  /** The instant, ISO. */
  at: string
}

/** What the project holds to at every landing, whatever the item. */
export interface StandingRules {
  /** `report` says what breaks a contract; `enforce` also refuses it. */
  mode: "report" | "enforce"
  /** Files that may not change without the owner's yes. */
  fixed: string[]
  /** Files that may change but not disappear without it. */
  kept: string[]
}

/** One run of an agreed check, as naima contract run records it beside the item. */
export interface CheckRun {
  check: string
  /** The digest of everything the result depends on (`fingerprint`). */
  of: string
  outcome: "pass" | "fail"
  /** The instant it ended, ISO. */
  at: string
  seconds?: number
  commit?: string
}

/** What a judge says of one gate, on exactly the files `of` digests. */
export interface Judgement {
  /** The item's id. */
  item: string
  check: string
  of: string
  outcome: "pass" | "fail"
  /** Whose judgement it is: an agent that did not do the work, or the owner, who settles a disagreement. */
  as: "agent" | "owner"
  by: string
  why: string
  evidence: string[]
  /** The criterion as it was judged against, and the commit judged. */
  criterion: string
  commit: string
  at: string
  session?: string
}

/** The name every run file starts with, in the item's attachments. */
export const RUN_PREFIX = "contract-run-"

export type State = "accepted" | "pending" | "refuted" | "changed"

export interface Verdict {
  state: State
  /** Why it is not accepted, a line each; empty when it is. */
  why: string[]
}

/** The files of a commit, each path with its object id; a submodule's files under its folder when its commit is here. */
export type Tree = ReadonlyMap<string, string>

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && x.trim() !== "") : [])

const digest = (parts: readonly string[]): string => createHash("sha256").update(parts.join("\0")).digest("hex")

let rulesHolder: string | null = null

/** Tell the verdict which plugin's options hold the standing rules: that plugin says it as it loads. Without one there is none. */
export function rulesIn(plugin: string): void {
  rulesHolder = plugin
}

/** The standing rules in a project's configuration; anything unreadable is no rule. */
export function standingRules(config: unknown): StandingRules {
  const plugins = (config as { plugins?: Record<string, { enabled?: boolean; options?: Record<string, unknown> }> } | null)?.plugins
  const plugin = rulesHolder === null ? undefined : plugins?.[rulesHolder]
  const o = plugin?.enabled === false ? {} : plugin?.options ?? {}
  return { mode: o["mode"] === "enforce" ? "enforce" : "report", fixed: strings(o["fixed"]), kept: strings(o["kept"]) }
}

const trees = new Map<string, Tree>()

/** Every file of `rev` with its object id. A commit's files never change, so one named by its full id is read once. */
export function treeAt(root: string, rev: string): Tree {
  const key = /^[0-9a-f]{40,64}$/.test(rev) ? `${root}\0${rev}` : null
  const kept = key ? trees.get(key) : undefined
  if (kept) return kept
  const out = new Map<string, string>()
  const read = (dir: string, commit: string, prefix: string): boolean => {
    const r = runGit(dir, ["ls-tree", "-r", "-z", commit])
    if (!r.ok) return false
    for (const line of r.out.split("\0")) {
      const m = /^(\d+) (\w+) ([0-9a-f]+)\t([\s\S]+)$/.exec(line)
      if (!m) continue
      const path = prefix + m[4]!
      out.set(path, m[3]!)
      const sub = join(dir, m[4]!)
      if (m[2] === "commit" && existsSync(join(sub, ".git"))) read(sub, m[3]!, `${path}/`)
    }
    return true
  }
  if (!read(root, rev, "")) throw new Error(`git could not list the files of ${rev}`)
  if (key) trees.set(key, out)
  return out
}

/**
 * Whether a file stands as agreed: as it was (`was`), as the trunk has it (`onTrunk`, for a branch that brings the trunk
 * into a line), or as the owner's newest approval of it says. Each is an object id, or `deleted`.
 */
export const stands = (now: string, was: string, approved?: string, onTrunk?: string): boolean => now === was || now === approved || now === onTrunk

/** The outcome of a check on the files `of` digests: its newest run on exactly those; `stale` when it only ran on others. */
export function outcomeOf(runs: readonly CheckRun[], check: string, of: string): "pass" | "fail" | "stale" | "never" {
  const mine = runs.filter((r) => r.check === check)
  const now = mine.filter((r) => r.of === of).sort((a, b) => a.at.localeCompare(b.at)).at(-1)
  return now ? now.outcome : mine.length ? "stale" : "never"
}

/**
 * What the judgements say of a gate on the files `of` digests. The owner's newest word settles it; after it, one refusal
 * stays until the files or the criterion change, whoever passes it next: no judge is asked again until one agrees.
 */
export function judged(all: readonly Judgement[], check: AgreedCheck, of: string): Judgement | "stale" | "never" {
  const mine = all.filter((j) => j.check === check.name && (j.as === "owner" || check.judge === "agent"))
  const now = mine.filter((j) => j.of === of).sort((a, b) => a.at.localeCompare(b.at))
  const since = now.slice(Math.max(0, now.findLastIndex((j) => j.as === "owner")))
  return since.find((j) => j.outcome === "fail") ?? since.at(-1) ?? (mine.length ? "stale" : "never")
}

/** The state of the whole: a changed contract comes before a failure, a failure before what is still to run. */
export function decide(changed: readonly string[], refuted: readonly string[], pending: readonly string[]): Verdict {
  if (changed.length) return { state: "changed", why: [...changed, ...refuted, ...pending] }
  if (refuted.length) return { state: "refuted", why: [...refuted, ...pending] }
  return pending.length ? { state: "pending", why: [...pending] } : { state: "accepted", why: [] }
}

/** What a result depends on: the command, the files it reads and the agreed files, so that a change to any makes it stale. */
export function fingerprint(check: AgreedCheck, agreement: Agreement, tree: Tree, trackerPrefix: string | null): string {
  const data = trackerPrefix ? `${trackerPrefix}/` : null
  const read = [...tree].filter(([path]) =>
    Object.hasOwn(agreement.fixed, path) ||
    (!(data && path.startsWith(data)) && (!check.reads || check.reads.some((p) => pathMatches(path, p))))
  )
  const asks = check.judge ? JSON.stringify([check.judge, check.result, check.criterion, check.evidence]) : check.run ?? ""
  return digest([asks, ...read.map(([path, id]) => `${path} ${id}`).sort()])
}

const prefixOf = (ctx: Context): string => (ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : "")

/** The contract in an item's fields; null when it has none that can be read. */
export function agreementIn(meta: Record<string, unknown> | null | undefined): Agreement | null {
  const v = meta?.[AGREED.name] as Partial<Agreement> | undefined
  if (!v || typeof v !== "object" || !Array.isArray(v.checks) || !v.fixed || typeof v.fixed !== "object") return null
  return v as Agreement
}

/** What was agreed as of one or more commits of the tracker's repository, the first one winning where two differ. */
export interface Agreed {
  rules: StandingRules
  /** Each item's contract by the item's id, with where the item was. */
  contracts: Map<string, { ref: string; open: boolean; agreement: Agreement }>
  /** The newest approval of each path. */
  approvals: Map<string, Approval>
  /** The judgements given of its gates, in no order. */
  judgements: Judgement[]
  /** The approval and judgement files, each by its folder and name. */
  files: Set<string>
}

const readJson = (text: string | null | undefined): unknown => {
  try {
    return JSON.parse(text ?? "null")
  } catch {
    return null
  }
}

const isJudgement = (j: Partial<Judgement>): j is Judgement =>
  [j.item, j.check, j.of, j.by, j.why, j.at].every((v) => typeof v === "string" && v !== "") && (j.outcome === "pass" || j.outcome === "fail") &&
  (j.as === "agent" || j.as === "owner")

/** What was agreed at `revs`, read from git alone. */
export function agreedAt(ctx: Context, revs: readonly string[]): Agreed {
  const git = ctx.trackerGit
  const data = prefixOf(ctx)
  const out: Agreed = { rules: { mode: "report", fixed: [], kept: [] }, contracts: new Map(), approvals: new Map(), judgements: [], files: new Set() }
  const types = new Map([...ctx.registry.types.values()].map((t) => [t.dir, t]))
  for (const rev of new Set(revs)) {
    const rules = standingRules(readJson(textsAt(git, [`${rev}:${data}${DATA_FILE}`])[0]))
    if (rules.mode === "enforce") out.rules.mode = "enforce"
    out.rules.fixed = [...new Set([...out.rules.fixed, ...rules.fixed])]
    out.rules.kept = [...new Set([...out.rules.kept, ...rules.kept])]
    for (const f of filesAt(git, rev, `${data}${JUDGEMENTS}`, ".json")) {
      const path = `${JUDGEMENTS}/${f.name}`
      const j = readJson(f.text) as Partial<Judgement> | null
      if (j && !out.files.has(path) && isJudgement(j)) out.judgements.push(j)
      out.files.add(path)
    }
    for (const f of filesAt(git, rev, `${data}${APPROVALS}`, ".json")) {
      out.files.add(`${APPROVALS}/${f.name}`)
      const a = readJson(f.text) as Partial<Approval> | null
      if (typeof a?.path !== "string" || typeof a.version !== "string" || typeof a.at !== "string") continue
      const before = out.approvals.get(a.path)
      if (!before || before.at < a.at) out.approvals.set(a.path, a as Approval)
    }
    // Only the items that carry the field are read: git grep finds them without reading every record of the tracker.
    const found = runGit(git, ["grep", "-l", "-z", "-F", `"${AGREED.name}": {`, rev, "--", `:(glob)${data}*/*/meta.json`])
    const names = found.ok ? found.out.split("\0").filter(Boolean) : []
    textsAt(git, names).forEach((text, i) => {
      const meta = readJson(text) as Item["meta"] | null
      const agreement = agreementIn(meta)
      const [dir = "", slug = ""] = names[i]!.slice(rev.length + 1 + data.length).split("/")
      const type = types.get(dir)
      if (!meta || !agreement || !type || out.contracts.has(meta.id)) return
      out.contracts.set(meta.id, { ref: `${type.id}/${slug}`, open: type.statuses?.[meta.status]?.category === "open", agreement })
    })
  }
  return out
}

/** One file, or one rule, a branch changed without the owner's yes. */
export interface Change {
  path: string
  /** Its version now, or `deleted`: what an approval of it names. */
  version: string
  says: string
  /** Whether `naima contract approve` can approve it: a contract of an item is agreed again instead. */
  approvable: boolean
}

/** The path an approval names for a change of the project's standing rules. */
export const RULES_PATH = `${DATA_FILE}#protected`

const rulesVersion = (r: StandingRules): string => digest([r.mode, ...[...r.fixed].sort(), "", ...[...r.kept].sort()])

/**
 * What `to` changes of what was agreed, against `from` and the trunk. `trackerTo` is the same commit in the tracker's
 * own repository, when it has one; null when the branch there is not known.
 */
export function changesOf(ctx: Context, from: string, to: string, trackerTo: string | null = to): Change[] {
  const main = trunk(ctx.root)
  const trunkTip = main ? gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `refs/heads/${main}^{commit}`) : null
  const trackerFrom = ctx.trackerGit === ctx.root ? [...(trunkTip ? [trunkTip] : []), from] : [trunk(ctx.trackerGit) ?? "HEAD"]
  const agreed = agreedAt(ctx, trackerFrom)
  const before = treeAt(ctx.root, from)
  const after = treeAt(ctx.root, to)
  const onTrunk = trunkTip && trunkTip !== from ? treeAt(ctx.root, trunkTip) : null
  // A file the trunk removed since the two parted is gone from a branch that brings the trunk in, with nothing to approve.
  const parted = onTrunk ? gitOrNull(ctx.root, "merge-base", from, trunkTip!) : null
  const partedTree = parted ? treeAt(ctx.root, parted) : null
  const out: Change[] = []
  const owners = new Map<string, string[]>()
  for (const c of agreed.contracts.values()) if (c.open) { for (const p of Object.keys(c.agreement.fixed)) owners.set(p, [...(owners.get(p) ?? []), c.ref]) }
  const appeared = new Set([...after].filter(([p]) => !before.has(p) && agreed.rules.kept.some((k) => pathMatches(p, k))).map(([, id]) => id))
  for (const [path, was] of before) {
    const now = after.get(path) ?? DELETED
    if (now === was) continue
    const items = owners.get(path) ?? []
    const fixed = items.length > 0 || agreed.rules.fixed.some((p) => pathMatches(path, p))
    const kept = now === DELETED && agreed.rules.kept.some((p) => pathMatches(path, p))
    if (!fixed && !kept) continue
    // Renamed with the same content, to a place that is kept too: nothing is lost.
    if (!fixed && appeared.has(was)) continue
    const trunkHas = onTrunk?.get(path) ?? (onTrunk && partedTree?.has(path) ? DELETED : undefined)
    if (stands(now, was, agreed.approvals.get(path)?.version, trunkHas)) continue
    out.push({
      path,
      version: now,
      approvable: true,
      says: `${path} is ${now === DELETED ? "deleted" : "changed"}, and the owner has not approved it${
        items.length ? ` (agreed for ${items.join(", ")})` : ""
      }`,
    })
  }
  if (trackerTo === null) return out
  const after2 = agreedAt(ctx, [trackerTo])
  for (const [id, c] of agreed.contracts) {
    const now = after2.contracts.get(id)
    if (now && digest([JSON.stringify(now.agreement)]) === digest([JSON.stringify(c.agreement)])) continue
    // The branch may simply not have the contract yet: agreed on the trunk after it parted, which its next sync brings.
    if (!now && !agreedAt(ctx, [from]).contracts.has(id)) continue
    out.push({ path: c.ref, version: "", approvable: false, says: `the contract of ${c.ref} is not the one agreed on the trunk` })
  }
  for (const [id, c] of after2.contracts) {
    if (!agreed.contracts.has(id)) {
      out.push({ path: c.ref, version: "", approvable: false, says: `the contract of ${c.ref} was written on the branch: only one agreed on the trunk counts` })
    }
  }
  for (const f of after2.files) {
    if (!agreed.files.has(f)) {
      const [dir, name] = f.split("/")
      out.push({
        path: f,
        version: "",
        approvable: false,
        says: `the ${dir === JUDGEMENTS ? "judgement" : "approval"} ${name} was written on the branch: only one on the trunk counts`,
      })
    }
  }
  // Measured from where the branch started: one that parted before a rule was made has not dropped it.
  const start = trackerFrom.length > 1 ? agreedAt(ctx, [from]).rules : agreed.rules
  const weaker = (start.mode === "enforce" && after2.rules.mode === "report") || start.fixed.some((p) => !after2.rules.fixed.includes(p)) ||
    start.kept.some((p) => !after2.rules.kept.includes(p))
  if (weaker && !stands(rulesVersion(after2.rules), "", agreed.approvals.get(RULES_PATH)?.version)) {
    out.push({
      path: RULES_PATH,
      version: rulesVersion(after2.rules),
      approvable: true,
      says: "the project's protected files, or how strictly they are held, are loosened in naima.json, and the owner has not approved it",
    })
  }
  return out
}

/** The runs recorded beside an item. */
export function runsOf(item: Item): CheckRun[] {
  const dir = join(item.dir, "attachments")
  if (!existsSync(dir)) return []
  return readdirSync(dir).filter((f) => f.startsWith(RUN_PREFIX) && f.endsWith(".json")).flatMap((f) => {
    const r = readJson(readFileSync(join(dir, f), "utf8")) as Partial<CheckRun> | null
    return r && typeof r.check === "string" && typeof r.of === "string" && typeof r.at === "string" && (r.outcome === "pass" || r.outcome === "fail")
      ? [r as CheckRun]
      : []
  })
}

/** Why a proof does not speak for the project as it is now, a line each; the verifier's staleness, handed in by the plugin. */
export type Stale = (ctx: Context, proof: Item) => string[]

let staleness: Stale = () => []

/** Tell the verdict how a property's result goes stale: the verifier plugin says it as it loads, since the core does not read runs. */
export function staleBy(stale: Stale): void {
  staleness = stale
}

/** What an item that proves something asks, as text: the plugin that agrees contracts says which parts of it count. */
export type Asks = (ctx: Context, proof: Item) => string

let asks: Asks = () => ""

export function askedBy(text: Asks): void {
  asks = text
}

/** The digest of what a proof asks now, kept in the contract when it is agreed. */
export const proofVersion = (ctx: Context, proof: Item): string => digest([asks(ctx, proof)])

/**
 * The verdict on `item`: `ctx` holds the files judged, committed as `tip` in the project's repository. `agreement` is the
 * contract as the trunk has it. The files it fixed must be as agreed, or as the owner approved since.
 */
export function verdictOf(
  ctx: Context,
  item: Item,
  agreement: Agreement,
  tip: string,
  agreed: Pick<Agreed, "approvals" | "judgements">,
  tree: Tree = treeAt(ctx.root, tip),
): Verdict {
  const changed: string[] = []
  const refuted: string[] = []
  const pending: string[] = []
  for (const [path, was] of Object.entries(agreement.fixed)) {
    const now = tree.get(path) ?? DELETED
    if (!stands(now, was, agreed.approvals.get(path)?.version)) {
      changed.push(`${path} is ${now === DELETED ? "deleted" : "not as agreed"}, and the owner has not approved it`)
    }
  }
  const runs = runsOf(item)
  const judgements = agreed.judgements.filter((j) => j.item === item.meta.id)
  const proven = (name: string, id: string, version: string | undefined): void => {
    const proof = ctx.repo.byId.get(id)
    if (!proof) return void pending.push(`${name}: its proof is no longer in the tracker`)
    const ref = `${proof.type}/${proof.slug}`
    if (version !== undefined && version !== proofVersion(ctx, proof)) changed.push(`${name}: what ${ref} asks is not what was agreed`)
    if (refutes(ctx, proof)) refuted.push(`${name} fails (${ref})`)
    else if (!proves(ctx, proof)) pending.push(`${name} has not passed (${ref})`)
    else for (const why of staleness(ctx, proof)) pending.push(`${name} ${why} (${ref})`)
  }
  for (const check of agreement.checks) {
    if (check.run !== undefined) {
      const o = outcomeOf(runs, check.name, fingerprint(check, agreement, tree, ctx.trackerPrefix))
      if (o === "fail") refuted.push(`${check.name} fails`)
      else if (o !== "pass") pending.push(o === "never" ? `${check.name} has not run` : `${check.name} last ran on older files`)
      continue
    }
    if (check.judge) {
      const j = judged(judgements, check, fingerprint(check, agreement, tree, ctx.trackerPrefix))
      const judge = check.judge === "owner" ? "the owner" : "an agent that did not do the work"
      if (j === "never") pending.push(`${check.name} waits for the judgement of ${judge}`)
      else if (j === "stale") pending.push(`${check.name} was judged on older files, or against another criterion: it waits for ${judge} again`)
      else if (j.outcome === "fail") refuted.push(`${check.name} is not met, says ${j.as === "owner" ? "the owner" : j.by}: ${j.why}`)
      continue
    }
    proven(check.name, check.proof ?? "", check.version)
    if (check.reaches && "proof" in check.reaches) proven(`${check.name} (that its case happens)`, check.reaches.proof, check.reaches.version)
  }
  return decide(changed, refuted, pending)
}

/** The contract the trunk holds for `item` and the approvals beside it; null when none was agreed. */
export function agreedFor(ctx: Context, item: Item): { agreement: Agreement; agreed: Agreed } | null {
  const main = trunk(ctx.trackerGit)
  if (!main) return null
  const agreed = agreedAt(ctx, [main])
  const agreement = agreed.contracts.get(item.meta.id)?.agreement
  return agreement ? { agreement, agreed } : null
}

/** The verdict on an item as the checkout's last commit has it; null when the owner agreed no contract for it. */
export function acceptance(ctx: Context, item: Item): { verdict: Verdict; mode: StandingRules["mode"] } | null {
  // Most items have none: git is asked nothing for them.
  if (!agreementIn(item.meta)) return null
  const found = agreedFor(ctx, item)
  if (!found) {
    return { mode: "report", verdict: { state: "changed", why: ["its contract is not on the trunk: only one agreed there counts"] } }
  }
  return { verdict: verdictOf(ctx, item, found.agreement, "HEAD", found.agreed), mode: found.agreed.rules.mode }
}

/** The open items of `items` whose contract is not kept yet, with their verdict. */
export function unaccepted(ctx: Context, items: readonly Item[]): { item: Item; verdict: Verdict; mode: StandingRules["mode"] }[] {
  return items.filter((i) => isOpen(ctx, i)).flatMap((item) => {
    const a = acceptance(ctx, item)
    return a && a.verdict.state !== "accepted" ? [{ item, ...a }] : []
  })
}

/** What a state is called when said to a person. */
export const STATE_SAYS: Record<State, string> = {
  accepted: "kept",
  pending: "not shown yet",
  refuted: "broken",
  changed: "changed without the owner's yes",
}
