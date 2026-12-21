// The last visit, kept per project for the UI's briefing (what changed since the owner last looked at the project).
// A visit is the time the UI is open on the project with no gap longer than VISIT_GAP_MS: the UI says it is there when
// it opens and now and then while it stays open (the `visit` command), and this file keeps two moments, when the
// previous visit ended (`since`, what the briefing counts from) and when the UI was last there (`last`). A UI opened
// again within the gap, a reload included, is the same visit and `since` does not move; after a longer gap the visit
// that ended at `last` becomes the previous one. The moment is the UI's own clock, passed in: the bridge only keeps it.
// It lives in Naima's state folder of the clone (never in the tracker, so it is neither committed nor shared), under
// ui/visit.json; with no state folder (outside git) nothing is kept and the answer says so.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { randomBytes } from "node:crypto"
import { stateDir } from "../../core/api.ts"

/** How long the UI may be away before its next opening is a new visit, in ms. */
export const VISIT_GAP_MS = 30 * 60 * 1000

export interface Visit {
  /** When the previous visit ended (ISO), or null when the project was never visited before. */
  readonly since: string | null
  /** When the UI was last there (ISO): the end of the visit now going on. */
  readonly last: string
  /** Whether it was kept: false when the project has no state folder. */
  readonly kept: boolean
}

/** The state after the UI says it is there at `now`, given what was kept: pure. */
export function visitAt(kept: { since: string | null; last: string } | null, now: string): { since: string | null; last: string } {
  const t = Date.parse(now)
  if (!kept || Number.isNaN(Date.parse(kept.last))) return { since: null, last: now }
  const away = t - Date.parse(kept.last)
  // A clock that went back, or the same instant, is the same visit.
  return away > VISIT_GAP_MS ? { since: kept.last, last: now } : { since: kept.since, last: t > Date.parse(kept.last) ? now : kept.last }
}

const file = (root: string): string | null => {
  const s = stateDir(root)
  return s ? join(s, "ui", "visit.json") : null
}

const read = (f: string): { since: string | null; last: string } | null => {
  try {
    const v = JSON.parse(readFileSync(f, "utf8")) as { since?: unknown; last?: unknown }
    return typeof v.last === "string" ? { since: typeof v.since === "string" ? v.since : null, last: v.last } : null
  } catch {
    return null
  }
}

/** The UI is there at `now` (ISO): keep it, and answer where the visit stands. */
export function visit(root: string, now: string): Visit {
  if (Number.isNaN(Date.parse(now))) throw new Error("visit names the moment: now, as an ISO date and time")
  const f = file(root)
  if (!f) return { ...visitAt(null, now), kept: false }
  const next = visitAt(read(f), now)
  try {
    mkdirSync(dirname(f), { recursive: true })
    const tmp = `${f}.${randomBytes(4).toString("hex")}.tmp`
    writeFileSync(tmp, JSON.stringify(next) + "\n")
    renameSync(tmp, f)
    return { ...next, kept: true }
  } catch {
    return { ...next, kept: false }
  }
}
