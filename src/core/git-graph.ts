// The commits of a repository, read from git once and asked in memory. Where branches stand to each other (is this one
// merged, how many commits has it that the trunk lacks, where did they part, when was its last commit) is a question for
// each branch, and a git process for each question: a repository with 32 branches cost naima hello some 400 processes,
// and seconds, at every session start (bugs/naima-hello-starts-hundreds-git-commands-repository). Within a read scope
// (gitReadScope in core/git.ts) one `git log --all` answers them all. Each answer is what git prints, to the byte; a
// question this does not know, or about a commit no ref reaches, is asked of git by the caller. NAIMA_GIT_SPAWN=1 turns
// it off, as it does core/git-fast.ts, so that the two can be compared (test/core/git-graph.test.ts does).
import { type Answer, type Dirs, nameSha } from "./git-fast.ts"

/** The most commits read: a larger repository is asked one question at a time, since reading them all would cost more. */
export const GRAPH_COMMITS = 60_000

/** What git is asked for the graph: every commit a ref or a worktree's HEAD reaches, its parents and its committer date. */
export const GRAPH_ARGS: readonly string[] = [
  "-c",
  "log.showSignature=false",
  "log",
  "--all",
  "--no-color",
  "--no-decorate",
  `--max-count=${GRAPH_COMMITS + 1}`,
  "--format=%H%x09%P%x09%cI",
]

/** The tips whose ancestors are kept at a time: each is a byte for every commit. */
const KEPT_TIPS = 256

const answer = (out: string): Answer => ({ ok: true, out, err: "", notInstalled: false, status: 0 })
const no: Answer = { ok: false, out: "", err: "", notInstalled: false, status: 1 }

export class CommitGraph {
  private readonly at = new Map<string, number>()
  private readonly shas: string[] = []
  private readonly parents: number[][] = []
  private readonly dates: string[] = []
  private readonly reach = new Map<number, Uint8Array>()
  private sorted: string[] | null = null
  /** What each name asked about names, as the graph's reader found it the first time: a scope sees one moment. */
  private readonly names = new Map<string, number | null>()

  /** The graph of what GRAPH_ARGS printed; null when it is not whole: more commits than are read, or a parent git did not list. */
  static read(text: string): CommitGraph | null {
    const g = new CommitGraph()
    const named: string[][] = []
    for (const line of text.split("\n")) {
      if (!line) continue
      const [sha = "", parents = "", date = ""] = line.split("\t")
      if (g.at.has(sha)) continue
      g.at.set(sha, g.shas.length)
      g.shas.push(sha)
      g.dates.push(date)
      named.push(parents ? parents.split(" ") : [])
    }
    if (g.shas.length > GRAPH_COMMITS) return null
    for (const names of named) {
      const own: number[] = []
      for (const p of names) {
        const i = g.at.get(p)
        if (i === undefined) return null
        own.push(i)
      }
      g.parents.push(own)
    }
    return g
  }

  /** Which commits `tip` reaches, itself included: 1 at each one's place. */
  private ancestors(tip: number): Uint8Array {
    const known = this.reach.get(tip)
    if (known) return known
    const seen = new Uint8Array(this.shas.length)
    const stack = [tip]
    seen[tip] = 1
    while (stack.length) {
      for (const p of this.parents[stack.pop()!]!) {
        if (seen[p]) continue
        seen[p] = 1
        stack.push(p)
      }
    }
    if (this.reach.size >= KEPT_TIPS) this.reach.delete(this.reach.keys().next().value!)
    this.reach.set(tip, seen)
    return seen
  }

  /** The place of the commit `name` names in the repository whose git directories are `d`; null when git must say. */
  private find(d: Dirs, name: string): number | null {
    const key = `${d.own}\0${name}`
    const known = this.names.get(key)
    if (known !== undefined) return known
    const place = this.look(d, name)
    this.names.set(key, place)
    return place
  }

  private look(d: Dirs, name: string): number | null {
    const bare = name.endsWith("^{commit}") ? name.slice(0, -"^{commit}".length) : name
    const sha = nameSha(d, bare)
    if (sha) return this.at.get(sha) ?? null
    // An abbreviated hash: the one commit it begins. Git's own shortest is seven digits.
    if (!/^[0-9a-f]{7,39}$/.test(bare)) return null
    const all = (this.sorted ??= [...this.shas].sort())
    let lo = 0
    let hi = all.length
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (all[mid]! < bare) lo = mid + 1
      else hi = mid
    }
    return all[lo]?.startsWith(bare) && !all[lo + 1]?.startsWith(bare) ? this.at.get(all[lo]!)! : null
  }

  /** How many commits `a` reaches that `b` does not. */
  private only(a: number, b: number): number {
    const inA = this.ancestors(a)
    const inB = this.ancestors(b)
    let n = 0
    for (let i = 0; i < inA.length; i++) if (inA[i] && !inB[i]) n++
    return n
  }

  /** What `git <args>` prints, when it is a question about these commits; null when git must be asked. */
  ask(d: Dirs, args: readonly string[]): Answer | null {
    // A branch that is gone, which many a claim names: git says so, and no process is needed to hear it.
    const verify = args[0] === "rev-parse"
    if (verify || (args[0] === "merge-base" && args[1] === "--is-ancestor")) {
      const missing = args.slice(verify ? 3 : 2).find((a) => a.startsWith("refs/heads/") && nameSha(d, a.replace(/\^\{commit\}$/, "")) === null)
      if (missing) return verify ? no : { ...no, err: `fatal: Not a valid object name ${missing}`, status: 128 }
    }
    const pair = (a: string, b: string): [number, number] | null => {
      const x = this.find(d, a)
      const y = x === null ? null : this.find(d, b)
      return x === null || y === null ? null : [x, y]
    }
    if (args[0] === "merge-base" && args.length === 4) {
      const p = pair(args[2]!, args[3]!)
      return p && (this.ancestors(p[1])[p[0]] ? answer("") : no)
    }
    if (args[0] === "merge-base") {
      const p = pair(args[1]!, args[2]!)
      if (!p) return null
      const x = this.ancestors(p[0])
      const y = this.ancestors(p[1])
      // The common commits no other common commit descends from: with more than one, which git prints first is git's to say.
      const best = new Set<number>()
      const under = new Uint8Array(x.length)
      for (let i = 0; i < x.length; i++) if (x[i] && y[i]) { for (const q of this.parents[i]!) under[q] = 1 }
      for (let i = 0; i < x.length; i++) if (x[i] && y[i] && !under[i]) best.add(i)
      if (best.size > 1) return null
      const [one] = best
      return one === undefined ? no : answer(this.shas[one]!)
    }
    if (args[0] === "rev-list") {
      const sides = args.length === 4
      const [a = "", b = ""] = args.at(-1)!.split(sides ? "..." : "..")
      const p = pair(a, b)
      if (!p) return null
      return answer(sides ? `${this.only(p[0], p[1])}\t${this.only(p[1], p[0])}` : String(this.only(p[1], p[0])))
    }
    const i = this.find(d, args.at(-1)!)
    if (i === null) return null
    if (args[0] === "log") return answer(this.dates[i]!)
    return args[0] === "cat-file" ? answer("") : answer(this.shas[i]!)
  }
}

const NAME = "[^\\s^~:@{}\\\\*?[.-][^\\s^~:@{}\\\\*?[]*"
const ONE = new RegExp(`^${NAME}$`)
const COMMIT = new RegExp(`^${NAME}\\^\\{commit\\}$`)
const single = (s: string | undefined): boolean => s !== undefined && ONE.test(s) && !s.includes("..")

/** Whether `git <args>` is a question the graph can answer: how the commits it names stand to each other, or when one was made. */
export function graphQuestion(args: readonly string[]): boolean {
  switch (args[0]) {
    case "merge-base":
      return args[1] === "--is-ancestor" ? args.length === 4 && single(args[2]) && single(args[3]) : args.length === 3 && single(args[1]) && single(args[2])
    case "rev-list": {
      const range = (sep: string, s = ""): boolean => {
        const ends = s.split(sep)
        return ends.length === 2 && ends.every(single)
      }
      return args.length === 3
        ? args[1] === "--count" && range("..", args[2])
        : args.length === 4 && args[1] === "--left-right" && args[2] === "--count" && range("...", args[3])
    }
    case "log":
      return args.length === 4 && args[1] === "-1" && args[2] === "--format=%cI" && /^refs\//.test(args[3]!) && single(args[3])
    case "cat-file":
      return args.length === 3 && args[1] === "-e" && COMMIT.test(args[2]!)
    case "rev-parse":
      return args.length === 4 && args[1] === "--verify" && args[2] === "--quiet" && COMMIT.test(args[3]!)
    default:
      return false
  }
}
