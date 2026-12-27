// The UI's actions and how a naima command is run in this process: the actions the UI may start as a run of `naima run`,
// and the runner, shared by the bridge (bridge.ts) and the tracker's MCP server (mcp-tracker.ts). Nothing of the screen.

import { spawn } from "node:child_process"
import { join } from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"
import type { Command, Context } from "../../core/api.ts"

/**
 * The actions the UI may run: its name, the command's words, and what it does. None of them rewrites history. An
 * action that takes long says its time budget and that its command writes its own progress (`naima run`'s progress
 * file); the others end within 5 minutes and print their result when they end.
 */
export const ACTIONS: readonly { name: string; words: string[]; says: string; budget?: string; progress?: boolean; noArgs?: boolean }[] = [
  { name: "decide", words: ["decide"], says: "record a decision on an item" },
  { name: "note", words: ["note"], says: "add a note to an item" },
  { name: "start", words: ["start"], says: "put an item on the ready queue to start now: args are the item (naima start <item>)" },
  {
    name: "queue-order",
    words: ["queue"],
    says: "put the ready queue in the owner's order: args are every item to order, first to last (naima queue --ready --order <item>...)",
  },
  {
    name: "move-gate",
    words: ["set"],
    says:
      "put an item on one goal or release, off the others: args are the item and the gate (naima set <item> gate=<gate>); the item alone takes it off every one",
  },
  {
    name: "set-topic",
    words: ["set"],
    says:
      "put an item under one of the project's topics: args are the item and the topic (naima set <item> area=<topic>); the item alone takes it off its topic",
  },
  {
    name: "set-priority",
    words: ["set"],
    says: "set how urgent an item is: args are the item and the priority, now, next, later or parked (naima set <item> priority=<priority>)",
  },
  {
    name: "triage-accept",
    words: ["triage", "set"],
    says:
      "accept a newly filed item from the triage queue: put it on one goal or release with a priority, which marks it triaged: args are the item, the gate and the priority (naima triage set <item> gate=<gate> priority=<priority>)",
  },
  {
    name: "triage-snooze",
    words: ["set"],
    says:
      "snooze a newly filed item until a day, when it is in the triage queue again: args are the item and the day, YYYY-MM-DD (naima set <item> snoozedUntil=<day>)",
  },
  {
    name: "triage-merge",
    words: ["close"],
    says:
      'merge a newly filed item into another: close it as won\'t fix, saying which item it is merged into: args are the item and the item it is merged into (naima close <item> --wont-fix --reason "merged into <item>")',
  },
  {
    name: "test-result",
    words: ["set"],
    says: "record the result of a test a person performed: args are the test and passed or failed (naima set <test> status=<result>)",
  },
  {
    name: "confirm",
    words: ["confirm"],
    says: 'approve a proposed requirement: args are the requirement and the yes, restated (naima confirm <requirement> --words "<yes>")',
  },
  {
    name: "wont-fix",
    words: ["close"],
    says: 'close an item as won\'t fix: args are the item and the reason (naima close <item> --wont-fix --reason "<why>")',
  },
  { name: "gate-step", words: ["gate", "step"], says: "close a step of a gate with the item that records it (not add or remove one)" },
  { name: "claim", words: ["claim"], says: "claim items for this branch, or post its step" },
  {
    name: "release",
    words: ["release"],
    says: "release items from this branch's claim, or from another branch's with --of <branch>: args are the items, then --of and the branch (naima release)",
  },
  { name: "plan-propose", words: ["plan"], says: "propose or revise the note on a goal's plan: args are the goal and the note (naima plan <goal> --propose)" },
  {
    name: "plan-approve",
    words: ["plan"],
    says: "the owner approves a goal's plan as it is now: args are the goal (naima plan <goal> --approve); the owner's alone, never an agent's",
  },
  { name: "name-stop", words: ["name-stop"], says: "give a commit of the map a name of the owner's own, or clear it (naima name-stop)" },
  {
    name: "meeting-take",
    words: ["meeting", "take"],
    says: "take a meeting now: record that it started and wake the agent waiting with naima meeting wait (naima meeting take <meeting>)",
  },
  {
    name: "meeting-raise",
    words: ["meeting", "raise"],
    says:
      'raise one thing that waits for the owner in the chat now: leave it for the agent waiting with naima meeting wait, with its context (naima meeting raise <item|helper:<branch>> [--about "<why it waits>"])',
  },
  { name: "meeting-new", words: ["meeting", "new"], says: 'declare a meeting, with a date or none (naima meeting new <name> "<title>" [--on YYYY-MM-DD])' },
  { name: "meeting-add", words: ["meeting", "add"], says: "put items that need the owner on a meeting's agenda (naima meeting add <meeting> <item>...)" },
  { name: "meeting-move", words: ["meeting", "move"], says: "move items to another meeting, noted on each (naima meeting move <meeting> <item>...)" },
  { name: "meeting-off", words: ["meeting", "off"], says: "take items off every meeting, back to needing the owner (naima meeting off <item>...)" },
  { name: "meeting-date", words: ["meeting", "date"], says: "set a meeting's date, or clear it with none (naima meeting date <meeting> <YYYY-MM-DD|none>)" },
  {
    name: "record-metrics",
    words: ["metrics", "run", "--record"],
    says: "record the metrics of the commit checked out, each run of a test suite with its log (naima metrics run --record)",
    budget: "2h",
    progress: true,
    noArgs: true,
  },
  {
    name: "verify",
    words: ["verify"],
    says: "run the verifier of each properties item named and attach its run, which sets its verdict: a property's Run its checks (naima verify <property>...)",
    budget: "2h",
    progress: true,
  },
]

/** The priorities an item's urgency is set to (the triage plugin's field priority), most urgent first. */
export const PRIORITIES: readonly string[] = ["now", "next", "later", "parked"]

/** The results test-result records: a test a person performed holds, or does not (the tests type's passed and failed). */
export const RESULTS: readonly string[] = ["passed", "failed"]

/** An action by its name. */
export const actionOf = (name: string) => ACTIONS.find((a) => a.name === name)

/** The command line of an action, or why it is refused. */
export function actionArgv(name: string, args: unknown): string[] | string {
  const action = ACTIONS.find((a) => a.name === name)
  if (!action) return `no action ${name}: the actions are ${ACTIONS.map((a) => a.name).join(", ")}`
  if (!Array.isArray(args) || !args.every((a) => typeof a === "string")) return "args is a list of strings, the arguments after the command"
  // gate step add and remove change what a gate is; only closing a step is the UI's.
  if (action.name === "gate-step" && (args[0] === "add" || args[0] === "remove")) return `gate step ${args[0]} is not an action of the UI`
  if (action.noArgs && args.length) return `${action.name} takes no arguments`
  // The plan's actions take the goal (and the note), never a flag of their own: the flag is the action's.
  const plain = (args as string[]).every((a) => !a.startsWith("-"))
  if (action.name === "plan-propose") {
    return args.length === 2 && plain ? ["plan", args[0] as string, "--propose", args[1] as string] : "plan-propose takes the goal and the note"
  }
  if (action.name === "plan-approve") return args.length === 1 && plain ? ["plan", args[0] as string, "--approve"] : "plan-approve takes the goal"
  // The item page's actions take the item and one value each, never a flag: the flags are the action's.
  const one = (n: number, what: string): string | null =>
    args.length === n && plain && (args as string[]).every((a) => a.trim()) ? null : `${action.name} takes ${what}`
  if (action.name === "queue-order") {
    return args.length > 0 && plain && (args as string[]).every((a) => a.trim())
      ? ["queue", "--ready", "--order", ...(args as string[])]
      : "queue-order takes the items, first to last"
  }
  if (action.name === "start") return one(1, "the item") ?? ["start", args[0] as string]
  // Run its checks names the properties items to verify, never a flag: --force, --host and --all are not the UI's.
  if (action.name === "verify") {
    return args.length > 0 && plain && (args as string[]).every((a) => a.trim()) ? ["verify", ...(args as string[])] : "verify takes the properties to verify"
  }
  if (action.name === "move-gate" && args.length === 1) return one(1, "the item") ?? ["set", args[0] as string, "gate="]
  if (action.name === "set-topic") {
    if (args.length === 1) return one(1, "the item") ?? ["set", args[0] as string, "area="]
    return one(2, "the item and the topic") ??
      (/^[\w.-]+$/.test(args[1] as string) ? ["set", args[0] as string, `area=${args[1]}`] : "set-topic takes a topic's name")
  }
  if (action.name === "move-gate") {
    return one(2, "the item and the gate") ??
      (/^[\w.-]+$/.test(args[1] as string) ? ["set", args[0] as string, `gate=${args[1]}`] : "move-gate takes a gate's name")
  }
  if (action.name === "set-priority") {
    return one(2, "the item and the priority") ??
      (PRIORITIES.includes(args[1] as string) ? ["set", args[0] as string, `priority=${args[1]}`] : `set-priority takes one of ${PRIORITIES.join(", ")}`)
  }
  if (action.name === "triage-accept") {
    return args.length === 3 && plain && (args as string[]).every((a) => a.trim()) && /^[\w.-]+$/.test(args[1] as string) &&
        PRIORITIES.includes(args[2] as string)
      ? ["triage", "set", args[0] as string, `gate=${args[1]}`, `priority=${args[2]}`, "snoozedUntil="]
      : `triage-accept takes the item, a gate's name and one of ${PRIORITIES.join(", ")}`
  }
  if (action.name === "triage-snooze") {
    return one(2, "the item and the day") ??
      (/^\d{4}-\d{2}-\d{2}$/.test(args[1] as string) ? ["set", args[0] as string, `snoozedUntil=${args[1]}`] : "triage-snooze takes a day, YYYY-MM-DD")
  }
  if (action.name === "triage-merge") {
    return one(2, "the item and the item it is merged into") ??
      (args[0] !== args[1] ? ["close", args[0] as string, "--wont-fix", "--reason", `merged into ${args[1]}`] : "an item cannot be merged into itself")
  }
  if (action.name === "test-result") {
    return one(2, "the test and its result") ??
      (RESULTS.includes(args[1] as string) ? ["set", args[0] as string, `status=${args[1]}`] : `test-result takes one of ${RESULTS.join(", ")}`)
  }
  if (action.name === "confirm") return one(2, "the requirement and the yes") ?? ["confirm", args[0] as string, "--words", args[1] as string]
  if (action.name === "wont-fix") return one(2, "the item and the reason") ?? ["close", args[0] as string, "--wont-fix", "--reason", args[1] as string]
  return [...action.words, ...(args as string[])]
}

/** The program that is running: the directory above src/. */
const PROGRAM = fileURLToPath(new URL("../../../", import.meta.url))

/** How a command of this program is started as a person types it: on Deno through the launcher, which sets its permissions. */
export function naimaEntry(): string[] {
  const deno = (globalThis as { Deno?: { execPath(): string } }).Deno
  return deno ? [deno.execPath(), "run", "-A", join(PROGRAM, "naima.ts")] : [process.execPath, join(PROGRAM, "src", "cli.ts")]
}

/**
 * How this very program is started again, for a command only it may have (naima model-check, which the Models tab runs):
 * through the launcher when it was launched, which runs this program with its permissions; else, run directly, as itself,
 * never through the launcher, which would run the program the project pins.
 */
export function selfEntry(env: Record<string, string | undefined> = process.env): string[] {
  const deno = (globalThis as { Deno?: { execPath(): string } }).Deno
  if (deno && env["NAIMA_LAUNCHED"] === "1") return naimaEntry()
  return deno ? [deno.execPath(), "run", "-A", join(PROGRAM, "src", "cli.ts")] : [process.execPath, join(PROGRAM, "src", "cli.ts")]
}

/**
 * The command line of an action started under `naima run`: the entry, then the data the UI shows. The launcher keeps its
 * marks (NAIMA_DATA among them) from the commands the program starts, so a UI started with `naima ui --data <dir>` from
 * another folder would otherwise run its actions on the data found from that folder.
 */
export const actionCommand = (entry: readonly string[], data: string, argv: readonly string[]): string[] => [...entry, "--data", data, ...argv]

/** Runs a command to its end as a program of its own, in `cwd`: its exit code and its error output. */
export function childCommand(command: readonly string[], cwd: string): Promise<{ code: number; err: string }> {
  return new Promise((done) => {
    let err = ""
    const child = spawn(command[0]!, command.slice(1), { cwd, stdio: ["ignore", "ignore", "pipe"], windowsHide: true })
    child.stderr!.setEncoding("utf8")
    child.stderr!.on("data", (chunk: string) => (err += chunk))
    child.once("error", (e) => done({ code: 127, err: e.message }))
    child.once("close", (code) => done({ code: code ?? 1, err }))
  })
}

/** Runs a naima command in this process, through the command the registry holds, and keeps what it prints. */
export async function runCommand(
  ctx: Context,
  words: readonly string[],
  childEnv?: Readonly<Record<string, string>>,
): Promise<{ code: number; out: string; err: string }> {
  const cmd = ctx.registry.find<Command>("commands", words[0]!)?.value
  if (!cmd) return { code: 2, out: "", err: `no command ${words[0]}` }
  const out: string[] = []
  const err: string[] = []
  const quiet = Object.create(ctx, {
    out: { value: (l = "") => void out.push(l) },
    err: { value: (l = "") => void err.push(l) },
    ...(childEnv ? { childEnv: { value: { ...ctx.childEnv, ...childEnv } } } : {}),
  }) as Context
  try {
    const code = await cmd.run(words.slice(1), quiet)
    return { code: typeof code === "number" ? code : 0, out: out.join("\n"), err: err.join("\n") }
  } catch (e) {
    return { code: 1, out: out.join("\n"), err: [...err, e instanceof Error ? e.message : String(e)].join("\n") }
  }
}

/**
 * The actions that write the tracker's data, which a development line's checkout never does (core/trunk-only.ts): the bridge
 * runs them in the trunk's checkout when it stands on a line. The others (a claim, its release, a step of a gate, naming a
 * commit, recording metrics) are the line's own work or hold nothing of the tracker.
 */
export const TRUNK_ACTIONS: ReadonlySet<string> = new Set([
  "decide",
  "note",
  "start",
  "queue-order",
  "move-gate",
  "set-topic",
  "set-priority",
  "test-result",
  "confirm",
  "wont-fix",
  "triage-accept",
  "triage-snooze",
  "triage-merge",
  "plan-propose",
  "plan-approve",
  "meeting-take",
  "meeting-raise",
  "meeting-new",
  "meeting-add",
  "meeting-move",
  "meeting-off",
  "meeting-date",
])

/** The commands among them whose first argument is an item, and whose files are the ones the change writes. */
export const ITEM_ACTIONS: ReadonlySet<string> = new Set(["decide", "note", "start", "set", "confirm", "close", "triage"])
