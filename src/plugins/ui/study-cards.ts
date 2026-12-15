// What the Models tab's cards show of each study (develop/models-tab.md §18), read from what Naima already keeps: the
// study's picture file (`% preview <file>`), the space explored from its start at the tab's bound, the verdict of its
// main property as mCRL2 decided it from the start, and a sketch of its first states for a study with no picture of its
// own. Nothing here explores or checks: a card shows only what an earlier exploration or check left in the cache.

import { existsSync, readFileSync } from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { gitPath } from "../../core/api.ts"
import type { Study } from "./studies.ts"
import { checkFile, spaceFile, spaceSystem } from "./study-space.ts"

/** The tab's default bound (ui/src/logic/study/spaces.ts' BOUND). */
export const CARD_BOUND = 20_000
/** The bounds the tab explores a model to from its start (its first look, the default, and Explore more's doublings): the
 *  card reads the largest exploration kept. */
export const CARD_BOUNDS = [8 * CARD_BOUND, 4 * CARD_BOUND, 2 * CARD_BOUND, CARD_BOUND, 400]
/** How many states, breadth first from the start, the sketch draws. */
export const SKETCH_STATES = 12
const SOLVERS = ["on-the-fly", "full", "symbolic"] as const

/** The first states of a space, laid out in layers by their distance from the start, in the units of the sketch's viewBox. */
export interface Sketch {
  w: number
  h: number
  nodes: { x: number; y: number; initial: boolean }[]
  edges: { x1: number; y1: number; x2: number; y2: number }[]
  /** How many states it draws, of how many explored. */
  shown: number
}

export interface StudyCard {
  id: string
  /** The address of the study's picture file (`% preview <file>`), or null. */
  picture: string | null
  /** The main property, its first: relative to the declaring file's folder, or null when it has none. */
  property: string | null
  /** The main property's verdict from the start as mCRL2 left it in the cache, or null when it was never checked. */
  verdict: "holds" | "violated" | null
  /** The space explored from the start, by the key `study-space` reads, with its size; null when never explored. */
  space: { key: string; states: number; truncated: boolean } | null
  sketch: Sketch | null
}

interface KeptSpace {
  states: unknown[]
  initial: number
  edges: { from: number; to: number }[]
  truncated?: boolean
}

const STEP_X = 40
const STEP_Y = 28
const PAD = 14

/** The first `n` states of a space, breadth first from its start, laid out in layers. */
export function sketchOf(space: KeptSpace, n = SKETCH_STATES): Sketch {
  const out = new Map<number, number[]>()
  for (const e of space.edges) out.set(e.from, [...(out.get(e.from) ?? []), e.to])
  const depth = new Map<number, number>([[space.initial, 0]])
  const order = [space.initial]
  for (let i = 0; i < order.length && order.length < n; i++) {
    for (const t of out.get(order[i]!) ?? []) {
      if (depth.has(t) || order.length >= n) continue
      depth.set(t, depth.get(order[i]!)! + 1)
      order.push(t)
    }
  }
  const rows = new Map<number, number>()
  const at = new Map<number, { x: number; y: number }>()
  for (const s of order) {
    const d = depth.get(s)!
    const r = rows.get(d) ?? 0
    rows.set(d, r + 1)
    at.set(s, { x: PAD + d * STEP_X, y: PAD + r * STEP_Y })
  }
  const layers = Math.max(...depth.values()) + 1
  const tallest = Math.max(...rows.values())
  const edges = space.edges
    .filter((e) => e.from !== e.to && at.has(e.from) && at.has(e.to))
    .map((e) => ({ x1: at.get(e.from)!.x, y1: at.get(e.from)!.y, x2: at.get(e.to)!.x, y2: at.get(e.to)!.y }))
  return {
    w: 2 * PAD + (layers - 1) * STEP_X,
    h: 2 * PAD + (tallest - 1) * STEP_Y,
    nodes: order.map((s) => ({ ...at.get(s)!, initial: s === space.initial })),
    edges,
    shown: order.length,
  }
}

const readJson = (file: string): unknown => {
  try {
    return JSON.parse(readFileSync(file, "utf8"))
  } catch {
    return null
  }
}

/** A study's card, from the cache; `url` gives the address of a file of the study's folder. */
export function studyCard(root: string, study: Study, url: (rel: string) => string): StudyCard {
  const picture = study.preview && "file" in study.preview ? url(study.preview.file) : null
  const property = study.properties[0] ?? null
  const system = spaceSystem(root, study)
  const there = system !== null && existsSync(join(root, system))
  let space: StudyCard["space"] = null
  let sketch: Sketch | null = null
  if (there) {
    for (const bound of CARD_BOUNDS) {
      const file = spaceFile(root, system, bound, null)
      const kept = readJson(file) as KeptSpace | { failed: string } | null
      if (!kept || !("states" in kept) || !Array.isArray(kept.states) || kept.states.length === 0) continue
      space = { key: file.split(/[\\/]/).pop()!, states: kept.states.length, truncated: Boolean(kept.truncated) }
      sketch = sketchOf(kept)
      break
    }
  }
  let verdict: StudyCard["verdict"] = null
  if (there && property) {
    const formula = gitPath(relative(root, resolve(root, dirname(study.file), property)))
    if (existsSync(join(root, formula))) {
      for (const solver of SOLVERS) {
        const v = readJson(checkFile(root, system, formula, null, solver)) as { holds?: boolean } | null
        if (v && typeof v.holds === "boolean") {
          verdict = v.holds ? "holds" : "violated"
          break
        }
      }
    }
  }
  return { id: study.id, picture, property, verdict, space, sketch }
}
