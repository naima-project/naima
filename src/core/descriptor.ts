// A plugin's descriptor: naima-plugin.json at the root of the repository of a
// plugin from outside Naima, which says what the plugin is without running it
// — its name, its kind, its entry module, the contract it is written for, its
// examples and who made it (docs/guide/add-a-plugin.md). Naima reads it to know
// what a repository holds before loading anything (`naima stances` lists the
// stances by it), and checks, when the plugin is loaded from git, that its
// module's own manifest says the same.

import { isDeepStrictEqual } from "node:util"
import type { Compat } from "./types.ts"

/** The file at the root of an external plugin's repository that describes it. */
export const PLUGIN_DESCRIPTOR = "naima-plugin.json"

/** What naima-plugin.json says of the plugin. */
export interface PluginDescriptor {
  /** The plugin's name, as its manifest gives it by default. */
  name: string
  /** Its kind, when it has one: "stance" for a stance. */
  kind?: string
  /** The path of its module in the repository, with forward slashes. */
  entry: string
  /** The plugin contract its module is written for. */
  contract: number
  /** Paths of examples inside the repository. */
  examples?: string[]
  /** What it needs of Naima and of the project's data, as its manifest's `compat`: read at an update, before its code is run. */
  compat?: Compat
  /** Who made it, where it is published, its licence and version, as its manifest's `attribution`. */
  attribution?: Record<string, unknown>
}

/** The descriptor `text` holds, or why it is not one. */
export function parseDescriptor(text: string): PluginDescriptor | { refusal: string } {
  let m: unknown
  try {
    m = JSON.parse(text)
  } catch {
    return { refusal: `its ${PLUGIN_DESCRIPTOR} is not valid JSON` }
  }
  const no = (what: string) => ({ refusal: `its ${PLUGIN_DESCRIPTOR} ${what}` })
  if (!m || typeof m !== "object" || Array.isArray(m)) return no("is not an object")
  const o = m as Record<string, unknown>
  if (typeof o["name"] !== "string" || !o["name"]) return no("names no plugin")
  if (typeof o["entry"] !== "string" || !o["entry"]) return no("names no entry module")
  if (typeof o["contract"] !== "number" || !Number.isInteger(o["contract"])) return no("says no contract")
  if (o["kind"] !== undefined && typeof o["kind"] !== "string") return no("gives a kind that is not a string")
  if (o["examples"] !== undefined && !(Array.isArray(o["examples"]) && o["examples"].every((e) => typeof e === "string"))) {
    return no("gives examples that are not a list of paths")
  }
  if (o["attribution"] !== undefined && (!o["attribution"] || typeof o["attribution"] !== "object" || Array.isArray(o["attribution"]))) {
    return no("gives an attribution that is not an object")
  }
  if (o["compat"] !== undefined) {
    const refusal = compatRefusal(o["compat"])
    if (refusal) return no(refusal)
  }
  return o as unknown as PluginDescriptor
}

const isRange = (v: unknown): boolean =>
  !!v && typeof v === "object" && !Array.isArray(v) &&
  Object.entries(v).every(([k, n]) => (k === "min" || k === "max") && Number.isInteger(n) && (n as number) >= 1)

/** Why `c` is not a compat: what it gives that is not a range of formats, a format, or a list of option names; undefined when it is one. */
export function compatRefusal(c: unknown): string | undefined {
  if (!c || typeof c !== "object" || Array.isArray(c)) return "gives a compat that is not an object"
  const o = c as Record<string, unknown>
  for (const k of Object.keys(o)) if (!["core", "data", "options"].includes(k)) return `gives a compat with an unknown key "${k}"`
  const core = o["core"] as Record<string, unknown> | undefined
  if (core !== undefined) {
    if (!core || typeof core !== "object" || Array.isArray(core) || Object.keys(core).some((k) => k !== "format")) {
      return "gives a compat.core that is not { format: { min, max } }"
    }
    if (core["format"] !== undefined && !isRange(core["format"])) return "gives a compat.core.format that is not a range of formats from 1: { min, max }"
  }
  const data = o["data"] as Record<string, unknown> | undefined
  if (data !== undefined) {
    if (!data || typeof data !== "object" || Array.isArray(data) || Object.keys(data).some((k) => k !== "from")) {
      return "gives a compat.data that is not { from }"
    }
    if (data["from"] !== undefined && !(Number.isInteger(data["from"]) && (data["from"] as number) >= 1)) {
      return "gives a compat.data.from that is not a format from 1"
    }
  }
  if (o["options"] !== undefined && !(Array.isArray(o["options"]) && o["options"].every((x) => typeof x === "string" && x))) {
    return "gives a compat.options that is not a list of option names"
  }
  return undefined
}

/**
 * Where the manifest a plugin's module made disagrees with its descriptor: each of kind, contract, examples and
 * attribution that the two give differently, and the entry when the module was loaded from another path. Empty when
 * they agree. The name is not compared: the manifest is named after the project's entry for it.
 */
export function disagreements(
  d: PluginDescriptor,
  manifest: { kind?: unknown; contract?: unknown; examples?: unknown; attribution?: unknown; compat?: unknown },
  entry: string,
): string[] {
  const out: string[] = []
  const said = (v: unknown) => (v === undefined ? "nothing" : JSON.stringify(v))
  if (d.entry !== entry) out.push(`entry: ${said(d.entry)} in ${PLUGIN_DESCRIPTOR}, the module loaded is ${said(entry)}`)
  for (const key of ["kind", "contract", "examples", "attribution", "compat"] as const) {
    if (key === "examples" && d.examples === undefined && (manifest.examples === undefined || isDeepStrictEqual(manifest.examples, []))) continue
    if (key === "attribution" && d.attribution === undefined) continue
    if (key === "compat" && d.compat === undefined && manifest.compat === undefined) continue
    if (!isDeepStrictEqual(d[key], manifest[key])) out.push(`${key}: ${said(d[key])} in ${PLUGIN_DESCRIPTOR}, ${said(manifest[key])} in its manifest`)
  }
  return out
}
