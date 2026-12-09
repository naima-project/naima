// `naima model-check-from`: one property's verdict from one state of an mCRL2 specification, decided by mCRL2 on the
// server, for the Models tab's "check from here" (develop/models-tab.md §16). The specification is linearised (mcrl22lps);
// from a state (--from), its init is replaced with the state's values as Explore from here does (lpspp, withInit,
// txt2lps); the property becomes a PBES (lps2pbes) and is solved. The solver is chosen by --solver: `on-the-fly`
// (pbessolve with a strategy that solves parts of the game while it is being generated, and stops as soon as the
// initial equation is decided), `full` (pbessolve generating the whole game first, the reference the on-the-fly verdict
// must agree with), or `symbolic` (pbessolvesymbolic, for spaces too large to explore one state at a time). The result
// is JSON; the tab runs it under `naima run`, which stops it when the person does.

import { existsSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { delimiter, dirname, isAbsolute, join, resolve } from "node:path"
import { type Command, parse, progressFor, str, usageError } from "../../core/api.ts"
import { type ExploreTools, withInit } from "./explore.ts"

export const SOLVERS = ["on-the-fly", "full", "symbolic"] as const
export type Solver = (typeof SOLVERS)[number]

/** pbessolve's on-the-fly strategy: subgames solved with the solver while the game is generated (strategy 4). */
export const ON_THE_FLY = "4"

/** What a check from a state answers. */
export interface CheckFrom {
  /** Whether the property holds from the state (from the start when no state was given). */
  holds: boolean
  solver: Solver
  /** The equations of the game generated before the verdict was known, when the solver says (pbessolve does). */
  equations: number | null
  /** The state checked from, by parameter, or null for the specification's own start. */
  from: Record<string, string> | null
  seconds: number
}

/**
 * Where an mCRL2 tool is: as the tools find it, else beside the mcrl22lps found on PATH, where mCRL2's release keeps every
 * tool (a PATH may hold links to some of them only, and pbessolvesymbolic is seldom among them).
 */
export function mcrl2Tool(tools: ExploreTools, tool: string): string {
  const own = tools.path(tool)
  const onPath = (name: string) =>
    isAbsolute(name)
      ? (existsSync(name) ? name : undefined)
      : (process.env["PATH"] ?? "").split(delimiter).filter(Boolean).map((d) => join(d, name)).find((p) => existsSync(p))
  if (onPath(own)) return own
  const linear = onPath(tools.path("mcrl22lps"))
  if (!linear) return own
  const beside = join(dirname(realpathSync(linear)), tool)
  return existsSync(beside) ? beside : own
}

/** Where pbessolvesymbolic is. */
export const symbolicSolver = (tools: ExploreTools): string => mcrl2Tool(tools, "pbessolvesymbolic")

/** Decides `formula` (an .mcf file) on `spec` from the state `from`, or from its start; the tool's message when one fails. */
export async function checkFrom(
  tools: ExploreTools,
  spec: string,
  formula: string,
  from: Readonly<Record<string, string>> | null,
  solver: Solver,
  onEquations: (n: number) => void = () => {},
): Promise<CheckFrom> {
  const started = performance.now()
  const work = mkdtempSync(join(tmpdir(), "naima-check-from-"))
  try {
    const step = async (tool: string, program: string, args: string[], watch?: (chunk: string) => void, raise = false) => {
      const r = await tools.run(program, args, dirname(spec), undefined, watch, raise)
      if (r.missing) throw new Error(`${tool} is not installed: naima tools install mcrl2`)
      if (r.exit !== 0) throw new Error(`${tool} failed: ${(r.error ?? r.stderr).trim().split("\n").slice(-6).join("\n")}`)
      return r
    }
    const lps = join(work, "model.lps")
    await step("mcrl22lps", mcrl2Tool(tools, "mcrl22lps"), ["--quiet", spec, lps])
    if (from) {
      const txt = join(work, "model.txt")
      await step("lpspp", mcrl2Tool(tools, "lpspp"), [lps, txt])
      writeFileSync(txt, withInit(readFileSync(txt, "utf8"), Object.keys(from), from))
      await step("txt2lps", mcrl2Tool(tools, "txt2lps"), [txt, lps])
    }
    const pbes = join(work, "model.pbes")
    await step("lps2pbes", mcrl2Tool(tools, "lps2pbes"), ["--quiet", `--formula=${formula}`, lps, pbes])
    let equations: number | null = null
    const count = (chunk: string) => {
      for (const m of chunk.matchAll(/Generated (\d+) BES equations/g)) {
        equations = Number(m[1])
        onEquations(equations)
      }
    }
    const r = solver === "symbolic" ? await step("pbessolvesymbolic", symbolicSolver(tools), [pbes]) : await step(
      "pbessolve",
      mcrl2Tool(tools, "pbessolve"),
      [
        "--verbose",
        `--solve-strategy=${solver === "full" ? "0" : ON_THE_FLY}`,
        pbes,
      ],
      count,
      true,
    )
    const answer = r.stdout.trim().split("\n").map((l) => l.trim()).filter((l) => l === "true" || l === "false").pop()
    if (answer === undefined) throw new Error(`the solver gave no verdict: ${r.stdout.trim().slice(-200)}`)
    return {
      holds: answer === "true",
      solver,
      equations,
      from: from ? { ...from } : null,
      seconds: Math.round((performance.now() - started) / 10) / 100,
    }
  } finally {
    rmSync(work, { recursive: true, force: true })
  }
}

export function modelCheckFrom(tools: ExploreTools): Command {
  return {
    name: "model-check-from",
    says:
      "decide one property of an mCRL2 specification from one state, or from its start, with pbessolve on the fly (stopping when the verdict is known), in full, or symbolically, and write the verdict as JSON: the Models tab's check from here",
    enforces: "nothing: it reads the specification and the formula and writes only the file --out names",
    usage: "model-check-from <specification> --formula <file.mcf> --out <file.json> [--from <state.json>] [--solver on-the-fly|full|symbolic]",
    long: {
      reports: "the stage (solve) and the equations of the game generated so far, into the run's progress file under naima run",
    },
    options: [
      { name: "--formula", says: "the property, an .mcf file" },
      { name: "--out", says: "the JSON file the verdict is written to: holds, solver, equations, from, seconds; or failed, with why" },
      { name: "--from", says: "a JSON file of a state's values by parameter, as a space gives them: the property is decided from there" },
      {
        name: "--solver",
        says:
          "on-the-fly (the default: pbessolve solves parts of the game as it generates it, and stops when the verdict is known), full (the whole game, then solved) or symbolic (pbessolvesymbolic)",
      },
    ],
    examples: [
      "model-check-from model.mcrl2 --formula properties/safe.mcf --out verdict.json",
      "model-check-from model.mcrl2 --formula properties/safe.mcf --out verdict.json --from state.json --solver symbolic",
    ],
    async run(args, ctx) {
      const p = parse(args, { formula: { type: "string" }, out: { type: "string" }, from: { type: "string" }, solver: { type: "string" } })
      const [spec] = p.positionals
      const formula = str(p, "formula")
      const out = str(p, "out")
      if (!spec || !formula || !out) throw usageError(this)
      const solver = (str(p, "solver") ?? "on-the-fly") as Solver
      if (!SOLVERS.includes(solver)) throw usageError(this)
      const fromFile = str(p, "from")
      const from = fromFile === undefined ? null : (JSON.parse(readFileSync(resolve(ctx.root, fromFile), "utf8")) as Record<string, string>)
      const progress = progressFor((l) => ctx.err(l))
      try {
        progress.stage("solve", undefined, "equations")
        const v = await checkFrom(tools, resolve(ctx.root, spec), resolve(ctx.root, formula), from, solver, (n) => progress.at(n))
        writeFileSync(resolve(ctx.root, out), JSON.stringify(v))
        ctx.out(
          `${v.holds ? "holds" : "violated"}${from ? " from the state given" : ""} (${solver}${v.equations !== null ? `, ${v.equations} equations` : ""})`,
        )
        return 0
      } catch (e) {
        const why = e instanceof Error ? e.message : String(e)
        writeFileSync(resolve(ctx.root, out), JSON.stringify({ failed: why }))
        ctx.err(why)
        return 1
      } finally {
        progress.end()
      }
    },
  }
}
