// The tours of a project, for the Models tab (develop/models-tab.md §17): a tour is a file `<name>.tour.json` anywhere in the
// project that git does not ignore. It walks a person through the project's studies one step at a time, on the tab's
// own path and cards: each slide names a study, the steps that lead to its state, the cards to show and what to point
// at in them. This reads and checks the files; the tab plays them (ui/src/logic/study/tour.ts).

import { readFileSync } from "node:fs"
import { join, posix } from "node:path"
import { gitPath, projectFiles } from "../../core/api.ts"
import type { Study } from "./studies.ts"

/** A card a slide shows: a part of the study's view by its id, or one of the tab's own cards (TAB_CARDS). */
export interface TourPanel {
  card: string
  /** Of the elements of the same kind (`agent:x` is of kind `agent`), keep only these. */
  only?: string[]
  /** CSS added to this card's view on this slide, after the tour's own. */
  css?: string
}

/** One press of Next on a slide: the steps it takes, what it says, and what it points at. */
export interface TourBeat {
  steps: string[]
  say: string
  point: string[]
}

export interface TourSlide {
  title: string
  text: string[]
  /** The study, by its id; null for a slide of text alone. */
  study: string | null
  /** Start the study's road again; otherwise the slide goes on from where the last slide of the same study ended. */
  restart: boolean
  show: TourPanel[]
  point: string[]
  beats: TourBeat[]
  /** Columns of text, for a slide with no study. */
  cols: { title: string; text: string[] }[]
}

export interface Tour {
  id: string
  file: string
  title: string
  says: string | null
  /** CSS added to every view the tour shows, such as hiding what its slides say themselves. */
  css: string | null
  slides: TourSlide[]
  /** What is wrong with the file, each said once; a tour with problems is listed and not played. */
  problems: string[]
}

/** The tab's own cards a slide may name, besides the parts of the study's view. */
export const TAB_CARDS = ["path", "happened", "paths", "state"] as const

export const tourId = (file: string): string => `tour-${file.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}`

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x)
const strings = (x: unknown): string[] | null => (Array.isArray(x) && x.every((s) => typeof s === "string") ? x : null)

/** Reads a tour's text: what it holds, with every problem found, each with where it is. */
export function parseTour(file: string, text: string, studies: readonly Pick<Study, "id" | "file">[]): Tour {
  const problems: string[] = []
  const tour: Tour = { id: tourId(file), file, title: posix.basename(file, ".tour.json"), says: null, css: null, slides: [], problems }
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch (e) {
    problems.push(`the file is not JSON: ${e instanceof Error ? e.message : String(e)}`)
    return tour
  }
  if (!isObject(raw)) {
    problems.push("the file must hold one object, with a title and its slides")
    return tour
  }
  if (typeof raw["title"] !== "string" || !raw["title"].trim()) problems.push("the tour has no title")
  else tour.title = raw["title"].trim()
  if (raw["says"] !== undefined) {
    if (typeof raw["says"] === "string") tour.says = raw["says"]
    else problems.push("says must be a line of text")
  }
  if (raw["css"] !== undefined) {
    if (typeof raw["css"] === "string") tour.css = raw["css"]
    else problems.push("css must be a string of CSS")
  }
  const slides = raw["slides"]
  if (!Array.isArray(slides) || slides.length === 0) {
    problems.push("the tour has no slides")
    return tour
  }
  // A study is named by its file, relative to the tour's folder, as the list of models shows it.
  const byFile = new Map(studies.map((s) => [s.file, s.id]))
  const here = posix.dirname(file)
  slides.forEach((s, i) => {
    const at = `slide ${i + 1}`
    if (!isObject(s)) return void problems.push(`${at} is not an object`)
    const title = typeof s["title"] === "string" ? s["title"] : (problems.push(`${at} has no title`), "")
    const text = s["text"] === undefined ? [] : strings(s["text"]) ?? (problems.push(`${at}: text must be a list of paragraphs`), [])
    let study: string | null = null
    if (s["study"] !== undefined) {
      if (typeof s["study"] !== "string") problems.push(`${at}: study must be the path of a model's file`)
      else {
        const path = posix.normalize(posix.join(here, s["study"]))
        study = byFile.get(path) ?? null
        if (!study) problems.push(`${at}: no study is declared in ${path}`)
      }
    }
    const show: TourPanel[] = []
    if (s["show"] !== undefined) {
      if (!Array.isArray(s["show"])) problems.push(`${at}: show must be a list of cards`)
      else {
        for (const p of s["show"]) {
          const card = typeof p === "string" ? p : isObject(p) && typeof p["card"] === "string" ? p["card"] : null
          if (!card) {
            problems.push(`${at}: a card of show is named by a string, or by an object with card`)
            continue
          }
          const only = isObject(p) && p["only"] !== undefined ? strings(p["only"]) : undefined
          if (only === null) problems.push(`${at}: only must be a list of names`)
          const css = isObject(p) && p["css"] !== undefined
            ? (typeof p["css"] === "string" ? p["css"] : (problems.push(`${at}: the css of a card is a string`), undefined))
            : undefined
          show.push({ card, ...(only ? { only } : {}), ...(css !== undefined ? { css } : {}) })
        }
      }
    }
    const point = s["point"] === undefined ? [] : strings(s["point"]) ?? (problems.push(`${at}: point must be a list of names`), [])
    const beats: TourBeat[] = []
    if (s["beats"] !== undefined) {
      if (!Array.isArray(s["beats"])) problems.push(`${at}: beats must be a list`)
      else {
        s["beats"].forEach((b, j) => {
          const bat = `${at}, beat ${j + 1}`
          if (!isObject(b) || typeof b["say"] !== "string") return void problems.push(`${bat} has nothing to say`)
          const steps = b["steps"] === undefined ? [] : strings(b["steps"]) ?? (problems.push(`${bat}: steps must be a list of labels`), [])
          const pt = b["point"] === undefined ? [] : strings(b["point"]) ?? (problems.push(`${bat}: point must be a list of names`), [])
          if (steps.length && !study) problems.push(`${bat} takes steps, but the slide names no study`)
          beats.push({ steps, say: b["say"], point: pt })
        })
      }
    }
    const cols: TourSlide["cols"] = []
    if (s["cols"] !== undefined) {
      if (!Array.isArray(s["cols"])) problems.push(`${at}: cols must be a list`)
      else {
        for (const c of s["cols"]) {
          const t = isObject(c) ? strings(c["text"]) : null
          if (!isObject(c) || typeof c["title"] !== "string" || !t) problems.push(`${at}: a column has a title and a list of paragraphs`)
          else cols.push({ title: c["title"], text: t })
        }
      }
    }
    if (s["restart"] !== undefined && typeof s["restart"] !== "boolean") problems.push(`${at}: restart is true or false`)
    tour.slides.push({ title, text, study, restart: s["restart"] === true, show, point, beats, cols })
  })
  return tour
}

/** Every tour of the project at `root` (its files git does not ignore), in the order of their files; `program` is Naima's own folder, left out. */
export function findTours(root: string, studies: readonly Pick<Study, "id" | "file">[], program?: string): Tour[] {
  const out: Tour[] = []
  for (const file of projectFiles(root, program)) {
    if (!file.toLowerCase().endsWith(".tour.json")) continue
    let text: string
    try {
      text = readFileSync(join(root, file), "utf8")
    } catch {
      continue
    }
    out.push(parseTour(gitPath(file), text, studies))
  }
  return out
}
