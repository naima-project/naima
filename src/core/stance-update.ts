// Updating a stance or a plugin pinned by commit in a tracker that is in use: what changes is shown first, the plugin's
// compatibility field is checked, the pin and the data migrations are rehearsed on a copy of the tracker, the update is
// taken on a branch (a landing moves the pin, never an edit on the trunk), and the previous pin is recorded so that
// one command goes back. Where the update stands is the machine naima-codegen generates from the model
// develop/models/plugin-update (generated/plugin_update.ts): the steps below only do what it asks and tell it what they found.

import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs"
import { basename, join, relative, sep } from "node:path"
import type { Place } from "./context.ts"
import { readRaw, writeRaw, writeValidatedRaw } from "./config.ts"
import { compatRefusal, PLUGIN_DESCRIPTOR, type PluginDescriptor } from "./descriptor.ts"
import { writeFileAtomic } from "./files.ts"
import { FORMAT, formatsOf, metaFiles, migrate, MIGRATIONS } from "./format.ts"
import { runGit } from "./git.ts"
import { TRACKER_DIR, trackerOf } from "./layout.ts"
import { FETCHED } from "./plugins.ts"
import { type OpenOptions, openProject, owed } from "./project.ts"
import { short } from "./program.ts"
import { hasCommit, withClone } from "./stances.ts"
import { checkFrom, type Findings, newly } from "./updates.ts"
import type { Compat, Range } from "./types.ts"
import * as machine from "./generated/plugin_update.ts"

export type Json = Record<string, unknown>

/** Where a taken update is recorded, in the data folder: a dot folder, which no item collection reads. */
export const RECORDS = ".stance-updates"

const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b)

// ---- the machine

/** The generated machine, driven: events in, what it asks of the program out. */
export class UpdateRun {
  #state: machine.State = machine.initial({}).state
  get phase(): machine.Phase {
    return this.#state.phase
  }
  get why(): machine.Why {
    return this.#state.why
  }
  /** Tell the machine what was found; the actions it asks for in return. A refused event is a fault of this program. */
  send(event: machine.Event): readonly machine.Action["type"][] {
    const r = machine.step(this.#state, event)
    if (!r) throw new Error(`internal: the update machine refuses ${event.type} while ${this.#state.phase}`)
    this.#state = r.state
    return r.actions.map((a) => a.type)
  }
}

/** What the program does when the machine asks, each answering what it found. */
export interface Steps {
  /** The diff between the pin and the newer commit, shown. */
  showDiff(): void | Promise<void>
  /** Whether the compatibility field is met; says why when it is not. */
  compatible(): boolean | Promise<boolean>
  /** Whether the update passes on a copy of the tracker; says what it found. */
  rehearse(): boolean | Promise<boolean>
  /** Whether the pin was moved and the data migrated, on this branch. */
  move(): boolean | Promise<boolean>
  /** The pin and the data as they were, after a move that failed. */
  putBack(): void | Promise<void>
  /** Whether the recorded pin and files were restored. */
  restore(): boolean | Promise<boolean>
}

const verdict = (ok: boolean): machine.Verdict => (ok ? "YES" : "NO")

async function perform(run: UpdateRun, actions: readonly machine.Action["type"][], steps: Steps, stopAfterDiff: boolean): Promise<void> {
  for (const a of actions) {
    if (a === "showDiff") {
      await steps.showDiff()
      if (!stopAfterDiff) await perform(run, run.send({ type: "declared", v: verdict(await steps.compatible()) }), steps, stopAfterDiff)
    } else if (a === "askRehearse") await perform(run, run.send({ type: "rehearsed", v: verdict(await steps.rehearse()) }), steps, stopAfterDiff)
    else if (a === "askMove") await perform(run, run.send({ type: "moved", v: verdict(await steps.move()) }), steps, stopAfterDiff)
    else if (a === "askPutBack") await steps.putBack()
    else if (a === "askRestore") await perform(run, run.send({ type: "restored", v: verdict(await steps.restore()) }), steps, stopAfterDiff)
  }
}

/**
 * An update of a pin that is `direction` of the newest commit, from the proposal to its end: the diff shown, the
 * compatibility judged, the rehearsal, and, from `place`, the move. With `stopAfterDiff` it ends once the diff is shown.
 */
export async function runUpdate(
  direction: machine.Direction,
  place: machine.Place,
  steps: Steps,
  recorded: boolean,
  stopAfterDiff = false,
): Promise<UpdateRun> {
  const run = new UpdateRun()
  if (recorded) run.send({ type: "recorded" })
  await perform(run, run.send({ type: "propose", d: direction }), steps, stopAfterDiff)
  if (!stopAfterDiff && run.phase === "REHEARSED") await perform(run, run.send({ type: "take", p: place }), steps, stopAfterDiff)
  return run
}

/** The way back, from `place`: the recorded pin restored. */
export async function runRollback(place: machine.Place, steps: Steps, recorded: boolean): Promise<UpdateRun> {
  const run = new UpdateRun()
  if (recorded) run.send({ type: "recorded" })
  await perform(run, run.send({ type: "rollback", p: place }), steps, false)
  return run
}

/** Why an update ended refused, in words. */
export const refusalSaid: Record<machine.Why, string> = {
  NONE: "",
  SAME_PIN: "the pin is already at the newest commit: nothing to update",
  BACKWARDS:
    "the newest commit is older than the pin, or not its descendant: an update never moves the pin backwards (naima stance rollback goes back to the recorded pin)",
  INCOMPATIBLE: "the plugin's compatibility field is not met",
  REHEARSAL_FAILED: "the rehearsal on a copy of the tracker failed",
  ON_TRUNK: "the pin is moved by a landing, never by an edit on the trunk: run it on a branch, then land the branch",
  MOVE_FAILED: "the move failed and the pin and data are put back as they were",
  NO_RECORD: "no update is recorded here: there is nothing to go back to",
  RESTORE_CONFLICT: "the files changed since the update was taken, so nothing was restored",
}

// ---- compatibility

/** What the project says to a plugin's compatibility field. */
export interface Facts {
  /** The data format of the core this Naima reads. */
  coreFormat: number
  /** The format of the plugin's own data recorded in the project (1 when none). */
  pluginFormat: number
  /** The options set in the plugin's entry. */
  options: Json
}

const outside = (r: Range | undefined, n: number): boolean => !!r && ((r.min !== undefined && n < r.min) || (r.max !== undefined && n > r.max))
const said = (
  r: Range,
): string => (r.min !== undefined && r.max !== undefined ? `${r.min} to ${r.max}` : r.min !== undefined ? `${r.min} or newer` : `${r.max} or older`)

/** Why this version cannot be taken in this project, by what it declares; empty when it can. */
export function compatRefusals(compat: Compat | undefined, f: Facts): string[] {
  if (!compat) return []
  const out: string[] = []
  const core = compat.core?.format
  if (outside(core, f.coreFormat)) out.push(`it reads the core's data format ${said(core!)}, and this Naima reads ${f.coreFormat}`)
  const from = compat.data?.from
  if (from !== undefined && f.pluginFormat < from) {
    out.push(`its migrations take its data from format ${from}, and this project's is at format ${f.pluginFormat}: update through an older version of it first`)
  }
  for (const o of compat.options ?? []) if (f.options[o] === undefined) out.push(`it needs the option ${o} set: naima plugin set <plugin> ${o} <value>`)
  return out
}

/** The facts of a project for the plugin `plugin`, from its naima.json. */
export function factsOf(raw: Json, plugin: string): Facts {
  const entry = ((raw["plugins"] as Record<string, Json> | undefined) ?? {})[plugin] ?? {}
  return { coreFormat: FORMAT, pluginFormat: formatsOf(raw)[plugin] ?? 1, options: (entry["options"] as Json | undefined) ?? {} }
}

// ---- the pin

/** What an entry of naima.json's plugins table pins by git. */
export interface Pin {
  git: string
  commit: string
  path?: string
  branch?: string
}

/** The git pin of the plugin entry `plugin`, or null when it is not pinned to a commit of a repository. */
export function pinOf(raw: Json, plugin: string): Pin | null {
  const entry = ((raw["plugins"] as Record<string, Json> | undefined) ?? {})[plugin]
  const s = entry?.["source"] as Json | undefined
  if (!s || typeof s["git"] !== "string" || typeof s["commit"] !== "string") return null
  return {
    git: s["git"],
    commit: s["commit"],
    ...(typeof s["path"] === "string" ? { path: s["path"] } : {}),
    ...(typeof s["branch"] === "string" ? { branch: s["branch"] } : {}),
  }
}

/** `raw` with the plugin entry's source moved to `commit` (and `branch` when given), everything else as it was. */
export function withPin(raw: Json, plugin: string, commit: string, branch?: string): Json {
  const table = { ...((raw["plugins"] as Record<string, Json> | undefined) ?? {}) }
  const entry = { ...(table[plugin] ?? {}) }
  const { branch: _was, ...source } = (entry["source"] as Json | undefined) ?? {}
  entry["source"] = { ...source, commit, ...(branch ? { branch } : {}) }
  table[plugin] = entry
  return { ...raw, plugins: table }
}

// ---- the diff

/** What `diffOf` found, shown as lines, and the descriptor of the newer commit. */
export interface Diff {
  lines: string[]
  /** naima-plugin.json at the newer commit: the descriptor, null when it has none, or why it cannot be read. */
  descriptor: PluginDescriptor | null | { refusal: string }
}

const MAX_COMMITS = 12
const MAX_FILES = 40

function descriptorAt(dir: string, commit: string): PluginDescriptor | null | { refusal: string } {
  const r = runGit(dir, ["show", `${commit}:${PLUGIN_DESCRIPTOR}`])
  if (!r.ok) return null
  let o: unknown
  try {
    o = JSON.parse(r.out)
  } catch {
    return { refusal: `its ${PLUGIN_DESCRIPTOR} at ${short(commit)} is not valid JSON` }
  }
  if (!o || typeof o !== "object" || Array.isArray(o)) return { refusal: `its ${PLUGIN_DESCRIPTOR} at ${short(commit)} is not an object` }
  const refusal = (o as Json)["compat"] === undefined ? undefined : compatRefusal((o as Json)["compat"])
  return refusal ? { refusal: `its ${PLUGIN_DESCRIPTOR} at ${short(commit)} ${refusal}` } : (o as unknown as PluginDescriptor)
}

/**
 * What changes between the pin `from` and the commit `to` of the repository `git`, read by git alone: the commits, the
 * files, and what the two descriptors say differently. Nothing of the new version is run. Null when the repository
 * cannot be cloned or does not hold both commits. `work` is a folder Naima may write.
 */
export function diffOf(cwd: string, git: string, from: string, to: string, work: string): Diff | null {
  void cwd
  return withClone(work, git, (dir): Diff | null => {
    if (!hasCommit(dir, from) || !hasCommit(dir, to)) return null
    const lines: string[] = []
    const log = runGit(dir, ["log", "--format=%h %s", `${from}..${to}`]).out.split("\n").filter(Boolean)
    lines.push(`${log.length} commit${log.length === 1 ? "" : "s"} from ${short(from)} to ${short(to)}:`)
    for (const l of log.slice(0, MAX_COMMITS)) lines.push(`  ${l}`)
    if (log.length > MAX_COMMITS) lines.push(`  … and ${log.length - MAX_COMMITS} more`)
    const files = runGit(dir, ["diff", "--name-status", from, to]).out.split("\n").filter(Boolean)
    lines.push(`${files.length} file${files.length === 1 ? "" : "s"} changed:`)
    for (const f of files.slice(0, MAX_FILES)) lines.push(`  ${f.replace("\t", " ")}`)
    if (files.length > MAX_FILES) lines.push(`  … and ${files.length - MAX_FILES} more`)
    const was = descriptorAt(dir, from)
    const now = descriptorAt(dir, to)
    if (now && "refusal" in now) lines.push(now.refusal)
    else if (!now) lines.push(`${PLUGIN_DESCRIPTOR}: none at ${short(to)}`)
    else {
      const before = (was && !("refusal" in was) ? was : {}) as unknown as Json
      const after = now as unknown as Json
      const changes: string[] = []
      for (const k of [...new Set([...Object.keys(before), ...Object.keys(after)])].sort()) {
        if (!same(before[k], after[k])) {
          changes.push(
            `  ${k}: ${before[k] === undefined ? "none" : JSON.stringify(before[k])} -> ${after[k] === undefined ? "none" : JSON.stringify(after[k])}`,
          )
        }
      }
      lines.push(changes.length ? `${PLUGIN_DESCRIPTOR} changes:` : `${PLUGIN_DESCRIPTOR}: unchanged`, ...changes)
    }
    lines.push("its code is not run before the update is taken; its own data migrations are run by the rehearsal, on a copy")
    return { lines, descriptor: now }
  })
}

// ---- the copy and its rehearsal

/** Every file the update can change in the data folder, by its path from there: naima.json and each item's meta.json. */
export function snapshot(data: string): Map<string, string> {
  const out = new Map<string, string>()
  const files = [join(data, "naima.json"), ...metaFiles(data)]
  for (const f of files) if (existsSync(f)) out.set(relative(data, f).split(sep).join("/"), readFileSync(f, "utf8"))
  return out
}

const put = (data: string, path: string, text: string): void => writeFileAtomic(join(data, ...path.split("/")), text)

/**
 * The data folder `data` copied into a scratch folder of the tracker folder, in the layout it has (the tracker folder around
 * the data folder, when it has one), without its git folder and the fetched plugins; the copy, and what removes it.
 */
function copyOf(data: string, plugin: string): { data: string; remove: () => void } {
  const tracker = trackerOf(data)
  const scratch = mkdtempSync(join(tracker, ".rehearse-"))
  const copy = tracker === data ? join(scratch, "data") : join(scratch, TRACKER_DIR, basename(data))
  cpSync(data, copy, { recursive: true, filter: (src) => !/(^|[\\/])\.(git|rehearse-[^\\/]*)$/.test(src) && !src.startsWith(join(data, FETCHED)) })
  // The tracker folder's own files (its launchers, its .gitignore) come along, so that the copy is judged as the tracker is.
  if (tracker !== data) {
    for (const e of readdirSync(tracker, { withFileTypes: true })) if (e.isFile()) cpSync(join(tracker, e.name), join(trackerOf(copy), e.name))
  }
  // The plugin's own clone comes along, so that the new commit is fetched into the copy, not cloned afresh.
  const clone = join(tracker, FETCHED, plugin)
  if (existsSync(join(clone, ".git"))) cpSync(clone, join(trackerOf(copy), FETCHED, plugin), { recursive: true })
  return { data: copy, remove: () => rmSync(scratch, { recursive: true, force: true }) }
}

/** What a rehearsal found. */
export interface Rehearsal {
  ok: boolean
  lines: string[]
}

/**
 * The update on a copy of the tracker, nothing written in the real one: the pin moved in the copy, the new version
 * loaded there (its descriptor and manifest must agree, and it must still be what it was), the data migrations of the core
 * and of every plugin run on the copy, the compatibility judged again from the manifest the new code declares, and the
 * project's check run on the real data and on the copy: what newly fails is what the update breaks.
 */
export async function rehearseOn(
  place: Place,
  opts: OpenOptions,
  plugin: string,
  commit: string,
  branch: string | undefined,
  kind: string | undefined,
): Promise<Rehearsal> {
  const copy = copyOf(place.data, plugin)
  const lines: string[] = []
  try {
    const at: Place = { root: place.root, data: copy.data, program: place.program }
    writeRaw(copy.data, withPin(readRaw(copy.data), plugin, commit, branch))
    const before = snapshot(copy.data)
    const { all, steps } = await owed(readRaw(copy.data), at, opts)
    if (steps.length) {
      const ran = migrate(copy.data, MIGRATIONS, all.slice(1))
      lines.push(`migrations run on the copy: ${ran.map((s) => `${s.plugin ?? "core"} ${s.from} (${s.says})`).join("; ")}`)
      const changed = [...snapshot(copy.data)].filter(([p, t]) => before.get(p) !== t).length
      lines.push(`${changed} file${changed === 1 ? "" : "s"} of the data changed by them`)
    } else lines.push("no migration owed")
    const ctx = await openProject(at, opts, { out: () => {}, err: () => {}, now: () => new Date() })
    const manifest = ctx.registry.plugins.find((p) => p.name === plugin)
    if (!manifest) return { ok: false, lines: [...lines, `the new version declares no plugin named ${plugin}`] }
    if (kind && manifest.kind !== kind) return { ok: false, lines: [...lines, `the new version no longer declares kind "${kind}"`] }
    const refused = compatRefusals(manifest.compat, factsOf(readRaw(copy.data), plugin))
    if (refused.length) return { ok: false, lines: [...lines, ...refused.map((r) => `its manifest's compatibility field is not met: ${r}`)] }
    // What the check says of the copy names the copy's folders: the same words, with the real tracker's place.
    const there = relative(place.root, trackerOf(copy.data)).split(sep).join("/")
    const here = relative(place.root, trackerOf(place.data)).split(sep).join("/")
    const renamed = (f: Findings): Findings => ({
      problems: f.problems.map((l) => l.replaceAll(there, here)),
      notes: f.notes.map((l) => l.replaceAll(there, here)),
    })
    const found = newly(
      await checkFrom(opts.programRoot, { root: place.root, data: place.data }),
      renamed(await checkFrom(opts.programRoot, { root: place.root, data: copy.data })),
    )
    for (const p of found.problems) lines.push(`newly failing: ${p}`)
    for (const n of found.notes) lines.push(`newly noted: ${n}`)
    if (found.problems.length) return { ok: false, lines }
    lines.push(found.notes.length ? "nothing newly fails" : "nothing newly fails or is noted")
    return { ok: true, lines }
  } catch (e) {
    return { ok: false, lines: [...lines, e instanceof Error ? e.message : String(e)] }
  } finally {
    copy.remove()
  }
}

// ---- the record, the move and the way back

/** What a taken update records, so that going back is one command. */
export interface Record_ {
  plugin: string
  /** The day it was taken. */
  on: string
  from: Pin
  to: { commit: string; branch?: string }
  /** naima.json before and after the take. */
  config: { before: Json; after: Json }
  /** The items' files the migrations changed, by path from the data folder. */
  files: { path: string; before: string; after: string }[]
}

const recordPath = (data: string, plugin: string): string => join(data, RECORDS, `${plugin}.json`)

/** The recorded update of `plugin`, or null. */
export function readRecord(data: string, plugin: string): Record_ | null {
  try {
    return JSON.parse(readFileSync(recordPath(data, plugin), "utf8")) as Record_
  } catch {
    return null
  }
}

function writeRecord(data: string, r: Record_): void {
  mkdirSync(join(data, RECORDS), { recursive: true })
  writeFileAtomic(recordPath(data, r.plugin), JSON.stringify(r, null, 2) + "\n")
}

/** Put the files of `before` back as they were: naima.json through the validating writer, the rest as text. */
function restore(data: string, before: Map<string, string>, now: Map<string, string>): void {
  for (const [path, text] of before) if (path !== "naima.json" && now.get(path) !== text) put(data, path, text)
  const config = before.get("naima.json")
  if (config !== undefined) writeRaw(data, JSON.parse(config) as Json)
}

/**
 * The pin moved to `commit` and the data migrated, in the checkout `place` serves, and the update recorded. Throws, with
 * the pin and the data put back as they were, when a migration or the loading of the new version fails.
 */
export async function moveOn(
  place: Place,
  opts: OpenOptions,
  plugin: string,
  commit: string,
  branch: string | undefined,
  on: string,
): Promise<{ steps: string[] }> {
  const raw = readRaw(place.data)
  const from = pinOf(raw, plugin)
  if (!from) throw new Error(`${plugin} is not pinned to a commit of a repository`)
  const before = snapshot(place.data)
  try {
    writeValidatedRaw(place.data, withPin(raw, plugin, commit, branch))
    const { all, steps } = await owed(readRaw(place.data), place, opts)
    const ran = steps.length ? migrate(place.data, MIGRATIONS, all.slice(1)) : []
    const after = snapshot(place.data)
    const files = [...after].filter(([p, t]) => p !== "naima.json" && before.get(p) !== t).map(([path, text]) => ({
      path,
      before: before.get(path) ?? "",
      after: text,
    }))
    writeRecord(place.data, {
      plugin,
      on,
      from,
      to: { commit, ...(branch ? { branch } : {}) },
      config: { before: JSON.parse(before.get("naima.json")!) as Json, after: JSON.parse(after.get("naima.json")!) as Json },
      files,
    })
    return { steps: ran.map((s) => `${s.plugin ?? "core"} ${s.from} (${s.says})`) }
  } catch (e) {
    restore(place.data, before, snapshot(place.data))
    rmSync(recordPath(place.data, plugin), { force: true })
    throw e
  }
}

/** The parts of `current` that the take changed, put back as `before` had them; the keys it cannot, because they changed since. */
function revert(current: Json, before: Json, after: Json, path: string, conflicts: string[]): Json {
  const out: Json = { ...current }
  for (const k of new Set([...Object.keys(before), ...Object.keys(after)])) {
    if (same(before[k], after[k])) continue
    const tables = path === "" && (k === "plugins" || k === "formats")
    const isObj = (v: unknown): v is Json => !!v && typeof v === "object" && !Array.isArray(v)
    if (tables && isObj(current[k]) && (isObj(before[k]) || before[k] === undefined) && isObj(after[k])) {
      const inner = revert(current[k] as Json, (before[k] as Json | undefined) ?? {}, after[k] as Json, `${k}.`, conflicts)
      if (Object.keys(inner).length) out[k] = inner
      else delete out[k]
      continue
    }
    if (!same(current[k], after[k])) {
      conflicts.push(`${path}${k} in ${"naima.json"} is no longer what the update left`)
      continue
    }
    if (before[k] === undefined) delete out[k]
    else out[k] = before[k]
  }
  return out
}

/**
 * The recorded update undone: the pin and what the migrations changed in naima.json and the items put back as they were
 * before the take. Nothing is written when anything it changed was changed again since; it says what. The record is removed once undone.
 */
export function restoreRecorded(place: Place, plugin: string): { ok: true; from: Pin } | { ok: false; lines: string[] } {
  const r = readRecord(place.data, plugin)
  if (!r) return { ok: false, lines: [`no update of ${plugin} is recorded`] }
  const conflicts: string[] = []
  const current = readRaw(place.data)
  const now = pinOf(current, plugin)
  if (now?.commit !== r.to.commit) {
    conflicts.push(`the pin of ${plugin} is ${now ? short(now.commit) : "gone"}, and the update took it to ${short(r.to.commit)}`)
  }
  const config = revert(current, r.config.before, r.config.after, "", conflicts)
  for (const f of r.files) {
    const file = join(place.data, ...f.path.split("/"))
    const text = existsSync(file) ? readFileSync(file, "utf8") : null
    if (text !== f.after) conflicts.push(`${f.path} changed since the update`)
  }
  if (conflicts.length) return { ok: false, lines: conflicts }
  for (const f of r.files) put(place.data, f.path, f.before)
  writeValidatedRaw(place.data, config)
  rmSync(recordPath(place.data, plugin), { force: true })
  try {
    rmSync(join(place.data, RECORDS), { recursive: false })
  } catch { /* other records remain */ }
  return { ok: true, from: r.from }
}
