// Sending a commit to a host's checkout over ssh, under a ref of Naima's: what a checkpoint does to run a suite there
// and what `naima verify --host` does to verify there. Towards a POSIX host a git push; towards a host whose shell is
// cmd, a bundle copied with scp, since git's own ssh quoting breaks the path.

import { spawnSync } from "node:child_process"
import { mkdirSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, relative } from "node:path"
import { gitOrNull, gitReason, runGit } from "./git.ts"
import { cmdEscape, cmdQuote, type Host, shellQuote } from "./hosts.ts"
import { tickDir } from "./tick.ts"

/** The ref a checkpoint's tip is pushed to on a host, for the time of the run. */
export const checkpointRef = (tip: string): string => `refs/naima/checkpoint/${tip.slice(0, 12)}`

/** The ref the trunk's tip is pushed to on a host beside a checkpoint's tip: the only trunk the checkpoint's check reads there. */
export const checkpointTrunkRef = (tip: string): string => `refs/naima/checkpoint-trunk/${tip.slice(0, 12)}`

/** The ref a commit is pushed to on a host to be verified there, for the time of the run. */
export const verifyRef = (tip: string): string => `refs/naima/verify/${tip.slice(0, 12)}`

/** One command run for the sending of a tip: whether it succeeded, and what it said on failure. */
export type Exec = (cmd: string, args: string[]) => { ok: boolean; err: string }

/** What git and ssh say when the link dropped, as opposed to when the host refused: worth another try. */
const DROPPED =
  /could not read from remote repository|connection (closed|reset|timed out|refused)|broken pipe|kex_exchange|ssh: connect to host|operation timed out|transfer timed out|lost connection|server unexpectedly closed/i

/**
 * The limits of every transfer to a host: ssh gives up on a connection that stopped answering (a keep-alive every 10 s,
 * three missed), and no command runs longer than the hard limit, whatever it is doing. A hung transfer thus ends, as a
 * failed run that says why, instead of holding the run for ever.
 */
export const TRANSFER_LIMIT_MS = 600_000
const SSH_LIMITS = "-o BatchMode=yes -o ConnectTimeout=8 -o ServerAliveInterval=10 -o ServerAliveCountMax=3"

/** The environment a git transfer runs with: ssh with the limits above, unless the user named their own ssh command; never a prompt. */
export const transferEnv = (env: Record<string, string | undefined> = process.env): Record<string, string> => ({
  GIT_TERMINAL_PROMPT: "0",
  ...(env["GIT_SSH_COMMAND"] ? {} : { GIT_SSH_COMMAND: `${env["GIT_SSH"] ?? "ssh"} ${SSH_LIMITS}` }),
})

/** Why a transfer that was ended at its limit failed: in words a person can act on. */
const stalled = (cmd: string, ms: number): string => `${cmd} transfer timed out after ${Math.ceil(ms / 1000)} s without finishing: the connection looks dead`

/**
 * How a command that met a dropped link is run again: the pauses before each new try. A link that is down for some
 * minutes (as hosts' links are now and then) is waited out, about three and a half minutes in all; a transfer that
 * stalled until its time limit is tried again twice only, since each of those tries can take the whole limit.
 */
export const PAUSES_MS = [2000, 4000, 8000, 15_000, 30_000, 30_000, 30_000, 30_000, 30_000, 30_000]
const STALL_TRIES = 3
const STALLED = /transfer timed out after/i

/** Wait `ms`, blocking: the pause between two tries. */
export const sleepSync = (ms: number): void => void Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)

/**
 * Wake a host whose link slept: a TCP half-open on its ssh port (hosts that sleep wake on the first connection attempt, and
 * answer the next ones; ping does not wake them). Done before every transfer and every new try of one. Never fails: what it
 * cannot do, the transfer reports.
 */
export function wakeHost(h: Host): void {
  try {
    const g = spawnSync("ssh", ["-G", h.ssh], { encoding: "utf8", timeout: 10_000, stdio: ["ignore", "pipe", "ignore"] })
    const field = (k: string): string | undefined => String(g.stdout ?? "").match(new RegExp(`^${k} (\\S+)$`, "m"))?.[1]
    const host = field("hostname")
    if (!host) return
    spawnSync("nc", ["-z", process.platform === "darwin" ? "-G" : "-w", "5", host, field("port") ?? "22"], { timeout: 15_000, stdio: "ignore" })
  } catch {
    // nothing to wake with: the transfer's own retries go on
  }
}

/** Run `cmd` until it succeeds, or fails for a reason that is not a dropped link, or the tries are used; its last result. */
function persist(exec: Exec, pause: (ms: number) => void, cmd: string, args: string[], wake: () => void): { ok: boolean; err: string } {
  wake()
  let r = exec(cmd, args)
  let stalls = STALLED.test(r.err) ? 1 : 0
  for (let n = 0; !r.ok && n < PAUSES_MS.length && DROPPED.test(r.err) && stalls < STALL_TRIES; n++) {
    pause(PAUSES_MS[n]!)
    wake()
    r = exec(cmd, args)
    if (STALLED.test(r.err)) stalls++
  }
  return r
}

/**
 * Put the tip in the host's checkout under the checkpoint's ref. Towards a POSIX host, a git push over ssh. Towards a
 * host whose shell is cmd, git's own ssh quoting breaks the path, so the tip travels as a bundle: made here, copied with
 * scp into the host's checkout folder (a submodule's checkout has a .git file, not a git directory), fetched there
 * and removed. A dropped link is tried again, waiting for it up to about three and a half minutes (PAUSES_MS). The reason it
 * could not be sent, or none.
 */
export function sendTipWith(
  root: string,
  h: Host,
  tip: string,
  exec: Exec,
  pause: (ms: number) => void = sleepSync,
  refOf: (tip: string) => string = checkpointRef,
  wake: (h: Host) => void = wakeHost,
): string | undefined {
  const sent = sendCommit(root, h, tip, exec, pause, refOf, [], wake)
  if (sent) return sent
  // The product the tip's submodule pointer names may be on no remote yet (a development line's, before it lands): it goes
  // to the product's own checkout on the host, so that the host's `git submodule update` finds it there.
  const sub = gitOrNull(root, "ls-tree", tip, "naima")?.match(/^160000 commit ([0-9a-f]{40})\tnaima$/m)?.[1]
  if (!sub) return undefined
  const repo = join(root, "naima")
  if (!exec("git", ["-C", repo, "cat-file", "-e", `${sub}^{commit}`]).ok) return undefined
  const there = h.shell === "cmd" ? `${h.dir.replace(/[\\/]+$/, "")}\\naima` : `${h.dir.replace(/\/+$/, "")}/naima`
  const where = { ...h, dir: there }
  // The version tags travel in the same transfer as the commit: one connection, one wake, one run of retries.
  const tags = (gitOrNull(repo, "tag", "-l", "v*") ?? "").split("\n").filter(Boolean)
  return sendCommit(repo, where, sub, exec, pause, refOf, tags, wake)
}

/**
 * Put one commit of the repository at `root` in the checkout at `h.dir` on the host, under the checkpoint's ref, with the repository's
 * version tags (`tags`, the names of its `v*` tags) in the same transfer: the product's checkout on the host serves a checkpoint's
 * checkout, and what reads the newest release tag (the site's version badge) must see the tags the product has. A host that sleeps
 * is woken before the transfer and before each new try.
 */
function sendCommit(
  root: string,
  h: Host,
  tip: string,
  exec: Exec,
  pause: (ms: number) => void,
  refOf: (tip: string) => string,
  tags: string[],
  wake: (h: Host) => void,
): string | undefined {
  const ref = refOf(tip)
  const fail = (err: string): string => `could not send ${tip.slice(0, 12)} to ${h.name}: ${err}`
  const wakeUp = () => wake(h)
  const tagSpec = "+refs/tags/v*:refs/tags/v*"
  if (h.shell !== "cmd") {
    const pushed = persist(
      exec,
      pause,
      "git",
      ["-C", root, "push", "--no-verify", "--quiet", "--force", `${h.ssh}:${h.dir}`, `${tip}:${ref}`, ...(tags.length ? [tagSpec] : [])],
      wakeUp,
    )
    return pushed.ok ? undefined : fail(pushed.err)
  }
  const file = `naima-checkpoint-${tip.slice(0, 12)}.bundle`
  // The bundle is made in Naima's state folder in the clone's git directory, the one place outside the tracker the
  // launcher lets the command read and write (the system's temporary folder it may not), else in the temporary folder.
  const state = tickDir(root)
  const folder = state ? dirname(state) : tmpdir()
  const local = join(folder, file)
  const fwd = h.dir.replace(/\\/g, "/").replace(/\/+$/, "")
  const winDir = h.dir.replace(/\//g, "\\").replace(/\\+$/, "")
  const link = ["-o", "BatchMode=yes", "-o", "ConnectTimeout=8", "-o", "ServerAliveInterval=10", "-o", "ServerAliveCountMax=3"]
  try {
    mkdirSync(folder, { recursive: true })
    const made = exec("git", ["-C", root, "update-ref", ref, tip])
    if (!made.ok) return fail(made.err)
    const bundled = exec("git", ["-C", root, "bundle", "create", "--quiet", local, ref, ...tags.map((n) => `refs/tags/${n}`)])
    if (!bundled.ok) return fail(bundled.err)
    const copied = persist(exec, pause, "scp", ["-q", ...link, local, `${h.ssh}:${fwd}/${file}`], wakeUp)
    if (!copied.ok) return fail(copied.err)
    const there = cmdQuote(`${winDir}\\${file}`)
    const fetched = persist(exec, pause, "ssh", [
      ...link,
      h.ssh,
      `cd /d ${cmdEscape(/[\s%]/.test(winDir) ? `"${winDir}"` : winDir)} && git fetch -q --no-recurse-submodules ${there} +${ref}:${ref}${
        tags.length ? ` ${tagSpec}` : ""
      } && del /q ${there}`,
    ], wakeUp)
    return fetched.ok ? undefined : fail(fetched.err)
  } finally {
    exec("git", ["-C", root, "update-ref", "-d", ref])
    rmSync(local, { force: true })
  }
}

/** Run a command for real: git through Naima's own git runner, the rest as itself. */
export function realExec(root: string, limitMs: number = TRANSFER_LIMIT_MS): Exec {
  return (cmd, args) => {
    if (cmd === "git") {
      // `git -C <folder> …`: in that folder (the product's, for the commit its pointer names), else in the project's.
      const [dash, folder] = args
      const rest = dash === "-C" && folder ? args.slice(2) : args
      const r = runGit(dash === "-C" && folder ? folder : root, rest, { timeoutMs: limitMs, env: transferEnv() })
      // Ended by the time limit: git was killed with nothing to say.
      if (!r.ok && (r.status === null || r.status === undefined) && !r.err && !r.notInstalled) {
        return { ok: false, err: stalled("git", limitMs) }
      }
      return { ok: r.ok, err: r.ok ? "" : gitReason(r) }
    }
    const r = spawnSync(cmd, args, { encoding: "utf8", timeout: limitMs, env: { ...process.env, ...transferEnv() }, stdio: ["ignore", "pipe", "pipe"] })
    if (r.error && (r.error as { code?: string }).code === "ETIMEDOUT") return { ok: false, err: stalled(cmd, limitMs) }
    // No status, no signal and no error: the program was never started, as when the launcher does not let this command run it.
    const never = !r.error && r.status == null && !r.signal
    return {
      ok: r.status === 0,
      err: r.error
        ? `${cmd}: ${r.error.message}`
        : never
        ? `${cmd} could not be started: this command may not run it`
        : String(r.stderr ?? "").trim().split("\n").pop() ?? "",
    }
  }
}

/** The command line, for the host's shell, that removes the ref a commit was sent under in the checkout at `h.dir`. */
export function dropRefCommand(h: Host, ref: string): string {
  if (h.shell !== "cmd") return `git -C ${shellQuote(h.dir.replace(/\/+$/, ""))} update-ref -d ${shellQuote(ref)}`
  const dir = h.dir.replace(/\//g, "\\").replace(/\\+$/, "")
  return `cd /d ${cmdEscape(/[\s%]/.test(dir) ? `"${dir}"` : dir)} && git update-ref -d ${ref}`
}

/** Remove the ref a commit was sent under on the host, once what it was sent for is over: the reason it could not, or none. */
export function dropRef(h: Host, ref: string, exec: Exec): string | undefined {
  const r = exec("ssh", [...SSH_LIMITS.split(" "), h.ssh, dropRefCommand(h, ref)])
  return r.ok ? undefined : `could not remove ${ref} on ${h.name}: ${r.err}`
}

/** The folder name of a path on a host, whichever slashes it is written with. */
const baseName = (dir: string): string => dir.replace(/[\\/]+$/, "").split(/[\\/]/).pop() ?? ""

/**
 * Where a checkpoint's own checkout is on a host: a repository of its own beside the host's, `<name>-checkpoint`. It holds
 * only what the checkpoint sent (the commit under test, as a detached checkout, and the trunk, as its `main`), so edits
 * left in the host's checkout, its stale trunk and its leftover branches never reach a checkpoint.
 */
export const checkpointTreeName = (h: Host, name = ""): string => `${baseName(h.dir)}-checkpoint${name ? `-${name}` : ""}`

/**
 * The tracker's folder in the project, relative to its root: the folder that holds the program clone (`naima`) beside the
 * data (`naima-data`), which is what a checkpoint's checkout on a host copies the program into. The data folder is not it.
 * Empty when the data sits at the root or outside the project, where no program clone is in the project to take.
 */
export function trackerFolder(root: string, trackerRoot: string): string {
  const data = relative(root, trackerRoot).replace(/\\/g, "/")
  if (!data || data.startsWith("..")) return ""
  const cut = data.lastIndexOf("/")
  return cut > 0 && data.slice(cut + 1) === "naima-data" ? data.slice(0, cut) : ""
}

/**
 * The command line, for the host's shell and from the host's checkout, that makes the checkpoint's own checkout at the
 * commit sent under `tip`'s ref (with the trunk sent beside it, and the product's and the tracker's program taken from the
 * host's checkout, which no network is needed for), goes into it and runs `command` (already at the priority it wants) there. Every step is a git command, the
 * same words in a POSIX shell and in cmd; the checkout is kept between checkpoints, so what a suite installs there stays.
 * `trackerDir` is the tracker's folder in the project (its program is a clone in it, gitignored, that a fresh checkout lacks).
 * The program is copied from the host's, as the launcher copies a clone on the same disk: with the remote-tracking refs the host's
 * program knows (what makes its commit the source's, never local work, so the launcher does not refuse it) and its origin
 * set to the lock's `source`, which the launcher requires. A host whose program is a link, or a clone at the lock, is copied alike.
 */
/** The launcher's own variables, which a command run in a checkpoint's checkout on a host must not inherit. */
export const HOST_LAUNCHER_ENV = ["NAIMA_DATA", "NAIMA_LAUNCHED", "NAIMA_LAUNCHER_SET", "NAIMA_TICK_DIR"] as const

/** The step of a host's command line that clears HOST_LAUNCHER_ENV, succeeding whether they were set or not (cmd's `set "X="` fails on an unset X). */
export function clearLauncherEnv(windows: boolean): string {
  // `set X=&` with no quote and no space before the `&`: the form that means the same after a launcher dropped the quotes
  // (a quoted `set "X="` became `set X= &`, which sets X to one space).
  return windows ? `(${HOST_LAUNCHER_ENV.map((k) => `set ${k}=`).join("& ")}& ver >nul)` : `unset ${HOST_LAUNCHER_ENV.join(" ")}`
}

/**
 * The steps that check the program clone out at the lock's commit `lock`, as the source's own (fetched under the ref the launcher reads
 * as the source's) from the product's checkout in the checkpoint's tree, else from the host's program clone; else at the host's program as it is (the ref it was fetched under), saying so. Without a lock to name, the host's program as it is.
 */
function lockedProgram(
  lock: string | undefined,
  program: string,
  where: { product: string; productFrom: string; source: string; sourceFrom: string },
  q: (w: string) => string,
  g = "git",
): string {
  const own = `${g} -C ${q(program)} checkout -q -f --detach refs/naima/host-program`
  if (!lock || !/^[0-9a-f]{40}$/.test(lock)) return `${own} || git version`
  const locked = `+${lock}:refs/remotes/origin/naima-locked`
  const fetch = (from: string) => `${g} -C ${q(program)} fetch -q --force ${q(from)} ${q(locked)}`
  // allowAnySHA1InWant: a commit is asked for by its hash, which a repository answers only when it is set (as for the product's checkout).
  const allow = (repo: string) => `(${g} -C ${q(repo)} config uploadpack.allowAnySHA1InWant true || git version)`
  return `${allow(where.product)} && ${allow(where.source)} && ((${fetch(where.productFrom)} || ${fetch(where.sourceFrom)}) && ${g} -C ${
    q(program)
  } checkout -q -f --detach ${lock} && echo the program is at the commit the lock names, ${
    lock.slice(0, 12)
  } || (${own} && echo the program is the hosts own, which does not hold the commit the lock names, ${lock.slice(0, 12)})) || git version`
}

export function hostTreeLine(
  h: Host,
  tip: string,
  command: string,
  opts: { trackerDir?: string; source?: string; lock?: string; name?: string; ref?: string; trunk?: boolean } = {},
): string {
  const windows = h.shell === "cmd"
  const q = (w: string): string => (windows ? cmdQuote(w) : shellQuote(w))
  const base = baseName(h.dir)
  // `name` gives the run a checkout of its own beside the checkpoint's (two runs of one checkpoint on a host, such as the suite and
  // the metrics, never work in one folder); `ref` is the ref the commit was sent under when it is not the checkpoint's; `trunk: false`
  // is a commit sent without the trunk.
  const tree = `../${checkpointTreeName(h, opts.name)}`
  const withTrunk = opts.trunk !== false
  const there = `../${base}`
  const program = opts.trackerDir ? `${tree}/${opts.trackerDir}/naima` : undefined
  // The host's program clone, as the program's own folder reaches it: out of the program, the tracker folder and the checkout.
  const programSource = opts.trackerDir ? `${"../".repeat(opts.trackerDir.split("/").length + 2)}${base}/${opts.trackerDir}/naima` : ""
  const noHooks = "-c core.hooksPath=naima-no-hooks"
  // On Windows git stops at 260 characters of a path unless core.longpaths is on, and a tracker's attachment folders go deeper: every
  // git step that writes the checkouts says so (a -c reaches the submodule's own git too), and the checkout's config keeps it.
  const g = windows ? "git -c core.longpaths=true" : "git"
  const steps = [
    `${g} init -q ${q(tree)}`,
    ...(windows ? [`git -C ${q(tree)} config core.longpaths true`] : []),
    `${g} -C ${q(tree)} fetch -q --no-tags ${q(there)} +${opts.ref ?? checkpointRef(tip)}:refs/naima/tip${
      withTrunk ? ` +${checkpointTrunkRef(tip)}:refs/naima/trunk` : ""
    }`,
    // The checkpoint's own moves of its checkout's refs: no hook of the project runs for them (a launcher run there sets core.hooksPath,
    // and the trunk guard would read the sent trunk as a trunk moved by hand, or fail to start the host's program), whatever it left.
    `${g} -C ${q(tree)} ${noHooks} checkout -q -f --detach refs/naima/tip`,
    ...(withTrunk ? [`${g} -C ${q(tree)} ${noHooks} branch -q -f main refs/naima/trunk`] : []),
    // The product's checkout on the host serves the commit the tip's pointer names, which only a ref of Naima's holds there.
    `(${g} -C ${q(`${there}/naima`)} config uploadpack.allowAnySHA1InWant true || git version)`,
    `${g} -C ${q(tree)} config submodule.naima.url ${q(`${there}/naima`)}`,
    `${g} -C ${q(tree)} -c protocol.file.allow=always submodule update --init -q`,
    // The product's version tags, which a checkout made before they were sent lacks (the site's badge names the newest one).
    `(${g} -C ${q(`${tree}/naima`)} fetch -q --force ${q(`../../${base}/naima`)} ${q("+refs/tags/*:refs/tags/*")} || git version)`,
    // The program clone is at the commit the lock names, taken from the product's checkout the tip just made (which holds it
    // whenever the tip's pointer descends from it) or else from the host's program clone; the host's own program, at whatever
    // commit it is, only when neither has it, and the run says which it took. A project with no tracker program there has nothing to take.
    ...(program
      ? [
        `(${g} init -q ${q(program)} && ${g} -C ${q(program)} fetch -q --force ${q(programSource)} ${
          q("+refs/remotes/origin/*:refs/remotes/origin/*")
        } && ${g} -C ${q(program)} fetch -q --force ${q(programSource)} +HEAD:refs/naima/host-program && ${
          opts.source ? `${g} -C ${q(program)} config remote.origin.url ${q(opts.source)} && ` : ""
        }${
          lockedProgram(
            opts.lock,
            program,
            {
              product: `${tree}/naima`,
              productFrom: `${"../".repeat((opts.trackerDir ?? "").split("/").length + 1)}naima`,
              source: `${there}/${opts.trackerDir ?? ""}/naima`,
              sourceFrom: programSource,
            },
            q,
            g,
          )
        })`,
      ]
      : []),
    // The command reads the checkpoint's own checkout, never the host's: a host whose own Naima predates the run's clean
    // environment hands it the launcher's variables, NAIMA_DATA among them, and the checks then read the host checkout's data
    // and trunk. They are cleared here, whatever Naima the host runs.
    clearLauncherEnv(windows),
    windows ? `cd /d ${cmdQuote(tree.replace(/\//g, "\\"))}` : `cd ${q(tree)}`,
    command,
  ]
  return steps.join(" && ")
}
