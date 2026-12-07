// The guard: runs one command of a metric or a suite for `naima metrics run`, and cannot be held by it.
//
//   guard.ts <silence ms> <folder> -- <program> <arguments…>
//
// The command's output goes to `out` and `err` in <folder>, and how it ended to `result.json`: its exit code, and `ended`
// when the guard ended it. A command that prints nothing for the silence limit is ended with every process below it, and
// the processes it was waiting for are named in `err`. On Windows the command's tree is held in a job object, so a browser
// whose test process has gone is ended with the rest when the command ends.
// Started on its own, by Deno, Node or Bun, from `runCommand` (suites.ts), which waits for it.

import { spawn, spawnSync } from "node:child_process"
import { createWriteStream, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { type Job, startJob } from "../long-work/job.ts"
import { Descendants, endTree, platformOf } from "../long-work/supervisor.ts"

/** The processes below `root`, one `pid name` per line: what a command that stands still was waiting for. */
export function processesBelow(root: number): string[] {
  const rows = process.platform === "win32"
    ? spawnSync("powershell.exe", [
      "-NoProfile",
      "-NonInteractive",
      "-Command",
      'Get-CimInstance Win32_Process | ForEach-Object { "$($_.ProcessId) $($_.ParentProcessId) $($_.Name)" }',
    ], { encoding: "utf8", windowsHide: true, timeout: 30_000 }).stdout
    : spawnSync("ps", ["-A", "-o", "pid=,ppid=,comm="], { encoding: "utf8", timeout: 30_000 }).stdout
  const all = String(rows ?? "").split(/\r?\n/).map((l) => /^\s*(\d+)\s+(\d+)\s+(.*)$/.exec(l)).filter((m) => m !== null)
  const under = new Set([root])
  for (let grew = true; grew;) {
    grew = false
    for (const m of all) if (under.has(Number(m[2])) && !under.has(Number(m[1]))) (under.add(Number(m[1])), grew = true)
  }
  return all.filter((m) => under.has(Number(m[1]))).map((m) => `${m[1]} ${m[3]}`)
}

/** The limit in words: "20 min", "45 s". */
export const showLimit = (ms: number): string => ms >= 60_000 ? `${Math.round(ms / 60_000)} min` : `${Math.round(ms / 1000)} s`

async function main(argv: string[]): Promise<void> {
  const [silence, dir] = argv
  const at = argv.indexOf("--")
  const command = argv.slice(at + 1)
  const limitMs = Number(silence)
  if (!dir || at < 2 || !command.length || !(limitMs > 0)) {
    console.error("usage: guard.ts <silence ms> <folder> -- <program> <arguments…>")
    process.exit(2)
  }
  const p = platformOf(process.platform, process.env)
  const job: Job | null = !p.groups && process.platform === "win32" ? await startJob() : null
  const out = createWriteStream(join(dir, "out"))
  const err = createWriteStream(join(dir, "err"))
  let startError: string | undefined
  const child = spawn(command[0]!, command.slice(1), { stdio: ["ignore", "pipe", "pipe"], detached: p.groups, windowsHide: true })
  const result = new Promise<{ code: number | null; signal: string | null }>((done) => {
    child.once("error", (e) => {
      startError = e.message
      done({ code: null, signal: null })
    })
    child.once("close", (code, signal) => done({ code, signal }))
  })
  let heard = Date.now()
  const hear = (to: typeof out) => (chunk: Uint8Array) => {
    heard = Date.now()
    to.write(chunk)
  }
  child.stdout?.on("data", hear(out))
  child.stderr?.on("data", hear(err))
  if (job && child.pid !== undefined) void job.assign(child.pid)
  const below = !p.groups && !job && child.pid !== undefined ? new Descendants(child.pid) : null
  let ended: string | undefined
  const timer = setInterval(() => {
    if (child.pid === undefined || ended) return
    below?.see()
    if (Date.now() - heard < limitMs) return
    ended = `no output for ${showLimit(limitMs)}; ended`
    err.write(`\n${ended}. The processes it was waiting for:\n`)
    for (const row of processesBelow(child.pid)) err.write(`  ${row}\n`)
    void endTree(child.pid, p, 2_000).then(() => job?.close())
  }, Math.min(30_000, limitMs / 2))
  const { code, signal } = await result
  clearInterval(timer)
  // Nothing of the command is left running: what it started and did not end goes with it.
  if (child.pid !== undefined && p.groups) await endTree(child.pid, p, 1_000)
  job?.close()
  below?.sweep((pid) => void spawnSync("taskkill", ["/pid", String(pid), "/T", "/F"], { stdio: "ignore", windowsHide: true }))
  await Promise.all([out, err].map((s) => new Promise((done) => s.end(done))))
  writeFileSync(join(dir, "result.json"), JSON.stringify({ exit: code ?? -1, signal, ...(ended ? { ended } : {}), ...(startError ? { startError } : {}) }))
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then(() => process.exit(0), (e) => {
    console.error(String(e))
    process.exit(70)
  })
}
