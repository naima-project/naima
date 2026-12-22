// The workers' console's reads, as views of `naima ui`: the ready queue with the worker places free, and a worker
// branch's work against the branch it lands on. Both only read: the queue is `naima queue --ready`'s list as data,
// the work is git's diff of the branch since it left its base.

import { type Context, fieldValue, fieldValues, gitOrNull, isOpen, type Item, label, readyRecord, runGit } from "../../core/api.ts"
import { baseOf } from "./lines.ts"
import { claimsData } from "./index.ts"
import { readyNow } from "./ready.ts"
import type { Policy } from "./worktrees.ts"

const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** One item of the ready queue, in the order work starts. */
export interface ReadyRow {
  id: string
  ref: string
  title: string
  /** The owner said to start it now. */
  start: boolean
  priority?: string
  /** The day the owner approved it. */
  on: string
  meeting?: string
}

/** What the view `ready` gives: the approved items no live claim holds, in order, and the worker places. */
export interface ReadyData {
  maxWorkers: number
  free: number
  waiting: ReadyRow[]
}

export function readyData(ctx: Context, policy: Policy): ReadyData {
  const r = readyNow(ctx, policy)
  return {
    maxWorkers: r.maxWorkers,
    free: r.free,
    waiting: r.waiting.map((i) => {
      const rec = readyRecord(i)
      const priority = fieldValue(i, { name: "priority", kind: "enum" })
      return {
        id: i.meta.id,
        ref: label(i),
        title: String(i.meta.title ?? ""),
        start: !!rec?.start,
        ...(priority ? { priority: String(priority) } : {}),
        on: rec?.on ?? "",
        ...(rec?.meeting ? { meeting: rec.meeting } : {}),
      }
    }),
  }
}

/** The ready queue as a view of naima ui. */
export function readyUiView(policy: Policy) {
  return {
    name: "ready",
    title: "Ready queue",
    says: "the approved work no branch holds yet, in the order it starts, and the worker places free; the list naima queue --ready prints",
    order: 21,
    screen: true,
    render(_params: Record<string, string[]>, ctx: Context) {
      const d = readyData(ctx, policy)
      const rows = d.waiting.map((w) => `<li><code>${esc(w.ref)}</code> ${esc(w.title)}${w.start ? " <strong>(start now)</strong>" : ""}</li>`)
      return {
        data: d,
        html: `<p>${d.free} of ${d.maxWorkers} worker places free.</p>${rows.length ? `<ol>${rows.join("")}</ol>` : "<p>Nothing approved waits.</p>"}`,
      }
    },
  }
}

/** A file a branch changed since it left its base: lines added and removed, null for a binary file. */
export interface DiffFile {
  path: string
  added: number | null
  removed: number | null
}

/** What the view `worker-diff` gives for a branch. */
export interface WorkerDiff {
  branch: string
  /** Where it lands: its line's branch, else the trunk. */
  base: string | null
  /** Its newest commit. */
  last: { hash: string; subject: string; at: string } | null
  files: DiffFile[]
  /** The patch, asked with patch=1: of one file with file=<path>, else of all; cut at PATCH_MAX characters. */
  patch?: string
  cut?: true
}

export const PATCH_MAX = 200_000

/** `git diff --numstat` lines, as files. */
export function numstat(out: string): DiffFile[] {
  return out.split("\n").filter(Boolean).map((l) => {
    const [a, r, ...p] = l.split("\t")
    return { path: p.join("\t"), added: a === "-" ? null : Number(a), removed: r === "-" ? null : Number(r) }
  })
}

const BRANCH = /^[A-Za-z0-9._\/-]+$/

export function workerDiff(root: string, branch: string, patch: boolean, file?: string): WorkerDiff {
  if (!BRANCH.test(branch) || branch.startsWith("-") || branch.includes("..")) throw new Error(`not a branch name: ${branch}`)
  const tip = gitOrNull(root, "rev-parse", "--verify", "--quiet", `refs/heads/${branch}^{commit}`)
  if (!tip) throw new Error(`no branch ${branch}`)
  const base = baseOf(root, branch)
  const fork = base ? gitOrNull(root, "merge-base", base, tip) : null
  const lastOut = gitOrNull(root, "log", "-1", "--format=%H%x00%s%x00%cI", tip)
  const [hash, subject, at] = (lastOut ?? "").split("\0")
  const last = hash ? { hash, subject: subject ?? "", at: at ?? "" } : null
  const range = fork ? [fork, tip] : [tip]
  const files = fork ? numstat(runGit(root, ["diff", "--numstat", "--no-renames", ...range]).out) : []
  const out: WorkerDiff = { branch, base, last, files }
  if (patch && fork) {
    if (file !== undefined && !files.some((f) => f.path === file)) throw new Error(`${branch} did not change ${file}`)
    const text = runGit(root, ["diff", "--no-color", "--no-renames", ...range, ...(file !== undefined ? ["--", file] : [])]).out
    out.patch = text.length > PATCH_MAX ? text.slice(0, PATCH_MAX) : text
    if (text.length > PATCH_MAX) out.cut = true
  }
  return out
}

/** A worker branch's work against its base, as a view of naima ui: `branch=<b>`, and `patch=1` (`file=<path>`) for the patch. */
export const workerDiffUiView = {
  name: "worker-diff",
  title: "Worker's diff",
  says:
    "a branch's files changed since it left the branch it lands on, with lines added and removed, and its last commit; with patch=1 the patch, of one file with file=<path>",
  order: 22,
  screen: true,
  render(params: Record<string, string[]>, ctx: Context) {
    const branch = params["branch"]?.[0]
    if (!branch) return { data: null, html: "<p>Name a branch: ?branch=&lt;branch&gt;</p>" }
    const d = workerDiff(ctx.root, branch, params["patch"]?.[0] === "1", params["file"]?.[0])
    const rows = d.files.map((f) => `<tr><td><code>${esc(f.path)}</code></td><td>+${f.added ?? "bin"}</td><td>-${f.removed ?? "bin"}</td></tr>`)
    return { data: d, html: `<p>${esc(branch)} against ${esc(d.base ?? "nothing")}</p><table>${rows.join("")}</table>` }
  },
}

/** What an item's effort estimate (the triage field effort) says in minutes of work: "under an hour", "half a day", "a day or two"; XL and unsized say nothing. */
export const EFFORT_MINUTES: Readonly<Record<string, number>> = { S: 60, M: 240, L: 720 }

/** One worker's cost so far: the time it has held its claim against the effort estimated for the items it holds. */
export interface WorkerCost {
  branch: string
  /** Minutes since the claim was made; null when the claim does not say when. */
  workedMinutes: number | null
  /** The sum of the estimates of the items it holds, in minutes, over the items that are sized. */
  plannedMinutes: number
  /** How many of its items have an estimate, and how many it holds. */
  sized: number
  items: number
}

/** One goal's cost so far: the time its workers spent on its items against the estimates of its open items. */
export interface GoalCost {
  goal: string
  /** Minutes of claim time of the workers holding items of the goal, each claim's time shared equally between the items it holds. */
  workedMinutes: number
  plannedMinutes: number
  sized: number
  /** Open items of the goal. */
  open: number
}

/** What the view `worker-cost` gives. */
export interface CostData {
  workers: WorkerCost[]
  goals: GoalCost[]
  /** What Naima does not record: tokens spent by a worker or a goal (it measures only a session's context size at the bound), and any share planned apart from the effort estimates. */
  missing: string[]
}

const EFFORT = { name: "effort", kind: "enum" } as const
const GATE = { name: "gate", kind: "enum" } as const

export function costData(ctx: Context, now: number = ctx.now().getTime()): CostData {
  const claims = claimsData(ctx).claims.filter((c) => !c.stale && c.items.length)
  const minutes = (item: Item): number | undefined => {
    const e = fieldValue(item, EFFORT)
    return e ? EFFORT_MINUTES[String(e)] : undefined
  }
  const workers: WorkerCost[] = []
  const worked = new Map<string, number>()
  for (const c of claims) {
    const began = Date.parse(c.claimedAt)
    const w = Number.isFinite(began) ? Math.max(0, Math.round((now - began) / 60_000)) : null
    const held = c.items.map((e) => ctx.repo.byId.get(e.id)).filter((i): i is NonNullable<typeof i> => !!i)
    const est = held.map(minutes).filter((m): m is number => m !== undefined)
    workers.push({ branch: c.branch, workedMinutes: w, plannedMinutes: est.reduce((a, b) => a + b, 0), sized: est.length, items: c.items.length })
    if (w !== null) { for (const i of held) for (const g of fieldValues(i, GATE)) worked.set(g, (worked.get(g) ?? 0) + w / held.length) }
  }
  const open = ctx.repo.items.filter((i) => isOpen(ctx, i) && fieldValues(i, GATE).length)
  const goals = new Map<string, GoalCost>()
  const goal = (g: string): GoalCost =>
    goals.get(g) ?? (goals.set(g, { goal: g, workedMinutes: Math.round(worked.get(g) ?? 0), plannedMinutes: 0, sized: 0, open: 0 }), goals.get(g)!)
  for (const i of open) {
    for (const g of fieldValues(i, GATE)) {
      const row = goal(g)
      row.open++
      const m = minutes(i)
      if (m !== undefined) {
        row.plannedMinutes += m
        row.sized++
      }
    }
  }
  for (const g of worked.keys()) goal(g)
  return {
    workers,
    goals: [...goals.values()].filter((g) => g.workedMinutes > 0 || g.open).sort((a, b) => b.workedMinutes - a.workedMinutes || a.goal.localeCompare(b.goal)),
    missing: [
      "tokens spent by a worker or a goal: Naima reads a session's context size only at its bound, and keeps no running total",
      "a share planned for a worker or a goal: only the effort estimate of each item (S, M, L) stands for it, and XL or unsized items have none",
      "time before the claim was posted, and time on work without a claim",
    ],
  }
}

/** Each worker's and each goal's cost so far, as a view of naima ui. */
export const workerCostUiView = {
  name: "worker-cost",
  title: "Worker cost",
  says:
    "per worker and per goal, the time spent since the claim against the effort estimated for its items, and what Naima does not record (tokens spent, a planned share)",
  order: 23,
  screen: true,
  render(_params: Record<string, string[]>, ctx: Context) {
    const d = costData(ctx)
    const rows = d.workers.map((w) =>
      `<li><code>${esc(w.branch)}</code>: ${w.workedMinutes ?? "?"} min worked, ${w.plannedMinutes} min estimated (${w.sized} of ${w.items} sized)</li>`
    )
    return { data: d, html: `<ul>${rows.join("")}</ul>` }
  },
}
