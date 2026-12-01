// First-time explanations: each process Naima runs for the owner is told in one plain sentence the first time it
// happens in the project, and never again. The core knows no explanation: plugins contribute theirs to the point
// `explanations`, each with the command (and arguments) after which it is told, or told by the plugin itself at a
// moment only it sees (`explain`). The sentence goes out as the message channel's own line, NAIMA-MESSAGE, which
// agents relay to the owner at once, and the project's record that it was said is the channel's once-only record in
// the tracker's data: one small file per explanation told, `explained/<id>.json`, committed with the project, so a
// fresh clone (a cloud session, a colleague) never hears it again; the tick's `shown/<id>/once` keeps the worktrees of
// one clone from saying it twice before that file is committed. The setting reaches the core as a contribution to the point `explain-switch`,
// which a plugin makes from its own option: no contribution, or one that is off, means off, so a project made before
// this existed sees nothing new; `naima init` turns it on.

import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { formatRefusal } from "./format.ts"
import { claimShow, messageId, messageLine, type Notice, tickDir } from "./tick.ts"
import type { Context, ExtensionPoint } from "./types.ts"

/** One explanation a plugin contributes. */
export interface Explanation {
  /** Letters, digits and dashes: what the once-only record is kept under. */
  id: string
  /** What it says, in one plain sentence: what just happened and why it helps the owner. A function may say nothing (null), and then it is not recorded as said. */
  text: string | ((ctx: Context) => string | null)
  /** Told after this command succeeds; `args` is a regular expression the command's arguments, joined by spaces, must match. Absent: the plugin tells it itself. */
  after?: { command: string; args?: string }
  /**
   * Told before this command runs, and its record committed first where the tracker is committed by Naima, so that what
   * the command cuts from the trunk (a worker's branch) already holds it. Absent `after` and `before`: told by the plugin.
   */
  before?: { command: string; args?: string }
}

/** The folder of the tracker's data that holds the record of what was told: one file per explanation. */
export const EXPLAINED_DIR = "explained"

/** The format of a record: a file `{ "format": 1 }`. Read exactly: a newer one is refused, as naima.json's is. */
export const EXPLAINED_FORMAT = 1

/** The file that records the explanation `id` as told, in the tracker data at `trackerRoot`. */
export const explainedFile = (trackerRoot: string, id: string): string => join(trackerRoot, EXPLAINED_DIR, `${id}.json`)

/** Why the text of a record is not one this Naima reads, or null. */
export function explainedRefusal(text: string): string | null {
  let v: unknown
  try {
    v = JSON.parse(text)
  } catch {
    return "is not JSON"
  }
  if (!isObject(v)) return "is not an object"
  if (Object.keys(v).some((k) => k !== "format")) return "holds more than its format"
  return formatRefusal(v["format"], EXPLAINED_FORMAT, "explained")
}

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v)

export const explanationsPoint: ExtensionPoint<Explanation> = {
  id: "explanations",
  says:
    "what Naima tells the owner, in one plain sentence, the first time a process runs in the project: told through the message channel after the command it names (or by the plugin itself), and never again; only while the setting is on (naima explanations)",
  noun: "explanation",
  key: (e) => e.id,
  validate: (v) => {
    if (!isObject(v)) return "is not an object"
    if (typeof v["id"] !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(v["id"])) return "has no id of lower-case letters, digits and dashes"
    if (typeof v["text"] !== "string" && typeof v["text"] !== "function") return "has no text"
    const after = v["after"]
    if (after !== undefined && (!isObject(after) || typeof after["command"] !== "string")) return "has an after without a command"
    if (isObject(after) && after["args"] !== undefined) {
      try {
        new RegExp(String(after["args"]))
      } catch {
        return "has an after whose args is not a regular expression"
      }
    }
    return null
  },
  gaps: (e) => (typeof e.text === "string" && !e.text.trim() ? ["says nothing"] : []),
  document: (all) => [
    "",
    "**Explanations**, told once, the first time the process happens",
    ...all.map((e) =>
      `- \`${e.id}\`${e.after ? `, after \`${e.after.command}${e.after.args ? ` ${e.after.args}` : ""}\`` : ""}${
        typeof e.text === "string" ? `: ${e.text}` : ""
      }`
    ),
  ],
}

/** What a plugin says of the setting: whether the project has explanations on. */
export interface ExplainSwitch {
  on: boolean
}

export const explainSwitchPoint: ExtensionPoint<ExplainSwitch> = {
  id: "explain-switch",
  says: "whether the project has first-time explanations on, as a plugin that holds the setting says it (naima explanations); with none, they are off",
  noun: "explanation switch",
  key: () => "switch",
  validate: (v) => (isObject(v) && typeof v["on"] === "boolean" ? null : "has no boolean on"),
  document: (all) => (all.length ? ["", "**Explanation switch**: a plugin says whether explanations are on, from its own option"] : []),
}

/** Whether the project has explanations on: a loaded plugin contributes the switch, on. */
export function explainsOn(ctx: Context): boolean {
  return ctx.registry.contributions(explainSwitchPoint.id).some((c) => (c.value as ExplainSwitch).on === true)
}

const found = (ctx: Context, id: string): Explanation | undefined =>
  ctx.registry.contributions(explanationsPoint.id).map((c) => c.value as Explanation).find((e) => e.id === id)

/** Tell `e` now if the project has not heard it: record it, and print its line on standard error. The record's file when told, else null. */
function tell(ctx: Context, e: Explanation): string | null {
  const text = typeof e.text === "function" ? e.text(ctx) : e.text
  if (!text) return null
  const file = explainedFile(ctx.trackerRoot, e.id)
  // Told in this project already, here or in another clone that committed its record: never again.
  if (existsSync(file)) return null
  const dir = tickDir(ctx.root)
  if (!dir) return null
  const notice: Notice = { id: messageId("explained", e.id), level: "info", text }
  if (!claimShow(dir, notice, ctx.now())) return null
  // Written beside the tracker write the command made, or alone where it made none (a refusal in a git hook), straight
  // to the file: the next commit carries it. A record that cannot be written leaves the explanation unsaid.
  try {
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, `${JSON.stringify({ format: EXPLAINED_FORMAT })}\n`, { flag: "wx" })
  } catch {
    return null
  }
  ctx.err(messageLine(notice))
  return file
}

/**
 * Tell the explanation `id` now, for a plugin that sees the moment itself (a refusal in a git hook, say). Nothing
 * unless the setting is on, the explanation is contributed, and it was not told before in this project. True when told.
 */
export function explain(ctx: Context, id: string): boolean {
  try {
    if (!explainsOn(ctx)) return false
    const e = found(ctx, id)
    return e ? tell(ctx, e) !== null : false
  } catch {
    return false // an explanation never stops a command
  }
}

const matches = (at: { command: string; args?: string } | undefined, command: string, typed: string): boolean =>
  at?.command === command && (at.args === undefined || new RegExp(at.args).test(typed))

/** Tell the explanations that wait for `command` run with `args`, after it succeeded. */
export function explainAfter(ctx: Context, command: string, args: readonly string[]): void {
  try {
    if (!explainsOn(ctx)) return
    const typed = args.join(" ")
    for (const c of ctx.registry.contributions(explanationsPoint.id)) {
      const e = c.value as Explanation
      if (matches(e.after, command, typed)) tell(ctx, e)
    }
  } catch {
    // an explanation never stops a command
  }
}

/** Tell the explanations that go before `command` runs; the record files written, which the caller commits where it can. */
export function explainBefore(ctx: Context, command: string, args: readonly string[]): string[] {
  const written: string[] = []
  try {
    if (!explainsOn(ctx)) return written
    const typed = args.join(" ")
    for (const c of ctx.registry.contributions(explanationsPoint.id)) {
      const e = c.value as Explanation
      if (!matches(e.before, command, typed)) continue
      const file = tell(ctx, e)
      if (file) written.push(file)
    }
  } catch {
    // an explanation never stops a command
  }
  return written
}
