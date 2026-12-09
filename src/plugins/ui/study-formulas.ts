// A study's properties as the Models tab reads them (develop/models-tab.md §16): each formula's text, its sentence (the
// `says` of the property item that names it, else the comment that opens its file) and the item's glosses, and the
// enumerated sorts of the specification they are checked on, which the tab's evaluator ranges over. It reads files and
// items only.

import { readdirSync, readFileSync } from "node:fs"
import { dirname, isAbsolute, join, relative, resolve } from "node:path"
import type { Study } from "./studies.ts"

/** One property of a study, as the tab shows and evaluates it. */
export interface Formula {
  /** The property file, relative to the study's declaring folder, as the study lists it. */
  file: string
  /** The formula file's text, or null when it cannot be read. */
  text: string | null
  /** The sentence that says what must hold: the property item's `says`, else the file's opening comment; null when neither. */
  sentence: string | null
  /** Where the sentence comes from. */
  from: "item" | "comment" | null
  /** The property item that names this file, by its folder name, when one does. */
  item: string | null
  /** The item's glosses: a part of the formula, by its exact text, and the phrase that says it. */
  glosses: [string, string][]
}

/** The comment that opens an .mcf file: its first `%` lines, as one paragraph, without the `%`. */
export function openingComment(text: string): string | null {
  const lines: string[] = []
  for (const line of text.split(/\r?\n/)) {
    const m = /^\s*%\s?(.*)$/.exec(line)
    if (!m) {
      if (line.trim() === "" && lines.length === 0) continue
      break
    }
    lines.push(m[1]!.trim())
  }
  const said = lines.join(" ").replace(/\s+/g, " ").trim()
  return said || null
}

/** The enumerated sorts of an mCRL2 text, `sort S = struct A | B;`: each sort whose constructors take nothing, with them. */
export function enumSorts(text: string): Record<string, string[]> {
  const out: Record<string, string[]> = {}
  const clean = text.replace(/%[^\n]*/g, "")
  const re = /(?:^|[;\s])([A-Za-z_][A-Za-z0-9_']*)\s*=\s*struct\s+([^;]*);/g
  for (let m = re.exec(clean); m; m = re.exec(clean)) {
    const cons = m[2]!.split("|").map((c) => c.trim())
    if (cons.every((c) => /^[A-Za-z_][A-Za-z0-9_']*(\s*\?\s*[A-Za-z_][A-Za-z0-9_']*)?$/.test(c))) out[m[1]!] = cons.map((c) => c.split("?")[0]!.trim())
  }
  return out
}

const inside = (root: string, path: string): boolean => {
  const r = relative(root, path)
  return !r.startsWith("..") && !isAbsolute(r)
}

const read = (path: string): string | null => {
  try {
    return readFileSync(path, "utf8").replace(/\r\n/g, "\n")
  } catch {
    return null
  }
}

/** The property items of the project, by the absolute path of the formula file each names. */
function itemsByFile(root: string, tracker: string | undefined): Map<string, { item: string; says: string | null; glosses: [string, string][] }> {
  const out = new Map<string, { item: string; says: string | null; glosses: [string, string][] }>()
  if (!tracker) return out
  const dir = join(tracker, "properties")
  let names: string[] = []
  try {
    names = readdirSync(dir)
  } catch {
    return out
  }
  for (const name of names) {
    const text = read(join(dir, name, "meta.json"))
    if (!text) continue
    try {
      const meta = JSON.parse(text) as { property?: unknown; says?: unknown; glosses?: unknown }
      if (typeof meta.property !== "string") continue
      const glosses = meta.glosses && typeof meta.glosses === "object" && !Array.isArray(meta.glosses)
        ? Object.entries(meta.glosses as Record<string, unknown>).filter((g): g is [string, string] => typeof g[1] === "string")
        : []
      out.set(resolve(root, meta.property), { item: name, says: typeof meta.says === "string" && meta.says.trim() ? meta.says.trim() : null, glosses })
    } catch {
      continue
    }
  }
  return out
}

/** The study's properties, each with its text, its sentence and its glosses, and the enumerated sorts of its specification. */
export function studyFormulas(root: string, study: Study, tracker: string | undefined): { formulas: Formula[]; sorts: Record<string, string[]> } {
  const here = resolve(root, dirname(study.file))
  const items = itemsByFile(root, tracker)
  const formulas = study.properties.map((file): Formula => {
    const path = resolve(here, file)
    const text = inside(root, path) ? read(path) : null
    const it = items.get(path)
    const comment = text === null ? null : openingComment(text)
    const sentence = it?.says ?? comment
    return { file, text, sentence, from: it?.says ? "item" : comment ? "comment" : null, item: it?.item ?? null, glosses: it?.glosses ?? [] }
  })
  const sorts: Record<string, string[]> = {}
  for (const spec of [study.system, study.model === null ? null : relative(here, resolve(root, study.model))]) {
    if (!spec) continue
    const path = resolve(here, spec)
    const text = inside(root, path) ? read(path) : null
    if (text) Object.assign(sorts, enumSorts(text))
  }
  return { formulas, sorts }
}
