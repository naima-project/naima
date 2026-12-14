// The claimed-properties view: every property the project claims, each with the checks that verify it and the method
// of each, for the Properties screen of the new UI. A requirement is one property, verified by every item linked to it
// with verifies (or satisfies, when that item is itself a proof); an item of a proof type (a type with a status that
// proves) that verifies no requirement is a property of its own, verified by itself. A check's method is the verifier
// it names, one the verifiers point lists or any other it names, else its type: so a method a plugin adds, as a
// verifier or as a type of proof, is one more method here with no change to this file or to the UI.

import { type Context, hasFlag, type Item, label, RETIRED, statusDef } from "../../core/api.ts"

/** The type whose items are the claims: the planning plugin's, read by name since plugins never import each other. */
const REQUIREMENTS = "requirements"
/** The flag of a requirement no longer required (dropped). */
const DECLINED = "declined"

export type Verdict = "holds" | "fails" | "unverified"

/** A way of verifying: a verifier (mcrl2, naima-codegen…) or a type of proof whose items name none (tests). */
export interface Method {
  key: string
  kind: "verifier" | "type"
  /** What it is, as its verifier or its type says; "" for a verifier a check names that no plugin gives. */
  about: string
}

/** One check of a property: an item that verifies it, its method and its verdict. */
export interface Check {
  ref: string
  title: string
  method: string
  status: string
  verdict: Verdict
  /** The day of its last recorded run, YYYY-MM-DD, when it has one. */
  on?: string
  /** How Naima runs it again: `verify` for a check its verifier decides (naima verify); null when its proof needs hands. */
  runs: "verify" | null
  /** Whose hands its proof needs, as its runBy says, when Naima cannot run it. */
  runBy?: string
}

/** One property the project claims. */
export interface Property {
  ref: string
  title: string
  type: string
  status: string
  gate?: string
  created?: string
  says?: string
  checks: Check[]
}

export interface ClaimedProperties {
  methods: Method[]
  properties: Property[]
  /** Checks left out: withdrawn or retired, they verify nothing any more. */
  withdrawn: number
  /** Requirements left out: dropped or retired. */
  dropped: number
}

const verdictOf = (ctx: Context, i: Item): Verdict => hasFlag(ctx, i, "refutes") ? "fails" : hasFlag(ctx, i, "proves") ? "holds" : "unverified"

/** A check that verifies nothing any more: ended (or retired) without proving or refuting. */
const gone = (ctx: Context, i: Item): boolean => hasFlag(ctx, i, RETIRED) || (statusDef(ctx, i)?.category === "done" && verdictOf(ctx, i) === "unverified")

const gateOf = (i: Item): string | undefined => {
  const g = i.meta["gate"]
  const one = Array.isArray(g) ? g[0] : g
  return typeof one === "string" && one ? one : undefined
}

const str = (v: unknown): string | undefined => (typeof v === "string" && v ? v : undefined)

/** The field `k` when it has a value, else nothing: an absent optional field, never one set to undefined. */
const some = <K extends string>(k: K, v: string | undefined) => (v ? { [k]: v } : {}) as { [P in K]?: string }

/** Every property the project claims, with its checks, and every method there is. */
export function claimedProperties(ctx: Context): ClaimedProperties {
  const verifiers = ctx.registry.contributions("verifiers").map((c) => ({ key: c.name, about: (c.value as { says?: string }).says ?? "" }))
  const known = new Set(verifiers.map((v) => v.key))
  const proofTypes = new Set(
    [...ctx.registry.types.values()].filter((t) => Object.values(t.statuses).some((s) => s.proves || (s.flags ?? []).includes("proves"))).map((t) => t.id),
  )
  const items = ctx.repo.items
  const reqs = items.filter((i) => i.type === REQUIREMENTS)
  const live = reqs.filter((r) => !hasFlag(ctx, r, DECLINED) && !hasFlag(ctx, r, RETIRED))
  const liveIds = new Set(live.map((r) => r.meta.id))
  const checksOf = new Map<string, Check[]>(live.map((r) => [r.meta.id, []]))
  const standalone: Property[] = []
  let withdrawn = 0
  for (const i of items) {
    if (!proofTypes.has(i.type)) continue
    const targets = (Array.isArray(i.meta.links) ? i.meta.links : []).filter((l) =>
      l && (l.rel === "verifies" || (l.rel === "satisfies" && verdictOf(ctx, i) !== "unverified"))
    ).map((l) => l.id)
    if (gone(ctx, i)) {
      withdrawn++
      continue
    }
    const verifier = str(i.meta["verifier"])
    const lastRun = str(i.meta["lastRun"])
    const on = lastRun && /^run-(\d{4}-\d\d-\d\d)/.exec(lastRun)?.[1]
    const runBy = str(i.meta["runBy"])
    const check: Check = {
      ref: label(i),
      title: i.meta.title,
      method: verifier ?? i.type,
      status: i.meta.status,
      verdict: verdictOf(ctx, i),
      ...(on ? { on } : {}),
      runs: verifier && known.has(verifier) ? "verify" : null,
      ...(verifier && known.has(verifier) ? {} : runBy ? { runBy } : {}),
    }
    const mine = [...new Set(targets.filter((t) => liveIds.has(t)))]
    for (const t of mine) checksOf.get(t)!.push(check)
    if (mine.length) continue
    const gate = gateOf(i) ?? targets.map((t) => ctx.repo.byId.get(t)).map((t) => (t ? gateOf(t) : undefined)).find(Boolean)
    standalone.push({
      ref: check.ref,
      title: i.meta.title,
      type: i.type,
      status: i.meta.status,
      ...some("gate", gate),
      ...some("created", str(i.meta["created"])),
      ...some("says", str(i.meta["says"])),
      checks: [check],
    })
  }
  const claimed: Property[] = live.map((r) => ({
    ref: label(r),
    title: r.meta.title,
    type: r.type,
    status: r.meta.status,
    ...some("gate", gateOf(r)),
    ...some("created", str(r.meta["created"])),
    checks: checksOf.get(r.meta.id)!.sort((a, b) => a.ref.localeCompare(b.ref)),
  }))
  const byRef = (a: Property, b: Property) => a.ref.localeCompare(b.ref)
  const properties = [...claimed.sort(byRef), ...standalone.sort(byRef)]
  // The methods: each type of proof whose checks name no verifier, then every verifier in the order the plugins give
  // them (one no property uses yet too), then any verifier a check names that no plugin gives.
  const used = new Set(properties.flatMap((p) => p.checks.map((c) => c.method)))
  const types = [...ctx.registry.types.values()].filter((t) => used.has(t.id) && !known.has(t.id))
  const methods: Method[] = [
    ...types.map((t) => ({ key: t.id, kind: "type" as const, about: t.says ?? t.title ?? "" })),
    ...verifiers.map((v) => ({ key: v.key, kind: "verifier" as const, about: v.about })),
    ...[...used].filter((k) => !known.has(k) && !types.some((t) => t.id === k)).sort().map((k) => ({ key: k, kind: "verifier" as const, about: "" })),
  ]
  return { methods, properties, withdrawn, dropped: reqs.length - live.length }
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")

/** The view: its data is `ClaimedProperties`; the new UI's Properties screen reads it. */
export const claimedPropertiesView = {
  name: "claimed-properties",
  title: "Claimed properties",
  says:
    "every property the project claims — a requirement with the checks that verify it, or a test or property item that verifies no requirement — each check with its method (the verifier it names, else its type, so a method a plugin adds is listed with no change), its verdict, the day of its last run and whether naima verify runs it again; and every method there is, a verifier no property uses yet included; the new UI's Properties screen reads it",
  render(_params: Record<string, string[]>, ctx: Context) {
    const d = claimedProperties(ctx)
    const html = d.properties.length
      ? `<table><tbody>${
        d.properties.map((p) => `<tr><td>${esc(p.title)}</td><td>${p.checks.map((c) => esc(`${c.method}: ${c.verdict}`)).join(", ") || "no check"}</td></tr>`)
          .join("")
      }</tbody></table>`
      : "<p>No property is claimed yet.</p>"
    return { data: d, html }
  },
}
