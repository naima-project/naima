// Stances: plugins of the kind "stance", each a set of authored choices and
// rules a project adopts as a whole (docs/guide/stances.md). Where they are
// found is one small registry: for now the Naima project's GitHub organisation,
// where a stance named <name> is the repository naima-stance-<name>. A real
// registry replaces `stanceRegistry` alone.

import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { dirname, join, posix } from "node:path"
import { parseDescriptor, PLUGIN_DESCRIPTOR } from "./descriptor.ts"
import { NaimaError } from "./errors.ts"
import { writeFileAtomic } from "./files.ts"
import { projectFiles, runGit } from "./git.ts"
import { CHECKSUM_MISMATCH, clearDownloads, fetchReleaseOf, releaseRepo } from "./releases.ts"
import { describeError } from "./net.ts"
import { githubRepo, VISIBILITY_HOST } from "./visibility.ts"

/** The word of a stance's own adoption: its command named like its plugin entry, given `adopt`. Not the adopt plugin's name. */
export const STANCE_ADOPT = "adopt"

/** The kind a plugin's descriptor declares. */
export const STANCE_KIND = "stance"

/** The organisation stances are published in, for now. */
export const STANCE_ORG = "naima-project"

/** The prefix of a stance's repository name: naima-stance-<name>. */
export const STANCE_REPO_PREFIX = "naima-stance-"

/** The plugin entry a stance is adopted under in naima.json: stance-<name>. */
export const stancePlugin = (name: string): string => `stance-${name}`

/** The module a stance's repository holds its plugin in. */
export const STANCE_MODULE = "plugin/index.mjs"

/** A stance's name: lowercase letters, digits and dashes, starting with a letter or a digit. */
export const STANCE_NAME = /^[a-z0-9][a-z0-9-]*$/

/** One stance a registry offers: its name and what it says of itself. */
export interface StanceListing {
  name: string
  says: string
}

/** Where stances are found: every one available, and the git repository of each by its name. */
export interface StanceRegistry {
  /** Every stance available; throws, saying why, when the registry cannot be reached. */
  list(): Promise<StanceListing[]>
  /** The git URL of the stance `name`. */
  url(name: string): string
}

/** The stances of the organisation, from GitHub's public API without credentials: one request, ten seconds at most. */
async function listOrganisation(): Promise<StanceListing[]> {
  let r: Response
  try {
    r = await fetch(`https://${VISIBILITY_HOST}/orgs/${STANCE_ORG}/repos?per_page=100&type=public`, {
      headers: { "user-agent": "naima-stances", accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(10_000),
    })
  } catch (e) {
    throw new Error(`cannot reach GitHub to list the stances of ${STANCE_ORG}: ${describeError(e)}`)
  }
  if (r.status !== 200) {
    await r.body?.cancel()
    throw new Error(`cannot list the stances of ${STANCE_ORG}: GitHub answered ${r.status}`)
  }
  const repos = (await r.json()) as { name?: unknown; description?: unknown }[]
  return repos
    .filter((x): x is { name: string; description?: unknown } => typeof x.name === "string" && x.name.startsWith(STANCE_REPO_PREFIX))
    .map((x) => ({ name: x.name.slice(STANCE_REPO_PREFIX.length), says: typeof x.description === "string" ? x.description : "" }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

/** The registry stances are found in: the organisation on GitHub, for now. */
export function stanceRegistry(): StanceRegistry {
  return {
    list: listOrganisation,
    url: (name) => `https://github.com/${STANCE_ORG}/${STANCE_REPO_PREFIX}${name}.git`,
  }
}

/** The commit at the head of `git`'s default branch, or the reason it cannot be had. */
export function stanceHead(cwd: string, git: string): { commit: string } | { reason: string } {
  const r = runGit(cwd, ["ls-remote", "--", git, "HEAD"])
  const commit = r.ok ? r.out.split(/\s/)[0] ?? "" : ""
  if (/^[0-9a-f]{40}$/.test(commit)) return { commit }
  return { reason: r.ok ? `${git} has no HEAD` : `cannot reach ${git}: ${r.err.split("\n")[0] || "git ls-remote failed"}` }
}

/**
 * What a stance's repository says of a pin along the line the pin follows: the branch recorded with it, else the default
 * branch when that holds the pin, else the branch that does. A commit older than the pin, such as the default branch's
 * when the pin follows a development line the default has not merged, is never a newer version.
 */
export type StanceLine =
  | { kind: "same"; branch: string; viaDefault: boolean }
  | { kind: "newer"; commit: string; branch: string; viaDefault: boolean }
  | { kind: "unknown"; why: string }
  | { kind: "unreached"; reason: string }

const FULL_HASH = /^[0-9a-f]{40}$/

/** A bare clone of `git` with every branch and no file contents, in a folder of its own under `work`, removed after `use` returns. */
export function withClone<T>(work: string, git: string, use: (dir: string) => T): T | null {
  mkdirSync(work, { recursive: true })
  const dir = mkdtempSync(join(work, "stance-line-"))
  try {
    if (!runGit(work, ["clone", "--quiet", "--bare", "--filter=blob:none", "--", git, dir]).ok) return null
    return use(dir)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

/** Whether the clone holds the commit, fetching it by its hash when it does not (a commit of a branch since deleted). */
export function hasCommit(dir: string, commit: string): boolean {
  if (runGit(dir, ["cat-file", "-e", `${commit}^{commit}`]).ok) return true
  runGit(dir, ["fetch", "--quiet", "--filter=blob:none", "origin", commit])
  return runGit(dir, ["cat-file", "-e", `${commit}^{commit}`]).ok
}

/** What a stance's repository is asked for its heads: asked of several at once by who reads more than one (readGitAhead). */
export const headsAsked = (git: string): string[] => ["ls-remote", "--", git, "HEAD", "refs/heads/*"]

/** The heads of `git`, by branch name, and the commit its HEAD names; the reason it cannot be read otherwise. */
function remoteHeads(cwd: string, git: string): { heads: Map<string, string>; head: string; defaultBranch: string | undefined } | { reason: string } {
  const r = runGit(cwd, headsAsked(git))
  if (!r.ok) return { reason: `cannot reach ${git}: ${r.err.split("\n")[0] || "git ls-remote failed"}` }
  const heads = new Map<string, string>()
  let head = ""
  for (const line of r.out.split("\n")) {
    const [sha, ref] = line.split(/\s+/)
    if (!sha || !FULL_HASH.test(sha)) continue
    if (ref === "HEAD") head = sha
    else if (ref?.startsWith("refs/heads/")) heads.set(ref.slice("refs/heads/".length), sha)
  }
  if (!head) return { reason: `${git} has no HEAD` }
  const same = [...heads].filter(([, sha]) => sha === head).map(([name]) => name)
  return { heads, head, defaultBranch: same.find((n) => n === "main" || n === "master") ?? same[0] }
}

/**
 * The stance's commit `pin` against its repository along the line it follows (`followed` when recorded). `work` is a
 * folder Naima may write. With `kept`, a file, an answer its history had to be cloned for is kept there with the heads
 * it was given for: the same heads have the same history, so the next question clones nothing.
 */
export function stanceLine(cwd: string, git: string, pin: string, followed: string | undefined, work: string, kept?: string): StanceLine {
  const r = remoteHeads(cwd, git)
  if ("reason" in r) return { kind: "unreached", reason: r.reason }
  const { heads, head, defaultBranch } = r
  if (!followed && head === pin) return { kind: "same", branch: defaultBranch ?? "HEAD", viaDefault: true }
  if (followed && !heads.has(followed)) return { kind: "unknown", why: `the branch ${followed}, which the pin follows, is not in ${git}` }
  if (followed && heads.get(followed) === pin) return { kind: "same", branch: followed, viaDefault: followed === defaultBranch }
  const asked = JSON.stringify([git, pin, followed ?? "", head, [...heads].sort()])
  const key = `${git} ${pin}`
  const remembered = kept ? answersIn(kept)[key] : undefined
  if (remembered?.asked === asked) return remembered.line
  const found = withClone(work, git, (dir): StanceLine => {
    if (!hasCommit(dir, pin)) return { kind: "unknown", why: `the pin ${pin.slice(0, 12)} is on no branch of ${git}: no newer version can be told` }
    const on = runGit(dir, ["for-each-ref", "--contains", pin, "--format=%(refname:short)", "refs/heads"]).out.split("\n").filter(Boolean)
    const branch = followed ?? (defaultBranch && on.includes(defaultBranch) ? defaultBranch : on[0])
    if (!branch || !on.includes(branch)) {
      return {
        kind: "unknown",
        why: `the pin ${pin.slice(0, 12)} is on ${followed ? `no part of ${followed}` : "no branch of " + git}: no newer version can be told`,
      }
    }
    const tip = heads.get(branch)!
    const viaDefault = branch === defaultBranch
    return tip === pin ? { kind: "same", branch, viaDefault } : { kind: "newer", commit: tip, branch, viaDefault }
  })
  if (found && kept) {
    try {
      mkdirSync(dirname(kept), { recursive: true })
      writeFileAtomic(kept, JSON.stringify({ ...answersIn(kept), [key]: { asked, line: found } }))
    } catch {
      // not kept: the next question clones again
    }
  }
  return found ?? { kind: "unreached", reason: `cannot reach ${git}: its history could not be cloned` }
}

/** The answers kept in `file`, by the stance's repository and pin; none when it is not there or cannot be read. */
function answersIn(file: string): Record<string, { asked: string; line: StanceLine }> {
  try {
    const v: unknown = JSON.parse(readFileSync(file, "utf8"))
    return v && typeof v === "object" ? v as Record<string, { asked: string; line: StanceLine }> : {}
  } catch {
    return {}
  }
}

/** How a commit stands to the pin: the same, a descendant, an ancestor (older), or neither. */
export type Standing = "same" | "newer" | "older" | "diverged" | "unknown"

/**
 * Where `target` is, in the history of `git`, against `pin`; and the full hash `target` names (a hash, an abbreviated
 * one, a branch or a tag) when it exists there, the reason it cannot be had otherwise.
 */
export function stanceStanding(
  cwd: string,
  git: string,
  pin: string | undefined,
  target: string,
  work: string,
): { commit: string; standing: Standing } | { reason: string } {
  const heads = remoteHeads(cwd, git)
  if ("reason" in heads) return { reason: heads.reason }
  const named = heads.heads.get(target) ?? (FULL_HASH.test(target) ? target : undefined)
  const found = withClone(work, git, (dir): { commit: string; standing: Standing } | { reason: string } => {
    let commit = named ?? ""
    if (!commit) {
      const tag = runGit(dir, ["rev-parse", "--verify", "--quiet", `refs/tags/${target}^{commit}`])
      const short = /^[0-9a-f]{7,39}$/.test(target) ? runGit(dir, ["rev-parse", "--verify", "--quiet", `${target}^{commit}`]) : null
      commit = tag.ok ? tag.out.trim() : short?.ok ? short.out.trim() : ""
    }
    if (!FULL_HASH.test(commit) || !hasCommit(dir, commit)) {
      return { reason: `${target} is no commit, branch or tag of ${git}: give a full commit hash, or a branch or tag name` }
    }
    if (!pin) return { commit, standing: "unknown" }
    if (commit === pin) return { commit, standing: "same" }
    if (!hasCommit(dir, pin)) return { commit, standing: "unknown" }
    if (runGit(dir, ["merge-base", "--is-ancestor", pin, commit]).ok) return { commit, standing: "newer" }
    if (runGit(dir, ["merge-base", "--is-ancestor", commit, pin]).ok) return { commit, standing: "older" }
    return { commit, standing: "diverged" }
  })
  return found ?? { reason: `cannot reach ${git}: its history could not be cloned` }
}

/** A stance's release, as adopt pins it: the commit its verified archive was made from, its version and checksum. */
export interface StanceRelease {
  commit: string
  version: string
  sha256: string
}

/**
 * The newest release of the stance at `git`, its archive downloaded into `dir` and verified — its checksum, and the
 * commit it was made from being the one its tag names — then removed: the download is what counts the adoption.
 * Null when the stance publishes no releases, and adopt pins its head commit instead. Throws when the releases
 * cannot be read, or the archive does not match.
 */
export async function stanceRelease(cwd: string, git: string, dir: string): Promise<StanceRelease | null> {
  const repo = releaseRepo(git)
  if (!repo) return null
  try {
    const got = await fetchReleaseOf(git, repo.repo, dir)
    if (!got) return null
    const tag = runGit(cwd, ["ls-remote", "--tags", "--", git, got.release.tag, `${got.release.tag}^{}`])
    const lines = tag.ok ? tag.out.split("\n").map((l) => l.split(/\s+/)) : []
    const tagged = (lines.find((l) => l[1]?.endsWith("^{}")) ?? lines[0])?.[0]
    if (!got.commit || (tagged && tagged !== got.commit)) {
      throw new NaimaError(
        `the archive of ${got.release.tag} of ${git} was made from ${got.commit ?? "no recorded commit"}, and the tag names ${tagged} — refused`,
        CHECKSUM_MISMATCH,
      )
    }
    return { commit: got.commit, version: got.version, sha256: got.sha256 }
  } finally {
    clearDownloads(dir)
  }
}

/** The option a stance declares for the folder of the app its adoption writes into, from the project's root. */
export const STANCE_APP_OPTION = "app"

/**
 * The arguments of `naima stance adopt <name>` after the name, split: the stance's own options (those its manifest
 * declares, given as `--<name> <value>` or `--<name>=<value>`), which go into its plugin entry's options, and the rest,
 * which its adoption is given.
 */
export function stanceOptions(args: readonly string[], declared: ReadonlySet<string>): { options: Record<string, string>; rest: string[] } {
  const options: Record<string, string> = {}
  const rest: string[] = []
  for (let i = 0; i < args.length; i++) {
    const a = args[i]!
    const m = /^--([^=]+)(?:=(.*))?$/.exec(a)
    if (!m || !declared.has(m[1]!)) {
      rest.push(a)
      continue
    }
    const value = m[2] ?? args[++i]
    if (value === undefined || (m[2] === undefined && value.startsWith("--"))) throw new Error(`--${m[1]} needs a value`)
    options[m[1]!] = value
  }
  return { options, rest }
}

/** The files that make a folder an app: its package.json, or a Svelte configuration. */
const APP_FILES: readonly string[] = ["package.json", "svelte.config.js", "svelte.config.mjs", "svelte.config.cjs", "svelte.config.ts"]

/** Is the folder `dir` an app: does it hold a package.json or a Svelte configuration? */
export const isApp = (dir: string): boolean => APP_FILES.some((f) => existsSync(join(dir, f)))

/**
 * The project's apps below its root: each folder, from the root with forward slashes, that holds a package.json or a
 * Svelte configuration, among the files git tracks or would track. Never under node_modules, nor under `skip`, the
 * tracker folder from the root.
 */
export function appsBelow(root: string, skip: string): string[] {
  const apps = new Set<string>()
  for (const f of projectFiles(root)) {
    if (f.startsWith(`${skip}/`) || f.split("/").includes("node_modules")) continue
    const dir = posix.dirname(f)
    if (dir !== "." && APP_FILES.includes(posix.basename(f))) apps.add(dir)
  }
  return [...apps].sort()
}

/** The answer of reading a plugin's descriptor: its text, absent, or not reached. */
type DescriptorText = { text: string } | { absent: true } | null

/**
 * naima-plugin.json at the head of the default branch of `git`, by git: a shallow clone with no file contents, in a
 * folder of its own under `work`, removed after, from which git fetches that one file alone. Null when the
 * repository cannot be reached.
 */
function descriptorByGit(git: string, work: string): DescriptorText {
  mkdirSync(work, { recursive: true })
  const dir = mkdtempSync(join(work, "stance-"))
  try {
    const clone = runGit(work, ["clone", "--quiet", "--depth", "1", "--filter=blob:none", "--no-checkout", "--", git, dir])
    if (!clone.ok) return null
    if (!runGit(dir, ["cat-file", "-e", `HEAD:${PLUGIN_DESCRIPTOR}`]).ok) return { absent: true }
    const show = runGit(dir, ["show", `HEAD:${PLUGIN_DESCRIPTOR}`])
    return show.ok ? { text: show.out } : null
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

/** naima-plugin.json of the GitHub repository `git` names, from GitHub's public API: the last resort, when git cannot reach it. */
async function descriptorByApi(git: string): Promise<DescriptorText> {
  const repo = githubRepo(git)
  if (!repo) return null
  try {
    const r = await fetch(`https://${VISIBILITY_HOST}/repos/${repo}/contents/${PLUGIN_DESCRIPTOR}`, {
      headers: { "user-agent": "naima-stances", accept: "application/vnd.github.raw" },
      signal: AbortSignal.timeout(10_000),
    })
    if (r.status === 404) {
      await r.body?.cancel()
      return { absent: true }
    }
    if (r.status !== 200) {
      await r.body?.cancel()
      return null
    }
    return { text: await r.text() }
  } catch {
    return null
  }
}

/**
 * Why the repository at `git` is not a stance, read from its naima-plugin.json at the head of its default branch — by
 * git first, GitHub's API only when git cannot reach it — or undefined when it is one, or cannot be read: adopting it
 * then says. `work` is a folder Naima may write, where the shallow clone is made and removed.
 */
export async function notAStance(git: string, work: string): Promise<string | undefined> {
  const read = descriptorByGit(git, work) ?? (await descriptorByApi(git))
  if (!read) return undefined
  if ("absent" in read) return `it has no ${PLUGIN_DESCRIPTOR} at the head of its default branch`
  const d = parseDescriptor(read.text)
  if ("refusal" in d) return d.refusal
  return d.kind === STANCE_KIND ? undefined : `its ${PLUGIN_DESCRIPTOR} does not declare kind "${STANCE_KIND}"`
}
