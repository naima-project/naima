// The landing check that keeps a branch from changing what a checkpoint runs without running it: a project that names,
// in the coordination option `checkpointCode`, the files behind its checkpoint's runs and the command that tests them
// has `naima land` run that command, quickly, whenever a landing changes one of those files. Without it a change to the
// checkpoint's own code is found by the next checkpoint, an hour later, and fixed one round at a time.

import { spawnSync } from "node:child_process"
import { stripVTControlCharacters } from "node:util"
import { type Check, checkpointChecks, type Context, fastChecks, type Finding, gitOrNull, pathMatches } from "../../core/api.ts"
import type { Landing, LandingReport } from "./land.ts"

/** How many lines of the command's report a refusal shows. */
const SHOWN = 12

/** What the option `checkpointCode` says: the files the checkpoint's runs read, and the command that tests them. */
export interface CheckpointCode {
  files: string[]
  command: string[]
}

/**
 * The coordination option `checkpointCode`: `{ "files": [<path or pattern>...], "command": "<words>" }`. A file of the
 * landing that matches one of `files` (a path prefix, or a pattern with * and **, from the project root or from the root
 * of a submodule) has the command run on the branch tip's files; the command is split on spaces and run without a shell,
 * as formatCheck is. Unset means the project has no such check.
 */
export function readCheckpointCode(options: Record<string, unknown>): CheckpointCode | undefined {
  const v = options["checkpointCode"]
  if (v === undefined || v === "") return undefined
  const bad = (): never => {
    throw new Error(`coordination: option checkpointCode must be { "files": ["<path or pattern>", ...], "command": "<command>" }; got ${JSON.stringify(v)}`)
  }
  if (typeof v !== "object" || v === null || Array.isArray(v)) return bad()
  const { files, command } = v as { files?: unknown; command?: unknown }
  if (!Array.isArray(files) || !files.length || !files.every((f) => typeof f === "string" && f.trim())) return bad()
  if (typeof command !== "string" || !command.trim()) return bad()
  return { files: files.map((f) => (f as string).trim()), command: command.split(/\s+/).filter(Boolean) }
}

/**
 * What the landing changes inside the submodules whose pointers it moves: their files, from the project root, and the
 * submodules whose change cannot be read, which count as a change of every file behind them.
 */
function insideSubmodules(at: Context, landing: Landing): { files: string[]; unreadable: string[] } {
  const files: string[] = []
  const unreadable: string[] = []
  for (const path of landing.changed) {
    const pin = (rev: string): string | undefined => {
      const line = gitOrNull(at.root, "ls-tree", rev, "--", path)?.trim()
      return line?.startsWith("160000 ") ? line.split(/\s+/)[2] : undefined
    }
    const was = pin(landing.from)
    const now = pin(landing.to)
    if (!was || !now || was === now) continue
    const changed = gitOrNull(`${at.root}/${path}`, "diff", "--name-only", "--no-renames", was, now)
    if (changed === null) unreadable.push(path)
    else files.push(...changed.split("\n").filter(Boolean).map((f) => `${path}/${f}`))
  }
  return { files, unreadable }
}

/** The files of the landing that the checkpoint's runs read, from the project root or the root of a submodule. */
export function behindCheckpoint(at: Context, landing: Landing, patterns: readonly string[]): string[] {
  const { files, unreadable } = insideSubmodules(at, landing)
  const submodules = new Set(landing.changed)
  const reads = (f: string): boolean =>
    patterns.some((pattern) => pathMatches(f, pattern) || [...submodules].some((s) => f.startsWith(`${s}/`) && pathMatches(f.slice(s.length + 1), pattern)))
  return [...landing.changed.filter(reads), ...files.filter(reads), ...unreadable]
}

/** The landing check for `code`: heavy, so that it runs on the landing host, and only when the landing changes a file behind the checkpoint's runs. */
export function checkpointCodeLanding(code: CheckpointCode): LandingReport {
  return {
    name: "checkpoint-code",
    says:
      "refuses a branch that changes a file behind the checkpoint's runs (the coordination option checkpointCode names them) while the command that tests them fails on the branch tip's files, so a fix to the checkpoint is not found failing by the next checkpoint an hour later",
    heavy: true,
    covers: (at: Context, landing: Landing) => behindCheckpoint(at, landing, code.files),
    refuses(ctx: Context): string[] {
      const [program, ...args] = code.command as [string, ...string[]]
      const r = spawnSync(program, args, { cwd: ctx.root, encoding: "utf8", windowsHide: true })
      if (r.error) throw new Error(`${code.command.join(" ")} did not run: ${r.error.message}`)
      if (r.status === 0) return []
      const said = stripVTControlCharacters(`${r.stdout}\n${r.stderr}`).split("\n").map((l) => l.trimEnd()).filter(Boolean)
      return [
        `${code.command.join(" ")} fails on the files the checkpoint's runs read (exit ${r.status}); fix it on the branch and commit the fix`,
        ...(said.length > SHOWN ? [`… ${said.length - SHOWN} earlier lines left out`] : []),
        ...said.slice(-SHOWN),
      ]
    },
  }
}

/** The check that a name in fastChecks or checkpointChecks is a landing check that exists: a name that matches none is never run, and nothing says so. */
export const landingChecksExist: Check = {
  name: "landing-checks-exist",
  says: "every name in the coordination options fastChecks and checkpointChecks is a landing check some loaded plugin contributes",
  run(ctx): Finding[] {
    const known = new Set(ctx.registry.contributions("landing-reports").map((c) => c.name))
    const named = [...new Set([...fastChecks(ctx), ...checkpointChecks(ctx)])]
    return named.filter((n) => !known.has(n)).map((n): Finding => ({
      level: "problem",
      message:
        `the coordination options name the landing check ${n}, and no loaded plugin contributes one of that name (naima docs lists them): it is never run`,
    }))
  },
}
