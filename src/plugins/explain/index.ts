// The explain plugin: the setting behind the first-time explanations (core/explain.ts), and `naima explanations` that sets it.
// The explanations themselves belong to the plugins whose processes they tell; the core and this plugin name none.

import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import {
  type Check,
  type Command,
  type Context,
  CONTRACT,
  DATA_FILE,
  EXPLAINED_DIR,
  explainedRefusal,
  explainsOn,
  type Finding,
  parse,
  type Plugin,
  usageError,
  writeJson,
} from "../../core/api.ts"

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v)

/** Write the option `on` of this plugin into naima.json: the owner's choice, kept as made. */
function record(ctx: Context, on: boolean): void {
  const path = join(ctx.trackerRoot, DATA_FILE)
  const raw = JSON.parse(readFileSync(path, "utf8")) as Record<string, unknown>
  const plugins = isObject(raw["plugins"]) ? raw["plugins"] : {}
  const entry = isObject(plugins["explain"]) ? plugins["explain"] : {}
  const options = isObject(entry["options"]) ? entry["options"] : {}
  writeJson(path, { ...raw, plugins: { ...plugins, explain: { ...entry, options: { ...options, on } } } })
}

const command: Command = {
  name: "explanations",
  says:
    "show or set whether Naima explains each of its processes to the owner, in one plain sentence, the first time it happens in the project: on, or off for an owner who already knows Naima",
  enforces: "the setting is the project's: on is what naima init makes, and a project without it has explanations off",
  usage: "explanations [on | off]",
  examples: ["explanations", "explanations off", "explanations on"],
  run(args, ctx) {
    const p = parse(args)
    const [mode, ...rest] = p.positionals
    if (rest.length || (mode !== undefined && mode !== "on" && mode !== "off")) throw usageError(this)
    if (mode === undefined) {
      ctx.out(
        `explanations are ${explainsOn(ctx) ? "on" : "off"}: ${
          explainsOn(ctx) ? "each process is explained once, the first time it happens" : "Naima explains nothing"
        }`,
      )
      return 0
    }
    record(ctx, mode === "on")
    ctx.out(`explanations are now ${mode}${mode === "on" ? ": each process is explained once, the first time it happens" : ""}`)
    return 0
  },
}

/** Every record of what was told is a file `{ "format": 1 }` named after its explanation, and one this Naima reads. */
const recordsCheck: Check = {
  name: "explained-records",
  says: "each file of explained/ is the record of an explanation, named by its id, holding only its format, which this Naima reads",
  run(ctx): Finding[] {
    const dir = join(ctx.trackerRoot, EXPLAINED_DIR)
    if (!existsSync(dir)) return []
    return readdirSync(dir).filter((n) => !n.startsWith(".")).flatMap((name): Finding[] => {
      const why = !/^[a-z0-9][a-z0-9-]*\.json$/.test(name) ? "is not named <explanation id>.json" : explainedRefusal(readFileSync(join(dir, name), "utf8"))
      return why ? [{ level: "problem", subject: `${EXPLAINED_DIR}/${name}`, message: `${EXPLAINED_DIR}/${name} ${why}` }] : []
    })
  },
}

export default function explain(options: Record<string, unknown> = {}): Plugin {
  if (options["on"] !== undefined && typeof options["on"] !== "boolean") throw new Error("explain: option on must be true or false")
  return {
    name: "explain",
    contract: CONTRACT,
    says: "tells the owner, once, in one plain sentence, each process Naima runs the first time it happens in the project",
    about:
      "A new user comes to understand how Naima supports their work a little at a time, with no tutorial: the first time a process happens in the project (an item filed, a proof passing, a decision kept, a worker started, a landing, a goal made, the trunk guard refusing a hand commit, the first metrics run, the first change with states), Naima says one plain sentence about what just happened and why it helps, through the message channel an agent relays to the owner at once, and never says it again: what was told is recorded in the tracker, one small file `explained/<id>.json` per explanation, committed with the project, so a fresh clone hears nothing twice. " +
      "A question that used to come at install comes at its moment instead: the backup of the project at the first landing, the strictness of model first at the first change with states. " +
      "The setting is on in a project `naima init` makes and off when missing, so a project made before it sees no change; `naima explanations off` is for an owner who already knows Naima. " +
      "The plugins whose processes are told contribute their sentences to the point `explanations`; this plugin holds the setting and names none of them.",
    options: [{
      name: "on",
      says: "true: each process is explained the first time it happens; false or absent: nothing is explained",
      default: "absent (off); naima init writes true",
    }],
    dirs: [EXPLAINED_DIR],
    checks: [recordsCheck],
    commands: [command],
    contributes: { "explain-switch": [{ on: options["on"] === true }] },
  }
}
