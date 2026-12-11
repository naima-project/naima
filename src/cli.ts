// The program's entry point. The launcher (naima.ts) runs it under Deno with
// the permissions docs/guide/install.md lists; run directly, it is the development
// build, which aligns nothing and moves nothing.

import { dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { firstParty } from "./builtins.ts"
import { endNow, EXIT_FILE, recordExit, runCli } from "./core/internal.ts"

/** The Naima that is running: the directory above src/. */
const programRoot = dirname(dirname(fileURLToPath(import.meta.url)))
// A launcher variable that is blank is unset: a cmd line whose quotes a launcher dropped left NAIMA_DATA as one space.
for (const k of ["NAIMA_DATA", "NAIMA_LAUNCHED", "NAIMA_LAUNCHER_SET", "NAIMA_TICK_DIR"]) {
  if (process.env[k] !== undefined && process.env[k]!.trim() === "") delete process.env[k]
}
const data = process.env["NAIMA_DATA"]
// The launcher's mark is for this process alone: a command it starts, a test
// suite under naima run among them, is not launched.
const launched = process.env["NAIMA_LAUNCHED"] === "1"
delete process.env["NAIMA_LAUNCHED"]
// Where the launcher waits for the exit code, also this process's alone (core/launched.ts, EXIT_FILE).
const exitFile = process.env[EXIT_FILE]
delete process.env[EXIT_FILE]

process.exitCode = await runCli(process.argv.slice(2), {
  cwd: process.cwd(),
  programRoot,
  ...(data ? { data } : {}),
  launched,
  debug: process.env["NAIMA_DEBUG"] === "1",
  firstParty,
})
// The work is done: the launcher ends a process whose exit, from here, does not end (Deno on Windows, at times).
recordExit(exitFile, Number(process.exitCode))
if (exitFile) await endNow(Number(process.exitCode))
