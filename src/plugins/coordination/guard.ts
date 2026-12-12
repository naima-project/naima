// The trunk guard: a git reference-transaction hook (git 2.28 or later) that
// refuses a commit, merge or fast-forward of the trunk made by hand. Work goes
// through an item: `naima open` makes its worktree and branch, and `naima land`
// puts it on the trunk as a marker. The hook is cheap for every other ref: it
// is a shell script that exits at once unless the trunk moves, and only then
// starts Naima, `naima guard-check <old> <new>`, which says whether every
// commit the move adds to the trunk's first-parent line is one the trunk takes
// directly: a landing marker, the record land makes after it, a commit that
// only adds to the tracker data (claims, which are coordination state, may also
// be rewritten or removed) or only closes items, naima init's commit, one
// that only switches the guard, or a commit Naima's setup asks for on the
// trunk (a `Naima-Setup:` trailer: the installer's first commit, its migration
// of a copied program, the update that brings the guard in), touching only
// the files a setup writes. A command that tells the user to commit on the
// branch checked out says so through commitOn, and only for a write this rule
// takes on the trunk. A new tip the upstream already holds
// passes, so a pull of what landed elsewhere works; a rewind passes, and so
// does a ref created or deleted. The owner lets a commit through once with a
// `Trunk-reason:` trailer, which landings-are-markers then notes with its reason.
//
// In sibling mode the tracker's own repository runs the same hook, and its
// trunk is guarded too: it takes the commits Naima makes there itself, each with
// a `Naima-Command:` trailer, which the hook tells by itself without starting
// Naima, landing markers, and a commit with a `Trunk-reason:` trailer; anything
// else starts `naima guard-check --tracker`, which says why not.
//
// The hook is a file of the data directory's hooks, committed, which
// core.hooksPath names in every clone (core/repos.ts points it there where it is
// unset). `naima guard off` removes it and records the choice in naima.json;
// `naima guard on` puts it back.

import { existsSync, readFileSync, rmSync } from "node:fs"
import { dirname, isAbsolute, join, relative, resolve } from "node:path"
import { isDeepStrictEqual } from "node:util"
import {
  bool,
  chainedHookLines,
  checkedOutSubmodules,
  CLI_TRAILER,
  type Command,
  type Context,
  DATA_FILE,
  DELEGATE_MARK,
  delegateHook,
  explain,
  explainsOn,
  gitOrNull,
  gitPath,
  HOOKS_DIR,
  isAncestor,
  parse,
  pointHooksPath,
  posixRelative,
  readHookText,
  rendered,
  runGit,
  type Setup,
  SETUP_STEPS,
  SETUP_TRAILER,
  setupCommit,
  setupPaths,
  SIBLING_FILE,
  str,
  type SummarySection,
  textsAt,
  TRACKER_DIR,
  TRACKER_TRAILER,
  trunk,
  usageError,
  WAIVERS,
  worktrees,
  writeDelegates,
  writeGitHook,
  writeJson,
} from "../../core/api.ts"
import { guardServer, serverHintOf } from "./server.ts"
import { FIXES, lineWorkIn, SYNC, UNFIXES, unlanded } from "./lines.ts"
import { CLOSES, initsTracker, MEETS, onlyAddsTrackerData, onlyClosesItems, recordsMarker, TRACKER_ONLY, TRUNK_REASON } from "./land.ts"

export { TRUNK_REASON }

/** The git hook the guard is: run for every ref update, in the states prepared, committed and aborted. */
export const GUARD_HOOK = "reference-transaction"

/** The git hook the guard installs beside it: run before a push, it refuses commits whose messages carry private infrastructure. */
export const PUSH_HOOK = "pre-push"
/** The coordination option that turns the guard off for the project. */
export const GUARD_OPTION = "trunkGuard"
/** The plugin's key in naima.json's plugins table, where `guard off` records the choice. */
const PLUGIN_KEY = "coordination"
const MARK = "# Written by Naima's trunk guard"
const ZERO = /^0+$/

/** The coordination option `trunkGuard`: false turns the guard off. */
export function readTrunkGuard(options: Record<string, unknown>): boolean {
  const v = options[GUARD_OPTION] ?? true
  if (typeof v !== "boolean") {
    throw new Error(`coordination: option ${GUARD_OPTION} must be true or false, whether the trunk is guarded; got ${JSON.stringify(v)}`)
  }
  return v
}

/** The trunk the hook guards: the plugin's trunk (origin's HEAD, else main, else master), else the branch HEAD names, else main. */
export const guardedTrunk = (root: string): string => trunk(root) ?? gitOrNull(root, "symbolic-ref", "--quiet", "--short", "HEAD") ?? "main"

const quote = (s: string): string => `'${s.replace(/'/g, `'\\''`)}'`

/** A path from the root when it is inside the project, else absolute: what the hook names. */
const fromRoot = (ctx: Context, abs: string): string => {
  const rel = relative(ctx.root, abs)
  return rel && !rel.startsWith("..") && !isAbsolute(rel) ? gitPath(rel) : gitPath(abs)
}

/** The launcher of the program the project runs, from the root: what the hook starts, so the program's permissions apply. */
export function guardLauncher(ctx: Context): string {
  const launcher = [join(ctx.program, "naima.ts"), join(ctx.program, "naima", "naima.ts")].find(existsSync) ?? join(ctx.program, "naima.ts")
  return fromRoot(ctx, launcher)
}

/**
 * The committed launcher beside the program's folder, from the root, when there is one: the guard runs Naima through
 * it, which finds the Deno it installed when Deno is not on the PATH, as in a cloud session.
 */
const committedLauncher = (ctx: Context): string | null => {
  const path = join(dirname(ctx.program), "naima.sh")
  return existsSync(path) ? fromRoot(ctx, path) : null
}

/** The tracker's side of the guard in sibling mode: its trunk's name, and the code root from the data directory. */
export interface TrackerSide {
  trunk: string
  back: string
}

/**
 * What the hook does first, in the prepared state: when core.hooksPath is relative, every checkout runs its own copy,
 * the one its commit carries, so a branch made before the program moved — a line, or an item's branch from it — would
 * run the guard of then. The main checkout's copy is the one the program writes: a copy that differs from it hands the
 * ref updates to it, once (NAIMA_GUARD_COPY), and the main checkout's copy runs the clone's own hook and the check.
 */
const followMainCopy: readonly string[] = [
  "# Every checkout runs the main checkout's copy of this hook, the one the program wrote last: a branch made before the program moved is guarded as the trunk is.",
  'if [ "$1" = prepared ] && [ -z "$NAIMA_GUARD_COPY" ]; then',
  '  hp="$(git config --get core.hooksPath)"',
  '  case "$hp" in',
  '    ""|/*) ;;',
  "    *)",
  `      first="$(git worktree list --porcelain | sed -n '1s/^worktree //p')"`,
  `      current="$first/$hp/${GUARD_HOOK}"`,
  `      if [ -f "$current" ] && ! cmp -s "$current" "$0"; then printf '%s\\n' "$input" | NAIMA_GUARD_COPY=1 sh "$current" "$@"; exit $?; fi`,
  "      ;;",
  "  esac",
  "fi",
]

/**
 * The hook: shell that reads the ref updates, runs the clone's own hook of the same name first, and for an update
 * of `refs/heads/<trunkName>` in the prepared state only, starts `command guard-check <old> <new>`. `command` is
 * Deno on the launcher by default; `launcher` names it for the check that it exists. In sibling mode the tracker's
 * repository runs the same hooks: with `tracker` it guards the tracker's trunk too, letting the CLI's own commits
 * through without starting Naima; without it, it does nothing there.
 */
export function guardHook(
  trunkName: string,
  command: string,
  opts: { launcher?: string; sibling?: boolean; tracker?: TrackerSide; committed?: boolean } = {},
): string {
  if (opts.tracker) return trackerGuardHook(trunkName, command, opts.tracker, opts.launcher, opts.committed === true)
  return [
    "#!/bin/sh",
    `${MARK}: rewritten by it, never by hand.`,
    "# Refuses a commit, merge or fast-forward of the trunk made by hand: work lands through naima open and naima land.",
    "# Any other ref costs this script alone. naima guard off turns it off for the project.",
    "",
    "input=$(cat)",
    ...followMainCopy,
    "# A hook the clone had before core.hooksPath pointed here still runs, first, with the same lines.",
    `legacy="$(git rev-parse --git-common-dir)/hooks/${GUARD_HOOK}"`,
    `if [ -x "$legacy" ]; then printf '%s\\n' "$input" | "$legacy" "$@" || exit $?; fi`,
    ...chainedHookLines(GUARD_HOOK, true),
    '[ "$1" = prepared ] || exit 0',
    "old=",
    "new=",
    "side=",
    "while read -r o n ref; do",
    `  if [ "$ref" = ${quote(`refs/heads/${trunkName}`)} ]; then old=$o; new=$n; fi`,
    "  # A development line is guarded too: it takes only landings.",
    '  case "$ref" in refs/heads/line/*) [ -n "$side" ] || { lold=$o; lnew=$n; side="--line ${ref#refs/heads/}"; } ;; esac',
    "done <<EOF",
    "$input",
    "EOF",
    'if [ -z "$new" ] && [ -n "$side" ]; then old=$lold; new=$lnew; else side=; fi',
    '[ -n "$new" ] || exit 0',
    'top="$(git rev-parse --show-toplevel 2>/dev/null)" || exit 0',
    ...(opts.sibling ? [`# The tracker's own repository: its trunk is not guarded.`, `[ -f "$top/${DATA_FILE}" ] && exit 0`] : []),
    'cd "$top" || exit 0',
    ...(opts.launcher
      ? [
        "# A submodule pointing at the project's hooks has no launcher of its own: its trunk is not this guard's.",
        `if [ ! -f ${quote(opts.launcher)} ] && [ -n "$(git rev-parse --show-superproject-working-tree 2>/dev/null)" ]; then exit 0; fi`,
        `if [ ! -f ${
          quote(opts.launcher)
        } ]; then echo "naima: the trunk guard cannot run here (no ${opts.launcher}): ${trunkName} moves unchecked" >&2; exit 0; fi`,
        ...(opts.committed ? [] : [
          `command -v deno >/dev/null 2>&1 || { echo "naima: the trunk guard cannot run (deno is not on PATH): ${trunkName} moves unchecked" >&2; exit 0; }`,
        ]),
      ]
      : []),
    "unset GIT_INDEX_FILE",
    // A program older than the hook does not know --line: the move is refused with that reason, not with a bare "Unknown option".
    'if [ -n "$side" ]; then',
    `  out=$(${command} guard-check $side "$old" "$new" 2>&1); rc=$?`,
    `  case "$out" in`,
    `    *"Unknown option '--line'"*) echo "naima: a development line cannot move: the program this project runs predates the line guard (guard-check has no --line); run naima update --main, then move the line again" >&2; exit 1 ;;`,
    "  esac",
    '  [ -z "$out" ] || printf \'%s\\n\' "$out" >&2',
    "  exit $rc",
    "fi",
    `exec ${command} guard-check "$old" "$new"`,
    "",
  ].join("\n")
}

/**
 * The pre-push hook: shell that runs the clone's own pre-push hook first, then hands every local and remote tip the
 * push names to `command push-check`, from the project root — the superproject's when the push is from a submodule
 * with no launcher of its own — with the repository the push is from.
 */
export function pushHook(command: string, opts: { launcher?: string; committed?: boolean } = {}): string {
  return [
    "#!/bin/sh",
    `${MARK}: rewritten by it, never by hand.`,
    "# Refuses a push whose commits carry private infrastructure in their messages: a home path, a machine or user name.",
    "# git push --no-verify skips it, on the owner's word. naima guard off turns it off for the project.",
    "",
    "input=$(cat)",
    "# A hook the clone had before core.hooksPath pointed here still runs, first, with the same lines.",
    `legacy="$(git rev-parse --git-common-dir)/hooks/${PUSH_HOOK}"`,
    `if [ -x "$legacy" ]; then printf '%s\\n' "$input" | "$legacy" "$@" || exit $?; fi`,
    ...chainedHookLines(PUSH_HOOK, true),
    'repo="$(git rev-parse --show-toplevel 2>/dev/null)" || exit 0',
    "set --",
    "while read -r lref lsha rref rsha; do",
    '  if [ -n "$lsha" ]; then set -- "$@" "$lsha" "$rsha"; fi',
    "done <<EOF",
    "$input",
    "EOF",
    '[ "$#" -gt 0 ] || exit 0',
    'top="$repo"',
    ...(opts.launcher
      ? [
        `if [ ! -f "$top/"${quote(opts.launcher)} ]; then`,
        '  sup="$(git rev-parse --show-superproject-working-tree 2>/dev/null)"',
        '  if [ -n "$sup" ]; then top="$sup"; fi',
        "fi",
      ]
      : []),
    'cd "$top" || exit 0',
    ...launcherChecks(opts.launcher, "the push", opts.committed === true).map((l) => l.replace(/: the push moves unchecked/g, ": the push goes unchecked")),
    "unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE",
    `exec ${command} push-check --repo "$repo" "$@"`,
    "",
  ].join("\n")
}

/** The launcher's two checks, that it is there and that Deno is: without either, the trunk moves unchecked, and says so. */
const launcherChecks = (launcher: string | undefined, trunkName: string, committed: boolean): string[] =>
  launcher
    ? [
      `if [ ! -f ${quote(launcher)} ]; then echo "naima: the trunk guard cannot run here (no ${launcher}): ${trunkName} moves unchecked" >&2; exit 0; fi`,
      ...(committed ? [] : [
        `command -v deno >/dev/null 2>&1 || { echo "naima: the trunk guard cannot run (deno is not on PATH): ${trunkName} moves unchecked" >&2; exit 0; }`,
      ]),
    ]
    : []

/** The hook of sibling mode, which both repositories run: each guards its own trunk, the tracker's from the code root. */
function trackerGuardHook(trunkName: string, command: string, tracker: TrackerSide, launcher: string | undefined, committed: boolean): string {
  return [
    "#!/bin/sh",
    `${MARK}: rewritten by it, never by hand.`,
    "# Refuses a commit, merge or fast-forward of the trunk made by hand: work lands through naima open and naima land.",
    "# The tracker's repository runs it too: its trunk takes the commits Naima makes there itself, which name their command.",
    "# Any other ref costs this script alone. naima guard off turns it off for the project.",
    "",
    "input=$(cat)",
    "# A hook the clone had before core.hooksPath pointed here still runs, first, with the same lines.",
    `legacy="$(git rev-parse --git-common-dir)/hooks/${GUARD_HOOK}"`,
    `if [ -x "$legacy" ]; then printf '%s\\n' "$input" | "$legacy" "$@" || exit $?; fi`,
    ...chainedHookLines(GUARD_HOOK, true),
    '[ "$1" = prepared ] || exit 0',
    'top="$(git rev-parse --show-toplevel 2>/dev/null)" || exit 0',
    `guarded=${quote(`refs/heads/${trunkName}`)}`,
    "side=",
    `if [ -f "$top/${DATA_FILE}" ]; then guarded=${quote(`refs/heads/${tracker.trunk}`)}; side=--tracker; fi`,
    "old=",
    "new=",
    "while read -r o n ref; do",
    '  if [ "$ref" = "$guarded" ]; then old=$o; new=$n; fi',
    "done <<EOF",
    "$input",
    "EOF",
    '[ -n "$new" ] || exit 0',
    'if [ -n "$side" ]; then',
    "  # A branch created, or every commit the move adds naming the command that made it: Naima's own, no need to start it.",
    '  case "$old" in *[!0]*) ;; *) exit 0 ;; esac',
    '  all=$(git rev-list --count --first-parent "$new" "^$old")',
    `  own=$(git log --first-parent --format='%(trailers:key=${CLI_TRAILER},valueonly,separator=%x2C)' "$new" "^$old" | grep -c .)`,
    '  [ "$all" = "$own" ] && exit 0',
    `  top="$top/${tracker.back}"`,
    "  unset GIT_DIR GIT_WORK_TREE GIT_PREFIX GIT_COMMON_DIR",
    "fi",
    'cd "$top" || exit 0',
    ...launcherChecks(launcher, trunkName, committed),
    "unset GIT_INDEX_FILE",
    `exec ${command} guard-check $side "$old" "$new"`,
    "",
  ].join("\n")
}

/** The tracker's side of the guard, in sibling mode while the tracker has a trunk; null otherwise. */
const trackerSide = (ctx: Context): TrackerSide | undefined => {
  if (!ctx.sibling) return undefined
  const main = trunk(ctx.trackerGit) ?? gitOrNull(ctx.trackerGit, "symbolic-ref", "--quiet", "--short", "HEAD")
  return main ? { trunk: main, back: posixRelative(ctx.trackerRoot, ctx.root) || "." } : undefined
}

/** The command the project's hooks start: the committed launcher where there is one, else Deno on the program's launcher. */
function projectCommand(ctx: Context): { command: string; launcher: string; committed: boolean } {
  const launcher = guardLauncher(ctx)
  const committed = committedLauncher(ctx)
  return { command: committed ? `sh ${quote(committed)}` : `deno run -A ${quote(launcher)}`, launcher, committed: committed !== null }
}

/** The hook as the project's setup writes it: Deno on the program's launcher. */
export function projectGuardHook(ctx: Context): string {
  const { command, launcher, committed } = projectCommand(ctx)
  const tracker = trackerSide(ctx)
  return guardHook(guardedTrunk(ctx.root), command, {
    ...(committed ? { committed: true } : {}),
    launcher,
    sibling: ctx.sibling,
    ...(tracker ? { tracker } : {}),
  })
}

const hookFile = (ctx: Context): string => join(ctx.trackerRoot, HOOKS_DIR, GUARD_HOOK)
const pushHookFile = (ctx: Context): string => join(ctx.trackerRoot, HOOKS_DIR, PUSH_HOOK)

const submodulesOf = checkedOutSubmodules
const hooksPathOf = (ctx: Context): string => `${posixRelative(ctx.root, ctx.trackerRoot) || "."}/${HOOKS_DIR}`
/** Whether the guard itself is in the hooks folder, not absent nor the stub that only runs the clone's own hook. */
const hasGuard = (ctx: Context): boolean => existsSync(hookFile(ctx)) && readFileSync(hookFile(ctx), "utf8").includes(MARK)
const isGit = (root: string): boolean => gitOrNull(root, "rev-parse", "--git-dir") !== null

/** Whether git runs the guard in this clone: the hook is there and core.hooksPath names its directory. */
export const guardRuns = (ctx: Context): boolean => hasGuard(ctx) && gitOrNull(ctx.root, "config", "--get", "core.hooksPath") === hooksPathOf(ctx)

/** What the owner is told once, when the guard starts guarding a clone: and, when the code's origin is on GitHub, that the server can guard it too. */
const announce = (root: string, main: string): string => {
  const server = serverHintOf(root, main)
  return `the trunk is guarded now: a commit, merge or fast-forward of ${main} made by hand is refused, and work lands through naima open and naima land. ` +
    `It stays on. Tell the owner, as information and not as a question: for committing on ${main} by hand, or mixing hand commits with landings, ` +
    `naima guard off turns the guard off for the project, and naima guard on turns it back on.${server ? ` ${server}.` : ""}`
}

/** Write the guard where it is missing or not current; `command` replaces Deno on the launcher (tests). Returns what it did, a line each. */
export function installGuard(ctx: Context, command?: string): string[] {
  if (!isGit(ctx.root)) return []
  const had = guardRuns(ctx)
  const tracker = trackerSide(ctx)
  const text = command ? guardHook(guardedTrunk(ctx.root), command, { sibling: ctx.sibling, ...(tracker ? { tracker } : {}) }) : projectGuardHook(ctx)
  const lines = writeGitHook(ctx.root, ctx.trackerRoot, GUARD_HOOK, text)
  // The pre-push hook, in sibling mode too: the code's pushes are read, and each submodule's, which points at the same hooks.
  const project = projectCommand(ctx)
  const push = command ? pushHook(command) : pushHook(project.command, { launcher: project.launcher, committed: project.committed })
  lines.push(...writeGitHook(ctx.root, ctx.trackerRoot, PUSH_HOOK, push).filter((l) => !l.startsWith("core.hooksPath")))
  for (const sub of submodulesOf(ctx.root)) {
    lines.push(...pointHooksPath(join(ctx.root, sub), ctx.trackerRoot, { quietWhenSet: true }).map((l) => `${sub}: ${l}`))
  }
  if (!had && guardRuns(ctx)) lines.push(announce(ctx.root, guardedTrunk(ctx.root)))
  return lines
}

/** The setup init and update run: the guard, where it is missing, while the project has it on. */
export const guardSetup = (on: boolean): Setup => ({
  name: "trunk-guard",
  says:
    "the trunk guard, a git reference-transaction hook in the data directory's hooks, which refuses a commit, merge or fast-forward of the trunk made by hand, and a pre-push hook beside it, which refuses a push whose commits carry private infrastructure in their messages; core.hooksPath pointed there where unset, in the clone and in each submodule checked out. Nothing while the option trunkGuard is false",
  // With explanations on, it is put in place without a word: its first refusal explains it.
  install: (ctx) => (on ? (explainsOn(ctx) ? (installGuard(ctx), []) : installGuard(ctx)) : []),
})

/** What hello says while the guard is off, so that an agent does not take landings for enforced. */
export const guardOffSection = (on: boolean): SummarySection => ({
  name: "trunk-guard",
  hello: true,
  render: (ctx) => {
    const rewrote = on ? followProgram(ctx) : null
    return rendered(
      { on, rewrote },
      () => on ? rewrote ? [rewrote] : [] : ["The trunk guard is off in this project (naima guard on): commits on the trunk are not refused."],
    )
  },
})

/**
 * When the program moved (an update, or a program linked by hand) and the main checkout, on the trunk, holds a guard
 * that is not the one it writes: rewrite the hooks, and say how to commit them, straight on the trunk, which takes a
 * commit that only rewrites Naima's hooks to what the program writes. Null when there is nothing to rewrite.
 */
function followProgram(ctx: Context): string | null {
  if (ctx.sibling || !hasGuard(ctx) || !guardRuns(ctx)) return null
  // Only the project's own program, beside its data: a development build run on the project writes nothing here.
  if (dirname(resolve(ctx.program)) !== dirname(resolve(ctx.trackerRoot))) return null
  const main = trunk(ctx.root)
  if (!main || !worktrees(ctx.root)[0]?.self || gitOrNull(ctx.root, "symbolic-ref", "--quiet", "--short", "HEAD") !== main) return null
  const project = projectCommand(ctx)
  const push = pushHook(project.command, { launcher: project.launcher, committed: project.committed })
  if (readHookText(hookFile(ctx)) === projectGuardHook(ctx) && (!existsSync(pushHookFile(ctx)) || readHookText(pushHookFile(ctx)) === push)) {
    return null
  }
  installGuard(ctx)
  const hooks = posixRelative(ctx.root, join(ctx.trackerRoot, HOOKS_DIR))
  return `Naima rewrote the trunk guard for the program it runs now, which differs from the one that wrote it: commit the rewrite straight on the trunk, ` +
    `which takes a commit that only rewrites Naima's hooks — ${setupCommit([hooks], "Rewrite the git hooks for this Naima", "update")}. ` +
    `Every checkout runs this copy from now on, the lines among them.`
}

// ── what the trunk takes directly ────────────────────────────────────────────

interface Added {
  sha: string
  parents: string[]
  tree: string
  subject: string
  closes: string[]
  tracker: string
  reason: string
  /** The command a commit Naima made itself names, in its `Naima-Command:` trailer; empty otherwise. */
  cli: string
  /** Why a branch that changed only tracker data landed, from a marker's `Tracker-only:` trailer; empty otherwise. */
  trackerOnly: string
  /** The requirements a marker's landing met, from its `Meets:` trailers. */
  meets: string[]
  /** The setup step a commit Naima's setup asks for names, in its `Naima-Setup:` trailer; empty otherwise. */
  setup: string
}

const FORMAT =
  `%H%x1f%P%x1f%T%x1f%s%x1f%(trailers:key=${CLOSES},valueonly,separator=%x1d)%x1f%(trailers:key=${TRACKER_TRAILER},valueonly,separator=%x1d)%x1f%(trailers:key=${TRUNK_REASON},valueonly,separator=%x1d)%x1f%(trailers:key=${CLI_TRAILER},valueonly,separator=%x1d)%x1f%(trailers:key=${TRACKER_ONLY},valueonly,separator=%x1d)%x1f%(trailers:key=${MEETS},valueonly,separator=%x1d)%x1f%(trailers:key=${SETUP_TRAILER},valueonly,separator=%x1d)%x1e`

function commitsOf(root: string, args: string[]): Added[] {
  const out = gitOrNull(root, "log", `--format=${FORMAT}`, ...args) ?? ""
  return out.split("\x1e").map((r) => r.replace(/^\n/, "")).filter(Boolean).map((r) => {
    const [sha = "", parents = "", tree = "", subject = "", closes = "", tracker = "", reason = "", cli = "", trackerOnly = "", meets = "", setup = ""] = r
      .split("\x1f")
    return {
      sha,
      parents: parents.split(" ").filter(Boolean),
      tree,
      subject,
      closes: closes.split("\x1d").map((c) => c.trim()).filter(Boolean),
      tracker: tracker.split("\x1d")[0]?.trim() ?? "",
      reason: reason.split("\x1d").map((c) => c.trim()).filter(Boolean).join("; "),
      cli: cli.split("\x1d")[0]?.trim() ?? "",
      trackerOnly: trackerOnly.split("\x1d").map((c) => c.trim()).filter(Boolean).join("; "),
      meets: meets.split("\x1d").map((c) => c.trim()).filter(Boolean),
      setup: setup.split("\x1d")[0]?.trim() ?? "",
    }
  })
}

/** Every file a commit changed against its first parent, with its status. */
function filesOf(root: string, sha: string): { status: string; path: string }[] {
  const out = gitOrNull(root, "diff-tree", "-r", "--root", "--no-commit-id", "--no-renames", "--name-status", "-z", sha) ?? ""
  const tokens = out.split("\0").map((t) => t.replace(/^\n/, "")).filter(Boolean)
  const files: { status: string; path: string }[] = []
  for (let i = 0; i + 1 < tokens.length; i += 2) files.push({ status: tokens[i] ?? "", path: tokens[i + 1] ?? "" })
  return files
}

const treeOf = (root: string, sha: string): string => gitOrNull(root, "rev-parse", `${sha}^{tree}`) ?? ""

/**
 * Whether a commit is a landing marker: a merge whose first parent the second contains, whose tree is the second's,
 * naming what it lands (`Closes:`, `Tracker:`), the requirement it meets (`Meets:`) or why it lands only tracker data (`Tracker-only:`).
 */
export function isMarker(root: string, c: Pick<Added, "parents" | "tree" | "closes" | "tracker"> & { trackerOnly?: string; meets?: string[] }): boolean {
  const [first, second] = c.parents
  if (c.parents.length !== 2 || !first || !second) return false
  return (c.closes.length > 0 || !!c.tracker || !!c.trackerOnly || !!c.meets?.length) && treeOf(root, second) === c.tree && isAncestor(root, first, second)
}

/**
 * Whether a commit only rewrites Naima's hooks: every file it touches is in the data directory's hooks folder, and holds,
 * with `exact`, the text the running program writes there now (the guard, the pre-push hook, a stub delegating to the
 * clone's own hook); without, any text Naima wrote, marked as its own. The trunk guard takes it with `exact`, so that the
 * hooks follow the program when it moves; landings-are-markers reads history, written by earlier programs, without.
 */
export function rewritesHooks(ctx: Context, sha: string, files: { status: string; path: string }[], exact = true): boolean {
  if (ctx.sibling || !files.length) return false
  const dir = `${ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""}${HOOKS_DIR}/`
  if (!files.every((f) => f.path.startsWith(dir) && (f.status === "M" || f.status === "A"))) return false
  const project = exact ? projectCommand(ctx) : null
  return files.every((f) => {
    const name = f.path.slice(dir.length)
    const r = runGit(ctx.root, ["show", `${sha}:${f.path}`])
    if (!r.ok) return false
    if (!exact) return r.out.includes(MARK) || r.out.includes(DELEGATE_MARK)
    const want = name === GUARD_HOOK
      ? projectGuardHook(ctx)
      : name === PUSH_HOOK
      ? pushHook(project!.command, { launcher: project!.launcher, committed: project!.committed })
      : delegateHook(name)
    return r.out.trimEnd() === want.trimEnd() // git output without its last newline
  })
}

/** What landings-are-markers takes directly on a guarded trunk: a commit that only switches the guard, only rewrites Naima's hooks, or only sets plugin options with naima plugin set. */
export const takenByGuard = (ctx: Context, sha: string, files: { status: string; path: string }[]): boolean =>
  switchesGuard(ctx, sha, files) || rewritesHooks(ctx, sha, files, false) || setsOptions(ctx, sha, files)

/**
 * Whether a commit is one naima plugin set made on the trunk (its Naima-Command: plugin trailer): naima.json alone changed,
 * and in it only the options of plugins. Setting one option is one command (core/cli.ts); turning a plugin on or off, its
 * source, the lock and everything else in the file still land from an item's branch.
 */
export function setsOptions(ctx: Context, sha: string, files: { status: string; path: string }[]): boolean {
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  const config = `${data}${DATA_FILE}`
  if (files.length !== 1 || files[0]!.path !== config || files[0]!.status !== "M") return false
  const cli = (gitOrNull(ctx.trackerGit, "log", "-1", `--format=%(trailers:key=${CLI_TRAILER},valueonly)`, sha) ?? "").trim()
  if (cli !== "plugin") return false
  const read = (rev: string): Record<string, unknown> | null => {
    const text = textsAt(ctx.trackerGit, [`${rev}:${config}`])[0]
    try {
      const v: unknown = text != null ? JSON.parse(text) : null
      return typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : null
    } catch {
      return null
    }
  }
  const before = read(`${sha}^`), after = read(sha)
  if (!before || !after) return false
  const table = (raw: Record<string, unknown>): Record<string, unknown> => (raw["plugins"] as Record<string, unknown> | undefined) ?? {}
  // An entry added or removed holds options alone, and some (plugin set refuses an opt-in plugin that is off, whose mere
  // presence would turn it on): never an empty one, nor one that names a source or switches a plugin.
  const onlyOptions = (entry: unknown): boolean => {
    const e = (entry ?? {}) as Record<string, unknown>
    const o = e["options"]
    return Object.keys(e).length === 1 && typeof o === "object" && o !== null && Object.keys(o).length > 0
  }
  const [was, now] = [table(before), table(after)]
  for (const name of new Set([...Object.keys(was), ...Object.keys(now)])) {
    if (name in was && name in now) continue
    if (!onlyOptions(was[name] ?? now[name])) return false
  }
  // The file with every plugin's options taken out, and the entries that held options alone dropped: what must not change.
  const strip = (raw: Record<string, unknown>): unknown => {
    const plugins: Record<string, unknown> = {}
    for (const [name, entry] of Object.entries(table(raw))) {
      const { options: _o, ...rest } = (entry ?? {}) as Record<string, unknown>
      if (name in was && name in now) plugins[name] = rest
    }
    const { plugins: _p, ...others } = raw
    return { ...others, plugins }
  }
  return isDeepStrictEqual(strip(before), strip(after))
}

/** Whether a commit only switches the guard: naima.json changed in `trunkGuard` alone, and the hook added or removed. */
export function switchesGuard(ctx: Context, sha: string, files: { status: string; path: string }[]): boolean {
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  const config = `${data}${DATA_FILE}`
  if (!files.some((f) => f.path === config && f.status === "M")) return false
  const hooks = [GUARD_HOOK, PUSH_HOOK].map((h) => `${data}${HOOKS_DIR}/${h}`)
  if (!files.every((f) => f.path === config || hooks.includes(f.path))) return false
  const read = (rev: string): Record<string, unknown> | null => {
    const text = textsAt(ctx.trackerGit, [`${rev}:${config}`])[0]
    try {
      return text != null ? (JSON.parse(text) as Record<string, unknown>) : null
    } catch {
      return null
    }
  }
  const strip = (raw: Record<string, unknown> | null): unknown => {
    if (!raw) return null
    const plugins = { ...(raw["plugins"] as Record<string, unknown> | undefined) }
    const entry = { ...(plugins[PLUGIN_KEY] as Record<string, unknown> | undefined) }
    const options = { ...(entry["options"] as Record<string, unknown> | undefined) }
    delete options[GUARD_OPTION]
    const keptEntry = Object.keys(options).length ? { ...entry, options } : (({ options: _o, ...rest }) => rest)(entry)
    if (Object.keys(keptEntry).length) plugins[PLUGIN_KEY] = keptEntry
    else delete plugins[PLUGIN_KEY]
    return { ...raw, plugins }
  }
  const option = (raw: Record<string, unknown>): unknown =>
    ((((raw["plugins"] as Record<string, unknown> | undefined)?.[PLUGIN_KEY] as Record<string, unknown> | undefined)?.["options"]) as
      | Record<string, unknown>
      | undefined)?.[GUARD_OPTION] ?? true
  const before = read(`${sha}^`), after = read(sha)
  return !!before && !!after && option(before) !== option(after) && isDeepStrictEqual(strip(before), strip(after))
}

/**
 * Whether the trunk takes `c` as the commit Naima's setup asked for (`Naima-Setup: <step>`, git.ts setupCommit): every
 * file it touches is in the tracker folder or one the setup writes (setupPaths), and the step is one that goes on the
 * trunk here — `install` adds the tracker, `migrate` (the installer's move of a copied program to a clone) and
 * `update` (an update of Naima, which writes the lock, the agents' files and the hooks) need no more.
 */
export function takesSetup(ctx: Context, c: Pick<Added, "sha" | "setup">, files: { status: string; path: string }[]): boolean {
  if (!(SETUP_STEPS as readonly string[]).includes(c.setup) || !files.length) return false
  const paths = setupPaths()
  if (!files.every((f) => f.path.startsWith(`${TRACKER_DIR}/`) || paths.has(f.path))) return false
  if (c.setup === "install") {
    return initsTracker(ctx, files) || files.some((f) => f.status === "A" && f.path === `${TRACKER_DIR}/${SIBLING_FILE}`)
  }
  return true
}

/** Why the tracker's trunk, in sibling mode, may not take `c` directly; null when it may. */
function trackerRefusal(repo: string, c: Added, upstream: string | null): string | null {
  if (c.reason || c.cli) return null
  if (c.parents.length >= 2) {
    if (isMarker(repo, c)) return null
    if (upstream && c.parents.slice(1).every((p) => isAncestor(repo, p, upstream))) return null // a pull's merge
    return "a merge that is not a landing marker"
  }
  return `a commit made by hand, without the ${CLI_TRAILER}: trailer of the commits Naima makes there: tracker files are written through naima commands, which commit them`
}

/**
 * Whether every file a commit changed is tracker data a naima command writes: in the data directory, outside rules,
 * waivers and naima.json, which still land from an item's branch. With the commit's Naima-Command: trailer, the
 * trunk takes it: naima set, close, note and the like commit their writes on the trunk so (core/cli.ts).
 */
function onlyTrackerData(ctx: Context, files: { status: string; path: string }[]): boolean {
  if (!files.length) return false
  const data = ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""
  const kept = [ctx.registry.types.get("rules")?.dir ?? "rules", WAIVERS].map((d) => `${data}${d}/`)
  return files.every(({ path }) => path.startsWith(data) && path !== `${data}${DATA_FILE}` && !kept.some((k) => path.startsWith(k)))
}

/** Why the trunk may not take `c` directly, after `prev`; null when it may. */
function refusal(ctx: Context, c: Added, prev: Added | undefined, upstream: string | null): string | null {
  const root = ctx.root
  if (c.reason) return null
  if (c.parents.length >= 2) {
    if (isMarker(root, c)) return null
    if (upstream && c.parents.slice(1).every((p) => isAncestor(root, p, upstream))) return null // a pull's merge
    return c.parents.length > 2 ? "a merge of several branches, not a landing marker" : "a merge that is not a landing marker"
  }
  const files = filesOf(root, c.sha)
  if (c.setup && takesSetup(ctx, c, files)) return null
  if (ctx.sibling) {
    // The code's side of a tracker kept apart: only init's commit of the tracker folder goes straight on it.
    if (files.length && files.every((f) => f.path.startsWith(`${TRACKER_DIR}/`))) return null
    return "a commit made on the trunk by hand"
  }
  if (c.cli && onlyTrackerData(ctx, files)) return null
  if (
    initsTracker(ctx, files) || onlyAddsTrackerData(ctx, c.sha, files) || onlyClosesItems(ctx, c.sha, files) || switchesGuard(ctx, c.sha, files) ||
    rewritesHooks(ctx, c.sha, files) || setsOptions(ctx, c.sha, files)
  ) return null
  if (prev && prev.parents.length === 2 && prev.closes.length && recordsMarker(ctx, c.sha, files, { sha: prev.sha, closes: prev.closes })) return null
  return "a commit made on the trunk that does more than add to the tracker data"
}

/**
 * Why the trunk may not move from `old` to `next`, in one line; null when it may. A ref created or deleted, a
 * rewind, and a tip the upstream (origin's branch of the same name) holds pass; otherwise every commit the move adds
 * to the first-parent line must be one the trunk takes directly.
 */
export function trunkRefusal(ctx: Context, old: string, next: string, side: "code" | "tracker" = "code"): string | null {
  const tracker = side === "tracker"
  const root = tracker ? ctx.trackerGit : ctx.root
  const main = tracker ? (trunk(root) ?? guardedTrunk(root)) : guardedTrunk(root)
  if (ZERO.test(old) || ZERO.test(next) || old === next) return null
  if (isAncestor(root, next, old)) return null
  const up = `refs/remotes/origin/${main}`
  const upstream = gitOrNull(root, "rev-parse", "--verify", "--quiet", up) !== null ? up : null
  if (upstream && isAncestor(root, next, upstream)) return null
  const added = commitsOf(root, ["--first-parent", "--reverse", next, `^${old}`])
  let prev: Added | undefined = commitsOf(root, ["-1", old])[0]
  for (const c of added) {
    // A line's work reaches the trunk only when its line lands: no hand merge, marker-shaped or with a reason, brings it.
    const leaks = tracker || ctx.sibling ? [] : lineWorkIn(root, c.sha, prev?.sha)
    if (leaks.length) {
      return `${main} may not take ${c.sha.slice(0, 12)} "${c.subject}": it carries the work of ${leaks.map(unlanded).join(" and ")}. ` +
        `A line's work reaches the trunk only when the line lands, with naima land line/<gate>, and an abandoned line's never: ` +
        `land the branch on its line instead (naima land, from the main checkout); nothing lets it through by hand short of naima guard off`
    }
    const why = tracker ? trackerRefusal(root, c, upstream) : refusal(ctx, c, prev, upstream)
    if (why && tracker) {
      return `the tracker's ${main} may not take ${
        c.sha.slice(0, 12)
      } "${c.subject}": ${why}. The trunk stays where it was: make the change with the naima command for it, ` +
        `or on an item's branch, and land it; only the owner lets a commit through by hand, with a ${TRUNK_REASON}: <why> trailer`
    }
    if (why) {
      return `${main} may not take ${c.sha.slice(0, 12)} "${c.subject}": ${why}. Open an item (naima open <item>), commit the change in its worktree, ` +
        `and land it with naima land; only the owner lets a commit through by hand, with a ${TRUNK_REASON}: <why> trailer (naima guard off turns the guard off)`
    }
    prev = c
  }
  return null
}

/**
 * Whether a commit is a landing on a development line: a marker naming the items it fixes (`Fixes:`), the trunk commit it
 * syncs (`Sync:`) or the items whose fixed mark it withdraws (`Unfixes:`).
 */
export function isLineMarker(root: string, sha: string): boolean {
  const c = commitsOf(root, ["-1", sha])[0]
  if (!c || c.parents.length !== 2) return false
  const trailers =
    gitOrNull(root, "log", "-1", `--format=%(trailers:key=${FIXES},valueonly)%(trailers:key=${SYNC},valueonly)%(trailers:key=${UNFIXES},valueonly)`, sha) ?? ""
  return !!trailers.trim() && isMarker(root, { ...c, closes: ["line"] })
}

/**
 * Whether a commit is the sweep's housekeeping on a line: made by a Naima command (its `Naima-Command:` trailer), with
 * one parent, and only removing claim files, as `naima stale --write` drops a claim whose branch is gone.
 */
function removesOnlyClaims(ctx: Context, c: Added): boolean {
  if (!c.cli || c.parents.length !== 1) return false
  const files = filesOf(ctx.root, c.sha)
  const claims = `${ctx.trackerPrefix ? `${ctx.trackerPrefix}/` : ""}claims/`
  return files.length > 0 && files.every((f) => f.status === "D" && f.path.startsWith(claims))
}

/** Why the line `branch` may not move from `old` to `next`, in one line; null when it may: a creation, a deletion, a rewind, or only landings. */
export function lineRefusal(ctx: Context, branch: string, old: string, next: string): string | null {
  if (ZERO.test(old) || ZERO.test(next) || old === next || isAncestor(ctx.root, next, old)) return null
  for (const c of commitsOf(ctx.root, ["--first-parent", "--reverse", next, `^${old}`])) {
    if (c.reason || isLineMarker(ctx.root, c.sha) || removesOnlyClaims(ctx, c)) continue
    return `${branch} may not take ${
      c.sha.slice(0, 12)
    } "${c.subject}": a development line takes only landings — open an item from the line (naima open <item>), ` +
      `land it with naima land, and bring the trunk in with naima line sync; only the owner lets a commit through by hand, with a ${TRUNK_REASON}: <why> trailer`
  }
  return null
}

// ── the commands ─────────────────────────────────────────────────────────────

export const guardCheckCommand: Command = {
  name: "guard-check",
  says: "what the trunk guard's git hook runs when the trunk is about to move: exit 0 when it may, else one line saying why not and what to do",
  enforces:
    "a commit, merge or fast-forward of the trunk made by hand is refused unless every commit it adds to the first-parent line is a landing marker, the record land makes, a commit that only adds to the tracker data (a claim may also be rewritten or removed) or only closes items, naima init's commit, one that only switches the guard, one that only rewrites Naima's hooks to the text the running program writes, a commit Naima's setup asks for (a Naima-Setup: trailer: the install, the migration of a copied program, the update that brings the guard in) touching only the tracker folder and the files a setup writes, or one with a Trunk-reason: trailer; a tip the upstream holds, a rewind, a ref created or deleted pass; a commit that brings the work of a development line that has not landed, or of an abandoned one, is refused whatever its trailers",
  usage: "guard-check [--tracker | --line <line>] <old> <new>",
  examples: ["guard-check 0123abc 4567def", "guard-check --tracker 0123abc 4567def", "guard-check --line line/release-1.2 0123abc 4567def"],
  options: [
    { name: "--tracker", says: "the move is of the tracker's trunk, in sibling mode: it takes the commits Naima makes there and landing markers" },
    { name: "--line", says: "the move is of a development line, line/<gate>: it takes only landings (Fixes: or Sync: markers)" },
  ],
  hook: true,
  run(args, ctx) {
    const p = parse(args, { tracker: { type: "boolean" }, line: { type: "string" } })
    const [old, next, ...rest] = p.positionals
    if (!old || !next || rest.length) throw usageError(this)
    const line = str(p, "line")
    const why = line ? lineRefusal(ctx, line, old, next) : trunkRefusal(ctx, old, next, bool(p, "tracker") ? "tracker" : "code")
    if (!why) return 0
    ctx.err(`naima: ${why}`)
    explain(ctx, "trunk-guard")
    return 1
  },
}

/** Set or clear the option in naima.json, as the next load reads it. */
function recordGuard(ctx: Context, on: boolean): void {
  const file = join(ctx.trackerRoot, DATA_FILE)
  const raw = JSON.parse(readFileSync(file, "utf8")) as Record<string, unknown>
  const plugins = { ...(raw["plugins"] as Record<string, unknown> | undefined) }
  const entry = { ...(plugins[PLUGIN_KEY] as Record<string, unknown> | undefined) }
  const options = { ...(entry["options"] as Record<string, unknown> | undefined) }
  if (on) delete options[GUARD_OPTION]
  else options[GUARD_OPTION] = false
  if (Object.keys(options).length) entry["options"] = options
  else delete entry["options"]
  if (Object.keys(entry).length) plugins[PLUGIN_KEY] = entry
  else delete plugins[PLUGIN_KEY]
  const next: Record<string, unknown> = { ...raw, plugins }
  if (!Object.keys(plugins).length) delete next["plugins"]
  writeJson(file, next)
}

export const guardCommand = (on: boolean): Command => ({
  name: "guard",
  says:
    "the trunk guard: whether it is on and runs in this clone; off turns it off for the project (recorded in naima.json, the hook removed), on turns it back on; server, on the owner's word, makes a GitHub ruleset that lets only the repository's admins push the trunk (with gh, else it says the request and the web page; --print only says them)",
  enforces:
    "while on, the git hook refuses a commit, merge or fast-forward of the trunk made by hand (naima guard-check says what passes); off is the owner's choice, recorded, and update does not put the hook back",
  usage: "guard [status] | guard on | guard off | guard server [--print]",
  examples: ["guard", "guard off", "guard on", "guard server", "guard server --print"],
  options: [{ name: "--print", says: "with server: say the ruleset, the gh and curl requests and the web page, and send nothing to GitHub" }],
  run(args, ctx) {
    const p = parse(args, { print: { type: "boolean" } })
    const [sub = "status", ...rest] = p.positionals
    if (rest.length) throw usageError(this)
    const config = posixRelative(ctx.root, join(ctx.trackerRoot, DATA_FILE))
    const hook = posixRelative(ctx.root, hookFile(ctx))
    const main = guardedTrunk(ctx.root)
    if (sub === "server") return guardServer(ctx, main, bool(p, "print"))
    if (bool(p, "print")) throw usageError(this)
    if (sub === "status") {
      if (!on) ctx.out(`the trunk guard is off (${config}: ${GUARD_OPTION} false): commits on ${main} are not refused — naima guard on turns it on`)
      else if (guardRuns(ctx)) {
        ctx.out(`the trunk guard is on and runs in this clone: ${main} takes landings and the tracker's own commits only`)
        const server = serverHintOf(ctx.root, main)
        if (server) ctx.out(server)
      } else {
        ctx.out(
          `the trunk guard is on, and does not run in this clone: ${
            hasGuard(ctx) ? `core.hooksPath does not name ${hooksPathOf(ctx)}` : `${hook} is missing`
          } — naima update puts it in place`,
        )
      }
      return 0
    }
    if (sub === "off") {
      recordGuard(ctx, false)
      rmSync(hookFile(ctx), { force: true })
      rmSync(pushHookFile(ctx), { force: true })
      writeDelegates(ctx.trackerRoot) // the clone's own reference-transaction and pre-push hooks keep running
      ctx.out(
        `the trunk guard is off: commits on ${main} made by hand are not refused, landings-are-markers asks only from the first landing marker, and the landing rule is not shipped. ` +
          `Commit ${config} and the removed ${hook}; naima guard on turns it back on`,
      )
      return 0
    }
    if (sub === "on") {
      recordGuard(ctx, true)
      for (const line of installGuard(ctx)) ctx.out(line)
      ctx.out(`the trunk guard is on: commit ${config} and ${hook} together, which the guard lets through`)
      return 0
    }
    throw usageError(this)
  },
})

/**
 * The commit from which landings-are-markers asks, by the guard: the newest commit of the trunk's first-parent line
 * whose tree has the hook while its first parent's has not, when the trunk's tip still has it; -1 otherwise.
 */
export function guardedFrom(ctx: Context, repo: string, line: readonly { sha: string; parents: string[] }[]): number {
  if (!line.length) return -1
  const path = [ctx.trackerPrefix, HOOKS_DIR, GUARD_HOOK].filter(Boolean).join("/")
  const r = runGit(repo, ["cat-file", "--batch-check=%(objecttype)"], { input: line.map((c) => `${c.sha}:${path}`).join("\n") + "\n" })
  if (!r.ok) return -1
  const has = r.out.split("\n").map((l) => l.trim() === "blob")
  if (!has[line.length - 1]) return -1
  for (let i = line.length - 1; i >= 0; i--) if (has[i] && !has[i - 1]) return i
  return -1
}
