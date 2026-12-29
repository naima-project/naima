// Claude Code's adapter. Its always-on file is CLAUDE.md, and its project
// settings, .claude/settings.json, hold hooks by event. Two are Naima's:
//
// Every hook that runs Naima runs it through the committed launcher,
// naima-tracker/naima.sh, which installs Deno and restores the program first
// when either is missing, as in a fresh clone in a new cloud session.
//
//   SessionStart  runs naima hello --hook claude-code, which prints JSON: the
//                 greeting as a systemMessage, which the owner sees directly,
//                 and, as additionalContext, what the agent is to say first.
//   Stop          at the end of every agent turn, a shell script beside this
//                 file (claude-code-stop.sh) reads the tick's wake files and,
//                 only when something can be due, starts naima tick --hook
//                 claude-code in the background and returns at once. It never
//                 makes the model run again: it always exits 0 and prints at
//                 most {"systemMessage": "..."}, which only the owner sees, never
//                 a block, a continue or context for the model. What the tick
//                 has for the owner is left in a file and printed by the next
//                 turn's hook. It never looks at the working tree. When the
//                 project's coordination plugin measures the coordinator's
//                 context (naima handover), the script also reads the
//                 transcript's last usage, and past the limit the plugin left in
//                 the tick's folder (handover-at) it starts naima handover
//                 --watch, whose message for the owner is shown the same way.
//   SubagentStart runs naima subagent --hook claude-code, which puts the
//                 project's rules for agents in the sub-agent's context and
//                 leaves a mark, by the sub-agent's id, that it has them.
//   PreToolUse    on Bash and the tools that write files, a second script
//                 (claude-code-subagent.sh tool) holds a sub-agent's call
//                 until it has the rules: given as it started, or read by a
//                 naima rules command, which the script marks as it passes.
//                 A call of the main session passes at once, with no Deno.
//   PreToolUse    on Bash too, claude-code-timeout.sh refuses a call given a tool
//                 timeout over 60 seconds unless the command is naima run or
//                 naima wait, and tells the agent to use naima run. It holds
//                 for the main session and every sub-agent, and starts no Deno.
//   SubagentStop  the same script (stop) logs a sub-agent that never had the
//                 rules and clears its mark. It never blocks the stop: no hook
//                 of Naima makes a model run again, only the session and
//                 sub-agent starts put context in front of it, once.
//
// The settings are the project's own: the hooks are added to whatever they
// hold, never over it, and an older form of Naima's own is brought up to
// date in place. The format is the one Claude Code's hooks documentation gives:
//   { "hooks": { "<Event>": [ { "matcher"?, "hooks": [ { "type": "command", "command": "…" } ] } ] } }
// With no matcher, the hook runs on every occasion of its event.

import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import type { AgentAdapter, AgentHook, HookInstall, PluginHookSettings, PluginHookSync } from "./index.ts"
import { joinList, type Listed, plainList } from "../shell-list.ts"
import { claudeCodeModels } from "./claude-code-models.ts"
import { claudeCodeTranscripts, contextModelFromInput, contextTokensFromInput, transcriptPathOf } from "./claude-code-transcripts.ts"

const SETTINGS = ".claude/settings.json"
const ID = "claude-code"
/** The turn-end script, from the program's root. */
export const STOP_SCRIPT = "src/core/adapters/claude-code-stop.sh"
/** The sub-agent script, from the program's root. */
export const SUBAGENT_SCRIPT = "src/core/adapters/claude-code-subagent.sh"
/** The long-timeout guard's script, from the program's root. */
export const TIMEOUT_SCRIPT = "src/core/adapters/claude-code-timeout.sh"
/** The tools a sub-agent's call is held on until it has the rules: the shell, and every tool that writes a file. */
export const HELD_TOOLS = "Bash|Write|Edit|MultiEdit|NotebookEdit"

type Json = Record<string, unknown>
const isObject = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v)

/** The program's folder, from the launcher's path: what the turn-end script is found under. */
const programDir = (program: string): string => program.replace(/\/?naima\.ts$/, "") || "."

/**
 * How a hook runs Naima: the committed launcher in the tracker folder, naima.sh beside the program's folder, which
 * repairs a missing Deno or program first (core/launchers.ts); Deno on the program's own entry when the program has
 * no tracker folder around it.
 */
const runNaima = (program: string): string => {
  const launcher = /(^|\/)[^/]+\/naima\.ts$/.test(program) ? program.replace(/[^/]+\/naima\.ts$/, "naima.sh") : null
  return launcher ? `sh "$CLAUDE_PROJECT_DIR/${launcher}"` : `deno run -A "$CLAUDE_PROJECT_DIR/${program}"`
}
/** Whether a command runs Naima, through the committed launcher or, as an older hook did, Deno on the program. */
const runsNaima = (c: string): boolean => c.includes("naima.sh") || c.includes("naima.ts")

const helloCommand = (program: string): string => `${runNaima(program)} hello --hook ${ID}`
const stopCommand = (program: string): string => `f="$CLAUDE_PROJECT_DIR/${programDir(program)}/${STOP_SCRIPT}"; [ ! -f "$f" ] || sh "$f"`
const subagentCommand = (program: string): string => `${runNaima(program)} subagent --hook ${ID}`
const subagentScript = (mode: string) => (program: string): string =>
  `f="$CLAUDE_PROJECT_DIR/${programDir(program)}/${SUBAGENT_SCRIPT}"; [ ! -f "$f" ] || sh "$f" ${mode}`

const timeoutCommand = (program: string): string => `f="$CLAUDE_PROJECT_DIR/${programDir(program)}/${TIMEOUT_SCRIPT}"; [ ! -f "$f" ] || sh "$f"`

/** The commands of an event's entries. */
const commandsOf = (entry: unknown): string[] =>
  isObject(entry) && Array.isArray(entry["hooks"]) ? entry["hooks"].flatMap((h) => (isObject(h) && typeof h["command"] === "string" ? [h["command"]] : [])) : []

/** The settings as an object, or why they are not one. */
function read(path: string): { settings: Json } | { why: string } {
  if (!existsSync(path)) return { settings: {} }
  try {
    const parsed: unknown = JSON.parse(readFileSync(path, "utf8"))
    return isObject(parsed) ? { settings: parsed } : { why: "it is not a JSON object" }
  } catch {
    return { why: "it is not plain JSON" }
  }
}

/** One of Naima's hooks: the event it is under, its command, and how its current and older forms are told apart. */
function hook(
  event: string,
  kind: string,
  why: string,
  command: (program: string) => string,
  ours: (command: string) => boolean,
  current: (command: string) => boolean,
  matcher?: string,
  /** The project's folder from the settings' own, when they are a workspace folder's above the project: each command first goes into the project. */
  into?: string,
  /** For a hook whose command is a naima command people extend by hand (`naima hello && …`): what a command that runs it holds. */
  names?: RegExp,
): AgentHook {
  if (into !== undefined) {
    const cd = `cd "$CLAUDE_PROJECT_DIR/${into}" && export CLAUDE_PROJECT_DIR="$PWD" && `
    // A form written by hand there ends its script call with "; }": it is the same hook, brought to this form in place.
    const bare = (c: string) => c.replace(/;\s*\}\s*$/, "")
    return hook(event, kind, why, (program) => cd + command(program), (c) => ours(bare(c)), (c) => c.startsWith(cd) && current(c.slice(cd.length)), matcher)
  }
  const entries = (root: string): unknown[] | null => {
    const r = read(join(root, SETTINGS))
    if (!("settings" in r)) return null
    const hooks = r.settings["hooks"]
    const list = isObject(hooks) ? hooks[event] : undefined
    return Array.isArray(list) ? list : []
  }
  const wanted = (e: unknown): boolean => matcher === undefined || (isObject(e) && e["matcher"] === matcher)
  /**
   * What `c` runs besides this hook's own command, as one command; "" when it is this hook alone, null when it is none of
   * it, "tied" when it runs this hook in a way that cannot be taken out of it (a pipe, a condition, a group).
   */
  const besides = (c: string): string | null => {
    if (names === undefined) return ours(c) ? "" : null
    if (!names.test(c)) return ours(c) ? "" : null
    const parts = plainList(c)
    if (!parts) return "tied"
    // One after this hook ran whatever came before it only when every join between them did.
    const rest: Listed[] = []
    let then = true
    for (const p of parts) {
      then &&= p.then
      if (ours(p.command)) continue
      if (names.test(p.command)) return "tied"
      rest.push({ command: p.command, then })
      then = true
    }
    // Where the hook's command was run from is part of how it was run, no command of its own.
    return rest.every((p) => /^(cd|export)\s/.test(p.command)) ? "" : joinList(rest)
  }
  /**
   * The event's entries as they are to be: this hook once, in its current form, where it first stood (else last), every
   * other hook as it was. What a person added to this hook's own command is kept as a command of its own, and told in
   * `kept`; one that runs it in a way that cannot be taken apart is left, and told in `tied`.
   */
  const settle = (list: readonly unknown[], entry: Json): { next: unknown[]; kept: string[]; tied: string[]; changed: boolean; had: boolean } => {
    const kept: string[] = []
    const tied = list.flatMap(commandsOf).filter((c) => besides(c) === "tied")
    // One that is tied already runs this hook, and a person has to take it apart: nothing is changed around it.
    if (tied.length) return { next: [...list], kept, tied, changed: false, had: true }
    const standing = list.findIndex((e) => wanted(e) && commandsOf(e).some(current))
    const first = list.findIndex((e) => commandsOf(e).some((c) => besides(c) !== null))
    const at = standing !== -1 ? standing : first
    let placed = false
    let changed = false
    const next = list.flatMap((e, i): unknown[] => {
      if (!isObject(e) || !Array.isArray(e["hooks"])) return [e]
      let here = false
      let touched = false
      const hooks = e["hooks"].flatMap((h: unknown): unknown[] => {
        const c = isObject(h) && typeof h["command"] === "string" ? h["command"] : null
        if (c === null) return [h]
        if (i === standing && !placed && current(c)) {
          placed = true
          return [h]
        }
        const rest = besides(c)
        if (rest === null) return [h]
        touched = true
        if (i === at && !placed) here = placed = true
        if (!rest) return []
        kept.push(rest)
        return [{ ...(h as Json), command: rest }]
      })
      if (!touched) return [e]
      changed = true
      return [...(here ? [entry] : []), ...(hooks.length ? [{ ...e, hooks }] : [])]
    })
    if (!placed) {
      next.push(entry)
      changed = true
    }
    return { next, kept, tied, changed, had: at !== -1 }
  }
  const entryFor = (program: string): Json => ({ ...(matcher !== undefined ? { matcher } : {}), hooks: [{ type: "command", command: command(program) }] })
  const installed = (root: string): boolean => {
    const list = entries(root)
    return list !== null && !settle(list, {}).changed
  }
  const addFor = (program: string): string => `"hooks": { "${event}": [ ${JSON.stringify(entryFor(program))} ] }`
  function install(root: string, program: string): HookInstall {
    const path = join(root, SETTINGS)
    const add = addFor(program)
    const r = read(path)
    if (!("settings" in r)) return { done: "refused", why: r.why, add }
    const hooks = r.settings["hooks"] ?? {}
    if (!isObject(hooks)) return { done: "refused", why: "its hooks are not an object", add }
    const list = hooks[event] ?? []
    if (!Array.isArray(list)) return { done: "refused", why: `its hooks.${event} is not a list`, add }
    const { next, kept, tied, changed, had } = settle(list, entryFor(program))
    if (tied.length) {
      return {
        done: "refused",
        why: `a ${event} hook added by hand runs this one's command within a longer one, which is left as it is (${tied.join("; ")}): take it out of there`,
        add,
      }
    }
    if (changed) {
      const settings = { ...r.settings, hooks: { ...hooks, [event]: next } }
      // Only a missing folder is made: Deno asks write access to the folder for mkdir even when it exists, and the fence names the file alone.
      if (!existsSync(dirname(path))) mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, JSON.stringify(settings, null, 2) + "\n")
    }
    if (!changed) return { done: "present" }
    return { done: had ? "updated" : "written", ...(kept.length ? { kept } : {}) }
  }
  return {
    file: SETTINGS,
    kind,
    why,
    command,
    installed,
    install,
    add: addFor,
    within: (folder) => hook(event, kind, why, command, ours, current, matcher, folder),
  }
}

const sessionStart = hook(
  "SessionStart",
  "session-start hook",
  "every new conversation starts by running naima hello, and you see its greeting directly: which Naima is active, whether a newer one exists, what waits on your decision",
  helloCommand,
  (c) => runsNaima(c) && /\shello(\s+--hook\s+\S+)?\s*$/.test(c),
  (c) => plainList(c)?.length === 1 && c.includes("naima.sh") && c.trimEnd().endsWith(` hello --hook ${ID}`),
  undefined,
  undefined,
  /naima\.(sh|ts)["']?\s+hello\b/,
)

const turnEnd = hook(
  "Stop",
  "turn-end hook",
  "at the end of each agent turn, when Naima has something for you — a newer Naima, a long run that is due, an urgent message — you are told by a message of the tool, never by the agent; otherwise it costs nothing",
  stopCommand,
  (c) => c.includes("claude-code-stop.sh"),
  (c) => c.includes(STOP_SCRIPT),
)

const subagentStart = hook(
  "SubagentStart",
  "sub-agent-start hook",
  "every sub-agent the agent starts is given the project's rules as it starts, so a worker obeys them without depending on its brief",
  subagentCommand,
  (c) => runsNaima(c) && /\ssubagent(\s+--hook\s+\S+)?\s*$/.test(c),
  (c) => plainList(c)?.length === 1 && c.includes("naima.sh") && c.trimEnd().endsWith(` subagent --hook ${ID}`),
  undefined,
  undefined,
  /naima\.(sh|ts)["']?\s+subagent\b/,
)

const subagentTool = hook(
  "PreToolUse",
  "sub-agent rules guard",
  "a sub-agent that has not had the project's rules cannot run a command or write a file until it reads them (naima rules)",
  subagentScript("tool"),
  (c) => c.includes("claude-code-subagent.sh") && /\stool\s*$/.test(c),
  (c) => c.includes(SUBAGENT_SCRIPT) && c.trimEnd().endsWith(" tool"),
  HELD_TOOLS,
)

const timeoutGuard = hook(
  "PreToolUse",
  "long-timeout guard",
  "a shell call given a tool timeout over a minute is refused, unless it is naima run or naima wait: a command expected to last that long goes through naima run, and is waited on in short turns",
  timeoutCommand,
  (c) => c.includes("claude-code-timeout.sh"),
  (c) => c.includes(TIMEOUT_SCRIPT),
  "Bash",
)

const subagentStop = hook(
  "SubagentStop",
  "sub-agent-stop hook",
  "a sub-agent that ends without ever having had the project's rules is logged, never sent back: no hook makes a model run again",
  subagentScript("stop"),
  (c) => c.includes("claude-code-subagent.sh") && /\sstop\s*$/.test(c),
  (c) => c.includes(SUBAGENT_SCRIPT) && c.trimEnd().endsWith(" stop"),
)

// The hooks plugins contribute (core/plugin-hooks.ts) are written the same way, each command starting with an
// assignment that names the hook — NAIMA_PLUGIN_HOOK=<plugin>/<name> — so that Naima tells them from its own and the
// project's, updates them in place and removes the ones whose plugin is gone.

/** The variable a plugin's hook command starts with, naming the hook. */
export const PLUGIN_HOOK_VAR = "NAIMA_PLUGIN_HOOK"

/** A word as the shell reads it back unchanged: plain, or in single quotes. */
const shellWord = (w: string): string => (/^[A-Za-z0-9._\/:=@%+,-]+$/.test(w) ? w : `'${w.replaceAll("'", `'\\''`)}'`)

/** The command of a plugin's hook: the naima command `words`, through the launcher at `program`, named by `id`. */
export const pluginHookCommand = (id: string, program: string, words: readonly string[]): string =>
  `${PLUGIN_HOOK_VAR}=${id} ${runNaima(program)} ${words.map(shellWord).join(" ")}`

/** The id a command names, when it is a plugin's hook; null otherwise. */
const pluginHookId = (command: string): string | null => {
  const prefix = `${PLUGIN_HOOK_VAR}=`
  if (!command.startsWith(prefix)) return null
  const id = command.slice(prefix.length).split(" ")[0]
  return id ? id : null
}

const installedPluginHooks = (root: string): { id: string; event: string; matcher?: string; line: string }[] => {
  const r = read(join(root, SETTINGS))
  if (!("settings" in r) || !isObject(r.settings["hooks"])) return []
  return Object.entries(r.settings["hooks"]).flatMap(([event, list]) =>
    (Array.isArray(list) ? list : []).flatMap((e) =>
      commandsOf(e).flatMap((line) => {
        const id = pluginHookId(line)
        const matcher = isObject(e) && typeof e["matcher"] === "string" ? e["matcher"] : undefined
        return id ? [{ id, event, ...(matcher !== undefined ? { matcher } : {}), line }] : []
      })
    )
  )
}

const pluginHooks: PluginHookSettings = {
  file: SETTINGS,
  installed: installedPluginHooks,
  line: (h, program) => pluginHookCommand(h.id, program, h.command),
  sync(root, program, wanted): PluginHookSync {
    const path = join(root, SETTINGS)
    const r = read(path)
    if (!("settings" in r)) return { refused: r.why }
    const hooks = r.settings["hooks"] ?? {}
    if (!isObject(hooks)) return { refused: "its hooks are not an object" }
    const bad = wanted.find((h) => hooks[h.event] !== undefined && !Array.isArray(hooks[h.event]))
    if (bad) return { refused: `its hooks.${bad.event} is not a list` }
    const want = new Map(wanted.map((h) => [h.id, { ...h, line: pluginHookCommand(h.id, program, h.command) }]))
    const before = installedPluginHooks(root)
    // A hook already written as it is wanted stays where it is; every other plugin hook is taken out, and what is wanted and missing is appended.
    const right = (event: string, matcher: unknown, line: string): boolean => {
      const id = pluginHookId(line)
      const w = id === null ? undefined : want.get(id)
      return !!w && w.event === event && w.matcher === (typeof matcher === "string" ? matcher : undefined) && w.line === line
    }
    const kept = new Set(before.filter((h) => right(h.event, h.matcher, h.line)).map((h) => h.id))
    const added = wanted.filter((h) => !before.some((b) => b.id === h.id)).map((h) => h.id)
    const updated = wanted.filter((h) => before.some((b) => b.id === h.id) && !kept.has(h.id)).map((h) => h.id)
    const removed = [...new Set(before.filter((b) => !want.has(b.id)).map((b) => b.id))]
    const doubled = before.length !== new Set(before.map((b) => b.id)).size
    if (!added.length && !updated.length && !removed.length && !doubled) return { added, updated, removed }
    const next: Json = {}
    for (const [event, list] of Object.entries(hooks)) {
      if (!Array.isArray(list)) {
        next[event] = list
        continue
      }
      const seen = new Set<string>()
      const out = list.flatMap((e) => {
        if (!isObject(e) || !Array.isArray(e["hooks"])) return [e]
        const left = e["hooks"].filter((h) => {
          const line = isObject(h) && typeof h["command"] === "string" ? h["command"] : null
          const id = line === null ? null : pluginHookId(line)
          if (id === null) return true
          if (!right(event, e["matcher"], line!) || seen.has(id)) return false
          seen.add(id)
          return true
        })
        return left.length === e["hooks"].length ? [e] : left.length ? [{ ...e, hooks: left }] : []
      })
      if (out.length) next[event] = out
    }
    for (const id of [...added, ...updated]) {
      const h = want.get(id)!
      const entry = { ...(h.matcher !== undefined ? { matcher: h.matcher } : {}), hooks: [{ type: "command", command: h.line }] }
      next[h.event] = [...((next[h.event] as unknown[] | undefined) ?? []), entry]
    }
    const settings: Json = { ...r.settings, hooks: next }
    if (!Object.keys(next).length) delete settings["hooks"]
    if (!existsSync(dirname(path))) mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, JSON.stringify(settings, null, 2) + "\n")
    return { added, updated, removed }
  },
}

const parsed = (input: string): Json | undefined => {
  try {
    const v: unknown = JSON.parse(input)
    return isObject(v) ? v : undefined
  } catch {
    return undefined
  }
}

export const claudeCode: AgentAdapter = {
  id: ID,
  name: "Claude Code",
  entryFile: "CLAUDE.md",
  footprint: ["CLAUDE.md", ".claude"],
  runningIn: (env) => env["CLAUDECODE"] === "1",
  env: ["CLAUDECODE", "CLAUDE_CONFIG_DIR"],
  transcripts: claudeCodeTranscripts,
  sessionStart,
  turnEnd,
  subagentStart,
  subagentTool,
  subagentStop,
  timeoutGuard,
  pluginHooks,
  sessionOf: (input) => {
    const v = parsed(input)?.["session_id"]
    return typeof v === "string" ? v : undefined
  },
  agentOf: (input) => {
    const v = parsed(input)?.["agent_id"]
    return typeof v === "string" ? v : undefined
  },
  subagentContext: (context) => JSON.stringify({ hookSpecificOutput: { hookEventName: "SubagentStart", additionalContext: context } }),
  greeting: (shown, context) => JSON.stringify({ systemMessage: shown, hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: context } }),
  stopFor: (text) => JSON.stringify({ systemMessage: text }),
  contextTokens: contextTokensFromInput,
  contextModel: contextModelFromInput,
  models: claudeCodeModels,
  transcriptPath: transcriptPathOf,
  // A session-start hook may write shell lines to the file CLAUDE_ENV_FILE names: every later command of the session runs with them.
  pinSession: (env, session) => {
    const file = env["CLAUDE_ENV_FILE"]
    if (!file) return false
    try {
      appendFileSync(file, `export NAIMA_SESSION=${session}\n`)
      return true
    } catch {
      return false
    }
  },
}
