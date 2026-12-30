// The naima-codegen adapter: a property item whose verifier is `naima-codegen`
// is decided by naima-codegen (https://github.com/naima-project/naima-codegen),
// the public tool that writes a model's state machine as code. Its `model` is
// the codegen project's `codegen.toml`; the project is that file's directory
// (or the one above, for a `model/codegen.toml`), or `verifierOptions.project`.
// Its `property` is one of:
//
//   refines        naima-codegen check-refinement [--no-model] [group...]
//                  the generated machine stays inside the model: every check holds
//   properties     naima-codegen check-refinement --properties [group...]
//                  every property item of the codegen project holds on the refined systems
//   <file>.mcf     the same run, judged on that one property file of the codegen project
//
// A model that is a `.mcrl2` file is a whole program, and its property is:
//
//   program        naima-codegen check-program [--against SPEC] [--source-root DIR] [--max-states N] MODEL
//                  the program that is compiled from it takes the steps that mCRL2 gives
//
// whose steps are compared by strong bisimilarity, whose first line of output is `<file>: <answer>`, its inputs the model, what it includes and SPEC.
//
// check-refinement prints one line per check, `<group> §<section> <check>: holds` or
// `FAILS …` (an observer: `FIRED …`), and exits 1 when one fails; a project it
// cannot read is `refused` with its problems, an error. The run reads every
// file of the codegen project — the model, the policy, `codegen.toml`, the
// properties and the generated code — so a change to any of them, a
// regeneration included, makes the verdict stale.
//
// naima-codegen is found on PATH: `naima tools` does not install it, but installs uv, which its launcher runs it through (the
// launcher fetches the Python it pins, so no Python is needed; NAIMA_PYTHON overrides). The
// launcher grants it to `naima verify` alone (launcher.ts, `uiGrant`), so this
// first-party adapter adds no program to any other command. The adapter is
// made for one commit of naima-codegen, `CODEGEN_PIN`: its git object id is the
// checksum, verified by git when that commit is checked out. A naima-codegen
// with no `--version` is recorded by the commit of the checkout it runs from,
// and whether that is the pinned one.

import { spawn } from "node:child_process"
import { existsSync, readFileSync, realpathSync, statSync } from "node:fs"
import { basename, delimiter, dirname, isAbsolute, join, relative, resolve, sep } from "node:path"
import { type Context, installedPython, installedUv, message, NO_PROGRESS, projectFiles } from "../../../core/api.ts"
import type { Verifier, VerifyRequest, VerifyResult } from "../contract.ts"

/** The program, by name on PATH: what the launcher grants `naima verify`. */
export const CODEGEN_PROGRAM = "naima-codegen"

/** Where naima-codegen comes from: it is installed from its repository, never by naima tools. */
export const CODEGEN_REPOSITORY = "https://github.com/naima-project/naima-codegen"

/**
 * The naima-codegen this adapter is made for: a commit of its repository, which has no releases. The commit's git
 * object id is its checksum: git verifies the content against it when the commit is checked out.
 */
export const CODEGEN_PIN = { commit: "e6ce4ab847d2c2216a6b7b44acc53a9fa5544c1d", repository: CODEGEN_REPOSITORY }

const short = (commit: string): string => commit.slice(0, 12)

const MISSING =
  `tool missing: ${CODEGEN_PROGRAM} is not on PATH — naima tools does not install it: git clone ${CODEGEN_REPOSITORY}, check out the pinned commit ${CODEGEN_PIN.commit} (git -C naima-codegen checkout ${CODEGEN_PIN.commit}) and put its ${CODEGEN_PROGRAM} script on PATH (it runs through uv, which fetches the Python it pins: naima tools install uv, or the launcher installs uv for the user; the mCRL2 toolset the model pins is naima tools install mcrl2)`

/** The executables Windows starts without a shell: what PATH finds besides a script by its bare name. */
const WINDOWS_EXECUTABLES = [".exe", ".com"]
/** Batch files, which Windows runs only through cmd.exe: naima-codegen.cmd is the launcher there. */
const WINDOWS_BATCH = [".cmd", ".bat"]

/**
 * The program `name` as PATH finds it, its links resolved; null when it is not there or cannot be read. On Windows a
 * name.exe (a console-script entry point) is found as well as the bare name, the checkout's extensionless Python script
 * (GitHub issue #7): the executable first, or the script first with `script`, which the version reads its commit from.
 */
export function programOnPath(name: string, opts: { script?: boolean; os?: string; path?: string } = {}): string | null {
  const windows = (opts.os ?? process.platform) === "win32"
  const exes = windows && ![...WINDOWS_EXECUTABLES, ...WINDOWS_BATCH].some((e) => name.toLowerCase().endsWith(e))
    ? [...WINDOWS_EXECUTABLES, ".cmd"].map((e) => name + e)
    : []
  const names = opts.script ? [name, ...exes] : [...exes, name]
  for (const n of names) {
    for (const dir of (opts.path ?? process.env["PATH"] ?? "").split(delimiter)) {
      if (!dir) continue
      try {
        const file = join(dir, n)
        if (statSync(file).isFile()) return realpathSync(file)
      } catch { /* not here, or not readable: the next directory */ }
    }
  }
  return null
}

/** Python as Windows has it on PATH, the last resort: what starts naima-codegen's script there when Naima's own Python (`naima tools install python`) is not installed. */
export const WINDOWS_PYTHON = "python"

/**
 * How `program` is started: as itself, or on Windows through cmd.exe when PATH finds naima-codegen.cmd, the launcher (or the
 * extensionless sh script of a checkout, whose naima-codegen.cmd sits beside it). The launcher runs the tool through uv, which
 * fetches the Python it pins; a checkout from before the launchers, whose script is Python, is handed to the Python Naima installed,
 * else the one on PATH (GitHub issue #7).
 */
export function commandOf(
  program: string,
  args: string[],
  os: string = process.platform,
  path?: string,
  python: string = installedPython() ?? WINDOWS_PYTHON,
): [string, string[]] {
  if (os !== "win32" || isAbsolute(program)) return [program, args]
  const found = programOnPath(program, { os, ...(path !== undefined ? { path } : {}) })
  if (!found) return [program, args]
  const lower = found.toLowerCase()
  if (WINDOWS_EXECUTABLES.some((e) => lower.endsWith(e))) return [program, args]
  const shell = process.env["ComSpec"] ?? "cmd.exe"
  if (WINDOWS_BATCH.some((e) => lower.endsWith(e))) return [shell, ["/d", "/c", found, ...args]]
  if (existsSync(`${found}.cmd`)) return [shell, ["/d", "/c", `${found}.cmd`, ...args]]
  return [python, [found, ...args]]
}

/** The environment naima-codegen's launcher is started with: the caller's, and NAIMA_UV when Naima installed uv and the caller names none. */
export function codegenRunEnv(base: NodeJS.ProcessEnv = process.env, uv: string | null = installedUv()): NodeJS.ProcessEnv {
  return { ...base, ...(uv && !base["NAIMA_UV"] ? { NAIMA_UV: uv } : {}), NO_COLOR: "1" }
}

/** What one run of the program gave. */
export interface CodegenRun {
  exit: number
  stdout: string
  stderr: string
  missing?: boolean
  timedOut?: boolean
  error?: string
}

/** Starts the program: the real one spawns it; `onLine` is given each line of its standard output as it comes. */
export type CodegenRunner = (program: string, args: string[], cwd: string, timeoutMs?: number, onLine?: (line: string) => void) => Promise<CodegenRun>

export const realCodegenRun: CodegenRunner = (program, args, cwd, timeoutMs, onLine) =>
  new Promise<CodegenRun>((done) => {
    let settled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    const finish = (r: CodegenRun): void => {
      if (settled) return
      settled = true
      if (timer !== undefined) clearTimeout(timer)
      done(r)
    }
    let child: ReturnType<typeof spawn>
    try {
      const [command, argv] = commandOf(program, args)
      child = spawn(command, argv, { cwd, env: codegenRunEnv(), stdio: ["ignore", "pipe", "pipe"], windowsHide: true })
    } catch (e) {
      finish({ exit: -1, stdout: "", stderr: "", error: message(e) })
      return
    }
    let stdout = ""
    let stderr = ""
    let pending = ""
    let timedOut = false
    child.stdout!.setEncoding("utf8")
    child.stderr!.setEncoding("utf8")
    child.stdout!.on("data", (c: string) => {
      stdout += c
      const lines = (pending + c).split(/\r?\n/)
      pending = lines.pop() ?? ""
      for (const l of lines) onLine?.(l)
    })
    child.stderr!.on("data", (c: string) => (stderr += c))
    if (timeoutMs) {
      timer = setTimeout(() => {
        timedOut = true
        child.kill("SIGTERM")
      }, timeoutMs)
    }
    child.once("error", (e: Error & { code?: string }) => {
      if (e.code === "ENOENT") finish({ exit: -1, stdout: "", stderr: "", missing: true })
      else finish({ exit: -1, stdout, stderr, error: message(e) })
    })
    child.once("close", (code: number | null) => finish(timedOut ? { exit: -1, stdout, stderr, timedOut: true } : { exit: code ?? -1, stdout, stderr }))
  })

/** The properties this adapter decides besides a property file: the refinement, and every property item of the project. */
export const REFINES = "refines"
export const PROPERTIES = "properties"

/** The property of a whole program, a `.mcrl2` file: its compiled steps are the model's. */
export const PROGRAM = "program"

/** The files that a program is made of: each, and those that its `%include` lines name, from where the line is. */
export function programFiles(entries: string[]): string[] {
  const files = new Set<string>()
  const add = (file: string): void => {
    if (files.has(file)) return
    files.add(file)
    if (!existsSync(file)) return
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const [word, name] = line.trim().split(/\s+/)
      if (word === "%include" && name) add(resolve(dirname(file), name))
    }
  }
  entries.forEach(add)
  return [...files]
}

/** `verifierOptions.against`, from the root: the model that mCRL2 reads instead of a program that creates processes. */
function againstOf(options: Record<string, unknown>, root: string): { file?: string } | { wrong: string } {
  const given = options["against"]
  if (given === undefined) return {}
  if (typeof given !== "string" || isAbsolute(given)) return { wrong: "verifierOptions.against must be a model file, from the project root" }
  const file = resolve(root, given)
  if (relative(root, file).startsWith("..")) return { wrong: `verifierOptions.against ${given} is outside the project` }
  return existsSync(file) && statSync(file).isFile() ? { file } : { wrong: `verifierOptions.against ${given} is not a file` }
}

/** One line of a check, as the tool prints it: `<group> §<section> <check>: <result>`, or the observers' line. */
export interface CheckLine {
  group: string
  check: string
  result: string
  fails: boolean
}

// The tool's report is one flat line per check, with no nesting: a pattern is the right reader.
const CHECK = /^(\S+) (§3\.9\.\d+ .+?|observers on the refined system): (.*)$/

/** The check lines of the tool's output, each with whether it failed. */
export function checkLines(stdout: string): CheckLine[] {
  const out: CheckLine[] = []
  for (const line of stdout.split(/\r?\n/)) {
    const m = CHECK.exec(line.trim())
    if (!m) continue
    const [, group, check, result] = m as unknown as [string, string, string, string]
    out.push({ group, check, result, fails: /^(FAILS|FIRED)\b/.test(result) || /: lts2pbes failed/.test(line) })
  }
  return out
}

/** The codegen project's directory, from the root: `verifierOptions.project`, or where `codegen.toml` is. */
function projectOf(model: string, options: Record<string, unknown>, root: string): { dir: string } | { wrong: string } {
  const given = options["project"]
  if (given !== undefined) {
    if (typeof given !== "string" || isAbsolute(given)) return { wrong: "verifierOptions.project must be a directory, from the project root" }
    const dir = resolve(root, given)
    const rel = relative(root, dir)
    if (rel.startsWith("..") || isAbsolute(rel)) return { wrong: `verifierOptions.project ${given} is outside the project` }
    if (!existsSync(dir) || !statSync(dir).isDirectory()) return { wrong: `verifierOptions.project ${given} is not a directory` }
    return { dir }
  }
  const here = dirname(model)
  // codegen.toml may live at <project>/model/codegen.toml; then the model directory is `model` (naima-codegen spec §3.6.9).
  return { dir: basename(here) === "model" && !existsSync(join(dirname(here), "codegen.toml")) ? dirname(here) : here }
}

/** The groups named in `verifierOptions.group`: none means every group. */
function groupsOf(options: Record<string, unknown>): string[] | string {
  const g = options["group"]
  if (g === undefined) return []
  const list = typeof g === "string" ? [g] : g
  if (!Array.isArray(list) || !list.every((x) => typeof x === "string" && /^[\w-]+$/.test(x))) {
    return "verifierOptions.group must be a group name or a list of them"
  }
  return list as string[]
}

const shown = (r: CodegenRun): string => [r.stdout.trim(), r.stderr.trim()].filter(Boolean).join("\n")

/** The adapter, its program started by `run`: tests start a fake one on PATH. */
export function codegenVerifier(config: { run?: CodegenRunner; program?: string } = {}): Verifier {
  const run = config.run ?? realCodegenRun
  const program = config.program ?? CODEGEN_PROGRAM

  async function checkProgram({ model, options, progress = NO_PROGRESS }: VerifyRequest, ctx: Context): Promise<VerifyResult> {
    const against = againstOf(options, ctx.root)
    if ("wrong" in against) return { verdict: "error", output: against.wrong }
    const root = options["sourceRoot"]
    if (root !== undefined && (typeof root !== "string" || isAbsolute(root) || relative(ctx.root, resolve(ctx.root, root)).startsWith(".."))) {
      return { verdict: "error", output: "verifierOptions.sourceRoot must be a folder of the project, from its root" }
    }
    const most = options["maxStates"]
    if (most !== undefined && !(Number.isSafeInteger(most) && (most as number) > 0)) {
      return { verdict: "error", output: "verifierOptions.maxStates must be a whole number of states" }
    }
    const t = options["timeoutSeconds"]
    const seconds = typeof t === "number" && t > 0 ? t : undefined
    const named = (f: string): string => relative(ctx.root, f).split(sep).join("/")
    const args = [
      "check-program",
      ...(against.file ? ["--against", named(against.file)] : []),
      ...(root !== undefined ? ["--source-root", root as string] : []),
      ...(most !== undefined ? ["--max-states", String(most)] : []),
      named(model),
    ]
    progress.stage("check-program")
    const r = await run(program, args, ctx.root, seconds ? seconds * 1000 : undefined)
    if (r.missing) return { verdict: "error", output: MISSING }
    const log = [`$ ${CODEGEN_PROGRAM} ${args.join(" ")}`, shown(r)].filter(Boolean).join("\n")
    if (r.error) return { verdict: "error", output: `${log}\n${CODEGEN_PROGRAM} could not start: ${r.error}` }
    if (r.timedOut) return { verdict: "unknown", output: `${log}\n${CODEGEN_PROGRAM} did not finish in ${seconds} s` }
    const head = `${basename(model)}: `
    const answer = r.stdout.split(/\r?\n/).find((l) => l.startsWith(head))?.slice(head.length)
    const details = { check: "program", ...(against.file ? { against: named(against.file) } : {}), ...(answer !== undefined ? { answer } : {}) }
    // Only the whole answer counts. The versions up to 2d20580 said "same, 3 states (1 of those ...)" also of what is the same
    // only up to silent steps or for another oracle, and ended with 1 also when a tool had failed: neither is an answer.
    if (r.exit === 0 && answer !== undefined && /^same, \d+ states$/.test(answer)) return { verdict: "holds", output: log, details }
    if (r.exit === 1 && answer === "different") {
      return { verdict: "violated", output: log, details, counterexample: r.stdout.slice(r.stdout.indexOf(head)).trim() }
    }
    if (r.exit === 2 && (answer === "inconclusive" || answer === "disputed")) return { verdict: "unknown", output: log, details }
    const old = r.exit === 0 && answer?.startsWith("same, ")
    const why = old
      ? `is a version whose "same" may be weaker: install ${CODEGEN_PIN.commit.slice(0, 12)} or later`
      : `exited ${r.exit} with no answer about the steps`
    return { verdict: "error", output: `${log}\n${CODEGEN_PROGRAM} ${why}`, details }
  }

  async function check(request: VerifyRequest, ctx: Context): Promise<VerifyResult> {
    const { model, property, options, progress = NO_PROGRESS } = request
    const wanted = property.trim()
    if (/\.mcrl2$/.test(model)) {
      if (wanted === PROGRAM) return checkProgram(request, ctx)
      return { verdict: "error", output: `the property of a whole program, a .mcrl2 file, is "${PROGRAM}", not ${JSON.stringify(wanted)}` }
    }
    const file = wanted !== REFINES && wanted !== PROPERTIES ? wanted : null
    if (file !== null && !/\.mcf$/.test(file)) {
      return {
        verdict: "error",
        output: `property must be "${REFINES}", "${PROPERTIES}" or the .mcf file of one of the codegen project's properties, not ${JSON.stringify(wanted)}`,
      }
    }
    const project = projectOf(model, options, ctx.root)
    if ("wrong" in project) return { verdict: "error", output: project.wrong }
    const groups = groupsOf(options)
    if (typeof groups === "string") return { verdict: "error", output: groups }
    const t = options["timeoutSeconds"]
    const seconds = typeof t === "number" && t > 0 ? t : undefined
    const args = [
      "check-refinement",
      "--project",
      project.dir,
      ...(wanted === REFINES ? (options["noModel"] === true ? ["--no-model"] : []) : ["--properties"]),
      ...groups,
    ]
    progress.stage("check-refinement", undefined, "checks")
    let seen = 0
    const r = await run(program, args, ctx.root, seconds ? seconds * 1000 : undefined, (line) => {
      if (CHECK.test(line.trim())) progress.at(++seen)
      else if (line.trim()) progress.note(line.trim())
    })
    if (r.missing) return { verdict: "error", output: MISSING }
    const log = [`$ ${CODEGEN_PROGRAM} ${args.map((a) => (a === project.dir ? relative(ctx.root, a).split(sep).join("/") || "." : a)).join(" ")}`, shown(r)]
      .filter(Boolean).join("\n")
    if (r.error) return { verdict: "error", output: `${log}\n${CODEGEN_PROGRAM} could not start: ${r.error}` }
    if (r.timedOut) return { verdict: "unknown", output: `${log}\n${CODEGEN_PROGRAM} did not finish in ${seconds} s` }
    const lines = checkLines(r.stdout)
    const details: Record<string, unknown> = {
      check: wanted === REFINES ? "refinement" : "properties",
      project: relative(ctx.root, project.dir).split(sep).join("/") || ".",
      groups: groups.length ? groups : "every group",
      checks: lines.map(({ group, check, result }) => ({ group, check, result })),
    }
    const done = (verdict: VerifyResult["verdict"], output = log, counterexample?: string): VerifyResult => ({
      verdict,
      output,
      details,
      ...(counterexample !== undefined ? { counterexample } : {}),
    })
    if (/: refused, \d+ problems?/.test(r.stderr)) return done("error", `refused: naima-codegen cannot read the project; its problems:\n${log}`)
    if (r.exit === 2) return done("error", `${log}\n${CODEGEN_PROGRAM} exited 2: it did not accept the command line`)

    // The lines this property is judged on: every one, or those of its one property file.
    const judged = file === null ? lines : lines.filter((l) => l.check.startsWith("§3.9.4 ") && l.check.slice("§3.9.4 ".length) === file)
    if (wanted !== REFINES && !judged.some((l) => l.check.startsWith("§3.9.4 "))) {
      return done(
        "error",
        `${log}\n${
          file === null ? "no property was checked" : `no property item of the codegen project has the file ${file}`
        }: a codegen property item names it, with "verifier": "mcrl2" and its group (naima-codegen spec §3.6.9)`,
      )
    }
    const failed = judged.filter((l) => l.fails)
    // A property the model checker could not decide is no counterexample: only `FAILS (false)` refutes it.
    const undecided = failed.filter((l) => l.check.startsWith("§3.9.4 ") && !/^FAILS \(false\)/.test(l.result))
    if (undecided.length) return done("error", `${log}\n${undecided.map((l) => `${l.group} ${l.check}: not decided`).join("\n")}`)
    if (failed.length) return done("violated", log, failed.map((l) => `${l.group} ${l.check}: ${l.result}`).join("\n"))
    if (file !== null) return done("holds")
    if (r.exit !== 0 || !judged.length) return done("error", `${log}\n${CODEGEN_PROGRAM} exited ${r.exit} with no failing check`)
    return done("holds")
  }

  return {
    id: "naima-codegen",
    says:
      'a naima-codegen project, its codegen.toml the model: "refines" runs check-refinement, that the generated machine stays inside the model; "properties", or one property\'s .mcf file, runs check-refinement --properties on the refined systems; every file of the project is an input; a .mcrl2 file the model: "program" runs check-program, that the program compiled from it takes the steps that mCRL2 gives',
    verify: (request, ctx) => check(request, ctx),
    inputs: ({ model, options }, ctx) => {
      if (/\.mcrl2$/.test(model)) {
        const against = againstOf(options, ctx.root)
        return programFiles([model, ...("file" in against && against.file ? [against.file] : [])])
      }
      const project = projectOf(model, options, ctx.root)
      if ("wrong" in project) return [model]
      const prefix = relative(ctx.root, project.dir).split(sep).join("/")
      return projectFiles(ctx.root, ctx.program).filter((f) => !prefix || f.startsWith(`${prefix}/`)).map((f) => resolve(ctx.root, f))
    },
    version: async (ctx) => {
      const r = await run(program, ["--version"], ctx.root)
      if (r.missing) throw new Error(MISSING)
      if (r.error) throw new Error(`${CODEGEN_PROGRAM} could not start: ${r.error}`)
      if (r.exit === 0 && r.stdout.trim()) {
        // `naima-codegen <version> (<commit of its checkout>)`: the commit is compared with the pin.
        const line = r.stdout.trim().split("\n")[0]!.trim()
        const commit = /\(([0-9a-f]{40})\)/.exec(line)?.[1]
        if (!commit) return line
        return commit === CODEGEN_PIN.commit ? `${line} (the pinned commit)` : `${line}, not the pinned ${short(CODEGEN_PIN.commit)}`
      }
      // A naima-codegen from before --version answers with its usage. Its version is then the commit of the
      // git checkout the program runs from, compared with the pin.
      const pinned = short(CODEGEN_PIN.commit)
      const found = programOnPath(program, { script: true })
      if (found) {
        const at = dirname(found)
        const tracked = await run("git", ["-C", at, "ls-files", "--error-unmatch", basename(found)], ctx.root)
        const head = tracked.exit === 0 ? await run("git", ["-C", at, "rev-parse", "HEAD"], ctx.root) : null
        const commit = head?.exit === 0 ? head.stdout.trim() : ""
        if (/^[0-9a-f]{40}$/.test(commit)) {
          return commit === CODEGEN_PIN.commit
            ? `${CODEGEN_PROGRAM} ${pinned} (the pinned commit)`
            : `${CODEGEN_PROGRAM} ${short(commit)}, not the pinned ${pinned}`
        }
      }
      return `${CODEGEN_PROGRAM} at an unknown commit (no --version, and not run from a git checkout; the pinned commit is ${pinned})`
    },
  }
}

export const naimaCodegen: Verifier = codegenVerifier()
