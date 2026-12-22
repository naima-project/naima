// What the Models tab's cards show of each study (develop/models-tab.md §18), read from what Naima already keeps: the
// study's picture file (`% preview <file>`), the space explored from its start at the tab's bound, the verdict of its
// main property as mCRL2 decided it from the start, and the study's drawn picture: its first states as a small graph. A
// picture is drawn once for each text of the model (`study-picture`, which explores only those first states) and kept
// beside the explored spaces, so the cards themselves explore nothing.

import { createHash } from "node:crypto"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { gitPath } from "../../core/api.ts"
import type { Study } from "./studies.ts"
import { checkFile, spaceFile, spaceSystem, studyCache } from "./study-space.ts"

/** The tab's default bound (ui/src/logic/study/spaces.ts' BOUND). */
export const CARD_BOUND = 20_000
/** The bounds the tab explores a model to from its start (its first look, the default, and Explore more's doublings): the
 *  card reads the largest exploration kept. */
export const CARD_BOUNDS = [8 * CARD_BOUND, 4 * CARD_BOUND, 2 * CARD_BOUND, CARD_BOUND, 400]
/** How many states, breadth first from the start, the sketch draws at most. */
export const SKETCH_STATES = 32
/** The states explored for a study's picture: enough for the sketch, and what the view's parts need at the first state. */
export const PICTURE_BOUND = 60
const SOLVERS = ["on-the-fly", "full", "symbolic"] as const

/** The first states of a space as a small graph, in the units of the sketch's viewBox. */
export interface Sketch {
  w: number
  h: number
  nodes: { x: number; y: number; initial: boolean }[]
  edges: { x1: number; y1: number; x2: number; y2: number }[]
  /** How many states it draws, of how many explored, and whether more exist than were explored. */
  shown: number
  states: number
  truncated: boolean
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

/** The sketch's box, the shape of a card's picture. */
export const SKETCH_W = 320
export const SKETCH_H = 200
const PAD = 26
/** The longest a step is drawn, so that a model of two or three states keeps a small graph in the middle. */
const LONGEST = 72

/**
 * The first `n` states of a space, breadth first from its start, laid out so that states a few steps apart lie as far
 * apart (stress majorisation, from a fixed start: the same space always gives the same picture), its long side across.
 */
export function sketchOf(space: KeptSpace, n = SKETCH_STATES): Sketch {
  const out = new Map<number, number[]>()
  for (const e of space.edges) out.set(e.from, [...(out.get(e.from) ?? []), e.to])
  const order = [space.initial]
  const index = new Map<number, number>([[space.initial, 0]])
  for (let i = 0; i < order.length && order.length < n; i++) {
    for (const t of out.get(order[i]!) ?? []) {
      if (index.has(t) || order.length >= n) continue
      index.set(t, order.length)
      order.push(t)
    }
  }
  // The steps drawn, one line between two states however many steps join them.
  const lines = new Map<string, [number, number]>()
  for (const e of space.edges) {
    const a = index.get(e.from)
    const b = index.get(e.to)
    if (a === undefined || b === undefined || a === b) continue
    lines.set(a < b ? `${a} ${b}` : `${b} ${a}`, [a, b])
  }
  const at = laidOut(order.length, [...lines.values()])
  return {
    w: SKETCH_W,
    h: SKETCH_H,
    nodes: at.map((p, i) => ({ ...p, initial: i === 0 })),
    edges: [...lines.values()].map(([a, b]) => ({ x1: at[a]!.x, y1: at[a]!.y, x2: at[b]!.x, y2: at[b]!.y })),
    shown: order.length,
    states: space.states.length,
    truncated: Boolean(space.truncated),
  }
}

type Point = { x: number; y: number }

/** The places of `n` connected points in the sketch's box. */
function laidOut(n: number, lines: readonly (readonly [number, number])[]): Point[] {
  const near: number[][] = Array.from({ length: n }, () => [])
  for (const [a, b] of lines) (near[a]!.push(b), near[b]!.push(a))
  const far = near.map((_, s) => {
    const d = new Array<number>(n).fill(Infinity)
    d[s] = 0
    for (const queue = [s]; queue.length;) {
      const i = queue.shift()!
      for (const j of near[i]!) if (d[j] === Infinity) (d[j] = d[i]! + 1, queue.push(j))
    }
    return d
  })
  // From points on a spiral, each point moves to where the others, weighed by nearness, would have it.
  let at: Point[] = near.map((_, i) => ({ x: Math.sqrt(i) * Math.cos(i * 2.4), y: Math.sqrt(i) * Math.sin(i * 2.4) }))
  for (let round = 0; round < 120; round++) {
    at = at.map((p, i) => {
      let x = 0, y = 0, sum = 0
      for (let j = 0; j < n; j++) {
        const d = far[i]![j]!
        if (j === i || !Number.isFinite(d)) continue
        const q = at[j]!
        const len = Math.hypot(p.x - q.x, p.y - q.y) || 1e-6
        const w = 1 / (d * d)
        x += w * (q.x + (d * (p.x - q.x)) / len)
        y += w * (q.y + (d * (p.y - q.y)) / len)
        sum += w
      }
      return sum ? { x: x / sum, y: y / sum } : p
    })
  }
  // Its long side turned across the box, the start at the left.
  const mx = at.reduce((s, p) => s + p.x, 0) / n
  const my = at.reduce((s, p) => s + p.y, 0) / n
  let xx = 0, yy = 0, xy = 0
  for (const p of at) (xx += (p.x - mx) ** 2, yy += (p.y - my) ** 2, xy += (p.x - mx) * (p.y - my))
  const turn = -0.5 * Math.atan2(2 * xy, xx - yy)
  at = at.map((p) => ({ x: (p.x - mx) * Math.cos(turn) - (p.y - my) * Math.sin(turn), y: (p.x - mx) * Math.sin(turn) + (p.y - my) * Math.cos(turn) }))
  if (at[0]!.x > 0) at = at.map((p) => ({ x: -p.x, y: -p.y }))
  const xs = at.map((p) => p.x), ys = at.map((p) => p.y)
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const scale = (span: number, room: number): number => Math.min(LONGEST, span > 1e-3 ? room / span : LONGEST)
  const sx = scale(right - left, SKETCH_W - 2 * PAD)
  const sy = scale(bottom - top, SKETCH_H - 2 * PAD)
  // The two sides may stretch a little apart, to fill the box, and no more, to keep the graph's own shape.
  const kx = Math.min(sx, sy * 1.5), ky = Math.min(sy, sx * 1.5)
  const round = (v: number): number => Math.round(v * 10) / 10
  return at.map((p) => ({ x: round(SKETCH_W / 2 + (p.x - (left + right) / 2) * kx), y: round(SKETCH_H / 2 + (p.y - (top + bottom) / 2) * ky) }))
}

/** The number of the drawing: a sketch kept by another drawing is drawn again. */
const DRAWING = 1

/** Where the first states explored for a system's picture are kept: by the system's text. */
export function pictureSpaceFile(root: string, system: string): string {
  return spaceFile(root, system, PICTURE_BOUND, null)
}

/** The sketch of an explored space kept at `file`, drawn once and kept, so that no card reads a large space again; null when there is none, or it failed. */
export function pictureOf(root: string, file: string): Sketch | null {
  if (!existsSync(file)) return null
  const name = createHash("sha256").update(`${DRAWING} ${SKETCH_STATES} ${file.split(/[\\/]/).pop()!}`).digest("hex").slice(0, 24)
  const drawn = join(studyCache(root, "pictures"), `${name}.json`)
  const was = readJson(drawn) as Sketch | null
  if (was?.nodes) return was
  const kept = readJson(file) as KeptSpace | { failed: string } | null
  if (!kept || !("states" in kept) || !Array.isArray(kept.states) || kept.states.length === 0) return null
  const sketch = sketchOf(kept)
  writeFileSync(drawn, JSON.stringify(sketch))
  return sketch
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
      const picture = pictureOf(root, file)
      if (!picture) continue
      space = { key: file.split(/[\\/]/).pop()!, states: picture.states, truncated: picture.truncated }
      sketch = picture
      break
    }
    sketch ??= pictureOf(root, pictureSpaceFile(root, system))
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
