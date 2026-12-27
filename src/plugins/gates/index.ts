// Gates: named release or merge conditions, backed by items.
//
// A gate is the set of items that must be settled before something may
// happen. It is configured, never hard-coded, in this plugin's options in the
// project's naima-tracker/naima-data/naima.json:
//
//   "plugins": { "gates": { "options": { "gates": {
//     "v1": { "title": "First public release", "says": "…", "holdsOn": "code" } } } } }
//
// holdsOn "code"  (default) the gate waits for code, not for proof: an item
//                 that is fixed and owes only its proving gesture, and the
//                 gestures themselves, are owed but do not block — unless
//                 refuted: a failed test, a violated property, blocks.
// holdsOn "proof" every open item on the gate blocks it.
// due, version    a gate with a date is a milestone: `naima gates` and
//                 `naima queue` say the days left, a check warns once it is
//                 past its date and does not hold.
// coverage        the coverage lists it requires (coverage.ts): each entry
//                 with NO TEST blocks it.
// fullSuite       a release gate: it holds only when every gate that is part
//                 of the full suite (`inFullSuite`, such as every property
//                 current and every test suite passing) holds too.
// method          the method it follows, `<plugin>/<method>` (methods.ts): the
//                 method's steps are its sub-goals, closed in order by
//                 records, and it holds only once every step is closed.
// steps           its own steps, [{ name, title, exit }], written by
//                 `naima gate step add|remove`: sub-goals after the method's,
//                 closed the same way.
//
// `naima gate new|add|remove|show` declares a gate and puts items on it, so
// nobody edits naima.json by hand. An item whose type carries the `group`
// trait (an epic) stands on a gate for the items it groups (`has-part`).
//
// Any plugin may contribute gates through the contract; `naima gates` lists
// them all, whoever declared them.

import { existsSync, readFileSync } from "node:fs"
import { goalAlarmJob } from "./alarms.ts"
import { join } from "node:path"
import {
  alongside,
  bool,
  type Check,
  checkpointAfter,
  checkpointBlock,
  checkpointLines,
  code,
  type Command,
  commitTrackerPaths,
  type Context,
  contextAt,
  CONTRACT,
  type Contribution,
  currentBranch,
  DATA_FILE,
  DEFAULT_DATA,
  type Explanation,
  type ExtensionPoint,
  fieldValue,
  fieldValues,
  type Finding,
  gitOrNull,
  groupBy,
  hasFlag,
  hasTrait,
  isEvidenceType,
  isOpen,
  isRetired,
  type Item,
  label,
  linked,
  type Migration,
  type MilestonePlan,
  orderingPerson,
  owedLine,
  parse,
  planActive,
  planLine,
  planOf,
  type Plugin,
  posixRelative,
  READY,
  readyQueue,
  type ReadyRecord,
  readyRecord,
  recordsOnTip,
  refutes,
  rendered,
  runGit,
  saveMeta,
  sessionLine,
  setFields,
  setFieldValue,
  STATE_SAYS,
  str,
  type SummarySection,
  table,
  today,
  trunk,
  unaccepted,
  usageError,
  type WaitingEntry,
  waitingOn,
  type WaitingSource,
  type WaitsFor,
  writeJson,
} from "../../core/api.ts"
import { type CoverageConfig, coverageLines, coverageOf, coverageReasons, coverageUiView, COVERS, readCoverage, staleCovers } from "./coverage.ts"
import { closingOnLine, finished, fixedOnLine, followTrunk, goalBefore, goalOrder, goalsLanding, lineNotReady } from "./goals.ts"
import { dependenciesAcyclic, dependenciesWaitOnWork, GROUP, orderCommand, readyCommand, standsFor } from "./dependencies.ts"
import { planCommand, type PlanDeps, planUiView } from "./plan.ts"
import { checkpointsUiView } from "./checkpoint-view.ts"
import { CLOSES_STEP, findMethod, methodsPoint, type MethodStep, STEP_NAME, stepRecordsCheck, type StepState, stepsVerdict } from "./methods.ts"

export { type CoverageConfig, coverageOf, type CoverageRow } from "./coverage.ts"
export { type MethodDef, type MethodStep, type StepState } from "./methods.ts"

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

export interface GateResult {
  holds: boolean
  /** What stops the gate. */
  blocking: Item[]
  /** What is still owed but does not stop it. */
  owed: Item[]
  /**
   * Of the items it waits for, those already fixed on its open development line: they close on the trunk when the line lands, so
   * under holdsOn "code" they are owed, never blocking. Absent when none.
   */
  onLine?: Item[]
  /**
   * Of the items it waits for, the proofs whose models exist only on an open development line: they arrive with that line,
   * still blocking until verified there, and counted as arriving, never as work left. Absent when none.
   */
  arriving?: Item[]
  /** The goals of the lines the arriving proofs live on. */
  arrivingOn?: string[]
  /** How many items it waits for, done or not: what a goal's progress counts, on every screen (absent for a gate on no items). */
  items?: number
  /**
   * What the contracts agreed with the owner still lack on the items it counts as fixed, in words. While the project only
   * reports contracts (the contracts plugin's `mode`) they stop nothing; once it enforces, those items are blocking.
   */
  contracts?: string[]
  /** What stops it that is no item, in words: a number past its bound. */
  reasons?: string[]
  /** The recorded evidence it stands on, in words: a record, a suite's run. */
  backedBy?: string[]
  /** Blocking items no run can bring current, such as a property whose model file is gone: a long run is not due for them. */
  stuck?: Item[]
  /** The proofs it depended on that were retired, in words, each with its reason: shown so a retirement never hides a failing proof. */
  retired?: string[]
  /** For a gate with steps: the method it follows, if any, and each of its steps, the method's then its own, closed, next, or waiting for the one before. */
  method?: string
  steps?: StepState[]
}

/** A named release or merge condition, backed by items: what any plugin contributes to the `gates` point. */
export interface GateDef {
  name: string
  title: string
  says: string
  /** How `evaluate` decides: what blocks the gate and what is only owed. */
  decides?: string
  /** Declared by the project's configuration, not the program: the program's reference leaves it out. */
  configured?: boolean
  /** A milestone's date, YYYY-MM-DD: `naima gates` says the days left. */
  due?: string
  /** The version a milestone ships as. */
  version?: string
  /** Part of the project's full suite: a gate declared with `fullSuite`, a release gate, holds only when this one does too. */
  inFullSuite?: boolean
  /** The method it follows, `<plugin>/<method>`: `naima gate step` closes its steps. */
  method?: string
  /** Its own steps, after the method's: `naima gate step` closes them the same way. */
  ownSteps?: MethodStep[]
  /** The goals this one comes after, added to the order by version and due date. */
  after?: string[]
  /** The date its freeze starts, YYYY-MM-DD: until the goal is finished, no landing on the trunk closes a feature. */
  freeze?: string
  /** The goal that superseded it, by the owner's word: it counts as closed, holds, shows "superseded by ...", and raises no alarm. */
  supersededBy?: string
  /** Why it was superseded, in one line. */
  supersededBecause?: string
  /** May be async: a gate backed by an external tool awaits it. */
  evaluate(ctx: Context): GateResult | Promise<GateResult>
  /**
   * A milestone's progress, what its check plan counts (naima check-plan): its items, how many are done (closed, fixed, or
   * fixed on its line), and whether its version is already released. Only a gate the project configures has one.
   */
  progress?(ctx: Context): { items: number; closed: number; released: boolean; closedDates: string[] }
}

const blank = (s: unknown): boolean => typeof s !== "string" || !s.trim()

/** The point this plugin declares: every plugin's gates, `naima gates` lists them all. */
export const gatesPoint: ExtensionPoint<GateDef> = {
  id: "gates",
  says:
    "a named release or merge condition, backed by items: `title`, `says`, `decides`, `evaluate(ctx) → { holds, blocking, owed }`; `inFullSuite` makes it part of the full suite a release gate (`fullSuite`) requires",
  noun: "gate",
  stored: true,
  key: (g) => g.name,
  renamed: (g, name) => ({ ...g, name }),
  validate: (v) => {
    const g = v as Partial<GateDef> | null
    if (!g || typeof g !== "object") return "is not an object"
    if (typeof g.name !== "string" || typeof g.title !== "string") return "has no name or title"
    if (g.inFullSuite !== undefined && typeof g.inFullSuite !== "boolean") return "has an inFullSuite that is not true or false"
    return typeof g.evaluate === "function" ? null : "has no evaluate function"
  },
  gaps: (g) => [...(blank(g.says) ? ["does not say what it is for"] : []), ...(blank(g.decides) ? ["does not say how it decides"] : [])],
  // A gate the project configures is the project's, not the program's: it is not in the program's reference.
  configured: (g) => g.configured === true,
  document: (gates) => [
    "",
    "**Gates**, listed by `naima gates`",
    ...table(
      ["Gate", "Title", "What it is for", "How it decides", "In the full suite"],
      gates.map((g) => [code(g.name), g.title, g.says, g.decides ?? "", g.inFullSuite ? "yes" : ""]),
    ),
  ],
}

/** Every gate any loaded plugin contributes, by name. */
export const gatesOf = (ctx: Context): Contribution<GateDef>[] => ctx.registry.contributions("gates") as Contribution<GateDef>[]

export interface GateConfig {
  title: string
  says?: string
  holdsOn?: "code" | "proof"
  /** A milestone's date, YYYY-MM-DD. */
  due?: string
  /** The version a milestone ships as. */
  version?: string
  /** The coverage lists it requires: each entry with NO TEST blocks it. */
  coverage?: string[]
  /** A release gate: it holds only when every gate that is part of the full suite (`inFullSuite`) holds too. */
  fullSuite?: boolean
  /** The method it follows, `<plugin>/<method>`: its steps are sub-goals the gate waits for, in order. */
  method?: string
  /** Its own steps, in order, after the method's: sub-goals closed the same way. */
  steps?: MethodStep[]
  /** The goals it comes after, besides the order release gates take by version and dated gates by due date. */
  after?: string[]
  /** From this date, YYYY-MM-DD, while the goal is unfinished, no landing on the trunk closes a feature. */
  freeze?: string
  /** The goal that superseded this one (naima gate set --superseded-by), with why, the owner's yes, the day, and the items it moved there (their ids), so an undo can move them back. */
  supersededBy?: string
  supersededBecause?: string
  supersededConsent?: string
  supersededOn?: string
  supersededMoved?: string[]
}

const DATE = /^\d{4}-\d{2}-\d{2}$/
const isDate = (v: unknown): v is string => typeof v === "string" && DATE.test(v) && new Date(`${v}T00:00:00Z`).toISOString().slice(0, 10) === v
/** A gate's name: what items carry as `gate=<name>`. */
const GATE_NAME = /^[a-z0-9][a-z0-9._-]*$/

function readOptions(options: Record<string, unknown>): Record<string, GateConfig> {
  const lists = readCoverage(options)
  const gates = options["gates"] ?? {}
  if (!gates || typeof gates !== "object" || Array.isArray(gates)) throw new Error("gates: options.gates must be an object")
  for (const [name, g] of Object.entries(gates as Record<string, unknown>)) {
    const c = g as Partial<GateConfig> | null
    if (!c || typeof c.title !== "string") throw new Error(`gates: gate "${name}" needs a title`)
    if (c.holdsOn !== undefined && c.holdsOn !== "code" && c.holdsOn !== "proof") throw new Error(`gates: gate "${name}": holdsOn is "code" or "proof"`)
    if (c.says !== undefined && typeof c.says !== "string") throw new Error(`gates: gate "${name}": says is a sentence`)
    if (c.due !== undefined && !isDate(c.due)) throw new Error(`gates: gate "${name}": due is a date, YYYY-MM-DD, got ${JSON.stringify(c.due)}`)
    if (c.version !== undefined && (typeof c.version !== "string" || !c.version.trim())) throw new Error(`gates: gate "${name}": version is a non-empty string`)
    if (c.coverage !== undefined) {
      if (!Array.isArray(c.coverage) || !c.coverage.every((l) => typeof l === "string")) {
        throw new Error(`gates: gate "${name}": coverage is a list of list names`)
      }
      for (const l of c.coverage) if (!Object.hasOwn(lists, l)) throw new Error(`gates: gate "${name}": coverage names no list "${l}"`)
    }
    if (c.fullSuite !== undefined && typeof c.fullSuite !== "boolean") throw new Error(`gates: gate "${name}": fullSuite is true or false`)
    if (c.method !== undefined && (typeof c.method !== "string" || !/^[^/\s]+\/[^/\s]+$/.test(c.method))) {
      throw new Error(`gates: gate "${name}": method is <plugin>/<method>, got ${JSON.stringify(c.method)}`)
    }
    if (c.steps !== undefined) {
      if (!Array.isArray(c.steps)) throw new Error(`gates: gate "${name}": steps is a list of { name, title, exit }`)
      const seen = new Set<string>()
      for (const s of c.steps as Partial<MethodStep>[]) {
        if (!s || typeof s !== "object" || typeof s.name !== "string" || !STEP_NAME.test(s.name)) {
          throw new Error(`gates: gate "${name}": a step's name is lowercase letters, digits and dashes, got ${JSON.stringify(s?.name)}`)
        }
        if (typeof s.title !== "string" || !s.title.trim() || typeof s.exit !== "string" || !s.exit.trim()) {
          throw new Error(`gates: gate "${name}": step ${s.name} needs a title and an exit criterion`)
        }
        if (seen.has(s.name)) throw new Error(`gates: gate "${name}": names the step ${s.name} twice`)
        seen.add(s.name)
      }
    }
    if (c.after !== undefined) {
      if (!Array.isArray(c.after) || !c.after.every((g) => typeof g === "string")) throw new Error(`gates: gate "${name}": after is a list of gate names`)
      if (c.after.includes(name)) throw new Error(`gates: gate "${name}": a goal does not come after itself`)
    }
    if (c.freeze !== undefined && !isDate(c.freeze)) throw new Error(`gates: gate "${name}": freeze is a date, YYYY-MM-DD, got ${JSON.stringify(c.freeze)}`)
    if (c.supersededBy !== undefined) {
      if (typeof c.supersededBy !== "string" || !GATE_NAME.test(c.supersededBy)) throw new Error(`gates: gate "${name}": supersededBy is a gate name`)
      if (c.supersededBy === name) throw new Error(`gates: gate "${name}": a goal cannot be superseded by itself`)
      for (const k of ["supersededBecause", "supersededConsent"] as const) {
        if (typeof c[k] !== "string" || !c[k]!.trim()) throw new Error(`gates: gate "${name}": ${k} says why, on one line, once it is superseded`)
      }
      if (!isDate(c.supersededOn)) throw new Error(`gates: gate "${name}": supersededOn is a date, YYYY-MM-DD`)
      if (c.supersededMoved !== undefined && (!Array.isArray(c.supersededMoved) || !c.supersededMoved.every((i) => typeof i === "string"))) {
        throw new Error(`gates: gate "${name}": supersededMoved is a list of item ids`)
      }
    }
  }
  return gates as Record<string, GateConfig>
}

// The fields gates reads: its own, and the trackers' it cooperates through by name.
const GATE = { name: "gate", kind: "enum" } as const

/** The gates an item is on: one, several, or none. */
const onGates = (item: Item): string[] => fieldValues(item, GATE)
const FIXED_ON = { name: "fixedOn", kind: "date" } as const
const RUN_BY = { name: "runBy", kind: "enum" } as const
const HUMAN_BECAUSE = { name: "humanBecause", kind: "enum" } as const

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v)

/** Format 1 → 2: the project's gates, once a top-level key of naima.json, are this plugin's own options. */
export const moveGates: Migration = {
  from: 1,
  says: "the top-level gates key of naima.json moves to plugins.gates.options.gates",
  config({ gates, ...raw }) {
    if (gates === undefined || (isObject(gates) && !Object.keys(gates).length)) return raw
    const plugins = isObject(raw["plugins"]) ? raw["plugins"] : {}
    const entry = isObject(plugins["gates"]) ? plugins["gates"] : {}
    const options = isObject(entry["options"]) ? entry["options"] : {}
    return { ...raw, plugins: { ...plugins, gates: { ...entry, options: { ...options, gates } } } }
  },
}

/** Refuted, by its own status or by an item verifying it: evidence against it, which blocks under either rule. */
const refuted = (ctx: Context, item: Item): boolean => refutes(ctx, item) || linked(ctx, item, "verified-by").some((v) => refutes(ctx, v))

/** Fixed but unproven, or itself a proving gesture — and not refuted: owed, not blocking, under holdsOn "code". */
const owesOnlyProof = (ctx: Context, item: Item, onLine: ReadonlySet<string> = new Set()): boolean =>
  !refuted(ctx, item) && (fieldValue(item, FIXED_ON) !== undefined || onLine.has(item.meta.id) || isEvidenceType(ctx, item.type))

export { GROUP }

/** The status flag of an item not yet confirmed by the owner, such as a requirement an agent proposed: no gate counts it as a goal. */
export const PROPOSED = "proposed"

/**
 * The items a gate waits for — those on it, a group standing for its members — or, with no gate named, every gate's;
 * never one whose status is flagged proposed, which waits on the owner's confirmation, not on the work.
 */
export function gatedItems(ctx: Context, name?: string): Item[] {
  const on = ctx.repo.items.filter((i) => (name === undefined ? onGates(i).length > 0 : onGates(i).includes(name)))
  return [...new Set(on.flatMap((i) => standsFor(ctx, i)))].filter((i) => !hasFlag(ctx, i, PROPOSED))
}

/**
 * The items a goal waits for, as its open development line has them where the line's own records say so: those the trunk
 * gates on it, less those the line took off the goal, and those the line gave it (an item it made, or moved onto the goal),
 * each as the line's tip has it. A goal is then counted by the same items whichever checkout the data is, the trunk's or
 * the line's own.
 */
export function goalItems(ctx: Context, name: string): Item[] {
  const out = gatedItems(ctx, name)
  const records = recordsOnTip(ctx, `refs/heads/line/${name}`)
  // The groups the line's own records give members to: such a group stands for them, as the line's checkout reads it.
  const grouped = new Set([...records.values()].flatMap((r) => (r.item.meta.links ?? []).filter((l) => l.rel === "part-of").map((l) => l.id)))
  for (const [id, r] of records) {
    if (onGates(r.item).includes(name) && !hasFlag(ctx, r.item, PROPOSED)) {
      for (const m of standsFor(ctx, r.item)) {
        if (m === r.item && grouped.has(id) && hasTrait(ctx, m, GROUP)) continue
        if (!out.some((i) => i.meta.id === m.meta.id)) out.push(m)
      }
    } else {
      const at = out.findIndex((i) => i.meta.id === id)
      if (at >= 0) out.splice(at, 1)
    }
  }
  return out
}

const DAY = 86_400_000
/** Whole days from today to `due`: negative once it is past. */
export const daysLeft = (ctx: Context, due: string): number => Math.round((Date.parse(`${due}T00:00:00Z`) - Date.parse(`${today(ctx)}T00:00:00Z`)) / DAY)
const days = (n: number): string => `${n} day${n === 1 ? "" : "s"}`
/** A superseding goal as people name it: its version when it ships as one ("1.2"), else its name. */
const supersederName = (ctx: Context, name: string): string => ctx.registry.find<GateDef>("gates", name)?.value.version ?? name

/** A milestone's date and version, in words — "version 0.9; due 2026-02-01, 17 days left" — or "" for a gate with neither. */
export function timing(ctx: Context, g: Pick<GateDef, "due" | "version" | "supersededBy">): string {
  // A superseded goal is closed: the goal that replaced it is the only thing to say, never days overdue.
  if (g.supersededBy) return `superseded by ${supersederName(ctx, g.supersededBy)}`
  const parts: string[] = []
  if (g.version) parts.push(`version ${g.version}`)
  if (g.due) {
    const n = daysLeft(ctx, g.due)
    parts.push(`due ${g.due}, ${n > 0 ? `${days(n)} left` : n === 0 ? "today" : `${days(-n)} overdue`}`)
  }
  return parts.join("; ")
}

/**
 * The full suite, as a release gate asks for it: every gate that is part of it, each evaluated, what blocks it and
 * what it owes joined, each reason said with the gate it comes from.
 */
export async function fullSuite(ctx: Context): Promise<GateResult & { parts: string[] }> {
  const parts = gatesOf(ctx).map((c) => c.value).filter((g) => g.inFullSuite === true)
  const blocking: Item[] = []
  const owed: Item[] = []
  const reasons: string[] = []
  const backedBy: string[] = []
  const stuck: Item[] = []
  const retired: string[] = []
  const onLine: Item[] = []
  const arriving: Item[] = []
  const arrivingOn: string[] = []
  for (const g of parts) {
    const r = await g.evaluate(ctx)
    for (const i of r.stuck ?? []) if (!stuck.includes(i)) stuck.push(i)
    for (const w of r.retired ?? []) if (!retired.includes(w)) retired.push(w)
    for (const i of r.blocking) if (!blocking.includes(i)) blocking.push(i)
    for (const i of r.owed) if (!owed.includes(i) && !r.blocking.includes(i)) owed.push(i)
    for (const i of r.onLine ?? []) if (!onLine.includes(i)) onLine.push(i)
    for (const i of r.arriving ?? []) if (!arriving.includes(i)) arriving.push(i)
    for (const l of r.arrivingOn ?? []) if (!arrivingOn.includes(l)) arrivingOn.push(l)
    reasons.push(...(r.reasons ?? []).map((why) => `${g.name}: ${why}`))
    if (!r.holds && !r.blocking.length && !r.reasons?.length) reasons.push(`${g.name}: does not hold`)
    backedBy.push(...(r.backedBy ?? []))
  }
  return {
    holds: !blocking.length && !reasons.length,
    blocking,
    owed: owed.filter((i) => !blocking.includes(i)),
    ...(onLine.length ? { onLine: onLine.filter((i) => !blocking.includes(i)) } : {}),
    ...(arriving.length ? { arriving, arrivingOn } : {}),
    reasons,
    backedBy,
    ...(stuck.length ? { stuck } : {}),
    ...(retired.length ? { retired } : {}),
    parts: parts.map((g) => g.name),
  }
}

/** A release gate's own result joined with the full suite's: its blocking items, owed items and reasons added to the gate's. */
async function withFullSuite(ctx: Context, own: GateResult): Promise<GateResult> {
  const suite = await fullSuite(ctx)
  const blocking = [...own.blocking, ...suite.blocking.filter((i) => !own.blocking.includes(i))]
  const owed = [...own.owed, ...suite.owed].filter((i, n, all) => !blocking.includes(i) && all.indexOf(i) === n)
  const why = [...(own.reasons ?? []), ...(suite.reasons ?? [])]
  const stuck = [...(own.stuck ?? []), ...(suite.stuck ?? [])].filter((i, n, all) => all.indexOf(i) === n)
  const retired = [...(own.retired ?? []), ...(suite.retired ?? [])].filter((w, n, all) => all.indexOf(w) === n)
  const onLine = [...(own.onLine ?? []), ...(suite.onLine ?? [])].filter((i, n, all) => !blocking.includes(i) && all.indexOf(i) === n)
  const arriving = [...(own.arriving ?? []), ...(suite.arriving ?? [])].filter((i, n, all) => all.indexOf(i) === n)
  const arrivingOn = [...(own.arrivingOn ?? []), ...(suite.arrivingOn ?? [])].filter((l, n, all) => all.indexOf(l) === n)
  return {
    holds: own.holds && suite.holds,
    blocking,
    owed,
    ...(onLine.length ? { onLine } : {}),
    ...(arriving.length ? { arriving, arrivingOn } : {}),
    ...(why.length ? { reasons: why } : {}),
    ...(suite.backedBy?.length ? { backedBy: suite.backedBy } : {}),
    ...(stuck.length ? { stuck } : {}),
    ...(retired.length ? { retired } : {}),
    ...(own.method ? { method: own.method } : {}),
    ...(own.steps ? { steps: own.steps } : {}),
  }
}

/** A gate `naima hello` names as a goal, with its verdict: the one `naima gates` gives. */
interface Goal {
  gate: GateDef
  result: GateResult
}

/** At most this many items are named in a goal's line; past it, only their number. */
const NAMED_LEFT = 2

/** A goal's count, the one every view and sentence of the server gives (the UI's goalCount, ui/src/screens/home/count.ts, counts the same way). */
export interface GoalCount {
  /** The items it waits for, done or not. */
  items: number
  /** Of them, those neither left nor fixed on the line nor arriving with one... */
  done: number
  /** ...those still left: neither done, nor fixed on its line, nor arriving with a line. */
  left: number
  /** Those fixed on its open development line, counted done: they close on the trunk when the line lands. */
  fixed: number
  /** The proofs whose models exist only on an open line, counted done: they arrive with that line. */
  arriving: number
  /** Done out of items, rounded down, 99 at most until the goal is finished. */
  pct: number
}

type Counted = Pick<GateResult, "blocking" | "owed" | "onLine" | "arriving" | "items">

/** A goal's count from its result: items fixed on the line, and proofs arriving with one, are done and not left, whichever checkout the data is. */
export function goalCount(r: Counted, finished = false): GoalCount {
  const waiting = new Set([...r.blocking, ...r.owed])
  const items = Math.max(r.items ?? 0, waiting.size)
  const fixed = finished ? 0 : (r.onLine ?? []).filter((i) => waiting.has(i)).length
  const arriving = finished ? 0 : (r.arriving ?? []).filter((i) => waiting.has(i) && !(r.onLine ?? []).includes(i)).length
  const done = items - waiting.size + fixed + arriving
  const pct = finished ? 100 : items ? Math.min(99, Math.floor((done / items) * 100)) : 0
  return { items, done, left: items - done, fixed, arriving, pct }
}

/** "release 1.2": the goal of a line, as a sentence names it. */
const lineName = (ctx: Context, gate: string): string => {
  const t = ctx.registry.find<GateDef>("gates", gate)?.value.title ?? gate
  return t.charAt(0).toLowerCase() + t.slice(1)
}

/** ", 29 left, 234 fixed on the line, waiting for it to land, 57 proofs arrive with release 1.2": what a goal counts as done and not as left; "" when none. */
const waitingOnLine = (r: Counted & Pick<GateResult, "arrivingOn">, ctx?: Context): string => {
  if (!r.onLine?.length && !r.arriving?.length) return ""
  const c = goalCount(r)
  const parts = [
    ...(c.fixed ? [`${c.left ? `${c.left} left in all, ` : ""}${c.fixed} fixed on the line, waiting for it to land`] : []),
    ...(c.arriving
      ? [
        `${c.arriving} ${c.arriving === 1 ? "proof arrives" : "proofs arrive"} with ${
          (r.arrivingOn ?? []).map((g) => ctx ? lineName(ctx, g) : g).join(" and ") || "its line"
        }`,
      ]
      : []),
  ]
  return parts.length ? ` (${parts.join("; ")})` : ""
}

/** A goal's status in words: it holds, or what stops it — its last one or two items named, else how many. */
function goalStatus(r: GateResult, ctx: Context): string {
  if (r.holds) return "holds"
  const n = r.blocking.length
  if (!n) return `does not hold: ${(r.reasons ?? []).join("; ") || "no reason given"}`
  const first = r.blocking[0]!
  const items = `${n} item${n === 1 ? "" : "s"}`
  const step = r.steps?.find((s) => s.state === "next")
  const next = step ? `; next step ${step.index} of ${r.steps!.length}, ${step.name}` : ""
  return (n <= NAMED_LEFT ? `${items} left, next ${label(first)} (${first.meta.title})` : `blocked by ${items}`) + waitingOnLine(r, ctx) + next
}

/** A step of a gate's method in one line: ✓ closed and by what, → the next and what closes it, · waiting. */
const stepLine = (s: StepState): string =>
  s.state === "closed"
    ? `  ✓ step ${s.index} ${s.name}  ${s.title} — closed by ${s.closedBy.join(", ")}`
    : s.state === "next"
    ? `  → step ${s.index} ${s.name}  ${s.title} — next, closed when ${s.exit}`
    : `  · step ${s.index} ${s.name}  ${s.title} — waits for the step before`

/**
 * A version as a release compares it: no leading v, and its numbers padded with zeros to major.minor.patch, so that
 * 1.1, v1.1 and v1.1.0 are one version; a pre-release suffix is kept, so v1.1.0-rc.1 is not 1.1.
 */
export function versionKey(version: string): string {
  const m = /^v?(\d+(?:\.\d+)*)(.*)$/.exec(version.trim())
  if (!m) return version.trim()
  const nums = m[1]!.split(".").map(Number)
  while (nums.length < 3) nums.push(0)
  return nums.join(".") + m[2]
}

/** The tags of a repository, one per line, none when it is no repository. */
const tagsOf = (repo: string): string[] => (gitOrNull(repo, "tag", "--list") ?? "").split("\n").map((t) => t.trim()).filter(Boolean)

/**
 * The repositories a release is tagged in, by the name `naima gates` says them by: the project's own ("."), the
 * tracker's repository when it has one of its own ("tracker"), and the submodules the project declares as its own with
 * the gates plugin's option `releaseRepos` (their paths, such as a product kept as a submodule of the repository that
 * tracks it). A submodule that is another project's (a vendored dependency carrying its own v1.1.0) is not one.
 */
export function releaseRepos(ctx: Context): { name: string; path: string }[] {
  const out = [{ name: ".", path: ctx.root }]
  if (ctx.trackerGit !== ctx.root) out.push({ name: "tracker", path: ctx.trackerGit })
  const declared = ctx.config.plugins["gates"]?.options?.["releaseRepos"]
  for (const name of Array.isArray(declared) ? declared : []) {
    if (typeof name === "string" && existsSync(join(ctx.root, name, ".git"))) out.push({ name, path: join(ctx.root, name) })
  }
  return out
}

/** Where the tag of a version stands: the repositories (releaseRepos) whose tags carry it, by name; none when it is unreleased. */
export function releasedIn(ctx: Context, version: string): string[] {
  const key = versionKey(version)
  return releaseRepos(ctx).filter((r) => tagsOf(r.path).some((t) => versionKey(t) === key)).map((r) => r.name)
}

/** Every tag a release may be marked with, as version keys, from the project's own repositories (releaseRepos). */
export function releaseTags(ctx: Context): Set<string> {
  return new Set(releaseRepos(ctx).flatMap((r) => tagsOf(r.path)).map(versionKey))
}

/**
 * Where the project is going, as `naima hello` says it: the nearest gate(s) with a due date, and the next release
 * (a gate with a version), each in one line with its verdict. A gate past its date that holds is behind the project,
 * not ahead of it. Nothing when the project has no such gate.
 */
export async function goals(ctx: Context): Promise<string[]> {
  const ahead = (g: GateDef, r: GateResult): boolean => !(g.due && daysLeft(ctx, g.due) < 0 && r.holds)
  const all: Goal[] = []
  for (const { value: gate } of gatesOf(ctx)) if (gate.due || gate.version) all.push({ gate, result: await gate.evaluate(ctx) })
  // A release already tagged is behind the project too: its version names a tag in git.
  const tags = releaseTags(ctx)
  const released = (g: GateDef): boolean => (!!g.version && tags.has(versionKey(g.version))) || !!g.supersededBy
  const live = all.filter((g) => ahead(g.gate, g.result) && !released(g.gate))
  const byDate = (a: Goal, b: Goal): number => (a.gate.due ?? "9999-99-99").localeCompare(b.gate.due ?? "9999-99-99")
  const dated = live.filter((g) => g.gate.due).sort(byDate)
  const nearest = dated.filter((g) => g.gate.due === dated[0]?.gate.due).slice(0, 2)
  const release = live.filter((g) => g.gate.version).sort(byDate)[0]
  const line = (what: string, g: Goal): string => {
    const when = timing(ctx, g.gate)
    return `${what}: ${g.gate.name} — ${g.gate.title}${when ? ` (${when})` : ""}: ${goalStatus(g.result, ctx)}.`
  }
  const out = nearest.map((g) => line(g === release ? "Next goal, a release" : "Next goal", g))
  if (release && !nearest.includes(release)) out.push(line("Next release", release))
  return out
}

export function evaluateGate(ctx: Context, name: string, holdsOn: "code" | "proof"): GateResult {
  const on = goalItems(ctx, name)
  const open = on.filter((i) => isOpen(ctx, i))
  // An item fixed or proved on the gate's open development line (a Fixes: trailer, or its own record settled there) is waiting for
  // the line to land: the trunk's copy has no fixedOn yet, and reads open.
  const fixedThere = new Set(closingOnLine(ctx, name))
  // Only what the gate would count as fixed is asked for its contract: the rest blocks it already, or is not finished.
  const lacking = unaccepted(ctx, open.filter((i) => owesOnlyProof(ctx, i, fixedThere)))
  const held = new Set(lacking.filter((l) => l.mode === "enforce").map((l) => l.item))
  const blocking = holdsOn === "proof" ? open : open.filter((i) => held.has(i) || !owesOnlyProof(ctx, i, fixedThere))
  const owed = open.filter((i) => !blocking.includes(i))
  // Whether the data is the trunk's (its copy has no fixedOn yet) or the line's own checkout (the copy carries it), an item the line's
  // landings fix is fixed on the line.
  const onLine = open.filter((i) => fixedThere.has(i.meta.id) && !refuted(ctx, i))
  const retired = retiredUnder(ctx, on)
  const contracts = lacking.flatMap((l) => l.verdict.why.map((w) => `${label(l.item)}: its contract is ${STATE_SAYS[l.verdict.state]}: ${w}`))
  return {
    holds: blocking.length === 0,
    blocking,
    owed,
    items: on.length,
    ...(contracts.length ? { contracts } : {}),
    ...(onLine.length ? { onLine } : {}),
    ...(retired.length ? { retired } : {}),
  }
}

/**
 * What a gate depended on and was retired: an item on it, or a proof of one, archived by naima retire. Said with its
 * reason, so a retirement is seen where the gate is read and never quietly takes a failing proof off it.
 */
export function retiredUnder(ctx: Context, on: Item[]): string[] {
  const seen = new Set<Item>()
  for (const i of on) {
    if (isRetired(ctx, i)) seen.add(i)
    for (const p of linked(ctx, i, "verified-by")) if (isRetired(ctx, p)) seen.add(p)
  }
  return [...seen].map((i) => retiredSays(ctx, i))
}

/** Who can perform an item's proof: its own `runBy`, else that of an item verifying it. */
export function runByOf(ctx: Context, item: Item): string {
  const own = fieldValue(item, RUN_BY)
  if (own !== undefined) return own
  for (const v of linked(ctx, item, "verified-by")) {
    const theirs = fieldValue(v, RUN_BY)
    if (theirs !== undefined) return theirs
  }
  return ""
}

/** The item that proves `item`, such as the test whose run is due: the first one verifying it that is not itself, or null. */
export function proofOf(ctx: Context, item: Item): { ref: string; title: string } | null {
  const v = linked(ctx, item, "verified-by").find((x) => x !== item)
  return v ? { ref: label(v), title: v.meta.title } : null
}

function printGate(ctx: Context, gate: GateDef, r: GateResult, hands = false): void {
  const when = timing(ctx, gate)
  ctx.out(
    `${gate.name} — ${gate.title}${gate.inFullSuite ? " [in the full suite]" : ""}${when ? ` (${when})` : ""}: ${
      gate.supersededBy ? "SUPERSEDED" : r.holds ? "HOLDS" : `BLOCKED by ${r.blocking.length}`
    }${r.owed.length ? `, ${r.owed.length} owed` : ""}${waitingOnLine(r, ctx)}`,
  )
  const who = (i: Item) => (hands ? `  (${runByOf(ctx, i) || "unclassified"})` : "")
  for (const why of r.reasons ?? []) ctx.out(`  ✗ ${why}`)
  for (const why of r.contracts ?? []) ctx.out(`  ! ${why}`)
  for (const by of r.backedBy ?? []) ctx.out(`  ✓ backed by ${by}`)
  for (const r2 of r.retired ?? []) ctx.out(`  ! depended on ${r2}`)
  if (r.steps?.length) {
    const own = r.steps.filter((s) => s.own).length
    const from = [...(r.method ? [`method ${r.method}`] : []), ...(own ? [`${own} of its own`] : [])].join(", then ")
    ctx.out(`  steps (${from}): ${r.steps.filter((s) => s.state === "closed").length} of ${r.steps.length} closed`)
  }
  for (const s of r.steps ?? []) ctx.out(stepLine(s))
  for (const i of r.blocking) {
    ctx.out(
      `  ✗ ${label(i)}  ${i.meta.title}${who(i)}${
        r.arriving?.includes(i) ? `  (arrives with ${(r.arrivingOn ?? []).map((g) => lineName(ctx, g)).join(" and ")})` : ""
      }`,
    )
  }
  for (const i of r.owed) ctx.out(`  · ${label(i)}  ${i.meta.title}${who(i)}${r.onLine?.includes(i) ? "  (fixed on the line)" : ""}`)
}

/**
 * What a goal waits for, in words: each goal ordered before it that is not finished, with how many of that goal's items
 * are left to close. Empty when it waits for none.
 */
async function waitsLines(ctx: Context, def: GateDef): Promise<string[]> {
  const out: string[] = []
  for (const { value: b } of gatesOf(ctx)) {
    if (b.name === def.name || !goalBefore(ctx, b.name, def.name) || (await finished(ctx, b))) continue
    const left = goalCount(await b.evaluate(ctx)).left
    out.push(`  waits for ${b.title} (${b.name}): ${left ? `${left} to close` : "nothing left to close"}`)
  }
  return out
}

/** An item a gate waits for, as `naima gates --json` and the window give it. */
interface GateItemRow {
  ref: string
  title: string
  /** Whose hands its proof needs: its `runBy`, or "" when unclassified. */
  runBy: string
  /** The item that proves it, such as the test whose run is due; absent when none verifies it. */
  proof?: { ref: string; title: string }
}

/** A gate and whether it holds, as `naima gates --json` prints it and the gates view of naima ui shows it. */
interface GateRow {
  gate: string
  title: string
  /** Its version and due date in words, or "". */
  when: string
  holds: boolean
  reasons: string[]
  /** What the contracts agreed with the owner still lack on the items it counts as fixed; absent when none. */
  contracts?: string[]
  /** The recorded evidence it stands on. */
  backedBy: string[]
  /** What it depended on that was retired, each with its reason. */
  retired: string[]
  blocking: GateItemRow[]
  owed: GateItemRow[]
  /** The refs of the items fixed on its open development line, counted fixed and waiting for the line to land, never blocking; absent when none. */
  onLine?: string[]
  /** The refs of the proofs whose models exist only on an open development line: they arrive with it, counted done, never left; absent when none. */
  arriving?: string[]
  /** The goals of the lines those proofs live on. */
  arrivingOn?: string[]
  /** Its count, the one every screen and sentence gives: items, done, left, fixed on the line and percent (goalCount). */
  count: GoalCount
  /**
   * How many items it waits for, done or not; those neither blocking nor owed are done. The one count of a goal's
   * progress every screen shows (Home, Goals, Roadmap), so that none counts its own way.
   */
  items: number
  /** For a gate with steps: the method it follows, if any, and its steps in order, the method's then its own. */
  method?: string
  steps?: StepState[]
  /**
   * A milestone's check plan, while the project plans its heavy checks (naima check-plan): each planned point (half,
   * full, release) with the items it waits for, its state and its expected duration; what the river marks on the goal.
   */
  checks?: MilestonePlan
  /** Its goal: the version it ships as, its due date and freeze, the goals it says it comes after. */
  version?: string
  due?: string
  freeze?: string
  after?: string[]
  /** Every goal ordered before it, by after, version and due date: the goal order lines follow. */
  before: string[]
  /** Its goal is finished: its version released, or, with none, it holds and its due date has come; or it was superseded. */
  finished: boolean
  /** The goal that superseded it, when one did: it is finished, and its `when` says "superseded by <that goal>". */
  supersededBy?: string
  /** Where its release tag was found: the repositories whose tags carry its version (releaseRepos); absent when untagged. */
  releasedIn?: string[]
}

/** Whether a proof by these hands is a person's: a person's own hands, or the owner's. */
const byPerson = (runBy: string): boolean => runBy === "human" || runBy === "owner"

/**
 * What the gates know waits for an owner, the point `waiting` (core/waiting.ts): the owner gate's items, each asking
 * for a decision; then on every gate what is fixed and owes a proof by a person's hands; then what is open and run by
 * a person's hands.
 */
export const gatesWaiting: WaitingSource = {
  name: "gates",
  says:
    "the owner gate's items, each asking for a decision; on every gate, what is fixed and owes a proof by a person's hands, and what is open and run by a person's hands",
  async waiting(ctx) {
    // Only what each gate waits for is asked, not its whole row (gateRows): the counts, the checks planned and the order of
    // the goals take most of a row's time, and this list, which every page opens with, uses none of them.
    const gates = await Promise.all(gatesOf(ctx).map(async (g) => ({ gate: g.name, ...await g.value.evaluate(ctx) })))
    const owner = gates.find((g) => g.gate === "owner")
    const entry = (i: Item, why: WaitsFor): WaitingEntry => {
      const proof = proofOf(ctx, i)
      return { ref: label(i), title: i.meta.title, why, runBy: runByOf(ctx, i), ...(proof ? { proof } : {}) }
    }
    const person = (i: Item) => byPerson(runByOf(ctx, i))
    return [
      ...[...(owner?.blocking ?? []), ...(owner?.owed ?? [])].map((i) => entry(i, "owner")),
      ...gates.flatMap((g) => g.owed.filter(person).map((i) => entry(i, "proof"))),
      ...gates.flatMap((g) => g.blocking.filter(person).map((i) => entry(i, "owner"))),
    ]
  },
}

/** The gates named — every one when none is — each evaluated now: what `naima gates` prints and the gates view shows. */
/** A milestone's check plan for its row: only while the project plans its heavy checks, for one with items not yet released. */
function checksOf(ctx: Context, def: GateDef): { checks?: MilestonePlan } {
  if (!def.progress || !planActive(ctx)) return {}
  try {
    const p = def.progress(ctx)
    if (!p.items || p.released) return {}
    const tip = gitOrNull(ctx.root, "rev-parse", "HEAD") ?? undefined
    const plan = planOf(ctx, def.name, p.items, p.closed, { ...(tip ? { tip } : {}), closedDates: p.closedDates })
    return plan.points.length ? { checks: plan } : {}
  } catch {
    return {}
  }
}

export async function gateRows(ctx: Context, names: string[] = []): Promise<{ def: GateDef; result: GateResult; row: GateRow }[]> {
  const all = gatesOf(ctx).map((g) => g.name)
  let released: Set<string> | null = null
  const tags = (): Set<string> => (released ??= releaseTags(ctx))
  // As finished() judges it, on the verdict just made rather than a second evaluation.
  const isFinished = (def: GateDef, result: GateResult, tags: () => Set<string>): boolean =>
    !!def.supersededBy || (def.version ? tags().has(versionKey(def.version)) : result.holds && (!def.due || def.due <= today(ctx)))
  return await Promise.all((names.length ? names : all).map(async (name) => {
    const def = ctx.registry.find<GateDef>("gates", name)?.value
    if (!def) throw new Error(`no gate "${name}" — gates: ${all.join(", ") || "none configured"}`)
    const result = await def.evaluate(ctx)
    const item = (i: Item): GateItemRow => {
      const proof = proofOf(ctx, i)
      return { ref: label(i), title: i.meta.title, runBy: runByOf(ctx, i), ...(proof ? { proof } : {}) }
    }
    return {
      def,
      result,
      row: {
        gate: def.name,
        title: def.title,
        when: timing(ctx, def),
        holds: result.holds,
        reasons: result.reasons ?? [],
        ...(result.contracts?.length ? { contracts: result.contracts } : {}),
        backedBy: result.backedBy ?? [],
        retired: result.retired ?? [],
        blocking: result.blocking.map(item),
        owed: result.owed.map(item),
        ...(result.onLine?.length ? { onLine: result.onLine.map(label) } : {}),
        ...(result.arriving?.length ? { arriving: result.arriving.map(label), arrivingOn: result.arrivingOn ?? [] } : {}),
        count: goalCount(result, isFinished(def, result, tags)),
        items: Math.max(result.items ?? 0, result.blocking.length + result.owed.length),
        ...(result.method ? { method: result.method } : {}),
        ...(result.steps ? { steps: result.steps } : {}),
        ...(def.version ? { version: def.version } : {}),
        ...(def.due ? { due: def.due } : {}),
        ...(def.freeze ? { freeze: def.freeze } : {}),
        ...checksOf(ctx, def),
        ...(def.after?.length ? { after: def.after } : {}),
        before: all.filter((a) => goalBefore(ctx, a, def.name)),
        finished: isFinished(def, result, tags),
        ...(def.version && releasedIn(ctx, def.version).length ? { releasedIn: releasedIn(ctx, def.version) } : {}),
        ...(def.supersededBy ? { supersededBy: def.supersededBy } : {}),
      },
    }
  }))
}

/** What the plan reads of the gates and how it writes a gate's note and approval (plan.ts). */
const planDeps: PlanDeps = {
  async gate(ctx, name) {
    const def = ctx.registry.find<GateDef>("gates", name)?.value
    if (!def) return null
    const r = await def.evaluate(ctx)
    const opts = ctx.config.plugins["gates"]?.options?.["gates"] as Record<string, { fullSuite?: boolean }> | undefined
    return {
      title: def.title,
      ...(def.due ? { due: def.due } : {}),
      blocking: r.blocking,
      owed: r.owed,
      fullSuite: opts?.[name]?.fullSuite === true,
      holds: r.holds,
    }
  },
  names: (ctx) => gatesOf(ctx).map((g) => g.name),
  update: (ctx, name, changes) => updateGate(ctx, name, changes),
}

const gatesCommand: Command = {
  name: "gates",
  says: "every gate, whoever declared it, and whether it holds; --check exits 1 if one does not",
  enforces: "with --check, every listed gate holds: exit 1 if one does not",
  usage: "gates [name...] [--check] [--json]",
  options: [
    { name: "--check", says: "exit 1 when a listed gate does not hold" },
    {
      name: "--json",
      says:
        "print the gates as JSON: each one's name, title, timing, whether it holds, the items blocking it or owed, its steps, its version, due date, freeze and after, the goals ordered before it, whether its goal is finished, and a milestone's check plan (checks) while the project plans its heavy checks",
    },
  ],
  examples: ["gates", "gates first-public --check", "gates --json"],
  async run(args, ctx) {
    const p = parse(args, { check: { type: "boolean" }, json: { type: "boolean" } })
    const gates = await gateRows(ctx, p.positionals)
    if (bool(p, "json")) ctx.out(JSON.stringify(gates.map((g) => g.row), null, 2))
    else {
      for (const g of gates) {
        printGate(ctx, g.def, g.result)
        if (g.row.releasedIn) ctx.out(`  release tag ${g.def.version} found in ${g.row.releasedIn.map((r) => (r === "." ? "this repository" : r)).join(", ")}`)
        for (const l of await waitsLines(ctx, g.def)) ctx.out(l)
        if (g.row.checks) ctx.out(`  ${planLine(g.row.checks)}`)
      }
      for (const l of checkpointLines(ctx)) ctx.out(l)
      const owed = owedLine(ctx)
      if (owed) ctx.out(owed)
    }
    return bool(p, "check") && gates.some((g) => !g.result.holds) ? 1 : 0
  },
}

const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** The gates as a view of `naima ui`: the shape the `ui-views` point takes, declared here since plugins never import each other. */
/** The queue as a view of naima ui, a tab: every gate's open items, how many have no code yet and how many owe only proof. */
const queueUiView = {
  name: "queue",
  title: "Queue",
  says:
    "the open items on the gates, how many have no code yet and how many owe only proof, and by whose hands, every gate's together and each gate's; its data is `naima queue --json`",
  order: 2,
  render(_params: Record<string, string[]>, ctx: Context) {
    const d = queueData(ctx) as ReturnType<typeof queueRow> & { gates: ReturnType<typeof queueRow>[] }
    const row = (r: ReturnType<typeof queueRow>) =>
      `<tr><td>${esc(r.gate ?? "all gates")}</td><td>${r.open}</td><td>${r.noCode}</td><td>${r.proofOnly}</td></tr>`
    return {
      data: d,
      html: `<table><thead><tr>${["Gate", "Open", "No code yet", "Owing only proof"].map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${
        [d, ...d.gates].map(row).join("")
      }</tbody></table>`,
      css: "table{border-collapse:collapse}th,td{padding:2px 12px 2px 0;text-align:left}",
    }
  },
}

const gatesUiView = {
  name: "gates",
  title: "Gates",
  says:
    "every gate and whether it holds, with the items blocking it and those owing only proof, as `naima gates` reports them; its data is `naima gates --json`",
  order: 0,
  async render(_params: Record<string, string[]>, ctx: Context) {
    const rows = (await gateRows(ctx)).map((g) => g.row)
    const items = (what: string, list: GateItemRow[]) =>
      list.length
        ? `<details><summary>${list.length} ${what}</summary><ul>${
          list.map((i) => `<li><code>${esc(i.ref)}</code> ${esc(i.title)}${i.runBy ? ` <span class="by">(${esc(i.runBy)})</span>` : ""}</li>`).join("")
        }</ul></details>`
        : ""
    const html = rows.map((g) =>
      [
        `<h3>${esc(g.gate)} — ${esc(g.title)}</h3>`,
        `<p><strong class="${g.holds ? "holds" : "blocked"}">${g.holds ? "Holds" : `Blocked by ${g.blocking.length}`}</strong>${
          g.owed.length ? `, ${g.owed.length} owed` : ""
        }${g.when ? ` · ${esc(g.when)}` : ""}</p>`,
        ...(g.reasons.length ? [`<ul>${g.reasons.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>`] : []),
        ...(g.contracts?.length ? [`<p>Agreed with the owner and still missing:</p><ul>${g.contracts.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>`] : []),
        ...(g.backedBy.length ? [`<p>Backed by:</p><ul>${g.backedBy.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>`] : []),
        items("blocking", g.blocking),
        items("owing only proof", g.owed),
      ].join("\n")
    )
    return {
      data: rows,
      html: html.length ? html.join("\n") : "<p>No gate is configured: <code>naima gate new</code> declares one.</p>",
      css: ".holds{color:#1a7f37}.blocked{color:#cf222e}.by{opacity:.75}details{margin:0 0 6px}h3{margin:12px 0 4px;font-size:1em}",
    }
  },
}

/** What `queue --role` reads of a role another plugin contributes to the `roles` point. */
interface RoleView {
  title: string
  refuses: string[]
  queue(ctx: Context): Item[]
}

const KIND = { name: "kind", kind: "string" } as const

function roleQueue(ctx: Context, name: string, gate: string | undefined): number {
  if (!ctx.registry.points.has("roles")) throw new Error("no roles in this project: the roles plugin is not loaded")
  const found = ctx.registry.find<RoleView>("roles", name)
  if (!found) throw new Error(`no role "${name}" — roles: ${ctx.registry.contributions("roles").map((c) => c.name).join(", ")}`)
  const on = gate === undefined ? undefined : new Set(gatedItems(ctx, gate))
  const items = found.value.queue(ctx).filter((i) => !on || on.has(i))
  ctx.out(`${found.name} — ${found.value.title}${gate ? ` on ${gate}` : ""}: ${items.length} open`)
  ctx.out(`  refuses: ${found.value.refuses.join("; ")}`)
  for (const i of items) {
    const kind = fieldValue(i, KIND)
    ctx.out(`  ${label(i)}  ${i.meta.title}${kind ? `  (${kind})` : ""}`)
  }
  return 0
}

/** The ready queue, on a gate when one is named: the approved work in the order the coordinator starts it. */
function readyList(ctx: Context, gate: string | undefined): number {
  const on = gate === undefined ? undefined : new Set(gatedItems(ctx, gate))
  const items = readyQueue(ctx).filter((i) => !on || on.has(i))
  ctx.out(`ready for implementation${gate ? ` on ${gate}` : ""}: ${items.length}${items.length ? ", in the order they start" : ""}`)
  items.forEach((i, n) => {
    const r = readyRecord(i)
    const priority = fieldValue(i, { name: "priority", kind: "enum" })
    ctx.out(
      `  ${n + 1}. ${label(i)}  ${i.meta.title}  (${
        [r?.start ? "start now" : "queued", ...(priority ? [`priority ${priority}`] : []), `approved ${r?.on}${r?.meeting ? ` in ${r.meeting}` : ""}`].join(
          "; ",
        )
      })`,
    )
  })
  if (!items.length) ctx.out("  nothing approved waits: the close of a meeting fills it (naima meeting <meeting> --close)")
  return 0
}

/**
 * `naima start`: put open items on the ready queue to start now, on the word of the person who orders it (--by, else
 * the person at the keyboard): the coordinator starts them first whenever a worker slot is free. The item keeps the
 * meeting and decisions an earlier approval recorded; one already to start now is said and left as it is.
 */
const startCommand: Command = {
  name: "start",
  says:
    "put open items on the ready queue to start now, on the word of the person who orders it: the coordinator starts them first, whenever a worker slot is free",
  enforces:
    "only an open item is put on the queue, and only on a person's word: --by, else the person at the keyboard; an agent's own --by agent is refused. The item's ready record says the day, start: true, by whom and the consent; nothing else changes",
  usage: 'start <item>... [--by <who>] [--consent "<the yes, restated>"]',
  options: [
    { name: "--by", says: "the person who orders it, when not the one at the keyboard; kept in the ready record and in the item's history" },
    { name: "--consent", says: "their yes, restated; without it, the record says they started it themselves" },
  ],
  examples: ["start export-drops", 'start export-drops parse-dates --by Ada --consent "yes, start both now"'],
  run(args, ctx) {
    const p = parse(args, { by: { type: "string" }, consent: { type: "string" } })
    if (!p.positionals.length) throw usageError(this)
    const by = str(p, "by")?.trim() || orderingPerson(ctx)
    if (!by || by === "agent") {
      throw new Error("start puts work on the queue only on a person's word: name them with --by, or set NAIMA_PERSON or git's user.name")
    }
    const consent = str(p, "consent")?.trim() || `${by} started it`
    if (consent.includes("\n")) throw new Error("--consent takes the yes on one line")
    const items = p.positionals.map((r) => ctx.repo.resolve(r))
    for (const item of items) if (!isOpen(ctx, item)) throw new Error(`${label(item)} is not open: only open work is started`)
    for (const item of items) {
      const prev = readyRecord(item)
      if (prev?.start) {
        ctx.out(`${label(item)}: already on the ready queue to start now`)
        continue
      }
      const record: ReadyRecord & { by: string } = { ...(prev ?? {}), on: today(ctx), start: true, by, consent }
      setFieldValue(item, READY, record as unknown as Record<string, unknown>)
      saveMeta(ctx, item)
      ctx.out(`${label(item)}: on the ready queue to start now — the coordinator starts it when a worker slot is free`)
    }
    return 0
  },
}

/**
 * `naima queue --ready --order <item>...`: the owner's order of the ready queue. The items named take places 1, 2, ... in the
 * order named (their ready record's rank) and start before the rest; a ready item not named loses its rank. Only ready items.
 */
function orderReady(ctx: Context, refs: string[]): number {
  const items = refs.map((r) => ctx.repo.resolve(r))
  if (new Set(items).size !== items.length) throw new Error("--order names an item twice")
  for (const item of items) {
    if (!isOpen(ctx, item) || !readyRecord(item)) throw new Error(`${label(item)} is not on the ready queue: only ready work is ordered`)
  }
  const place = new Map(items.map((i, n) => [i, n + 1]))
  for (const item of ctx.repo.items) {
    const prev = readyRecord(item)
    if (!prev || !isOpen(ctx, item)) continue
    const rank = place.get(item)
    if (rank === prev.rank) continue
    const { rank: _old, ...without } = prev
    setFieldValue(item, READY, (rank === undefined ? without : { ...without, rank }) as unknown as Record<string, unknown>)
    saveMeta(ctx, item)
  }
  ctx.out(`ready queue ordered: ${items.map(label).join(", ")}`)
  return 0
}

/** The open items of a gate, or of every gate, by whose hands their proof needs. */
const handsOf = (ctx: Context, open: Item[]) =>
  groupBy(open, (i) => {
    const who = runByOf(ctx, i)
    return who === "agent" || who === "agent-hands" ? "agent" : who || "unclassified"
  })

/** One gate's queue, or every gate's together when none is named: its open items, how many have no code yet and how many owe only proof, and by whose hands. */
export function queueRow(ctx: Context, gate?: string) {
  const def = gate === undefined ? undefined : ctx.registry.find<GateDef>("gates", gate)?.value
  if (gate !== undefined && !def) throw new Error(`no gate "${gate}"`)
  const open = gatedItems(ctx, gate).filter((i) => isOpen(ctx, i))
  const by = handsOf(ctx, open)
  const noCode = open.filter((i) => !owesOnlyProof(ctx, i)).length
  return {
    gate: gate ?? null,
    when: def ? timing(ctx, def) : "",
    open: open.length,
    noCode,
    proofOnly: open.length - noCode,
    hands: Object.fromEntries(["agent", "human", "build", "unclassified"].map((b) => [b, by.get(b)?.length ?? 0])) as Record<string, number>,
  }
}

/** What `naima queue --json` prints: the gate's queue; with no gate named, every gate's together, then each gate's. */
export function queueData(ctx: Context, gate?: string) {
  return gate !== undefined ? queueRow(ctx, gate) : { ...queueRow(ctx), gates: gatesOf(ctx).map((g) => queueRow(ctx, g.name)) }
}

const queue: Command = {
  name: "queue",
  says:
    "open items on a gate, split by whose hands the proof needs; at its foot, the summary sections that stand beside the work, such as the metrics. With --role, one role's queue instead",
  enforces: "nothing: it prints derived state, never stored",
  usage: "queue [gate] [--human | --json] [--role <role>] | queue [gate] --ready | queue --ready --order <item>...",
  options: [
    { name: "--human", says: "also list the items that need a person or a build, with why" },
    {
      name: "--json",
      says:
        "print the queue as JSON: the gate's open items, how many have no code yet, how many owe only proof, and how many each kind of hands proves; with no gate named, every gate's together, then each gate's under gates",
    },
    {
      name: "--ready",
      says:
        "list the ready queue instead: the open items the owner approved at the close of a meeting, in the order they start — what the owner said to start now first, then by priority; with no gate named, a chat working on a development line (naima line use) sees its gate's",
    },
    {
      name: "--order",
      says:
        "with --ready: put the ready items named, in the order named, ahead of the rest of the queue, and drop the hand-given place of every ready item not named; the items are the positional arguments",
    },
    {
      name: "--role",
      says: "list one role's open items, most urgent first — on the gate, when one is named, else every open item: a role any loaded plugin contributes",
    },
  ],
  examples: [
    "queue",
    "queue first-public --human",
    "queue --role tester",
    "queue first-public --role implementer",
    "queue --ready",
    "queue --ready --order export-drops parse-dates",
  ],
  async run(args, ctx) {
    const p = parse(args, {
      human: { type: "boolean" },
      role: { type: "string" },
      ready: { type: "boolean" },
      order: { type: "boolean" },
      json: { type: "boolean" },
    })
    if (bool(p, "order")) {
      if (!bool(p, "ready") || !p.positionals.length || bool(p, "human") || bool(p, "json") || str(p, "role") !== undefined) throw usageError(this)
      return orderReady(ctx, p.positionals)
    }
    const gate = p.positionals[0]
    const role = str(p, "role")
    if (bool(p, "ready")) {
      if (role !== undefined || bool(p, "human") || bool(p, "json")) throw usageError(this)
      // A chat working on a development line sees the ready work of that line's gate.
      const line = gate === undefined ? sessionLine(ctx.root) : undefined
      if (typeof line === "string") ctx.out(`on line line/${line}`)
      return readyList(ctx, gate ?? line ?? undefined)
    }
    if (role !== undefined) {
      if (bool(p, "json")) throw usageError(this)
      return roleQueue(ctx, role, gate)
    }
    if (bool(p, "json")) {
      if (bool(p, "human")) throw usageError(this)
      ctx.out(JSON.stringify(queueData(ctx, gate), null, 2))
      return 0
    }
    const def = gate === undefined ? undefined : ctx.registry.find<GateDef>("gates", gate)?.value
    const when = def ? timing(ctx, def) : ""
    const open = gatedItems(ctx, gate).filter((i) => isOpen(ctx, i))
    const by = handsOf(ctx, open)
    const noCode = open.filter((i) => !owesOnlyProof(ctx, i)).length
    ctx.out(
      `${gate ?? "all gates"}${when ? ` (${when})` : ""}: ${open.length} open — ${
        ["agent", "human", "build", "unclassified"].map((b) => `${b} ${by.get(b)?.length ?? 0}`).join(", ")
      }`,
    )
    ctx.out(`  with no code yet: ${noCode}; owing only proof: ${open.length - noCode}`)
    if (bool(p, "human")) {
      for (const i of [...(by.get("human") ?? []), ...(by.get("build") ?? [])]) {
        const why = fieldValue(i, HUMAN_BECAUSE) ?? runByOf(ctx, i)
        ctx.out(`  ${label(i)}  ${i.meta.title}  (${why})`)
      }
    }
    // What waits on the person at the keyboard is counted once, by the one list (naima waiting), never here by hands.
    const mine = await waitingOn(ctx)
    ctx.out(`  waiting on you: ${mine.length}${mine.length ? " — naima waiting lists them" : ""}`)
    for (const l of await alongside(ctx)) ctx.out(l)
    return 0
  },
}

const gatedProofIsGated: Check = {
  name: "gated-proof-is-gated",
  says: "an open item that verifies an open gated item carries a gate itself",
  run(ctx) {
    const out: Finding[] = []
    for (const item of ctx.repo.items) {
      if (onGates(item).length || !isOpen(ctx, item)) continue
      for (const target of linked(ctx, item, "verifies")) {
        if (onGates(target).length && isOpen(ctx, target)) {
          out.push({ level: "problem", message: `${label(item)} verifies ${label(target)} (gate ${onGates(target).join(", ")}) but has no gate`, item })
        }
      }
    }
    return out
  },
}

/** The gates the project configures, as they stand in its naima.json. */
const DATA_PATH = (ctx: Context): string => join(ctx.trackerRoot, DATA_FILE)

/** Declare a gate in naima.json, validated as the next load will read it; refused when one by that name exists. */
function declareGate(ctx: Context, name: string, gate: GateConfig): void {
  if (!GATE_NAME.test(name)) {
    throw new Error(`a gate's name is lowercase letters, digits, dots, dashes and underscores, starting with a letter or digit: got ${JSON.stringify(name)}`)
  }
  if (ctx.registry.find("gates", name)) throw new Error(`a gate "${name}" already exists — naima gate show ${name}`)
  const raw = JSON.parse(readFileSync(DATA_PATH(ctx), "utf8")) as Record<string, unknown>
  const plugins = isObject(raw["plugins"]) ? raw["plugins"] : {}
  const entry = isObject(plugins["gates"]) ? plugins["gates"] : {}
  const options = isObject(entry["options"]) ? entry["options"] : {}
  const current = isObject(options["gates"]) ? options["gates"] : {}
  if (Object.hasOwn(current, name)) throw new Error(`a gate "${name}" already exists — naima gate show ${name}`)
  const next = { ...options, gates: { ...current, [name]: gate } }
  readOptions(next)
  writeJson(DATA_PATH(ctx), { ...raw, plugins: { ...plugins, gates: { ...entry, options: next } } })
}

/** Change a declared gate's fields in naima.json: each given value set, an empty one removed. */
function updateGate(ctx: Context, name: string, changes: Record<string, unknown>): void {
  const raw = JSON.parse(readFileSync(DATA_PATH(ctx), "utf8")) as Record<string, unknown>
  const plugins = isObject(raw["plugins"]) ? raw["plugins"] : {}
  const entry = isObject(plugins["gates"]) ? plugins["gates"] : {}
  const options = isObject(entry["options"]) ? entry["options"] : {}
  const current = isObject(options["gates"]) ? options["gates"] : {}
  const gate = current[name]
  if (!isObject(gate)) throw new Error(`gate ${name} is not declared in ${ctx.trackerDir}/${DATA_FILE}, so it cannot be changed here — a plugin declares it`)
  const next: Record<string, unknown> = { ...gate }
  for (const [key, value] of Object.entries(changes)) {
    if (value === "" || value === false) {
      if (key === "title") throw new Error("a gate keeps its title: give a new one")
      delete next[key]
    } else next[key] = value
  }
  const all = { ...options, gates: { ...current, [name]: next } }
  readOptions(all)
  writeJson(DATA_PATH(ctx), { ...raw, plugins: { ...plugins, gates: { ...entry, options: all } } })
}

const findGate = (ctx: Context, name: string | undefined): GateDef => {
  const gate = name === undefined ? undefined : ctx.registry.find<GateDef>("gates", name)?.value
  if (!gate) throw new Error(`no gate "${name}" — gates: ${gatesOf(ctx).map((g) => g.name).join(", ") || 'none yet: naima gate new <name> "<title>"'}`)
  return gate
}

/** The method `ref` names, as its qualified id, which a gate stores; refused when no loaded plugin contributes it. */
function methodId(ctx: Context, ref: string): string {
  const found = findMethod(ctx, ref.trim())
  if (found) return found.id
  const all = ctx.registry.points.has("methods") ? ctx.registry.contributions("methods").map((c) => c.id) : []
  throw new Error(`no method "${ref}" — methods: ${all.join(", ") || "none: a stance declares one under contributes.methods"}`)
}

/** Each step the gate has, the method's then its own, with its state; refused for a gate with none. */
function gateSteps(ctx: Context, gate: GateDef): { steps: StepState[]; reasons: string[]; method?: string } {
  if (gate.method === undefined && !gate.ownSteps?.length) {
    throw new Error(
      `gate ${gate.name} has no steps — naima gate set ${gate.name} --method <stance>/<method>, or naima gate step add ${gate.name} <step> "<title>" --exit "<exit>"`,
    )
  }
  return stepsVerdict(ctx, gate.name, { ...(gate.method !== undefined ? { method: gate.method } : {}), steps: gate.ownSteps ?? [] })
}

/**
 * Close a step of a gate, of its method or its own: `by`, a settled item recording that the step's exit criterion holds,
 * gets closesStep=<gate>/<step>. Refused while the step before is not closed, or while `by` is still open.
 */
async function closeStep(ctx: Context, gate: GateDef, step: string, record: string): Promise<number> {
  const r = gateSteps(ctx, gate)
  if (gate.method !== undefined && !r.method) throw new Error(r.reasons[0])
  const s = r.steps.find((x) => x.name === step)
  if (!s) throw new Error(`gate ${gate.name} has no step "${step}" — steps: ${r.steps.map((x) => x.name).join(", ")}`)
  if (s.state === "closed") throw new Error(`step ${step} of gate ${gate.name} is already closed by ${s.closedBy.join(", ")}`)
  if (s.state === "waiting") {
    const next = r.steps.find((x) => x.state === "next")!
    throw new Error(`step ${step} of gate ${gate.name} waits for step ${next.index}, ${next.name}, closed when ${next.exit} — close that first`)
  }
  const by = ctx.repo.resolve(record)
  if (isOpen(ctx, by)) {
    throw new Error(`${label(by)} is still open (${by.meta.status}): a step closes on a settled record, such as a settled decision — settle it first`)
  }
  const ref = `${gate.name}/${step}`
  const had = fieldValue(by, CLOSES_STEP) ?? []
  setFields(ctx, by, [[CLOSES_STEP.name, JSON.stringify([...had.filter((x) => x !== ref), ref])]])
  const following = gateSteps(ctx, gate).steps.find((x) => x.state === "next")
  ctx.out(
    `gate ${gate.name}: step ${s.index} of ${r.steps.length}, ${step}, closed by ${label(by)}${
      following ? ` — next: ${following.name} (${following.title}), closed when ${following.exit}` : " — every step of the gate is closed"
    }`,
  )
  // In checkpoint mode a step closing is a checkpoint: the owed checks run now, and a failure blocks the gate.
  await checkpointAfter(ctx, gate.name)
  return 0
}

/**
 * Reopen a closed step whose exit turns out not to hold: every record that names it loses the name, with the reason
 * written as a note on that record, so the close and its undoing are both on the record. Later steps wait again, since a
 * step is closed only when every step before it is.
 */
function reopenStep(ctx: Context, gate: GateDef, step: string, reason: string): number {
  const r = gateSteps(ctx, gate)
  const s = r.steps.find((x) => x.name === step)
  if (!s) throw new Error(`gate ${gate.name} has no step "${step}" — steps: ${r.steps.map((x) => x.name).join(", ")}`)
  if (s.state !== "closed") throw new Error(`step ${step} of gate ${gate.name} is not closed (${s.state}): there is nothing to reopen`)
  if (!reason.trim() || reason.includes("\n")) throw new Error("--reason is one line: what the exit turned out to lack")
  const ref = `${gate.name}/${step}`
  const records = ctx.repo.items.filter((i) => (fieldValue(i, CLOSES_STEP) ?? []).includes(ref))
  const note = ctx.registry.commands.get("note")
  for (const rec of records) {
    const rest = (fieldValue(rec, CLOSES_STEP) ?? []).filter((x) => x !== ref)
    setFields(ctx, rec, [[CLOSES_STEP.name, rest.length ? JSON.stringify(rest) : ""]])
    note?.run([
      label(rec),
      `Step ${step} of gate ${gate.name} reopened: ${reason.trim()}`,
      "--by",
      gitOrNull(ctx.root, "config", "user.name")?.trim() || "naima gate step",
    ], ctx)
  }
  const after = gateSteps(ctx, gate).steps.find((x) => x.state === "next")
  ctx.out(`gate ${gate.name}: step ${s.index}, ${step}, reopened (${reason.trim()})${after ? ` — next: ${after.name}, closed when ${after.exit}` : ""}`)
  return 0
}

/**
 * Add a step of the gate's own, after the method's steps: last, right after `after` (one of its own steps, or the
 * method's last), or first of its own. Its name is refused when the gate already has a step by that name.
 */
function addStep(ctx: Context, gate: GateDef, step: MethodStep, place: { after?: string; first?: boolean }): number {
  if (!STEP_NAME.test(step.name)) throw new Error(`a step's name is lowercase letters, digits and dashes: got ${JSON.stringify(step.name)}`)
  if (!step.title.trim() || !step.exit.trim()) throw usageError(gateCommand)
  const own = gate.ownSteps ?? []
  const fromMethod = gate.method !== undefined ? (findMethod(ctx, gate.method)?.method.steps ?? []) : []
  if ([...fromMethod, ...own].some((s) => s.name === step.name)) throw new Error(`gate ${gate.name} already has a step ${step.name}`)
  let at = own.length
  if (place.first) at = 0
  else if (place.after !== undefined) {
    const i = own.findIndex((s) => s.name === place.after)
    if (i >= 0) at = i + 1
    else if (fromMethod.at(-1)?.name === place.after) at = 0
    else if (fromMethod.some((s) => s.name === place.after)) {
      throw new Error(`a gate's own steps come after its method's: ${place.after} is not the method's last step, ${fromMethod.at(-1)?.name}`)
    } else throw new Error(`gate ${gate.name} has no step "${place.after}" — steps: ${[...fromMethod, ...own].map((s) => s.name).join(", ") || "none"}`)
  }
  const next = [...own.slice(0, at), { name: step.name, title: step.title.trim(), exit: step.exit.trim() }, ...own.slice(at)]
  updateGate(ctx, gate.name, { steps: next })
  const index = fromMethod.length + at + 1
  ctx.out(`gate ${gate.name}: step ${index} of ${fromMethod.length + next.length}, ${step.name} (${step.title.trim()}), closed when ${step.exit.trim()}`)
  return 0
}

/** Remove a step of the gate's own; refused while a record names it, since its closing would be lost silently. */
function removeStep(ctx: Context, gate: GateDef, step: string): number {
  const own = gate.ownSteps ?? []
  if (!own.some((s) => s.name === step)) {
    const inMethod = gate.method !== undefined && findMethod(ctx, gate.method)?.method.steps.some((s) => s.name === step)
    throw new Error(
      inMethod
        ? `step ${step} of gate ${gate.name} is its method's, not its own: naima gate set ${gate.name} --method "" leaves the method`
        : `gate ${gate.name} has no step of its own "${step}" — its own: ${own.map((s) => s.name).join(", ") || "none"}`,
    )
  }
  const records = ctx.repo.items.filter((i) => (fieldValue(i, CLOSES_STEP) ?? []).includes(`${gate.name}/${step}`))
  if (records.length) {
    throw new Error(`step ${step} of gate ${gate.name} is named by ${records.map(label).join(", ")} (closesStep) — take ${gate.name}/${step} off it first`)
  }
  const next = own.filter((s) => s.name !== step)
  updateGate(ctx, gate.name, { steps: next.length ? next : "" })
  ctx.out(`gate ${gate.name}: step ${step} removed`)
  return 0
}

/**
 * `gate set <gate> --superseded-by <other> --reason --consent`: the owner closes a goal as superseded by another. The goal
 * is closed (it holds, says "superseded by <other>", raises no alarm), and every open item still on it moves to the other,
 * said one by one; the day, the reason and the owner's yes are kept in naima.json, with the items moved, so that
 * `--superseded-by ""` undoes it: the goal is a goal again and what moved goes back.
 */
function supersede(ctx: Context, name: string, by: string, reasonArg: string | undefined, consentArg: string | undefined): number {
  const gate = findGate(ctx, name)
  const declared = JSON.parse(readFileSync(DATA_PATH(ctx), "utf8")) as { plugins?: { gates?: { options?: { gates?: Record<string, GateConfig> } } } }
  const config = declared.plugins?.gates?.options?.gates?.[name]
  if (by === "") {
    if (!gate.supersededBy || !config) throw new Error(`gate ${name} is not superseded: nothing to undo`)
    const other = gate.supersededBy
    const back: Item[] = []
    for (const id of config.supersededMoved ?? []) {
      const item = ctx.repo.byId.get(id)
      if (item && isOpen(ctx, item) && onGates(item).includes(other)) back.push(item)
    }
    updateGate(ctx, name, { supersededBy: "", supersededBecause: "", supersededConsent: "", supersededOn: "", supersededMoved: "" })
    for (const item of back) {
      setFields(ctx, item, [[GATE.name, [...onGates(item).filter((g) => g !== other), name].join(",")]])
      ctx.out(`${label(item)}: back from gate ${other} to gate ${name}`)
    }
    ctx.out(`gate ${name}: no longer superseded by ${other}; it is a goal again`)
    return 0
  }
  const oneLine = (flag: string, v: string | undefined, what: string): string => {
    const t = v?.trim()
    if (!t) throw new Error(`--${flag} is required: ${what}`)
    if (t.includes("\n")) throw new Error(`--${flag} takes ${what}, on one line`)
    return t
  }
  const reason = oneLine("reason", reasonArg, "why another goal replaces it")
  const consent = oneLine("consent", consentArg, "the owner's yes, restated — a goal is superseded only on the owner's word")
  if (gate.supersededBy) throw new Error(`gate ${name} is already superseded by ${gate.supersededBy}: undo it first with --superseded-by ""`)
  if (by === name) throw new Error(`gate ${name} cannot be superseded by itself`)
  const other = findGate(ctx, by)
  if (other.supersededBy) throw new Error(`gate ${by} is itself superseded by ${other.supersededBy}: name that one`)
  const moving = ctx.repo.items.filter((i) => isOpen(ctx, i) && onGates(i).includes(name))
  updateGate(ctx, name, {
    supersededBy: by,
    supersededBecause: reason,
    supersededConsent: consent,
    supersededOn: today(ctx),
    supersededMoved: moving.filter((i) => !onGates(i).includes(by)).map((i) => i.meta.id),
  })
  for (const item of moving) {
    const on = onGates(item)
    if (on.includes(by)) ctx.out(`${label(item)}: already on gate ${by}; left alone`)
    else {
      setFields(ctx, item, [[GATE.name, [...on.filter((g) => g !== name), by].join(",")]])
      ctx.out(`${label(item)}: moved from gate ${name} to gate ${by}`)
    }
  }
  ctx.out(`gate ${name}: superseded by ${by} on ${today(ctx)}: ${reason} (${moving.length} open item${moving.length === 1 ? "" : "s"} on it)`)
  return 0
}

const gateWrites: Command = {
  name: "gate",
  says:
    "declare a gate — a milestone, with a date and a version, or one that follows a stance's method — put items on it or take them off, add steps of its own, close its steps, close it as superseded by another, and show one; writes go to naima.json and to the items, validated, through the write hooks",
  enforces:
    "writes to naima.json and to the items are validated and pass the write hooks; gate new, set and step on the trunk of a project whose tracker shares its repository commit naima.json at once, with the trailer naima plugin set gives, when it is the only tracker file changed",
  usage:
    'gate new <name> "<title>" [--says <s>] [--due YYYY-MM-DD] [--version <v>] [--holds-on code|proof] [--coverage <list>,...] [--full-suite] [--method <stance>/<method>] | gate set <name> [--title <t>] [--says <s>] [--due YYYY-MM-DD] [--version <v>] [--holds-on code|proof] [--coverage <list>,...] [--full-suite | --no-full-suite] [--method <stance>/<method>] [--after <gate>,...] [--freeze YYYY-MM-DD] | gate set <name> --superseded-by <gate> --reason "<why>" --consent "<the owner\'s yes, restated>" | gate set <name> --superseded-by "" | gate add <gate> <item>... | gate remove <gate> <item>... | gate step <gate> <step> --by <item> | gate step <gate> <step> --reopen --reason "<why>" | gate step add <gate> <step> "<title>" --exit <exit> [--after <step> | --first] | gate step remove <gate> <step> | gate show <gate> [--line]',
  options: [
    { name: "--title", says: "gate set: its new title" },
    { name: "--says", says: "gate new and set: what the gate is for, in one sentence" },
    { name: "--due", says: 'gate new and set: the date it is due, YYYY-MM-DD, which makes it a milestone; with set, "" takes the date off' },
    { name: "--version", says: 'gate new and set: the version it ships as; with set, "" takes it off' },
    { name: "--holds-on", says: 'gate new and set: "code" (the default) waits for code and lets proof be owed; "proof" waits for every proof too' },
    {
      name: "--coverage",
      says: 'gate new and set: the coverage lists it requires, comma-separated: each entry with NO TEST blocks it; with set, "" takes them off',
    },
    {
      name: "--full-suite",
      says:
        "gate new and set: a release gate, which holds only when every gate that is part of the full suite holds too: every property current, every test suite passing",
    },
    { name: "--no-full-suite", says: "gate set: no longer a release gate that waits for the full suite" },
    {
      name: "--method",
      says:
        'gate new and set: the method the gate follows, as <stance>/<method> or <plugin>/<method>: its steps become sub-goals the gate waits for, closed in order; with set, "" takes it off',
    },
    {
      name: "--by",
      says: "gate step: the settled item, such as a decision, that records the step's exit criterion holds; it gets closesStep=<gate>/<step>",
    },
    {
      name: "--reopen",
      says: "gate step: reopen a closed step whose exit does not hold; the records closing it lose the step and each gets a note with the reason",
    },
    {
      name: "--reason",
      says: "gate step --reopen: why the exit does not hold, on one line; gate set --superseded-by: why the other goal replaces it, on one line",
    },
    { name: "--exit", says: "gate step add: the step's exit criterion, what must be true and recorded for it to close" },
    {
      name: "--after",
      says:
        "gate new and set: the goals this one comes after, comma-separated, added to the order by version and due date; with set, \"\" takes them off. gate step add: the step the new one goes right after, one of the gate's own or its method's last; without it, last",
    },
    { name: "--first", says: "gate step add: the new step goes first among the gate's own, right after its method's" },
    {
      name: "--freeze",
      says:
        'gate new and set: the date its freeze starts, YYYY-MM-DD: from then, until the goal is finished, no landing on the trunk closes a feature; with set, "" clears the freeze',
    },
    {
      name: "--superseded-by",
      says:
        'gate set: close the goal as superseded by another goal, on the owner\'s word (--reason and --consent are required): it holds, shows "superseded by <goal>", raises no alarm, and the open items still on it move to the other goal, said one by one; "" undoes it and moves them back',
    },
    { name: "--consent", says: "gate set --superseded-by: the owner's yes, restated, on one line: kept in naima.json; an agent supersedes nothing without it" },
    { name: "--line", says: "gate show: judge the gate on the tip of its development line, line/<gate>, and say whether the line may land" },
  ],
  examples: [
    'gate new beta "Public beta" --says "the first outside users" --due 2026-12-01 --version 0.9',
    "gate add beta bugs/export-drops-alpha epics/onboarding",
    "gate remove beta bugs/export-drops-alpha",
    "gate show beta",
    'gate new v1 "First release" --version 1.0 --full-suite',
    "gate set launch --freeze 2026-11-01",
    'gate set launch --freeze ""',
    "gate set release-1.2 --after launch",
    "gate show release-1.2 --line",
    'gate set beta --due ""',
    "gate set beta --due 2026-12-15",
    "gate set beta --method ui/design",
    "gate step beta palette --by decisions/palette-is-dusk",
    'gate step add beta skeleton "The skeleton runs" --exit "the empty app starts and serves its first screen"',
    'gate step add beta screens "The screens" --exit "the owner accepted every screen" --after skeleton',
    "gate step remove beta screens",
    'gate set release-1.1.5 --superseded-by release-1.2 --reason "its fixes shipped in 1.2" --consent "yes, 1.2 replaces 1.1.5"',
    'gate set release-1.1.5 --superseded-by ""',
  ],
  async run(args, ctx) {
    const p = parse(args, {
      title: { type: "string" },
      says: { type: "string" },
      due: { type: "string" },
      version: { type: "string" },
      "holds-on": { type: "string" },
      coverage: { type: "string" },
      "full-suite": { type: "boolean" },
      "no-full-suite": { type: "boolean" },
      method: { type: "string" },
      by: { type: "string" },
      exit: { type: "string" },
      after: { type: "string" },
      first: { type: "boolean" },
      freeze: { type: "string" },
      line: { type: "boolean" },
      reopen: { type: "boolean" },
      reason: { type: "string" },
      "superseded-by": { type: "string" },
      consent: { type: "string" },
    })
    const [sub, name, ...rest] = p.positionals
    const after = str(p, "after")?.split(",").map((g) => g.trim()).filter(Boolean)
    if (sub === "new") {
      const title = rest[0]
      if (!name || !title?.trim() || rest.length > 1) throw usageError(this)
      const says = str(p, "says"), due = str(p, "due"), version = str(p, "version"), holdsOn = str(p, "holds-on")
      const coverage = str(p, "coverage")?.split(",").map((l) => l.trim()).filter(Boolean)
      const gate = {
        title: title.trim(),
        ...(says !== undefined ? { says } : {}),
        ...(due !== undefined ? { due } : {}),
        ...(version !== undefined ? { version } : {}),
        ...(holdsOn !== undefined ? { holdsOn } : {}),
        ...(coverage?.length ? { coverage } : {}),
        ...(bool(p, "full-suite") ? { fullSuite: true } : {}),
        ...(str(p, "method") !== undefined ? { method: methodId(ctx, str(p, "method") ?? "") } : {}),
        ...(after?.length ? { after } : {}),
        ...(str(p, "freeze") ? { freeze: str(p, "freeze") } : {}),
      } as GateConfig
      declareGate(ctx, name, gate)
      ctx.out(`gate ${name} declared in ${ctx.trackerDir}/${DATA_FILE} — put items on it: naima gate add ${name} <item>...`)
      return 0
    }
    if (sub === "set") {
      if (!name || rest.length) throw usageError(this)
      const changes: Record<string, unknown> = Object.fromEntries(
        (["title", "says", "due", "version"] as const).flatMap((k) => (str(p, k) !== undefined ? [[k, (str(p, k) ?? "").trim()]] : [])),
      )
      if (str(p, "holds-on") !== undefined) changes["holdsOn"] = (str(p, "holds-on") ?? "").trim()
      const coverage = str(p, "coverage")
      if (coverage !== undefined) changes["coverage"] = coverage.trim() === "" ? "" : coverage.split(",").map((l) => l.trim()).filter(Boolean)
      if (bool(p, "full-suite") && bool(p, "no-full-suite")) throw usageError(this)
      if (bool(p, "full-suite")) changes["fullSuite"] = true
      if (bool(p, "no-full-suite")) changes["fullSuite"] = false
      const method = str(p, "method")?.trim()
      if (method !== undefined) changes["method"] = method === "" ? "" : methodId(ctx, method)
      if (after !== undefined) changes["after"] = after.length ? after : ""
      if (str(p, "freeze") !== undefined) changes["freeze"] = (str(p, "freeze") ?? "").trim()
      const by = str(p, "superseded-by")?.trim()
      if (by !== undefined) {
        if (Object.keys(changes).length) throw new Error("--superseded-by stands alone: change nothing else of the gate in the same command")
        return supersede(ctx, name, by, str(p, "reason"), str(p, "consent"))
      }
      if (!Object.keys(changes).length) throw usageError(this)
      updateGate(ctx, name, changes)
      ctx.out(`gate ${name}: ${Object.entries(changes).map(([k, v]) => (v === "" || v === false ? `${k} removed` : `${k} ${v}`)).join(", ")}`)
      return 0
    }
    if (sub === "add" || sub === "remove") {
      if (!rest.length) throw usageError(this)
      const gate = findGate(ctx, name)
      const items = rest.map((ref) => ctx.repo.resolve(ref))
      for (const item of items) {
        const on = onGates(item)
        if (sub === "add" && on.includes(gate.name)) continue
        if (sub === "remove" && !on.includes(gate.name)) throw new Error(`${label(item)} is not on gate ${gate.name}`)
        const next = sub === "add" ? [...on, gate.name] : on.filter((g) => g !== gate.name)
        setFields(ctx, item, [[GATE.name, next.join(",")]])
        ctx.out(`${label(item)}: ${sub === "add" ? "on" : "off"} gate ${gate.name}`)
      }
      return 0
    }
    // gate step add <gate> <step> "<title>", gate step remove <gate> <step>: told apart from closing a step by their arity.
    if (sub === "step" && name === "add" && rest.length === 3) {
      const [gate, step, title] = rest as [string, string, string]
      const exit = str(p, "exit")
      if (exit === undefined || (str(p, "after") !== undefined && bool(p, "first"))) throw usageError(this)
      const after = str(p, "after")
      return addStep(ctx, findGate(ctx, gate), { name: step, title, exit }, { ...(after !== undefined ? { after } : {}), first: bool(p, "first") })
    }
    if (sub === "step" && name === "remove" && rest.length === 2) return removeStep(ctx, findGate(ctx, rest[0]), rest[1]!)
    if (sub === "step" && bool(p, "reopen")) {
      const reason = str(p, "reason")
      if (!name || rest.length !== 1 || reason === undefined || str(p, "by") !== undefined) throw usageError(this)
      return reopenStep(ctx, findGate(ctx, name), rest[0]!, reason)
    }
    if (sub === "step") {
      const by = str(p, "by")
      if (!name || rest.length !== 1 || !by) throw usageError(this)
      return await closeStep(ctx, findGate(ctx, name), rest[0]!, by)
    }
    if (sub === "show") {
      if (rest.length) throw usageError(this)
      const gate = findGate(ctx, name)
      if (bool(p, "line")) return await showOnLine(ctx, gate)
      const r = await gate.evaluate(ctx)
      printGate(ctx, gate, r, true)
      for (const l of await waitsLines(ctx, gate)) ctx.out(l)
      if (gate.freeze) ctx.out(`  frozen from ${gate.freeze}${(await finished(ctx, gate)) ? ", finished: the freeze no longer holds" : ""}`)
      if (gate.after?.length) ctx.out(`  after: ${gate.after.join(", ")}`)
      const fixedThere = r.onLine ?? []
      if (fixedThere.length) ctx.out(`  fixed on line line/${gate.name}, closed when it lands: ${fixedThere.map(label).join(", ")}`)
      if (gate.says) ctx.out(`  for: ${gate.says}`)
      if (gate.decides) ctx.out(`  decides: ${gate.decides}`)
      return r.holds ? 0 : 1
    }
    throw usageError(this)
  },
}

/**
 * `naima gate new|set|step` on the trunk, when the tracker shares the code's repository: what it wrote in naima.json is
 * committed at once, as `naima plugin set` commits an option, with the same Naima-Command: trailer the trunk guard takes
 * for a commit that changes plugin options alone. Only when naima.json is the one tracker file changed; elsewhere (an
 * item's branch, a line) it is committed with the work, as before.
 */
function commitGateOptions(ctx: Context): void {
  if (ctx.trackerGit !== ctx.root) return
  const main = trunk(ctx.root)
  if (!main || currentBranch(ctx.root) !== main) return
  const prefix = posixRelative(ctx.root, ctx.trackerRoot)
  const file = prefix ? `${prefix}/${DATA_FILE}` : DATA_FILE
  const changed = runGit(ctx.root, ["status", "--porcelain", "--untracked-files=no", "--", prefix || "."]).out.split("\n").filter(Boolean)
  if (changed.length !== 1 || !/^(M.|.M) /.test(changed[0]!) || changed[0]!.slice(3) !== file) return
  const failed = commitTrackerPaths(ctx.root, "plugin", [file], prefix)
  if (failed) ctx.err(`naima: the gate is written but not committed (${failed}): commit ${file} on ${main}`)
  else ctx.out(`committed ${file} on ${main}`)
}

const gateCommand: Command = {
  ...gateWrites,
  async run(args, ctx) {
    const code = await gateWrites.run.call(gateWrites, args, ctx)
    if (code === 0 && ["new", "set", "step"].includes(args.find((a) => !a.startsWith("-")) ?? "")) commitGateOptions(ctx)
    return code
  },
}

/** `gate show <gate> --line`: the gate judged on its line's tip, and whether the line may land. */
async function showOnLine(ctx: Context, gate: GateDef): Promise<number> {
  if (gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `refs/heads/line/${gate.name}`) === null) {
    throw new Error(`no line for ${gate.name}: naima line new ${gate.name} starts one`)
  }
  const at = contextAt(ctx, `refs/heads/line/${gate.name}`)
  try {
    const def = gatesOf(at.ctx).find((g) => g.name === gate.name)?.value ?? gate
    printGate(ctx, def, followTrunk(ctx, gate.name, await def.evaluate(at.ctx)), true)
    const why = await lineNotReady(ctx, at.ctx, gate.name, fixedOnLine(ctx, gate.name))
    ctx.out(why.length ? `line/${gate.name} may not land yet:` : `line/${gate.name} is ready to land: naima land line/${gate.name}`)
    for (const w of why) ctx.out(`  ✗ ${w}`)
    return why.length ? 1 : 0
  } finally {
    at.dispose()
  }
}

const overdue: Check = {
  name: "milestone-overdue",
  says: "warns when a gate with a due date is past it and does not hold",
  async run(ctx) {
    const out: Finding[] = []
    for (const { value: g } of gatesOf(ctx)) {
      if (!g.due || g.supersededBy || daysLeft(ctx, g.due) >= 0) continue
      const r = await g.evaluate(ctx)
      if (r.holds) continue
      out.push({
        level: "note",
        message: `milestone ${g.name} (${g.title}) was due on ${g.due}, ${
          days(-daysLeft(ctx, g.due))
        } ago, and is blocked by ${r.blocking.length} — naima gate show ${g.name}`,
      })
    }
    return out
  },
}

/**
 * A goal is not done before every goal it comes after (by `after`, version or due date): a goal with items, all of them
 * settled, while an earlier goal is not finished, is a problem naming the open ones. A goal with no items holds only
 * because it is empty, and a goal whose version is released or that was superseded is history: neither is held to it.
 */
const goalsInOrder: Check = {
  name: "goals-in-order",
  says:
    "no goal is done before every goal it comes after: a goal whose items are all settled, while a goal ordered before it (by after, version or due date) does not hold, is a problem naming the open goals",
  async run(ctx) {
    const out: Finding[] = []
    const all = gatesOf(ctx).map((g) => g.value)
    for (const g of all) {
      if (g.supersededBy || (g.version && releaseTags(ctx).has(versionKey(g.version)))) continue
      const own = ctx.repo.items.filter((i) => onGates(i).includes(g.name))
      if (!own.length || own.some((i) => isOpen(ctx, i))) continue
      if (!(await g.evaluate(ctx)).holds) continue
      const open: string[] = []
      for (const b of all) {
        if (b.name === g.name || !goalBefore(ctx, b.name, g.name) || (await finished(ctx, b)) || (await b.evaluate(ctx)).holds) continue
        open.push(`${b.title} (${b.name})`)
      }
      if (open.length) {
        out.push({
          level: "problem",
          message: `goal ${g.title} (${g.name}) is done while ${open.join(", ")}, which it comes after, ${open.length === 1 ? "is" : "are"} still open`,
        })
      }
    }
    return out
  },
}

/** `naima coverage`: every entry of the lists, with its test or NO TEST. */
function coverageCommand(lists: Record<string, CoverageConfig>): Command {
  return {
    name: "coverage",
    says: "each normative list the project declares — read from its source now, never copied — every entry with the test that proves it, or NO TEST",
    enforces: "nothing: it reads each list from its source every time, never a copy, and marks an entry no test proves NO TEST",
    usage: "coverage [list...] [--check] [--json]",
    options: [
      { name: "--check", says: "exit 1 when an entry has NO TEST, or a list's source cannot be read" },
      { name: "--json", says: "print each list as JSON: list, says, entries (entry, tests), error" },
    ],
    examples: ["coverage", "coverage paid --check"],
    run(args, ctx) {
      const p = parse(args, { check: { type: "boolean" }, json: { type: "boolean" } })
      const rows = coverageOf(ctx, lists, p.positionals.length ? p.positionals : undefined)
      if (bool(p, "json")) ctx.out(JSON.stringify(rows, null, 2))
      else if (!rows.length) ctx.out(`no coverage list — declare one in plugins.gates.options.coverage of ${ctx.trackerDir}/${DATA_FILE}`)
      else for (const l of rows.flatMap(coverageLines)) ctx.out(l)
      return bool(p, "check") && rows.some((r) => r.error || r.entries.some((e) => !e.tests.length)) ? 1 : 0
    },
  }
}

function coverageCheck(lists: Record<string, CoverageConfig>): Check {
  return {
    name: "coverage-lists",
    says: "a coverage list's source can be read; an item's covers names an entry its list holds",
    run(ctx) {
      const rows = coverageOf(ctx, lists)
      return [
        ...rows.flatMap((r): Finding[] =>
          r.error ? [{ level: "problem", message: `coverage ${r.list}: ${r.error} — fix plugins.gates.options.coverage.${r.list}, or the file` }] : []
        ),
        ...staleCovers(ctx, lists, rows).map(({ item, message }): Finding => ({ level: "note", item, message })),
      ]
    },
  }
}

export default function gates(options: Record<string, unknown> = {}): Plugin {
  const configured = readOptions(options)
  const lists = readCoverage(options)
  const defs: GateDef[] = Object.entries(configured).map(([name, c]) => ({
    name,
    configured: true,
    title: c.title,
    says: c.says ?? "",
    ...(c.due !== undefined ? { due: c.due } : {}),
    ...(c.version !== undefined ? { version: c.version } : {}),
    ...(c.after !== undefined ? { after: c.after } : {}),
    ...(c.freeze !== undefined ? { freeze: c.freeze } : {}),
    ...(c.supersededBy !== undefined ? { supersededBy: c.supersededBy, supersededBecause: c.supersededBecause ?? "" } : {}),
    decides:
      ((c.holdsOn ?? "code") === "code"
        ? `blocked by every open item with gate=${name} that still owes code: no fixedOn, and not itself a proving gesture. Fixed items and open proving gestures are owed, not blocking — unless refuted: one whose status refutes (a failed test, a violated property), or one verified by such an item, blocks.`
        : `blocked by every open item with gate=${name}, proof included.`) +
      " An item whose type groups others (an epic) stands for the items it groups." +
      (c.coverage?.length
        ? ` Blocked too by every entry with NO TEST of the coverage list${c.coverage.length === 1 ? "" : "s"} ${c.coverage.join(", ")}.`
        : "") +
      (c.supersededBy ? ` Superseded by ${c.supersededBy}: it counts as closed and holds, and raises no alarm.` : "") +
      (c.version ? " A release gate, having a version, does not hold while no item is on it." : "") +
      (c.fullSuite
        ? " A release gate: it holds only when every gate that is part of the full suite holds too (naima gates marks them), their blocking items, owed items and reasons joining its own."
        : "") +
      (c.method
        ? ` It follows the method ${c.method}: it holds only once every step of it is closed, in order — a step by a settled item carrying closesStep=${name}/<step>.`
        : "") +
      (c.steps?.length
        ? ` It has ${c.steps.length} step${c.steps.length === 1 ? "" : "s"} of its own${
          c.method ? ", after the method's" : ""
        }: it holds only once every one is closed, in order — a step by a settled item carrying closesStep=${name}/<step>.`
        : ""),
    ...(c.method !== undefined ? { method: c.method } : {}),
    ...(c.steps?.length ? { ownSteps: c.steps } : {}),
    progress: (ctx) => {
      const on = goalItems(ctx, name)
      const line = new Set(closingOnLine(ctx, name))
      const done = on.filter((i) => !isOpen(ctx, i) || fieldValue(i, FIXED_ON) !== undefined || line.has(i.meta.id))
      // The day each closed: what tells a threshold crossed before the plan began (checkPlanSince) from one crossed after.
      const dates = done.map((i) => i.meta["closedOn"] ?? i.meta["fixedOn"]).filter((d): d is string => typeof d === "string").map((d) => d.slice(0, 10))
      return {
        items: on.length,
        closed: done.length,
        released: !!c.supersededBy || (!!c.version && releaseTags(ctx).has(versionKey(c.version))),
        closedDates: dates,
      }
    },
    evaluate: (ctx) => {
      // A superseded goal is closed: whatever was left on it moved to the goal that replaced it, and it waits for nothing.
      if (c.supersededBy) {
        return {
          holds: true,
          blocking: [],
          owed: [],
          items: goalItems(ctx, name).length,
          backedBy: [`superseded by ${c.supersededBy} on ${c.supersededOn}: ${c.supersededBecause}`],
        }
      }
      const evaluated = evaluateGate(ctx, name, c.holdsOn ?? "code")
      const reasons = c.coverage?.length ? coverageReasons(ctx, lists, c.coverage) : []
      // A gate with steps, its method's then its own, waits for them too, closed in order: the next one is its reason.
      const steps = c.method !== undefined || c.steps?.length ? stepsVerdict(ctx, name, c) : undefined
      if (steps) reasons.push(...steps.reasons)
      const r: GateResult = steps ? { ...evaluated, ...(steps.method ? { method: steps.method } : {}), steps: steps.steps } : evaluated
      // A release with nothing on it is not ready: holding vacuously would announce an empty release.
      if (c.version && !ctx.repo.items.some((i) => onGates(i).includes(name))) {
        reasons.push(`nothing is on it yet — naima gate add ${name} <item>...`)
      }
      // A failed checkpoint blocks the gate until a later one passes.
      const failed = checkpointBlock(ctx, name)
      if (failed) reasons.push(failed)
      const own = reasons.length ? { ...r, holds: false, reasons } : r
      // A gate that is not a release gate answers at once, as it always has; a release gate awaits its parts.
      return c.fullSuite ? withFullSuite(ctx, own) : own
    },
  }))
  const status: SummarySection = {
    name: "gates",
    goals: async (ctx) => rendered(await goals(ctx), (lines) => lines),
    async render(ctx) {
      const data = await Promise.all(
        gatesOf(ctx).map(async ({ value: g }) => {
          const r = await g.evaluate(ctx)
          return {
            gate: g.name,
            when: timing(ctx, g),
            holds: r.holds,
            blocking: r.blocking.map(label),
            owed: r.owed.map(label),
            onLine: (r.onLine ?? []).length,
          }
        }),
      )
      return rendered(
        data,
        (gs) =>
          gs.map((g) =>
            `  ${g.gate.padEnd(16)} ${g.holds ? "holds" : `blocked by ${g.blocking.length}`}${g.owed.length ? `, ${g.owed.length} owed` : ""}${
              g.onLine ? `, ${g.onLine} of them fixed on the line, waiting for it to land` : ""
            }${g.when ? ` (${g.when})` : ""}`
          ),
      )
    },
  }
  return {
    name: "gates",
    contract: CONTRACT,
    says: "named release conditions backed by items",
    about:
      "A gate is the set of items that must be settled before something may happen — a release, a merge. An item joins a gate by carrying `gate: <name>`. " +
      "Gates are configured, never hard-coded, and any plugin may contribute one through the contract; `naima gates` lists them all. " +
      "`naima gate new` declares one in the project's configuration and `naima gate add` puts items on it, so nobody edits naima.json by hand. " +
      "A gate with a `due` date (and, optionally, a `version`) is a milestone: `naima gates` and `naima queue` say the days left, and a check warns once it is overdue. " +
      'A goal the owner replaces with another is closed as superseded (`naima gate set <gate> --superseded-by <other> --reason ... --consent ...`): it holds, shows `superseded by <other>`, raises no overdue alarm, and its open items move to the other goal; `--superseded-by ""` undoes it. ' +
      "An item whose type carries the `group` trait — an epic — stands on a gate for the items it groups. " +
      "A coverage list is a normative list the project keeps elsewhere — paid features, limits, API endpoints — named by its source, a JSON file and a path in it, or files and a regular expression, and read from it on every run, never copied. " +
      "A proving item names the entry it proves in `covers`; `naima coverage` prints every entry with its test or NO TEST, `--check` exits 1 on one, and a gate that lists it in `coverage` is blocked by each. " +
      "A method is an ordered list of steps, each with an exit criterion, that a plugin — typically a stance — contributes to the `methods` point. A gate that follows one (`naima gate set <gate> --method <stance>/<method>`) gets its steps as sub-goals: `naima gates` and `naima hello` show which is closed and which is next, and the gate holds only once every step is closed. " +
      'A gate may also have steps of its own, the same name, title and exit, added with `naima gate step add <gate> <step> "<title>" --exit <exit>` and removed with `naima gate step remove`; they come after its method\'s steps, are kept on the gate in naima.json, and close the same way. ' +
      "A step is closed by a record, a settled item such as a decision carrying `closesStep: <gate>/<step>`, which `naima gate step <gate> <step> --by <item>` writes and refuses while the step before is open; nothing about a step is stored on the gate, and a step counts as closed only when every step before it does.",
    options: [
      {
        name: "gates",
        says:
          `\`plugins.gates.options.gates\` in \`${DEFAULT_DATA}/${DATA_FILE}\`, written by \`naima gate new\`: gate name → { "title", "says", "holdsOn", "due", "version", "coverage", "fullSuite", "method", "steps", "supersededBy" }. supersededBy (with supersededBecause, supersededConsent, supersededOn and supersededMoved, written by \`naima gate set <gate> --superseded-by\`) closes the goal as superseded by another goal. method ("<plugin>/<method>", written by \`naima gate set <gate> --method\`) makes the method's steps sub-goals the gate waits for, closed in order. steps ([{ "name", "title", "exit" }], written by \`naima gate step add|remove\`) are the gate's own sub-goals, after the method's, closed the same way. due (YYYY-MM-DD) makes the gate a milestone; version is what it ships as. holdsOn "code" (the default) waits for code, not proof: a fixed item that owes only its proving gesture, and the gestures themselves, are owed but do not block. holdsOn "proof": every open item on the gate blocks it.`,
        default: "{}",
      },
      {
        name: "coverage",
        says:
          `\`plugins.gates.options.coverage\` in \`${DEFAULT_DATA}/${DATA_FILE}\`: list name → { "says", and one source: "json" (a file from the project root) with "path" (keys joined by dots, * for every element or value) and "key" (the field naming an entry when elements are objects, default id); or "files" (paths or patterns with * and **) with "pattern" (a regular expression; each match is an entry, its first group when it has one) }. A gate requires lists with "coverage": [names].`,
        default: "{}",
      },
    ],
    fields: [
      {
        name: COVERS.name,
        kind: COVERS.kind,
        says: "the entries of the coverage lists this proving item proves: `<entry>`, or `<list>:<entry>` to say which list; comma-separated",
      },
      {
        name: CLOSES_STEP.name,
        kind: CLOSES_STEP.kind,
        says:
          "the steps of a gate, its method's or its own, this settled item records as closed, each `<gate>/<step>`; written by `naima gate step`. A step counts as closed only when every step before it does",
      },
      {
        name: "gate",
        kind: "enum",
        says: "the gates this item is what is waited for: any gate a loaded plugin contributes — the project's own, or a plugin's — one, or a list of several",
        // Its values are every gate any loaded plugin contributes, configured or not; an item may be on several.
        valuesFrom: "gates",
        multiple: true,
      },
    ],
    points: [gatesPoint, methodsPoint],
    // What it reads of the trackers' vocabulary: without it loaded, gates would decide on nothing.
    uses: { fields: [FIXED_ON.name, RUN_BY.name, HUMAN_BECAUSE.name], relations: ["verifies", "verified-by"] },
    contributes: {
      gates: defs,
      explanations: [
        {
          id: "goal-made",
          after: { command: "gate", args: "^new\\b" },
          text: "A goal, which Naima calls a gate, now says what must be true for a release or milestone, and Naima tells you whether it holds yet.",
        },
      ] satisfies Explanation[],
      "ui-views": [gatesUiView, queueUiView, coverageUiView(lists), planUiView(planDeps), checkpointsUiView],
      "goal-order": [goalOrder],
      "landing-reports": [goalsLanding],
      waiting: [gatesWaiting],
    },
    // The gates are a view of naima ui, coverage a tab, when the ui plugin is loaded; without it, still a command. The goal
    // order and the landing check are for the coordination plugin's development lines, when it is loaded.
    optional: ["ui-views", "goal-order", "landing-reports"],
    migrations: [moveGates],
    jobs: [goalAlarmJob],
    rank: [{ name: "gate", score: (i) => (onGates(i).length ? 0 : 4) }],
    checks: [
      gatedProofIsGated,
      overdue,
      goalsInOrder,
      coverageCheck(lists),
      dependenciesAcyclic,
      dependenciesWaitOnWork,
      stepRecordsCheck(
        Object.fromEntries(
          Object.entries(configured).flatMap(([n, c]) =>
            c.method || c.steps?.length ? [[n, { ...(c.method ? { method: c.method } : {}), ...(c.steps ? { steps: c.steps } : {}) }]] : []
          ),
        ),
      ),
    ],
    commands: [
      gatesCommand,
      gateCommand,
      planCommand(planDeps),
      queue,
      startCommand,
      coverageCommand(lists),
      readyCommand(gatedItems),
      orderCommand(gatedItems),
    ],
    summary: [status],
  }
}
