// Answers to the git questions that only read git's own files, given without starting git. A process costs some 25 ms on
// Windows (2 ms on Linux), and the program asks the same few questions of a repository hundreds of times in one landing:
// where the trunk is, which branches there are, what a ref names, which worktrees exist. Each answer here is what git prints,
// to the byte, for the layouts this knows (loose refs and packed-refs in a git directory, a linked worktree's git directory);
// anything else (a reftable, a bare repository, a glob in a pattern, a format this does not know) is asked of git by the caller.
// NAIMA_GIT_SPAWN=1 turns all of it off, so that the two can be compared (test/core/git-fast.test.ts does).
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from "node:fs"
import { spawnSync } from "node:child_process"
import { basename, dirname, join, resolve, sep } from "node:path"

/** What `git` answered, as the program's runGit reports it. */
export interface Answer {
  ok: boolean
  out: string
  err: string
  notInstalled: boolean
  status?: number | null
}

/** A repository's git directories: the working tree's own (a linked worktree's has HEAD) and the clone's common one. */
export interface Dirs {
  own: string
  common: string
}

const SHA = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/
const answer = (out: string): Answer => ({ ok: true, out, err: "", notInstalled: false, status: 0 })
const none: Answer = { ok: false, out: "", err: "", notInstalled: false, status: 1 }
const isFile = (p: string): boolean => {
  try {
    return statSync(p).isFile()
  } catch {
    return false
  }
}

/** Whether this reads the repository the way git does: files only, no reftable. */
const files = (d: Dirs): boolean => !existsSync(join(d.common, "reftable"))

interface Ref {
  name: string
  sha: string
  /** The ref a symbolic ref names, else "". */
  symref: string
}

/** The packed-refs of `common`: name → sha. */
function packed(common: string): Map<string, string> {
  const out = new Map<string, string>()
  let text: string
  try {
    text = readFileSync(join(common, "packed-refs"), "utf8")
  } catch {
    return out
  }
  for (const line of text.split("\n")) {
    if (!line || line[0] === "#" || line[0] === "^") continue
    const cut = line.indexOf(" ")
    if (cut > 0) out.set(line.slice(cut + 1).trim(), line.slice(0, cut))
  }
  return out
}

/** What a loose ref file holds: a sha, a symbolic ref's target, or nothing readable. */
function loose(common: string, name: string): { sha?: string; target?: string } | null {
  let text: string
  try {
    text = readFileSync(join(common, ...name.split("/")), "utf8").trim()
  } catch {
    return null
  }
  if (SHA.test(text)) return { sha: text }
  const m = /^ref:\s*(\S+)$/.exec(text)
  return m ? { target: m[1]! } : null
}

/** The commit a full ref name names (following symbolic refs), or null when there is no such ref. */
function resolveRef(d: Dirs, name: string, packedRefs: Map<string, string> = packed(d.common), depth = 0): string | null {
  if (depth > 5) return null
  const l = loose(name.startsWith("refs/") ? d.common : d.own, name)
  if (l?.sha) return l.sha
  if (l?.target) return resolveRef(d, l.target, packedRefs, depth + 1)
  return packedRefs.get(name) ?? null
}

/** The commit HEAD names in the worktree whose git directory is `d`; null when HEAD is unborn, or when this cannot tell. */
function headSha(d: Dirs): string | null {
  const l = loose(d.own, "HEAD")
  if (!l) return null
  return l.sha ?? resolveRef(d, l.target!)
}

/**
 * The commit or object `name` names, looked for where git looks and in its order, when only one place has it: a whole
 * hash, HEAD, a full ref name, a local branch, a remote-tracking one. Null when there is none, or when git would have to
 * choose (a branch and a tag of one name, a file of the git directory).
 */
export function nameSha(d: Dirs, name: string): string | null {
  if (SHA.test(name)) return name
  if (!files(d)) return null
  if (name === "HEAD") return headSha(d)
  const packedRefs = packed(d.common)
  if (name.startsWith("refs/")) return resolveRef(d, name, packedRefs)
  if ([d.own, d.common].some((dir) => isFile(join(dir, ...name.split("/"))))) return null
  const places = [`refs/${name}`, `refs/tags/${name}`, `refs/heads/${name}`, `refs/remotes/${name}`, `refs/remotes/${name}/HEAD`]
  const found = places.map((p) => resolveRef(d, p, packedRefs)).filter((sha) => sha !== null)
  return found.length === 1 ? found[0]! : null
}

const globby = (p: string): boolean => /[*?[\\]/.test(p)

/** Whether the ref `name` is one of `pattern`, as for-each-ref matches: the pattern's own, or below it. */
const under = (name: string, pattern: string): boolean =>
  name === pattern.replace(/\/$/, "") || name.startsWith(pattern.endsWith("/") ? pattern : `${pattern}/`)

/** Every loose ref file below `rel` (a folder) in `common`, as full ref names. */
function looseNames(common: string, rel: string, out: string[]): void {
  let entries
  try {
    entries = readdirSync(join(common, ...rel.split("/")), { withFileTypes: true })
  } catch {
    return
  }
  for (const e of entries) {
    const name = `${rel}/${e.name}`
    if (e.isDirectory()) looseNames(common, name, out)
    else if (!e.name.endsWith(".lock")) out.push(name)
  }
}

/** The refs of `common` under any of `patterns`, sorted by name as git sorts them; null for a pattern this does not read. */
function refsUnder(d: Dirs, patterns: string[]): Ref[] | null {
  const names = new Set<string>()
  const packedRefs = packed(d.common)
  for (const p of patterns) {
    if (!p.startsWith("refs/") || globby(p) || /^refs\/(worktree|bisect|rewritten)(\/|$)/.test(p) || p.includes("//")) return null
    const dir = p.replace(/\/$/, "")
    const found: string[] = []
    if (isFile(join(d.common, ...dir.split("/")))) found.push(dir)
    else looseNames(d.common, dir, found)
    for (const n of found) names.add(n)
    for (const n of packedRefs.keys()) if (under(n, p)) names.add(n)
  }
  const out: Ref[] = []
  for (const name of names) {
    const l = loose(d.common, name)
    const sha = resolveRef(d, name, packedRefs)
    if (sha === null) continue // a ref git skips (a broken one, a symbolic ref to nothing)
    out.push({ name, sha, symref: l?.target ?? "" })
  }
  return out.sort((a, b) => Buffer.compare(Buffer.from(a.name), Buffer.from(b.name)))
}

/** The shortest name for `ref` as `%(refname:short)` prints it, for the three kinds the program lists. */
function short(name: string): string {
  // refs/remotes/<remote>/HEAD is shortened to the remote's name.
  const head = /^refs\/remotes\/([^/]+)\/HEAD$/.exec(name)
  if (head) return head[1]!
  for (const p of ["refs/heads/", "refs/tags/", "refs/remotes/"]) if (name.startsWith(p)) return name.slice(p.length)
  return name.replace(/^refs\//, "")
}

/** One for-each-ref format applied to a ref; null when it asks for something this does not know. */
function formatted(format: string, r: Ref): string | null {
  let bad = false
  const text = format.replace(/%\(([^)]*)\)|%09|%0a|%%/g, (m, field?: string) => {
    if (m === "%09") return "\t"
    if (m === "%0a") return "\n"
    if (m === "%%") return "%"
    if (field === "refname") return r.name
    if (field === "refname:short") return short(r.name)
    if (field === "objectname") return r.sha
    if (field === "symref") return r.symref
    const strip = /^refname:strip=(\d+)$/.exec(field ?? "")
    if (strip) return r.name.split("/").slice(Number(strip[1])).join("/")
    bad = true
    return ""
  })
  return bad || /%\(|%[0-9a-f]{2}/i.test(text.replace(/%%/g, "")) ? null : text
}

/** Answers for `--merged`/`--no-merged` queries: whether a commit is an ancestor of another never changes, so a question asked of the same tips is the same answer. */
const mergedAnswers = new Map<string, Answer>()

/** `git for-each-ref` with `--format` and ref patterns, `--merged`/`--no-merged` answered from a memo keyed by the tips; null when git must be asked. */
function forEachRef(d: Dirs, args: string[], ask: () => Answer): Answer | null {
  let format = "%(objectname) %(objecttype)	%(refname)"
  let merged: { flag: "--merged" | "--no-merged"; tip: string } | null = null
  const patterns: string[] = []
  for (let i = 1; i < args.length; i++) {
    const a = args[i]!
    if (a.startsWith("--format=")) format = a.slice("--format=".length)
    else if (a === "--merged" || a === "--no-merged") {
      const tip = args[++i]
      if (!tip) return null
      merged = { flag: a, tip }
    } else if (a.startsWith("-")) return null
    else patterns.push(a)
  }
  if (!patterns.length) return null
  const refs = refsUnder(d, patterns)
  if (!refs) return null
  if (merged) {
    const tip = /^refs\//.test(merged.tip)
      ? resolveRef(d, merged.tip)
      : resolveRef(d, `refs/heads/${merged.tip}`) ?? resolveRef(d, `refs/tags/${merged.tip}`) ?? (SHA.test(merged.tip) ? merged.tip : null)
    if (!tip) return null
    const key = `${d.common}\0${args.join("\0")}\0${tip}\0${refs.map((r) => `${r.name} ${r.sha}`).join("\0")}`
    const kept = mergedAnswers.get(key)
    if (kept) return kept
    const real = ask()
    if (real.ok && mergedAnswers.size < 5000) mergedAnswers.set(key, real)
    return real
  }
  const lines: string[] = []
  for (const r of refs) {
    const line = formatted(format, r)
    if (line === null) return null
    lines.push(line)
  }
  const out = lines.join("\n")
  // Two refs with one short name are told apart by git with a longer one (a branch and a tag both called v1): that is asked of git.
  if (format.includes("%(refname:short)") && new Set(refs.map((r) => short(r.name))).size !== refs.length) return null
  return answer(out)
}

/** The worktrees of a repository whose main working tree has its own `.git` folder, as `git worktree list --porcelain` prints them. */
function worktreeList(d: Dirs): Answer | null {
  if (basename(d.common) !== ".git") return null
  const real = (p: string): string => {
    try {
      return realpathSync(p)
    } catch {
      return p
    }
  }
  const slash = (p: string): string => p.split(sep).join("/")
  const blocks: string[] = []
  const block = (path: string, own: Dirs): string | null => {
    const l = loose(own.own, "HEAD")
    if (!l) return null
    const lines = [`worktree ${slash(path)}`]
    const sha = l.sha ?? resolveRef(own, l.target!)
    lines.push(`HEAD ${sha ?? "0".repeat(40)}`)
    lines.push(l.target ? `branch ${l.target}` : "detached")
    return lines.join("\n") + "\n"
  }
  const main = block(real(dirname(d.common)), { own: d.common, common: d.common })
  if (!main) return null
  blocks.push(main)
  let ids: string[] = []
  try {
    ids = readdirSync(join(d.common, "worktrees")).sort()
  } catch {
    // none
  }
  for (const id of ids) {
    const dir = join(d.common, "worktrees", id)
    let gitdir: string
    try {
      gitdir = readFileSync(join(dir, "gitdir"), "utf8").trim()
    } catch {
      return null
    }
    if (!gitdir) return null
    const path = dirname(gitdir)
    const b = block(path, { own: dir, common: d.common })
    if (!b) return null
    // git marks a worktree whose directory is gone prunable; the program drops those, and so is told the same.
    blocks.push(existsSync(gitdir) ? b : `${b}prunable gitdir file points to non-existent location\n`)
  }
  return answer(blocks.join("\n"))
}

/** Whether `cwd` is inside the git directory itself (where rev-parse --is-inside-work-tree says false). */
const insideGitDir = (cwd: string, d: Dirs): boolean => [d.own, d.common].some((g) => resolve(cwd) === g || resolve(cwd).startsWith(g + sep))

/** What git lists as the configuration seen from a repository: each value under its key, and the files it came from as they were. */
interface ConfigList {
  values: Map<string, string[]>
  files: { path: string; stamp: string }[]
}
const configs = new Map<string, ConfigList | null>()

const stampOf = (path: string): string => {
  try {
    const st = statSync(path)
    return `${st.mtimeMs}:${st.size}`
  } catch {
    return "absent"
  }
}

/**
 * The configuration of the repository, asked of git once and kept while the files it came from are as they were (git
 * knows where its system and global files are, and what they include); null when it came from anywhere but files.
 */
function configList(cwd: string, d: Dirs): ConfigList | null {
  const env = process.env
  if (env["GIT_CONFIG_PARAMETERS"] || env["GIT_CONFIG_COUNT"] || env["GIT_CONFIG"]) return null
  const key = [
    d.common,
    env["HOME"],
    env["USERPROFILE"],
    env["XDG_CONFIG_HOME"],
    env["GIT_CONFIG_GLOBAL"],
    env["GIT_CONFIG_SYSTEM"],
    env["GIT_CONFIG_NOSYSTEM"],
  ].join("\0")
  const kept = configs.get(key)
  if (kept && kept.files.every((f) => stampOf(f.path) === f.stamp)) return kept
  if (kept === null) return null
  const r = spawnSync("git", ["config", "--list", "--show-origin", "-z"], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })
  if (r.error || r.status !== 0) return null
  const values = new Map<string, string[]>()
  const files = new Map<string, string>([[join(d.common, "config"), ""]])
  // Each entry: "file:<path>" NUL "key" NL "value" NUL.
  const parts = String(r.stdout).split("\0")
  for (let i = 0; i + 1 < parts.length; i += 2) {
    const origin = parts[i]!
    const entry = parts[i + 1]!
    if (!origin.startsWith("file:")) {
      configs.set(key, null)
      return null
    }
    files.set(origin.slice(5), "")
    const nl = entry.indexOf("\n")
    const k = nl < 0 ? entry : entry.slice(0, nl)
    // A key without a value is git's "true": its text is the key alone, so it is kept apart.
    values.set(k, [...(values.get(k) ?? []), nl < 0 ? "\0true" : entry.slice(nl + 1)])
  }
  const list = { values, files: [...files.keys()].map((path) => ({ path, stamp: stampOf(path) })) }
  configs.set(key, list)
  return list
}

/** `git config [--get] <key>`: the last value, or git's exit 1 for none; null when git must be asked. */
function configGet(cwd: string, d: Dirs, key: string): Answer | null {
  const parts = key.split(".")
  if (parts.length < 2 || parts.some((x) => !x) || !/^[A-Za-z][A-Za-z0-9-]*$/.test(parts[0]!) || !/^[A-Za-z][A-Za-z0-9-]*$/.test(parts.at(-1)!)) return null
  const list = configList(cwd, d)
  if (!list) return null
  const norm = [parts[0]!.toLowerCase(), ...parts.slice(1, -1), parts.at(-1)!.toLowerCase()].join(".")
  const values = list.values.get(norm)
  if (!values?.length) return none
  const last = values.at(-1)!
  return last === "\0true" ? null : answer(last)
}

/** The root of the working tree holding `cwd`, as `git rev-parse --show-toplevel` prints it; null when this cannot tell. */
function toplevel(cwd: string, d: Dirs): string | null {
  if (insideGitDir(cwd, d)) return null
  let dir = resolve(cwd)
  for (;;) {
    if (existsSync(join(dir, ".git"))) {
      try {
        return realpathSync(dir).split(sep).join("/")
      } catch {
        return null
      }
    }
    const up = dirname(dir)
    if (up === dir) return null
    dir = up
  }
}

/**
 * What `git <args>` would print in `cwd`, when it is a question this answers from git's files; null when git must be asked.
 * `ask` runs the real git, for the answers kept by what they were asked of.
 */
export function fastGit(cwd: string, args: string[], d: Dirs | null, ask: () => Answer): Answer | null {
  if (!d || process.env["NAIMA_GIT_SPAWN"] || !files(d)) return null
  if (args[0] === "for-each-ref") return forEachRef(d, args, ask)
  if (args[0] === "worktree" && args.length === 3 && args[1] === "list" && args[2] === "--porcelain") return worktreeList(d)
  if (args[0] === "config" && (args.length === 2 || (args.length === 3 && args[1] === "--get"))) return configGet(cwd, d, args.at(-1)!)
  if (args[0] === "remote" && args.length === 3 && args[1] === "get-url" && /^[A-Za-z0-9_.-]+$/.test(args[2]!)) {
    // A url.<base>.insteadOf rule rewrites what get-url prints: that is git's to apply.
    if ([...(configList(cwd, d)?.values.keys() ?? ["url.x.insteadof"])].some((k) => /^url\..*\.(push)?insteadof$/.test(k))) return null
    const url = configGet(cwd, d, `remote.${args[2]}.url`)
    return url?.ok ? url : null
  }
  if (args[0] === "rev-parse") {
    const rest = args.slice(1)
    if (rest.length === 2 && rest[0] === "--symbolic-full-name" && rest[1] === "HEAD") {
      const l = loose(d.own, "HEAD")
      return l ? answer(l.target ?? "HEAD") : null
    }
    if (rest.length === 3 && rest[0] === "--symbolic-full-name" && rest[1] === "HEAD" && rest[2] === "HEAD") {
      const l = loose(d.own, "HEAD")
      return l ? answer(`${l.target ?? "HEAD"}\n${l.target ?? "HEAD"}`) : null
    }
    if (rest.length === 2 && rest[0] === "--abbrev-ref" && rest[1] === "HEAD") {
      const l = loose(d.own, "HEAD")
      if (!l || (l.target && resolveRef(d, l.target) === null)) return null
      return answer(l.target ? short(l.target) : "HEAD")
    }
    if (rest.length === 2 && rest[0] === "--is-inside-work-tree" && rest[1] === "--is-shallow-repository") {
      return insideGitDir(cwd, d) ? null : answer(`true\n${existsSync(join(d.common, "shallow")) ? "true" : "false"}`)
    }
    if (rest.length === 1 && rest[0] === "--show-toplevel") {
      const top = toplevel(cwd, d)
      return top === null ? null : answer(top)
    }
    if (rest.length === 2 && rest[0] === "--show-toplevel" && rest[1] === "HEAD") {
      const top = toplevel(cwd, d)
      const sha = headSha(d)
      return top === null || !sha ? null : answer(`${top}\n${sha}`)
    }
    if (rest.length === 1 && rest[0] === "--is-inside-work-tree") return insideGitDir(cwd, d) ? null : answer("true")
    const verify = rest[0] === "--verify" && rest[1] === "--quiet" && rest.length === 3
    const name = verify ? rest[2]! : rest.length === 1 ? rest[0]! : ""
    if (name === "HEAD") {
      const sha = headSha(d)
      return sha ? answer(sha) : verify ? none : null
    }
    if (verify && /^refs\/[^\s^~:@{}\\*?[]+$/.test(name) && !name.includes("..")) {
      const sha = resolveRef(d, name)
      return sha ? answer(sha) : none
    }
  }
  return null
}
