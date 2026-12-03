// The sub-agent hooks of a session that starts in a workspace folder: a folder
// that holds the project below it, whose own settings run naima hello in the
// project through a SessionStart hook that first goes into it. An agent tool that
// reads its hooks from the folder it starts in (each adapter with workspace hooks), so the project's own never run there,
// and no worker would be given the project's rules. naima hello makes sure that
// folder's settings carry the sub-agent hooks too, each going into the project
// first, and touches nothing else there. The session-start hook may pass the
// folder on in NAIMA_WORKSPACE, set before it rewrites CLAUDE_PROJECT_DIR; without
// it the folder just above the project is the one looked at.

import { existsSync, readFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { ADAPTERS } from "./adapters/index.ts"
import { posixRelative } from "./config.ts"
import { mayWrite } from "./files.ts"

/** The variable the workspace's session-start hook sets to the folder the session started in. */
export const WORKSPACE_VAR = "NAIMA_WORKSPACE"
/** The adapters whose sub-agent hooks have a form for a workspace folder, and the settings file they are written to. */
const WITHIN = ADAPTERS.filter((a) => a.subagentStart?.within)
const SETTINGS = WITHIN[0]?.subagentStart?.file ?? ""

/**
 * The workspace folder the session started in, with the project's folder from it, when the settings there are a
 * workspace's: a SessionStart hook that goes into the project. Null otherwise.
 */
export function workspaceOf(root: string, env: Record<string, string | undefined>): { dir: string; into: string; settings: string } | null {
  if (!SETTINGS) return null
  const given = env[WORKSPACE_VAR]
  const dir = given ? resolve(given) : dirname(resolve(root))
  const into = posixRelative(dir, resolve(root))
  if (!into || into.startsWith("..") || /^[A-Za-z]:/.test(into) || into.startsWith("/")) return null
  const settings = join(dir, SETTINGS)
  if (!existsSync(settings)) return null
  try {
    const hooks = (JSON.parse(readFileSync(settings, "utf8")) as { hooks?: { SessionStart?: unknown } }).hooks
    const entries = Array.isArray(hooks?.SessionStart) ? hooks.SessionStart : []
    const goesIn = entries.some((e) =>
      Array.isArray((e as { hooks?: unknown })?.hooks) &&
      (e as { hooks: { command?: unknown }[] }).hooks.some((h) => typeof h?.command === "string" && h.command.includes("cd ") && h.command.includes(into))
    )
    return goesIn ? { dir, into, settings } : null
  } catch {
    return null
  }
}

/**
 * Put the sub-agent hooks in the workspace's settings, where they are missing. Returns one plain line for the owner
 * when it wrote them, or when it could not and what to do instead; nothing when there is no workspace or all is in place.
 */
export function installWorkspaceHooks(root: string, program: string, env: Record<string, string | undefined>): string[] {
  const w = workspaceOf(root, env)
  if (!w) return []
  const hooks = WITHIN.flatMap((a) => [a.subagentStart, a.subagentTool, a.subagentStop]).flatMap((h) => (h?.within ? [h.within(w.into)] : []))
  const missing = hooks.filter((h) => !h.installed(w.dir))
  if (!missing.length) return []
  const why = "every worker the agent starts is given the project's rules, and held until it has read them"
  if (!mayWrite(w.settings)) {
    return [
      `The sub-agent hooks are missing from ${w.settings}, and this run may not write there: add these entries to it by hand, ${
        missing.map((h) => h.add?.(program)).join(" ; ")
      } — or update the launcher (naima update) and run naima hello again.`,
    ]
  }
  let wrote = false
  const refused: string[] = []
  for (const h of missing) {
    const r = h.install(w.dir, program)
    if (r.done === "written" || r.done === "updated") wrote = true
    if (r.done === "refused") refused.push(`${r.why} — add ${r.add}`)
  }
  const out: string[] = []
  if (wrote) out.push(`Installed the sub-agent hooks in the workspace folder's ${SETTINGS}, since the session starts above the project: ${why}.`)
  if (refused.length) out.push(`The sub-agent hooks could not be written to ${w.settings}: ${refused[0]}`)
  return out
}
