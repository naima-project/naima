// The agent tools Naima knows, one adapter each: the only place in the
// product that names a tool. Naima itself is a CLI over files and git, and
// works with any agent that can run a command; an adapter holds what one
// tool reads by itself — its always-on entry file, the files that show a
// project uses it — and, for a tool with a session-start hook, the installer
// of the hook that runs naima hello when a session starts
// (features/naima-hello-runs-at-start-every-agent), and of the turn-end hook
// that runs the tick when an agent ends its turn, so what Naima has for the
// owner is said even in a session that runs no naima command for hours. A tool
// with no hook is told by the pointer line in its entry file instead
// (pointer.ts), and sees the tick's messages in the output of the naima
// commands it runs.

import { claudeCode } from "./claude-code.ts"

/** What an install of a hook did: written, an older form brought up to date, there already, or not written and why, with what to add by hand. */
export type HookInstall =
  /** `kept`: what a person had added to the hook's own command, each kept as a hook of its own. */
  | { done: "written" | "updated"; kept?: string[] }
  | { done: "present" }
  | { done: "refused"; why: string; add: string }

/** One of a tool's hooks that runs Naima: at a session start, naima hello; at the end of a turn, the tick. */
export interface AgentHook {
  /** The settings file the hook lives in, project-root relative. */
  file: string
  /** What it is, in a few words: "session-start hook". */
  kind: string
  /** What it does for the owner, said once it is installed. */
  why: string
  /** The hook's command, for the launcher at `program` (project-root relative, forward slashes). */
  command(program: string): string
  /** Whether the settings file holds the hook in its current form. */
  installed(root: string): boolean
  /** Add the hook, or bring an older form of it up to date, keeping everything else the file holds; never twice. */
  install(root: string, program: string): HookInstall
  /**
   * The same hook for the settings of a workspace folder that holds the project below it, `folder` being the project's
   * folder from there: the tool starts in the workspace, so each command first goes into the project.
   */
  within?(folder: string): AgentHook
  /** The hook as the settings file's hooks entry to add by hand, for the launcher at `program`. */
  add?(program: string): string
}

/** A hook a plugin contributes, as the adapter writes it: its id (`<plugin>/<name>`), event, matcher and the naima command's words. */
export interface PluginHook {
  id: string
  event: string
  matcher?: string
  command: string[]
}

/** What a sync of the plugins' hooks did, each hook by id; or why the settings could not be written. */
export type PluginHookSync = { added: string[]; updated: string[]; removed: string[] } | { refused: string }

/** Where and how a tool keeps the hooks plugins contribute, told apart from Naima's own hooks and the project's. */
export interface PluginHookSettings {
  /** The settings file, project-root relative. */
  file: string
  /** The hooks plugins installed there, by id, each with its event, its matcher and the command line written. */
  installed(root: string): { id: string; event: string; matcher?: string; line: string }[]
  /** The command line `hook` is written with, for the launcher at `program`. */
  line(hook: PluginHook, program: string): string
  /** Make the plugins' hooks in the file exactly `wanted`, for the launcher at `program`: add, update in place, remove the rest; the project's own hooks and Naima's are kept. */
  sync(root: string, program: string, wanted: readonly PluginHook[]): PluginHookSync
}

/** The models a tool runs, as the core asks for them: the context windows published for their ids. */
export interface ModelWindows {
  /** The windows published for model ids, in tokens; only ids whose window is one number, since a transcript does not say which of two ran. */
  published: Readonly<Record<string, number>>
  /** A model id as `published` names it (provider prefix, dated snapshot and suffixes dropped); `id` arrives trimmed and lowercased. */
  key(id: string): string
  /** The window a mark in the model id says outright, when it has one. */
  marked?(model: string): number | undefined
}

export interface AgentAdapter {
  /** How naima.json's `agents` names the tool. */
  id: string
  /** The tool's own name, as its users know it. */
  name: string
  /** The always-on file the tool reads, project-root relative. */
  entryFile: string
  /** Paths, project-root relative, whose presence shows the project uses the tool. */
  footprint: readonly string[]
  /** Whether a command runs inside the tool, told by the environment the tool gives the commands it runs. */
  runningIn?(env: Record<string, string | undefined>): boolean
  /** The variables the adapter reads (`runningIn`, its transcripts): the launcher hands them to the program, which sees no others but its own list. */
  env?: readonly string[]
  /** Its session-start hook, when the tool has one: it runs naima hello. */
  sessionStart?: AgentHook
  /** Its turn-end hook, when the tool has one: it runs the tick, cheaply, and shows the owner what is due; it never makes the model run again. */
  turnEnd?: AgentHook
  /**
   * Its hooks on sub-agents, when the tool has them (subagents.ts): as one starts, the project's rules are put in its
   * context; before each of its tool calls, one that acts is held until it has the rules; as it stops, one that never
   * had them is logged, never sent back.
   */
  subagentStart?: AgentHook
  subagentTool?: AgentHook
  subagentStop?: AgentHook
  /** Its hook on shell calls that refuses one given a tool timeout over a minute, unless it is naima run or naima wait. */
  timeoutGuard?: AgentHook
  /** Where the hooks plugins contribute go, when the tool has hooks (core/plugin-hooks.ts). */
  pluginHooks?: PluginHookSettings
  /** What naima subagent --hook prints for the tool: `context`, put in the starting sub-agent's context. */
  subagentContext?(context: string): string
  /** The sub-agent's id, from what its sub-agent-start hook is given on standard input. */
  agentOf?(hookInput: string): string | undefined
  /** What naima hello --hook prints for the tool: `shown` for the owner to see directly, `context` for the agent. */
  greeting?(shown: string, context: string): string
  /** The tool's own session id, from what its session-start hook is given on standard input: what naima hello --hook records as the session. */
  sessionOf?(hookInput: string): string | undefined
  /** What naima tick --hook prints for the tool when the owner has to be told something: `text`, shown to the owner alone, never fed to the model, never a block. */
  stopFor?(reason: string): string
  /**
   * How full the agent's context is now, in tokens, from what the tool's turn-end hook is given on standard input (the
   * last assistant message's input, cache-creation and cache-read tokens in its transcript); undefined when the input
   * does not say. A tool without this has no measure, and naima handover says so rather than guess.
   */
  contextTokens?(hookInput: string): number | undefined
  /**
   * The model id the agent's last request ran on, from the same input (the transcript's last assistant message names it);
   * undefined when it does not say. Naima reads the window of that model from the project's options and the windows it
   * knows, and says when it only assumes one.
   */
  contextModel?(hookInput: string): string | undefined
  /** The models the tool runs and the windows published for them: what naima handover measures against when the project sets none. */
  models?: ModelWindows
  /** The path of the session's transcript, from what the tool's turn-end hook is given on standard input; undefined when the input does not say. */
  transcriptPath?(hookInput: string): string | undefined
  /**
   * Make `session` the one every later command of this session runs under (NAIMA_SESSION), by the means the tool gives a
   * session-start hook; true when it did. Without it a command cannot tell this session from a later one in the same checkout.
   */
  pinSession?(env: Record<string, string | undefined>, session: string): boolean
  /** How the tool keeps its agents' transcripts, when Naima can read them: naima recover reads a worker's last entries. */
  transcripts?: TranscriptReader
}

/** Where a worker ran, as naima recover looks for its transcript. */
export interface WorkerPlace {
  /** The branch's worktree, when it has one. */
  worktree?: string
  /** The main checkout, where a coordinator's session starts its sub-agents. */
  main?: string
  branch: string
  /** The instant the branch was claimed, ISO 8601: an older transcript is not this worker's. */
  since?: string
}

/** One entry of a transcript, cut short: what was asked, what the agent said, a command it ran, what a command gave back. */
export interface TranscriptEntry {
  at?: string
  kind: "asked" | "said" | "ran" | "result"
  text: string
}

/** The last entries of a worker's transcript, and the file they were read from. */
export interface TranscriptTail {
  file: string
  entries: TranscriptEntry[]
}

/** One message of a session, in full: what the owner said or what the agent replied. */
export interface ConversationMessage {
  /** Its place in the session's messages, from 1. */
  n: number
  who: "owner" | "agent"
  at?: string
  text: string
}

/**
 * A tool's transcripts, read to brief the worker that resumes a dead or stuck one, and by a coordinator's handover, which
 * copies its own session's transcript into the project's private state folder (never committed) for its successor to
 * read: the owner's chat stays private. One reader per tool, so another tool is added beside the first.
 */
export interface TranscriptReader {
  /** The messages of a transcript's text, in order, in full. */
  messages?(text: string): ConversationMessage[]
  /** The transcript file of the session `session`, or undefined when the tool keeps none. */
  locate?(env: Record<string, string | undefined>, session: string): string | undefined
  /** The folders the reader reads: the launcher lets naima recover read them, and no other command. */
  roots(env: Record<string, string | undefined>): string[]
  /**
   * The shell calls made since the instant `since` (milliseconds) in the project at `root`, its worktrees included, with a
   * tool timeout over a minute that are not naima run or naima wait: what the check foreground-timeouts reports.
   */
  longTimeouts?(env: Record<string, string | undefined>, root: string, since: number): LongTimeoutCall[]
  /** The last `count` entries of the latest transcript of the worker that ran at `place`, or undefined when there is none. */
  tail(env: Record<string, string | undefined>, place: WorkerPlace, count: number): TranscriptTail | undefined
}

/** A shell call an agent made with a tool timeout over a minute, other than naima run and naima wait. */
export interface LongTimeoutCall {
  /** The transcript, from the tool's transcripts folder. */
  file: string
  at?: string
  timeoutMs: number
  /** The command, cut short. */
  command: string
}

/** The long-timeout shell calls of every tool whose transcripts Naima reads, since `since`, with the tool's name. */
export const longTimeoutCalls = (env: Record<string, string | undefined>, root: string, since: number): (LongTimeoutCall & { tool: string })[] =>
  ADAPTERS.flatMap((a) => (a.transcripts?.longTimeouts?.(env, root, since) ?? []).map((c) => ({ ...c, tool: a.name })))

/** The folders every tool's transcripts are in, for the environment `env`. */
export const transcriptRoots = (env: Record<string, string | undefined>): string[] => ADAPTERS.flatMap((a) => a.transcripts?.roots(env) ?? [])

/** The latest transcript tail of the worker that ran at `place`, across every tool whose transcripts Naima reads, with the tool's name. */
export function workerTranscript(
  env: Record<string, string | undefined>,
  place: WorkerPlace,
  count: number,
): (TranscriptTail & { tool: string }) | undefined {
  const found = ADAPTERS.flatMap((a) => {
    const t = a.transcripts?.tail(env, place, count)
    return t ? [{ ...t, tool: a.name }] : []
  })
  return found.sort((a, b) => (b.entries.at(-1)?.at ?? "").localeCompare(a.entries.at(-1)?.at ?? ""))[0]
}

/** The transcript file of `session`, across the tools whose transcripts Naima reads. */
export const locateSessionTranscript = (env: Record<string, string | undefined>, session: string): string | undefined =>
  ADAPTERS.map((a) => a.transcripts?.locate?.(env, session)).find((f): f is string => !!f)

/** The messages of a transcript file's text, from the first tool that reads transcripts. */
export const conversationOf = (text: string): ConversationMessage[] => ADAPTERS.find((a) => a.transcripts?.messages)?.transcripts?.messages?.(text) ?? []

/** The tools, in the order their entry files are checked after AGENTS.md. */
export const ADAPTERS: readonly AgentAdapter[] = [
  claudeCode,
  { id: "cursor", name: "Cursor", entryFile: ".cursorrules", footprint: [".cursorrules", ".cursor"] },
  { id: "copilot", name: "GitHub Copilot", entryFile: ".github/copilot-instructions.md", footprint: [".github/copilot-instructions.md"] },
  { id: "gemini-cli", name: "Gemini CLI", entryFile: "GEMINI.md", footprint: ["GEMINI.md", ".gemini"] },
]

/** The adapter naima.json's `agents` names by `id`. */
export const adapter = (id: string): AgentAdapter | undefined => ADAPTERS.find((a) => a.id === id)

/**
 * The files outside the tracker folder that Naima's setup writes in a project, project-root relative: AGENTS.md, each
 * tool's entry file, and the settings files its hooks live in. A commit Naima's setup asks for on the trunk touches
 * only these and the tracker folder (git.ts, SETUP_TRAILER).
 */
export function setupPaths(): Set<string> {
  const paths = new Set<string>(["AGENTS.md"])
  for (const a of ADAPTERS) {
    paths.add(a.entryFile)
    for (const hook of [a.sessionStart, a.turnEnd, a.subagentStart, a.subagentTool, a.subagentStop, a.timeoutGuard]) if (hook) paths.add(hook.file)
    if (a.pluginHooks) paths.add(a.pluginHooks.file)
  }
  return paths
}
