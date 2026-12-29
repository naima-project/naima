// Properties proven by formal-methods tools, tracked like any other item.
//
// A property item names a verifier (an adapter any plugin can contribute), a
// model file and a property. `naima verify` runs the adapter and attaches the
// run — verdict, output, counterexample, and one digest over every file it
// read and the tool's version — to the item. A property that `holds` is evidence exactly as a passed
// test is: it can `verify` a bug and close it.
//
// A verdict is only as good as what it was reached on, so `check` fails when
// a property claims to hold and the model, a file it includes or the tool's
// version has changed since its run.

import { Buffer } from "node:buffer"
import process from "node:process"
import { spawn } from "node:child_process"
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs"
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path"
import {
  ATTACHMENTS,
  bool,
  type Check,
  checkoutAt,
  type Command,
  type Context,
  CONTRACT,
  dropRef,
  fieldValue,
  type Finding,
  findPrivate,
  gitOrNull,
  gitPath,
  guardPrivate,
  type GuideSection,
  hasTrait,
  type Host,
  isRetired,
  type Item,
  label,
  linked,
  NO_PROGRESS,
  noHost,
  parse,
  type Plugin,
  privateContext,
  type Progress,
  progressFor,
  projectHosts,
  realExec,
  redactPrivate,
  rendered,
  saveMeta,
  sendTipWith,
  setFieldValue,
  sleepSync,
  sshArgs,
  staleBy,
  storedLinks,
  str,
  type SummarySection,
  textsAt,
  toplevel,
  usageError,
  verifyRef,
  writeFileAtomic,
  type WriteHook,
  writeJson,
} from "../../core/api.ts"
import { exampleRegex } from "./adapters/example-regex.ts"
import { propertyRunsView, verificationRunsView } from "./history.ts"
import { explain, refine, REFINEMENTS } from "./explain.ts"
import { specsModelsView, specsPropertiesView } from "./specs.ts"
import { claimedPropertiesView } from "./claimed.ts"
import { CODEGEN_PIN, CODEGEN_REPOSITORY, naimaCodegen } from "./adapters/naima-codegen.ts"
import { type CompareResult, type Verdict, type Verifier, verifiersPoint, type VerifyRequest, type VerifyResult } from "./contract.ts"

/**
 * A retired item in words — `closed/x (title) retired on 2026-11-01: why; replaced by features/y` — from the fields and
 * the relation naima retire writes, read by name: plugins never import each other.
 */
function retiredSays(ctx: Context, item: Item): string {
  const on = typeof item.meta["closedOn"] === "string" ? ` on ${item.meta["closedOn"]}` : ""
  const why = typeof item.meta["retiredBecause"] === "string" ? `: ${item.meta["retiredBecause"]}` : ""
  const by = linked(ctx, item, "replaced-by").map(label)
  return `${label(item)} (${item.meta.title}) retired${on}${why}${by.length ? `; replaced by ${by.join(", ")}` : ""}`
}

export type { CompareRequest, CompareResult, Verdict, Verifier, VerifyRequest, VerifyResult } from "./contract.ts"

/** The gate this plugin contributes to the gates point: the shape that point takes, declared here since plugins never import each other. */
interface Gate {
  name: string
  title: string
  says: string
  decides: string
  inFullSuite: boolean
  evaluate(
    ctx: Context,
  ): { holds: boolean; blocking: Item[]; owed: Item[]; reasons?: string[]; stuck?: Item[]; retired?: string[]; arriving?: Item[]; arrivingOn?: string[] }
}

const verifierOf = (ctx: Context, id: string): Verifier | undefined => ctx.registry.find<Verifier>("verifiers", id)?.value
const verifierIds = (ctx: Context): string[] => ctx.registry.contributions("verifiers").map((c) => c.name)

export const TYPE = "properties"
/** The type of a model as an artefact of its own: whether it is in development. */
export const MODELS = "models"
const DEVELOPMENT = "development"
const STABLE = "stable"

const LAST_RUN = { name: "lastRun", kind: "string" } as const
const VERIFIER_OPTIONS = { name: "verifierOptions", kind: "object" } as const

export interface RunRecord {
  verifier: string
  model: string
  modelSha256: string
  property: string
  /** The sha256 of the item's `verifierOptions`, keys sorted; absent in runs recorded before it was kept, meaning none. */
  optionsSha256?: string
  /** Every file the run read — the model and what it includes — from the project root, sorted, each with its sha256. Absent in runs recorded before it was kept: the model alone. */
  inputs?: RunInput[]
  /** The tool's version, as the adapter's `version` gave it; absent when the adapter declares none. */
  toolVersion?: string
  /** One digest over `inputs` and `toolVersion` (`digestOf`): what the run speaks for, in one value. */
  inputsSha256?: string
  verdict: Verdict
  output: string
  counterexample?: string
  /** How the adapter reached the verdict, as it said: a JSON object; absent when it said nothing. */
  details?: Record<string, unknown>
  /** Why the run was made although a run of the same identity was recorded (`naima verify --force "<reason>"`); absent otherwise. */
  forced?: string
  /** The verdict came over from a run on an earlier version of the model, the two being equivalent (`naima equivalent`); absent for a run of the tool. */
  carried?: Carried
  /** The declared host whose checkout the run was made in (`naima verify --host`); absent for a run made here. */
  host?: string
  /**
   * The count each step that finished ended on, by the step's name as the adapter said it (`lps2lts`, `lts: pbessolve`):
   * the estimated total of that step in the next run of the same property, model and options. Absent when no step counted.
   */
  counts?: Record<string, number>
  /** The flags `--tool-args` passed to the tool, which change what it prints, never the verdict; absent when none. Not part of the run's identity. */
  toolArgs?: string[]
  /** The seconds the verifier took, wall-clock; absent in runs recorded before it was kept, and for a run carried over. */
  seconds?: number
  /** The commit checked out where the run was made (`HEAD`); absent in runs recorded before it was kept. */
  commit?: string
  at: string
}

/** How a verdict came over from a run on an earlier version of the model: which run, from which version, by which comparison. */
export interface Carried {
  /** The run on the earlier version: a file in the item's attachments/. */
  from: string
  /** The sha256 of the model as that run read it. */
  modelSha256: string
  /** The equivalence the two versions were found equivalent modulo. */
  equivalence: string
  /** What the comparison printed. */
  output: string
  /** How the comparison reached its answer, as the adapter said: the sizes, the tools' versions. */
  details?: Record<string, unknown>
}

export interface RunInput {
  path: string
  sha256: string
}

const STATUS: Record<Verdict, string> = { holds: "holds", violated: "violated", error: "error", unknown: "error" }

const VERDICTS: readonly Verdict[] = ["holds", "violated", "error", "unknown"]

/** An adapter's answer held to the contract: anything outside it is an `error`, with an output that says why. */
export function inContract(id: string, result: unknown): VerifyResult {
  if (!result || typeof result !== "object") return { verdict: "error", output: `adapter "${id}" returned ${String(result)}, not a result` }
  const { verdict, output, counterexample, details } = result as Record<string, unknown>
  if (!VERDICTS.includes(verdict as Verdict)) {
    return {
      verdict: "error",
      output: `adapter "${id}" returned verdict ${JSON.stringify(verdict)}, outside the contract (${VERDICTS.join(", ")})${
        typeof output === "string" ? `: ${output}` : ""
      }`,
    }
  }
  if (typeof output !== "string") return { verdict: "error", output: `adapter "${id}" returned verdict ${String(verdict)} with no string output` }
  if (details !== undefined && !isObject(details)) return { verdict: "error", output: `adapter "${id}" returned details that are not a JSON object` }
  return {
    verdict: verdict as Verdict,
    output,
    ...(typeof counterexample === "string" ? { counterexample } : {}),
    ...(details !== undefined ? { details: details as Record<string, unknown> } : {}),
  }
}

const isObject = (v: unknown): boolean => !!v && typeof v === "object" && !Array.isArray(v)

/**
 * The sha256 of a file's content as git commits it: a text file — one with no NUL byte in its first 8000 bytes, git's
 * own test — is read with CRLF line endings as LF, so a checkout that writes CRLF (Windows, core.autocrlf) hashes as
 * one that writes LF; a binary file is hashed as it is.
 */
export function contentSha256(content: Uint8Array | string): string {
  const bytes = typeof content === "string" ? Buffer.from(content, "utf8") : Buffer.from(content)
  const binary = bytes.subarray(0, 8000).includes(0)
  return createHash("sha256").update(binary || !bytes.includes(13) ? bytes : Buffer.from(bytes.toString("latin1").replace(/\r\n/g, "\n"), "latin1")).digest(
    "hex",
  )
}

const sha256 = (path: string): string => contentSha256(readFileSync(path))

/** The verifier of `item`, when it has one. */
const verifierOfItem = (ctx: Context, item: Item): Verifier | undefined => {
  const id = item.meta["verifier"]
  return typeof id === "string" ? verifierOf(ctx, id) : undefined
}

/**
 * The fingerprint of a file as a run keeps it: the sha256 of what the verifier reads of it (its `fingerprintText`) when
 * it declares one, so an edit the tool cannot see leaves a run current; otherwise of the file's committed content.
 */
export function fingerprintOf(verifier: Verifier | undefined, abs: string): string {
  if (!verifier?.fingerprintText) return sha256(abs)
  return contentSha256(verifier.fingerprintText(abs, readFileSync(abs, "utf8").replace(/\r\n/g, "\n")))
}

/** Whether `run` read the files `inputs` lists, each of them the same file as it was (`sameFile`), with the same tool version. */
function sameInputs(ctx: Context, verifier: Verifier, run: RunRecord, inputs: readonly RunInput[], toolVersion: string | undefined): boolean {
  if (run.toolVersion !== toolVersion || !run.inputs || run.inputs.length !== inputs.length) return false
  const was = new Map(run.inputs.map((i) => [i.path, i.sha256]))
  return inputs.every((i) => {
    const stored = was.get(i.path)
    return stored !== undefined && sameFile(ctx, verifier, resolve(ctx.root, i.path), stored)
  })
}

const earlierMeaning = new Map<string, boolean>()

/**
 * Whether a run's recorded `stored` digest of the file at `abs` speaks for the file as it is now: it equals the
 * fingerprint now; or it is the sha256 of the file's bytes, which a run recorded before fingerprints existed kept, and
 * the file is still those bytes, or git holds those bytes as an earlier version of it whose fingerprint is the one now.
 */
function sameFile(ctx: Context, verifier: Verifier | undefined, abs: string, stored: string): boolean {
  const now = fingerprintOf(verifier, abs)
  if (stored === now) return true
  if (!verifier?.fingerprintText) return false
  if (stored === sha256(abs)) return true
  const key = `${abs}\n${stored}\n${now}`
  let same = earlierMeaning.get(key)
  if (same === undefined) {
    const text = earlierVersions(ctx, abs, new Set([stored])).get(stored)
    same = text !== undefined && contentSha256(verifier.fingerprintText(abs, text.replace(/\r\n/g, "\n"))) === now
    earlierMeaning.set(key, same)
  }
  return same
}

/** JSON with every object's keys sorted: the same options always hash the same. */
const canonical = (v: unknown): string =>
  Array.isArray(v)
    ? `[${v.map(canonical).join(",")}]`
    : v && typeof v === "object"
    ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonical((v as Record<string, unknown>)[k])}`).join(",")}}`
    : JSON.stringify(v) ?? "null"

/** The options a property is verified with: its `verifierOptions` object, or none. */
const optionsOf = (item: Item): Record<string, unknown> => {
  const raw = fieldValue(item, VERIFIER_OPTIONS)
  return raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {}
}
const optionsHash = (options: Record<string, unknown>): string => createHash("sha256").update(canonical(options)).digest("hex")
/** The digest of the options as they identify a run of `verifier`: its `identityOptions` of them, when it has one, or the options as written. */
const identityHash = (verifier: Verifier | undefined, options: Record<string, unknown>): string =>
  optionsHash(verifier?.identityOptions ? verifier.identityOptions(options) : options)
/** The digest of the options `item` is verified with, as they identify a run of its verifier. */
const itemOptionsHash = (ctx: Context, item: Item): string => {
  const id = item.meta["verifier"]
  return identityHash(typeof id === "string" ? verifierOf(ctx, id) : undefined, optionsOf(item))
}

/** The one digest a run keeps over everything it read and the tool that read it. */
export const digestOf = (inputs: readonly RunInput[], toolVersion: string | undefined): string =>
  createHash("sha256").update(canonical({ inputs: inputs.map((i) => [i.path, i.sha256]), toolVersion: toolVersion ?? null })).digest("hex")

/** The files a run on `item` reads, from the project root, sorted, the model always among them: what the adapter declares, or the model alone. */
async function inputsOf(ctx: Context, verifier: Verifier, item: Item, request: VerifyRequest): Promise<string[]> {
  const declared = verifier.inputs ? await verifier.inputs(request, ctx) : []
  const out = new Set<string>([String(item.meta["model"])])
  for (const abs of declared) {
    const rel = relative(ctx.root, abs)
    if (!modelPath(ctx.root, rel)) throw new Error(`${label(item)}: input ${abs} is outside the project — a model reads only files inside it`)
    out.add(rel.split(sep).join("/"))
  }
  return [...out].sort()
}

const modelTemplate = (title: string): string =>
  `# ${title}\n\nWhat the model describes, and what is being changed while it is in development.\n\nSet \`model\` (a path from the project root) in meta.json: every property whose \`model\` is that path is verified on it.\n`

const template = (title: string): string =>
  `# ${title}\n\nThe property in words, and why it matters.\n\nSet \`verifier\`, \`model\` (a path from the project root) and \`property\` in meta.json, then \`naima verify\`; say what it means with \`naima explain\`.\n`

const refinementTemplate = (title: string): string => `# ${title}\n\nWhy the lower model is checked against the upper one, and where the check is run.\n`

/** A run record read back from disk, checked field by field; the reason when it is not one. */
function asRun(value: unknown): RunRecord | string {
  if (!value || typeof value !== "object" || Array.isArray(value)) return "not a JSON object"
  const r = value as Record<string, unknown>
  const missing = ["verifier", "model", "modelSha256", "property", "output", "at"].filter((k) => typeof r[k] !== "string")
  if (missing.length) return `${missing.join(", ")} missing or not text`
  if (!VERDICTS.includes(r["verdict"] as Verdict)) return `verdict ${JSON.stringify(r["verdict"])} is not one of ${VERDICTS.join(", ")}`
  for (const k of ["optionsSha256", "counterexample", "toolVersion", "inputsSha256", "forced", "host", "commit"]) {
    if (r[k] !== undefined && typeof r[k] !== "string") return `${k} is not text`
  }
  if (r["details"] !== undefined && !isObject(r["details"])) return "details is not a JSON object"
  if (r["seconds"] !== undefined && !(typeof r["seconds"] === "number" && Number.isFinite(r["seconds"]) && r["seconds"] >= 0)) {
    return "seconds is not a number of seconds"
  }
  const counts = r["counts"]
  if (
    counts !== undefined &&
    (!isObject(counts) || !Object.values(counts as Record<string, unknown>).every((n) => typeof n === "number" && Number.isFinite(n) && n >= 0))
  ) {
    return "counts is not an object of counts"
  }
  const toolArgs = r["toolArgs"]
  if (toolArgs !== undefined && (!Array.isArray(toolArgs) || !toolArgs.every((a) => typeof a === "string"))) return "toolArgs is not a list of text"
  const carried = r["carried"] as Record<string, unknown> | undefined
  if (carried !== undefined) {
    if (!isObject(carried) || !["from", "modelSha256", "equivalence", "output"].every((k) => typeof carried[k] === "string")) {
      return "carried is not a { from, modelSha256, equivalence, output } object"
    }
    if (carried["details"] !== undefined && !isObject(carried["details"])) return "carried.details is not a JSON object"
  }
  const inputs = r["inputs"]
  if (
    inputs !== undefined &&
    (!Array.isArray(inputs) || !inputs.every((i) => i && typeof i === "object" && typeof i.path === "string" && typeof i.sha256 === "string"))
  ) {
    return "inputs is not a list of { path, sha256 }"
  }
  return r as unknown as RunRecord
}

/** `lastRun` names a file directly in the item's attachments/, never a path out of it. */
const isAttachmentName = (name: string): boolean => /^[^/\\]+$/.test(name) && name !== "." && name !== ".."

/** The item's last run: the record, why it cannot be trusted, or null when there is none. */
export function loadRun(item: Item): { run: RunRecord } | { problem: string } | null {
  const name = fieldValue(item, LAST_RUN)
  if (typeof name !== "string") return null
  if (!isAttachmentName(name)) return { problem: `lastRun ${JSON.stringify(name)} is not a file name in ${ATTACHMENTS}/` }
  const path = join(item.dir, ATTACHMENTS, name)
  if (!existsSync(path)) return null
  let parsed: unknown
  try {
    parsed = JSON.parse(readFileSync(path, "utf8"))
  } catch (e) {
    return { problem: `its run record ${ATTACHMENTS}/${name} is malformed: ${e instanceof Error ? e.message : String(e)}` }
  }
  const run = asRun(parsed)
  return typeof run === "string" ? { problem: `its run record ${ATTACHMENTS}/${name} is malformed: ${run}` } : { run }
}

/** The item's last run, when there is a trustworthy one. */
export function readRun(item: Item): RunRecord | null {
  const r = loadRun(item)
  return r && "run" in r ? r.run : null
}

/** One run kept in a property's attachments/: the file's name, and the record it holds. */
export interface KeptRun {
  name: string
  run: RunRecord
}

const RUN_FILE = /^run-.+\.json$/

/** The order of runs made in the same instant: `run-<stamp>.json` first, then `run-<stamp>-2.json`, and so on. */
const sequence = (name: string): number => Number(/Z-(\d+)\.json$/.exec(name)?.[1] ?? 1)

/** Every run recorded on the item that can be trusted, oldest first; a malformed record is left out, as `property-evidence` reports the one that matters. */
export function runsOf(item: Item): KeptRun[] {
  const dir = join(item.dir, ATTACHMENTS)
  if (!existsSync(dir)) return []
  const out: KeptRun[] = []
  for (const name of readdirSync(dir)) {
    if (!RUN_FILE.test(name)) continue
    try {
      const run = asRun(JSON.parse(readFileSync(join(dir, name), "utf8")))
      if (typeof run !== "string") out.push({ name, run })
    } catch {
      // not a record: nothing to reuse or to count as evidence
    }
  }
  return out.sort((a, b) => a.run.at.localeCompare(b.run.at) || sequence(a.name) - sequence(b.name))
}

/** A stamp no run of the item has yet: the instant, then `-2`, `-3`… for runs made in the same one, so a run never overwrites another. */
function freshStamp(dir: string, stamp: string): string {
  let out = stamp
  for (let n = 2; existsSync(join(dir, `run-${out}.json`)) || existsSync(join(dir, `counterexample-${out}.txt`)); n++) out = `${stamp}-${n}`
  return out
}

/** A verdict about the model: what a run of the same identity would say again. An error or an unknown says something about the run, so it is never reused. */
const conclusive = (v: Verdict): boolean => v === "holds" || v === "violated"

/** What identifies a run: the property, the verifier, the model path, the options, and one digest over every input and the tool's version. */
interface Identity {
  verifier: string
  model: string
  property: string
  optionsSha256: string
  inputsSha256: string
}

/**
 * Whether `run` was made on exactly `identity`, its digest consistent with the inputs it lists. A run that kept the
 * file bytes' digests instead of the fingerprints (`sameFile`) is made on it too when `onSameFiles` finds each input
 * still the same.
 */
const madeOn = (run: RunRecord, identity: Identity, onSameFiles: (run: RunRecord) => boolean): boolean =>
  run.verifier === identity.verifier && run.model === identity.model && run.property === identity.property &&
  (run.optionsSha256 ?? optionsHash({})) === identity.optionsSha256 &&
  run.inputs !== undefined && digestOf(run.inputs, run.toolVersion) === run.inputsSha256 &&
  (run.inputsSha256 === identity.inputsSha256 || onSameFiles(run))

/**
 * The count each step ended on in the earlier runs of `item` on the same verifier, model, property and options — the
 * same instance, whatever its inputs now hold — the latest run that counted a step giving its count.
 */
export function previousCounts(item: Item, same: Omit<Identity, "inputsSha256">): Record<string, number> {
  const out: Record<string, number> = {}
  for (const { run } of runsOf(item)) {
    if (!run.counts || run.carried) continue
    if (run.verifier !== same.verifier || run.model !== same.model || run.property !== same.property) continue
    if ((run.optionsSha256 ?? optionsHash({})) !== same.optionsSha256) continue
    Object.assign(out, run.counts)
  }
  return out
}

/**
 * The adapter's steps reported as the property's, `<own>: <step>`, each counting step given as its estimated total
 * the count it ended on before (`previous`); `counts` gives what each step ended on in this run: every step that a
 * later one followed, and the last one too when `finished` (a conclusive verdict), never one cut short.
 */
export function countedSteps(
  progress: Progress,
  own: string,
  previous: Record<string, number>,
): { within: Progress; counts(finished: boolean): Record<string, number> } {
  const ended: Record<string, number> = {}
  let current: { name: string; done?: number } | undefined
  const close = (): void => {
    if (current?.done !== undefined) ended[current.name] = current.done
  }
  const within: Progress = {
    ...progress,
    stage(name, total, unit, estimate) {
      close()
      current = { name }
      const before = previous[name]
      if (total === undefined && before !== undefined && before > 0) progress.stage(`${own}: ${name}`, before, unit, true)
      else progress.stage(`${own}: ${name}`, total, unit, estimate)
    },
    at(done) {
      if (current) current.done = done
      progress.at(done)
    },
  }
  return {
    within,
    counts(finished) {
      const out = { ...ended }
      if (finished && current?.done !== undefined) out[current.name] = current.done
      return out
    },
  }
}

/** What `verifyItem` did: the verdict, and the recorded run it reused instead of running, when it did. */
export interface VerifyOutcome {
  verdict: Verdict
  /** The file in the item's attachments/ whose verdict was reused; absent when the verifier ran. */
  reused?: string
}

/** The model's absolute path, when `model` names a file inside the project; null for one that escapes it. */
export function modelPath(root: string, model: string): string | null {
  if (isAbsolute(model)) return null
  const abs = resolve(root, model)
  const rel = relative(root, abs)
  return rel === "" || rel.startsWith("..") || isAbsolute(rel) ? null : abs
}

/** How `verifyItem` runs: `force`, the reason to run again; `toolArgs`, flags for the tool that never change the verdict. */
export interface VerifyOptions {
  force?: string
  toolArgs?: string[]
  /** Where a run is stored the moment it is solved, to answer from when the same identity is asked again (what a host keeps for `--emit`). */
  spool?: Spool
}

/** Whether this process already ignores a hangup, which it does once, for the rest of its life. */
let hangupIgnored = false

/** A store of solved runs by the digest of their identity: written when the verifier ends, read before it starts. */
export interface Spool {
  find(key: string): RunRecord | undefined
  keep(key: string, run: RunRecord): void
}

/** The key of an identity in a spool: the digest of its parts. */
const spoolKey = (identity: Identity): string => createHash("sha256").update(canonical(identity)).digest("hex")

/** A spool in the folder `dir`, one file per identity; a file that is not a run of that identity, or not conclusive, is not an answer. */
export function folderSpool(dir: string): Spool {
  return {
    find(key) {
      try {
        const run = asRun(JSON.parse(readFileSync(join(dir, `${key}.json`), "utf8")))
        return typeof run !== "string" && conclusive(run.verdict) && run.inputs !== undefined && digestOf(run.inputs, run.toolVersion) === run.inputsSha256
          ? run
          : undefined
      } catch {
        return undefined
      }
    },
    keep(key, run) {
      mkdirSync(dir, { recursive: true })
      writeFileAtomic(join(dir, `${key}.json`), JSON.stringify(run) + "\n")
    },
  }
}

/** What one property's verification came to before anything is written: a recorded run reused, or a new run. */
export type Decided = { reused: KeptRun } | { record: RunRecord }

/** Why some of `toolArgs` cannot be passed: the flags the verifier does not declare as leaving the verdict alone; null when all can. */
function refusedToolArgs(verifier: Verifier, toolArgs: readonly string[]): string | null {
  const known = verifier.toolArgs ?? {}
  const wrong = toolArgs.filter((a) => !Object.hasOwn(known, a))
  if (!wrong.length) return null
  const names = Object.keys(known)
  return `--tool-args ${wrong.join(" ")}: verifier "${verifier.id}" takes ${
    names.length ? `only ${names.join(", ")}, flags that change what the tool prints, never the verdict` : "no tool flags"
  }`
}

/** What the runtime says, in the user's terms (core/errors.ts), when the launcher did not grant a program the verifier started. */
const LAUNCHER_REFUSAL = /running \S.* is not allowed: the launcher lets Naima run only/

/**
 * A program the launcher refused is no verdict of the property: nothing was run, so no run is recorded, which would
 * stand as an `error` of the property until it is run again. The command stops, saying so.
 */
function refusedByLauncher(item: Item, said: string): Error | null {
  const m = LAUNCHER_REFUSAL.exec(said)
  if (!m) return null
  const line = said.split("\n").find((l) => LAUNCHER_REFUSAL.test(l)) ?? m[0]
  return new Error(
    `${label(item)}: ${line.trim()}\nnothing was recorded: the launcher did not grant a program the verifier starts, which says nothing of the property. ` +
      "Run the command again; if it is refused again, the plugin that starts the program does not declare it in its `runs`.",
  )
}

/** The property's verifier, model and property, checked: what a run needs before it starts. */
function prepared(ctx: Context, item: Item): { id: string; verifier: Verifier; model: string; property: string; path: string } {
  const { verifier: id, model, property } = item.meta
  if (typeof id !== "string" || typeof model !== "string" || typeof property !== "string") {
    throw new Error(`${label(item)}: set verifier, model and property first`)
  }
  const verifier = verifierOf(ctx, id)
  if (!verifier) throw new Error(`${label(item)}: no verifier "${id}" — verifiers: ${verifierIds(ctx).join(", ")}`)
  const path = modelPath(ctx.root, model)
  if (!path) throw new Error(`${label(item)}: model ${model} is outside the project — model is a path from the project root`)
  const missing = missingFiles(ctx, item)
  if (missing.length) throw new Error(`${label(item)}: ${missing.join("; ")} — ${retireHint(item)}`)
  return { id, verifier, model, property, path }
}

/**
 * Decide one property without writing anything: a conclusive run already recorded on the same identity — inputs,
 * tool version, options — is reused; otherwise the verifier runs and its record is returned. `force`, a reason, runs
 * it again and records the reason with the run.
 */
export async function decideItem(ctx: Context, item: Item, progress: Progress = NO_PROGRESS, opts: VerifyOptions = {}): Promise<Decided> {
  const { id, verifier, model, property, path } = prepared(ctx, item)
  const toolArgs = opts.toolArgs ?? []
  const refused = refusedToolArgs(verifier, toolArgs)
  if (refused) throw new Error(`${label(item)}: ${refused}`)
  const options = optionsOf(item)
  // The adapter's stages are reported as the property's: `<property>: <stage>` (specs/progress-long-work-says-how-far, §6),
  // each counting one with the count it ended on in the previous run of the same instance as its estimated total.
  const own = label(item)
  const steps = countedSteps(progress, own, previousCounts(item, { verifier: id, model, property, optionsSha256: identityHash(verifier, options) }))
  const within = steps.within
  progress.stage(own)
  const request: VerifyRequest = { model: path, property, options, progress: within, ...(toolArgs.length ? { toolArgs } : {}) }
  const inputs = (await inputsOf(ctx, verifier, item, request)).map((rel): RunInput => {
    const abs = resolve(ctx.root, rel)
    if (!existsSync(abs)) throw new Error(`${label(item)}: input ${rel} does not exist`)
    return { path: rel, sha256: fingerprintOf(verifier, abs) }
  })
  // A tool that cannot say its version (it is not installed, say) cannot run either: the run is an error that says why.
  let toolVersion: string | undefined
  let unversioned: string | undefined
  try {
    toolVersion = verifier.version ? await verifier.version(ctx) : undefined
  } catch (e) {
    unversioned = e instanceof Error ? e.message : String(e)
  }
  if (unversioned !== undefined) {
    const refusal = refusedByLauncher(item, unversioned)
    if (refusal) throw refusal
  }
  const identity: Identity = { verifier: id, model, property, optionsSha256: identityHash(verifier, options), inputsSha256: digestOf(inputs, toolVersion) }
  if (opts.force === undefined && unversioned === undefined) {
    const known = runsOf(item).filter((k) => conclusive(k.run.verdict) && madeOn(k.run, identity, (r) => sameInputs(ctx, verifier, r, inputs, toolVersion)))
      .pop()
    if (known) return { reused: known }
    // A run the host solved in a call that was dropped before its answer came back is answered from, not solved again.
    const spooled = opts.spool?.find(spoolKey(identity))
    if (spooled && spooled.inputsSha256 === identity.inputsSha256) return { record: spooled }
  }
  const hash = fingerprintOf(verifier, path)
  let result: VerifyResult
  const started = performance.now()
  try {
    result = unversioned !== undefined ? { verdict: "error", output: unversioned } : inContract(id, await verifier.verify(request, ctx))
  } catch (e) {
    result = { verdict: "error", output: e instanceof Error ? e.message : String(e) }
  }
  if (result.verdict === "error") {
    const refusal = refusedByLauncher(item, result.output)
    if (refusal) throw refusal
  }
  const seconds = Math.round((performance.now() - started) / 10) / 100
  const commit = gitOrNull(ctx.root, "rev-parse", "HEAD")
  const counts = steps.counts(conclusive(result.verdict))
  const record: RunRecord = {
    verifier: id,
    model,
    modelSha256: hash,
    property,
    optionsSha256: identity.optionsSha256,
    inputs,
    ...(toolVersion !== undefined ? { toolVersion } : {}),
    inputsSha256: identity.inputsSha256,
    verdict: result.verdict,
    output: result.output,
    at: ctx.now().toISOString(),
    ...(result.counterexample !== undefined ? { counterexample: result.counterexample } : {}),
    ...(result.details !== undefined ? { details: result.details } : {}),
    ...(opts.force !== undefined ? { forced: opts.force } : {}),
    ...(toolArgs.length ? { toolArgs } : {}),
    ...(Object.keys(counts).length ? { counts } : {}),
    seconds,
    ...(commit ? { commit } : {}),
  }
  if (conclusive(record.verdict)) opts.spool?.keep(spoolKey(identity), record)
  return { record }
}

/** Make a reused run the property's last one, its status from the verdict. */
function adopt(ctx: Context, item: Item, known: KeptRun): void {
  const status = STATUS[known.run.verdict]
  if (item.meta.status !== status || fieldValue(item, LAST_RUN) !== known.name) {
    item.meta.status = status
    setFieldValue(item, LAST_RUN, known.name)
    saveMeta(ctx, item)
  }
}

/**
 * Run one property's verifier and attach the result. A conclusive run already recorded on the same identity —
 * inputs, tool version, options — is reused instead: the property takes its verdict and points to it. `force`, a
 * reason, runs it again and records the reason with the run.
 */
export async function verifyItem(ctx: Context, item: Item, progress: Progress = NO_PROGRESS, opts: VerifyOptions = {}): Promise<VerifyOutcome> {
  const decided = await decideItem(ctx, item, progress, opts)
  if ("reused" in decided) {
    adopt(ctx, item, decided.reused)
    return { verdict: decided.reused.run.verdict, reused: decided.reused.name }
  }
  keepRun(ctx, item, decided.record)
  return { verdict: decided.record.verdict }
}

/** What `naima verify --emit` prints for one property, one JSON line: the run, and the file it was reused from when it was. */
interface Emitted {
  item: string
  reused?: string
  run: RunRecord
}

/** The ssh call that asks `host`'s Naima `args`, its standard error passed on line by line as it comes; its exit status and standard output. */
function askStreaming(host: Host, args: string[], onErr: (line: string) => void): Promise<{ code: number; out: string; error?: string }> {
  return new Promise((done) => {
    const child = spawn("ssh", sshArgs(host, args), { stdio: ["ignore", "pipe", "pipe"], windowsHide: true })
    let out = ""
    let pending = ""
    child.stdout!.on("data", (c: Buffer) => void (out += c.toString("utf8")))
    child.stderr!.on("data", (c: Buffer) => {
      const lines = (pending + c.toString("utf8")).split(/\r\n|\r|\n/)
      pending = lines.pop() ?? ""
      for (const l of lines) if (l.trim()) onErr(l)
    })
    child.on("error", (e) => done({ code: 1, out, error: `ssh: ${e.message}` }))
    child.on("close", (code) => {
      if (pending.trim()) onErr(pending)
      done({ code: code ?? 1, out })
    })
  })
}

/**
 * The run already kept here that a host made of `item` (a record names no host, only that one made it) and that is current on what this checkout has: a conclusive run
 * whose property, verifier, model, options and inputs are the ones now (each file by its fingerprint, so a comment edit
 * does not matter) and that reads the files the model reads now. It is found before anything is sent, so a call dropped
 * after k of n properties and run again asks the host for the other n−k only. The host's tool version is the one the run
 * recorded; a host whose tool changed since is asked with `--force`.
 */
async function keptFromHost(ctx: Context, item: Item, opts: VerifyOptions): Promise<KeptRun | undefined> {
  if (opts.force !== undefined) return undefined
  const { verifier, property, path } = prepared(ctx, item)
  let now: string
  try {
    now = canonical(await inputsOf(ctx, verifier, item, { model: path, property, options: optionsOf(item) }))
  } catch {
    return undefined
  }
  return runsOf(item).filter((k) =>
    k.run.host !== undefined && conclusive(k.run.verdict) && k.run.inputs !== undefined && canonical(k.run.inputs.map((i) => i.path).sort()) === now &&
    digestOf(k.run.inputs, k.run.toolVersion) === k.run.inputsSha256 && staleness(ctx, item, k.run).length === 0
  ).pop()
}

/**
 * Verify one property in `host`'s checkout: `verifyOnHostMany` for one.
 */
export async function verifyOnHost(ctx: Context, host: Host, item: Item, progress: Progress, opts: VerifyOptions = {}): Promise<VerifyOutcome> {
  const done = (await verifyOnHostMany(ctx, host, [item], progress, opts)).get(item)!
  if (done instanceof Error) throw done
  return done
}

/**
 * Verify `items` in `host`'s checkout, through the host's own Naima (`naima verify --emit`, which writes
 * nothing there), and attach each run here. The run is kept only when it was made on exactly what this checkout
 * has — the property, the verifier, the options, and every input by its committed content — so a run from a host
 * whose checkout differs is refused, and nothing is written for it. The properties share one send of this checkout's commit
 * and one checkout there, and the host is asked once for all of them: a property whose run is already kept here is not asked
 * at all, and none sent when every one is. An item's answer is its outcome, or the error that refused it, which the caller
 * raises in its turn.
 */
export async function verifyOnHostMany(
  ctx: Context,
  host: Host,
  items: readonly Item[],
  progress: Progress,
  opts: VerifyOptions = {},
): Promise<Map<Item, VerifyOutcome | Error>> {
  const answers = new Map<Item, VerifyOutcome | Error>()
  const asking: Item[] = []
  for (const item of items) {
    try {
      const { verifier } = prepared(ctx, item)
      const refused = refusedToolArgs(verifier, opts.toolArgs ?? [])
      if (refused) throw new Error(`${label(item)}: ${refused}`)
      const kept = await keptFromHost(ctx, item, opts)
      if (kept) {
        adopt(ctx, item, kept)
        answers.set(item, { verdict: kept.run.verdict, reused: kept.name })
      } else asking.push(item)
    } catch (e) {
      answers.set(item, e as Error)
    }
  }
  if (!asking.length) return answers
  progress.stage(asking.length === 1 ? `${label(asking[0]!)} on ${host.name}` : `${asking.length} properties on ${host.name}`)
  // The commit this checkout is at goes to the host under a ref of its own and is verified there in a checkout made for
  // it, so the host's own branch does not matter: a property filed on a branch is verified without the host holding it.
  const tip = gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", "HEAD^{commit}")
  const refuse = (why: string): void => {
    for (const item of asking) answers.set(item, new Error(`${label(item)}: ${why}; nothing was written`))
  }
  if (!tip) {
    refuse(`this checkout has no commit to send to ${host.name}`)
    return answers
  }
  const exec = realExec(ctx.root)
  // A link that dropped is waited out, and the progress line says so: a stand-still is not shown as work going on.
  const waiting = (ms: number) => {
    progress.note(`waiting for ${host.name}: its link dropped, sending again in ${Math.round(ms / 1000)} s`)
    sleepSync(ms)
  }
  const sent = sendTipWith(ctx.root, host, tip, exec, waiting, verifyRef)
  if (sent) {
    refuse(sent)
    return answers
  }
  try {
    const emitted = await askHost(ctx, host, asking, progress, opts, verifyRef(tip))
    for (const item of asking) {
      const said = emitted.get(label(item))
      try {
        answers.set(item, said ? attachFromHost(ctx, host, item, said) : new Error(noRun(host, item, emitted.error)))
      } catch (e) {
        answers.set(item, e as Error)
      }
    }
  } finally {
    const left = dropRef(host, verifyRef(tip), exec)
    if (left) ctx.err(left)
  }
  return answers
}

/** The refusal for a property the host's call returned no run of. */
const noRun = (host: Host, item: Item, said: string): string =>
  `${label(item)}: ${host.name} (${host.ssh}) returned no run${said} — its Naima must know naima verify --emit; nothing was written`

/** What a call of the host's Naima answered: the line of each property it returned, by its label, and how the call ended. */
interface Answered extends Map<string, Emitted> {
  error: string
}

/** The host's Naima asked to verify `items` on the commit sent under `ref`: one call, one checkout there. */
async function askHost(ctx: Context, host: Host, items: readonly Item[], progress: Progress, opts: VerifyOptions, ref: string): Promise<Answered> {
  const args = [
    "verify",
    ...items.map(label),
    "--emit",
    "--at",
    ref,
    ...(opts.force !== undefined ? ["--force", opts.force] : []),
    ...(opts.toolArgs?.length ? [`--tool-args=${opts.toolArgs.join(" ")}`] : []),
  ]
  const asked = await askStreaming(host, args, (line) => {
    // The host's progress lines become this run's notes; anything else it says is passed on, named by the host.
    if (line.startsWith("progress: ")) progress.note(`${host.name}: ${line.slice("progress: ".length)}`)
    else ctx.err(`${host.name}: ${line}`)
  })
  const answered = new Map<string, Emitted>() as Answered
  for (const line of asked.out.split("\n").map((l) => l.trim()).filter(Boolean)) {
    try {
      const e = JSON.parse(line) as Emitted
      if (e && typeof e === "object" && typeof e.item === "string") answered.set(e.item, e)
    } catch { /* not a record: the property it was for is said to have none */ }
  }
  answered.error = asked.error ? `: ${asked.error}` : ` (exit ${asked.code})`
  return answered
}

/** Attach the run the host returned for `item`, or throw why it is refused. */
function attachFromHost(ctx: Context, host: Host, item: Item, emitted: Emitted): VerifyOutcome {
  const run = asRun(emitted.run)
  if (typeof run === "string") throw new Error(`${label(item)}: the run ${host.name} returned is malformed: ${run}; nothing was written`)
  const whys = run.inputs ? staleness(ctx, item, run) : ["it lists no inputs"]
  if (whys.length) {
    throw new Error(
      `${label(item)}: the run ${host.name} made is not on what this checkout has: ${
        whys.join("; ")
      } — bring both checkouts to the same commit; nothing was written`,
    )
  }
  const reusedName = emitted.reused
  const here = reusedName !== undefined ? runsOf(item).find((k) => k.name === reusedName && k.run.at === run.at) : undefined
  if (here) {
    adopt(ctx, item, here)
    return { verdict: here.run.verdict, reused: here.name }
  }
  keepRun(ctx, item, { ...run, host: "<host>" }, host)
  return { verdict: run.verdict }
}

/** `value` with every string in it redacted by `clean`, keys and every other value as they are. */
function redactDeep<T>(value: T, clean: (s: string) => string): T {
  if (typeof value === "string") return clean(value) as T
  if (Array.isArray(value)) return value.map((v) => redactDeep(v, clean)) as T
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, redactDeep(v, clean)])) as T
  }
  return value
}

/** What a host's configuration names that its output must not carry: its checkout folder in each spelling, and its machine and account names. */
function remoteWords(h: Host): { dirs: string[]; words: string[] } {
  const dir = h.dir.replace(/[\\/]+$/, "")
  const dirs = dir ? [...new Set([dir, dir.replace(/\\/g, "/"), dir.replace(/\//g, "\\")])].sort((a, b) => b.length - a.length) : []
  const at = h.ssh.lastIndexOf("@")
  const words = [h.ssh.slice(at + 1), at > 0 ? h.ssh.slice(0, at) : ""].filter((w) => w.length >= 3)
  return { dirs, words }
}

/**
 * The run as it may be committed: what the tool printed — its output, counterexample and details, and those of an
 * equivalence the verdict was carried over by — with the project's root as `<root>` and every private thing the
 * tracker's writes refuse (a home path, a machine or user name, an address) as its placeholder. What keys the run
 * (the inputs, their digests, the tool's version, the options) is left as it is.
 */
export function redactRun(record: RunRecord, root: string, remote?: Host): RunRecord {
  const base = privateContext()
  // A run made on another host printed that host's folder, machine and account, which this machine's private context does not know.
  const there = remote ? remoteWords(remote) : { dirs: [], words: [] }
  const pc = { ...base, words: [...base.words, ...there.words] }
  const clean = (s: string): string => {
    let t = s
    for (const d of there.dirs) t = t.split(d).join("<root>")
    return redactPrivate(root ? t.split(root).join("<root>") : t, pc)
  }
  const out: RunRecord = { ...record, output: clean(record.output) }
  // The host's declared name is a machine name; the record says only that a host made the run.
  if (record.host !== undefined) out.host = "<host>"
  if (record.counterexample !== undefined) out.counterexample = clean(record.counterexample)
  if (record.details !== undefined) out.details = redactDeep(record.details, clean)
  if (record.carried !== undefined) {
    out.carried = { ...record.carried, output: clean(record.carried.output) }
    if (record.carried.details !== undefined) out.carried.details = redactDeep(record.carried.details, clean)
  }
  return out
}

/**
 * Attach a run to the property — its record, and its counterexample as a file of its own — and make it the last run, its status from the verdict.
 * What the tool printed is redacted first (`redactRun`): an attachment is committed, and a log carries the paths of the machine it ran on.
 */
function keepRun(ctx: Context, item: Item, run: RunRecord, remote?: Host): string {
  const record = redactRun(run, ctx.root, remote)
  const stamp = freshStamp(join(item.dir, ATTACHMENTS), record.at.replace(/[:.]/g, "-"))
  const name = `run-${stamp}.json`
  writeJson(join(item.dir, ATTACHMENTS, name), record)
  if (record.counterexample !== undefined) writeFileAtomic(join(item.dir, ATTACHMENTS, `counterexample-${stamp}.txt`), record.counterexample + "\n")
  item.meta.status = STATUS[record.verdict]
  setFieldValue(item, LAST_RUN, name)
  saveMeta(ctx, item)
  return name
}

const properties = (ctx: Context): Item[] => ctx.repo.items.filter((i) => i.type === TYPE)

/** Whether two `model` values name one file of the project. */
const sameModel = (ctx: Context, a: unknown, b: unknown): boolean => {
  if (typeof a !== "string" || typeof b !== "string") return false
  const pa = modelPath(ctx.root, a)
  return pa !== null && pa === modelPath(ctx.root, b)
}

/** The models item that marks `model` as in development, if one does. */
export const developing = (ctx: Context, model: unknown): Item | undefined =>
  ctx.repo.items.find((i) => i.type === MODELS && i.meta.status === DEVELOPMENT && sameModel(ctx, i.meta["model"], model))

/**
 * The files a property names that no longer exist: its model, and the file its property names when the verifier says
 * it names one (an mCRL2 `.mcf` file). Each as `model file missing: <path>` or `property file missing: <path>`. No run
 * can bring such a property current, so it is said as missing, never as stale or due, with `naima retire` offered.
 */
export function missingFiles(ctx: Context, item: Item): string[] {
  const { verifier: id, model, property } = item.meta
  const out: string[] = []
  const path = typeof model === "string" ? modelPath(ctx.root, model) : null
  if (path && !existsSync(path)) out.push(`model file missing: ${model}`)
  const adapter = typeof id === "string" ? verifierOf(ctx, id) : undefined
  const file = adapter?.propertyFile && typeof property === "string" ? adapter.propertyFile(property, ctx.root) : null
  if (file && !existsSync(file)) out.push(`property file missing: ${String(property).trim()}`)
  return out
}

/**
 * The development line whose tip holds every file `item` is missing here, or none: tracker data is written on the trunk
 * and code on a line, so a property filed ahead of its model waits there until the line lands.
 */
function heldOnLine(ctx: Context, item: Item): string | undefined {
  const { model, property, verifier: id } = item.meta
  const adapter = typeof id === "string" ? verifierOf(ctx, id) : undefined
  const named = [typeof model === "string" ? modelPath(ctx.root, model) : null]
  named.push(adapter?.propertyFile && typeof property === "string" ? adapter.propertyFile(property, ctx.root) : null)
  const gone = named.filter((f): f is string => !!f && !existsSync(f)).map((f) => gitPath(relative(ctx.root, f)))
  if (!gone.length) return undefined
  const lines = (gitOrNull(ctx.root, "for-each-ref", "--format=%(refname:short)", "refs/heads/line/") ?? "").split("\n").filter(Boolean)
  return lines.find((l) => gone.every((f) => gitOrNull(ctx.root, "cat-file", "-e", `${l}:${f}`) !== null))
}

/** What to do about a property whose files are gone: retire it, if it no longer applies, on the owner's word. */
export const retireHint = (item: Item): string =>
  `if it no longer applies: naima retire ${label(item)} --reason "<why>" --consent "<the owner's yes, restated>"`

/** Every property whose model or property file is missing, with what is missing. */
const withMissingFiles = (ctx: Context): { item: Item; missing: string[] }[] =>
  properties(ctx).map((item) => ({ item, missing: missingFiles(ctx, item) })).filter((m) => m.missing.length > 0)

/** The line `naima hello` and `naima summary` give a property whose files are gone: missing, not stale, and retire offered. */
const missingLine = (m: { item: Item; missing: string[] }): string =>
  `${label(m.item)}: ${m.missing.join("; ")} — it cannot be verified, so no run brings it current; ${retireHint(m.item)}`

/** Why `item` is not a property holding on a run of exactly what it has now; empty when it is. Only what can be said without starting the tool. */
function notCurrent(ctx: Context, item: Item): string[] {
  const missing = missingFiles(ctx, item)
  if (missing.length) return [`${label(item)}: ${missing.join("; ")}`]
  if (item.meta.status !== "holds") return [`${label(item)} [${item.meta.status}]`]
  const run = readRun(item)
  if (!run || run.verdict !== "holds") return [`${label(item)}: holds, but carries no holding run`]
  return staleness(ctx, item, run).map((why) => `${label(item)}: ${why}`)
}

const verify: Command = {
  name: "verify",
  says: "run the verifier of properties and attach each run as evidence, here or in a declared host's checkout",
  enforces:
    "a property holds only with a run of its verifier on exactly what it has now, attached as evidence; every input is hashed by its committed content, a text file's CRLF line endings read as LF, so every checkout hashes alike; a model or input outside the project is refused; a conclusive run (holds or violated) already recorded on the same identity — every input's digest with the tool's version, and the options — is reused, not repeated, unless --force gives the reason to run it again; --tool-args passes only flags the verifier declares as leaving the verdict alone, recorded with the run; with --host, this checkout's commit is sent to the host once for all the properties of the call, under a ref that is removed after, the runs are made in one checkout of it made there for the call, which writes nothing in the host's own checkout, and kept here only when it was made on exactly what this checkout has",
  usage: 'verify <property>... | verify --all [--force "<reason>"] [--tool-args="<flags>"] [--host <host>] [--emit [--at <commit>]]',
  long: {
    reports:
      "the properties done of those asked, with a rate and an ETA; within a property, each stage of its verifier with the count its tool exposes — for mCRL2 each tool, with the states lps2lts explores and the BES equations pbessolve generates; with --host, the host's own progress lines, as notes",
  },
  options: [
    { name: "--all", says: "every property item" },
    { name: "--force", says: "run again even when a run of the same identity is recorded, for the reason given: kept with the new run" },
    {
      name: "--tool-args",
      says:
        "flags for the tool, given with = since they start with a dash (--tool-args=--timings), separated by spaces, each one the verifier declares as changing what the tool prints, never the verdict (for mCRL2 --verbose and --timings): kept with the run, and not part of its identity",
    },
    {
      name: "--host",
      says:
        "run the verifier in the checkout of this host, declared in the long-work plugin's hosts option, through the host's own Naima over ssh, on a checkout of this checkout's commit sent there for the run; the run comes back and is attached here, refused when this checkout has uncommitted changes to what it read",
    },
    { name: "--emit", says: "print each run as one JSON line and write nothing: what --host asks the host's Naima" },
    {
      name: "--at",
      says:
        "with --emit, verify on the files of this commit (or ref) in a checkout of it made for the run, without the project's submodules, and removed after: what --host asks the host's Naima, after sending its commit",
    },
  ],
  examples: [
    "verify no-deadlock",
    "verify --all",
    'verify no-deadlock --force "the first run was cut short by a reboot"',
    'verify no-deadlock --host lab --tool-args="--verbose --timings"',
  ],
  async run(args, ctx) {
    const p = parse(args, {
      all: { type: "boolean" },
      force: { type: "string" },
      "tool-args": { type: "string" },
      host: { type: "string" },
      emit: { type: "boolean" },
      at: { type: "string" },
    })
    const at = str(p, "at")
    if (at !== undefined && !bool(p, "emit")) throw new Error("--at goes with --emit: it is what a host is asked, to verify the commit it was sent")
    if (at !== undefined) {
      const made = checkoutAt(ctx, at)
      try {
        return await this.run(args.filter((a, i) => a !== "--at" && !a.startsWith("--at=") && args[i - 1] !== "--at"), made.ctx)
      } finally {
        made.dispose()
      }
    }
    const items = bool(p, "all") ? properties(ctx) : p.positionals.map((r) => ctx.repo.resolve(r))
    const emit = bool(p, "emit")
    if (!items.length && bool(p, "all")) {
      if (!emit) ctx.out("no properties to verify: nothing ran")
      return 0
    }
    if (!items.length) throw usageError(this)
    const given = str(p, "force")
    const force = given === undefined ? undefined : given.trim()
    if (force === "") throw new Error('--force needs the reason the recorded result is not enough: --force "<reason>"')
    const toolArgs = (str(p, "tool-args") ?? "").split(/\s+/).filter(Boolean)
    const hostName = str(p, "host")
    if (emit && hostName !== undefined) throw new Error("--emit and --host: --emit is what a host is asked, it is not given together with --host")
    let host: Host | undefined
    if (hostName !== undefined) {
      const hosts = projectHosts(ctx.config.plugins["long-work"]?.options ?? {})
      host = hosts.get(hostName)
      if (!host) {
        throw new Error(
          noHost(hostName, hosts),
        )
      }
    }
    // --emit writes nothing, so the reason is checked for private words where the run is kept: here, by the caller of the host.
    const allowance = force === undefined || emit ? undefined : guardPrivate("the reason", findPrivate(force, privateContext()), ctx.allowPrivate)
    const opts = {
      ...(force === undefined ? {} : { force: allowance ? `${force} ${allowance}` : force }),
      ...(toolArgs.length ? { toolArgs } : {}),
    }
    let failing = 0
    // A property whose files are gone is said missing; the others, verified on a host, are asked of it together, once.
    const missingOf = (item: Item): string[] => {
      const known = typeof item.meta["verifier"] === "string" && verifierOf(ctx, item.meta["verifier"]) !== undefined
      return known ? missingFiles(ctx, item) : []
    }
    let hosted: Map<Item, VerifyOutcome | Error> | undefined
    for (const item of items) if (item.type !== TYPE) throw new Error(`${label(item)} is not a property`)
    // A host's call can be dropped at any step: a run is spooled in the host's work folder the moment it is solved, so the call
    // run again answers from it, and the host's verifier goes on when the connection is gone (a hangup ends nothing, a closed
    // error stream says nothing more).
    if (emit && !hangupIgnored) {
      hangupIgnored = true
      try {
        process.on("SIGHUP", () => {})
      } catch { /* a platform with no hangup */ }
    }
    const spooled = emit ? { ...opts, spool: folderSpool(join(workDir(ctx), "emitted")) } : opts
    const progress = progressFor((l) => {
      try {
        ctx.err(l)
      } catch { /* the caller is gone */ }
    })
    try {
      for (const [i, item] of items.entries()) {
        progress.overall(i, items.length, "properties")
        // A property whose verifier is not loaded is refused as such first, by prepared(): that is what to fix.
        const missing = missingOf(item)
        if (missing.length) {
          // Nothing can run on a file that is gone: said as missing, and the rest of --all still runs.
          failing++
          if (!emit) ctx.out(`${"missing".padEnd(9)} ${label(item)}  ${missing.join("; ")} — ${retireHint(item)}`)
          else ctx.out(JSON.stringify({ item: label(item), missing }))
          continue
        }
        if (emit) {
          const decided = await decideItem(ctx, item, progress, spooled)
          const out: Emitted = "reused" in decided
            ? { item: label(item), reused: decided.reused.name, run: decided.reused.run }
            : { item: label(item), run: decided.record }
          if (out.run.verdict !== "holds") failing++
          ctx.out(JSON.stringify(out))
          continue
        }
        let outcome: VerifyOutcome
        if (host) {
          const done = (hosted ??= await verifyOnHostMany(ctx, host, items.filter((i) => !missingOf(i).length), progress, opts)).get(item)!
          if (done instanceof Error) throw done
          outcome = done
        } else outcome = await verifyItem(ctx, item, progress, opts)
        const { verdict, reused } = outcome
        if (verdict !== "holds") failing++
        const said = reused ? `  (reused ${ATTACHMENTS}/${reused}: a run on the same inputs, tool version and options)` : host ? `  (on ${host.name})` : ""
        ctx.out(`${verdict.padEnd(9)} ${label(item)}  ${item.meta.title}${said}`)
      }
      progress.overall(items.length, items.length, "properties")
    } finally {
      progress.end()
    }
    return failing ? 1 : 0
  },
}

const verifiers: Command = {
  name: "verifiers",
  says: "list the verifier adapters every plugin contributes",
  enforces: "nothing: it only reads",
  usage: "verifiers",
  examples: ["verifiers"],
  run(_args, ctx) {
    for (const c of ctx.registry.contributions("verifiers")) ctx.out(`  ${c.name.padEnd(16)} ${(c.value as Verifier).says}`)
    return 0
  },
}

/** Where a comparison keeps the earlier version of a model: beside the program, inside the launcher's fence, ignored by git. */
function workDir(ctx: Context): string {
  const work = join(dirname(ctx.program), ".naima-work")
  const dir = join(work, "verifier")
  mkdirSync(dir, { recursive: true })
  if (!existsSync(join(work, ".gitignore"))) writeFileSync(join(work, ".gitignore"), "*\n")
  return dir
}

/**
 * The earlier versions of the model at `path` that git holds, by the sha256 of their contents: those `wanted`, at
 * `from` when it is given, otherwise in the index and in the last 200 commits that changed the file.
 */
function earlierVersions(ctx: Context, path: string, wanted: Set<string>, from?: string, verifier?: Verifier): Map<string, string> {
  const out = new Map<string, string>()
  const top = topOf(ctx.root)
  if (!top) return out
  // git names the top level by its real path: a project reached through a symbolic link is read by its real one too.
  const file = gitPath(relative(realpathSync(top), realpathSync(path)))
  const texts = from !== undefined ? textsAt(top, [`${from}:${file}`]) : historyOf(ctx, top, file)
  const digests = digestsOf(texts, path, verifier)
  texts.forEach((text, i) => {
    if (text === null) return
    for (const sha of digests[i]!) if (wanted.has(sha) && !out.has(sha)) out.set(sha, text)
  })
  return out
}

const digested = new WeakMap<(string | null)[], Map<Verifier | undefined, string[][]>>()
/** The digests each version answers to, as a run keeps them: of its bytes, and of what the verifier reads of it. Worked out once for a version, however many properties ask. */
function digestsOf(texts: (string | null)[], path: string, verifier?: Verifier): string[][] {
  let byVerifier = digested.get(texts)
  if (!byVerifier) digested.set(texts, byVerifier = new Map())
  let known = byVerifier.get(verifier)
  if (!known) {
    known = texts.map((text) =>
      text === null
        ? []
        : [contentSha256(text), ...(verifier?.fingerprintText ? [contentSha256(verifier.fingerprintText(path, text.replace(/\r\n/g, "\n")))] : [])]
    )
    byVerifier.set(verifier, known)
  }
  return known
}

const tops = new Map<string, string>()
/** The top level of the repository holding `root`, asked of git once: where a project lies in its repository does not change. */
function topOf(root: string): string | null {
  const known = tops.get(root)
  if (known !== undefined) return known
  const top = toplevel(root)
  if (top) tops.set(root, top)
  return top
}

/** What changes in a repository's refs and index, read from their files, with no git process: a commit, a checkout, a staged file. "" when it cannot be told. */
function repoStamp(top: string): string {
  try {
    const dotGit = join(top, ".git")
    const gitDir = statSync(dotGit).isFile() ? resolve(top, readFileSync(dotGit, "utf8").replace(/^gitdir:\s*/, "").trim()) : dotGit
    let common = gitDir
    try {
      common = resolve(gitDir, readFileSync(join(gitDir, "commondir"), "utf8").trim())
    } catch {
      // not a linked worktree: its own directory holds the refs
    }
    const parts = [join(gitDir, "HEAD"), join(gitDir, "index"), join(common, "packed-refs")]
    const head = readFileSync(join(gitDir, "HEAD"), "utf8").trim()
    if (head.startsWith("ref: ")) parts.push(join(common, head.slice(5)))
    return parts.map((p) => {
      try {
        const s = statSync(p, { bigint: true })
        return `${s.mtimeNs}:${s.size}`
      } catch {
        return "-"
      }
    }).join("|")
  } catch {
    return ""
  }
}

/** The earlier versions held of each model file, as the repository stood (`stamp`) when they were read. */
const histories = new Map<string, { stamp: string; files: Map<string, (string | null)[]> }>()
/** The most commits back that a model's earlier versions are looked for. */
const HISTORY_DEPTH = 200

/**
 * The versions git holds of the file `file` (a path from the top level): the staged one, then those of the last
 * 200 commits that changed it. They are read for every model the properties name, and every file their runs read, in
 * one `git log` and one `git cat-file --batch`, not a pair of processes for each property: a read of the properties'
 * state asks this for each one whose run was made on another version of its model.
 */
function historyOf(ctx: Context, top: string, file: string): (string | null)[] {
  const stamp = repoStamp(top)
  const cached = stamp ? histories.get(top) : undefined
  const files = cached && cached.stamp === stamp ? cached.files : new Map<string, (string | null)[]>()
  const hit = files.get(file)
  if (hit) return hit
  const wanted = new Set<string>([file])
  const real = realpathSync(top)
  const note = (abs: string | null): void => {
    if (abs && existsSync(abs)) wanted.add(gitPath(relative(real, realpathSync(abs))))
  }
  for (const item of properties(ctx)) {
    const model = item.meta["model"]
    if (typeof model === "string") note(modelPath(ctx.root, model))
    for (const k of runsOf(item)) for (const i of k.run.inputs ?? []) note(modelPath(ctx.root, i.path))
  }
  const todo = [...wanted].filter((f) => !files.has(f))
  const log = gitOrNull(top, "-c", "core.quotepath=off", "log", "--no-renames", "--format=%x01%H", "--name-only", "--", ...todo)
  const revs = new Map<string, string[]>(todo.map((f) => [f, []]))
  let rev = ""
  for (const line of (log ?? "").split("\n")) {
    if (line.startsWith("\x01")) rev = line.slice(1)
    else if (line !== "" && rev) {
      const list = revs.get(line)
      if (list && list.length < HISTORY_DEPTH) list.push(rev)
    }
  }
  const names = todo.flatMap((f) => [`:${f}`, ...(revs.get(f) ?? []).map((r) => `${r}:${f}`)])
  const texts = textsAt(top, names)
  let at = 0
  for (const f of todo) {
    const n = 1 + (revs.get(f)?.length ?? 0)
    files.set(f, texts.slice(at, at + n))
    at += n
  }
  if (stamp) histories.set(top, { stamp, files })
  return files.get(file) ?? []
}

/** Why `run`, on an earlier version of the model, cannot carry over to what `item` reads now beyond the model: anything but the model changed. */
function carryBlockers(ctx: Context, item: Item, run: RunRecord, inputs: RunInput[], toolVersion: string | undefined): string[] {
  const { verifier, model, property } = item.meta
  const out: string[] = []
  if (run.property !== property || run.verifier !== verifier || run.model !== model) out.push("its run was made on another property, verifier or model path")
  if ((run.optionsSha256 ?? optionsHash({})) !== itemOptionsHash(ctx, item)) out.push("its run was made with other verifierOptions")
  if (!run.inputs || run.inputsSha256 !== digestOf(run.inputs, run.toolVersion)) {
    out.push("its run record lists no inputs, or a digest that does not match them")
  } else {
    const was = new Map(run.inputs.map((i) => [i.path, i.sha256]))
    const now = new Map(inputs.map((i) => [i.path, i.sha256]))
    if (canonical([...was.keys()].sort()) !== canonical([...now.keys()].sort())) {
      out.push(`its run read ${[...was.keys()].join(", ")}, the model now reads ${[...now.keys()].join(", ")}`)
    } else {
      const v = verifierOfItem(ctx, item)
      const changed = [...now].filter(([p, sha]) =>
        p !== model && was.get(p) !== sha && !(was.get(p) !== undefined && sameFile(ctx, v, resolve(ctx.root, p), was.get(p)!))
      ).map(([p]) => p)
      if (changed.length) out.push(`besides the model, ${changed.join(", ")} changed since its run`)
    }
  }
  if (run.toolVersion !== toolVersion) {
    out.push(`its run was made by tool version ${JSON.stringify(run.toolVersion ?? null)}, not ${JSON.stringify(toolVersion ?? null)}`)
  }
  return out
}

/** One property whose last run, on an earlier version of the model, can carry over when the two versions are equivalent. */
interface Carry {
  item: Item
  /** Its last run's file in attachments/. */
  from: string
  run: RunRecord
  /** What a run on the model as it is now reads. */
  inputs: RunInput[]
}

const equivalent: Command = {
  name: "equivalent",
  says:
    "compare a model with the earlier version its properties were verified on, modulo an equivalence, and carry each result over to the model as it is now when the two are equivalent: a refactoring proved without running its properties again",
  enforces:
    "a result carries over only from a conclusive run on an earlier version of the model, with everything else it read unchanged — the property, the options, every other input, the tool's version — when the verifier finds the two versions equivalent and says the equivalence preserves the property; the carried run is recorded as such, naming the run it came from, the earlier version and the comparison",
  usage: "equivalent <model> [--modulo <equivalence>] [--from <revision>]",
  long: {
    reports:
      "the stages of the comparison, each tool with the count it exposes — for mCRL2 the states lps2lts explores, for the earlier version and then for the model as it is now",
  },
  options: [
    { name: "--modulo", says: "the equivalence to compare modulo, one the verifier names; absent, its first, the strongest" },
    {
      name: "--from",
      says:
        "the git revision holding the earlier version; absent, the version each run read is looked for in the index and in the commits that changed the model",
    },
  ],
  examples: ["equivalent models/scheduler.mcrl2", "equivalent models/scheduler.mcrl2 --modulo dpbranching-bisim --from main"],
  async run(args, ctx) {
    const p = parse(args, { modulo: { type: "string" }, from: { type: "string" } })
    const [model, ...extra] = p.positionals
    if (!model || extra.length) throw usageError(this)
    const path = modelPath(ctx.root, model)
    if (!path) throw new Error(`model ${model} is outside the project — model is a path from the project root`)
    if (!existsSync(path)) throw new Error(`model ${model} does not exist`)
    const ours = properties(ctx).filter((i) => sameModel(ctx, i.meta["model"], model))
    if (!ours.length) throw new Error(`no property is verified on ${model} — nothing to carry over`)
    const ids = [...new Set(ours.map((i) => String(i.meta["verifier"])))]
    if (ids.length > 1) throw new Error(`the properties of ${model} name several verifiers (${ids.join(", ")}): a model is compared by one`)
    const id = ids[0]!
    const verifier = verifierOf(ctx, id)
    if (!verifier) throw new Error(`no verifier "${id}" — verifiers: ${verifierIds(ctx).join(", ")}`)
    if (!verifier.compare || !verifier.equivalences) {
      throw new Error(`verifier "${id}" cannot compare two versions of a model — naima verify the properties instead`)
    }
    const names = Object.keys(verifier.equivalences)
    const equivalence = str(p, "modulo") ?? names[0]!
    if (!names.includes(equivalence)) throw new Error(`--modulo ${equivalence}: verifier ${id} compares modulo ${names.join(", ")}`)
    const from = str(p, "from")
    const toolVersion = verifier.version ? await verifier.version(ctx) : undefined
    const now = fingerprintOf(verifier, path)

    let failing = 0
    const refuse = (item: Item, why: string): void => {
      failing++
      ctx.out(`not carried ${label(item)}: ${why} — naima verify ${item.slug}`)
    }
    const carries: Carry[] = []
    for (const item of ours) {
      const from = fieldValue(item, LAST_RUN)
      const run = readRun(item)
      if (typeof from !== "string" || !run || !conclusive(run.verdict)) {
        refuse(item, `its last run is no verdict to carry over [${item.meta.status}]`)
        continue
      }
      if (sameFile(ctx, verifier, path, run.modelSha256) && !staleness(ctx, item, run).length) {
        ctx.out(`current     ${label(item)}  ${item.meta.title}  (${run.verdict} on the model as it is now)`)
        continue
      }
      const property = String(item.meta["property"])
      const request = { model: path, property, options: optionsOf(item) }
      const inputs = (await inputsOf(ctx, verifier, item, request)).map((rel): RunInput => {
        const abs = resolve(ctx.root, rel)
        return { path: rel, sha256: existsSync(abs) ? fingerprintOf(verifier, abs) : "" }
      })
      const blockers = carryBlockers(ctx, item, run, inputs, toolVersion)
      if (blockers.length) {
        refuse(item, blockers.join("; "))
        continue
      }
      const kept = verifier.preserves ? verifier.preserves({ property, options: request.options, equivalence }, ctx) : null
      if (kept !== null) {
        refuse(item, `${equivalence} does not preserve it: ${kept}`)
        continue
      }
      carries.push({ item, from, run, inputs })
    }

    const wanted = new Set(carries.map((c) => c.run.modelSha256))
    const versions = earlierVersions(ctx, path, wanted, from, verifier)
    const progress = progressFor((l) => ctx.err(l))
    try {
      for (const [n, sha] of [...wanted].entries()) {
        progress.overall(n, wanted.size, "versions")
        const group = carries.filter((c) => c.run.modelSha256 === sha)
        const text = versions.get(sha)
        if (text === undefined) {
          const where = from !== undefined ? `is not at ${from}` : "is in neither the index nor the model's git history"
          for (const c of group) refuse(c.item, `the version of ${model} its run read (sha256 ${sha.slice(0, 12)}) ${where}`)
          continue
        }
        const dir = mkdtempSync(join(workDir(ctx), "before-"))
        let result: CompareResult
        try {
          const before = join(dir, basename(path))
          writeFileSync(before, text)
          result = await verifier.compare({ before, after: path, equivalence, progress }, ctx)
        } catch (e) {
          result = { verdict: "error", output: e instanceof Error ? e.message : String(e) }
        } finally {
          rmSync(dir, { recursive: true, force: true })
        }
        if (result.verdict !== "equivalent") {
          failing += group.length
          ctx.out(
            result.verdict === "different"
              ? `${model} is not equivalent to the version its properties were verified on, modulo ${equivalence}: their results do not carry over — naima verify ${
                group.map((c) => c.item.slug).join(" ")
              }`
              : `${model} could not be compared with the version its properties were verified on: ${result.output.trim().split("\n").slice(-5).join("\n  ")}`,
          )
          if (result.counterexample) ctx.out(`  what tells them apart: ${result.counterexample}`)
          continue
        }
        for (const c of group) {
          // The property, verifier and model path are the run's: carryBlockers found them unchanged.
          const record: RunRecord = {
            verifier: c.run.verifier,
            model: c.run.model,
            modelSha256: now,
            property: c.run.property,
            optionsSha256: itemOptionsHash(ctx, c.item),
            inputs: c.inputs,
            ...(toolVersion !== undefined ? { toolVersion } : {}),
            inputsSha256: digestOf(c.inputs, toolVersion),
            verdict: c.run.verdict,
            output:
              `carried over from ${ATTACHMENTS}/${c.from}, a run on an earlier version of ${model}: the two versions are equivalent modulo ${equivalence}`,
            ...(c.run.counterexample !== undefined ? { counterexample: c.run.counterexample } : {}),
            carried: {
              from: c.from,
              modelSha256: sha,
              equivalence,
              output: result.output,
              ...(result.details !== undefined ? { details: result.details } : {}),
            },
            at: ctx.now().toISOString(),
          }
          keepRun(ctx, c.item, record)
          ctx.out(
            `carried     ${
              label(c.item)
            }  ${c.item.meta.title}  (${c.run.verdict} on the earlier version, ${ATTACHMENTS}/${c.from}; equivalent modulo ${equivalence})`,
          )
        }
      }
      progress.overall(wanted.size, wanted.size, "versions")
    } finally {
      progress.end()
    }
    return failing ? 1 : 0
  },
}

const evidence: Check = {
  name: "property-evidence",
  says:
    "a property names a known verifier and an existing model; one that holds carries a run of its current property, verifier, model and options, on every file it reads as it is now and the tool's version as it is now",
  async run(ctx) {
    const out: Finding[] = []
    const problem = (item: Item, message: string) => out.push({ level: "problem", message: `${label(item)}: ${message}`, item })
    for (const item of properties(ctx)) {
      const { verifier, model } = item.meta
      if (typeof verifier === "string" && !verifierIds(ctx).includes(verifier)) problem(item, `verifier "${verifier}" is not loaded`)
      const path = typeof model === "string" ? modelPath(ctx.root, model) : null
      if (typeof model === "string" && !path) problem(item, `model ${model} is outside the project — model is a path from the project root`)
      const missing = missingFiles(ctx, item)
      if (missing.length) {
        // A run on a file that is gone says nothing either way: missing, never stale.
        const line = heldOnLine(ctx, item)
        if (line) {
          out.push({
            level: "note",
            item,
            message: `${label(item)}: ${missing.join("; ")} — waiting on ${line}, which holds them: verified there, until it lands`,
          })
        } else problem(item, `${missing.join("; ")} — it cannot be verified; ${retireHint(item)}`)
        continue
      }
      const loaded = loadRun(item)
      if (loaded && "problem" in loaded && !loaded.problem.startsWith("its run record")) problem(item, loaded.problem)
      if (item.meta.status !== "holds") continue
      if (loaded && "problem" in loaded && loaded.problem.startsWith("its run record")) {
        problem(item, `holds, but ${loaded.problem}`)
        continue
      }
      const run = loaded && "run" in loaded ? loaded.run : null
      if (!run) problem(item, "holds, but carries no run")
      else if (run.verdict !== "holds") problem(item, `holds, but its last run says ${run.verdict}`)
      else {
        const whys = [...staleness(ctx, item, run), ...(await toolStaleness(ctx, item, run, out))]
        const model = developing(ctx, item.meta["model"])
        for (const why of whys) {
          if (!model) problem(item, `${why} — run naima verify again`)
          else out.push({ level: "note", item, message: `${label(item)}: ${why} — ${label(model)} is in development, so this is informational` })
        }
      }
    }
    return out
  },
}

/**
 * Why `run` is not evidence for the property as `item` has it now: the
 * verdict speaks only for exactly what was run — the property, the adapter,
 * the model path and its contents, and the options. Empty when it is current.
 */
export function staleness(ctx: Context, item: Item, run: RunRecord): string[] {
  const out: string[] = []
  const { verifier, model, property } = item.meta
  if (run.property !== property) out.push(`holds for property ${JSON.stringify(run.property)}, not ${JSON.stringify(property)}`)
  if (run.verifier !== verifier) out.push(`holds by verifier ${JSON.stringify(run.verifier)}, not ${JSON.stringify(verifier)}`)
  const path = typeof model === "string" ? modelPath(ctx.root, model) : null
  if (run.model !== model) out.push(`holds on model ${run.model}, not ${String(model)}`)
  else if (path && existsSync(path) && !sameFile(ctx, verifierOfItem(ctx, item), path, run.modelSha256)) out.push("holds on a model that has changed since")
  if ((run.optionsSha256 ?? optionsHash({})) !== itemOptionsHash(ctx, item)) out.push("holds with other verifierOptions than it has now")
  if (run.inputs) {
    if (run.inputsSha256 !== digestOf(run.inputs, run.toolVersion)) out.push("its run record's digest does not match the inputs and tool version it lists")
    const changed = run.inputs.filter((i) => i.path !== run.model).filter((i) => {
      const abs = modelPath(ctx.root, i.path)
      return !abs || !existsSync(abs) || !sameFile(ctx, verifierOfItem(ctx, item), abs, i.sha256)
    })
    if (changed.length) out.push(`holds on inputs that have changed since: ${changed.map((i) => i.path).join(", ")}`)
  }
  return out
}

/**
 * What only the adapter can say about a run: whether the files the model reads
 * now are the ones it read, and whether the tool is the version that ran.
 * Asking may start the tool, so it runs in `check`, not in a write hook; an
 * adapter that cannot answer leaves a note.
 */
async function toolStaleness(ctx: Context, item: Item, run: RunRecord, findings: Finding[]): Promise<string[]> {
  const verifier = typeof item.meta["verifier"] === "string" ? verifierOf(ctx, item.meta["verifier"]) : undefined
  const path = typeof item.meta["model"] === "string" ? modelPath(ctx.root, item.meta["model"]) : null
  if (!verifier || !path || !existsSync(path) || typeof item.meta["property"] !== "string") return []
  const out: string[] = []
  const request = { model: path, property: item.meta["property"], options: optionsOf(item) }
  try {
    const now = await inputsOf(ctx, verifier, item, request)
    const was = (run.inputs ?? [{ path: run.model }]).map((i) => i.path)
    if (canonical(now) !== canonical(was)) out.push(`holds on inputs ${was.join(", ")}, but the model now reads ${now.join(", ")}`)
    if (verifier.version) {
      const version = await verifier.version(ctx)
      if (version !== run.toolVersion) {
        out.push(
          `holds by ${run.toolVersion === undefined ? "an unrecorded tool version" : `tool version ${JSON.stringify(run.toolVersion)}`}, not ${
            JSON.stringify(version)
          }`,
        )
      }
    }
  } catch (e) {
    findings.push({
      level: "note",
      item,
      message: `${label(item)}: verifier "${verifier.id}" could not say what the model reads or its version: ${e instanceof Error ? e.message : String(e)}`,
    })
  }
  return out
}

/** The trait of a type whose items are changes to the work: a bug, a todo, a feature, an archived one (the trackers plugin's). */
const CHANGE = "fixable"

/** The changes `item` proves: what it verifies or satisfies that is a change. */
const changesProved = (ctx: Context, item: Item): Item[] =>
  [...new Set([...linked(ctx, item, "verifies"), ...linked(ctx, item, "satisfies")])].filter((c) => hasTrait(ctx, c, CHANGE))

/** What a run's verdict speaks for, in one value: the digest over every input and the tool's version, or the model's alone in a run recorded before it. */
const readOn = (run: RunRecord): string => run.inputsSha256 ?? run.modelSha256

const failedFirst: Check = {
  name: "property-failed-first",
  says:
    "a property that holds and proves a change — it verifies or satisfies a bug, a todo or a feature — also carries a violated run of the same property, with its counterexample, on other inputs than those it holds on: the model before the change. A note, naming the property as its subject, so it can be waived with a reason",
  run(ctx) {
    const out: Finding[] = []
    for (const item of properties(ctx)) {
      if (item.meta.status !== "holds" || developing(ctx, item.meta["model"])) continue
      const changes = changesProved(ctx, item)
      const now = readRun(item)
      if (!changes.length || now?.verdict !== "holds") continue
      const red = runsOf(item).filter((k) =>
        k.run.verdict === "violated" && k.run.verifier === now.verifier && k.run.property === now.property && readOn(k.run) !== readOn(now)
      )
      if (red.some((k) => (k.run.counterexample ?? "").trim())) continue
      const subject = label(item)
      const what = red.length
        ? `its violated run on the model before the change (${red.map((k) => k.name).join(", ")}) kept no counterexample`
        : "no violated run of it on the model before the change is recorded"
      out.push({
        level: "note",
        item,
        subject,
        message: `${subject} holds and proves ${changes.map(label).join(", ")}, and ${what} — run naima verify on that model and keep its counterexample, ` +
          `or waive it with the reason: naima waive property-failed-first ${subject} --reason "<why>" --as <who>`,
      })
    }
    return out
  },
}

const WITNESSES = "witnesses"
const WITNESSED_BY = "witnessed-by"

const witnessed: Check = {
  name: "property-witnessed",
  says:
    "a property that holds and proves a change is backed by a witness property that holds — one linked to it by witnesses, showing the new behaviour is reachable, so the property does not hold only because the situation never arises. A note, naming the property as its subject, so it can be waived with a reason; a witnesses link with an item that is not a property at either end is noted too",
  run(ctx) {
    const out: Finding[] = []
    for (const item of properties(ctx)) {
      if (item.meta.status !== "holds" || developing(ctx, item.meta["model"])) continue
      const changes = changesProved(ctx, item)
      if (!changes.length) continue
      const witnesses = linked(ctx, item, WITNESSED_BY).filter((w) => w.type === TYPE)
      if (witnesses.some((w) => w.meta.status === "holds")) continue
      const subject = label(item)
      const what = witnesses.length
        ? `none of its witnesses holds: ${witnesses.map((w) => `${label(w)} [${w.meta.status}]`).join(", ")} — run naima verify on them`
        : `no witness property backs it — file one that shows the new behaviour is reachable and link it (naima link <witness> ${WITNESSES} ${item.slug})`
      out.push({
        level: "note",
        item,
        subject,
        message: `${subject} proves ${
          changes.map(label).join(", ")
        }, and ${what}, or waive it with the reason: naima waive property-witnessed ${subject} --reason "<why>" --as <who>`,
      })
    }
    for (const item of ctx.repo.items) {
      for (const l of storedLinks(item.meta)) {
        if (l.rel !== WITNESSES && l.rel !== WITNESSED_BY) continue
        const other = ctx.repo.byId.get(l.id)
        if (!other) continue
        const odd = [item, other].filter((i) => i.type !== TYPE)
        if (odd.length) {
          out.push({
            level: "note",
            item,
            message: `${label(item)} ${l.rel} ${label(other)}, and ${odd.map(label).join(" and ")} ${
              odd.length > 1 ? "are" : "is"
            } not a property: ${WITNESSES} links a witness property to the property it backs`,
          })
        }
      }
    }
    return out
  },
}

/** What a run was reached on: change any of them and the run no longer speaks for the property. */
const RUN_INPUTS = ["property", "model", "verifier", VERIFIER_OPTIONS.name] as const

const reopenOnChange: WriteHook = {
  name: "property-reopens-when-changed",
  says:
    "changing a property's property, model, verifier or verifierOptions sets its status back to open: the last run was reached on something else, and says nothing about it",
  beforeWrite(write) {
    const { item, before } = write
    if (write.kind !== "update" || item.type !== TYPE || !before) return
    if (RUN_INPUTS.some((f) => canonical(item.meta[f]) !== canonical(before[f]))) item.meta.status = "open"
  },
}

const holdsByVerifyOnly: WriteHook = {
  name: "holds-only-by-verify",
  says:
    "a property becomes holds only with a run that holds for exactly what it has now, as naima verify writes it; holds set by hand without one — naima set, naima new --set — is refused",
  beforeWrite(write, ctx) {
    const { item, before } = write
    if (write.kind === "move" || item.type !== TYPE || item.meta.status !== "holds" || before?.status === "holds") return
    const run = before ? readRun(item) : null // a new item has no attachments yet, so no run
    if (run?.verdict === "holds" && staleness(ctx, item, run).length === 0) return
    return `${label(item)}: holds is written by naima verify, with the run that proves it — run naima verify ${item.slug}`
  },
}

const leavesDevelopmentProved: WriteHook = {
  name: "leaves-development-proved",
  says:
    "a model leaves development (its models item becomes stable, or is created stable) only when at least one property is verified on it and every one holds on a run of exactly what it has now; refused otherwise, naming each property that does not",
  beforeWrite(write, ctx) {
    const { item, before } = write
    if (write.kind === "move" || item.type !== MODELS || item.meta.status !== STABLE || before?.status === STABLE) return
    const model = item.meta["model"]
    if (typeof model !== "string") return `${label(item)}: set model, the path of the model from the project root, before it leaves development`
    const ours = properties(ctx).filter((p) => sameModel(ctx, p.meta["model"], model))
    if (!ours.length) {
      return `${label(item)}: no property is verified on ${model}, so nothing shows it out of development — file its properties and verify them first`
    }
    const whys = ours.flatMap((p) => notCurrent(ctx, p))
    if (whys.length) return `${label(item)} cannot leave development: ${whys.join("; ")} — naima verify each, then set it stable again`
  },
}

// ── code from a model ─────────────────────────────────────────────────────────

/** Where naima-codegen is: a public tool that writes a model's state machine as code checked against it. */
export const CODEGEN = "https://github.com/naima-project/naima-codegen"

/** One line, when the project has a models item: that the code can be generated from a model, and where to read how. */
function codegenLine(ctx: Context): string[] {
  const models = ctx.repo.items.filter((i) => i.type === MODELS)
  if (!models.length) return []
  return [
    `This project has ${
      models.length === 1 ? "a model" : `${models.length} models`
    } (naima list ${MODELS}): the code of a state machine can be generated from it with naima-codegen (${CODEGEN}), in Rust, Python or TypeScript with Svelte, checked against the model — docs/guide/design-with-a-model.md, "Generate the code from the model"`,
  ]
}

/** In `naima summary` and `naima hello`: each property whose model or property file is gone, as missing, with retire offered. */
const missingSection: SummarySection = {
  name: "missing-model-files",
  hello: true,
  render: (ctx) => rendered(withMissingFiles(ctx).map(missingLine), (l) => l),
}

/** In `naima summary` and among `naima hello`'s offers, never as something that waits on the owner. */
const codegenSection: SummarySection = {
  name: "codegen",
  offers: (ctx) => rendered(codegenLine(ctx), (l) => l),
  render: (ctx) => rendered(codegenLine(ctx), (l) => l),
}
const codegenGuide: GuideSection = {
  name: "codegen",
  says: "when the project has a models item, one line: the code can be generated from the model with naima-codegen",
  render: (ctx) => rendered(codegenLine(ctx), (l) => l),
}

const modelDevelopment: Check = {
  name: "model-development",
  says:
    "every models item names one model, and no two name the same; a stable model whose property does not hold on a run of what it has now is noted, since it either needs verifying or is in development again",
  run(ctx) {
    const out: Finding[] = []
    const models = ctx.repo.items.filter((i) => i.type === MODELS)
    for (const [n, m] of models.entries()) {
      const model = m.meta["model"]
      if (typeof model !== "string") {
        out.push({ level: "problem", item: m, message: `${label(m)} names no model — naima set ${m.slug} model=<path from the project root>` })
        continue
      }
      const twin = models.slice(n + 1).find((o) => sameModel(ctx, o.meta["model"], model))
      if (twin) out.push({ level: "problem", item: m, message: `${label(m)} and ${label(twin)} name one model, ${model} — keep one` })
      if (m.meta.status !== STABLE) continue
      const whys = properties(ctx).filter((p) => sameModel(ctx, p.meta["model"], model)).flatMap((p) => notCurrent(ctx, p))
      if (whys.length) {
        out.push({
          level: "note",
          item: m,
          message: `${label(m)} is stable, and not every property of it holds now: ${
            whys.join("; ")
          } — naima verify them, or set ${m.slug} status=${DEVELOPMENT} while the model changes`,
        })
      }
    }
    return out
  },
}

/** A landing as the coordination plugin hands it to a landing report: declared here, since plugins never import each other. */
interface Landing {
  branch: string
  from: string
  to: string
  changed: string[]
}

/** The path a property's `model` names, from the project root with forward slashes; null for one outside it. */
const fromRoot = (ctx: Context, model: unknown): string | null => {
  const abs = typeof model === "string" ? modelPath(ctx.root, model) : null
  return abs ? relative(ctx.root, abs).split(sep).join("/") : null
}

const propertiesCurrent = {
  name: "properties-current",
  says:
    "the properties of what the landing changed — their model, a file their last run read, or the property itself — that do not hold on a run of what the branch has now, models in development left out: each one refuses the landing",
  blocks(ctx: Context, landing: Landing): string[] {
    const changed = new Set(landing.changed)
    const own = (p: Item): string => relative(ctx.root, p.dir).split(sep).join("/") + "/"
    const touched = properties(ctx).filter((p) => {
      if (developing(ctx, p.meta["model"])) return false
      const read = [fromRoot(ctx, p.meta["model"]), ...(readRun(p)?.inputs ?? []).map((i) => i.path)]
      return read.some((f) => f !== null && changed.has(f)) || landing.changed.some((f) => f.startsWith(own(p)))
    })
    return touched.flatMap((p) => notCurrent(ctx, p).map((why) => `${why} — naima verify ${p.slug}`))
  },
}

const allHold: Gate = {
  name: "properties",
  title: "Every property holds",
  says: "every property holds on a run of what the project has now, outside models in development",
  decides:
    "blocked by every properties item that is open, violated or in error, or that holds on a run its property, verifier, model, options or input files have changed since; a property of a model in development is owed instead. A property whose model or property file is missing blocks too, said as missing with naima retire offered, and is marked stuck: no long run can bring it current. A retired property is listed with its reason. Part of the full suite a release gate requires; the tool's version is checked by naima check.",
  inFullSuite: true,
  evaluate(ctx) {
    const behind = properties(ctx).filter((i) => notCurrent(ctx, i).length > 0)
    const all = withMissingFiles(ctx)
    // A property whose files exist only on an open development line arrives with that line: still blocking until it is
    // verified there, but neither stuck nor to be retired, and counted as arriving, not as work left.
    const lineOf = new Map(all.flatMap((m) => {
      const line = heldOnLine(ctx, m.item)
      return line ? [[m.item, line.replace(/^line\//, "")] as const] : []
    }))
    const gone = all.filter((m) => !lineOf.has(m.item))
    const stuck = gone.map((m) => m.item)
    const owed = behind.filter((i) => developing(ctx, i.meta["model"]) && !stuck.includes(i))
    const blocking = behind.filter((i) => !owed.includes(i))
    const reasons = gone.map((m) => `${label(m.item)}: ${m.missing.join("; ")} — ${retireHint(m.item)}`)
    const arriving = behind.filter((i) => lineOf.has(i))
    // Every property was part of this gate: one retired is shown with its reason, never dropped from sight.
    const retired = ctx.repo.items.filter((i) => isRetired(ctx, i) && i.meta["closedFrom"] === TYPE).map((i) => retiredSays(ctx, i))
    return {
      holds: blocking.length === 0,
      blocking,
      owed,
      ...(reasons.length ? { reasons, stuck } : {}),
      ...(arriving.length ? { arriving, arrivingOn: [...new Set(arriving.map((i) => lineOf.get(i)!))] } : {}),
      ...(retired.length ? { retired } : {}),
    }
  },
}

// ── a property's history, for the new UI ─────────────────────────────────────

/** A view of `naima ui`: the shape the `ui-views` point takes, declared here since plugins never import each other. */
interface UiView {
  name: string
  title: string
  says: string
  moments?: boolean
  screen?: boolean
  render(params: Record<string, string[]>, ctx: Context): { data: unknown; html: string; css?: string }
}

type Point = [number, number, string, string]
type Fail = [number, string, string]
interface Series {
  name: string
  label: string
  says: string
  unit?: string
  better: "higher" | "lower" | "neither"
  card: false
  points: Point[]
  fails: Fail[]
  at?: { value: number; commit: string; date: string; exact: boolean } | null
}

/** The longest end of a run's output a record carries, in lines. */
const HISTORY_LOG_LINES = 80

/** The trunk's commits, oldest first, and where a commit, or a time when the commit is not known, stands on it. */
function trunkPlacing(ctx: Context) {
  const split = (s: string | null) => (s ?? "").split("\n").filter(Boolean).map((l) => l.split(" ") as [string, string])
  const trunk = split(gitOrNull(ctx.root, "log", "--first-parent", "--reverse", "--format=%H %cI", "HEAD")).map(([commit, date]) => ({
    commit,
    date,
    t: Date.parse(date),
  }))
  const index = new Map(trunk.map((c, i) => [c.commit, i]))
  const reach = new Map(split(gitOrNull(ctx.root, "log", "--format=%H %cI", "HEAD")))
  const posAt = (t: number): number => {
    let lo = 0, hi = trunk.length - 1, r = 0
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      if (trunk[mid]!.t <= t) (r = mid), (lo = mid + 1)
      else hi = mid - 1
    }
    return r
  }
  const days: [number, string][] = []
  trunk.forEach((c, i) => {
    const d = c.date.slice(0, 10)
    if (days.at(-1)?.[1] !== d) days.push([i, d])
  })
  /** A run's place: its commit's when it names one the trunk reaches, else the trunk's commit at its time. */
  const place = (commit: string | undefined, at: string) => {
    if (commit && reach.has(commit)) {
      const date = reach.get(commit)!
      return { commit, date, pos: index.get(commit) ?? posAt(Date.parse(date)) }
    }
    const pos = posAt(Date.parse(at))
    return { commit: trunk[pos]?.commit ?? "", date: at, pos }
  }
  return { trunk, index, reach, place, days }
}

/** The states a run explored: the minimised LTS's when it built one, else the count lps2lts ended on. */
const statesOf = (run: RunRecord): number | null => {
  const lts = run.details?.["lts"] as { states?: unknown } | undefined
  if (lts && typeof lts.states === "number") return lts.states
  const n = run.counts?.["lps2lts"]
  return typeof n === "number" ? n : null
}

/** A property's history: its verdict, the states explored and the time taken at each run kept, placed on the trunk. */
export function propertyHistoryOf(ctx: Context, ref: string, at?: string, open?: string) {
  const item = ctx.repo.resolve(ref)
  if (item.type !== TYPE) throw new Error(`${label(item)} is not a property`)
  const { trunk, index, reach, place, days } = trunkPlacing(ctx)
  const kept = runsOf(item).map((k) => ({ k, p: place(k.run.commit, k.run.at) })).sort((a, b) => a.p.pos - b.p.pos || a.k.run.at.localeCompare(b.k.run.at))
  const mk = (name: string, lab: string, says: string, better: Series["better"], unit?: string): Series => ({
    name,
    label: lab,
    says,
    ...(unit ? { unit } : {}),
    better,
    card: false,
    points: [],
    fails: [],
  })
  const verdict = mk("verdict", "Verdict", "1 when the property held, 0 when it was violated; a run that reached no verdict is marked", "higher")
  const states = mk("states", "States", "the states the run explored", "lower")
  const time = mk("seconds", "Time", "the seconds the verifier took", "lower", "s")
  const runs: Record<string, { points: string[]; fails: string[] }> = {}
  for (const s of [verdict, states, time]) runs[s.name] = { points: [], fails: [] }
  const put = (s: Series, v: number | null, q: { pos: number; commit: string; date: string }, id: string) => {
    const day = q.date.slice(0, 10)
    if (v === null) (s.fails.push([q.pos, q.commit, day]), runs[s.name]!.fails.push(id))
    else (s.points.push([q.pos, v, q.commit, day]), runs[s.name]!.points.push(id))
  }
  for (const { k, p } of kept) {
    const v = k.run.verdict
    put(verdict, v === "holds" ? 1 : v === "violated" ? 0 : null, p, k.name)
    const n = statesOf(k.run)
    if (n !== null) put(states, n, p, k.name)
    if (typeof k.run.seconds === "number") put(time, k.run.seconds, p, k.name)
  }
  let moment: { pos: number; commit: string; date: string; onTrunk: boolean } | null = null
  if (at) {
    const date = reach.get(at) ?? gitOrNull(ctx.root, "log", "-1", "--format=%cI", at) ?? ""
    moment = { ...place(at, date), commit: at, date: date.slice(0, 10), onTrunk: index.has(at) }
    for (const s of [verdict, states, time]) {
      const before = s.points.filter((x) => x[0] <= moment!.pos).at(-1)
      s.at = before ? { value: before[1], commit: before[2], date: before[3], exact: before[2] === at } : null
    }
  }
  const last = kept.at(-1)?.p ?? null
  const shown = [verdict, ...[states, time].filter((s) => s.points.length)]
  const history = {
    item: `${item.type}/${item.slug}`,
    title: item.meta.title,
    kind: "property" as const,
    timeline: {
      n: trunk.length,
      head: trunk.at(-1)?.commit ?? "",
      days,
      lastRecord: last ? { ...last, date: last.date.slice(0, 10) } : null,
      moment,
      metrics: shown,
    },
    runs: Object.fromEntries(shown.map((s) => [s.name, runs[s.name]!])),
    ...(open !== undefined ? { record: propertyRecordOf(item, kept.map((x) => ({ ...x.k, commit: x.p.commit })), open) } : {}),
  }
  return history
}

/** The record of one run of a property, by its file's name in the item's attachments. */
function propertyRecordOf(item: Item, kept: (KeptRun & { commit: string })[], name: string) {
  const k = kept.find((x) => x.name === name)
  if (!k) return { run: name, found: false, rows: [], log: "" }
  const r = k.run
  const n = statesOf(r)
  const route = r.details?.["route"]
  const rows: { label: string; value: string; mono?: boolean }[] = [
    { label: "Verdict", value: r.verdict },
    { label: "Property", value: r.property, mono: true },
    { label: "Model", value: r.model, mono: true },
    { label: "Verifier", value: r.verifier + (r.toolVersion ? `, ${r.toolVersion}` : "") },
    ...(n !== null ? [{ label: "States", value: String(n) }] : []),
    ...(typeof r.seconds === "number" ? [{ label: "Took", value: `${r.seconds} s` }] : []),
    ...(typeof route === "string" ? [{ label: "Route", value: route }] : []),
    ...(r.host ? [{ label: "Host", value: r.host }] : []),
    ...(r.forced ? [{ label: "Run again because", value: r.forced }] : []),
    { label: "Run", value: `${item.type}/${item.slug}/${ATTACHMENTS}/${k.name}`, mono: true },
  ]
  return {
    run: k.name,
    found: true,
    commit: r.commit ?? k.commit,
    at: r.at,
    result: r.verdict,
    good: r.verdict === "holds",
    ...(r.carried
      ? { reused: { from: r.carried.from, how: `carried over from an earlier version of the model, found equivalent modulo ${r.carried.equivalence}` } }
      : {}),
    rows,
    log: r.output.split("\n").slice(-HISTORY_LOG_LINES - 1).join("\n").trimEnd(),
  }
}

/**
 * A property's value-against-time history, for the new UI: `item` names it; with `run=<file>` (a point's run) the
 * record of that run as well. It has no tab: the metrics screen and an item's page show it.
 */
export const propertyHistoryView: UiView = {
  name: "property-history",
  title: "Property history",
  says:
    "a property's verdict, the states explored and the time taken at every run kept, on the trunk's commit axis, each point naming its run: `?item=<id>` gives the history, `&run=<file>` also the record of that run — verdict, model, tool, states, time, the end of its output, or the earlier version's run it was carried over from",
  moments: true,
  screen: true,
  render(params, ctx) {
    const ref = params["item"]?.[0]
    if (!ref) throw new Error("property-history needs item=<id>")
    const data = propertyHistoryOf(ctx, ref, params["at"]?.[0], params["run"]?.[0])
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
    const rows = data.timeline.metrics.map((m) => `<tr><th>${esc(m.label)}</th><td>${m.points.length} points</td></tr>`).join("")
    return { data, html: `<h1>${esc(data.title)}</h1><table>${rows}</table>` }
  },
}

export default function verifier(): Plugin {
  // An acceptance contract that names a property asks here whether its result still speaks for the project (core/acceptance.ts).
  staleBy((ctx, proof) => {
    const run = proof.type === TYPE ? readRun(proof) : null
    return run ? staleness(ctx, proof, run) : []
  })
  return {
    name: "verifier",
    contract: CONTRACT,
    credits: [{
      name: "naima-codegen",
      homepage: CODEGEN_REPOSITORY,
      source: CODEGEN_REPOSITORY,
      authors: ["the Naima team"],
      license: "MIT",
      version: `commit ${CODEGEN_PIN.commit.slice(0, 12)}`,
    }],
    says: "properties checked by formal-methods tools, with each run attached as evidence",
    about:
      "A `properties` item names a `verifier` (an adapter any plugin can contribute), a `model` file (a path from the project root) and a `property` in the verifier's own language. " +
      "`naima verify` runs the adapter and attaches the run — verdict, output, the adapter's `details` of how it reached the verdict when it gives them, the model's sha256, and one digest over every file the run read (the model and what the adapter's `inputs` says it includes) and the tool's version (the adapter's `version`) — and the counterexample as its own file, then sets the status from the verdict. What the tool printed (the output, the counterexample, the details) is attached redacted: the project's root as `<root>`, a home-directory path, a machine or user name and an address as their placeholders. Every file is hashed by the content git commits: a text file's CRLF line endings are read as LF, so a run made on a Windows checkout with core.autocrlf is current on any other. " +
      "Each run also keeps the seconds the verifier took and the commit checked out; the new UI's `property-history` view draws a property's verdict, states and time at every run kept, on the trunk's commit axis, each point opening its run's record. " +
      "`--tool-args=<flags>` passes the tool flags the adapter declares in `toolArgs` as changing what it prints, never the verdict, and keeps them with the run, outside its identity. `--host <host>` runs the verifier in the checkout of a host the long-work plugin declares, through that host's Naima (`naima verify --emit --at <commit>`, which prints the run and writes nothing) on a checkout of this checkout's commit, sent there for the run, and attaches the run here, marked with the host, only when it was made on exactly what this checkout has. " +
      'A conclusive run (holds or violated) already recorded on the property with the same identity — verifier, model, property, `verifierOptions`, and the one digest over every input and the tool\'s version — is reused instead of repeated: `naima verify` says `reused` and names the run, and `--force "<reason>"` runs it again, keeping the reason with the new run. An error is never reused. Every run is kept, two made in the same instant included. A run records in `counts` the count each step that finished ended on (the states explored, the BES equations generated); the next run of the same property, model and `verifierOptions`, whatever the inputs now hold, reports that count as the estimated total of the step (`estimate: true` in its progress line, `~` in its text), which grows as the step passes it. ' +
      "A property that holds is evidence exactly as a passed test is: it can `verify` a bug and close it. A verdict is only as good as what it was reached on, so `naima check` fails when a property claims to hold and its property, verifier, model path, `verifierOptions`, model contents, any file it includes, the set of files it reads, or the tool's version have changed since the run. " +
      "A property that holds and proves a change — it verifies or satisfies a bug, a todo or a feature — is expected to carry a violated run of the same property, with its counterexample, on other inputs (`property-failed-first`), and to be backed by a witness property that holds, linked by `witnesses` (`property-witnessed`); both are notes that name the property, so either can be waived with its reason. " +
      "A `models` item marks a model, by its path in `model`, as in development: while it is, the staleness of its properties is a note rather than a problem and the two change checks ask nothing of them; it leaves development (status `stable`) only when every property verified on it holds on a run of exactly what it has now. " +
      `When the project has a \`models\` item, \`naima summary\`, \`naima hello\` and \`naima guide\` say once, in one line, that the code of a state machine can be generated from a model with naima-codegen (${CODEGEN}), checked against it. ` +
      "A refactoring of a model is proved by equivalence: `naima equivalent <model>` finds, in git, the earlier version each property's last run read, has the verifier compare it with the model as it is now modulo an equivalence (`--modulo`, the adapter's first by default), and, when the two are equivalent, records for each property a run that carries the earlier verdict over to the new version, marked `carried` with the run it came from, the earlier version's sha256 and the comparison's output; a later `naima verify` reuses it. Nothing carries over when the versions differ, when the equivalence does not preserve the property, or when anything besides the model changed — the property, its options, another input, the tool's version. " +
      "The shipped adapters are `example-regex`, a stand-in that shows the shape of a real one, and `naima-codegen`, which runs naima-codegen's checks on a codegen project: its `model` is the project's `codegen.toml`, the project its directory (or the one above, for `model/codegen.toml`) unless `verifierOptions.project` names it; `property` `refines` runs `naima-codegen check-refinement` (with `--no-model` when `verifierOptions.noModel` is true), which holds when every check of the generated machine against the model holds and is violated, the failing checks its counterexample, when one fails; `properties` runs `check-refinement --properties`, every property item of the codegen project on the refined systems, and the path of one of their `.mcf` files, the same run judged on that property alone; `verifierOptions.group`, a group or a list, limits the run to those groups, and `timeoutSeconds` ends it as unknown. A project naima-codegen refuses is an error run whose output begins `refused:`. Every file of the codegen project — model, policy, `codegen.toml`, properties, generated code — is an input, so a regeneration makes its runs stale; the version is the first line of `naima-codegen --version`, or, for a naima-codegen without one, the commit of the git checkout the program runs from, said to be the pinned commit (`e8a39d335136`, whose git object id is its checksum) or not. naima-codegen is found on PATH and is not installed by `naima tools`: missing, the run is an error whose output begins `tool missing:` and says how to install it from its repository at the pinned commit; the launcher lets `naima verify`, and no other command, start it. The opt-in `verifier-mcrl2` plugin contributes the mCRL2 adapter. " +
      "What formal work means is recorded for a person to read: a property's `says`, one sentence stating what must hold and of what, and its `glosses`, each part of its formula by its exact text (or a modality's or fixpoint's head, `[true*.expand]`, `nu X.`) paired with a plain phrase, in reading order, both set with `naima explain`, which refuses a part that is not in the formula; and a `refinements` item, recorded with `naima refine`, links a lower model to the upper one it refines, with the relation, the actions hidden or renamed, and one sentence saying what the lower guarantees. The Specs views serve them, and the UI shows them in place of the text it generates.",
    types: [
      {
        id: TYPE,
        dir: "properties",
        title: "Properties",
        says: "a property of the software, proven or refuted by a verifier",
        statuses: {
          open: { category: "open", says: "not yet verified" },
          holds: { category: "done", proves: true, says: "the last run on the current model holds" },
          violated: { category: "open", refutes: true, says: "the last run found a counterexample" },
          error: { category: "open", says: "the last run could not reach a verdict" },
        },
        initialStatus: "open",
        template,
      },
      {
        id: MODELS,
        dir: "models",
        title: "Models",
        says: "a model, or another artifact properties are verified on, named by its path in model: whether it is in development",
        statuses: {
          [DEVELOPMENT]: {
            category: "open",
            says:
              "changed across several landings: its properties' results are informational, their staleness a note, and the change checks ask nothing of them",
          },
          [STABLE]: { category: "done", says: "out of development: every property of the model held on a run of what it had when it left" },
        },
        initialStatus: DEVELOPMENT,
        template: modelTemplate,
      },
      {
        id: REFINEMENTS,
        dir: "refinements",
        title: "Refinements",
        says: "a link between two models: the lower one refines the upper by a relation, with what is hidden or renamed and what it guarantees",
        statuses: {
          recorded: { category: "done", says: "the link is recorded; its check is a property or the tool that generated the models" },
        },
        initialStatus: "recorded",
        template: refinementTemplate,
      },
    ],
    fields: [
      { name: "verifier", kind: "string", says: "the adapter that checks it", appliesTo: [TYPE] },
      { name: "model", kind: "string", says: "the model or specification file, from the project root, and inside it", appliesTo: [TYPE, MODELS] },
      { name: "property", kind: "string", says: "the property, in the verifier's own language", appliesTo: [TYPE] },
      { name: "lastRun", kind: "string", says: "the attachment holding the last run: a file name in the item's attachments/", appliesTo: [TYPE] },
      { name: "verifierOptions", kind: "object", says: "options handed to the verifier with the model and the property, as a JSON object", appliesTo: [TYPE] },
      {
        name: "says",
        kind: "string",
        says:
          "one sentence in plain words: for a property, what must hold and of what; for a refinement, what the lower model guarantees with respect to the upper",
        appliesTo: [TYPE, REFINEMENTS],
      },
      {
        name: "glosses",
        kind: "object",
        says:
          "the parts of the property's formula, each by its exact text, paired with a plain phrase, in reading order: a JSON object, written with naima explain",
        appliesTo: [TYPE],
      },
      {
        name: "runView",
        kind: "enum",
        says:
          "how a property's page in the UI draws its run (its counterexample or witness): unset, a list of steps when a run is recorded and nothing when none is",
        values: {
          sequence: "a sequence chart: each step a message from one agent to another",
          steps: "a numbered list of the steps, each by its action",
          none: "no run: the property simply holds or fails",
        },
        appliesTo: [TYPE],
      },
      { name: "lower", kind: "string", says: "the refining model, a path from the project root", appliesTo: [REFINEMENTS] },
      { name: "upper", kind: "string", says: "the model it refines, a path from the project root", appliesTo: [REFINEMENTS] },
      { name: "relation", kind: "string", says: "the relation the lower model is checked against the upper by", appliesTo: [REFINEMENTS] },
      { name: "hidden", kind: "strings", says: "the actions hidden before comparing", appliesTo: [REFINEMENTS] },
      { name: "renamed", kind: "object", says: "the actions renamed before comparing, from the lower model's name to the upper's", appliesTo: [REFINEMENTS] },
    ],
    points: [verifiersPoint],
    contributes: {
      verifiers: [exampleRegex, naimaCodegen],
      gates: [allHold],
      "landing-reports": [propertiesCurrent],
      summary: [codegenSection, missingSection],
      "ui-views": [
        propertyRunsView(TYPE),
        propertyHistoryView,
        verificationRunsView(TYPE),
        specsModelsView(TYPE),
        specsPropertiesView(TYPE),
        claimedPropertiesView,
      ],
    },
    // Its gate is there when a gates plugin is, its landing report when the coordination plugin is, its views when the ui plugin is:
    // without them, nothing lists either.
    optional: ["gates", "landing-reports", "ui-views"],
    relations: [
      { name: WITNESSES, inverse: WITNESSED_BY, says: "is a witness property, showing that the behaviour is reachable, for" },
      { name: WITNESSED_BY, inverse: WITNESSES, says: "is backed by the witness property" },
    ],
    checks: [evidence, failedFirst, witnessed, modelDevelopment],
    commands: [verify, verifiers, equivalent, explain, refine],
    guide: [codegenGuide],
    hooks: [reopenOnChange, holdsByVerifyOnly, leavesDevelopmentProved],
  }
}
