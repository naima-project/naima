// The launcher's own variables. The launcher hands the program NAIMA_LAUNCHED,
// the data it found and the private context, which are for the program alone:
// a command the program starts, a run's among them, gets the caller's
// environment without them (docs/guide/long-work.md).

import { readFileSync, rmSync, writeFileSync } from "node:fs"

/** The launcher's mark: the program was started by the launcher. */
export const LAUNCHED = "NAIMA_LAUNCHED"

/** The names, comma-separated, of the variables the launcher set that the caller's environment did not have. */
export const LAUNCHER_SET = "NAIMA_LAUNCHER_SET"

/**
 * The file the program writes its exit code to once its work is done, its last statement: the launcher's guard against
 * an exit that never ends. On Windows Deno at times spins at full CPU inside its own exit, one thread left and the
 * program's output complete, and the launcher, and whoever waited on it, waited for ever (a distribution test stood 300 s
 * after its check had said "all invariants hold"). Once the file is there, the launcher gives the process EXIT_GRACE_MS
 * to end, then ends it and returns the code written.
 */
export const EXIT_FILE = "NAIMA_EXIT_FILE"

/** How long a program that has written its exit code is given to end before the launcher ends it. */
export const EXIT_GRACE_MS = 10_000

/**
 * The grace for a program started with `env`. While coverage is being collected (Deno's DENO_COVERAGE_DIR, Node's
 * NODE_V8_COVERAGE) the runtime writes its coverage record as the process ends, which on a loaded machine takes longer
 * than the grace; ending it then leaves an empty or partial record, so it is never ended for being slow: no limit.
 */
export function exitGrace(env: Record<string, string | undefined> = process.env): number {
  return env["DENO_COVERAGE_DIR"] || env["NODE_V8_COVERAGE"] ? Infinity : EXIT_GRACE_MS
}

/** Record `code` where the launcher named (EXIT_FILE), when it named a file: never fails the run. */
export function recordExit(file: string | undefined, code: number): void {
  if (!file) return
  try {
    writeFileSync(file, String(code))
  } catch {
    // the launcher then waits for the process's own end, as it did before the guard
  }
}

/**
 * End this process now with `code`, once what it wrote to standard output and standard error has been handed over:
 * the exit is explicit, not left to the runtime's own wind-down, which on Windows at times does not end.
 */
export async function endNow(code: number): Promise<never> {
  for (const stream of [process.stdout, process.stderr]) {
    await new Promise<void>((done) => {
      try {
        stream.write("", () => done())
      } catch {
        done()
      }
    })
  }
  process.exit(code)
}

/** The code a program recorded in `file`, or null while it has written none. */
export function recordedExit(file: string): number | null {
  try {
    const text = readFileSync(file, "utf8").trim()
    return /^-?\d+$/.test(text) ? Number(text) : null
  } catch {
    return null
  }
}

/**
 * The exit code of `child`, a program started with EXIT_FILE set to `file`: its own when it ends, or, when it has
 * recorded a code in `file` and is still running EXIT_GRACE_MS later, the code recorded, after ending it (`stuck`).
 * The file is removed either way.
 */
export async function programExit(
  child: { status: Promise<{ code: number }>; kill(signal?: "SIGKILL"): void },
  file: string | null,
  graceMs = exitGrace(),
  pollMs = 250,
): Promise<{ code: number; stuck: boolean }> {
  if (!file) return { code: (await child.status).code, stuck: false }
  let timer: ReturnType<typeof setInterval> | undefined
  const stuck = new Promise<number>((done) => {
    let seen: number | null = null
    timer = setInterval(() => {
      const code = recordedExit(file)
      if (code === null) return
      seen ??= Date.now()
      if (Date.now() - seen >= graceMs) done(code)
    }, pollMs)
  })
  try {
    const ended = await Promise.race([child.status.then((s) => ({ code: s.code, stuck: false })), stuck.then((code) => ({ code, stuck: true }))])
    if (ended.stuck) {
      try {
        child.kill("SIGKILL")
      } catch { /* it ended meanwhile */ }
      await child.status
    }
    return ended
  } finally {
    clearInterval(timer)
    try {
      rmSync(file, { force: true })
    } catch { /* held a moment longer by a scanner: a stray file in the state folder, harmless */ }
  }
}

/** The variables of `set` that `caller` lacks, as the value of LAUNCHER_SET. */
export function launcherSet(set: Record<string, string>, caller: Record<string, string | undefined>): string {
  return Object.keys(set).filter((k) => caller[k] === undefined).join(",")
}

/** `env` without the launcher's own variables: what a command the program starts is handed. */
export function callerEnv(env: Record<string, string | undefined>): Record<string, string | undefined> {
  const own = new Set([LAUNCHED, LAUNCHER_SET, ...(env[LAUNCHER_SET] ?? "").split(",").filter(Boolean)])
  return Object.fromEntries(Object.entries(env).filter(([k]) => !own.has(k)))
}
