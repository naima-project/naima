// The launcher: the one piece of Naima that runs with every permission, and
// all it does is work out where things are, then run the program under Deno
// with only these (docs/guide/install.md says why each one exists):
//
//   read    the repository, the program wherever it is, and the data directory of every other worktree
//   write   the tracker folder (naima-tracker/, the parent of the program), and the data and program if moved out of it;
//           the tick's state, naima/ in the clone's git directory (core/tick.ts), which it reads too;
//           for init and update, the entry files and the session-start settings of the agent tools in use (session-start.ts)
//   run     git, tar (to unpack a release's archive), and the programs the loaded contributions declare (`runs`: a verifier's
//           tool, a metric's command), nothing else
//   env     an allow-list of the environment (ENV below): what git needs, and Naima's own,
//           plus the machine's name and the private word list (core/private.ts), read here
//   net     GitHub's API host, to ask whether the tracker's remotes are public (at most once a day) and to read releases,
//           and the hosts a release's archive is downloaded from (core/releases.ts), or the servers NAIMA_RELEASES and
//           NAIMA_RELEASES_API name;
//           otherwise the network is git's, for alignment and update — except for `naima ui` (UI below)
//
// `naima ui`, and no other command, may also listen on the loopback interface
// (not with --sidecar, the desktop app's, nor with --mcp or --mcp-tracker, an agent's, which speak over their standard input and output),
// read and run the Deno that runs it — to start the run of an action the UI
// asks for (src/plugins/ui/bridge.ts) — and run the program that opens the
// default browser (src/plugins/ui/open.ts). `naima run` and `naima wait`, and no
// other command, may read and run that Deno too — to start a run's supervisor,
// a process of its own (src/plugins/long-work/supervisor.ts) — and run ssh,
// to reach a host; and they are handed the whole environment, which a run's
// command inherits as the caller's. `naima verify`, and no other command, may
// run naima-codegen, the program of the first-party naima-codegen verifier
// (VERIFY_PROGRAM), and with --host ssh too, to run the verifier in the host's
// checkout. `naima land` may run ssh, and read and run that Deno, to start a
// heavy landing check through naima run, on the landing host or here, and wait on it. `naima recover`, `naima check` and `naima handover`, and no other command, may read the folders the
// agent tools keep their transcripts in (core/adapters, TranscriptReader), to
// brief the worker that resumes a dead or stuck one. `naima describe`, `naima note`,
// `naima attach` and `naima pass`, and no other command, may read the system's temporary folder (TEMP_READERS),
// where an agent keeps the files it hands them; never write it. Every command may read the tools
// directory, where an installed tool's programs are (src/core/tools.ts);
// `naima tools`, and `naima backup create`, which installs gh through it, and no
// other command, may write it, use the network and run any program: an install
// downloads from a host a redirect chooses, and runs unpackers, a Python and the
// tool it verifies, none of which exists when the launcher starts.
//
// The data is the program's sibling, `dirname(program)/naima-data`, unless
// --data or NAIMA_DATA names it; `naima stance adopt` run in another worktree of the project is served from that
// worktree's data (worktreeData). When the program exits with RELAUNCH it has
// just aligned the program directory, so the code on disk is not the code
// that ran: the launcher runs the program directory's own code, which is the
// locked commit. When that moved the clone to another commit, the program's
// own launcher takes over, since this one's permissions are those of the
// commit it was loaded from: a launcher from before releases cannot let the
// newer program download one.

import { PROJECTS_ENV, rememberProject, switchTarget, UI_SWITCH, UI_SWITCH_ENV, type UiSwitch } from "./core/projects.ts"
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs"
import { buildDir, desktopAppDirs, installedApp } from "./plugins/ui/desktop.ts"
import { commandDir } from "./core/command.ts"
import { checkpointReads } from "./core/checkpoint-trees.ts"
import { isProgramName } from "./core/program-name.ts"
import { delimiter, dirname, isAbsolute, join, relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import {
  ADAPTERS,
  apiHost,
  DATA_DIR,
  DATA_FILE,
  DEFAULT_ENTRY_FILES,
  EXCLUDE_FILES,
  EXIT_FILE,
  EXIT_GRACE_MS,
  findCodegen,
  findData,
  globalOptions,
  launcherSet,
  message,
  pluginHookPaths,
  privateEnv,
  programExit,
  programOf,
  readConfig,
  real,
  RELAUNCH,
  RELEASE_HOSTS,
  RELEASES_ENV,
  releasesApi,
  restoreDeleted,
  restoredFiles,
  runtimeOf,
  type SessionConfig,
  sessionStartPaths,
  tickDir,
  toolsDir,
  toplevel,
  TRACKER_DIR,
  trackerOf,
  transcriptRoots,
  VISIBILITY_HOST,
  workspaceOf,
  worktrees,
} from "./core/internal.ts"

/** The commit a program's clone is at; null when it is not a git clone. */
function headOf(program: string): string | null {
  try {
    const r = new Deno.Command("git", { args: ["-C", program, "rev-parse", "HEAD"], stdout: "piped", stderr: "null" }).outputSync()
    return r.success ? new TextDecoder().decode(r.stdout).trim() : null
  } catch {
    return null
  }
}

/** The hand-overs made so far, when a launcher hands a moved program to that program's own launcher. */
const HANDOVERS = "NAIMA_LAUNCH_HANDOVERS"

/** Alignment, an update and its migration: at most three hand-overs, and one to spare. */
const MAX_RUNS = 4

/**
 * The environment the program is handed; nothing else reaches it, nor the git
 * it runs. Naima reads only NAIMA_*; the rest is what git, ssh and a proxy
 * need to reach a source, and what Deno needs to run. Deno cannot grant a
 * named list and still let node:child_process hand git its environment, so
 * the list is enforced by giving the program only these variables.
 */
export const ENV = {
  names: [
    "HOME",
    "USER",
    "LOGNAME",
    "PATH",
    "SHELL",
    "TERM",
    "LANG",
    "TZ",
    "TMPDIR",
    "TMP",
    "TEMP",
    "NO_COLOR",
    "FORCE_COLOR",
    "DISPLAY",
    "XDG_CONFIG_HOME",
    "XDG_CACHE_HOME",
    "XDG_DATA_HOME",
    "XDG_RUNTIME_DIR",
    "GNUPGHOME",
    "HTTP_PROXY",
    "HTTPS_PROXY",
    "NO_PROXY",
    "ALL_PROXY",
    "SYSTEMROOT",
    "WINDIR",
    "COMSPEC",
    "PATHEXT",
    "USERPROFILE",
    "APPDATA",
    "LOCALAPPDATA",
    "HOMEDRIVE",
    "HOMEPATH",
    "PROGRAMDATA",
  ],
  prefixes: ["NAIMA_", "GIT_", "SSH_", "LC_", "DENO_"],
} as const

/** The variables of `env` the program may see: ENV's names and prefixes, compared as Windows does, without case. */
export function allowedEnv(env: Record<string, string>): Record<string, string> {
  // And the variables that tell which agent tool the program runs inside, so init installs that tool's hooks.
  const names = new Set<string>([...ENV.names, ...ADAPTERS.flatMap((a) => a.env ?? [])])
  const keep = (name: string): boolean => names.has(name.toUpperCase()) || ENV.prefixes.some((p) => name.toUpperCase().startsWith(p))
  return Object.fromEntries(Object.entries(env).filter(([name]) => keep(name)))
}

/** What one command is granted besides the rest: `naima ui`'s, `naima run`'s and `naima wait`'s, or `naima tools`'. */
export interface UiGrant {
  net: string[]
  read: string[]
  runs: string[]
  /** Directories it may write besides the tracker folder. */
  write?: string[]
  /** Folders outside the project it may write besides: naima ui --install-desktop's build folder and Applications folder. */
  writeDirs?: string[]
  /** Any host, any program: what an install needs (`naima tools`). */
  netAll?: boolean
  runAll?: boolean
  /** Hand the program the whole environment rather than ENV's: a run's command inherits it as the caller's. */
  wholeEnv?: boolean
}

/**
 * What `naima ui --install-desktop` reads besides Naima: the Rust toolchain (cargo's folder and rustup's, where cargo as PATH
 * finds it or in its usual place), Tauri's command-line tool in Deno's cache, the build folder it copies the app out of and
 * the Applications folder it installs into. The tools it starts run on their own; these are Naima's own reads, of cargo
 * (to find it), the build's files and the installed app. A path with a comma cannot be granted and is left out.
 */
export function installReads(env: Record<string, string | undefined>): string[] {
  const home = env["HOME"] ?? ""
  const cargoBin = (env["PATH"] ?? "").split(delimiter).filter(Boolean).find((d) => existsSync(join(d, "cargo")))
  const dirs = [
    env["CARGO_HOME"] || join(home, ".cargo"),
    env["RUSTUP_HOME"] || join(home, ".rustup"),
    ...(cargoBin ? [cargoBin] : []),
    env["DENO_DIR"] || join(home, "Library", "Caches", "deno"),
    buildDir(env),
    dirname(installedApp(env)),
  ]
  return [...new Set(dirs.filter((d) => isAbsolute(d) && !d.includes(",")))]
}

/** The program that opens the default browser, by operating system: the same src/plugins/ui/open.ts starts. */
/** The programs a folder holds, by path: none when it cannot be read. */
function programsIn(dir: string): string[] {
  try {
    return readdirSync(dir).filter((f) => !f.startsWith(".")).map((f) => join(dir, f))
  } catch {
    return []
  }
}

/** The operating system by Deno's names, read from the process so that this file also loads under Node, which has no Deno global. */
const hostOs = (): string => process.platform === "win32" ? "windows" : process.platform

export const BROWSER_OPENER: Record<string, string> = { darwin: "open", windows: "rundll32", linux: "xdg-open" }

/** The program `naima verify` may start besides the loaded contributions' `runs`: the verifier plugin's naima-codegen adapter's, found on PATH. Kept equal to that adapter's `CODEGEN_PROGRAM` by a test. */
export const VERIFY_PROGRAM = "naima-codegen"

/**
 * naima-codegen as PATH finds it, and the file it links to, which `naima verify` may read: none when it is not on PATH.
 * On Windows naima-codegen.exe and naima-codegen.com are found too, and the bare script after them (GitHub issue #7).
 */
function codegenFiles(os: string = hostOs()): string[] {
  const names = os === "windows" ? [`${VERIFY_PROGRAM}.exe`, `${VERIFY_PROGRAM}.com`, VERIFY_PROGRAM] : [VERIFY_PROGRAM]
  const out: string[] = []
  for (const name of names) {
    for (const dir of (process.env["PATH"] ?? "").split(delimiter)) {
      if (!dir) continue
      const file = join(dir, name)
      try {
        // A path with a comma cannot be granted (Deno splits on commas): the version then says the commit is unknown.
        if (statSync(file).isFile()) {
          out.push(...[file, realpathSync(file)].filter((f) => !f.includes(",")))
          break
        }
      } catch { /* not here: the next directory */ }
    }
  }
  return [...new Set(out)]
}

/**
 * The programs `naima verify` may start for naima-codegen: the program by name; on Windows, when PATH holds only the
 * checkout's extensionless script, which Windows cannot run, Python, which the adapter starts it through (GitHub issue #7).
 */
function codegenRuns(os: string = hostOs()): string[] {
  if (os !== "windows") return [VERIFY_PROGRAM]
  const files = codegenFiles(os)
  const exe = files.some((f) => /\.(exe|com)$/i.test(f))
  return exe ? [VERIFY_PROGRAM] : files.length ? ["python"] : [VERIFY_PROGRAM]
}

/**
 * The folders of the project's studies, each a `.mcrl2` file with a `%@ui begin` line, tracked or not ignored: what
 * `naima ui` may write besides the tracker, for the Models tab's editor (develop/models-tab.md §15). Read here, since
 * the grant is made before the program runs; none when git cannot list them.
 */
export function studyFolders(root: string): string[] {
  try {
    const r = new Deno.Command("git", {
      args: ["-C", root, "ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", "*.mcrl2"],
      stdout: "piped",
      stderr: "null",
    }).outputSync()
    if (!r.success) return []
    const out = new Set<string>()
    for (const f of new TextDecoder().decode(r.stdout).split("\0").filter(Boolean)) {
      try {
        if (/^%@ui\s+begin\s*$/m.test(readFileSync(join(root, f), "utf8"))) out.add(resolve(root, dirname(f)))
      } catch { /* a file gone since git listed it */ }
    }
    return [...out].filter((d) => !d.includes(","))
  } catch {
    return []
  }
}

/** Whether the project at `root` has an origin on GitHub: what lets the session start read its outside issues with gh. */
export function githubOrigin(root: string): boolean {
  try {
    const r = new Deno.Command("git", { args: ["-C", root, "remote", "get-url", "origin"], stdout: "piped", stderr: "null" }).outputSync()
    return r.success && /(^|[@/.])github\.com[:/]/.test(new TextDecoder().decode(r.stdout).trim())
  } catch {
    return false
  }
}

/**
 * The signals the launcher passes on to the program: an MCP server's (naima ui --mcp, naima ui --mcp-tracker) interrupt and termination, which
 * its client sends to the launcher's process alone; none for any other command, whose Ctrl-C reaches the program's
 * process group from the terminal. Windows has no termination signal to listen to.
 */
export function passedSignals(rest: readonly string[], os: string): Deno.Signal[] {
  if (rest[0] !== "ui" || !(rest.includes("--mcp") || rest.includes("--mcp-tracker"))) return []
  return os === "windows" ? ["SIGINT"] : ["SIGINT", "SIGTERM"]
}

/** The folders of PATH that hold the file `name`, as the program may be granted to read them; one with a comma cannot be named, and is left out. */
export function pathFoldersHolding(name: string, env: Record<string, string | undefined>): string[] {
  const folders = (env["PATH"] ?? env["Path"] ?? "").split(delimiter).filter((d) => d && isAbsolute(d) && !d.includes(","))
  return [...new Set(folders.filter((d) => existsSync(join(d, name))))]
}

/**
 * The grant of `command`: only `ui`, `run`, `wait`, `land`, `tools`, `backup create`, `verify`, `model-check`, `stance adopt`, `contract run`, `guard server`, `issues` and, in a project
 * whose origin is on GitHub, `hello` have one; `tools` is the tools directory to write; `rest`, the arguments after the command; `github`, whether
 * the project's origin is on GitHub.
 */
export function uiGrant(
  command: string | undefined,
  os: string,
  deno: string,
  tools: string | null = null,
  rest: readonly string[] = [],
  github = false,
  env: Record<string, string | undefined> = {},
): UiGrant | null {
  // gh only for guard server, which sends the ruleset; --print sends nothing.
  if (command === "guard") return rest[0] === "server" && !rest.includes("--print") ? { net: [], read: [], runs: ["gh"] } : null
  // gh for naima issues, the outside-issues plugin's command; and for the session start of a project on GitHub, whose tick runs its daily intake.
  // A project that never uses issues is granted gh nowhere else: no loaded contribution declares it.
  if (command === "issues") return { net: [], read: [], runs: ["gh"] }
  // naima hello opens the UI at a session start (src/plugins/ui/at-start.ts): it starts this Naima's launcher with Deno,
  // or the desktop app, and tells a UI that runs by ps (tasklist on Windows), since it may send no signal.
  if (command === "hello") {
    const apps = desktopAppDirs(env, os).filter((d) => existsSync(d))
    return {
      net: [],
      read: [deno, ...apps],
      // PowerShell on Windows: hello puts the naima command's folder on the user's PATH (core/command.ts).
      runs: [
        deno,
        os === "windows" ? "tasklist" : "ps",
        ...(os === "windows" ? ["powershell.exe"] : []),
        ...apps.flatMap((d) => programsIn(d)),
        ...(github ? ["gh"] : []),
      ],
      // The naima command's folder: hello installs the command there when it is missing.
      writeDirs: [commandDir(env, os)],
    }
  }
  // naima-codegen, the verifier plugin's naima-codegen adapter (adapters/naima-codegen.ts): a first-party verifier's program, granted to verify alone.
  if (command === "verify") {
    return {
      net: [],
      // The program itself, and the file it links to: the adapter reads where it is to find the commit it runs from.
      read: codegenFiles(),
      runs: [
        ...codegenRuns(),
        ...(rest.some((a) => a === "--host" || a.startsWith("--host=")) ? ["ssh", "scp"] : []),
      ],
    }
  }
  // naima model-check writes the counterexample of each violated property in the one folder --paths names, a path from the
  // project root inside it (src/plugins/verifier-mcrl2/model-check.ts): that folder alone, never one outside the project.
  if (command === "model-check") {
    const at = rest.findIndex((a) => a === "--paths" || a.startsWith("--paths="))
    const named = at < 0 ? undefined : rest[at]!.startsWith("--paths=") ? rest[at]!.slice("--paths=".length) : rest[at + 1]
    const inside = named !== undefined && named !== "" && !isAbsolute(named) && !named.split(/[\\/]/).includes("..")
    return { net: [], read: [], runs: [], ...(inside ? { writeDirs: [resolve(named)] } : {}) }
  }
  // ssh and scp for naima land: a heavy landing check runs on the landing host, started and waited on through naima run --host in
  // process; the commit goes there by git push over ssh, or, towards a cmd host, as a bundle copied with scp, as a checkpoint's does.
  if (command === "land") return { net: [], read: [deno], runs: [deno, "ssh", "scp", ...(os === "windows" ? ["powershell.exe"] : [])] }
  // naima contract run starts the commands the owner agreed on, whatever they are, as the person's shell would.
  if (command === "contract" && rest[0] === "run") return { net: [], read: [], runs: [], runAll: true, wholeEnv: true }
  if (command === "tools") return { net: [], read: [], runs: [], write: tools ? [tools] : [], netAll: true, runAll: true }
  // naima backup create installs gh through the tools plugin, as naima tools install does, then runs it: the same grant.
  // It reads the folder of PATH that holds gh, to find the program it runs: only that folder, and only when gh is in it.
  if (command === "backup" && rest[0] === "create") {
    return { net: [], read: pathFoldersHolding(os === "windows" ? "gh.exe" : "gh", env), runs: [], write: tools ? [tools] : [], netAll: true, runAll: true }
  }
  // naima stance adopt runs the adoption a stance declares, which starts the programs it names (the UI stance's, Deno): the stance is not loaded yet when the grant is made.
  if (command === "stance" && rest[0] === "adopt") return { net: [], read: [], runs: [], runAll: true }
  // naima checkpoint sends the tip to a host (git push over ssh, or a bundle copied with scp towards a cmd host) and starts the
  // suites there through naima run --host, in process: ssh and scp, Deno to start a run here, PowerShell for it on Windows.
  if (command === "checkpoint") {
    return { net: [], read: [deno], runs: [deno, "ssh", "scp", ...(os === "windows" ? ["powershell.exe"] : [])], wholeEnv: true }
  }
  // On Windows `naima run` starts its supervisor through WMI, by PowerShell (src/plugins/long-work/launch.ts).
  if (command === "run" || command === "wait") {
    return { net: [], read: [deno], runs: [deno, "ssh", ...(command === "run" && os === "windows" ? ["powershell.exe"] : [])], wholeEnv: true }
  }
  if (command !== "ui") return null
  // The desktop app's sidecar talks over its standard input and output: no network, no browser to open.
  if (rest.includes("--sidecar")) return { net: [], read: [deno], runs: [deno] }
  // So does the MCP server an agent's client starts: no network, no browser; Deno to start an action's run.
  // Its show opens a UI when none is open, as hello does (src/plugins/ui/at-start.ts): the same grant as hello's, without gh;
  // and its screenshot runs macOS's screencapture on the UI window's place (src/plugins/ui/mcp.ts).
  // The tracker's server (--mcp-tracker) opens no UI and captures no screen: no network, and Deno to start an action's run.
  if (rest.includes("--mcp-tracker")) return { net: [], read: [deno], runs: [deno] }
  if (rest.includes("--mcp")) {
    const apps = desktopAppDirs(env, os).filter((d) => existsSync(d))
    return {
      net: [],
      read: [deno, ...apps],
      runs: [deno, os === "windows" ? "tasklist" : "ps", ...(os === "darwin" ? ["screencapture"] : []), ...apps.flatMap((d) => programsIn(d))],
    }
  }
  // naima ui --install-desktop builds the desktop app with Rust's tools and Tauri's, fetched as they need, and installs it
  // in the user's Applications folder: it writes only its build folder and that one, and runs and reaches what a build does.
  if (rest.includes("--install-desktop")) {
    return { net: [], read: [deno, ...installReads(env)], runs: [], writeDirs: [buildDir(env), dirname(installedApp(env))], netAll: true, runAll: true }
  }
  // Plain naima ui opens the desktop app when it is installed, as hello does, and tells it runs by ps; else the browser.
  const apps = desktopAppDirs(env, os).filter((d) => existsSync(d))
  return {
    net: ["127.0.0.1"],
    read: [deno, ...apps],
    // PowerShell on Windows: the Models tab's jobs and every run the UI starts are begun by naima run in process, through WMI.
    runs: [
      deno,
      BROWSER_OPENER[os] ?? "xdg-open",
      ...(os === "windows" ? ["powershell.exe"] : []),
      ...(apps.length ? [os === "windows" ? "tasklist" : "ps"] : []),
      ...apps.flatMap((d) => programsIn(d)),
    ],
  }
}

/**
 * Is `program` there to run: a path that exists, or a name found in a directory of PATH (on Windows, with one of
 * PATHEXT's extensions too). Deno resolves each name of --allow-run when it starts, and says on standard error that
 * it failed for every one it cannot find: only programs found are granted, so a tool that is not installed is not
 * named. Deno looks a program up before it checks the grant, so one that is not installed is still not found, and
 * the plugin that starts it says it is missing.
 */
export function runnable(
  program: string,
  env: Record<string, string | undefined> = process.env,
  os: string = process.platform === "win32" ? "windows" : process.platform,
): boolean {
  const file = (path: string): boolean => {
    try {
      return statSync(path).isFile()
    } catch {
      return false
    }
  }
  const exts = os === "windows" ? ["", ...(env["PATHEXT"] ?? env["Pathext"] ?? ".COM;.EXE;.BAT;.CMD").split(";").filter(Boolean)] : [""]
  if (isAbsolute(program) || /[\\/]/.test(program)) return exts.some((e) => file(program + e))
  const path = env["PATH"] ?? env["Path"] ?? ""
  return path.split(os === "windows" ? ";" : ":").some((dir) => !!dir && exts.some((e) => file(join(dir, program + e))))
}

/** --allow-run: every program when `programs` is null, else those of `programs` that are found; none found, no flag. */
function runFlag(programs: string[] | null, found: (program: string) => boolean): string[] {
  if (!programs) return ["--allow-run"]
  const granted = [...new Set(programs)].filter((program) => found(program))
  return granted.length ? [`--allow-run=${granted.join(",")}`] : []
}

/** The commands that read a file they are given, and so may read it from the system's temporary folder too: never write there. */
export const TEMP_READERS: readonly string[] = ["describe", "note", "attach", "pass"]

/**
 * The system's temporary folders, where an agent's scratch directory is: /tmp and TMPDIR on POSIX, TEMP and TMP on
 * Windows (what the OS's tmpdir gives), those that exist.
 */
export function tempRoots(
  env: Record<string, string | undefined> = Deno.env.toObject(),
  os: string = Deno.build.os,
): string[] {
  const roots = os === "windows" ? [env["TEMP"], env["TMP"]] : ["/tmp", env["TMPDIR"]]
  return [...new Set(roots.filter((r): r is string => !!r && isAbsolute(r) && existsSync(r)))]
}

/**
 * The permissions the program runs with, as Deno flags. Throws when a path cannot be said in one: Deno splits the lists on commas.
 * `worktrees` are the other worktrees' data directories: read-only, and one with a comma is left out — it is read from its branch.
 */
export function permissions(
  p: {
    root: string
    tracker: string
    data: string | null
    program: string
    entry: string
    hostFiles?: string[]
    /** The files `naima ui` may write besides: the one where it names the project to switch to, as given and as resolved. */
    uiFiles?: string[]
    /** The folders outside the project the command may read besides: the agent transcripts naima recover, naima check and naima handover read. */
    hostReads?: string[]
    /** The other checkouts of a checkpoint and its runs' records, which the metrics run in one of them reads, as the results of the runs it waits for are there. */
    siblings?: string[]
    /** The temporary folders the command may read besides, each as given and as resolved: describe's, note's, attach's and pass's input files. */
    tempReads?: string[]
    worktrees?: string[]
    /** The folder the coordination option `worktrees` names, read-only by both its names: as written it may be a Windows 8.3 short name, which Deno does not expand. */
    worktreesFolder?: string | null
    /** The programs the loaded contributions start, besides git: a verifier's `runs`, a metric's program. */
    runs?: string[]
    /** What `naima ui` is granted besides: null for every other command. */
    ui?: UiGrant | null
    /** The tools directory, which every command may read: null when there is none. */
    tools?: string | null
    /** Hosts the command may reach besides: init asks GitHub whether the project is public. */
    net?: string[]
    /** The tick's state folder in the clone's git directory, read and written by every command: null outside git. */
    tick?: string | null
    /** Is a program there to run? `runnable` unless a test says otherwise. */
    found?: (program: string) => boolean
  },
): string[] {
  const list = (paths: (string | null)[]) => {
    const all = [...new Set(paths.filter((x): x is string => x !== null).map(real))]
    const comma = all.find((x) => x.includes(","))
    if (comma) {
      throw new Error(
        `the path ${comma} holds a comma, which Deno's permission flags cannot express (they split on commas) — move the project, or the program, to a path without one`,
      )
    }
    return all.join(",")
  }
  // A tools directory Deno cannot name is left out: no command reads it, and `naima tools` says why.
  const tools = p.tools && !real(p.tools).includes(",") ? [p.tools] : []
  // So is a tick folder: the commands then run without a tick.
  const tick = p.tick && !real(p.tick).includes(",") ? [p.tick] : []
  // And a transcript folder: recover then finds no transcript there.
  const hostReads = (p.hostReads ?? []).filter((x) => !real(x).includes(","))
  // A temporary folder by both names: Deno checks a path as given, and /tmp is a link on macOS. One with a comma is left out.
  const temps = [...new Set((p.tempReads ?? []).flatMap((x) => [resolve(x), real(x)]))].filter((x) => !x.includes(","))
  // The configured worktrees folder by both names too, so naima check can resolve the option as written. One with a comma is left out.
  const folder = p.worktreesFolder
    ? [...new Set([resolve(p.worktreesFolder), real(p.worktreesFolder)])].filter((x) => !x.includes(",") && !temps.includes(x))
    : []
  return [
    `--allow-read=${
      list([
        p.root,
        p.data,
        p.program,
        p.entry,
        ...(p.worktrees ?? []).map(real).filter((x) => !x.includes(",")),
        ...(p.ui?.read ?? []),
        ...tools,
        ...tick,
        ...hostReads,
        ...(p.siblings ?? []).filter((x) => !real(x).includes(",")),
      ])
    }${[...temps, ...folder].map((t) => `,${t}`).join("")}`,
    `--allow-write=${
      list([
        p.tracker,
        p.data,
        p.program,
        ...tick,
        ...(p.hostFiles ?? []),
        ...(p.uiFiles ?? []),
        ...(p.ui?.write ?? []).filter((w) => tools.includes(w)),
        ...(p.ui?.writeDirs ?? []),
      ])
    }`,
    ...runFlag(p.ui?.runAll ? null : ["git", "tar", ...(p.runs ?? []), ...(p.ui?.runs ?? [])], p.found ?? runnable),
    "--allow-env",
    ...(p.ui?.netAll
      ? ["--allow-net"]
      : p.ui?.net.length || p.net?.length
      ? [`--allow-net=${[...new Set([...(p.ui?.net ?? []), ...(p.net ?? [])])].join(",")}`]
      : []),
  ]
}

/** The folder the coordination option `worktrees` names, resolved against the main worktree as the plugin does: null when it is not set. */
function configuredWorktrees(root: string, data: string | null): string | null {
  if (!data) return null
  try {
    const dir: unknown = JSON.parse(readFileSync(join(data, DATA_FILE), "utf8"))?.plugins?.coordination?.options?.worktrees
    return typeof dir === "string" && dir ? resolve(worktrees(root)[0]?.path ?? root, dir) : null
  } catch {
    return null
  }
}

/**
 * The data directory of every other worktree of the project, where each one's uncommitted records are: the
 * cross-branch views read them from disk (docs/agents/worktree-isolation.md). Only when the data is inside the project.
 */
function otherWorktrees(root: string, data: string | null): string[] {
  if (!data) return []
  const inside = relative(real(root), real(data))
  if (!inside || inside.startsWith("..") || isAbsolute(inside)) return []
  return worktrees(root).filter((w) => !w.self).map((w) => join(w.path, inside))
}

/** The first-party plugins loaded only when the project's plugins table names them: each starts a program. Kept equal to builtins.ts's `optIn` by a test. */
export const OPT_IN: readonly string[] = ["verifier-mcrl2", "storm", "runtimes"]

/** An entry of the plugins table that switches its plugin on: present, and not `enabled: false`. */
const isOn = (e: unknown): boolean => !!e && typeof e === "object" && (e as { enabled?: unknown }).enabled !== false

/**
 * May the loaded contributions start a program besides git? Only when the
 * project loads code the program does not ship — a third-party plugin, or a
 * replacement for a first-party one — or declares metrics or test suites, each
 * naming the program that measures it, or switches on a first-party plugin that is off
 * until asked for (`OPT_IN`), each starting a model checker or a runtime it installs: no other
 * first-party contribution starts one.
 * Read in every format: a list of plugins (format 1), or a table whose entries
 * name a source or a replacement, or give the metrics plugin metrics.
 */
export function mayRun(data: string | null): boolean {
  if (!data) return false
  try {
    const plugins = (JSON.parse(readFileSync(join(data, DATA_FILE), "utf8")) as { plugins?: unknown }).plugins
    if (Array.isArray(plugins)) return plugins.length > 0
    if (!plugins || typeof plugins !== "object") return false
    const options = (plugins as { metrics?: { options?: { metrics?: unknown; suites?: unknown } } }).metrics?.options
    for (const declared of [options?.metrics, options?.suites]) if (declared && typeof declared === "object" && Object.keys(declared).length) return true
    const entries = plugins as Record<string, unknown>
    if (OPT_IN.some((name) => isOn(entries[name]))) return true
    return Object.values(plugins).some((e) => !!e && typeof e === "object" && ("source" in e || "replacedBy" in e))
  } catch {
    return false
  }
}

/**
 * The probe's command line: the run's own read and write (the tracker's folders), git alone to run, no network. A plugin
 * pinned to a source of its own is cloned into the tracker the first time it loads, so a fresh clone's probe must be
 * able to write there, or it fails and the run is granted no program (a first `naima verify` then cannot start the
 * model checker: bugs/github-issue-11-naima-verify-fails-first).
 */
export function probeArgs(entry: string, read: string, write: string): string[] {
  return ["run", "--no-prompt", "--no-config", "--no-lock", read, write, "--allow-run=git", "--allow-env", join(entry, "src", "cli.ts"), "runs", "--json"]
}

/**
 * The programs the loaded contributions declare they start, asked of the program
 * that is about to run (`naima runs --json`), under the run's own read and write
 * permission and nothing else: no network, and git alone to run. Asked only
 * when the project loads third-party plugins; an answer that is not a list of
 * names is no programs.
 */
function declaredRuns(entry: string, cwd: string, read: string, write: string, env: Record<string, string>, cache?: string | null): string[] {
  const held = cache ? cachedRuns(cache) : null
  if (held) return held
  const { NAIMA_LAUNCHED: _launched, ...probeEnv } = env
  const r = new Deno.Command(Deno.execPath(), {
    args: probeArgs(entry, read, write),
    cwd,
    clearEnv: true,
    env: probeEnv,
    stdin: "null",
    stdout: "piped",
    stderr: "null",
  }).outputSync()
  if (!r.success) return []
  try {
    const list: unknown = JSON.parse(new TextDecoder().decode(r.stdout))
    const names = Array.isArray(list) ? list.filter((x): x is string => isProgramName(x)) : []
    if (cache && Array.isArray(list)) keepRuns(cache, names)
    return names
  } catch {
    return []
  }
}

/** How long an answer of the probe is kept: what changes it (the program, naima.json, a plugin's files) is in its key, this only bounds a stale one. */
const RUNS_KEPT_MS = 24 * 3600 * 1000

/**
 * The file that keeps the probe's answer for one program, one project's naima.json and one set of plugin files: null
 * when there is nowhere safe to keep it or the program is not at a commit. It sits beside the tools folder, which no
 * command may write, so that a plugin cannot widen what the next run is granted to start. The key is what the
 * answer depends on: the program's commit and folder, naima.json, and the size and date of every file of the tracker's
 * plugins (a third-party plugin's own code).
 */
export function runsCacheFile(tools: string | null, entry: string, commit: string | null, data: string | null, tracker: string): string | null {
  if (!tools || !commit || !data) return null
  try {
    const hash = createHash("sha256").update(`${entry}\n${commit}\n${readFileSync(join(data, DATA_FILE), "utf8")}\n`)
    let seen = 0
    const walk = (dir: string): boolean => {
      for (const name of readdirSync(dir).sort()) {
        if (name === ".git" || name === "node_modules") continue
        const path = join(dir, name)
        const st = statSync(path)
        if (++seen > 5000) return false
        hash.update(`${relative(tracker, path)}:${st.size}:${st.mtimeMs}\n`)
        if (st.isDirectory() && !walk(path)) return false
      }
      return true
    }
    const plugins = join(tracker, "plugins")
    if (existsSync(plugins) && !walk(plugins)) return null
    return join(dirname(tools), "launcher", `runs-${hash.digest("hex").slice(0, 32)}.json`)
  } catch {
    return null
  }
}

/** The programs a probe's answer named, when it was kept in `file` less than a day ago. */
function cachedRuns(file: string): string[] | null {
  try {
    if (Date.now() - statSync(file).mtimeMs > RUNS_KEPT_MS) return null
    const list: unknown = JSON.parse(readFileSync(file, "utf8"))
    return Array.isArray(list) && list.every((x) => isProgramName(x)) ? list as string[] : null
  } catch {
    return null
  }
}

/** Keep a probe's answer in `file`, whole or not at all; a folder that cannot be written is no cache. */
function keepRuns(file: string, names: string[]): void {
  try {
    mkdirSync(dirname(file), { recursive: true })
    const temp = `${file}.${Deno.pid}`
    writeFileSync(temp, JSON.stringify(names))
    renameSync(temp, file)
  } catch { /* the next run asks again */ }
}

/** The project's configured `entryFiles` and `agents`, or the defaults: `data` may hold no naima.json yet, or one this Naima cannot parse. */
function sessionConfigOf(data: string | null): SessionConfig {
  if (!data || !existsSync(join(data, DATA_FILE))) return { entryFiles: DEFAULT_ENTRY_FILES }
  try {
    return readConfig(data)
  } catch {
    return { entryFiles: DEFAULT_ENTRY_FILES }
  }
}

/** The host files the run may write outside the tracker folder: only init's and update's, the pointer line and the session-start hooks, init --write-excludes's, and stance adopt's, the settings its hooks go to. */
export function hostFiles(rest: string[], root: string, data: string | null, env: Record<string, string | undefined> = Deno.env.toObject()): string[] {
  const [command, ...args] = rest
  // naima hello puts the sub-agent hooks in the settings of the workspace folder the session started in, when there is one above the project.
  if (command === "hello") {
    const w = workspaceOf(root, env)
    return w && !w.settings.includes(",") ? [w.settings] : []
  }
  // naima stance adopt installs the hooks the stance contributes, and writes nothing else of the host's.
  if (command === "stance" && args[0] === "adopt") return pluginHookPaths(root, sessionConfigOf(data))
  if (command !== "init" && command !== "update") return []
  const config = sessionConfigOf(data)
  const hooks = !(command === "init" && args.includes("--no-session-hook"))
  return [
    ...(command === "init" && args.includes("--write-excludes") ? EXCLUDE_FILES.map((f) => join(root, f)) : []),
    ...sessionStartPaths(root, config, { hooks }),
  ]
}

/** A fresh file, in the state folder, for the program run `run` of this launcher to record its exit code in; null outside git. */
function exitFileOf(state: string | null, run: number): string | null {
  if (!state) return null
  try {
    const dir = join(state, "exits")
    mkdirSync(dir, { recursive: true })
    const file = join(dir, `${Deno.pid}-${run}`)
    rmSync(file, { force: true })
    return file
  } catch {
    return null
  }
}

/** The tick's state folder, naima/ in the clone's git directory: null outside git. */
function tickFolder(root: string): string | null {
  try {
    const dir = tickDir(root)
    return dir ? dirname(dir) : null
  } catch {
    return null
  }
}

/** The nearest directory of `path`, or above it, that exists: what git can be asked about. */
function existing(path: string): string {
  let dir = resolve(path)
  while (!existsSync(dir) && dirname(dir) !== dir) dir = dirname(dir)
  return dir
}

/**
 * The data beside the launcher as it was started, when that is not the data beside the program it resolves to: a
 * program folder that is a link to another checkout's (a worktree's naima-tracker/naima linking to its own naima/)
 * keeps its data in the tracker folder the launcher sits in, not beside the folder the link leads to. Undefined when
 * both are the same folder, or the launcher's holds no data.
 */
export function dataBesideLauncher(own: string, started = resolve(dirname(dirname(fileURLToPath(import.meta.url))))): string | undefined {
  const data = join(dirname(started), DATA_DIR)
  if (real(data) === real(join(dirname(own), DATA_DIR)) || !existsSync(join(data, DATA_FILE))) return undefined
  return data
}

/**
 * The data of the project `cwd` is in, when it is not the one this launcher's program belongs to and either has no
 * program of its own yet (a fresh clone) or its program is a link to this one; else undefined. A project with a program
 * of its own is served by its own launcher, so another project's launcher run by its path from inside it serves that
 * other project.
 */
export function otherProject(cwd: string, own: string): string | undefined {
  const here = toplevel(cwd)
  if (!here || real(here) === real(toplevel(dirname(own)) ?? dirname(own))) return undefined
  const data = join(here, TRACKER_DIR, DATA_DIR)
  if (!existsSync(join(data, DATA_FILE))) return undefined
  const program = programOf(data)
  return !existsSync(join(program, "naima.ts")) || real(program) === real(own) ? data : undefined
}

/**
 * The data of the worktree `cwd` is in, when it is another worktree of the project this launcher's program belongs to
 * and holds its data where the program's checkout does; else undefined. `naima stance adopt` is served from there:
 * its adoption writes the project's files, which belong in the checkout where the work is, never the trunk's.
 */
export function worktreeData(cwd: string, own: string): string | undefined {
  const here = toplevel(cwd)
  const home = toplevel(dirname(own))
  if (!here || !home || real(here) === real(home)) return undefined
  if (!worktrees(home).some((w) => real(w.path) === real(here))) return undefined
  const data = join(here, relative(real(home), real(join(dirname(own), DATA_DIR))))
  return existsSync(join(data, DATA_FILE)) ? data : undefined
}

/**
 * Run Naima as `args` say, in `cwd`. `resume` is the address a `naima ui` that switched project keeps: the port and the
 * token of the run before, handed to this one alone (core/projects.ts, UI_SWITCH).
 */
export async function launch(args: string[], cwd: string, resume?: Omit<UiSwitch, "root">): Promise<number> {
  // A launcher variable that is blank is unset: a cmd line whose quotes a launcher dropped left NAIMA_DATA as one space.
  for (const k of ["NAIMA_DATA", "NAIMA_LAUNCHED", "NAIMA_LAUNCHER_SET", "NAIMA_TICK_DIR"]) {
    if ((Deno.env.get(k) ?? "x").trim() === "") Deno.env.delete(k)
  }
  let parsed: ReturnType<typeof globalOptions>
  try {
    parsed = globalOptions(args)
  } catch {
    parsed = { rest: args } // the program says what is wrong with the arguments
  }
  // Resolved: Deno grants real paths, and the program reads its own directory, which may not be the project's.
  const own = real(dirname(dirname(fileURLToPath(import.meta.url))))
  // Run from inside another project that uses Naima and has no program yet — a fresh clone — the
  // launcher serves that project, as if named with --data: the data says where its program goes, and it is cloned.
  const given = parsed.data ?? Deno.env.get("NAIMA_DATA") ?? otherProject(cwd, own) ??
    (parsed.rest[0] === "stance" && parsed.rest[1] === "adopt" ? worktreeData(cwd, own) : undefined) ?? dataBesideLauncher(own)
  const data = findData(cwd, own, given)
  // Named, the data says where its program is; beside the program, the data is the program's own and the parent folder bounds the writes.
  const program = given && existsSync(join(data, DATA_FILE)) ? programOf(data) : own
  const tracker = given ? trackerOf(data) : dirname(own)
  const root = toplevel(existing(tracker)) ?? resolve(cwd)
  // The machine's name and the private word list, which the program may not ask for itself: what tracker text is checked against.
  // naima ui: this project joins the projects Naima knows on this machine, which the UI's home across projects reads (core/projects.ts).
  const known = parsed.rest[0] === "ui" ? rememberProject(Deno.env.toObject(), Deno.build.os, { root, data }) : null
  // naima ui in a browser may switch to another project of the list: it writes which in this file, the one file outside
  // the tracker it is granted to write, and exits with UI_SWITCH; the launcher then serves that project on the same address.
  // Resolved, as the permissions name it: Deno checks the path the program writes as given, and /tmp is a link on macOS.
  const switchFile = known && !parsed.rest.includes("--sidecar") ? real(Deno.makeTempFileSync({ prefix: "naima-ui-switch-", suffix: ".json" })) : null
  const marks = {
    ...privateEnv(Deno.env.toObject(), Deno.build.os),
    ...(known ? { [PROJECTS_ENV]: JSON.stringify(known) } : {}),
    NAIMA_LAUNCHED: "1",
    ...(switchFile ? { [UI_SWITCH_ENV.file]: switchFile } : {}),
    ...(resume ? { [UI_SWITCH_ENV.port]: String(resume.port), [UI_SWITCH_ENV.token]: resume.token } : {}),
    ...(given ? { NAIMA_DATA: real(data) } : {}),
  }
  // Which of them are the launcher's alone, so a command the program starts is handed the caller's environment without them.
  const env: Record<string, string> = { ...allowedEnv(Deno.env.toObject()), ...marks, NAIMA_LAUNCHER_SET: launcherSet(marks, Deno.env.toObject()) }
  // The hand-over count is this launcher's alone: a Naima the program starts counts from zero.
  delete env[HANDOVERS]
  // naima ui starts naima-codegen for the Models tab's Generate and Check, and may not read the folders of PATH: the
  // launcher finds it, where Naima looks for it (core/tools.ts), and hands it on.
  if (parsed.rest[0] === "ui") {
    const codegen = findCodegen(root, Deno.env.toObject())
    if (codegen) env["NAIMA_CODEGEN"] = codegen
    // The batch file beside a script, which a study's build.cmd can call: naima ui may not look for it.
    if (codegen && Deno.build.os === "windows" && existsSync(`${codegen}.cmd`)) env["NAIMA_CODEGEN_BATCH"] = `${codegen}.cmd`
  }
  const others = otherWorktrees(root, data)
  const tools = toolsDir(Deno.env.toObject(), Deno.build.os)
  // The tick's state, naima/ in the clone's git directory, shared by its worktrees; the program is told its tick/ folder.
  const tickState = tickFolder(root)
  const granted = uiGrant(
    parsed.rest[0],
    Deno.build.os,
    Deno.execPath(),
    tools,
    parsed.rest.slice(1),
    parsed.rest[0] === "hello" && githubOrigin(root),
    Deno.env.toObject(),
  )
  // naima ui, in a browser or the desktop app's sidecar, writes the files of the project's studies the Models tab edits.
  if (
    granted && parsed.rest[0] === "ui" && !parsed.rest.includes("--mcp") && !parsed.rest.includes("--mcp-tracker") && !parsed.rest.includes("--install-desktop")
  ) {
    granted.writeDirs = [...(granted.writeDirs ?? []), ...studyFolders(root)]
  }
  // naima ui --install-desktop's build folder is made here, whole, so that the program's fence need reach no folder above it (the caches).
  if (granted?.writeDirs?.includes(buildDir(Deno.env.toObject()))) {
    try {
      mkdirSync(buildDir(Deno.env.toObject()), { recursive: true })
    } catch { /* the build says why it cannot write there */ }
  }
  // And reads each of them, read only; a folder that is gone, or one Deno cannot name (a comma), is left out.
  const ui = granted && known
    ? { ...granted, read: [...granted.read, ...known.flatMap((p) => [p.root, p.data]).filter((x) => existsSync(x) && !real(x).includes(","))] }
    : granted
  // A program whose own entry is gone cannot repair itself: when files deleted from its clone are all that differs, git restores them.
  if (!runtimeOf(program)) {
    const restored = restoreDeleted(program)
    if (restored) console.error(`naima: ${restoredFiles(restored, relative(root, program).split("\\").join("/"))}`)
  }
  let entry = real(runtimeOf(program) ?? own)
  // The commit the program is at, to tell when a run moved it; and the hand-overs earlier launchers made, which count.
  const startedAt = headOf(program)
  const handovers = Number(Deno.env.get(HANDOVERS) ?? "0") || 0
  for (let run = handovers; run < MAX_RUNS; run++) {
    let flags: string[]
    try {
      const fence = {
        root,
        tracker,
        data,
        program,
        entry,
        hostFiles: hostFiles(parsed.rest, root, data),
        uiFiles: switchFile && !switchFile.includes(",") ? [switchFile] : [],
        hostReads: ["recover", "check", "handover"].includes(parsed.rest[0] ?? "") ? transcriptRoots(Deno.env.toObject()) : [],
        siblings: parsed.rest[0] === "metrics" ? checkpointReads(root, tracker) : [],
        tempReads: TEMP_READERS.includes(parsed.rest[0] ?? "") ? tempRoots() : [],
        worktrees: others,
        worktreesFolder: configuredWorktrees(root, data),
        tools,
        tick: tickState,
        // Every command: the tracker's privacy is asked of GitHub at most once a day, before the first write (core/exposure.ts).
        // And releases: read from the API, their archives downloaded where it redirects them, when an install or update needs one.
        net: [
          VISIBILITY_HOST,
          ...RELEASE_HOSTS,
          ...[apiHost(releasesApi(Deno.env.toObject())), apiHost(Deno.env.get(RELEASES_ENV) ?? "")].filter((h): h is string => !!h),
        ],
      }
      const [read = "", write = ""] = permissions(fence)
      flags = permissions({
        ...fence,
        runs: mayRun(data)
          ? declaredRuns(entry, cwd, read, write, env, runsCacheFile(tools, entry, run === handovers ? startedAt : headOf(program), data, tracker))
          : [],
        ui,
      })
    } catch (e) {
      console.error(`naima: ${message(e)}`)
      return 2
    }
    // Where the program records its exit code once its work is done, in the state folder it may write: an exit that never
    // ends is ended (core/launched.ts, EXIT_FILE).
    const exitFile = exitFileOf(tickState, run)
    const child = new Deno.Command(Deno.execPath(), {
      args: ["run", "--no-prompt", "--no-config", "--no-lock", ...flags, join(entry, "src", "cli.ts"), ...args],
      cwd,
      clearEnv: true,
      env: {
        ...(ui?.wholeEnv ? { ...Deno.env.toObject(), ...env } : env),
        ...(tickState ? { NAIMA_TICK_DIR: join(tickState, "tick") } : {}),
        ...(exitFile ? { [EXIT_FILE]: exitFile } : {}),
      },
      stdin: "inherit",
      stdout: "inherit",
      stderr: "inherit",
    }).spawn()
    // Ctrl-C reaches the program too, which stops `naima ui`'s server and says how it ended: wait for it. An MCP server's
    // client signals this process alone, not its group: the signal is passed on, and the launcher waits for the end.
    const passed = passedSignals(parsed.rest, Deno.build.os)
    const wait = () => {}
    const pass = (signal: Deno.Signal) => () => {
      try {
        child.kill(signal)
      } catch { /* already ended */ }
    }
    const passers = passed.map((signal) => [signal, pass(signal)] as const)
    const listeners: (readonly [Deno.Signal, () => void])[] = passers.length ? passers : ui ? [["SIGINT", wait]] : []
    const listen = (on: boolean) => {
      for (const [signal, f] of listeners) {
        if (on) Deno.addSignalListener(signal, f)
        else Deno.removeSignalListener(signal, f)
      }
    }
    listen(true)
    const { code, stuck } = await programExit(child, exitFile)
    // A stuck exit that was handled (the work is done, the code is right) is no output of the program: said only when debugging.
    if (stuck && Deno.env.get("NAIMA_DEBUG") === "1") {
      console.error(`naima: the program had finished, exit code ${code}, but its process did not end within ${EXIT_GRACE_MS / 1000} s: ended it`)
    }
    if (switchFile) {
      const next = code === UI_SWITCH ? switchTarget(readSwitch(switchFile), known ?? []) : null
      try {
        Deno.removeSync(switchFile)
      } catch { /* already gone */ }
      if (code === UI_SWITCH) {
        listen(false)
        if (!next) {
          console.error("naima: naima ui asked to switch to a project that is not one of the recent projects")
          return 1
        }
        // The chosen project's own data names its program and its permissions, as if run there with --data.
        return launch(["--data", next.data, ...parsed.rest], next.root, { port: next.port, token: next.token })
      }
    }
    listen(false)
    if (code !== RELAUNCH) return code
    entry = real(runtimeOf(program) ?? program) // resolved, as the permissions name it: the program may have just been made
    // The program moved to another commit: its own launcher, which may grant what this one does not (a release's
    // download hosts), runs it from here on, counting the hand-overs this one made.
    const next = join(entry, "naima.ts")
    if (startedAt !== null && headOf(program) !== startedAt && existsSync(next)) {
      const child = new Deno.Command(Deno.execPath(), {
        args: ["run", "-A", next, ...args],
        cwd,
        env: { [HANDOVERS]: String(run + 1) },
        stdin: "inherit",
        stdout: "inherit",
        stderr: "inherit",
      }).spawn()
      return (await child.status).code
    }
  }
  console.error(`naima: ${program} did not settle after ${MAX_RUNS} runs — its alignment keeps moving`)
  return 2
}

/** A switch file's text, or null when it cannot be read. */
function readSwitch(file: string): string | null {
  try {
    return Deno.readTextFileSync(file)
  } catch {
    return null
  }
}
