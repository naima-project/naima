// The checkouts of one checkpoint on a host, and what its runs there have done. Each run of a checkpoint works in a folder of its own,
// `<project>-checkpoint` for the first and `<project>-checkpoint-<run>` for each later one, and the runs themselves are recorded by the
// project's own checkout on that host, which started them. A run that reads what another wrote (the metrics run reads the test results)
// needs both: the other folders to read, and the other runs' states to stop waiting when none can write what it waits for.

import { existsSync, readdirSync, readFileSync } from "node:fs"
import { basename, dirname, join, relative } from "node:path"
import { headCommit } from "./git.ts"

/** The folder holding the records of every run, beside the data directory (long-work's `RUNS_DIR`). */
const RUNS = ".runs"

/** Where a checkpoint's checkout is: its folder name's base (`<project>-checkpoint`), the folder beside them all, and the project's own checkout, or none when `root` is not one. */
export function checkpointPlace(root: string): { base: string; parent: string; project: string } | null {
  const m = /^(.+)-checkpoint(?:-[^\\/]+)?$/.exec(basename(root))
  if (!m) return null
  const parent = dirname(root)
  return { base: `${m[1]}-checkpoint`, parent, project: join(parent, m[1]!) }
}

/** The folders of the other checkouts of the checkpoint at `root`, as found beside it: not `root` itself. */
export function siblingTrees(root: string): string[] {
  const at = checkpointPlace(root)
  if (!at) return []
  try {
    return readdirSync(at.parent)
      .filter((n) => n === at.base || n.startsWith(`${at.base}-`))
      .map((n) => join(at.parent, n))
      .filter((p) => p !== root)
  } catch {
    return []
  }
}

/** The records of the runs of this checkpoint, as the project's own checkout on this host keeps them: `<project>/<tracker folder>/.runs/checkpoint-<tip>-*`. */
export function checkpointRunsDir(root: string, trackerFolder: string): string | null {
  const at = checkpointPlace(root)
  if (!at) return null
  const rel = relative(root, trackerFolder)
  if (!rel || rel.startsWith("..")) return null
  const dir = join(at.project, rel, RUNS)
  return existsSync(dir) ? dir : null
}

export interface SiblingRun {
  /** The run's name, `checkpoint-<tip>-<name>`. */
  run: string
  state: "running" | "passed" | "failed"
  /** Why a failed one failed, as its record says. */
  why?: string
  /** The checkout folders its command names, which are where it works. */
  trees: string[]
}

const readJson = (file: string): Record<string, unknown> | null => {
  try {
    const v: unknown = JSON.parse(readFileSync(file, "utf8"))
    return v && typeof v === "object" ? v as Record<string, unknown> : null
  } catch {
    return null
  }
}

/**
 * The other runs of the checkpoint at `root`, read from the records in `runs`: every `checkpoint-<tip>-<name>` but the metrics run
 * itself (the one whose command measures). A run is running until its record says it ended; passed when it ended with exit 0.
 */
export function siblingRuns(root: string, runs: string): SiblingRun[] {
  const tip = headCommit(root)?.slice(0, 12)
  if (!tip) return []
  const out: SiblingRun[] = []
  let names: string[] = []
  try {
    names = readdirSync(runs).filter((n) => n.startsWith(`checkpoint-${tip}-`))
  } catch {
    return []
  }
  for (const run of names) {
    const spec = readJson(join(runs, run, "run.json"))
    const command = Array.isArray(spec?.["command"]) ? (spec["command"] as unknown[]).join(" ") : ""
    if (/\bmetrics run\b/.test(command)) continue
    const status = readJson(join(runs, run, "status.json"))
    const ended = status?.["state"] === "ended"
    const passed = ended && status["exitCode"] === 0
    const trees = [...command.matchAll(/\.\.[\\/]([^\s\\/"'&|]+-checkpoint[^\s\\/"'&|]*)/g)].map((m) => join(dirname(root), m[1]!))
    out.push({
      run,
      state: !ended ? "running" : passed ? "passed" : "failed",
      ...(ended && !passed ? { why: String(status["reason"] ?? "failed") } : {}),
      trees: [...new Set(trees)],
    })
  }
  return out
}

/** Every folder the metrics run at `root` may read besides its own: the checkpoint's other checkouts, those its runs' commands name too, and the records of the runs. */
export function checkpointReads(root: string, trackerFolder: string): string[] {
  const runs = checkpointRunsDir(root, trackerFolder)
  const named = runs ? siblingRuns(root, runs).flatMap((r) => r.trees) : []
  return [...new Set([...siblingTrees(root), ...named.filter((p) => p !== root), ...(runs ? [runs] : [])])]
}
