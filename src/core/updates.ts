// What moving the lock changes, said before it moves: the commits, the change
// notes they add (core/changes.ts), the data formats, the rules page, the
// options the other commit no longer reads and how naima update rewrites them,
// and a rehearsal — the other commit's own naima check run on the project. And
// what a session starts with: the banner `naima hello` prints
// (docs/guide/update-naima.md).
//
// The other commit is read, not run in place of this one: its files are
// checked out from the program's own git into a folder inside the program's
// .git, its manifests imported from there under the same permissions — its
// check run from there, in this process, writing nothing — and the folder
// removed. Nothing in the project, nor the program's checkout, changes.

import { createHash } from "node:crypto"
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import process from "node:process"
import { changedRules, type ChangeNote, noteLines, notesBetween, type OptionMove, optionMoves, rewriteOptions } from "./changes.ts"
import { message } from "./errors.ts"
import { FORMAT } from "./format.ts"
import { importFile } from "./plugins.ts"
import { runGit } from "./git.ts"
import { NO_PROGRESS, type Progress } from "./progress.ts"
import { short } from "./program.ts"
import type { FirstParty, Plugin } from "./types.ts"

/** The trait of the type naima update files what it leaves in: a finding of the new Naima's check it could not fix by itself. */
export const FOLLOW_UP = "follow-up"

/** The options of naima.json an older Naima may not know: dropped, and said, when the lock moves back to one. */
export const OPTIONAL_KEYS = ["updates", "privateRemotes", "version", "sha256", "channel"] as const

/** A naima.json without the options of OPTIONAL_KEYS. */
export function withoutOptional<T extends Record<string, unknown>>(raw: T): Record<string, unknown> {
  return Object.fromEntries(Object.entries(raw).filter(([k]) => !(OPTIONAL_KEYS as readonly string[]).includes(k)))
}

/** `n` of `noun`, its plural made with an s. */
export const counted = (n: number, noun: string): string => `${n} ${noun}${n === 1 ? "" : "s"}`

/** The version `commit` is: the nearest tag v<x.y.z> at or before it, and how many commits past it. */
export function versionOf(repo: string, commit: string): string {
  const r = runGit(repo, ["describe", "--tags", "--long", "--match", "v[0-9]*", commit])
  const m = r.ok ? /^v(.+)-(\d+)-g[0-9a-f]+$/.exec(r.out) : null
  if (!m) return "an untagged version"
  const past = Number(m[2])
  return past === 0 ? `version ${m[1]}` : `version ${m[1]} and ${counted(past, "commit")} after it`
}

/** How Naima introduces itself: the name the acronym stands for. */
export const INTRODUCTION = "I'm Naima, the No-guesswork Artificial Intelligence Meta-Agent"

/** The introduction where bold renders, as an agent says it in its first reply: the name in bold, then what it stands for. */
export const INTRODUCTION_BOLD = "**I'm Naima**, the No-guesswork Artificial Intelligence Meta-Agent"

/** What `naima hello` says when nothing waits on the owner's decision. */
export const NOTHING_WAITS = "Nothing needs your decision."

/** The one line that tells a new user how to open the dashboard; said by naima init and naima hello. */
export const UI_LINE = "The dashboard: naima ui opens it, in a window or in the browser."

/** The greeting's last line: the offer to explain what Naima can do, from the basics. */
export const BASICS_OFFER =
  "If you like, I can explain what Naima can do, starting from the basics: set a goal, reach it in steps, publish (the basics page, listed by naima guide)."

/** What an agent does when the owner takes up that offer: the basics, in order, and nothing more unless asked. */
export const BASICS_INSTRUCTION =
  "If the owner asks what Naima can do, start from the basics, in this order, in plain words: set a goal (a gate); reach it in steps (milestones, smaller gates with dates, each showing what is still missing: naima gates); publish (a release, a gate with a version; when it holds, the artifact follows: the tag, the release notes made from naima announce --gate <gate> and, where the project keeps them, the change notes by naima changes, and the published site where the project has one). Point to the basics page (naima guide lists it). Everything else, such as tests, proofs, workers and models, only when the owner asks further, or one at a time along the way, when one plainly helps at a turning point of the work: use it and say so in one line, naming it and what it is for."

/** The line every session starts with. */
export const banner = (version: string, commit: string): string => `${INTRODUCTION}, active in this repository: ${version}, commit ${short(commit)}.`

/** What an agent offers after the banner. */
export const OFFERS =
  "On request: what Naima is and its documentation (naima guide); whether a newer Naima exists (naima update --check); an update (naima update), only after the owner's yes."

/** What an agent does before any work, told at every session start. */
export const RULES_FIRST = "Before any work, read this project's rules with naima rules --audience agents and give back their acknowledgements."

/** The plugins table, as naima.json holds it. */
type Table = Record<string, { options?: unknown; source?: unknown; replacedBy?: unknown } | undefined>

/** What is known of a plugin's options: its name, and the options it declares (undefined: it does not say). */
export interface Declares {
  name: string
  options?: readonly { name: string }[] | undefined
}

/**
 * The options `table` sets that no plugin of `plugins` reads, as `plugins.<name>.options.<key>`: a key its
 * plugin does not declare, or every key of a first-party name no plugin has. A plugin that declares no
 * options list, and a third-party one not in `plugins`, are not judged.
 */
export function unreadOptions(table: Table, plugins: readonly Declares[], judgeMissing = false): { plugin: string; key: string; path: string }[] {
  const out: { plugin: string; key: string; path: string }[] = []
  const at = (plugin: string, key: string) => ({ plugin, key, path: `plugins.${plugin}.options.${key}` })
  for (const [name, entry] of Object.entries(table)) {
    if (name === "core" || !entry || typeof entry.options !== "object" || entry.options === null) continue
    const keys = Object.keys(entry.options)
    const p = plugins.find((x) => x.name === name)
    if (!p) {
      if (judgeMissing && entry.source === undefined) out.push(...keys.map((k) => at(name, k)))
      continue
    }
    if (!p.options) continue
    const declared = new Set(p.options.map((o) => o.name))
    out.push(...keys.filter((k) => !declared.has(k)).map((k) => at(name, k)))
  }
  return out
}

/** One format that changes: the core's (`plugin` null) or a plugin's. */
export interface FormatChange {
  plugin: string | null
  from: number
  to: number
}

/** What moving the lock from `from` to `to` changes. */
export interface Change {
  from: string
  to: string
  /** `to` is `from`: no commit moves, only the lock's form may (a release named, or a commit of main). */
  same: boolean
  /** `to` is behind `from`: the commits listed are undone. Never true when `same`. */
  back: boolean
  /** Their subjects, newest first. */
  commits: string[]
  /** The change notes the commits add (forward) or take away (back), oldest first. */
  notes: ChangeNote[]
  /** Each file of changes/ among them that is not a change note, with why. */
  unreadableNotes: string[]
  /** naima.json as naima update writes it, forward: the notes' renames and removals made, the options `to` reads nowhere removed. */
  rewritten: Record<string, unknown>
  /** Each rewrite, said with the value it moved or removed. */
  rewrites: string[]
  /** The formats `to` reads that differ from the data's. */
  formats: FormatChange[]
  /** One line per rule added to or removed from the rules page. */
  rules: string[]
  /** The options naima.json sets that `to` reads nowhere. */
  unread: string[]
  /** `to`'s refusal of naima.json as it is, lock aside; null when it reads it, or when the formats differ and a migration will rewrite it. */
  config: string | null
  /** `to`'s refusal of naima.json without the options older Naimas may not know (OPTIONAL_KEYS); null when it reads it. */
  configWithoutUpdates: string | null
  /** Why `to`'s own code could not be read: then formats, unread options and config are unknown. */
  unknown: string | null
}

/** The data's formats: the core's, and each plugin's that has one. */
function formatsOf(raw: Record<string, unknown>): { core: number; plugins: Record<string, number> } {
  const f = raw["formats"]
  const plugins = f && typeof f === "object" && !Array.isArray(f) ? (f as Record<string, number>) : {}
  return { core: typeof raw["format"] === "number" ? raw["format"] : FORMAT, plugins }
}

/** The `### ` headings of a markdown page, outside fenced code: the rules page names one rule per heading. */
function headings(text: string | null): string[] {
  if (text === null) return []
  const out: string[] = []
  let fenced = false
  for (const line of text.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced
    else if (!fenced && line.startsWith("### ")) out.push(line.slice(4).trim())
  }
  return out
}

/** The rules that differ between two versions of the rules page, which names every rule, a plugin's too: added, removed, a line each. */
function ruleLines(before: string[], after: string[]): string[] {
  return [
    ...after.filter((h) => !before.includes(h)).map((h) => `rule added: ${h}`),
    ...before.filter((h) => !after.includes(h)).map((h) => `rule removed: ${h}`),
  ]
}

/** What another commit's own code says: its format, its first-party manifests, and whether it reads a naima.json. */
interface Read {
  format: number
  plugins: Plugin[]
  /** The format each of its plugins reads, by name: 1 + its migrations, counted by its own code. */
  reads: Map<string, number>
  parse: (raw: unknown) => unknown
}

/** The program's git folder: its .git, or where a .git file (a worktree, a submodule) points. */
const gitDirOf = (program: string): string => {
  const r = runGit(program, ["rev-parse", "--absolute-git-dir"])
  return r.ok && r.out.trim() ? r.out.trim() : join(program, ".git")
}

/** Check `commit` out of `program`'s git into a folder of its .git, and run `use` on that folder; the folder is removed after. */
export async function withCommit<T>(program: string, commit: string, use: (dir: string) => Promise<T>): Promise<T> {
  const base = join(gitDirOf(program), "naima-preview")
  const dir = join(base, commit)
  const env = { GIT_INDEX_FILE: join(base, `${commit}.index`) }
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
  try {
    for (const args of [["read-tree", commit], ["checkout-index", "--all", "--force", `--prefix=${dir}/`]]) {
      const r = runGit(program, args, { env })
      if (!r.ok) throw new Error(`git ${args[0]}: ${r.err.split("\n")[0]}`)
    }
    return await use(dir)
  } finally {
    rmSync(dir, { recursive: true, force: true })
    rmSync(env.GIT_INDEX_FILE, { force: true })
  }
}

/** Import what the Naima checked out in `dir` says of itself. */
async function readCommit(dir: string): Promise<Read> {
  // deno-lint-ignore no-explicit-any
  const load = (f: string) => importFile(join(dir, f)) as Promise<any>
  const [format, builtins, plugins, manifest, config] = await Promise.all([
    load("src/core/format.ts"),
    load("src/builtins.ts"),
    load("src/core/plugins.ts"),
    load("src/core/manifest.ts"),
    load("src/core/config.ts"),
  ])
  const firstParty = builtins.firstParty as FirstParty[]
  const made = firstParty.map((p) => p.factory({}, plugins.apiFor(p.name, { rename: {} })) as Plugin)
  const reads = new Map(made.map((p) => [p.name, 1 + (manifest.migrationsOf(p) as unknown[]).length]))
  return { format: format.FORMAT as number, plugins: made, reads, parse: config.parseConfig as (raw: unknown) => unknown }
}

const refusalOf = (parse: (raw: unknown) => unknown, raw: unknown): string | null => {
  try {
    parse(raw)
    return null
  } catch (e) {
    return message(e)
  }
}

/**
 * What moving the lock from `from` to `to` changes for a project whose naima.json is `raw`, both commits in
 * `program`'s git.
 */
export async function changeOf(program: string, raw: Record<string, unknown>, from: string, to: string): Promise<Change> {
  // The direction is the commits' own: the same commit is neither forward nor back, though it is its own ancestor.
  const head = (c: string) => runGit(program, ["rev-parse", "--verify", "--quiet", `${c}^{commit}`])
  const resolved = [head(from), head(to)]
  const same = from === to || resolved.every((r) => r.ok) && resolved[0]?.out === resolved[1]?.out
  const back = !same && runGit(program, ["merge-base", "--is-ancestor", to, from]).ok
  const log = runGit(program, ["log", "--format=%s", back ? `${to}..${from}` : `${from}..${to}`])
  const commits = log.ok ? log.out.split("\n").filter((l) => l) : []
  const page = (c: string) => {
    const r = runGit(program, ["show", `${c}:docs/guide/rules.md`])
    return r.ok ? r.out : null
  }
  const between = back ? notesBetween(program, to, from) : notesBetween(program, from, to)
  const change: Change = {
    from,
    to,
    same,
    back,
    commits: same ? [] : commits,
    notes: between.notes,
    unreadableNotes: between.unreadable,
    rewritten: raw,
    rewrites: [],
    formats: [],
    rules: [],
    unread: [],
    config: null,
    configWithoutUpdates: null,
    unknown: null,
  }
  let theirs: Read
  try {
    theirs = await withCommit(program, to, readCommit)
  } catch (e) {
    change.unknown = message(e)
    change.rules = ruleLines(headings(page(from)), headings(page(to)))
    return change
  }
  const data = formatsOf(raw)
  if (theirs.format !== data.core) change.formats.push({ plugin: null, from: data.core, to: theirs.format })
  const reads = theirs.reads
  for (const name of new Set([...Object.keys(data.plugins), ...reads.keys()])) {
    const was = data.plugins[name] ?? 1
    const will = reads.get(name) ?? was
    if (was !== will) change.formats.push({ plugin: name, from: was, to: will })
  }
  change.rules = ruleLines(headings(page(from)), headings(page(to)))
  change.unread = unreadOptions((raw["plugins"] ?? {}) as Table, theirs.plugins, true).map((u) => u.path)
  if (!back) {
    const r = rewriteOptions(raw, optionMoves(change.notes) as OptionMove[], change.unread)
    change.rewritten = r.raw
    change.rewrites = r.said
  }
  if (!change.formats.length) {
    const lock = { ...change.rewritten, commit: to }
    change.config = refusalOf(theirs.parse, lock)
    if (change.config && OPTIONAL_KEYS.some((k) => k in lock)) {
      change.configWithoutUpdates = refusalOf(theirs.parse, withoutOptional(lock))
    }
  }
  return change
}

/** A format change, said. */
const formatSaid = (f: FormatChange): string => `${f.plugin === null ? "data format" : `${f.plugin} format`} ${f.from} → ${f.to}`

/** Whether moving the lock would leave data newer than the commit reads: migrations run forward only. */
export const backwardFormats = (c: Change): FormatChange[] => c.formats.filter((f) => f.to < f.from)

/** What `c` changes, as lines: a heading, then each change indented. */
export function describe(c: Change, limit = 10): string[] {
  const n = c.commits.length
  const commits = `${counted(n, "commit")}${c.back ? " undone" : ""}`
  const out = c.same
    ? [`What changes: nothing of the program, ${short(c.to)} is the commit already locked; only the lock's form changes:`]
    : [`What changes: ${short(c.from)} → ${short(c.to)}, ${commits}:`]
  for (const s of c.commits.slice(0, limit)) out.push(`  - ${s}`)
  if (n > limit) out.push(`  - and ${n - limit} more`)
  if (c.back && c.notes.length) out.push(`  change notes undone: ${c.notes.map((x) => x.title).join("; ")}`)
  else out.push(...noteLines(c.notes))
  for (const u of c.unreadableNotes) out.push(`  not a change note: ${u}`)
  if (c.unknown) {
    out.push(`  formats, options: unknown — ${short(c.to)}'s own code could not be read (${c.unknown})`)
  } else if (!c.formats.length) out.push("  data format: unchanged")
  else {
    for (const f of c.formats) {
      out.push(
        `  ${formatSaid(f)}: ${
          f.to > f.from ? "a migration, which naima update runs in the same change" : "older than the data, which cannot be migrated back"
        }`,
      )
    }
  }
  out.push(...(c.rules.length ? c.rules.map((r) => `  ${r}`) : ["  rules: unchanged"]))
  const acks = c.back ? [] : changedRules(c.notes)
  if (acks.length) out.push(`  rules to acknowledge again: ${acks.join("; ")}`)
  if (c.unread.length) out.push(`  options no longer read: ${c.unread.join(", ")}`)
  if (c.rewrites.length) out.push("  naima update rewrites naima.json:", ...c.rewrites.map((r) => `    ${r}`))
  return out
}

/** The rules the rules page adds or removes from `a` to `b`, as change notes say them: "added <heading>", "removed <heading>". */
export function pageRules(program: string, a: string, b: string): string[] {
  const page = (c: string) => {
    const r = runGit(program, ["show", `${c}:docs/guide/rules.md`])
    return r.ok ? r.out : null
  }
  const before = headings(page(a))
  const after = headings(page(b))
  return [...after.filter((h) => !before.includes(h)).map((h) => `added ${h}`), ...before.filter((h) => !after.includes(h)).map((h) => `removed ${h}`)]
}

/** What a naima check finds, as it prints it: its problems and its notes, a message each. */
export interface Findings {
  problems: string[]
  notes: string[]
}

/** Where a check runs: the project's root and its data. */
interface Where {
  root: string
  data: string
}

/**
 * What the Naima whose program is `programRoot` finds when it runs naima check on the project, in this
 * process, as its development build does: it aligns nothing and writes nothing. Read from what the command
 * prints, the one interface every version shares; an error when it refuses to run.
 */
export async function checkFrom(programRoot: string, where: Where, opts: { skipPinned?: boolean } = {}): Promise<Findings> {
  // deno-lint-ignore no-explicit-any
  const [internal, builtins] = (await Promise.all(["src/core/internal.ts", "src/builtins.ts"].map((f) => importFile(join(programRoot, f))))) as any[]
  const lines: string[] = []
  const errors: string[] = []
  const io = { out: (l = "") => lines.push(l), err: (l: string) => errors.push(l), now: () => new Date() }
  // The checks of plugins pinned to a source of their own are left out when asked (core/check.ts's REHEARSAL_SKIPS_PINNED).
  const was = process.env["NAIMA_REHEARSAL_SKIPS_PINNED"]
  if (opts.skipPinned) process.env["NAIMA_REHEARSAL_SKIPS_PINNED"] = "1"
  let code: number
  try {
    code = await internal.runCli(["check"], { cwd: where.root, programRoot, data: where.data, launched: false, io, firstParty: builtins.firstParty })
  } finally {
    if (was === undefined) delete process.env["NAIMA_REHEARSAL_SKIPS_PINNED"]
    else process.env["NAIMA_REHEARSAL_SKIPS_PINNED"] = was
  }
  if (code !== 0 && code !== 1) throw new Error(errors.map((e) => e.replace(/^naima: /, "")).join("; ") || `naima check exited ${code}`)
  return {
    problems: lines.filter((l) => l.startsWith("  ✗ ")).map((l) => l.slice(4)),
    notes: lines.filter((l) => l.startsWith("  · ")).map((l) => l.slice(4)),
  }
}

/**
 * A finding without the advice that follows what it found: the text before its first " — ", and before a
 * trailing ", or accept it once:". Two versions may word the advice differently for the same finding.
 */
export const findingKey = (finding: string): string => finding.split(" — ")[0]!.split(", or accept it once:")[0]!.trim()

/** What `after` finds that `before` did not, compared by what was found, not by how the advice is worded. */
export const newly = (before: Findings, after: Findings): Findings => {
  const had = (list: string[]) => new Set(list.map(findingKey))
  const problems = had(before.problems), notes = had(before.notes)
  return {
    problems: after.problems.filter((p) => !problems.has(findingKey(p))),
    notes: after.notes.filter((n) => !notes.has(findingKey(n))),
  }
}

/** What the rehearsal reports through, and where it remembers what it found. */
export interface RehearseOptions {
  progress?: Progress
  /** Say, instead of running, what the last rehearsal of this pair found; false: always run. */
  reuse?: boolean
}

/** Where the findings of earlier rehearsals are kept: in the program's own git folder, which no checkout reads. */
const rehearsalFile = (program: string): string => join(gitDirOf(program), "naima-rehearsals.json")

/** A rehearsal's record: when it ended, for which pair of commits, and what it said. */
export interface RehearsalRecord {
  at: string
  from: string
  to: string
  lines: string[]
}

/** The project's state as git knows it, as a key: its head and what is changed in its working tree. Null when it is not a git repository. */
function projectKey(root: string): string | null {
  const head = runGit(root, ["rev-parse", "HEAD"])
  if (!head.ok) return null
  const status = runGit(root, ["status", "--porcelain", "--untracked-files=normal"])
  return `${head.out.trim()}:${createHash("sha256").update(status.ok ? status.out : "?").digest("hex").slice(0, 16)}`
}

type Memory = { findings?: Record<string, Findings>; last?: RehearsalRecord }

function memoryOf(program: string): Memory {
  try {
    return JSON.parse(readFileSync(rehearsalFile(program), "utf8")) as Memory
  } catch {
    return {}
  }
}

function remember(program: string, change: (m: Memory) => void): void {
  try {
    const m = memoryOf(program)
    change(m)
    writeFileSync(rehearsalFile(program), JSON.stringify(m))
  } catch { /* a memory that cannot be written only costs the next run its speed */ }
}

/** The last rehearsal recorded in `program`'s git folder, for any pair of commits; null when none. */
export const lastRehearsal = (program: string): RehearsalRecord | null => memoryOf(program).last ?? null

/**
 * The rehearsal: `to`'s own naima check, run on the project from a temporary copy of `to`, against the one the
 * running Naima (`running`) makes now; said as what would newly fail or be noted. Nothing is written in the project.
 * The new Naima's check leaves out the checks of plugins pinned to a source of their own (the running Naima's holds what they find). The two checks run one after the other, and what a check found on a commit and a project state that have not changed
 * since an earlier rehearsal is read from it instead of computed again.
 */
export async function rehearse(program: string, to: string, running: string, where: Where, opts: RehearseOptions = {}): Promise<string[]> {
  const progress = opts.progress ?? NO_PROGRESS
  try {
    const state = opts.reuse === false ? null : projectKey(where.root)
    const keyOf = (commit: string) => `${commit}:${state}`
    const kept = state ? memoryOf(program).findings ?? {} : {}
    const mine = runGit(running, ["rev-parse", "HEAD"])
    const runningKey = mine.ok ? keyOf(mine.out.trim()) : null
    let done = 0
    progress.stage("rehearsal", 2, "checks")
    const step = (what: string, found: Findings, cached: boolean) => {
      progress.at(++done)
      progress.note(`${what} ${cached ? "taken from the last rehearsal" : "done"}`)
      return found
    }
    const cachedBefore = runningKey ? kept[runningKey] : undefined
    const cachedAfter = kept[keyOf(to)]
    // One after the other: side by side they contend for the same disk and processor, and took longer on a large project.
    progress.note(`the check of the running Naima, then of ${short(to)} in a temporary copy`)
    const before = cachedBefore
      ? step("the running Naima's check", cachedBefore, true)
      : step("the running Naima's check", await checkFrom(running, where), false)
    const after = cachedAfter
      ? step(`${short(to)}'s check`, cachedAfter, true)
      : step(`${short(to)}'s check`, await withCommit(program, to, (dir) => checkFrom(dir, where, { skipPinned: true })), false)
    if (state) {
      remember(program, (m) => {
        m.findings = { ...(m.findings ?? {}) }
        if (runningKey) m.findings[runningKey] = before
        m.findings[keyOf(to)] = after
        // A memory of findings is not kept for ever: the newest few.
        for (const k of Object.keys(m.findings).slice(0, -8)) delete m.findings[k]
      })
    }
    const fresh = newly(before, after)
    const out = [`Rehearsal: ${short(to)}'s naima check on this repository, from a temporary copy, nothing written:`]
    for (const p of fresh.problems) out.push(`  newly failing: ${p}`)
    for (const n of fresh.notes) out.push(`  newly noted: ${n}`)
    if (!fresh.problems.length && !fresh.notes.length) out.push("  nothing newly fails or is noted")
    remember(program, (m) => {
      m.last = { at: new Date().toISOString(), from: runningKey ? runningKey.split(":")[0]! : running, to, lines: out }
    })
    return out
  } catch (e) {
    return [`Rehearsal not run: ${message(e)} — naima update ends with the new Naima's own naima check`]
  }
}
