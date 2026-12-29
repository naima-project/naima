// State that belongs to no branch, read from all of them.
//
// Some records (who is on what, where a session left off) are written as one
// file per session on that session's own branch, so no two sessions ever
// write the same path. The collection is never stored: it is recombined at
// read time from every ref worth reading. Nothing in this module writes.

import { spawn, spawnSync } from "node:child_process"
import { homedir } from "node:os"
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from "node:fs"
import { dirname, join, relative, resolve, sep } from "node:path"
import { isRegularFile, walkFiles } from "./files.ts"
import { sleepSync, transientText } from "./net.ts"
import { spawnSyncFed } from "./spawn-fed.ts"
import { type Dirs, fastGit } from "./git-fast.ts"
import { CommitGraph, GRAPH_ARGS, graphQuestion } from "./git-graph.ts"

let calls = 0
/** How many git processes this module has started: what the cost of a cross-branch read is measured in. */
export const gitCalls = (): number => calls

/** One git run: whether it succeeded, what it printed, and whether git could be started at all. */
export interface GitRun {
  ok: boolean
  /** Standard output, its final newline removed. */
  out: string
  err: string
  /** Git itself could not be started: not installed, or not on PATH. */
  notInstalled: boolean
  /** Git's exit status, when it ran to an end: what a failure that printed nothing is reported by. */
  status?: number | null
}

export interface GitOptions {
  /** Written to git's standard input: text, or bytes (an archive). */
  input?: string | Uint8Array
  /** Added to the environment git runs with. */
  env?: Record<string, string>
  /** Ended after this many milliseconds: for a call that reads the network. */
  timeoutMs?: number
}

/** The variables a git hook runs with that bind git to one repository. */
const REPO_ENV = ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE", "GIT_COMMON_DIR", "GIT_PREFIX", "GIT_OBJECT_DIRECTORY"]
const ownGitDirs = new Map<string, boolean>()
/** Those variables, as the hook gave them: taken out of the process's environment, and handed back only where they belong. */
const hookEnv: Record<string, string> = {}

const realOrSelf = (path: string): string => {
  try {
    return realpathSync(path)
  } catch {
    return path
  }
}

/**
 * Move the hook's repository variables out of the process's environment into `hookEnv`. A child process cannot be
 * started without them by leaving them out of the environment it is given: Deno's child_process adds the given
 * environment to its own instead of replacing it, so a variable deleted from a copy is still inherited. Taken out of
 * the process itself, they reach no child — git, nor a program a plugin starts — unless handed back.
 */
function takeHookEnv(): Record<string, string> {
  for (const k of REPO_ENV) {
    const v = process.env[k]
    if (v === undefined) continue
    hookEnv[k] = v
    delete process.env[k]
    ownGitDirs.clear()
  }
  return hookEnv
}

/** Forget the hook's variables taken so far: for a process that runs as one hook, then as another, such as a test's. */
export function forgetHookEnv(): void {
  for (const k of Object.keys(hookEnv)) delete hookEnv[k]
  ownGitDirs.clear()
}

/**
 * The environment git runs with in `cwd`. Run from a hook, Naima inherits
 * GIT_DIR or GIT_INDEX_FILE of the repository being committed; a call into
 * another repository — the tracker's own in a project whose tracker is a
 * repository of its own, a plugin fetched from git — must not use them, so
 * they are handed back only where they belong, the repository whose git
 * directory holds them. Undefined (the process's own) outside a hook.
 */
function envFor(cwd: string, extra?: Record<string, string>): NodeJS.ProcessEnv | undefined {
  const hook = takeHookEnv()
  if (!hook["GIT_INDEX_FILE"] && !hook["GIT_DIR"]) return extra ? { ...process.env, ...extra } : undefined
  let own = ownGitDirs.get(cwd)
  if (own === undefined) {
    const r = spawnSync("git", ["rev-parse", "--absolute-git-dir"], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
    const dir = r.status === 0 ? realOrSelf(String(r.stdout).trim()) : null
    const inside = (v: string | undefined) => !v || (dir !== null && (realOrSelf(resolve(v)) === dir || realOrSelf(resolve(v)).startsWith(dir + sep)))
    own = dir !== null && inside(hook["GIT_INDEX_FILE"]) && inside(hook["GIT_DIR"])
    ownGitDirs.set(cwd, own)
  }
  return own || extra ? { ...process.env, ...(own ? hook : {}), ...(extra ?? {}) } : undefined
}

/**
 * The programs a git run ended by its time limit left behind (a transport command, an ssh): Windows ends only the process
 * it is told to, so they live on holding the folder the run was in. Each descendant of `pid` is ended; none is looked for
 * elsewhere than under the pid the run had.
 */
function endOrphans(pid: number): void {
  const script = `$all = Get-CimInstance Win32_Process; $todo = @(${pid}); $seen = @(); ` +
    `while ($todo.Count) { $p = $todo[0]; $todo = @($todo | Select-Object -Skip 1); ` +
    `foreach ($c in ($all | Where-Object { $_.ParentProcessId -eq $p })) { $seen += $c.ProcessId; $todo += $c.ProcessId } }; ` +
    `foreach ($id in $seen) { Stop-Process -Id $id -Force -ErrorAction SilentlyContinue }`
  spawnSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", script], { stdio: "ignore", timeout: 20_000 })
}

/**
 * The longest any git run may take when NAIMA_GIT_TIMEOUT_MS sets it: the test harness does, since a git that never
 * ends there (the Windows host, now and then, under the parallel tests) held a whole test file for hours. Unset, a run
 * that does not read the network has no limit.
 */
const limitMs = (): number | undefined => {
  const v = Number(process.env["NAIMA_GIT_TIMEOUT_MS"])
  return Number.isFinite(v) && v > 0 ? v : undefined
}

function spawnGit(cwd: string, args: string[], given: GitOptions, encoding: "utf8" | "buffer") {
  const timeoutMs = given.timeoutMs ?? limitMs()
  const opts = timeoutMs === undefined ? given : { ...given, timeoutMs }
  const r = spawnGitNow(cwd, args, opts, encoding)
  const timedOut = (r.error as { code?: string } | undefined)?.code === "ETIMEDOUT"
  if (process.platform === "win32" && timedOut && r.pid) endOrphans(r.pid)
  // Only the harness's limit names the command: a caller that set its own limit says why itself (core/send.ts).
  if (timedOut && given.timeoutMs === undefined) {
    r.stderr = `git ${args.join(" ")} did not finish in ${timeoutMs} ms and was ended\n${String(r.stderr ?? "")}` as never
  }
  return r
}

function spawnGitNow(cwd: string, args: string[], opts: GitOptions, encoding: "utf8" | "buffer") {
  calls++
  const env = envFor(cwd, opts.env)
  return spawnSyncFed("git", args, {
    cwd,
    ...(encoding === "utf8" ? { encoding } : {}), // no encoding: bytes (Node refuses an explicit "buffer")
    ...(opts.input !== undefined ? { input: opts.input } : {}),
    ...(env ? { env } : {}),
    ...(opts.timeoutMs !== undefined ? { timeout: opts.timeoutMs } : {}),
    stdio: [opts.input !== undefined ? "pipe" : "ignore", "pipe", "pipe"],
    maxBuffer: 1 << 28,
  })
}

/** What a read scope has learned of one repository: the runs answered, by directory, arguments and input, and its commits. */
interface Learned {
  runs: Map<string, GitRun>
  /** How many questions about its commits were asked: after the first few, they are all read at once. */
  asked: number
  /** Undefined until read; null when it is not to be used, and each question is git's. */
  graph?: CommitGraph | null
}

/** What the read scopes under way have learned, by the repository's common git directory (else the folder asked in); null outside every scope. */
let learned: Map<string, Learned> | null = null
/** The git directories of each folder asked in, in the scopes under way. */
let folders = new Map<string, Dirs | null>()
let readScopes = 0
let readScopeCount = 0

/** The questions about commits that git answers one by one before a scope reads the whole graph: a command that asks two never pays for it. */
const FEW_QUESTIONS = 3

/** Which read scope is under way, a number new with each outermost one; null outside every one. What else a scope
 * reads once (the metrics' records) is kept by it. */
export const readScope = (): number | null => (readScopes > 0 ? readScopeCount : null)

/** Begin a read scope (gitReadScope); what it returns ends it, once. For a caller whose reads are not one function. */
export function openReadScope(): () => void {
  if (readScopes++ === 0) {
    learned = new Map()
    folders = new Map()
    readScopeCount++
  }
  let open = true
  return () => {
    if (!open) return
    open = false
    if (--readScopes === 0) learned = null
  }
}

/**
 * Run `read` with each git question it asks answered once: the same command in the same directory
 * asked again (the trunk, the worktrees, the branches, which every cross-branch read asks) is given the first answer,
 * and the questions about how commits stand to each other are answered from one read of them all (core/git-graph.ts).
 * What a read sees is the project as it was when the scope began, which is what one screen or one summary shows. A git
 * command that writes makes the scope forget what it learned of that repository; a caller that changes a file git
 * tracks by itself says so with forgetGitReads. Scopes may overlap (the bridge renders views concurrently): the
 * answers are kept until the last one ends.
 */
export async function gitReadScope<T>(read: () => T | Promise<T>): Promise<T> {
  const end = openReadScope()
  try {
    return await read()
  } finally {
    end()
  }
}

/** gitReadScope for a read that does not wait for anything. */
export function gitReadScopeSync<T>(read: () => T): T {
  const end = openReadScope()
  try {
    return read()
  } finally {
    end()
  }
}

/** Forget what the read scopes under way learned: what the caller just changed on disk is read again. */
export function forgetGitReads(): void {
  learned?.clear()
  folders.clear()
}

const READS = new Set(
  ("rev-parse rev-list merge-base log show show-ref cat-file for-each-ref status diff diff-tree diff-index diff-files ls-files ls-tree ls-remote describe " +
    "name-rev blame grep shortlog version var check-ignore check-attr cherry clone archive").split(" "),
)

/** Whether `git <args>` only reads the repository it runs in; anything not known to is taken as a write. */
export function onlyReads(args: readonly string[]): boolean {
  let i = 0
  while (args[i] === "-c") i += 2
  const [command = "", sub] = args.slice(i)
  const rest = args.slice(i + 1)
  if (READS.has(command)) return true
  if (command === "worktree") return sub === "list"
  if (command === "remote") return sub === undefined || sub === "get-url" || sub === "-v"
  if (command === "tag") return sub === "--list" || sub === "-l"
  if (command === "branch") return sub === "--list" || sub === "--show-current"
  if (command === "config") {
    return rest.length === 1 || /^--(get|get-all|get-regexp|list)$/.test(sub ?? "") ||
      (/^--(local|global|system)$/.test(sub ?? "") && /^--(get|get-all|get-regexp|list)$/.test(rest[1] ?? ""))
  }
  return false
}

/** The git directories of `cwd`, looked up once in a scope; null when this cannot tell (not a repository, or a folder the program's fence keeps from it). */
function dirsOf(cwd: string): Dirs | null {
  const kept = learned ? folders.get(cwd) : undefined
  if (kept !== undefined) return kept
  let dirs: Dirs | null = null
  try {
    dirs = gitDirsOf(cwd)
  } catch {
    // git's to say
  }
  if (learned) folders.set(cwd, dirs)
  return dirs
}

const learnedOf = (scope: Map<string, Learned>, cwd: string): Learned => {
  const key = dirsOf(cwd)?.common ?? cwd
  let l = scope.get(key)
  if (!l) scope.set(key, l = { runs: new Map(), asked: 0 })
  return l
}

/** The one way the program runs git. Never throws: the result says what happened. */
export function runGit(cwd: string, args: string[], opts: GitOptions = {}): GitRun {
  const asked = () => retryingNetwork(args, () => runGitNow(cwd, args, opts), NETWORK_RETRY_PAUSES_MS, sleepSync)
  const reads = onlyReads(args)
  const scope = learned
  if (scope && !reads) {
    try {
      return asked()
    } finally {
      forgetRepository(cwd)
    }
  }
  const plain = opts.input === undefined && opts.env === undefined
  const memo = scope && opts.env === undefined && typeof (opts.input ?? "") === "string" ? learnedOf(scope, cwd) : null
  const key = memo ? runKey(cwd, args, opts.input as string | undefined) : ""
  const kept = memo?.runs.get(key)
  if (kept) return kept
  // What only reads git's own files is answered from them, without a process (core/git-fast.ts).
  const run = (plain && opts.timeoutMs === undefined ? fastRun(cwd, args, asked) ?? (memo && graphRun(memo, cwd, args)) : null) ?? asked()
  memo?.runs.set(key, run)
  return run
}

const runKey = (cwd: string, args: readonly string[], input?: string): string => `${cwd}\0${args.join("\0")}${input === undefined ? "" : `\0<\0${input}`}`

/** Forget what the scopes learned of the repository `cwd` is in: a git command has just written there. */
function forgetRepository(cwd: string): void {
  learned?.delete(dirsOf(cwd)?.common ?? cwd)
  learned?.delete(cwd)
  folders.clear()
}

/** What the commits of the scope's repository answer, reading them the first time enough is asked of them; null when git must be asked. */
function graphRun(memo: Learned, cwd: string, args: string[]): GitRun | null {
  if (memo.graph === null || process.env["NAIMA_GIT_SPAWN"] || !graphQuestion(args)) return null
  const dirs = dirsOf(cwd)
  if (!dirs) return null
  if (memo.graph === undefined) {
    if (memo.asked++ < FEW_QUESTIONS) return null
    const all = runGitNow(cwd, [...GRAPH_ARGS], {})
    memo.graph = all.ok ? CommitGraph.read(all.out) : null
  }
  try {
    return memo.graph?.ask(dirs, args) ?? null
  } catch {
    return null
  }
}

/**
 * Ask git several questions at once, inside a read scope, without waiting for each in turn: each answer is kept for
 * whoever asks the same with runGit after. For reads that each need a process of their own, such as every worktree's
 * status. One that takes longer than `timeoutMs` is asked again by whoever needs it, unless `final`: then having no
 * answer in that time is the answer, which is what a question to the network wants.
 */
export async function readGitAhead(
  asked: readonly { cwd: string; args: string[] }[],
  opts: { timeoutMs?: number; final?: boolean } = {},
): Promise<void> {
  if (!learned) return
  await Promise.all(asked.map(async (q) => {
    const r = await runGitAsync(q.cwd, q.args, opts.timeoutMs ?? 120_000)
    if (opts.final && learned) learnedOf(learned, q.cwd).runs.set(runKey(q.cwd, q.args), r)
  }))
}

/** What git-fast answers, or null: a read the program's own fence refuses (a worktree outside the project) is git's to make. */
function fastRun(cwd: string, args: string[], asked: () => GitRun): GitRun | null {
  try {
    return fastGit(cwd, args, dirsOf(cwd), asked)
  } catch {
    return null
  }
}

function runGitNow(cwd: string, args: string[], opts: GitOptions): GitRun {
  const r = spawnGit(cwd, args, opts, "utf8")
  const notInstalled = (r.error as { code?: string } | undefined)?.code === "ENOENT"
  const run = { ok: r.status === 0, out: String(r.stdout ?? "").replace(/\r?\n$/, ""), err: String(r.stderr ?? "").trim(), notInstalled, status: r.status }
  return !run.ok && http2Refused(args, run.err) ? runGitNow(cwd, ["-c", "http.version=HTTP/1.1", ...args], opts) : run
}

/** The waits before the second and third try of a network git run that failed for the network's moment. */
export const NETWORK_RETRY_PAUSES_MS: readonly number[] = [1500, 4000]

/** Whether a failed git run is a network command that failed for a moment: another try may go through. */
export function networkTransient(args: readonly string[], err: string): boolean {
  return args.some((a) => /^(clone|fetch|ls-remote|pull|push|submodule)$/.test(a)) && transientText(err)
}

/**
 * `attempt`, again after each of `pauses` while it fails for the network's moment (a name that did not resolve, a
 * connection that broke, GitHub failing for a short while). A failure that lasts says so at its end, with how often it was
 * tried; any other failure is returned at once.
 */
export function retryingNetwork(args: readonly string[], attempt: () => GitRun, pauses: readonly number[], sleep: (ms: number) => void): GitRun {
  let run = attempt()
  let tries = 1
  for (const pause of pauses) {
    if (run.ok || !networkTransient(args, run.err)) return run
    sleep(pause)
    run = attempt()
    tries++
  }
  return !run.ok && tries > 1 && networkTransient(args, run.err)
    ? { ...run, err: `${run.err}\nthe network failed ${tries} times in a row, ${pauses.reduce((a, b) => a + b, 0) / 1000} s of waiting between them` }
    : run
}

/**
 * Whether a failed git run over https is one GitHub refused over HTTP/2: some git versions (2.43, the one Ubuntu 24.04
 * and so the cloud sessions of coding agents ship) get an authentication challenge for an anonymous protocol v2 request over
 * HTTP/2, even on a public repository, and then fail on the prompt they may not show. The same request over HTTP/1.1
 * goes through, so such a run is made once more that way.
 */
export function http2Refused(args: readonly string[], err: string): boolean {
  if (args.some((a) => a.startsWith("http.version="))) return false
  if (!args.some((a) => /^(clone|fetch|ls-remote|pull|submodule)$/.test(a))) return false
  return /could not read Username for 'https:|expected flush after ref listing/.test(err)
}

/**
 * A git run that does not block the process, ended after `timeoutMs`: what a network call that must stay short
 * uses (the tick's update check). It never prompts for credentials, and never throws: a timeout is a failed run that says so.
 */
export async function runGitAsync(cwd: string, args: string[], timeoutMs: number): Promise<GitRun> {
  const reads = onlyReads(args)
  const memo = learned && reads ? learnedOf(learned, cwd) : null
  const key = runKey(cwd, args)
  const kept = memo?.runs.get(key)
  if (kept) return kept
  await takeSlot()
  try {
    const first = await spawnGitAsync(cwd, args, timeoutMs)
    const r = !first.ok && http2Refused(args, first.err) ? await spawnGitAsync(cwd, ["-c", "http.version=HTTP/1.1", ...args], timeoutMs) : first
    // One the time limit ended has no status and is no answer. What a write made the scope forget meanwhile is not remembered: `memo` is no longer the scope's.
    if (memo && r.status !== undefined) memo.runs.set(key, r)
    return r
  } finally {
    if (!reads && learned) forgetRepository(cwd)
    freeSlot()
  }
}

/**
 * At most this many asynchronous git runs at a time: the map and the claims ask about every branch at once (some 200 runs
 * on this workshop), and where a process costs 35 ms and the machine has a few cores (Windows), a flood of them starves
 * every other read of the program for seconds. The rest wait their turn, in order, and a timeout counts from the start.
 */
const MAX_ASYNC_GIT = 8
let asyncRunning = 0
const asyncWaiting: (() => void)[] = []
const takeSlot = (): Promise<void> =>
  asyncRunning < MAX_ASYNC_GIT ? (asyncRunning++, Promise.resolve()) : new Promise((go) => asyncWaiting.push(() => (asyncRunning++, go())))
const freeSlot = (): void => {
  asyncRunning--
  asyncWaiting.shift()?.()
}

/** What a git run past its time limit is given more, for this process to hear that it had ended. */
const HEARD_MS = 100

function spawnGitAsync(cwd: string, args: string[], timeoutMs: number): Promise<GitRun> {
  calls++
  const env = { ...(envFor(cwd) ?? process.env), GIT_TERMINAL_PROMPT: "0" }
  return new Promise((done) => {
    let out = ""
    let err = ""
    let settled = false
    // Called only from the child's events and the timer, both after the timer exists.
    const finish = (r: GitRun): void => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      done(r)
    }
    const child = spawn("git", args, { cwd, env, stdio: ["ignore", "pipe", "pipe"] })
    // The time runs while this process is busy with something else and hears nothing: a git that ended meanwhile is heard
    // first, in the moment more it is given, or its answer would be lost to a limit it never reached.
    let timer = setTimeout(() => {
      timer = setTimeout(() => {
        child.kill("SIGKILL")
        finish({ ok: false, out: "", err: `no answer within ${Math.round(timeoutMs / 1000)} s`, notInstalled: false })
      }, HEARD_MS)
    }, timeoutMs)
    child.stdout?.on("data", (b) => (out += String(b)))
    child.stderr?.on("data", (b) => (err += String(b)))
    child.once("error", (e) => finish({ ok: false, out: "", err: String(e), notInstalled: (e as { code?: string }).code === "ENOENT" }))
    child.once("close", (code) => finish({ ok: code === 0, out: out.replace(/\r?\n$/, ""), err: err.trim(), notInstalled: false, status: code }))
  })
}

/** How many of git's lines a reason carries at most: the last ones, where git says what went wrong. */
const REASON_LINES = 3

/**
 * Why a run failed, in one line, in git's own words: the lines git marked as failures (`fatal:`, `error:`,
 * a refused ref ` ! [rejected] … (would clobber existing tag)`), else its last lines, with the home folder
 * written `~`; when git printed nothing, its exit status. Never a bare "git failed".
 */
export function gitReason(r: GitRun): string {
  if (r.notInstalled) return "git is not installed, or not on PATH"
  const lines = r.err.split("\n").map((l) => l.trim()).filter((l) => l)
  const failures = lines.filter((l) => /^(fatal|error):|^!\s/.test(l))
  const said = (failures.length ? failures : lines).slice(-REASON_LINES).map((l) => scrubHome(l.replace(/^(fatal|error): /, "").replace(/\s+/g, " ")))
  if (said.length) return said.join("; ")
  return r.status === undefined || r.status === null ? "git ended without saying why" : `git exited with status ${r.status} and printed no reason`
}

/**
 * The user's home folder, from the environment first: under the launcher, Deno lets the program read the
 * environment but not ask the system, and on Windows `os.homedir()` asks it (HOME is usually unset there).
 */
export function homeFolder(env: Record<string, string | undefined> = process.env, ask: () => string = homedir): string {
  const given = env["HOME"] || env["USERPROFILE"]
  if (given) return given
  try {
    return ask()
  } catch {
    return ""
  }
}

/** A line with the user's home folder written `~`, so a reason carries no home path. */
export function scrubHome(line: string, home: string = homeFolder()): string {
  if (!home || home === "/") return line
  const forms = new Set([home, home.split(sep).join("/")])
  let out = line
  for (const f of forms) out = out.split(f).join("~")
  return out
}

/** Git's trimmed output, or null when it fails: for questions whose failure is an answer ("is this a repository?"). */
export function gitOrNull(cwd: string, ...args: string[]): string | null {
  const r = runGit(cwd, args)
  return r.ok ? r.out.trim() : null
}

/** Git's trimmed output; an error naming the subcommand and git's reason when it fails. */
export function mustGit(cwd: string, ...args: string[]): string {
  const r = runGit(cwd, args)
  if (!r.ok) throw new Error(`git ${args[0]}: ${gitReason(r)}`)
  return r.out.trim()
}

/** A path as git reads and writes it: forward slashes, whatever the platform's separator. */
export const gitPath = (path: string, separator: string = sep): string => path.split(separator).join("/")

/**
 * The inverse of `gitPath`: an absolute path git printed (`rev-parse --show-toplevel`, always
 * forward slashes, even on Windows) turned into the given platform's own separator, so it can be
 * compared against one built by `node:path` or `node:fs` (which use the native separator there).
 */
export const nativePath = (path: string, separator: string = sep): string => path.split("/").join(separator)

/**
 * The commit HEAD names at `root`, read from git's own files without starting git: what a cache asks again and again
 * to know whether what it kept still holds. A symbolic HEAD is followed through its loose ref, then packed-refs; a
 * worktree's .git file is followed to its git directory. Anything else (a reftable, a ref only the common directory
 * has in a layout this does not know) is asked of git, as is a root that is no repository: null then.
 */
export function headCommit(root: string): string | null {
  try {
    let gitDir = join(root, ".git")
    if (isRegularFile(gitDir)) {
      const m = /^gitdir:\s*(.+?)\s*$/m.exec(readFileSync(gitDir, "utf8"))
      if (!m) throw new Error("no gitdir")
      gitDir = resolve(root, m[1]!)
    }
    const head = readFileSync(join(gitDir, "HEAD"), "utf8").trim()
    if (/^[0-9a-f]{40,64}$/.test(head)) return head
    const ref = /^ref:\s*(\S+)$/.exec(head)?.[1]
    if (!ref) throw new Error("odd HEAD")
    const commonFile = join(gitDir, "commondir")
    const common = existsSync(commonFile) ? resolve(gitDir, readFileSync(commonFile, "utf8").trim()) : gitDir
    for (const dir of [gitDir, common]) {
      const loose = join(dir, ref)
      if (isRegularFile(loose)) {
        const sha = readFileSync(loose, "utf8").trim()
        if (/^[0-9a-f]{40,64}$/.test(sha)) return sha
      }
    }
    const packed = join(common, "packed-refs")
    if (existsSync(packed)) {
      for (const line of readFileSync(packed, "utf8").split("\n")) {
        const [sha, name] = line.split(" ")
        if (name === ref && sha && /^[0-9a-f]{40,64}$/.test(sha)) return sha
      }
    }
    throw new Error("ref not found")
  } catch {
    return gitOrNull(root, "rev-parse", "--verify", "--quiet", "HEAD")
  }
}

/**
 * The git directory of the working tree holding `root` and the clone's common one, absolute, read from the `.git`
 * entry the tree has (a directory, or the file of a linked worktree that names its git directory) without starting
 * git: a process costs some 35 ms on Windows, and every command asks. Null when this does not know the layout (no
 * `.git` above `root`, a bare repository, git's directory given by the environment): ask git then.
 */
export function gitDirsOf(root: string, env: Record<string, string | undefined> = process.env): { own: string; common: string } | null {
  if (env["GIT_DIR"] || env["GIT_COMMON_DIR"] || env["GIT_WORK_TREE"]) return null
  try {
    let dir = resolve(root)
    for (;;) {
      const dot = join(dir, ".git")
      let st
      try {
        st = statSync(dot)
      } catch (e) {
        if ((e as { code?: string }).code !== "ENOENT" && (e as { code?: string }).code !== "ENOTDIR") return null
        const up = dirname(dir)
        if (up === dir) return null
        dir = up
        continue
      }
      if (st.isDirectory()) return { own: dot, common: dot }
      const m = /^gitdir:\s*(.+?)\s*$/m.exec(readFileSync(dot, "utf8"))
      if (!m) return null
      const own = resolve(dir, m[1]!)
      const file = join(own, "commondir")
      return { own, common: existsSync(file) ? resolve(own, readFileSync(file, "utf8").trim()) : own }
    }
  } catch {
    return null
  }
}

/**
 * The branch HEAD names at `root`, read from git's own files: undefined when HEAD is detached, null when this does
 * not know the layout (asked of git then, by the caller).
 */
export function headBranch(root: string): string | undefined | null {
  const dirs = gitDirsOf(root)
  if (!dirs) return null
  try {
    const m = /^ref:\s*refs\/heads\/(\S+)\s*$/m.exec(readFileSync(join(dirs.own, "HEAD"), "utf8"))
    if (m) return m[1]!
    return /^[0-9a-f]{40,64}\s*$/.test(readFileSync(join(dirs.own, "HEAD"), "utf8")) ? undefined : null
  } catch {
    return null
  }
}

export function isGitRepo(root: string): boolean {
  // A `.git` above the root answers yes without a process; anything else is asked of git.
  return gitDirsOf(root) !== null || gitOrNull(root, "rev-parse", "--is-inside-work-tree") === "true"
}

/** Whether `commit` names an object git has, and that object is a commit. */
export function commitExists(root: string, commit: string): boolean {
  return runGit(root, ["cat-file", "-e", `${commit}^{commit}`]).ok
}

/** Whether `commit` is `ref` or one of its ancestors. False when either does not exist. */
export function isAncestor(root: string, commit: string, ref: string): boolean {
  return runGit(root, ["merge-base", "--is-ancestor", commit, ref]).ok
}

/** The root of the git working tree holding `dir`, or null outside git. */
export function toplevel(dir: string): string | null {
  return gitOrNull(dir, "rev-parse", "--show-toplevel")
}

/**
 * The project's own files, relative to the root and with forward slashes on
 * every platform: every regular file git tracks
 * or would track (not ignored) — never a submodule's directory, never a
 * symbolic link — or, outside git, every regular file under the root but
 * hidden directories, node_modules, dist and build. Never a file under
 * `program`: the Naima a project runs is not the project's, even when it is
 * committed. What a plugin scans by default, so that nothing has to be listed
 * for it to be covered. `only` keeps the files of these extensions or names, such as ".mcrl2" or "codegen.toml", without
 * regard to case: git is asked for them alone, so that the other files of a large project are never looked at.
 */
export function projectFiles(root: string, program?: string, only: readonly string[] = []): string[] {
  const skip = program ? gitPath(relative(root, program)) + "/" : null
  const ends = only.map((o) => o.toLowerCase())
  const mine = (f: string): boolean => (!skip || !f.startsWith(skip)) && (!ends.length || ends.some((e) => f.toLowerCase().endsWith(e)))
  const listed = isGitRepo(root)
    ? gitOrNull(root, "ls-files", "-z", "--cached", "--others", "--exclude-standard", ...(only.length ? ["--", ...only.map((o) => `:(icase)*${o}`)] : []))
    : null
  if (listed !== null) return [...new Set(listed.split("\0").filter((f) => f && mine(f) && isRegularFile(join(root, f))))].sort()
  return walkFiles(root, { skipHidden: true })
    .map((path) => gitPath(relative(root, path)))
    .filter(mine)
}

export function currentBranch(root: string): string {
  const read = headBranch(root)
  if (read !== null) return read ?? "HEAD"
  return gitOrNull(root, "rev-parse", "--abbrev-ref", "HEAD") ?? "HEAD"
}

/**
 * Where a tracker step that changes more than it adds (an update of Naima, a waiver, a release record, an epic set
 * done) is committed: on an item's own branch, landed as a marker. Only init's commit, and the close after a
 * landing, go straight on the trunk.
 */
export const LAND_IT = "on the branch of an item of its own, in its worktree, and land it with naima land"

/**
 * The trailer of a commit Naima's own setup asks for on the trunk: the installer's first commit, its migration of a
 * copied program, and an update of Naima (the one Naima commits itself when it leaves the lock on a published
 * release, and the one that brings the trunk guard in). The guard takes such a commit when it touches only the
 * files a setup writes (setupPaths) and the tracker folder.
 */
export const SETUP_TRAILER = "Naima-Setup"
/** The setup steps a `Naima-Setup:` trailer names. */
export const SETUP_STEPS = ["install", "migrate", "update"] as const
export type SetupStep = (typeof SETUP_STEPS)[number]

/** The commit a setup step asks for on the trunk, as the line to run: the paths added, the subject, and the trailer the guard takes. */
export const setupCommit = (paths: readonly string[], subject: string, step: SetupStep): string =>
  `git add ${paths.join(" ")} && git commit -m "${subject}" -m "${SETUP_TRAILER}: ${step}"`

/**
 * In a repository with no commit yet, the first commit Naima's setup asks for, as the line to run: the tracker folder
 * and each of `setup` (the files outside it a setup writes) that git sees changed, with the `install` trailer the trunk
 * guard takes. Null once the repository has a commit. No branch and no worktree can start before that commit, so it is
 * the first step in such a repository, whatever Naima command comes next.
 */
export function firstCommit(root: string, tracker: string, setup: Iterable<string>): string | null {
  if (gitOrNull(root, "rev-parse", "--verify", "--quiet", "HEAD") !== null) return null
  const changed = [...setup].filter((f) => (gitOrNull(root, "status", "--porcelain", "--", f) ?? "") !== "").sort()
  return setupCommit([tracker, ...changed], "Track this project with Naima", "install")
}

/**
 * Where to commit what a command just wrote, as the words that follow "commit it":the one place a command's message
 * names a branch to commit on, so that every such message agrees with the trunk guard. A write the guard takes on the
 * trunk (an addition to the tracker, a claim's housekeeping) is committed on the branch checked out, the trunk
 * included; one that `lands` (it changes more than it adds) is committed on an item's branch and landed, never on the
 * trunk.
 */
export function commitOn(root: string, lands = false): string {
  const branch = currentBranch(root)
  if (!lands) return `on ${branch}`
  const main = trunk(root)
  return branch === main ? `${LAND_IT}, not on ${main}` : `on ${branch} and land it with naima land`
}

/**
 * The `-c` flags that give a commit an author when the repository has none of its own (no user.name or user.email,
 * and none in the environment): the commits Naima makes in a tracker it keeps, which git would refuse without one.
 * A repository with an identity is left to it.
 */
export function ownIdentity(dir: string): string[] {
  const named = process.env["GIT_AUTHOR_NAME"] || gitOrNull(dir, "config", "user.name")?.trim()
  const mailed = process.env["GIT_AUTHOR_EMAIL"] || gitOrNull(dir, "config", "user.email")?.trim()
  return named && mailed ? [] : ["-c", `user.name=${named || "Naima"}`, "-c", `user.email=${mailed || "naima@localhost"}`]
}

/**
 * The trunk: the local branch origin's HEAD names, else `main`, else `master`; for a project whose trunk is named
 * otherwise and has no origin HEAD, the local branch git's own `init.defaultBranch` names, else the branch the main
 * checkout stands on; null when there is none of them. One git process when `main` or `master` exists.
 */
export function trunk(root: string): string | null {
  const refs = new Map<string, string>()
  for (
    const line of (gitOrNull(root, "for-each-ref", "--format=%(refname) %(symref)", "refs/remotes/origin/HEAD", "refs/heads/main", "refs/heads/master") ?? "")
      .split("\n")
  ) {
    const [name, target = ""] = line.trim().split(" ")
    if (name) refs.set(name, target)
  }
  const origin = refs.get("refs/remotes/origin/HEAD")?.replace(/^refs\/remotes\/origin\//, "")
  // The branch origin's HEAD names, when it is one of the two asked for above, is known to exist without another process.
  if (origin && (refs.has(`refs/heads/${origin}`) || gitOrNull(root, "rev-parse", "--verify", "--quiet", `refs/heads/${origin}`) !== null)) return origin
  if (refs.has("refs/heads/main")) return "main"
  if (refs.has("refs/heads/master")) return "master"
  const exists = (b: string) => gitOrNull(root, "rev-parse", "--verify", "--quiet", `refs/heads/${b}`) !== null
  const configured = gitOrNull(root, "config", "--get", "init.defaultBranch")?.trim()
  if (configured && exists(configured)) return configured
  // The main checkout is the first worktree git lists; the branch it stands on is the one a landing lands on.
  const first = (gitOrNull(root, "worktree", "list", "--porcelain") ?? "").split("\n\n")[0] ?? ""
  const branch = first.split("\n").find((l) => l.startsWith("branch refs/heads/"))?.slice("branch refs/heads/".length)
  return branch && exists(branch) ? branch : null
}

/** Every local and remote branch name, with remote prefixes also stripped. Answers "does this branch still exist". */
export function allRefNames(root: string): Set<string> {
  const out = new Set<string>()
  for (const line of (gitOrNull(root, "for-each-ref", "--format=%(refname:short)", "refs/heads", "refs/remotes") ?? "").split("\n")) {
    const name = line.trim()
    if (!name || name.endsWith("/HEAD")) continue
    out.add(name)
    if (name.includes("/")) out.add(name.replace(/^[^/]+\//, ""))
  }
  return out
}

const realOr = (path: string): string => {
  try {
    return realpathSync(path)
  } catch {
    return path
  }
}

/** A worktree of the repository, as `git worktree list --porcelain` names it. */
export interface Worktree {
  path: string
  /** The branch it stands on; null on a detached HEAD. */
  branch: string | null
  /** The commit it stands on. */
  head: string | null
  /** The worktree `root` is in. */
  self: boolean
}

/** Every worktree with a working copy: never a bare entry, never one git reports prunable (its directory is gone). */
export function worktrees(root: string): Worktree[] {
  const self = realOr(root)
  const out: Worktree[] = []
  for (const block of (gitOrNull(root, "worktree", "list", "--porcelain") ?? "").split(/\n\n+/)) {
    const path = block.match(/^worktree (.+)$/m)?.[1]
    if (!path || /^(bare|prunable)\b/m.test(block)) continue
    out.push({
      // In this platform's own form: on Windows git writes C:/a/b, and a path compared with one Naima built is C:\a\b.
      path: resolve(path),
      branch: block.match(/^branch refs\/heads\/(.+)$/m)?.[1] ?? null,
      head: block.match(/^HEAD ([0-9a-f]+)$/m)?.[1] ?? null,
      self: realOr(path) === self,
    })
  }
  return out
}

/**
 * The refs worth reading: every local branch not merged into the trunk,
 * whatever each other worktree stands on, and the trunk itself — last, so that
 * a record's own branch is read before the older copy the trunk may carry. A
 * merged branch adds nothing the trunk does not already carry. Without a
 * trunk, every local branch. Never the detached HEAD of this worktree: its
 * disk is read instead. Local branches only: a remote-tracking ref is not read.
 */
export function refsWorthReading(root: string, trees: Worktree[] = worktrees(root)): string[] {
  const main = trunk(root)
  const refs = new Set<string>()
  const branches = main ? ["--no-merged", main, "refs/heads"] : ["refs/heads"]
  for (const line of (gitOrNull(root, "for-each-ref", "--format=%(refname:short)", ...branches) ?? "").split("\n")) {
    if (line.trim()) refs.add(line.trim())
  }
  for (const w of trees) {
    if (w.branch) refs.add(w.branch)
    else if (w.head && !w.self) refs.add(w.head)
  }
  if (main) {
    refs.delete(main)
    refs.add(main)
  }
  return [...refs]
}

export interface BranchFile {
  ref: string
  name: string
  text: string
  /** Read from this worktree's disk (committed or not) rather than from a ref. */
  local: boolean
}

/**
 * Git objects by name (`<ref>:<path>`, or a sha), all through one
 * `git cat-file --batch`: each is its type and bytes, or null when git has no
 * such object. One process for any number of objects.
 */
function objects(root: string, names: string[]): ({ type: string; data: Buffer } | null)[] {
  if (!names.length) return []
  const r = spawnGit(root, ["cat-file", "--batch"], { input: names.join("\n") + "\n" }, "buffer")
  if (r.status !== 0 || !Buffer.isBuffer(r.stdout)) return names.map(() => null)
  const out = r.stdout
  const found: ({ type: string; data: Buffer } | null)[] = []
  let at = 0
  for (let i = 0; i < names.length; i++) {
    const eol = out.indexOf(10, at)
    if (eol === -1) break
    const header = out.subarray(at, eol).toString("utf8").split(" ") // "<sha> <type> <size>", or "<name> missing"
    at = eol + 1
    const size = Number(header[2])
    if (header.length !== 3 || !Number.isInteger(size)) {
      found.push(null)
      continue
    }
    found.push({ type: header[1] ?? "", data: out.subarray(at, at + size) })
    at += size + 1 // the content, then a newline
  }
  return found
}

/** The entries of a tree object: `<mode> <name>\0<20-byte sha>`, repeated. */
function treeEntries(tree: Buffer): { mode: string; name: string; sha: string }[] {
  const out: { mode: string; name: string; sha: string }[] = []
  let at = 0
  while (at < tree.length) {
    const space = tree.indexOf(32, at)
    const nul = tree.indexOf(0, space)
    if (space === -1 || nul === -1) break
    out.push({
      mode: tree.subarray(at, space).toString("utf8"),
      name: tree.subarray(space + 1, nul).toString("utf8"),
      sha: tree.subarray(nul + 1, nul + 21).toString("hex"),
    })
    at = nul + 21
  }
  return out
}

type Entry = { mode: string; name: string; sha: string }

/** The regular files named `*ext` in each tree object: `<ref>:<dir>`, one batch for all of them. */
function treeFiles(root: string, names: string[], ext: string): Entry[][] {
  return objects(root, names).map((t) => (t?.type === "tree" ? treeEntries(t.data).filter((e) => e.mode.startsWith("100") && e.name.endsWith(ext)) : []))
}

/** The contents of the listed files of each ref, one batch for all of them. */
function readEntries(root: string, refs: string[], listed: Entry[][]): BranchFile[][] {
  const blobs = objects(root, listed.flat().map((e) => e.sha))
  let next = 0
  return refs.map((ref, i) =>
    (listed[i] ?? []).flatMap((e) => {
      const blob = blobs[next++]
      return blob?.type === "blob" ? [{ ref, name: e.name, text: blob.data.toString("utf8"), local: false }] : []
    })
  )
}

/** Every `ext` file directly under `dir` on each ref, as committed there. */
function filesOnRefs(root: string, refs: string[], dir: string, ext: string): BranchFile[][] {
  return readEntries(root, refs, treeFiles(root, refs.map((ref) => `${ref}:${dir}`), ext))
}

/** Every `ext` file directly under `dir` of a working copy, as it is on disk now; `local` when it is this worktree's. */
export function filesHere(root: string, dir: string, ext: string, ref: string, local = true): BranchFile[] {
  const abs = join(root, dir)
  if (!existsSync(abs)) return []
  return readdirSync(abs)
    .filter((n) => n.endsWith(ext))
    .sort()
    .map((name) => ({ ref, name, text: readFileSync(join(abs, name), "utf8"), local }))
}

/** Another worktree's files, or null when its disk cannot be read from here (a permission the run was not given). */
function filesThere(path: string, dir: string, ext: string, ref: string): BranchFile[] | null {
  try {
    return filesHere(path, dir, ext, ref, false)
  } catch {
    return null
  }
}

/** Every `ext` file directly under `dir` on one ref (`HEAD` included), as committed there. */
export function filesAt(root: string, ref: string, dir: string, ext: string): BranchFile[] {
  return isGitRepo(root) ? (filesOnRefs(root, [ref], gitPath(dir), ext)[0] ?? []) : []
}

/**
 * The names of the directories directly under `dir` (relative to `root`) on
 * every other local branch worth reading — from the disk of the worktree that
 * stands on it, else from its ref — so that a name taken on a branch not yet
 * merged is known before it is taken again here. Empty outside git: there is
 * no other branch. Null when the branches cannot all be read — git fails, or
 * the clone is shallow — so the caller can fall back to a name nobody else
 * can pick.
 */
export function dirsAcrossBranches(root: string, dir: string): Set<string> | null {
  const probe = runGit(root, ["rev-parse", "--is-inside-work-tree", "--is-shallow-repository"])
  if (!probe.ok) return existsSync(join(root, ".git")) ? null : new Set()
  if (probe.out.split("\n")[1]?.trim() === "true") return null
  const here = currentBranch(root)
  const trees = worktrees(root)
  const refs = refsWorthReading(root, trees).filter((ref) => ref !== here)
  const out = new Set<string>()
  const fromRef: string[] = []
  for (const ref of refs) {
    const w = trees.find((t) => !t.self && (t.branch ?? t.head) === ref)
    let names: string[] | null = null
    if (w) {
      try {
        names = existsSync(join(w.path, dir)) ? readdirSync(join(w.path, dir), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : []
      } catch {
        names = null // a disk this run may not read: its ref instead
      }
    }
    if (names) names.forEach((n) => out.add(n))
    else fromRef.push(ref)
  }
  const inGit = gitPath(dir)
  for (const t of objects(root, fromRef.map((ref) => `${ref}:${inGit}`))) {
    if (t?.type === "tree") { for (const e of treeEntries(t.data)) if (e.mode === "40000") out.add(e.name) }
  }
  return out
}

export interface AcrossOptions {
  /**
   * The branch a record says it belongs to. A copy on this worktree's disk of
   * another branch's record — the trunk carrying a claim merged from it — is
   * older than that branch's own: the branch's version wins.
   */
  owner?: (file: BranchFile) => string | undefined
}

/**
 * Every file under `dir` (relative to `root`) on every local branch worth
 * reading, one entry per file name. A branch checked out in a worktree is
 * read from that worktree's disk, not from its ref: the working copy is the
 * newer truth, so a record written and not yet committed is seen from every
 * other worktree, and one deleted and not yet committed is not — on any ref.
 * A branch no worktree stands on is read from its ref, and so is one whose
 * worktree this run may not read. A record another branch owns is read from
 * that branch, and is gone when that branch's worktree has deleted it.
 */
export function readAcrossBranches(root: string, dir: string, ext: string, opts: AcrossOptions = {}): BranchFile[] {
  const seen = new Map<string, BranchFile>()
  const byRef = new Map<string, Map<string, BranchFile>>()
  const inGit = gitPath(dir) // a ref's tree is read with forward slashes: a Windows path would name nothing
  const here = currentBranch(root)
  const local = filesHere(root, dir, ext, here)
  /** Names each other worktree deleted from its branch and has not committed. */
  const deletedOn = new Map<string, Set<string>>()
  if (isGitRepo(root)) {
    const trees = worktrees(root)
    const refs = refsWorthReading(root, trees).filter((ref) => ref !== here)
    // What each ref's worktree holds on disk, when one stands on it and can be read.
    const disks = new Map<string, BranchFile[]>()
    for (const w of trees) {
      const ref = w.branch ?? w.head
      if (w.self || !ref || !refs.includes(ref)) continue
      const files = filesThere(w.path, dir, ext, ref)
      if (files) disks.set(ref, files)
    }
    // One batch lists this worktree's HEAD and every ref; one more reads the refs no disk answered for.
    const [head = [], ...listed] = treeFiles(root, [`HEAD:${inGit}`, ...refs.map((ref) => `${ref}:${inGit}`)], ext)
    const committed = readEntries(root, refs, listed.map((entries, i) => (disks.has(refs[i] ?? "") ? [] : entries)))
    // A name a working copy deleted and has not committed is gone everywhere: its owner removed it.
    const deleted = new Set<string>()
    const onDisk = (files: BranchFile[]) => new Set(files.map((f) => f.name))
    const drop = (entries: Entry[], disk: Set<string>, ref?: string) =>
      entries.forEach((e) => {
        if (disk.has(e.name)) return
        deleted.add(e.name)
        if (ref !== undefined) deletedOn.set(ref, (deletedOn.get(ref) ?? new Set()).add(e.name))
      })
    drop(head, onDisk(local))
    refs.forEach((ref, i) => {
      const disk = disks.get(ref)
      if (disk) drop(listed[i] ?? [], onDisk(disk), ref)
    })
    refs.forEach((ref, i) => {
      for (const f of disks.get(ref) ?? committed[i] ?? []) {
        if (deleted.has(f.name)) continue
        if (!seen.has(f.name)) seen.set(f.name, f)
        const mine = byRef.get(f.ref) ?? new Map<string, BranchFile>()
        byRef.set(f.ref, mine.set(f.name, f))
      }
    })
  }
  for (const f of local) {
    const owner = opts.owner?.(f)
    if (owner === undefined || owner === here) {
      seen.set(f.name, f)
      continue
    }
    // A copy of another branch's record: the owner's version wins, and so does the owner deleting it.
    if (deletedOn.get(owner)?.has(f.name)) continue
    seen.set(f.name, byRef.get(owner)?.get(f.name) ?? f)
  }
  return [...seen.values()]
}

/** One path the index changes against HEAD: git's status letter (`A`, `M`, `D`, `T`), and the path from the root, with forward slashes. */
export interface StagedChange {
  status: string
  path: string
}

/**
 * What the next commit would change: every path the index adds, modifies or
 * deletes against HEAD — a rename is a deletion and an addition — or against
 * the empty tree before the first commit. Empty outside git, or when git fails.
 */
export function stagedChanges(root: string): StagedChange[] {
  const r = runGit(root, ["diff", "--cached", "--name-status", "--no-renames", "-z"])
  if (!r.ok) return []
  const parts = r.out.split("\0").filter((x) => x !== "")
  const out: StagedChange[] = []
  for (let i = 0; i + 1 < parts.length; i += 2) out.push({ status: parts[i] ?? "", path: parts[i + 1] ?? "" })
  return out
}

/**
 * The text of each file `rev:path` names — `HEAD:<path>` as last committed, `:<path>` as staged — or null where
 * git has no such file. One process for any number of them.
 */
export function textsAt(root: string, names: string[]): (string | null)[] {
  const kept = prefetched?.root === root ? prefetched.texts : null
  const missing = kept ? names.filter((n) => !kept.has(n)) : names
  const fetched = missing.length ? readTexts(root, missing) : []
  const read = new Map(missing.map((n, i) => [n, fetched[i] ?? null] as const))
  return names.map((n) => (kept?.has(n) ? kept.get(n)! : read.get(n) ?? null))
}

const readTexts = (root: string, names: string[]): (string | null)[] => objects(root, names).map((o) => (o?.type === "blob" ? o.data.toString("utf8") : null))

let prefetched: { root: string; texts: Map<string, string | null> } | null = null

/**
 * Runs `work` with the text of every file `rev:path` in `names` already read, through one process: `textsAt` answers
 * those from memory, and any other name from git as before. Only for names that stay what they are, a commit's files.
 */
export function withTextsAt<T>(root: string, names: string[], work: () => T): T {
  const before = prefetched
  const texts = new Map<string, string | null>()
  const unique = [...new Set(names)]
  const read = readTexts(root, unique)
  unique.forEach((n, i) => texts.set(n, read[i] ?? null))
  prefetched = { root, texts }
  try {
    return work()
  } finally {
    prefetched = before
  }
}
