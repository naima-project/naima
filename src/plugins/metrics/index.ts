// Metrics: named measurements, each the command that measures it, recorded per
// commit as evidence and held to the project's expectations.
//
// A metric is data, declared in the project's naima.json — this plugin has
// none of its own:
//
//   "plugins": { "metrics": { "options": { "metrics": {
//     "tests": { "says": "tests that pass", "run": ["deno", "task", "test"], "kind": "number",
//                "pattern": "(\\d+) passed", "atLeast": 197, "ratchet": true } } } } }
//
// run        the command, as a program and its arguments: no shell. The launcher
//            grants the program exactly the programs metrics name (`naima runs`).
// measure    instead of run: a code-quality number taken in process from the
//            files (code.ts) — loc, files, functions, function-size, complexity,
//            duplication, todos, dependencies — reading `language`, `include`,
//            `exclude`, `statistic`, `window`.
// preset     a ready declaration (presets.ts) the metric starts from: code.complexity,
//            deno.coverage, … — any key beside it overrides the preset's.
// better     higher, lower or neither: how a change reads, in summary and the plot.
// kind       how a number is read from the run: a contribution to the
//            `metric-kinds` point. First-party: exit, number, count, duration.
// atMost     a budget; atLeast a floor; equals a baseline. At most one; none
//            records the number and holds nothing (kind exit: equals 0).
// ratchet    a gain beyond the bound fails until the bound is moved to it:
//            a budget may only go down, a floor only up.
// tolerance  the slack around the bound, for a noisy number (a duration).
// because    the item that says why the bound was last loosened.
//
// suite      instead of run: a test suite's number (suites.ts) — passed, failed,
//            skipped, total or seconds, its `field`. Every suite declared under
//            `suites` gives three metrics of its own: <suite>.passed, <suite>.failed
//            (held to 0) and <suite>.seconds, unless a metric of that name is declared.
// file       instead of run: a file the number is read from as a command's output
//            would be — a benchmark's or a profile's results, `prepare` writing it.
// satisfies  the requirements the metric measures: a performance requirement is a
//            metric with a budget (requirements.ts).
//
// `naima metrics run --record` writes one file per run, metrics/<commit>-<id>.json,
// so two branches never write the same file. Every number is printed with the
// number it is compared to: the last one recorded on an earlier commit of this
// line of history, and the bound. `naima metrics backfill` measures past
// commits the same way — code measures from git's objects, commands in a
// temporary worktree — and `history` and `plot` read the records back along
// the commit timeline.

import { spawnSync } from "node:child_process"
import { randomUUID } from "node:crypto"
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs"
import { tmpdir } from "node:os"
import { basename, dirname, isAbsolute, join, relative, resolve } from "node:path"
import {
  bool,
  type Check,
  checkpointRunsDir,
  code,
  type Command,
  type Context,
  CONTRACT,
  DATA_FILE,
  DEFAULT_DATA,
  type Explanation,
  type ExtensionPoint,
  type FieldDef,
  fieldValue,
  type Finding,
  headCommit,
  type Item,
  label,
  message,
  NO_PROGRESS,
  parse,
  type Plugin,
  positiveInt,
  type Progress,
  progressFor,
  readScope,
  rendered,
  siblingRuns,
  siblingTrees,
  sleepSync,
  str,
  type SummarySection,
  table,
  usageError,
  writeFileAtomic,
  writeJson,
} from "../../core/api.ts"
import {
  builtinLanguages,
  builtinMeasures,
  type CodeMeasure,
  type CodeSource,
  commitSource,
  type Language,
  selectFiles,
  selectSource,
  STATISTICS,
  workingTreeSource,
} from "./code.ts"
import { builtinFormats, type TestFormat } from "./formats.ts"
import { htmlReport, plotSvg, REPORT_CSS, selectionPage, type Series } from "./plot.ts"
import { PRESETS, type Reference, SUITE_PRESETS } from "./presets.ts"
import { failingTestsWaiting, testRunsView } from "./test-history.ts"
import { metricsSetup } from "./proposal.ts"
import { performanceRequirements, satisfiesChecked } from "./requirements.ts"
import {
  attachToItems,
  checkCommand,
  coveringItems,
  DEFAULT_SILENCE_MS,
  inputFiles,
  LAST_TEST_RUN,
  parseSilence,
  readSuiteRun,
  readSuites,
  recordedRuns,
  recordSuiteRun,
  runCommand,
  type RunOutput,
  RUNS_DIR,
  runSuite,
  scratchDir,
  SUITE_FIELDS,
  suiteCommand,
  type SuiteDef,
  suiteDigest,
  type SuiteField,
  type SuiteOutcome,
  type SuiteRun,
  suiteValue,
  TEST_NAMES,
  TEST_SUITE,
  testMatches,
} from "./suites.ts"

export type { CodeMeasure, CodeSource, FunctionInfo, Language } from "./code.ts"
export type { Series } from "./plot.ts"
export type { Reference } from "./presets.ts"
export type { TestFormat, TestResult } from "./formats.ts"
export type { RunOutput, SuiteConfig, SuiteDef, SuiteRun } from "./suites.ts"
export { parseJunit, parseLibtest, parseTap, parseXml } from "./formats.ts"
export { recordedRuns, testMatches } from "./suites.ts"
export { namedMeasure } from "./requirements.ts"

/** How a number is read from a run: what any plugin contributes to the `metric-kinds` point. */
export interface MetricKind {
  id: string
  says: string
  /** The number, or why there is none. Exit codes other than 0 are refused before it is asked, unless the kind reads them. */
  read(run: RunOutput, metric: MetricConfig): number | { error: string }
  /** True for a kind whose number is the exit code: a failing command is its measurement, not an error. */
  readsExit?: boolean
}

/** The systems a metric may be taken on, as Node names them. */
const PLATFORMS: Record<string, string> = { windows: "win32", linux: "linux", macos: "darwin" }

/** Whether a metric is taken on this system: one that names no platform is taken on every one. */
const takenHere = (m: MetricConfig): boolean => m.platform === undefined || PLATFORMS[m.platform] === process.platform

export interface MetricConfig {
  says?: string
  /** What the metric measures and how to read it, in a few plain sentences: the UI's metrics screen shows it above the chart, and naima metrics lists it. */
  description?: string
  /** Further reading on the metric, one or two links: a paper, a reference page. */
  references?: Reference[]
  /** The command: a program and its arguments. `{tmp}` in an argument is a fresh temporary path, the same for `prepare`. */
  run?: string[]
  /** How long `run` and `prepare` may print nothing before they are ended: `<n>s`, `<n>m` or `<n>h`; default 20 minutes. */
  silence?: string
  /** With `file`: how long to wait for the file, and for it to be of the tip's commit when it names one: the suite that writes it may still be running. `<n>s`, `<n>m` or `<n>h`. */
  awaits?: string
  /** Taken only on this system, "windows", "linux" or "macos": elsewhere a run leaves it out and says so, and its absence from a record fails no gate. */
  platform?: string
  /** A command run first, whose exit must be 0: the test run a coverage report reads. */
  prepare?: string[]
  /** Instead of run: a code measure, taken in process. */
  measure?: string
  /** The preset the metric was declared with. */
  preset?: string
  /** For a measure: the languages it reads (default every programming language), and the paths it reads or leaves out. */
  language?: string | string[]
  include?: string[]
  exclude?: string[]
  /** For function-size and complexity: mean, median, p90, max or sum. */
  statistic?: string
  /** For duplication: how many consecutive lines make a duplicate. */
  window?: number
  /** For kind json: the dotted path to the number; an array there counts its entries. */
  field?: string
  /** How a change reads: a higher number is better, a lower one, or neither. */
  better?: "higher" | "lower" | "neither"
  kind?: string
  /** For kinds number and count: a regular expression; number reads its first group, count counts its matching lines. */
  pattern?: string
  unit?: string
  atMost?: number
  atLeast?: number
  equals?: number
  ratchet?: boolean
  tolerance?: number
  /** The id of the item that says why the bound was last loosened. */
  because?: string
  /** Instead of run: the suite whose run gives the number, its `field` one of passed, failed, skipped, total, seconds. */
  suite?: string
  /** Instead of run: a file, from the project root, read as a command's output would be. */
  file?: string
  /** The requirements it measures: items, by slug, type/slug or id. */
  satisfies?: string[]
  /** True: one of the key numbers, a card at the top of the UI's metrics screen; a whole number from 1: a card, at that place among the cards. */
  card?: boolean | number
  /** The name the UI's metrics screen shows for it, such as "Function size, mean"; without one, the screen writes its declared name as words. */
  label?: string
  /** The heading the UI's metrics screen lists it under: tests, size, code quality… */
  group?: string
}

/** A metric as the `metrics` point holds it: its name, its configuration, and the program it starts. */
export interface MetricDef extends MetricConfig {
  name: string
  /** The programs the launcher must let it start: the first word of `run` and of `prepare` — its suite's for a suite's metric; none for a measure. */
  runs: string[]
  configured: true
}

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v)
const NAME = /^[a-z0-9][a-z0-9._-]*$/
const BOUNDS = ["atMost", "atLeast", "equals"] as const
type Bound = typeof BOUNDS[number]

const FIRST_NUMBER = /(-?\d+(?:\.\d+)?)/

/** The kinds the program ships. */
export const builtinKinds: MetricKind[] = [
  {
    id: "exit",
    says: "the command's exit code: 0 is a pass; with no bound it must equal 0",
    readsExit: true,
    read: (r) => (r.exit < 0 ? { error: "the program could not be started" } : r.exit),
  },
  {
    id: "number",
    says: "the first group of `pattern` in the output, stdout then stderr — with no pattern, the first number",
    read: (r, m) => {
      const text = `${r.stdout}\n${r.stderr}`
      const found = text.match(m.pattern ? new RegExp(m.pattern, "m") : FIRST_NUMBER)
      const value = found ? Number(found[1] ?? found[0]) : NaN
      return Number.isFinite(value) ? value : { error: `no number in the output${m.pattern ? ` matching /${m.pattern}/` : ""}` }
    },
  },
  {
    id: "count",
    says: "how many lines of the output match `pattern` (every non-blank line, with none): warnings, findings, files",
    readsExit: true,
    read: (r, m) => {
      const re = m.pattern ? new RegExp(m.pattern) : /\S/
      return `${r.stdout}\n${r.stderr}`.split(/\r?\n/).filter((l) => re.test(l)).length
    },
  },
  {
    id: "duration",
    says: "how many seconds the command took, wall clock",
    read: (r) => Math.round(r.seconds * 1000) / 1000,
  },
  {
    id: "json",
    says: "the number at `field`, a dotted path, in the JSON the command prints — an array there counts its entries: `deno lint --json`'s diagnostics",
    readsExit: true,
    read: (r, m) => {
      if (r.exit < 0) return { error: "the program could not be started" }
      let v: unknown
      try {
        v = JSON.parse(r.stdout)
      } catch {
        return { error: `the output is not JSON (exit ${r.exit})` }
      }
      for (const k of (m.field ?? "").split(".").filter(Boolean)) v = isObject(v) || Array.isArray(v) ? (v as Record<string, unknown>)[k] : undefined
      if (Array.isArray(v)) return v.length
      return typeof v === "number" && Number.isFinite(v) ? v : { error: `no number at ${m.field ? `"${m.field}"` : "the top"} of the JSON` }
    },
  },
]

/** The point this plugin declares for how numbers are read. */
export const kindsPoint: ExtensionPoint<MetricKind> = {
  id: "metric-kinds",
  says: "how a metric's number is read from its run: `read({ exit, stdout, stderr, seconds }, metric) → number | { error }`, `readsExit`",
  noun: "metric kind",
  stored: true,
  key: (k) => k.id,
  renamed: (k, id) => ({ ...k, id }),
  validate: (v) => {
    const k = v as Partial<MetricKind> | null
    if (!k || typeof k !== "object" || typeof k.id !== "string") return "has no id"
    return typeof k.read === "function" ? null : "has no read function"
  },
  gaps: (k) => (typeof k.says === "string" && k.says.trim() ? [] : ["does not say what it reads"]),
  document: (ks) => ["", "**Metric kinds**, how `naima metrics` reads a number", ...table(["Kind", "What it reads"], ks.map((k) => [code(k.id), k.says]))],
}

/** The point for code-quality numbers taken in process: any plugin may add one. */
export const measuresPoint: ExtensionPoint<CodeMeasure> = {
  id: "code-measures",
  says: "a code-quality number taken in process from the files: `measure({ files, source }, metric) → number | { error }`, with its `unit` and `better`",
  noun: "code measure",
  stored: true,
  key: (m) => m.id,
  renamed: (m, id) => ({ ...m, id }),
  validate: (v) => {
    const m = v as Partial<CodeMeasure> | null
    if (!m || typeof m !== "object" || typeof m.id !== "string") return "has no id"
    return typeof m.measure === "function" ? null : "has no measure function"
  },
  gaps: (m) => (typeof m.says === "string" && m.says.trim() ? [] : ["does not say what it measures"]),
  document: (ms) => [
    "",
    "**Code measures**, taken in process by a metric's `measure`",
    ...table(["Measure", "Unit", "Better", "What it measures"], ms.map((m) => [code(m.id), m.unit, m.better, m.says])),
  ],
}

/** The point for the languages code measures read: their files, comments, and functions. */
export const languagesPoint: ExtensionPoint<Language> = {
  id: "code-languages",
  says:
    "a language code measures read: `extensions`, `code`, `comments`, `quotes`, `strip(text)` when the generic comment scan cannot read it, and `functions(stripped) → [{ name, line, lines, complexity }]` when it can find them",
  noun: "code language",
  stored: true,
  key: (l) => l.id,
  renamed: (l, id) => ({ ...l, id }),
  validate: (v) => {
    const l = v as Partial<Language> | null
    if (!l || typeof l !== "object" || typeof l.id !== "string") return "has no id"
    return Array.isArray(l.extensions) && l.extensions.length ? null : "has no extensions"
  },
  document: (ls) => [
    "",
    "**Code languages**, read by the code measures",
    ...table(["Language", "Files", "Functions and complexity"], ls.map((l) => [code(l.id), l.extensions.join(" "), l.functions ? "yes" : ""])),
  ],
}

/** The point the project's metrics stand on: `naima runs` and the launcher read the programs they start from it. */
export const metricsPoint: ExtensionPoint<MetricDef> = {
  id: "metrics",
  says:
    "a named measurement: `run` (a program and its arguments) and `kind`, a code `measure`, a test `suite`'s number or a `file`'s; a bound — `atMost`, `atLeast` or `equals` — and `better`",
  noun: "metric",
  stored: true,
  key: (m) => m.name,
  renamed: (m, name) => ({ ...m, name }),
  validate: (v) =>
    isObject(v) && typeof v["name"] === "string" && (Array.isArray(v["run"]) || ["measure", "suite", "file"].some((k) => typeof v[k] === "string"))
      ? null
      : "has no name, run, measure, suite or file",
  configured: () => true,
}

/** The point for how a test suite's output is read: any plugin may add a format. */
export const formatsPoint: ExtensionPoint<TestFormat> = {
  id: "test-formats",
  says: "how a test suite's machine-readable output is read: `parse(text) → [{ name, file, result, seconds, message }] | { error }`",
  noun: "test format",
  stored: true,
  key: (f) => f.id,
  renamed: (f, id) => ({ ...f, id }),
  validate: (v) => {
    const f = v as Partial<TestFormat> | null
    if (!f || typeof f !== "object" || typeof f.id !== "string") return "has no id"
    return typeof f.parse === "function" ? null : "has no parse function"
  },
  gaps: (f) => (typeof f.says === "string" && f.says.trim() ? [] : ["does not say what it reads"]),
  document: (fs) => ["", "**Test formats**, how a suite's report is read", ...table(["Format", "What it reads"], fs.map((f) => [code(f.id), f.says]))],
}

/** The point the project's test suites stand on: `naima runs` and the launcher read the programs they start from it. */
export const suitesPoint: ExtensionPoint<SuiteDef> = {
  id: "test-suites",
  says: "a test suite: `run` (a program and its arguments), the `format` its report is in, and where the `report` is",
  noun: "test suite",
  stored: true,
  key: (s) => s.name,
  renamed: (s, name) => ({ ...s, name }),
  validate: (
    v,
  ) => (isObject(v) && typeof v["name"] === "string" && Array.isArray(v["run"]) && typeof v["format"] === "string" ? null : "has no name, run or format"),
  configured: () => true,
}

const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v)

/** The project's metrics, as its naima.json says them, each preset filled in; throws on a malformed one, naming it. */
export function readMetrics(options: Record<string, unknown>): Record<string, MetricConfig> {
  const metrics = options["metrics"] ?? {}
  if (!isObject(metrics)) throw new Error("metrics: options.metrics must be an object")
  const suites = readSuites(options)
  const out: Record<string, MetricConfig> = {}
  for (const [name, given] of Object.entries(metrics)) {
    const at = `metrics: metric "${name}"`
    if (!NAME.test(name)) throw new Error(`${at}: a name is lowercase letters, digits, dots, dashes and underscores`)
    if (!isObject(given)) throw new Error(`${at} must be an object`)
    const preset = given["preset"]
    if (preset !== undefined && (typeof preset !== "string" || !Object.hasOwn(PRESETS, preset))) {
      throw new Error(`${at}: no preset ${JSON.stringify(preset)} — presets: ${Object.keys(PRESETS).join(", ")}`)
    }
    const base = typeof preset === "string" ? PRESETS[preset] : undefined
    // A preset's command and measure give way to the one the metric names itself.
    const fromPreset: Record<string, unknown> = base ? { ...base } : {}
    if (SOURCES.some((k) => given[k] !== undefined)) {
      for (const k of [...SOURCES, "prepare"]) delete fromPreset[k]
      if (given["run"] !== undefined) {
        delete fromPreset["statistic"]
      }
    }
    const raw: Record<string, unknown> = { ...fromPreset, ...given }
    const sources = SOURCES.filter((k) => raw[k] !== undefined)
    if (sources.length > 1) throw new Error(`${at}: one of run, measure, suite or file — ${sources.join(" and ")} given`)
    if (!sources.length || raw["run"] !== undefined) checkCommand(at, "run", raw["run"])
    else if (raw["measure"] !== undefined && typeof raw["measure"] !== "string") {
      throw new Error(`${at}: measure is the name of a code measure: loc, complexity, …`)
    }
    if (raw["suite"] !== undefined) {
      if (typeof raw["suite"] !== "string" || !Object.hasOwn(suites, raw["suite"])) {
        throw new Error(`${at}: suite names a suite declared under suites — suites: ${Object.keys(suites).join(", ") || "none"}`)
      }
      if (!(SUITE_FIELDS as readonly unknown[]).includes(raw["field"])) throw new Error(`${at}: a suite's metric reads field ${SUITE_FIELDS.join(", ")}`)
      if (raw["prepare"] !== undefined || raw["kind"] !== undefined) throw new Error(`${at}: a suite's metric takes no prepare or kind: its suite runs it`)
    }
    if (raw["file"] !== undefined) {
      const f = raw["file"]
      if (typeof f !== "string" || !f || isAbsolute(f) || f.split(/[\\/]/).includes("..")) {
        throw new Error(`${at}: file is a path from the project root, inside it`)
      }
      if (raw["kind"] === "exit" || raw["kind"] === "duration") throw new Error(`${at}: a file has no exit code or duration — kind number, count or json`)
    }
    if (raw["satisfies"] !== undefined && !(Array.isArray(raw["satisfies"]) && raw["satisfies"].every((r) => typeof r === "string" && r.trim()))) {
      throw new Error(`${at}: satisfies is a list of the requirements it measures: ["startup-time"]`)
    }
    if (raw["prepare"] !== undefined) checkCommand(at, "prepare", raw["prepare"])
    if (raw["awaits"] !== undefined && (raw["file"] === undefined || parseSilence(raw["awaits"]) === null)) {
      throw new Error(`${at}: awaits is how long a file may be waited for, "10m", and only a file has one`)
    }
    if (raw["platform"] !== undefined && !(typeof raw["platform"] === "string" && Object.hasOwn(PLATFORMS, raw["platform"]))) {
      throw new Error(`${at}: platform is the one system it is taken on: ${Object.keys(PLATFORMS).join(", ")}`)
    }
    if (raw["silence"] !== undefined && parseSilence(raw["silence"]) === null) {
      throw new Error(`${at}: silence is how long the command may print nothing: "30m", "2h"`)
    }
    if (raw["card"] !== undefined && typeof raw["card"] !== "boolean" && !(Number.isInteger(raw["card"]) && (raw["card"] as number) >= 1)) {
      throw new Error(`${at}: card is true, false, or its place among the cards, a whole number from 1`)
    }
    if (raw["label"] !== undefined && !(typeof raw["label"] === "string" && raw["label"].trim())) {
      throw new Error(`${at}: label is the name the metrics screen shows, a string`)
    }
    if (raw["description"] !== undefined && !(typeof raw["description"] === "string" && raw["description"].trim())) {
      throw new Error(`${at}: description says what the metric measures and how to read it, a string`)
    }
    const refs = raw["references"]
    if (
      refs !== undefined &&
      !(Array.isArray(refs) &&
        refs.every((r) =>
          isObject(r) && typeof r["title"] === "string" && r["title"].trim() && typeof r["url"] === "string" && /^https?:\/\/\S+$/.test(r["url"])
        ))
    ) {
      throw new Error(`${at}: references is a list of links, each { "title": "…", "url": "https://…" }`)
    }
    for (const key of ["says", "kind", "pattern", "unit", "because", "statistic", "field", "group"]) {
      if (raw[key] !== undefined && typeof raw[key] !== "string") throw new Error(`${at}: ${key} is a string`)
    }
    for (const key of ["include", "exclude"]) {
      if (raw[key] !== undefined && !(Array.isArray(raw[key]) && raw[key].every((p) => typeof p === "string"))) {
        throw new Error(`${at}: ${key} is a list of paths or patterns: ["src", "**/*.test.ts"]`)
      }
    }
    const lang = raw["language"]
    if (lang !== undefined && typeof lang !== "string" && !(Array.isArray(lang) && lang.every((l) => typeof l === "string"))) {
      throw new Error(`${at}: language is a language's id, or a list of them: "typescript"`)
    }
    if (raw["statistic"] !== undefined && !(STATISTICS as readonly unknown[]).includes(raw["statistic"])) {
      throw new Error(`${at}: statistic is one of ${STATISTICS.join(", ")}`)
    }
    if (raw["better"] !== undefined && !["higher", "lower", "neither"].includes(raw["better"] as string)) {
      throw new Error(`${at}: better is higher, lower or neither`)
    }
    if (raw["window"] !== undefined && !(Number.isInteger(raw["window"]) && (raw["window"] as number) >= 2)) {
      throw new Error(`${at}: window is a whole number, 2 or more`)
    }
    if (typeof raw["pattern"] === "string") {
      try {
        new RegExp(raw["pattern"])
      } catch {
        throw new Error(`${at}: pattern is not a regular expression`)
      }
    }
    const bounds = BOUNDS.filter((b) => raw[b] !== undefined)
    if (bounds.length > 1) throw new Error(`${at}: one bound at most — ${bounds.join(", ")} given`)
    for (const b of [...bounds, "tolerance"]) if (raw[b] !== undefined && !num(raw[b])) throw new Error(`${at}: ${b} is a number`)
    if (num(raw["tolerance"]) && raw["tolerance"] < 0) throw new Error(`${at}: tolerance is not negative`)
    if (raw["ratchet"] !== undefined && typeof raw["ratchet"] !== "boolean") throw new Error(`${at}: ratchet is true or false`)
    if (raw["ratchet"] === true && !num(raw["atMost"]) && !num(raw["atLeast"])) {
      throw new Error(`${at}: ratchet needs a budget (atMost) or a floor (atLeast) to move`)
    }
    out[name] = raw as MetricConfig
  }
  // Every suite gives its own metrics, unless the project declares one of the same name.
  for (const suite of Object.keys(suites)) {
    for (const [field, m] of Object.entries(SUITE_METRICS)) {
      const name = `${suite}.${field}`
      if (!Object.hasOwn(out, name)) out[name] = { ...m, says: `${m.says}, suite ${suite}`, suite, field }
    }
  }
  return out
}

/** Where a metric's number comes from: a command, a code measure, a suite or a file. */
const SOURCES = ["run", "measure", "suite", "file"] as const

/** The metrics every suite gives: what passed, what failed — held to none — and how long it took. */
const SUITE_METRICS: Record<string, MetricConfig> = {
  passed: {
    says: "tests that pass",
    description: "How many of the suite's tests pass, read from its report test by test. Higher is better; a drop means tests failed or were removed.",
    unit: "tests",
    better: "higher",
  },
  failed: {
    says: "tests that fail",
    description: "How many of the suite's tests fail, read from its report test by test. It is held to none: any failing test breaks the bound.",
    unit: "tests",
    equals: 0,
    better: "lower",
  },
  seconds: {
    says: "how long the tests take",
    description:
      "How long the suite takes to run, in seconds, as its report gives it. Slow tests are run less often, so lower is better; the time varies a little from run to run.",
    unit: "s",
    better: "lower",
  },
}

/** The kind a metric's number is read with: its own, or the default — exit for a command, number for a file. */
const kindName = (m: MetricConfig): string => m.kind ?? (m.file !== undefined ? "number" : "exit")

/** Does the metric run a command whose exit code it reads? Only then does no bound mean "must equal 0". */
const readsCommand = (m: MetricConfig): boolean => m.measure === undefined && m.suite === undefined && m.file === undefined

/** Which way is better for a metric: as it says, or as its bound implies — a budget lower, a floor higher. */
export function betterOf(m: MetricConfig): "higher" | "lower" | "neither" {
  if (m.better) return m.better
  return num(m.atMost) ? "lower" : num(m.atLeast) ? "higher" : "neither"
}

/** The bound a metric is held to, if any: kind exit with none must equal 0. */
export function boundOf(m: MetricConfig): { bound: Bound; value: number } | null {
  for (const b of BOUNDS) if (num(m[b])) return { bound: b, value: m[b] }
  return readsCommand(m) && kindName(m) === "exit" ? { bound: "equals", value: 0 } : null
}

const BOUND_WORD: Record<Bound, string> = { atMost: "budget", atLeast: "floor", equals: "baseline" }

/** A bound in words: "budget 120 s". */
export const boundText = (m: MetricConfig): string => {
  const b = boundOf(m)
  return b ? `${BOUND_WORD[b.bound]} ${b.value}${m.unit ? ` ${m.unit}` : ""}` : "no bound"
}

export interface Judgement {
  holds: boolean
  /** What it says about the number against its bound. */
  why: string
  /** For a ratchet: the value the bound must move to. */
  moveTo?: number
}

/** A number against its metric's bound: within it, past it, or — a ratchet — a gain the bound has not followed. */
export function judge(m: MetricConfig, value: number): Judgement {
  const b = boundOf(m)
  if (!b) return { holds: true, why: "nothing to hold it to" }
  const slack = m.tolerance ?? 0
  const word = BOUND_WORD[b.bound]
  if (b.bound === "equals") {
    return Math.abs(value - b.value) <= slack ? { holds: true, why: `equals the ${word}` } : { holds: false, why: `differs from the ${word} ${b.value}` }
  }
  const over = b.bound === "atMost" ? value - b.value : b.value - value
  if (over > slack) return { holds: false, why: `past the ${word} ${b.value}` }
  if (m.ratchet && -over > slack) {
    const verb = b.bound === "atMost" ? "lower" : "raise"
    return { holds: false, why: `a gain the ${word} ${b.value} has not followed: ${verb} it`, moveTo: value }
  }
  return { holds: true, why: `within the ${word}` }
}

/** Does setting `to` loosen the bound — a budget up, a floor down, a baseline moved? Loosening needs an item saying why. */
export function loosens(m: MetricConfig, to: number): boolean {
  const b = boundOf(m)
  if (!b || !BOUNDS.some((k) => num(m[k]))) return false
  return b.bound === "atMost" ? to > b.value : b.bound === "atLeast" ? to < b.value : to !== b.value
}

export const DIR = "metrics"

/** The line `metrics run --record --emit` ends with: this word, then the record it wrote as JSON. */
export const RECORD_LINE = "NAIMA-METRICS-RECORD"

/** One run of the gate set, as recorded. */
export interface MetricRecord {
  /** The suites' runs its numbers come from, by suite: test-runs/<suite>/<file>, run then or reused. */
  runs?: Record<string, string>
  commit: string
  /** True when the work had changes not committed: the numbers are of the commit and those changes. */
  dirty: boolean
  /** When the record was made. */
  at: string
  /** The commit's own date (committer date): where it stands on the timeline. */
  date?: string
  /** True for a record `naima metrics backfill` made of a past commit. */
  backfill?: boolean
  values: Record<string, { value: number | null; exit: number; holds: boolean }>
}

const git = (ctx: Context, ...args: string[]): string | null => {
  const r = spawnSync("git", args, { cwd: ctx.root, encoding: "utf8" })
  return r.status === 0 ? r.stdout.trim() : null
}

const recordsDir = (ctx: Context): string => join(ctx.trackerRoot, DIR)

/** Every record in the data directory, with its file's name. */
export function recordFiles(ctx: Context): { file: string; record: MetricRecord }[] {
  const dir = recordsDir(ctx)
  // Within one read scope (a summary, a view) the records are listed once, however many metrics ask.
  const scope = readScope()
  const listed = scope === null ? undefined : scopedRecords.get(dir)
  if (listed && listed.scope === scope) return listed.files.slice()
  const files = listRecords(dir)
  if (scope !== null) scopedRecords.set(dir, { scope, files })
  return files
}

/** The records listed in the read scope under way, by folder. */
const scopedRecords = new Map<string, { scope: number; files: { file: string; record: MetricRecord }[] }>()

function listRecords(dir: string): { file: string; record: MetricRecord }[] {
  if (!existsSync(dir)) return []
  // Each file is parsed again only when its size or time changed: a view asks for the records once per metric, and a
  // large tracker has hundreds of them (bugs/large-tracker-ui-shows-only-reading-where).
  return readdirSync(dir).filter((f) => f.endsWith(".json")).flatMap((f) => {
    const path = join(dir, f)
    try {
      const st = statSync(path)
      const stamp = `${st.size} ${st.mtimeMs}`
      const kept = parsedRecords.get(path)
      if (kept && kept.stamp === stamp) return kept.record ? [{ file: f, record: kept.record }] : []
      const r = JSON.parse(readFileSync(path, "utf8")) as MetricRecord
      const record = typeof r.commit === "string" && isObject(r.values) ? r : null
      parsedRecords.set(path, { stamp, record })
      return record ? [{ file: f, record }] : []
    } catch {
      return []
    }
  })
}

/** The records parsed, by path, with the size and time they were read at. */
const parsedRecords = new Map<string, { stamp: string; record: MetricRecord | null }>()

/** Every record in the data directory. */
export const readRecords = (ctx: Context): MetricRecord[] => recordFiles(ctx).map((r) => r.record)

/** The latest record of a commit, with its file's name, or undefined. */
const latestOf = (ctx: Context, commit: string | null): { file: string; record: MetricRecord } | undefined =>
  recordFiles(ctx).filter((r) => r.record.commit === commit).sort((a, b) => (a.record.at < b.record.at ? 1 : -1))[0]

/**
 * The latest record of a commit from which HEAD changed only the tracker: what it measured is what HEAD has,
 * since the metrics read the project and leave the tracker out. Undefined when there is none.
 */
function unchangedSince(ctx: Context): { file: string; record: MetricRecord } | undefined {
  const records = recordFiles(ctx).sort((a, b) => (a.record.at < b.record.at ? 1 : -1))
  for (const r of records.slice(0, 20)) {
    if (!r.record.commit || r.record.dirty) continue
    const changed = git(ctx, "diff", "--name-only", r.record.commit, "HEAD", "--", ".", `:(exclude)${ctx.trackerDir}`)
    if (changed === "") return r
  }
  return undefined
}

/** The line of history up to HEAD, oldest first, with each commit's date. */
function line(ctx: Context): { commit: string; date: string }[] {
  // Read once per HEAD: every metric's trend walks the same line, and on thousands of commits each walk is a second.
  const head = headCommit(ctx.root) ?? ""
  const kept = lineKept.get(ctx.root)
  if (head && kept?.head === head) return kept.line
  const out = (git(ctx, "log", "--reverse", "--format=%H %cI", "HEAD") ?? "").split("\n").filter(Boolean).map((l) => {
    const [commit = "", date = ""] = l.split(" ")
    return { commit, date }
  })
  if (head) lineKept.set(ctx.root, { head, line: out })
  return out
}

/** The line of history last read, by project root, with the HEAD it was read at. */
const lineKept = new Map<string, { head: string; line: { commit: string; date: string }[] }>()

/** Each commit's latest record of the line of history, oldest commit first: a commit off this line (another branch's) is not on it. */
function latestOnLine(ctx: Context): { commit: string; date: string; record: MetricRecord }[] {
  const latest = new Map<string, MetricRecord>()
  for (const r of readRecords(ctx)) {
    const prior = latest.get(r.commit)
    if (!prior || prior.at < r.at) latest.set(r.commit, r)
  }
  return line(ctx).flatMap((c) => {
    const record = latest.get(c.commit)
    return record ? [{ ...c, record }] : []
  })
}

/**
 * The line of history up to HEAD, oldest first, and each commit's latest record of `name`: the trend.
 * A record of a commit off this line (another branch's) is not on it.
 */
export function history(ctx: Context, name: string): { commit: string; at: string; date: string; value: number; dirty: boolean }[] {
  const latest = new Map<string, MetricRecord>()
  for (const r of readRecords(ctx)) {
    if (!r.values[name] || typeof r.values[name].value !== "number") continue
    const prior = latest.get(r.commit)
    if (!prior || prior.at < r.at) latest.set(r.commit, r)
  }
  return line(ctx).flatMap((c) => {
    const r = latest.get(c.commit)
    const v = r?.values[name]?.value
    return r && typeof v === "number" ? [{ commit: c.commit, at: r.at, date: r.date ?? c.date, value: v, dirty: r.dirty }] : []
  })
}

/** The metrics' values along the line of history: one row per commit with a record of any of them, oldest first. */
export function historyTable(ctx: Context, names: string[], last?: number): { commit: string; date: string; values: Record<string, number | null> }[] {
  const per = new Map(names.map((n) => [n, new Map(history(ctx, n).map((h) => [h.commit, h]))]))
  const rows = line(ctx).flatMap((c) => {
    const values: Record<string, number | null> = {}
    let any = false
    for (const n of names) {
      const h = per.get(n)?.get(c.commit)
      values[n] = h ? h.value : null
      any ||= !!h
    }
    return any ? [{ commit: c.commit, date: c.date, values }] : []
  })
  return last === undefined ? rows : rows.slice(-last)
}

/** The number a new measurement of `name` is compared to: the last one recorded on an earlier commit of this line, or none. */
export function baselineOf(ctx: Context, name: string, head: string | null): number | undefined {
  return history(ctx, name).filter((h) => h.commit !== head).at(-1)?.value
}

const kindOf = (ctx: Context, id: string): MetricKind | undefined => ctx.registry.find<MetricKind>("metric-kinds", id)?.value
const measureOf = (ctx: Context, id: string): CodeMeasure | undefined => ctx.registry.find<CodeMeasure>("code-measures", id)?.value
const languagesOf = (ctx: Context): Language[] => ctx.registry.contributions("code-languages").map((c) => c.value as Language)
const metricsOf = (ctx: Context): MetricDef[] => ctx.registry.contributions("metrics").map((c) => c.value as MetricDef)
const suitesOf = (ctx: Context): SuiteDef[] => ctx.registry.contributions("test-suites").map((c) => c.value as SuiteDef)
const formatOf = (ctx: Context, id: string): TestFormat | undefined => ctx.registry.find<TestFormat>("test-formats", id)?.value

/**
 * Where a measurement is taken: the tree its commands run in and the files its code measures read. Runs shared by
 * metrics with the same command are made once, and a suite once for all its metrics.
 */
export interface Site {
  root: string
  source: () => CodeSource
  runs: Map<string, RunOutput>
  suites?: Map<string, SuiteOutcome>
  /** Why the suites are run again although a recorded run has their inputs; absent, such a run is reused. */
  rerun?: string
}

/** The working tree, as `naima metrics run` measures it: its files as they are, uncommitted changes included. */
export function workingSite(ctx: Context, rerun?: string): Site {
  let source: CodeSource | undefined
  return {
    root: ctx.root,
    source: () => (source ??= workingTreeSource(ctx.root, [ctx.trackerDir])),
    runs: new Map(),
    suites: new Map(),
    ...(rerun !== undefined ? { rerun } : {}),
  }
}

/** A suite's run at a site: made once, or a recorded run with the same inputs reused. */
export function suiteAt(ctx: Context, name: string, site: Site): SuiteOutcome {
  site.suites ??= new Map()
  const done = site.suites.get(name)
  if (done) return done
  const s = suitesOf(ctx).find((x) => x.name === name)
  if (!s) throw new Error(`no suite "${name}" — suites: ${suitesOf(ctx).map((x) => x.name).join(", ") || "none declared"}`)
  const out = runSuite(ctx, s, formatOf(ctx, s.format), site.root, site.source().files, site.rerun)
  site.suites.set(name, out)
  return out
}

/** The commit a JSON file names in its `commit`, or none. */
function commitIn(path: string): string | undefined {
  try {
    const v: unknown = JSON.parse(readFileSync(path, "utf8"))
    return isObject(v) && typeof v["commit"] === "string" ? v["commit"] : undefined
  } catch {
    return undefined
  }
}

/**
 * The places a file a checkpoint's suite writes may be: the file in the tree at `root`, and the same file in the other checkouts
 * of that checkpoint beside it (`<base>-checkpoint`, `<base>-checkpoint-<run>`), since each run of a checkpoint on a host works
 * in a folder of its own and the suite that writes the file is not the run that reads it. A root that is not one of them has its own.
 */
export function fileSites(root: string, file: string, named: string[] = []): string[] {
  const own = resolve(root, file)
  if (file.startsWith("..")) return [own]
  // The folder beside may not be listed by a fenced program: the checkouts the runs' records name are the others.
  return [own, ...[...new Set([...siblingTrees(root), ...named])].map((t) => join(t, file)).filter((p) => p !== own)]
}

/**
 * Why a file that is not there yet will never be, or none while a run of the checkpoint that may still write it is running: the
 * other runs of the checkpoint at `root`, as the records in `runs` say. There is none when no other run exists, and every one has
 * ended when none of them wrote it; the failed ones are named.
 */
export function wontBeWritten(root: string, runs: string, file: string): string | undefined {
  const others = siblingRuns(root, runs)
  if (others.some((r) => r.state === "running")) return undefined
  if (!others.length) return `no other run of this checkpoint exists to write ${file}`
  const failed = others.filter((r) => r.state === "failed")
  return failed.length
    ? `${failed.map((r) => `${r.run} failed (${r.why})`).join(", ")} and no run of this checkpoint is left to write ${file}`
    : `every other run of this checkpoint has ended and none wrote ${file} of this commit`
}

/**
 * Wait up to `ms` for a file of `sites` to exist and, when it names a commit, to be that of the tree at `root`: a file the suite of the
 * same checkpoint writes is read after that suite, never from the run of an earlier commit. The path of the file that is ready, or why
 * not: the time ran out, or (with `runs`, the records of the checkpoint's runs) no run is left that could write it, which ends the wait
 * at once. Says on standard error every 30 s that it waits, so the guard that ends a silent command does not end the metrics run.
 */
function awaitFile(sites: string[], name: string, root: string, ms: number, runs?: string | null): { path?: string; why?: string } {
  const tip = headCommit(root)
  const ready = (): string | undefined => sites.find((p) => existsSync(p) && (ms === 0 || commitIn(p) === undefined || !tip || commitIn(p) === tip))
  for (const end = Date.now() + ms; !ready() && Date.now() < end;) {
    const why = runs ? wontBeWritten(root, runs, name) : undefined
    if (why && !ready()) return { why }
    console.error(`metrics: waiting for ${name}, which the suite writes when it ends`)
    sleepSync(Math.min(runs ? 5_000 : 30_000, Math.max(1, end - Date.now())))
  }
  const path = ready()
  return path ? { path } : {}
}

/** A metric's `prepare` and `run`, made once per site: `{tmp}` is a fresh temporary path, the same for both. */
function runOf(ctx: Context, m: MetricConfig, site: Site): RunOutput & { error?: Error; failed?: string } {
  const key = JSON.stringify([m.prepare ?? null, m.run ?? null, m.file ?? null])
  const cached = site.runs.get(key)
  if (cached) return cached
  const silenceMs = parseSilence(m.silence) ?? DEFAULT_SILENCE_MS
  // The guard writes its files in the tracker folder: the launcher lets the program write nowhere else.
  const scratch = scratchDir(ctx)
  const tmp = join(tmpdir(), `naima-metric-${randomUUID().slice(0, 8)}`)
  const fill = (args: string[]) => args.map((a) => a.replaceAll("{tmp}", tmp))
  let out: RunOutput & { error?: Error; failed?: string }
  try {
    if (m.prepare) {
      const [p, ...a] = fill(m.prepare)
      const r = runCommand(p as string, a, site.root, { silenceMs, scratch })
      if (r.ended) {
        out = { ...r, failed: `prepare: ${r.ended}` }
        site.runs.set(key, out)
        return out
      }
      if (r.exit !== 0) {
        const tail = `${r.stderr}${r.stdout}`.trim().split("\n").slice(-3).join(" | ")
        out = { ...r, failed: r.error ? `${p} could not be started: ${r.error.message}` : `prepare exited ${r.exit}${tail ? `: ${tail}` : ""}` }
        site.runs.set(key, out)
        return out
      }
    }
    if (m.file !== undefined) {
      const rel = relative(site.root, resolve(site.root, m.file))
      const folder = basename(ctx.trackerRoot) === "naima-data" ? dirname(ctx.trackerRoot) : ctx.trackerRoot
      const runs = m.awaits ? checkpointRunsDir(site.root, folder) : null
      const { path, why } = awaitFile(
        fileSites(site.root, m.file, runs ? siblingRuns(site.root, runs).flatMap((r) => r.trees) : []),
        m.file,
        site.root,
        parseSilence(m.awaits) ?? 0,
        runs,
      )
      out = path && rel && !rel.startsWith("..")
        ? { exit: 0, stdout: readFileSync(path, "utf8"), stderr: "", seconds: 0 }
        : { exit: -1, stdout: "", stderr: "", seconds: 0, failed: `no file ${m.file}${m.awaits ? " of this commit" : ""}${why ? `: ${why}` : ""}` }
    } else {
      const [program, ...args] = fill(m.run ?? [])
      out = runCommand(program as string, args, site.root, { silenceMs, scratch })
      if (out.ended) out = { ...out, failed: out.ended }
    }
  } finally {
    try {
      rmSync(tmp, { recursive: true, force: true })
    } catch {
      // a temporary path outside what the program may write: the system's to clean
    }
  }
  site.runs.set(key, out)
  return out
}

/** Take a metric's number: run its command in the site's tree and read it, or take its code measure from the site's files. */
export function measure(ctx: Context, m: MetricDef, site: Site = workingSite(ctx)): { value: number | null; exit: number; error?: string } {
  if (m.measure !== undefined) {
    const cm = measureOf(ctx, m.measure)
    if (!cm) return { value: null, exit: -1, error: `no code measure "${m.measure}"` }
    try {
      const source = site.source()
      const files = selectFiles(source, languagesOf(ctx), m)
      const read = cm.measure({ files, source: selectSource(source, m) }, m)
      return typeof read === "number" ? { value: read, exit: 0 } : { value: null, exit: 0, error: read.error }
    } catch (e) {
      return { value: null, exit: -1, error: message(e) }
    }
  }
  if (m.suite !== undefined) {
    let o: SuiteOutcome
    try {
      o = suiteAt(ctx, m.suite, site)
    } catch (e) {
      return { value: null, exit: -1, error: message(e) }
    }
    const v = suiteValue(o, (m.field ?? "failed") as SuiteField)
    return typeof v === "number" ? { value: v, exit: o.run.exit } : { value: null, exit: o.run.exit, error: v.error }
  }
  const kind = kindOf(ctx, kindName(m))
  if (!kind) return { value: null, exit: -1, error: `no metric kind "${m.kind}"` }
  const run = runOf(ctx, m, site)
  if (run.failed) return { value: null, exit: run.exit, error: run.failed }
  if (run.exit !== 0 && !kind.readsExit) {
    const tail = `${run.stderr}${run.stdout}`.trim().split("\n").slice(-3).join(" | ")
    return {
      value: null,
      exit: run.exit,
      error: run.error ? `${m.run?.[0]} could not be started: ${run.error.message}` : `exited ${run.exit}${tail ? `: ${tail}` : ""}`,
    }
  }
  const read = kind.read(run, m)
  return typeof read === "number" ? { value: read, exit: run.exit } : { value: null, exit: run.exit, error: read.error }
}

/** What a metric measures with, in words: its command, or its code measure and selection. */
export function measuredBy(m: MetricConfig): string {
  if (m.suite !== undefined) return `suite ${m.suite}: ${m.field}`
  if (m.file !== undefined) return [m.prepare ? `${m.prepare.join(" ")} &&` : "", `file ${m.file}`].filter(Boolean).join(" ")
  if (m.measure === undefined) return [m.prepare ? `${m.prepare.join(" ")} &&` : "", (m.run ?? []).join(" ")].filter(Boolean).join(" ")
  const sel = [
    m.statistic,
    m.language === undefined ? "" : [m.language].flat().join("+"),
    m.include?.length ? `in ${m.include.join(", ")}` : "",
    m.exclude?.length ? `not ${m.exclude.join(", ")}` : "",
  ].filter(Boolean)
  return `in process: ${m.measure}${sel.length ? `, ${sel.join(", ")}` : ""}`
}

const fmt = (n: number | undefined, unit?: string): string => (n === undefined ? "none" : `${n}${unit ? ` ${unit}` : ""}`)
const delta = (now: number, was: number | undefined): string => {
  if (was === undefined) return ""
  const d = Math.round((now - was) * 1000) / 1000
  return d === 0 ? ", unchanged" : `, ${d > 0 ? "+" : ""}${d}`
}

const find = (ctx: Context, name: string | undefined): MetricDef => {
  const m = metricsOf(ctx).find((x) => x.name === name)
  if (!m) throw new Error(`no metric "${name}" — metrics: ${metricsOf(ctx).map((x) => x.name).join(", ") || "none declared yet"}`)
  return m
}

/** The data file, read and written as the next load reads it. */
const DATA_PATH = (ctx: Context): string => join(ctx.trackerRoot, DATA_FILE)

function writeBound(ctx: Context, name: string, value: number, because: Item | undefined): void {
  const raw = JSON.parse(readFileSync(DATA_PATH(ctx), "utf8")) as Record<string, unknown>
  const plugins = isObject(raw["plugins"]) ? raw["plugins"] : {}
  const entry = isObject(plugins["metrics"]) ? plugins["metrics"] : {}
  const options = isObject(entry["options"]) ? entry["options"] : {}
  const metrics = isObject(options["metrics"]) ? options["metrics"] : {}
  const current = metrics[name]
  const [suite, field] = name.split(".")
  if (!isObject(current) && suite && field && readSuites(options)[suite]) {
    throw new Error(
      `metric "${name}" is suite ${suite}'s own: declare it to give it a bound — "${name}": { "suite": "${suite}", "field": "${field}", "atMost": … } under plugins.metrics.options.metrics in ${ctx.trackerDir}/${DATA_FILE}`,
    )
  }
  if (!isObject(current)) throw new Error(`metric "${name}" is not declared in ${ctx.trackerDir}/${DATA_FILE}`)
  const bound = BOUNDS.find((b) => num(current[b]))
  if (!bound) throw new Error(`metric "${name}" has no bound to move — give it atMost, atLeast or equals in ${ctx.trackerDir}/${DATA_FILE}`)
  const { because: _was, ...rest } = current
  const next = { ...rest, [bound]: value, ...(because ? { because: because.meta.id } : {}) }
  const nextOptions = { ...options, metrics: { ...metrics, [name]: next } }
  readMetrics(nextOptions)
  writeJson(DATA_PATH(ctx), { ...raw, plugins: { ...plugins, metrics: { ...entry, options: nextOptions } } })
}

/** Eight blocks for a trend at a glance. */
const SPARK = "▁▂▃▄▅▆▇█"
export function sparkline(values: number[]): string {
  const lo = Math.min(...values), hi = Math.max(...values)
  return values.map((v) => SPARK[hi === lo ? 3 : Math.round(((v - lo) / (hi - lo)) * 7)]).join("")
}

/** A record of the numbers taken at a site, each judged against its bound. */
function takeAll(
  ctx: Context,
  wanted: MetricDef[],
  site: Site,
  progress: Progress = NO_PROGRESS,
  counted = true,
): { values: MetricRecord["values"]; errors: Map<string, string> } {
  const values: MetricRecord["values"] = {}
  const errors = new Map<string, string>()
  for (const [i, m] of wanted.entries()) {
    // The metrics taken of those asked, the stage named by the one being taken (specs/progress-long-work-says-how-far, §6).
    if (counted) progress.overall(i, wanted.length, "metrics")
    progress.stage(m.name)
    const r = measure(ctx, m, site)
    if (r.value === null) {
      values[m.name] = { value: null, exit: r.exit, holds: false }
      errors.set(m.name, r.error ?? "no number")
    } else values[m.name] = { value: r.value, exit: r.exit, holds: judge(m, r.value).holds }
  }
  return { values, errors }
}

const writeRecord = (ctx: Context, record: MetricRecord): string => {
  mkdirSync(recordsDir(ctx), { recursive: true })
  const file = `${record.commit}-${randomUUID().slice(0, 8)}.json`
  writeJson(join(recordsDir(ctx), file), record)
  return file
}

const commitDate = (ctx: Context, commit: string): string | undefined => git(ctx, "log", "-1", "--format=%cI", commit) ?? undefined

/**
 * Measure past commits of the first-parent line and record each: code measures read the commit from git's
 * objects; commands run in one temporary worktree, checked out at each commit in turn and removed at the end.
 * The working tree is never touched. A commit already recorded for every wanted metric is skipped.
 */
export function backfill(
  ctx: Context,
  wanted: MetricDef[],
  opts: { since?: string; last?: number; every?: number; again?: boolean },
  progress: Progress = NO_PROGRESS,
): { recorded: { commit: string; values: MetricRecord["values"]; errors: Map<string, string> }[]; skipped: number } {
  const range = opts.since ? `${opts.since}..HEAD` : "HEAD"
  const all = (git(ctx, "rev-list", "--first-parent", "--reverse", range) ?? "").split("\n").filter(Boolean)
  const limited = opts.last !== undefined || !opts.since ? all.slice(-(opts.last ?? 30)) : all
  const every = opts.every ?? 1
  const picked = limited.filter((_, i) => (limited.length - 1 - i) % every === 0)
  const have = new Map<string, Set<string>>()
  for (const r of readRecords(ctx)) {
    const s = have.get(r.commit) ?? new Set<string>()
    for (const [n, v] of Object.entries(r.values)) if (typeof v.value === "number") s.add(n)
    have.set(r.commit, s)
  }
  const todo = opts.again ? picked : picked.filter((c) => !wanted.every((m) => have.get(c)?.has(m.name)))
  const recorded: { commit: string; values: MetricRecord["values"]; errors: Map<string, string> }[] = []
  if (!todo.length) return { recorded, skipped: picked.length }
  const needsTree = wanted.some((m) => m.measure === undefined)
  const tree = join(tmpdir(), `naima-backfill-${randomUUID().slice(0, 8)}`)
  if (needsTree && git(ctx, "worktree", "add", "--detach", "--quiet", tree, todo[0] as string) === null) {
    throw new Error(`could not make a temporary worktree at ${tree} — git worktree add failed`)
  }
  try {
    for (const [i, commit] of todo.entries()) {
      // The commits measured of those to measure (specs/progress-long-work-says-how-far, §6).
      progress.overall(i, todo.length, "commits")
      if (needsTree) {
        const at = (...args: string[]) => spawnSync("git", ["-C", tree, ...args], { encoding: "utf8" }).status === 0
        if (!at("checkout", "--quiet", "--detach", "--force", commit) || !at("clean", "-q", "-ffdx")) {
          throw new Error(`could not check out ${commit} in ${tree}`)
        }
      }
      let source: CodeSource | undefined
      const site: Site = { root: tree, source: () => (source ??= commitSource(ctx.root, commit, [ctx.trackerDir])), runs: new Map(), suites: new Map() }
      const { values, errors } = takeAll(ctx, wanted, site, progress, false)
      const date = commitDate(ctx, commit)
      writeRecord(ctx, { commit, dirty: false, at: ctx.now().toISOString(), ...(date ? { date } : {}), backfill: true, values })
      recorded.push({ commit, values, errors })
    }
  } finally {
    if (needsTree) {
      git(ctx, "worktree", "remove", "--force", tree)
      git(ctx, "worktree", "prune")
    }
  }
  return { recorded, skipped: picked.length - todo.length }
}

/** A metric's points as the plot draws them. */
export function seriesOf(ctx: Context, m: MetricDef, last?: number): Series {
  const h = history(ctx, m.name)
  const pts = (last === undefined ? h : h.slice(-last)).map((x) => ({ commit: x.commit, date: x.date, value: x.value }))
  const b = boundOf(m)
  const unit = m.unit ?? (m.measure ? measureUnit(m.measure) : undefined)
  return {
    name: m.name,
    ...(m.says ? { says: m.says } : {}),
    ...(unit ? { unit } : {}),
    better: betterOf(m),
    ...(b && BOUNDS.some((k) => num(m[k])) ? { bound: { word: BOUND_WORD[b.bound], value: b.value } } : {}),
    points: pts,
  }
}

/** A record's place on the trunk's commit axis: its position, its commit and that commit's date. */
type Placed = { pos: number; commit: string; date: string }

/** A metric along the trunk, as the new UI's metrics screen draws it. */
export interface TimelineMetric {
  name: string
  says?: string
  unit?: string
  better: "higher" | "lower" | "neither"
  bound?: { word: string; value: number }
  /** The name the screen shows, when the declaration gives one. */
  label?: string
  /** What it measures and how to read it, and links to further reading, when the declaration gives them. */
  description?: string
  references?: Reference[]
  /** One of the key numbers: a card at the top of the screen. */
  card: boolean
  /** A card's place among the cards, when its declaration gives one: the cards are shown in that order, those without one after, in the list's order. */
  cardPlace?: number
  group?: string
  /** For a code measure: which one (complexity, function-size…) and, per function, which statistic of it: Home's band
   *  face pairs two statistics of one measure. */
  measure?: string
  statistic?: string
  /** Each record with a value, oldest first: [position, value, commit, date]. */
  points: [number, number, string, string][]
  /** Each record whose run failed and took no value: [position, commit, date]. */
  fails: [number, string, string][]
  /** At a selected commit: the record that holds then, the commit's own (exact) or the last one at or before it; null when none does. */
  at?: { value: number; commit: string; date: string; exact: boolean } | null
}

/**
 * The metrics along the trunk, for the new UI: positions count the trunk's commits (the first-parent line up to
 * HEAD), oldest first, and a commit off it takes the position of the last trunk commit made at or before its time.
 */
export interface Timeline {
  /** How many commits the trunk has: positions run from 0 to n - 1. */
  n: number
  head: string
  /** The first position of each day, with the day. */
  days: [number, string][]
  /** The newest record on the trunk's history, or null. */
  lastRecord: Placed | null
  /** The selected commit, or null when live. */
  moment: (Placed & { onTrunk: boolean }) | null
  metrics: TimelineMetric[]
}

const lines = (s: string | null): string[] => (s ?? "").split("\n").filter(Boolean)

/** How many key-number cards there are when no metric says it is one: the first that have records. */
const DEFAULT_CARDS = 6

/** The metrics along the trunk, and each one's record at `at` (a full hash) when a commit is selected. */
export function timelineOf(ctx: Context, metrics: MetricDef[], at?: string): Timeline {
  const { trunk, index, reach, place, days } = trunkOf(ctx)
  // Each reachable commit's latest record, placed, oldest first.
  const latest = new Map<string, MetricRecord>()
  for (const r of readRecords(ctx)) {
    if (!reach.has(r.commit)) continue
    const prior = latest.get(r.commit)
    if (!prior || prior.at < r.at) latest.set(r.commit, r)
  }
  const placed = [...latest.values()].map((r) => ({ r, p: place(r.commit, reach.get(r.commit) ?? r.date ?? "") }))
    .sort((a, b) => a.p.pos - b.p.pos || Date.parse(a.p.date) - Date.parse(b.p.date))
  let moment: Timeline["moment"] = null
  let own: MetricRecord | undefined
  if (at) {
    const date = reach.get(at) ?? git(ctx, "log", "-1", "--format=%cI", at) ?? ""
    moment = { ...place(at, date), onTrunk: index.has(at) }
    own = readRecords(ctx).filter((r) => r.commit === at).sort((a, b) => (a.at < b.at ? 1 : -1))[0]
  }
  return timelineRest(metrics, trunk, days, placed, moment, own)
}

/** The trunk's commits, oldest first, and how any commit is placed on it: what every value-against-time graph's x axis counts. */
function trunkOf(ctx: Context) {
  // One git log for both: every reachable commit with its parents, newest first; the trunk is the chain of first parents from the
  // newest (what `--first-parent` walks), a process the less, which on Windows costs some 35 ms or more.
  const all = lines(git(ctx, "log", "--format=%H %cI %P", "HEAD")).map((l) => {
    const [commit = "", date = "", first = ""] = l.split(" ")
    return { commit, date, first }
  })
  const byCommit = new Map(all.map((c) => [c.commit, c]))
  const chain: { commit: string; date: string; t: number }[] = []
  for (let c = all[0]; c; c = c.first ? byCommit.get(c.first) : undefined) chain.push({ commit: c.commit, date: c.date, t: Date.parse(c.date) })
  const trunk = chain.reverse()
  const index = new Map(trunk.map((c, i) => [c.commit, i]))
  // The last trunk commit at or before a time: where a commit off the trunk stands.
  const posAt = (t: number): number => {
    let lo = 0, hi = trunk.length - 1, r = 0
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      if (trunk[mid]!.t <= t) (r = mid), (lo = mid + 1)
      else hi = mid - 1
    }
    return r
  }
  const reach = new Map(all.map((c) => [c.commit, c.date] as const))
  const place = (commit: string, date: string): Placed => ({ commit, date, pos: index.get(commit) ?? posAt(Date.parse(date)) })
  const days: [number, string][] = []
  trunk.forEach((c, i) => {
    const d = c.date.slice(0, 10)
    if (days.at(-1)?.[1] !== d) days.push([i, d])
  })
  return { trunk, index, reach, place, days }
}

/** The metrics drawn on the trunk: each placed record's value of each metric, and its record at the moment. */
function timelineRest(
  metrics: MetricDef[],
  trunk: { commit: string; date: string }[],
  days: [number, string][],
  placed: { r: MetricRecord; p: Placed }[],
  moment: Timeline["moment"],
  own: MetricRecord | undefined,
): Timeline {
  const marked = (m: MetricDef): boolean => m.card === true || typeof m.card === "number"
  const someCard = metrics.some(marked)
  let defaults = 0
  const out = metrics.map((m): TimelineMetric => {
    const points: TimelineMetric["points"] = []
    const fails: TimelineMetric["fails"] = []
    for (const { r, p } of placed) {
      const v = r.values[m.name]
      if (!v) continue
      if (typeof v.value === "number") points.push([p.pos, v.value, p.commit, p.date.slice(0, 10)])
      else fails.push([p.pos, p.commit, p.date.slice(0, 10)])
    }
    const b = boundOf(m)
    const unit = m.unit ?? (m.measure ? measureUnit(m.measure) : undefined)
    const card = someCard ? marked(m) : points.length > 0 && defaults++ < DEFAULT_CARDS
    const row: TimelineMetric = {
      name: m.name,
      ...(m.label ? { label: m.label } : {}),
      ...(m.says ? { says: m.says } : {}),
      ...(m.description ? { description: m.description } : {}),
      ...(m.references?.length ? { references: m.references } : {}),
      ...(unit ? { unit } : {}),
      better: betterOf(m),
      ...(b && BOUNDS.some((k) => num(m[k])) ? { bound: { word: BOUND_WORD[b.bound], value: b.value } } : {}),
      card,
      ...(typeof m.card === "number" ? { cardPlace: m.card } : {}),
      ...(m.group ? { group: m.group } : {}),
      ...(m.measure ? { measure: m.measure } : {}),
      ...(m.statistic ? { statistic: m.statistic } : {}),
      points,
      fails,
    }
    if (moment) {
      const mine = own?.values[m.name]?.value
      if (typeof mine === "number") row.at = { value: mine, commit: moment.commit, date: moment.date.slice(0, 10), exact: true }
      else {
        const before = points.filter((q) => q[0] <= moment!.pos).at(-1)
        row.at = before ? { value: before[1], commit: before[2], date: before[3], exact: before[2] === moment.commit } : null
      }
    }
    return row
  })
  const last = placed.at(-1)?.p ?? null
  return {
    n: trunk.length,
    head: trunk.at(-1)?.commit ?? "",
    days,
    lastRecord: last ? { ...last, date: last.date.slice(0, 10) } : null,
    moment: moment ? { ...moment, date: moment.date.slice(0, 10) } : null,
    metrics: out,
  }
}

/** A view of `naima ui`: the shape the `ui-views` point takes, declared here since plugins never import each other. */
interface UiView {
  name: string
  title: string
  says: string
  /** With `?at=<commit>` it is rendered from the files as they are, `params.at` the commit's full hash. */
  moments?: boolean
  /** The new interface has a screen of its own for it: not also shown as a tab. */
  screen?: boolean
  render(params: Record<string, string[]>, ctx: Context): { data: unknown; html: string; css?: string }
}

/**
 * The metrics, picked and over a range of commits, as `naima ui` shows them: rendered from the records at each
 * request. `metric` names the metrics (all when absent), `from` and `to` the first and last commit, by any prefix.
 */
export const metricsView: UiView = {
  name: "metrics",
  title: "Metrics",
  says:
    "the project's metrics along the commit timeline: a chart and a table of each, for the metrics and the commits picked; its data's `timeline` places every record on the trunk's commit axis for the new UI, and with `?at=<commit>` each metric's record at that commit; with `?part=timeline`, the timeline alone",
  moments: true,
  screen: true,
  render(params, ctx) {
    const all = metricsOf(ctx)
    // `?part=timeline`: the timeline alone, what the failed-tests screen reads, without the series it does not show.
    if (params["part"]?.[0] === "timeline") return { data: { timeline: timelineOf(ctx, all, params["at"]?.[0]) }, html: "" }
    const wanted = params["metric"]?.filter((n) => all.some((m) => m.name === n)) ?? []
    const picked = wanted.length ? all.filter((m) => wanted.includes(m.name)) : all
    const commits = historyTable(ctx, all.map((m) => m.name)).map(({ commit, date }) => ({ commit, date }))
    const at = (ref: string | undefined, fallback: number): number => {
      const i = ref ? commits.findIndex((c) => c.commit.startsWith(ref)) : -1
      return i < 0 ? fallback : i
    }
    let lo = at(params["from"]?.[0], 0)
    let hi = at(params["to"]?.[0], commits.length - 1)
    if (lo > hi) [lo, hi] = [hi, lo]
    const inRange = new Set(commits.slice(lo, hi + 1).map((c) => c.commit))
    const series = picked.map((m) => {
      const s = seriesOf(ctx, m)
      return { ...s, points: s.points.filter((p) => inRange.has(p.commit)) }
    })
    const from = commits[lo]?.commit
    const to = commits[hi]?.commit
    const sel = {
      metrics: all.map((m) => ({ name: m.name, ...(m.says ? { says: m.says } : {}) })),
      picked: picked.map((m) => m.name),
      commits,
      ...(from ? { from } : {}),
      ...(to ? { to } : {}),
    }
    const timeline = timelineOf(ctx, all, params["at"]?.[0])
    return { data: { ...sel, series, timeline }, html: selectionPage(sel, series), css: REPORT_CSS }
  },
}

/** How a metric's value came to be: a suite's run, run then or reused, a command, a code measure, or a file. */
export type RunHow =
  | {
    kind: "suite"
    suite: string
    /** The suite's run, from the data directory: test-runs/<suite>/<file>. */
    run: string
    /** True when the record reused an earlier run whose inputs were the same, instead of running the suite. */
    reused: boolean
    /** The commit and the time of the run the value comes from. */
    commit: string
    at: string
    command: string
    exit: number
    seconds: number
    counts: { passed: number; failed: number; skipped: number; total: number }
    error?: string
    /** The end of the run's log, as recorded (private infrastructure already replaced); empty when it kept none. */
    log: string
  }
  | { kind: "command"; command: string }
  | { kind: "measure"; measure: string }
  | { kind: "file"; file: string }

/** The record of the run that measured a metric at a commit, as a point of the UI's value-against-time graph opens it. */
export interface RunRecord {
  metric: string
  says?: string
  unit?: string
  commit: string
  /** Whether a record of that commit holds a value of the metric (or a failed run of it). */
  found: boolean
  /** The record file, from the data directory, and when it was made. */
  record?: { file: string; at: string; dirty: boolean; backfill: boolean }
  value?: number | null
  exit?: number
  holds?: boolean
  /** The metric's bound, when it has one: a budget, a floor or a baseline. */
  bound?: { word: string; value: number }
  how?: RunHow
}

/** The longest end of a run's log a run record carries, in lines. */
const RUN_LOG_LINES = 80

/** The record of the run that measured `metric` at `commit` (a full hash, or a prefix of one): the commit's latest record. */
export function runRecordOf(ctx: Context, metrics: MetricDef[], name: string, commit: string): RunRecord {
  const m = metrics.find((x) => x.name === name)
  if (!m) throw new Error(`no metric ${name}`)
  const files = recordFiles(ctx).filter((r) => commit.length >= 4 && r.record.commit.startsWith(commit) && r.record.values[name])
    .sort((a, b) => (a.record.at < b.record.at ? 1 : -1))
  const base: RunRecord = {
    metric: m.name,
    ...(m.says ? { says: m.says } : {}),
    ...(m.unit ? { unit: m.unit } : m.measure && measureUnit(m.measure) ? { unit: measureUnit(m.measure)! } : {}),
    commit: files[0]?.record.commit ?? commit,
    found: files.length > 0,
  }
  const b = boundOf(m)
  if (b && BOUNDS.some((k) => num(m[k]))) base.bound = { word: BOUND_WORD[b.bound], value: b.value }
  const latest = files[0]
  if (!latest) return base
  const r = latest.record
  const v = r.values[name]!
  const out: RunRecord = {
    ...base,
    record: { file: `${DIR}/${latest.file}`, at: r.at, dirty: !!r.dirty, backfill: !!r.backfill },
    value: v.value,
    exit: v.exit,
    holds: v.holds,
  }
  if (m.suite) {
    const path = r.runs?.[m.suite]
    const run = path ? readSuiteRun(ctx, path) : null
    if (path && run) {
      // Reused: the run is another commit's, or an earlier record of this commit already stood on it.
      const earlier = recordFiles(ctx).some((o) => o.record.at < r.at && o.record.runs?.[m.suite!] === path)
      let log = ""
      if (run.log) {
        try {
          log = readFileSync(join(ctx.trackerRoot, dirname(path), run.log), "utf8").split("\n").slice(-RUN_LOG_LINES - 1).join("\n").trimEnd()
        } catch {
          log = ""
        }
      }
      out.how = {
        kind: "suite",
        suite: m.suite,
        run: path,
        reused: run.commit !== r.commit || earlier,
        commit: run.commit,
        at: run.at,
        command: [...(run.prepare ? [...run.prepare, "&&"] : []), ...run.command].join(" "),
        exit: run.exit,
        seconds: run.seconds,
        counts: run.counts,
        ...(run.error ? { error: run.error } : {}),
        log,
      }
    }
  } else if (m.run) out.how = { kind: "command", command: [...(m.prepare ? [...m.prepare, "&&"] : []), ...m.run].join(" ") }
  else if (m.measure) out.how = { kind: "measure", measure: m.measure }
  else if (m.file) out.how = { kind: "file", file: m.file }
  return out
}

/**
 * The record of the run that measured a metric at a commit, for the new UI: `metric` names the metric and `commit`
 * the commit, by its hash or a prefix of it; its data is the run record (runRecordOf). It has no tab: a point of a
 * value-against-time graph opens it.
 */
export const metricRunView: UiView = {
  name: "metric-run",
  title: "Metric run",
  says:
    "the record of the run that measured a metric at a commit, for a point of the new UI's value-against-time graph: `?metric=<name>&commit=<hash>` gives the value, whether it held its bound, when it was recorded and how it was taken — a test suite's run with its counts, its time and the end of its log, or the earlier run it reused; a command; a code measure",
  screen: true,
  render(params, ctx) {
    const metric = params["metric"]?.[0]
    const commit = params["commit"]?.[0]
    if (!metric || !commit) throw new Error("metric-run needs metric=<name> and commit=<hash>")
    const data = runRecordOf(ctx, metricsOf(ctx), metric, commit)
    const rows = [
      ["metric", data.metric],
      ["commit", data.commit],
      ["value", data.found ? String(data.value ?? "none") : "no record"],
      ["holds", data.holds === undefined ? "" : data.holds ? "yes" : "no"],
      ["how", data.how ? data.how.kind + (data.how.kind === "suite" && data.how.reused ? " (reused)" : "") : ""],
    ]
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
    return { data, html: `<table>${rows.map(([k, v]) => `<tr><th>${esc(k!)}</th><td>${esc(v!)}</td></tr>`).join("")}</table>` }
  },
}

/**
 * A value-against-time history of one test or property, for the new UI: its series on the trunk's commit axis (as the
 * metrics screen's timeline places them), and beside each series' points the run each came from, which a point opens.
 * The metrics plugin gives a test item's (`test-history`), the verifier a property's (`property-history`).
 */
export interface History {
  item: string
  title: string
  kind: "test" | "property"
  /** The series as metrics of a timeline: a test's result (1 passed, 0 failed) and its duration. */
  timeline: Timeline
  /** By series, the run behind each point and each failure, in the same order: what `run=<id>` opens. */
  runs: Record<string, { points: string[]; fails: string[] }>
  /** With `run=<id>`: the record of that run. */
  record?: HistoryRecord
}

/** The record of the run behind a point of a history: what it found, how, and whether it reused an earlier run. */
export interface HistoryRecord {
  run: string
  found: boolean
  commit?: string
  at?: string
  /** passed or failed for a test; holds, violated, error or unknown for a property. */
  result?: string
  good?: boolean
  /** The value was not measured by this run but taken over from an earlier one: which, and how. */
  reused?: { from: string; commit?: string; at?: string; how: string }
  rows: { label: string; value: string; mono?: boolean }[]
  /** For a test: each test of the item in the run, with its result, its time and what the runner said of a failure. */
  tests?: { name: string; result: string; seconds?: number; message?: string }[]
  /** The end of the run's log or output, private infrastructure already replaced. */
  log: string
}

/** One run of a test item: a record's suite run (run then or reused) or a recorded run no record names. */
interface TestPoint {
  id: string
  commit: string
  date: string
  recordedAt?: string
  path: string
  run: SuiteRun
  reused: boolean
}

/** The suite runs that speak for a test item, each where it stands on the trunk, oldest first. */
function testPoints(ctx: Context, item: Item): { tests: (r: SuiteRun) => SuiteRun["tests"]; points: TestPoint[] } {
  const names = fieldValue(item, TEST_NAMES) ?? []
  const only = fieldValue(item, TEST_SUITE)
  const tests = (r: SuiteRun) => r.tests.filter((t) => names.some((p) => testMatches(p, t)))
  const runs = new Map<string, SuiteRun>()
  const read = (path: string): SuiteRun | null => {
    if (!runs.has(path)) {
      const r = readSuiteRun(ctx, path)
      if (r) runs.set(path, r)
    }
    return runs.get(path) ?? null
  }
  const points: TestPoint[] = []
  const used = new Set<string>()
  // Which record made a run, and which reused it, is told by commits, never by the records' order: records written
  // in the same instant (a fixed clock, a fast machine) tie on `at`, and their files then come in any order.
  const madeAt = new Set<string>()
  const records = recordFiles(ctx).map((f) => f.record).sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0))
  for (const rec of records) {
    for (const [suite, path] of Object.entries(rec.runs ?? {})) {
      if (only !== undefined && suite !== only) continue
      const run = read(path)
      if (!run || run.error || !tests(run).some((t) => t.result !== "skipped")) continue
      const reused = run.commit !== rec.commit || madeAt.has(`${path}@${rec.commit}`)
      if (run.commit === rec.commit) madeAt.add(`${path}@${rec.commit}`)
      used.add(path)
      points.push({ id: `${path}@${rec.commit}`, commit: rec.commit, date: rec.date ?? run.date ?? rec.at, recordedAt: rec.at, path, run, reused })
    }
  }
  // A run recorded with no record naming it stands at its own commit.
  const suites = existsSync(join(ctx.trackerRoot, RUNS_DIR)) ? readdirSync(join(ctx.trackerRoot, RUNS_DIR)) : []
  for (const suite of suites) {
    if (only !== undefined && suite !== only) continue
    for (const { path, run } of recordedRuns(ctx, suite)) {
      if (used.has(path) || run.error || !run.commit || !tests(run).some((t) => t.result !== "skipped")) continue
      points.push({ id: `${path}@${run.commit}`, commit: run.commit, date: run.date ?? run.at, path, run, reused: false })
    }
  }
  return { tests, points }
}

/** A test item's history: its result and its duration at each run that ran its tests, placed on the trunk. */
export function testHistoryOf(ctx: Context, ref: string, at?: string, open?: string): History {
  const item = ctx.repo.resolve(ref)
  if (item.type !== "tests") throw new Error(`${label(item)} is not a test`)
  const { trunk, index, reach, place, days } = trunkOf(ctx)
  const { tests, points } = testPoints(ctx, item)
  const placed = points.map((p) => ({ p, at: place(p.commit, reach.get(p.commit) ?? p.date) }))
    .sort((a, b) => a.at.pos - b.at.pos || (a.p.recordedAt ?? a.p.run.at).localeCompare(b.p.recordedAt ?? b.p.run.at))
  const result: TimelineMetric = {
    name: "result",
    label: "Result",
    says: "1 when every test of the item that ran passed, 0 when one failed",
    better: "higher",
    card: false,
    points: [],
    fails: [],
  }
  const duration: TimelineMetric = {
    name: "duration",
    label: "Duration",
    says: "the seconds the item's tests took, as the runner reported them",
    unit: "s",
    better: "lower",
    card: false,
    points: [],
    fails: [],
  }
  const ofResult = { points: [] as string[], fails: [] as string[] }
  const ofDuration = { points: [] as string[], fails: [] as string[] }
  const runs: History["runs"] = { result: ofResult, duration: ofDuration }
  for (const { p, at: q } of placed) {
    const ran = tests(p.run).filter((t) => t.result !== "skipped")
    const failed = ran.some((t) => t.result === "failed")
    const day = q.date.slice(0, 10)
    result.points.push([q.pos, failed ? 0 : 1, q.commit, day])
    ofResult.points.push(p.id)
    const timed = ran.filter((t) => typeof t.seconds === "number")
    if (timed.length) {
      duration.points.push([q.pos, Math.round(timed.reduce((s, t) => s + t.seconds!, 0) * 1000) / 1000, q.commit, day])
      ofDuration.points.push(p.id)
    }
    if (failed) {
      duration.fails.push([q.pos, q.commit, day])
      ofDuration.fails.push(p.id)
    }
  }
  let moment: Timeline["moment"] = null
  if (at) {
    const date = reach.get(at) ?? git(ctx, "log", "-1", "--format=%cI", at) ?? ""
    moment = { ...place(at, date), onTrunk: index.has(at) }
    for (const m of [result, duration]) {
      const before = m.points.filter((x) => x[0] <= moment!.pos).at(-1)
      m.at = before ? { value: before[1], commit: before[2], date: before[3], exact: before[2] === at } : null
    }
  }
  const last = placed.at(-1)?.at ?? null
  const history: History = {
    item: `${item.type}/${item.slug}`,
    title: item.meta.title,
    kind: "test",
    timeline: {
      n: trunk.length,
      head: trunk.at(-1)?.commit ?? "",
      days,
      lastRecord: last ? { ...last, date: last.date.slice(0, 10) } : null,
      moment: moment ? { ...moment, date: moment.date.slice(0, 10) } : null,
      metrics: duration.points.length || duration.fails.length ? [result, duration] : [result],
    },
    runs,
  }
  if (open !== undefined) history.record = testRecordOf(ctx, tests, points, open)
  return history
}

/** The record of one run of a test item, by the id its point carries. */
function testRecordOf(ctx: Context, tests: (r: SuiteRun) => SuiteRun["tests"], points: TestPoint[], id: string): HistoryRecord {
  const p = points.find((x) => x.id === id)
  if (!p) return { run: id, found: false, rows: [], log: "" }
  const mine = tests(p.run)
  const ran = mine.filter((t) => t.result !== "skipped")
  const failed = ran.filter((t) => t.result === "failed")
  const seconds = ran.filter((t) => typeof t.seconds === "number").reduce((s, t) => s + t.seconds!, 0)
  let log = ""
  if (p.run.log) {
    try {
      log = readFileSync(join(ctx.trackerRoot, dirname(p.path), p.run.log), "utf8").split("\n").slice(-RUN_LOG_LINES - 1).join("\n").trimEnd()
    } catch {
      log = ""
    }
  }
  return {
    run: id,
    found: true,
    commit: p.commit,
    at: p.recordedAt ?? p.run.at,
    result: failed.length ? "failed" : "passed",
    good: failed.length === 0,
    ...(p.reused
      ? { reused: { from: p.path, commit: p.run.commit, at: p.run.at, how: "the suite was not run again: its inputs were those of this earlier run" } }
      : {}),
    rows: [
      { label: "Result", value: failed.length ? `${failed.length} of ${ran.length} failed` : `${ran.length} passed` },
      { label: "Took", value: `${Math.round(seconds * 1000) / 1000} s` },
      { label: "Suite", value: p.run.suite },
      { label: "Command", value: [...(p.run.prepare ? [...p.run.prepare, "&&"] : []), ...p.run.command].join(" "), mono: true },
      { label: "Suite result", value: `${p.run.counts.passed} passed, ${p.run.counts.failed} failed, ${p.run.counts.skipped} skipped, exit ${p.run.exit}` },
      { label: "Run", value: p.path, mono: true },
    ],
    tests: mine.map((t) => ({
      name: t.name,
      result: t.result,
      ...(t.seconds !== undefined ? { seconds: t.seconds } : {}),
      ...(t.message ? { message: t.message } : {}),
    })),
    log,
  }
}

/**
 * A test item's value-against-time history, for the new UI: `item` names it; with `run=<id>` (a point's run) the
 * record of that run as well. It has no tab: the metrics screen and an item's page show it.
 */
export const testHistoryView: UiView = {
  name: "test-history",
  title: "Test history",
  says:
    "a test item's result and duration at every run of its tests, on the trunk's commit axis, each point naming its run: `?item=<id>` gives the history, `&run=<id>` also the record of that run — its tests, its time, its suite's command and counts, the end of its log, or the earlier run it reused",
  moments: true,
  screen: true,
  render(params, ctx) {
    const ref = params["item"]?.[0]
    if (!ref) throw new Error("test-history needs item=<id>")
    const data = testHistoryOf(ctx, ref, params["at"]?.[0], params["run"]?.[0])
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
    const rows = data.timeline.metrics.map((m) => `<tr><th>${esc(m.label ?? m.name)}</th><td>${m.points.length} points</td></tr>`).join("")
    return { data, html: `<h1>${esc(data.title)}</h1><table>${rows}</table>` }
  },
}

const measureUnit = (id: string): string | undefined => builtinMeasures.find((x) => x.id === id)?.unit || undefined

const csvCell = (v: string | number | null): string => (v === null ? "" : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v))

const outPath = (file: string): string => (isAbsolute(file) ? file : resolve(file))

const metricsCommand: Command = {
  name: "metrics",
  says:
    "the project's metrics — each a name and the command or code measure that takes it — run, recorded per commit, held to a budget, a floor or a baseline, and read back along the commit timeline as a trend, a table or a chart; every number with the one it is compared to",
  enforces:
    "numbers are recorded with the commit they measure; a ratcheted bound only tightens, and loosening one is refused without --because naming the item that says why",
  long: {
    reports:
      "run: the metrics taken of those asked, each a stage named by its metric; backfill: the commits measured of those to measure; a metric's own command reports nothing while it runs, so the count moves between metrics",
  },
  usage:
    "metrics [list] | metrics run [name...] [--record] [--emit] [--force <reason>] | metrics bound <name> <value> [--because <item>] | metrics trend <name> | metrics history [name...] [--json | --csv] [--last <n>] | metrics backfill [name...] [--since <ref>] [--last <n>] [--every <n>] [--again] | metrics plot [name...] [--out <file>] [--html] [--last <n>] [--title <t>] | metrics presets [--json]",
  options: [
    {
      name: "--record",
      says:
        "run: write the numbers, with the commit they measure, to metrics/ in the data directory; each suite's run, per test, to test-runs/, its results handed to the test items that name them",
    },
    {
      name: "--emit",
      says:
        "run, with --record: print the record as one last line, NAIMA-METRICS-RECORD followed by its JSON, and exit 0 although a number misses its bound (only a number that could not be taken fails): what a checkpoint reads back from the host that measured, where it writes no record the trunk could commit",
    },
    { name: "--force", says: "run: run the suites again although a recorded run has their inputs, for this reason, which the run records" },
    { name: "--because", says: "bound: the item that says why a bound is loosened — a budget raised, a floor lowered; refused without it" },
    { name: "--json", says: "history: one JSON list of commits, each with its date and values; presets: a ready declaration of every preset" },
    { name: "--csv", says: "history: comma-separated, one row per commit — commit, date, then each metric" },
    { name: "--last", says: "history and plot: only the last n commits recorded; backfill: the last n commits of the first-parent line (default 30)" },
    { name: "--since", says: "backfill: the commits after this ref, on the first-parent line up to HEAD" },
    { name: "--every", says: "backfill: every nth commit, counting back from HEAD, which is always measured" },
    { name: "--again", says: "backfill: measure commits already recorded too" },
    { name: "--out", says: "plot: write the chart to this file instead of printing it" },
    { name: "--html", says: "plot: a page with the chart and a table of where each metric started and where it is now, instead of the bare SVG" },
    { name: "--title", says: "plot: the chart's title" },
  ],
  examples: [
    "metrics",
    "metrics run --record",
    "metrics run tests coverage",
    "metrics run unit --record",
    'metrics run unit --force "a flaky failure to confirm"',
    "metrics bound test-time 140 --because bugs/slow-ci",
    "metrics trend tests",
    "metrics history --csv",
    "metrics backfill --last 50 --every 5",
    "metrics plot coverage complexity --last 50 --out quality.svg",
    "metrics plot --html --out quality.html",
    "metrics presets",
  ],
  run(args, ctx) {
    const p = parse(args, {
      record: { type: "boolean" },
      emit: { type: "boolean" },
      force: { type: "string" },
      because: { type: "string" },
      json: { type: "boolean" },
      csv: { type: "boolean" },
      last: { type: "string" },
      since: { type: "string" },
      every: { type: "string" },
      again: { type: "boolean" },
      out: { type: "string" },
      html: { type: "boolean" },
      title: { type: "string" },
    })
    const [sub = "list", ...rest] = p.positionals
    const head = git(ctx, "rev-parse", "HEAD")
    const last = str(p, "last") === undefined ? undefined : positiveInt(str(p, "last"), 1, `metrics ${sub} --last`)
    // A suite's name stands for its metrics.
    const named = (): MetricDef[] =>
      rest.length
        ? rest.flatMap((n) => {
          const own = metricsOf(ctx).filter((m) => m.suite === n && suitesOf(ctx).some((x) => x.name === n))
          return own.length && !metricsOf(ctx).some((m) => m.name === n) ? own : [find(ctx, n)]
        })
        : metricsOf(ctx)
    if (sub === "list") {
      if (rest.length) throw usageError(this)
      const ms = metricsOf(ctx)
      if (!ms.length) {
        ctx.out(`no metrics declared — plugins.metrics.options.metrics in ${ctx.trackerDir}/${DATA_FILE}; naima metrics presets lists ready ones`)
        return 0
      }
      for (const m of ms) {
        const h = history(ctx, m.name)
        const lastValue = h.at(-1)
        const better = betterOf(m)
        ctx.out(
          `${m.name.padEnd(16)} ${m.measure !== undefined ? "measure" : m.suite !== undefined ? "suite" : kindName(m)}, ${boundText(m)}${
            m.ratchet ? ", ratchet" : ""
          }${better === "neither" ? "" : `, ${better} is better`}; last ${fmt(lastValue?.value, m.unit)}  — ${measuredBy(m)}`,
        )
        if (m.description) ctx.out(`  ${m.description}`)
        for (const r of m.references ?? []) ctx.out(`  see ${r.title}: ${r.url}`)
      }
      for (const s of suitesOf(ctx)) {
        const last = recordedRuns(ctx, s.name).at(-1)?.run
        const said = last
          ? (last.error ? `error on ${last.commit.slice(0, 12)}` : `${last.counts.passed} passed, ${last.counts.failed} failed on ${last.commit.slice(0, 12)}`)
          : "none"
        ctx.out(`suite ${s.name.padEnd(10)} ${s.format}; last run ${said}  — ${suiteCommand(s)}`)
      }
      return 0
    }
    if (sub === "run") {
      const asked = named()
      if (!asked.length) throw new Error(`no metrics declared — plugins.metrics.options.metrics in ${ctx.trackerDir}/${DATA_FILE}`)
      for (const m of asked.filter((m) => !takenHere(m))) ctx.out(`  · ${m.name}: not taken here, only on ${m.platform}`)
      const wanted = asked.filter(takenHere)
      if (!wanted.length) throw new Error("none of these metrics is taken on this system")
      const dirty = (git(ctx, "status", "--porcelain", "--", ".", `:(exclude)${ctx.trackerDir}`) ?? "") !== ""
      const progress = progressFor((l) => ctx.err(l))
      const rerun = str(p, "force")
      if (rerun !== undefined && !rerun.trim()) throw new Error('--force needs a reason: --force "<why the suites run again>"')
      const site = workingSite(ctx, rerun?.trim())
      let taken: ReturnType<typeof takeAll>
      try {
        taken = takeAll(ctx, wanted, site, progress)
        progress.overall(wanted.length, wanted.length, "metrics")
      } finally {
        progress.end()
      }
      const { values, errors } = taken
      let emitted = ""
      const suites = [...(site.suites?.values() ?? [])]
      for (const o of suites) for (const line of suiteLines(ctx, o)) ctx.out(line)
      let failed = 0
      for (const m of wanted) {
        const v = values[m.name]!
        const was = baselineOf(ctx, m.name, head)
        if (v.value === null) {
          failed++
          ctx.out(`  ✗ ${m.name}: no number (was ${fmt(was, m.unit)}) — ${errors.get(m.name)}`)
          continue
        }
        const j = judge(m, v.value)
        if (!j.holds) failed++
        const move = j.moveTo !== undefined ? ` — naima metrics bound ${m.name} ${j.moveTo}` : ""
        ctx.out(
          `  ${j.holds ? "✓" : "✗"} ${m.name}: ${fmt(v.value, m.unit)} (was ${fmt(was, m.unit)}${delta(v.value, was)}; ${boundText(m)}) — ${j.why}${move}`,
        )
      }
      ctx.out(
        `${failed ? `${failed} of ${wanted.length} metrics fail` : `all ${wanted.length} metrics hold`} on ${head?.slice(0, 12) ?? "no commit"}${
          dirty ? " and uncommitted changes" : ""
        }`,
      )
      if (bool(p, "record")) {
        if (!head) throw new Error("nothing to record against: the repository has no commit yet")
        const date = commitDate(ctx, head)
        const runs: Record<string, string> = {}
        for (const o of suites) {
          if (!o.reused) recordSuiteRun(ctx, o, head, dirty, date)
          runs[o.run.suite] = (o.reused ?? o.recorded) as string
        }
        const made: MetricRecord = {
          commit: head,
          dirty,
          at: ctx.now().toISOString(),
          ...(date ? { date } : {}),
          ...(suites.length ? { runs } : {}),
          values,
        }
        const file = writeRecord(ctx, made)
        emitted = JSON.stringify(made)
        const fresh = suites.filter((o) => o.recorded).map((o) => `${ctx.trackerDir}/${o.recorded}`)
        ctx.out(
          `wrote ${ctx.trackerDir}/${DIR}/${file}${
            fresh.length ? ` and ${fresh.join(", ")}, with ${fresh.length > 1 ? "their logs" : "its log"}` : ""
          } — commit them with the work they measure`,
        )
        ctx.reload()
        for (const line of attachToItems(ctx, suites)) ctx.out(line)
      }
      if (bool(p, "emit") && emitted) {
        ctx.out(`${RECORD_LINE} ${emitted}`)
        return Object.values(values).some((v) => v.value === null) ? 1 : 0
      }
      return failed ? 1 : 0
    }
    if (sub === "bound") {
      const [name, raw] = rest
      if (!name || raw === undefined || rest.length > 2 || !Number.isFinite(Number(raw))) throw usageError(this)
      const m = find(ctx, name)
      const value = Number(raw)
      const ref = str(p, "because")
      const because = ref === undefined ? undefined : ctx.repo.resolve(ref)
      if (loosens(m, value) && !because) {
        throw new Error(`moving ${m.name}'s ${boundText(m)} to ${value} loosens it: name the item that says why — --because <item>`)
      }
      writeBound(ctx, m.name, value, because)
      ctx.out(`${m.name}: ${boundText(m)} → ${value}${because ? `, because ${label(because)}` : ""} — written to ${ctx.trackerDir}/${DATA_FILE}`)
      return 0
    }
    if (sub === "trend") {
      const [name] = rest
      if (!name || rest.length > 1) throw usageError(this)
      const m = find(ctx, name)
      const h = history(ctx, m.name)
      if (!h.length) {
        ctx.out(`${m.name}: nothing recorded on this line of history — naima metrics run --record, or naima metrics backfill`)
        return 0
      }
      ctx.out(`${m.name} (${boundText(m)}): ${sparkline(h.map((x) => x.value))}  ${fmt(h[0]?.value, m.unit)} → ${fmt(h.at(-1)?.value, m.unit)}`)
      h.forEach((x, i) =>
        ctx.out(
          `  ${x.commit.slice(0, 12)}  ${x.date.slice(0, 10)}  ${fmt(x.value, m.unit)}${delta(x.value, h[i - 1]?.value)}${
            x.dirty ? "  (uncommitted changes)" : ""
          }`,
        )
      )
      return 0
    }
    if (sub === "history") {
      if (bool(p, "json") && bool(p, "csv")) throw usageError(this)
      const names = named().map((m) => m.name)
      const rows = historyTable(ctx, names, last)
      if (bool(p, "json")) {
        ctx.out(JSON.stringify(rows.map((r) => ({ ...r, values: Object.fromEntries(Object.entries(r.values).filter(([, v]) => v !== null)) })), null, 2))
        return 0
      }
      if (bool(p, "csv")) {
        ctx.out(["commit", "date", ...names].map(csvCell).join(","))
        for (const r of rows) ctx.out([r.commit, r.date, ...names.map((n) => r.values[n] ?? null)].map(csvCell).join(","))
        return 0
      }
      if (!rows.length) {
        ctx.out("nothing recorded on this line of history — naima metrics run --record, or naima metrics backfill")
        return 0
      }
      const widths = names.map((n) => Math.max(n.length, ...rows.map((r) => String(r.values[n] ?? "").length)))
      ctx.out(["commit".padEnd(12), "date".padEnd(10), ...names.map((n, i) => n.padStart(widths[i]!))].join("  "))
      for (const r of rows) {
        ctx.out([r.commit.slice(0, 12), r.date.slice(0, 10), ...names.map((n, i) => String(r.values[n] ?? "·").padStart(widths[i]!))].join("  "))
      }
      return 0
    }
    if (sub === "backfill") {
      const wanted = named()
      if (!wanted.length) throw new Error(`no metrics declared — plugins.metrics.options.metrics in ${ctx.trackerDir}/${DATA_FILE}`)
      const every = str(p, "every") === undefined ? undefined : positiveInt(str(p, "every"), 1, "metrics backfill --every")
      const since = str(p, "since")
      const progress = progressFor((l) => ctx.err(l))
      let filled: ReturnType<typeof backfill>
      try {
        filled = backfill(ctx, wanted, {
          ...(since !== undefined ? { since } : {}),
          ...(last !== undefined ? { last } : {}),
          ...(every !== undefined ? { every } : {}),
          again: bool(p, "again"),
        }, progress)
      } finally {
        progress.end()
      }
      const { recorded, skipped } = filled
      for (const r of recorded) {
        const said = wanted.map((m) => {
          const v = r.values[m.name]?.value
          return `${m.name} ${v === null || v === undefined ? `— (${r.errors.get(m.name)})` : fmt(v, m.unit)}`
        })
        ctx.out(`  ${r.commit.slice(0, 12)}  ${said.join(", ")}`)
      }
      ctx.out(
        `backfilled ${recorded.length} commits${skipped ? `; ${skipped} already recorded` : ""}${
          recorded.length ? ` — wrote ${recorded.length} files in ${ctx.trackerDir}/${DIR}/: commit them` : ""
        }`,
      )
      return 0
    }
    if (sub === "plot") {
      const wanted = named()
      if (!wanted.length) throw new Error(`no metrics declared — plugins.metrics.options.metrics in ${ctx.trackerDir}/${DATA_FILE}`)
      const series = wanted.map((m) => seriesOf(ctx, m, last))
      const title = str(p, "title")
      const doc = bool(p, "html") ? htmlReport(series, title) : plotSvg(series, title)
      const file = str(p, "out")
      if (file === undefined) {
        ctx.out(doc)
        return 0
      }
      const path = outPath(file)
      try {
        writeFileAtomic(path, doc + "\n")
      } catch (e) {
        throw new Error(`could not write ${file}: ${message(e)} — print it instead: naima metrics plot … > ${file}`)
      }
      ctx.out(`wrote ${file}: ${series.map((s) => `${s.name} (${s.points.length} commits)`).join(", ")}`)
      return 0
    }
    if (sub === "presets") {
      if (rest.length) throw usageError(this)
      if (bool(p, "json")) {
        ctx.out(JSON.stringify(Object.fromEntries(Object.keys(PRESETS).map((id) => [id, { preset: id }])), null, 2))
        return 0
      }
      for (const [id, pr] of Object.entries(PRESETS)) {
        const better = pr.better === "neither" ? "" : `; ${pr.better} is better`
        ctx.out(`  ${id.padEnd(24)} ${measuredBy(pr)}${pr.unit ? ` (${pr.unit})` : ""}${better} — ${pr.says}`)
      }
      ctx.out(
        `declare one: "<name>": { "preset": "<id>" } under plugins.metrics.options.metrics in ${ctx.trackerDir}/${DATA_FILE}; any key beside it overrides the preset's`,
      )
      return 0
    }
    throw usageError(this)
  },
}

/** Where every metric stands on the last commit recorded, against the one before and its bound: for summary, the board and the queue. */
export interface MetricStanding {
  metric: string
  value: number | null
  was: number | null
  unit?: string
  bound: string
  holds: boolean
  better: "higher" | "lower" | "neither"
  /** better, worse, unchanged, up or down: the change from the commit recorded before. */
  change: string | null
  trend: string
  commit: string
}

export function standings(ctx: Context): MetricStanding[] {
  const ms = metricsOf(ctx)
  if (!ms.length) return []
  const rows = latestOnLine(ctx)
  const lastRow = rows.at(-1)
  if (!lastRow) return []
  return ms.map((m) => {
    const h = history(ctx, m.name)
    const v = lastRow.record.values[m.name]
    const value = typeof v?.value === "number" ? v.value : null
    const prior = h.filter((x) => x.commit !== lastRow.commit).at(-1)
    const better = betterOf(m)
    const d = value === null || !prior ? null : Math.round((value - prior.value) * 1000) / 1000
    const change = d === null
      ? null
      : d === 0
      ? "unchanged"
      : better === "neither"
      ? (d > 0 ? "up" : "down")
      : (d > 0) === (better === "higher")
      ? "better"
      : "worse"
    return {
      metric: m.name,
      value,
      was: prior?.value ?? null,
      ...(m.unit ? { unit: m.unit } : {}),
      bound: boundText(m),
      holds: value !== null && judge(m, value).holds,
      better,
      change,
      trend: h.length > 1 ? sparkline(h.slice(-12).map((x) => x.value)) : "",
      commit: lastRow.commit,
    }
  })
}

const standingLine = (s: MetricStanding, width: number): string => {
  const was = s.was === null ? "" : `was ${fmt(s.was, s.unit)}, ${s.change}; `
  return `  ${s.holds ? "✓" : "✗"} ${s.metric.padEnd(width)}  ${s.value === null ? "no number" : fmt(s.value, s.unit)} (${was}${s.bound})${
    s.trend ? `  ${s.trend}` : ""
  }`
}

const summarySection: SummarySection = {
  name: "metrics",
  alongside: true,
  render(ctx) {
    const declared = metricsOf(ctx).length > 0
    const data = standings(ctx)
    return rendered(data, (rows) => {
      if (!declared) return []
      if (!rows.length) return ["  nothing recorded yet — naima metrics run --record"]
      const width = Math.max(...rows.map((r) => r.metric.length))
      return [...rows.map((r) => standingLine(r, width)), `  on ${rows[0]!.commit.slice(0, 12)} — naima metrics history, naima metrics plot`]
    })
  },
}

const boundReasons: Check = {
  name: "metric-bound-because",
  says: "a metric's `because` names an item of the tracker",
  run(ctx) {
    const out: Finding[] = []
    for (const m of metricsOf(ctx)) {
      if (m.because !== undefined && !ctx.repo.items.some((i) => i.meta.id === m.because)) {
        out.push({ level: "problem", message: `metric ${m.name}: because names ${m.because}, which is no item` })
      }
      if (m.measure !== undefined) {
        if (!measureOf(ctx, m.measure)) out.push({ level: "problem", message: `metric ${m.name}: no code measure "${m.measure}"` })
        continue
      }
      if (m.suite !== undefined) continue
      const kind = kindName(m)
      if (!kindOf(ctx, kind)) out.push({ level: "problem", message: `metric ${m.name}: no metric kind "${kind}"` })
    }
    return out
  },
}

/** The lines a suite's run is printed as: its counts, how it came to be — run, reused, run again — and its failures. */
function suiteLines(ctx: Context, o: SuiteOutcome): string[] {
  const r = o.run
  const how = o.reused
    ? `reused: its inputs are those of the run of ${r.commit.slice(0, 12)} on ${r.at.slice(0, 10)}, ${ctx.trackerDir}/${o.reused}`
    : r.forced !== undefined
    ? `run again: ${r.forced}`
    : "run"
  if (r.error) return [`  ✗ suite ${r.suite}: ${r.error} — ${how}`]
  const failing = r.tests.filter((t) => t.result === "failed")
  const shown = failing.slice(0, 20).map((t) => `      ✗ ${t.name}${t.file ? ` (${t.file})` : ""}${t.message ? `: ${t.message.split("\n")[0]}` : ""}`)
  return [
    `  ${
      failing.length ? "✗" : "✓"
    } suite ${r.suite}: ${r.counts.passed} passed, ${r.counts.failed} failed, ${r.counts.skipped} skipped, in ${r.seconds} s — ${how}`,
    ...shown,
    ...(failing.length > shown.length ? [`      … and ${failing.length - shown.length} more failing`] : []),
  ]
}

const suitesCheck: Check = {
  name: "test-suites",
  says:
    "a suite's format is a known test format; a test item's testSuite names a declared suite, and its testNames match a test of that suite's last recorded run (a note)",
  run(ctx) {
    const out: Finding[] = []
    const suites = suitesOf(ctx)
    for (const s of suites) {
      if (!formatOf(ctx, s.format)) out.push({ level: "problem", message: `suite ${s.name}: no test format "${s.format}"` })
    }
    const last = new Map(suites.map((s) => [s.name, recordedRuns(ctx, s.name).filter((r) => !r.run.error).at(-1)?.run]))
    for (const item of coveringItems(ctx)) {
      const only = fieldValue(item, TEST_SUITE)
      if (only !== undefined && !suites.some((s) => s.name === only)) {
        out.push({ level: "problem", item, message: `${label(item)}: testSuite names ${only}, which is no declared suite` })
        continue
      }
      const runs = [...last.entries()].filter(([name, run]) => run && (only === undefined || name === only)).map(([, run]) => run!)
      if (!runs.length) continue
      const names = fieldValue(item, TEST_NAMES) ?? []
      const unmatched = names.filter((p) => !runs.some((r) => r.tests.some((t) => testMatches(p, t))))
      if (unmatched.length) {
        out.push({
          level: "note",
          item,
          message: `${label(item)}: testNames ${unmatched.map((n) => JSON.stringify(n)).join(", ")} match no test of the last recorded run of ${
            only ?? "any suite"
          } — rename them, or the test is gone`,
        })
      }
    }
    return out
  },
}

/** A gate result as the gates point takes it, declared here since plugins never import each other. */
interface GateOutcome {
  holds: boolean
  blocking: Item[]
  owed: Item[]
  reasons: string[]
  /** The recorded evidence it stands on. */
  backedBy: string[]
}

/** The gate this plugin contributes: the shape the gates point takes, declared here since plugins never import each other. */
interface Gate {
  name: string
  /** Declared by the project's configuration, not the program: the program's reference leaves it out. */
  configured: true
  title: string
  says: string
  decides: string
  /** Part of the full suite a release gate requires. */
  inFullSuite?: boolean
  evaluate(ctx: Context): GateOutcome
}

const metricsGate: Gate = {
  name: "metrics",
  configured: true,
  title: "The project's metrics",
  says: "every declared metric held to its bound on the last record of HEAD's commit",
  decides:
    "holds when the latest record of HEAD's commit (naima metrics run --record) has every declared metric within its bound — or, with no record of HEAD, and only suites' metrics and code measures declared, the latest record of a commit from which HEAD changed only the tracker; with neither, it holds only if no metric is declared. It blocks on no item: it says which number fails, and how far, and names the record it read.",
  evaluate(ctx) {
    const ms = metricsOf(ctx)
    if (!ms.length) return { holds: true, blocking: [], owed: [], reasons: [], backedBy: [] }
    const head = git(ctx, "rev-parse", "HEAD")
    // A command or a file may read anything, the tracker or the history among it: only suites and the code measures leave it out.
    const latest = latestOf(ctx, head) ??
      (ms.every((m) => m.suite !== undefined || (m.run === undefined && m.file === undefined)) ? unchangedSince(ctx) : undefined)
    if (!latest) {
      return { holds: false, blocking: [], owed: [], reasons: [`no record of ${head?.slice(0, 12) ?? "HEAD"} — naima metrics run --record`], backedBy: [] }
    }
    const last = latest.record
    const reasons = ms.flatMap((m) => {
      const v = last.values[m.name]
      if (v?.holds === true) return []
      if (!v && m.platform !== undefined) return []
      if (!v) return [`${m.name}: not in the record of ${head?.slice(0, 12)}`]
      if (v.value === null) return [`${m.name}: no number`]
      return [`${m.name}: ${fmt(v.value, m.unit)}, ${judge(m, v.value).why}`]
    })
    return { holds: reasons.length === 0, blocking: [], owed: [], reasons, backedBy: [`${ctx.trackerDir}/${DIR}/${latest.file}`] }
  },
}

const suitesGate: Gate = {
  name: "suites",
  configured: true,
  inFullSuite: true,
  title: "Every test suite passes",
  says: "every declared test suite passed on HEAD's commit, by a recorded run",
  decides:
    "holds when the latest record of HEAD's commit (naima metrics run --record) names, for every declared suite, a recorded run — made on it, or reused because its inputs are unchanged — with no failing test and no error; with no record of HEAD, a suite's latest recorded run on its inputs as they are now stands for it, so a commit that changed none of them needs no new run. It blocks on no item: it says which suite failed and how, and names each run it stands on.",
  evaluate(ctx) {
    const suites = suitesOf(ctx)
    const head = git(ctx, "rev-parse", "HEAD")
    const latest = recordFiles(ctx).filter((r) => r.record.commit === head && r.record.runs).sort((a, b) => (a.record.at < b.record.at ? 1 : -1))
    const reasons: string[] = []
    const backedBy: string[] = []
    // A commit that left a suite's inputs as they were, such as one that only writes the tracker, needs no new run.
    let files: string[] | undefined
    const sameInputs = (suite: SuiteDef): string | undefined => {
      files ??= workingTreeSource(ctx.root, [ctx.trackerDir]).files
      const digest = suiteDigest(suite, ctx.root, files).sha256
      return recordedRuns(ctx, suite.name).filter((r) => r.run.inputsSha256 === digest).at(-1)?.path
    }
    for (const s of suites) {
      const path = latest.map((r) => r.record.runs?.[s.name]).find((x): x is string => typeof x === "string") ?? sameInputs(s)
      const run = path ? readSuiteRun(ctx, path) : null
      if (!path || !run) {
        reasons.push(`suite ${s.name}: no recorded run for ${head?.slice(0, 12) ?? "HEAD"} — naima metrics run ${s.name} --record`)
        continue
      }
      const where = `${ctx.trackerDir}/${path}`
      if (run.error) reasons.push(`suite ${s.name}: ${run.error} — ${where}`)
      else if (run.counts.failed) {
        const names = run.tests.filter((t) => t.result === "failed").slice(0, 5).map((t) => t.name)
        reasons.push(`suite ${s.name}: ${run.counts.failed} failing — ${names.join("; ")}${run.counts.failed > names.length ? "; …" : ""} — ${where}`)
      } else backedBy.push(`${where}: ${run.counts.passed} passed, ${run.counts.skipped} skipped, on ${run.commit.slice(0, 12)}`)
    }
    return { holds: reasons.length === 0, blocking: [], owed: [], reasons, backedBy }
  },
}

/** A landing as the coordination plugin hands it to a landing check: declared here, since plugins never import each other. */
interface Landing {
  branch: string
  from: string
  to: string
  changed: string[]
}

/**
 * The landing check: a suite that reads a file the landing changed needs a passing recorded run on its inputs as the
 * branch has them, as `naima metrics run --record` reuses or makes it; each one without refuses the landing.
 */
const suitesCurrent = {
  name: "suites-current",
  says:
    "the test suites reading a file the landing changed with no passing recorded run on their inputs as the branch has them — none recorded, or one that fails: each one refuses the landing",
  blocks(ctx: Context, landing: Landing): string[] {
    const suites = suitesOf(ctx)
    if (!suites.length) return []
    // The inputs as the branch has them: its tip's files, read from git, not the trunk's checkout the landing runs in.
    const files = commitSource(ctx.root, landing.to, [ctx.trackerDir]).files
    const atTip = (f: string): Uint8Array => {
      const r = spawnSync("git", ["show", `${landing.to}:${f}`], { cwd: ctx.root, maxBuffer: 1 << 30 })
      if (r.status !== 0) throw new Error(`git show ${f} failed`)
      return r.stdout
    }
    const changed = new Set(landing.changed)
    const out: string[] = []
    for (const s of suites) {
      const read = inputFiles(s, files).filter((f) => changed.has(f))
      if (!read.length) continue
      const digest = suiteDigest(s, ctx.root, files, atTip).sha256
      const last = recordedRuns(ctx, s.name).filter((r) => r.run.inputsSha256 === digest).at(-1)
      const where = last ? ` — ${ctx.trackerDir}/${last.path}` : ""
      if (!last) {
        out.push(
          `suite ${s.name}: reads ${read.slice(0, 3).join(", ")}${
            read.length > 3 ? ", …" : ""
          }, which the landing changed, and has no recorded run on its inputs as they are now — naima metrics run --record`,
        )
      } else if (last.run.error) out.push(`suite ${s.name}: its recorded run on its inputs as they are now could not be read: ${last.run.error}${where}`)
      else if (last.run.counts.failed) {
        out.push(`suite ${s.name}: its recorded run on its inputs as they are now fails: ${last.run.counts.failed} failing${where}`)
      }
    }
    return out
  },
}

/** The fields a test item names its tests by, and keeps its last recorded result in. */
const TEST_FIELDS: FieldDef[] = [
  {
    name: TEST_NAMES.name,
    kind: TEST_NAMES.kind,
    says:
      "the tests of the project's suites this test item covers: names or patterns with *, matched against a test's name, its file and name, or the end of its name after ` > ` or `::`; comma-separated. A recorded suite run sets its status",
    appliesTo: ["tests"],
  },
  {
    name: TEST_SUITE.name,
    kind: TEST_SUITE.kind,
    says: "the one suite whose runs decide the test item, when its testNames should match no other",
    appliesTo: ["tests"],
  },
  {
    name: LAST_TEST_RUN.name,
    kind: LAST_TEST_RUN.kind,
    says:
      "the attachment holding the last recorded suite results of the tests it covers: a file name in the item's attachments/, written by naima metrics run --record",
    appliesTo: ["tests"],
  },
]

export default function metrics(options: Record<string, unknown> = {}): Plugin {
  const declared = readMetrics(options)
  const suites = readSuites(options)
  const suiteDefs: SuiteDef[] = Object.entries(suites).map(([name, c]) => ({
    ...c,
    name,
    runs: [...new Set([c.run[0], c.prepare?.[0]].filter((x): x is string => typeof x === "string"))],
    configured: true,
  }))
  const defs: MetricDef[] = Object.entries(declared).map(([name, c]) => ({
    ...c,
    name,
    runs: c.suite !== undefined
      ? suiteDefs.find((s) => s.name === c.suite)?.runs ?? []
      : [...new Set([c.run?.[0], c.prepare?.[0]].filter((x): x is string => typeof x === "string"))],
    configured: true,
  }))
  return {
    name: "metrics",
    contract: CONTRACT,
    says:
      "named measurements — a command's number, a code-quality number taken in process, a test suite's results — recorded per commit, held to a budget, a floor or a baseline, and read back along the commit timeline",
    about:
      "A metric is a name and the command that measures it — test time, coverage, lint warnings, size, how long an analysis runs — or a code measure Naima takes itself from the files: " +
      "lines of code, files, functions, function size, cyclomatic complexity, duplication, TODO markers, dependencies — or a file a benchmark or a profile writes. " +
      "The project declares its metrics as data in its configuration, from scratch or from a preset (`naima metrics presets`). `naima metrics run` runs them and prints every number with the one it is compared to: " +
      "the last recorded on an earlier commit of this line of history, and the bound. A bound is a budget (`atMost`), a floor (`atLeast`) or a baseline (`equals`); " +
      "a `ratchet` makes a gain fail until the bound follows it, so a budget only goes down and a floor only up; loosening a bound names the item that says why. " +
      "A metric that measures a requirement names it in `satisfies`, and `naima check` notes a requirement that names a time, a memory, a throughput or a size with no such metric. " +
      "A **test suite** is a test command whose machine-readable report — JUnit XML, TAP, libtest JSON (`test-formats`) — is read per test. Each suite gives three metrics, `<suite>.passed`, `<suite>.failed` (held to none) and `<suite>.seconds`, " +
      "and `naima metrics run` runs it once for all of them — or, when a recorded run has exactly its inputs, reuses that run and says so; `--force <reason>` runs it again. " +
      "`--record` writes the numbers, with the commit they measure, as evidence, one file per run, and each suite's run under `test-runs/`: every test's name, result, duration and message, the commit, the inputs' digest, and the log. " +
      "A test item that names tests in `testNames` gets their result: status passed or failed, the run attached and named in `lastTestRun`, `evidenceKind` observation, and `redSeen` once it passes after a recorded failing run. " +
      "The `suites` gate holds when every suite passed on HEAD by a recorded run, and names each run. " +
      "`naima metrics backfill` measures past commits — code measures from git's objects, commands in a temporary worktree — so the timeline starts full. " +
      "`naima metrics trend`, `history` (text, JSON, CSV) and `plot` (an SVG chart or an HTML report, no dependency) read the records back along the commit timeline, and `naima summary`, `naima board` and `naima queue` show where each metric stands. " +
      "How a number is read is a kind (`metric-kinds`), a code measure (`code-measures`) or a language's function finder (`code-languages`): any plugin may contribute one. Naima may start the programs the metrics and suites name, and only those: the launcher grants each one.",
    options: [
      {
        name: "metrics",
        says:
          `\`plugins.metrics.options.metrics\` in \`${DEFAULT_DATA}/${DATA_FILE}\`: metric name → { "preset", "run": [program, ...args], "prepare", "kind", "pattern", "field", or "measure" with "language", "include", "exclude", "statistic", "window", or "suite" with "field" (passed, failed, skipped, total, seconds), or "file" (a path from the project root) with "kind"; "unit", "says", "better", one of "atMost" | "atLeast" | "equals", "ratchet", "tolerance", "because", "satisfies": [requirements] }. kind defaults to exit for a command, which with no bound must equal 0, and to number for a file. A preset fills in the rest; any key beside it overrides it.`,
        default: "{}",
      },
      {
        name: "suites",
        says: `\`plugins.metrics.options.suites\` in \`${DEFAULT_DATA}/${DATA_FILE}\`: suite name → { "preset" (${
          Object.keys(SUITE_PRESETS).join(", ")
        }), "run": [program, ...args], "prepare", "format" (a test format), "report" (the file its report is written to, from the project root or under {tmp}; without it, the output), "inputs" (the paths or patterns of the files it reads; without it, every file outside the tracker), "says" }. Each gives the metrics <suite>.passed, <suite>.failed and <suite>.seconds.`,
        default: "{}",
      },
    ],
    dirs: [DIR, RUNS_DIR],
    points: [kindsPoint, metricsPoint, measuresPoint, languagesPoint, formatsPoint, suitesPoint],
    // A suite hands its results to test items: their status, redSeen and evidenceKind, which the trackers declare,
    // and the fields that say which tests an item covers. Without a suite there is nothing to hand, and no field.
    ...(suiteDefs.length ? { uses: { types: ["tests"], fields: ["redSeen", "evidenceKind"] }, fields: TEST_FIELDS } : {}),
    // A gate exists only where the project declares what it reads: metrics, suites.
    contributes: {
      explanations: [
        {
          id: "metrics-first-run",
          after: { command: "metrics", args: "^run\\b" },
          text:
            "Naima measured your project and keeps each number next to the version it was taken at, so you can see whether quality is improving or slipping.",
        },
      ] satisfies Explanation[],
      "metric-kinds": builtinKinds,
      "code-measures": builtinMeasures,
      "code-languages": builtinLanguages,
      "test-formats": builtinFormats,
      "test-suites": suiteDefs,
      metrics: defs,
      gates: [...(defs.length ? [metricsGate] : []), ...(suiteDefs.length ? [suitesGate] : [])],
      "ui-views": [metricsView, metricRunView, testRunsView, testHistoryView],
      "landing-reports": suiteDefs.length ? [suitesCurrent] : [],
      waiting: [failingTestsWaiting],
    },
    // The gate is for the gates plugin, the view for the ui plugin, the landing check for the coordination plugin, when
    // each is loaded: without them the metrics still run.
    optional: ["gates", "ui-views", "landing-reports"],
    checks: [boundReasons, suitesCheck, satisfiesChecked(metricsOf), performanceRequirements(metricsOf)],
    commands: [metricsCommand],
    setup: [metricsSetup(languagesOf)],
    summary: [summarySection],
  }
}
