// Who is working on what, and where each session left off — without any
// session ever writing a file another session writes.
//
//   <data>/claims/<uuid>.json        one per branch that claims work: its items, shared
//   <data>/passes/<date>-<uuid>.md   one per session note
//
// Both are written on the writer's own branch, never staged, never committed
// by the tool. The collections are recombined at read time from every branch.

import { randomBytes, randomUUID } from "node:crypto"
import { mkdirSync, unlinkSync } from "node:fs"
import { dirname, join } from "node:path"
import {
  allRefNames,
  appliesTo,
  beforeTextWrite,
  bool,
  type BranchFile,
  type Check,
  CHECKPOINTS,
  cloneIntoNewWorktree,
  CODE_TRAILER,
  type Command,
  commitOn,
  commitTrackerPaths,
  type Context,
  CONTRACT,
  currentBranch,
  ensureCommand,
  type Explanation,
  fieldValue,
  fieldValues,
  filesAt,
  type Finding,
  findPrivate,
  firstCommit,
  gitOrNull,
  gitReadScopeSync,
  guardPrivate,
  isAncestor,
  isClone,
  isGitRepo,
  isOpen,
  type Item,
  label,
  mustGit,
  pairedBranch,
  parse,
  type Plugin,
  positiveInt,
  posixRelative,
  privateContext,
  readAcrossBranches,
  readReadme,
  readText,
  rendered,
  runGit,
  sessionLine,
  setupPaths,
  short,
  str,
  type SummarySection,
  today,
  TRACKER_TRAILER,
  trackerOf,
  trackerPath,
  trailerHookCurrent,
  trunk,
  usageError,
  worktrees,
  writeFileAtomic,
  type WriteHook,
  writeJson,
} from "../../core/api.ts"
import {
  ahead,
  exists,
  home,
  keepSubmoduleCommits,
  MAX_WORKERS,
  plural,
  type Policy,
  policyFindings,
  preparingFindings,
  readPolicy,
  SEGMENT,
  SEGMENT_SAYS,
  workerBoundReason,
  worktreesDir,
  writeThroughGit,
} from "./worktrees.ts"
import { claimsUiView, notesUiView } from "./ui.ts"
import { readyUiView, workerCostUiView, workerDiffUiView } from "./workers-ui.ts"
import { readChangesAhead, readStaleAfter, staleCommand, type StaleData, staleData, staleSection } from "./stale.ts"
import { applyPlan, planSweep, type SweepInputs, type SweepItem, sweepLines, type SweepResult } from "./sweep.ts"
import { changeNotesCheck, changesCommand } from "./changes.ts"
import { checkpointCommand } from "./checkpoint.ts"
import { heavyChecksCommand, heavyChecksSection } from "./heavy-checks.ts"
import { checkPlanCommand, checkPlanJob, checkPlanSection } from "./check-plan.ts"
import { checkpointCodeLanding, landingChecksExist, readCheckpointCode } from "./checkpoint-code.ts"
import { formattedLanding, readFormatCheck } from "./formatted.ts"
import { idOf, land, landingCheckCommand, landingReportsPoint, landingsAreMarkers, landingsPaired } from "./land.ts"
import { claimsReports, claimsReportsPoint } from "./claims-reports.ts"
import { handoverCommand, handoverSection, readHandoverOptions } from "./handover.ts"
import { pushCheckCommand } from "./messages.ts"
import { carryCommand } from "./carry.ts"
import { fixCommand } from "./fix.ts"
import { guardCheckCommand, guardCommand, guardedFrom, guardOffSection, guardSetup, readTrunkGuard, takenByGuard } from "./guard.ts"
import {
  diaryCheck,
  diaryCommand,
  diaryUiView,
  diaryView,
  eventCommand,
  EVENTS,
  frontLines,
  readDiaryPerDay,
  timelineUiView,
  timelineView,
} from "./timeline.ts"
import { recoverCommand } from "./recover.ts"
import { dropBranchRemote, pruneRemote } from "./remote-branches.ts"
import { readyLines, readyNow, readySection, readyWorkWaiting, workerLimitSection } from "./ready.ts"
import {
  baseOf,
  chosenLine,
  gateOfLine,
  goalBefore,
  goalOrderPoint,
  type Line,
  lineBranch,
  lineCommand,
  lineFacts,
  lineOf,
  linesSection,
  linesUiView,
  linesView,
  onLine,
  openLines,
} from "./lines.ts"
import { bringUp, fetchShared, landShared, shareClaim, SHARED_REMOTE, sharedRemote } from "./shared.ts"
import { atRiskSection } from "./at-risk.ts"
import { trunkOnlyTracker } from "./trunk-only.ts"

export { type NextStep, type StaleData, type StaleEntry } from "./stale.ts"
export { type Timeline, type TimelineEvent, timelineOf } from "./timeline.ts"
export { claimedInHistory, CLOSES, type Landing, type LandingReport, landingReportsPoint, markerMessage, moveTrunk, STALE_PROOFS } from "./land.ts"

export { GUARD_HOOK, guardHook, installGuard, TRUNK_REASON, trunkRefusal } from "./guard.ts"

export const CLAIMS = "claims"

/** The first segment of a branch `open` makes when neither `--as` nor the option `who` says: worker/<what>. */
const DEFAULT_WHO = "worker"

export const PASSES = "passes"

export interface ClaimEntry {
  id: string
  ref: string
  title: string
}

/** What a branch's worker is doing now, posted with `claim --step`: the coordinator reads it without a commit. */
export interface Step {
  what: string
  /** The instant it was posted, ISO 8601. */
  since: string
}

export interface Claim {
  branch: string
  claimedAt: string
  note?: string
  step?: Step
  /** The branch is being prepared to enter the trunk: it is told when the trunk moves under it. */
  preparing?: true
  /** Its worker ended at its context bound (claim --at-bound), its state in the items' notes: a fresh worker continues. */
  atBound?: string
  items: ClaimEntry[]
  file: string
  /** The ref it was read from; this worktree's branch when `local`. */
  ref: string
  local: boolean
}

export interface Pass {
  file: string
  date: string
  at: string
  branch: string
  /** The acknowledgement line it was written with (`pass --ack`), recorded as it was valid then — a rule change later never invalidates it. */
  ack?: string
  body: string
  local: boolean
}

/**
 * The day acknowledgement lines shipped: a note dated this day or earlier is
 * grandfathered, the way a closed item on the day `commits` shipped is
 * (`trackers`' `commitsRequiredFrom`) — `sessionNoteAck` holds only a note
 * dated strictly after it.
 */
export const ACK_REQUIRED_FROM = "2026-10-02"

/** A coordination directory, from the project root, with forward slashes: it is also a path in git. */
const rel = (ctx: Context, dir: string): string => `${ctx.trackerDir}/${dir}`
/** A coordination directory as git names it in the tracker's repository. */
const inGit = (ctx: Context, dir: string): string => trackerPath(ctx.trackerPrefix, dir)

function parseClaim(f: BranchFile): Claim | null {
  try {
    const c = JSON.parse(f.text) as Partial<Claim>
    if (!Array.isArray(c.items)) return null
    const items = c.items.filter((e): e is ClaimEntry => typeof e?.id === "string")
    return {
      branch: c.branch ?? f.ref,
      claimedAt: c.claimedAt ?? "",
      ...(c.note ? { note: c.note } : {}),
      ...(typeof c.step?.what === "string" && typeof c.step.since === "string" ? { step: { what: c.step.what, since: c.step.since } } : {}),
      ...(c.preparing === true ? { preparing: true as const } : {}),
      ...(typeof c.atBound === "string" ? { atBound: c.atBound } : {}),
      items,
      file: f.name,
      ref: f.ref,
      local: f.local,
    }
  } catch {
    return null // an unreadable claim is one row missing, never a broken listing
  }
}

/** The branch a claim file records, read without trusting the rest of it. */
function claimBranch(f: BranchFile): string | undefined {
  try {
    const branch = (JSON.parse(f.text) as { branch?: unknown }).branch
    return typeof branch === "string" ? branch : undefined
  } catch {
    return undefined
  }
}

export function readClaims(ctx: Context): Claim[] {
  const all = readAcrossBranches(ctx.trackerGit, inGit(ctx, CLAIMS), ".json", { owner: claimBranch })
    .map(parseClaim)
    .filter((c): c is Claim => c !== null)
  return followRenames(ctx, all)
}

/**
 * A claim follows a branch renamed by hand (git branch -m): the file a worker branch carries names a branch that no ref
 * holds any more, and no other claim speaks for the branch it stands on, so the claim is that branch's. A claim on the
 * trunk or on a line, whose branch is gone, is an orphan and stays one.
 */
function followRenames(ctx: Context, claims: Claim[]): Claim[] {
  if (!claims.length) return claims
  const alive = allRefNames(ctx.trackerGit)
  const main = trunk(ctx.trackerGit)
  const named = new Set(claims.map((c) => c.branch))
  return claims.map((c) => {
    if (c.ref === c.branch || alive.has(c.branch) || named.has(c.ref) || c.ref === main || onTrunk(ctx, c.ref)) return c
    if (!alive.has(c.ref)) return c
    named.add(c.ref)
    return { ...c, branch: c.ref }
  })
}

const FRONT = /^---\n([\s\S]*?)\n---\n/

function parsePass(f: BranchFile): Pass | null {
  const m = f.text.match(FRONT)
  if (!m?.[1]) return null
  const field = (k: string) => m[1]?.match(new RegExp(`^${k}:\\s*(.+)$`, "m"))?.[1]?.trim() ?? ""
  const date = field("date")
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null
  const ack = field("ack")
  return {
    file: f.name,
    date,
    at: field("at"),
    branch: field("branch") || f.ref,
    ...(ack ? { ack } : {}),
    body: f.text.slice(m[0].length).trim(),
    local: f.local,
  }
}

/** Every session note on every branch, newest first by instant. */
export function readPasses(ctx: Context): Pass[] {
  const key = (p: Pass) => p.at || p.date
  return readAcrossBranches(ctx.trackerGit, inGit(ctx, PASSES), ".md")
    .map(parsePass)
    .filter((p): p is Pass => p !== null)
    .sort((a, b) => (key(a) < key(b) ? 1 : key(a) > key(b) ? -1 : a.file < b.file ? 1 : -1))
}

/**
 * The acknowledgement phrases `pass --ack` must see, agents-audience rules
 * first, must before should — read generically through the registry, by
 * field name, since plugins never import each other: whichever plugin (the
 * rules plugin, in this project) declares `ack`, `audience` and `strength`
 * on a type, and sets an item of it to `status: active`.
 */
function expectedAcks(ctx: Context): string[] {
  const ack = ctx.registry.fields.get("ack")
  if (!ack) return []
  const audience = ctx.registry.fields.get("audience")
  const strength = ctx.registry.fields.get("strength")
  const rank = (i: (typeof ctx.repo.items)[number]) => {
    const s = strength ? fieldValue(i, strength) : undefined
    return s === "must" ? 0 : s === "should" ? 1 : 2
  }
  return ctx.repo.items
    .filter((i) => i.meta.status === "active" && appliesTo(ack, i.type))
    .filter((i) => {
      if (!audience) return true
      const a = fieldValue(i, audience)
      return a === "agents" || a === "everyone" || a === undefined
    })
    .sort((a, b) => rank(a) - rank(b))
    .map((i) => fieldValue(i, ack))
    .filter((v): v is string => typeof v === "string" && v.length > 0)
}

function writeClaim(ctx: Context, claim: Claim): string {
  const dir = join(ctx.trackerRoot, CLAIMS)
  mkdirSync(dir, { recursive: true })
  const { file, ref: _ref, local: _local, ...body } = claim
  writeJson(join(dir, file), body)
  return join(rel(ctx, CLAIMS), file)
}

/** This branch's claim: the one on this worktree's disk, else one another ref carries for it. */
function myClaim(ctx: Context, branch: string, all: Claim[] = readClaims(ctx)): Claim | undefined {
  return all.find((c) => c.local && c.branch === branch) ?? all.find((c) => c.branch === branch)
}

/**
 * A new claim for this branch. When the branch committed a claim file and has
 * since deleted it (every item released, the deletion not yet committed), the
 * same file is written again rather than a second one beside it.
 */
function freshClaim(ctx: Context, branch: string): Claim {
  const committed = filesAt(ctx.trackerGit, "HEAD", inGit(ctx, CLAIMS), ".json").map(parseClaim).find((c) => c?.branch === branch)
  return { branch, claimedAt: today(ctx), items: [], file: committed?.file ?? `${randomUUID()}.json`, ref: branch, local: true }
}

/** Whether `branch` is the trunk, of the project or, in sibling mode, of the tracker: no claim belongs there. */
const onTrunk = (ctx: Context, branch: string): boolean => branch === trunk(ctx.root) || branch === trunk(ctx.trackerGit) || gateOfLine(branch) !== null

/** A claim that holds nothing: no item. */
const empty = (c: Claim): boolean => !c.items.length

const claimCommand: Command = {
  name: "claim",
  says: "record that this branch is working on items (writes one file on this branch)",
  enforces:
    "a claim belongs to a branch, never to a detached HEAD nor to the trunk, and is one file on that branch; it never locks anything: several branches may claim one item",
  usage: 'claim <item>... [--note "why"] [--step "what I am doing now"] [--preparing | --not-preparing] | claim --at-bound',
  options: [
    { name: "--note", says: "why this branch holds the items; replaces the previous note" },
    {
      name: "--step",
      says:
        "what the branch's worker is doing now, recorded with the instant it was posted and replacing the previous step; naima claims and naima summary show it, and how long ago it was posted; items are optional once the branch holds a claim",
    },
    {
      name: "--preparing",
      says:
        "mark the branch as being prepared to enter the trunk: from then on naima check notes every commit the trunk takes that the branch lacks, and every one committed on the trunk directly; items are optional",
    },
    { name: "--not-preparing", says: "drop the mark" },
    {
      name: "--at-bound",
      says:
        "the worker ends at its context bound (the turn-end hook said so): refused while the worktree holds work not committed or an item it claims has no note from this branch today; records the end on the claim, which naima claims shows the coordinator, to continue with a fresh worker from the items' notes; a later claim --step clears it",
    },
  ],
  examples: [
    'claim export-drops export-keeps --note "alpha channel in the exporter"',
    "claim --preparing",
    'claim --step "running the gates"',
  ],
  run(args, ctx) {
    const p = parse(args, {
      note: { type: "string" },
      step: { type: "string" },
      preparing: { type: "boolean" },
      "not-preparing": { type: "boolean" },
      "at-bound": { type: "boolean" },
    })
    if (bool(p, "at-bound")) {
      if (p.positionals.length || str(p, "step") !== undefined || bool(p, "preparing") || bool(p, "not-preparing")) throw usageError(this)
      return endAtBound(ctx)
    }
    const preparing = bool(p, "preparing") ? true : bool(p, "not-preparing") ? false : undefined
    if (bool(p, "preparing") && bool(p, "not-preparing")) throw usageError(this)
    const step = str(p, "step")?.trim()
    if (step === "") throw new Error('claim --step needs what the branch is doing now: --step "<what>"')
    if (!p.positionals.length && preparing === undefined && step === undefined) throw usageError(this)
    const items = p.positionals.map((r) => ctx.repo.resolve(r))
    const branch = currentBranch(ctx.root)
    if (branch === "HEAD") throw new Error("HEAD is detached: a claim belongs to a branch — git switch -c <branch>, then claim")
    if (onTrunk(ctx, branch)) {
      throw new Error(
        `${branch} is ${
          gateOfLine(branch) ? "a development line" : "the trunk"
        }: a claim belongs to an item's branch, never to the trunk or a line, where every merge would carry it — naima open <item> makes the branch and its claim`,
      )
    }
    const all = readClaims(ctx)
    const held = myClaim(ctx, branch, all)
    if (!held && !items.length) throw new Error(`${branch} holds no claim: claim its items first (naima claim <item>...)`)
    const mine = held ?? freshClaim(ctx, branch)
    const note = str(p, "note")
    if (note) mine.note = note
    if (step) {
      mine.step = { what: step, since: ctx.now().toISOString() }
      delete mine.atBound
      ctx.out(`${branch} is now: ${step}`)
    }
    if (preparing === true) mine.preparing = true
    if (preparing === false) delete mine.preparing
    if (preparing !== undefined) ctx.out(`${branch} is ${preparing ? "" : "no longer "}being prepared to enter the trunk`)
    if (preparing === false && !items.length && empty(mine) && mine.local) {
      unlinkSync(join(ctx.trackerRoot, CLAIMS, mine.file))
      ctx.out(`removed ${join(rel(ctx, CLAIMS), mine.file)}, which held only the mark — commit the deletion ${commitOn(ctx.root)}`)
      return 0
    }
    for (const item of items) {
      if (mine.items.some((e) => e.id === item.meta.id)) {
        ctx.out(`already claimed on ${branch}: ${label(item)}`)
        continue
      }
      const others = all.filter((c) => c.branch !== branch && c.items.some((e) => e.id === item.meta.id)).map((c) => c.branch)
      if (others.length) ctx.out(`note: also claimed by ${others.join(", ")} — allowed, and worth knowing`)
      mine.items.push({ id: item.meta.id, ref: label(item), title: item.meta.title })
      ctx.out(`claimed ${label(item)}`)
    }
    const written = writeClaim(ctx, mine)
    const remote = sharedRemote(ctx)
    if (remote && items.length) {
      // On a trunk several people share, a claim on items is pushed when made, so that another person's agents see it.
      shareClaim(
        ctx,
        remote,
        ctx.root,
        branch,
        join(ctx.trackerRoot, CLAIMS, mine.file),
        items.map((i) => ({ id: i.meta.id, ref: label(i) })),
        rel(ctx, CLAIMS),
      )
      return 0
    }
    ctx.out(`wrote ${written} — commit it ${commitOn(ctx.root)} with your work`)
    return 0
  },
}

/**
 * The worker ends at its context bound, with nothing in flight lost (develop/models/worker-bound/): every change is
 * committed, and each item it claims has a note from this branch today, its state for the fresh worker that continues.
 * Then the claim records the end, which the coordinator reads in naima claims.
 */
function endAtBound(ctx: Context): number {
  const branch = currentBranch(ctx.root)
  if (branch === "HEAD" || onTrunk(ctx, branch)) throw new Error(`claim --at-bound is a worker's, on its item's branch: ${branch} is not one`)
  const mine = myClaim(ctx, branch)
  if (!mine || !mine.local || empty(mine)) throw new Error(`${branch} holds no claim here: claim --at-bound marks the claim of the worker that ends`)
  const claims = `${rel(ctx, CLAIMS)}/`
  const pending = runGit(ctx.root, ["status", "--porcelain", "--untracked-files=all"]).out.split("\n").filter(Boolean)
    .map((l) => l.slice(3)).filter((f) => !f.startsWith(claims))
  if (pending.length) {
    throw new Error(
      `not ended: ${pending.length} change${pending.length === 1 ? " is" : "s are"} not committed (${pending.slice(0, 3).join(", ")}${
        pending.length > 3 ? ", …" : ""
      }). Finish the step in full and commit it, so that nothing in flight is lost, then run naima claim --at-bound again`,
    )
  }
  const heading = `### ${today(ctx)} — `
  const missing = mine.items.filter((e) => {
    const item = ctx.repo.byId.get(e.id)
    if (!item) return false // filed on the trunk after the branch was cut: its notes are not in this checkout
    return !readReadme(item).split("\n").some((l) => l.startsWith(heading) && l.endsWith(`, on ${branch}`))
  })
  if (missing.length) {
    throw new Error(
      `not ended: ${missing.map((e) => e.ref).join(", ")} ${missing.length === 1 ? "has" : "have"} no note from ${branch} today. ` +
        `Write your state into each: naima note <item> "<what is done and committed where, what is left, the next step>", commit it, then run naima claim --at-bound again`,
    )
  }
  mine.atBound = ctx.now().toISOString()
  mine.step = { what: "ended at its context bound: a fresh worker continues from the items' notes", since: mine.atBound }
  ctx.out(`${branch}: ended at its context bound; the coordinator continues ${mine.items.map((e) => e.ref).join(", ")} with a fresh worker`)
  ctx.out(`wrote ${writeClaim(ctx, mine)} — commit it ${commitOn(ctx.root)}, then end`)
  return 0
}

/**
 * The id of the item `ref` names, for releasing it: an item of this checkout; else, for an item filed on the trunk after
 * the branch was cut, one of the claim's entries by its id, ref or slug, or the item as the trunk has it.
 */
function claimedId(ctx: Context, entries: readonly ClaimEntry[], ref: string): string {
  try {
    return ctx.repo.resolve(ref).meta.id
  } catch (e) {
    const entry = entries.find((x) => x.id === ref || x.ref === ref || x.ref.split("/").pop() === ref)
    if (entry) return entry.id
    const main = trunk(ctx.trackerGit)
    if (!main) throw e
    try {
      return idOf(ctx, `refs/heads/${main}`, ref)
    } catch {
      throw e
    }
  }
}

const release: Command = {
  name: "release",
  says: "drop this branch's claim on items; the last one removes the file, unless the branch is being prepared (claim --preparing)",
  enforces: "only this branch's own claim is dropped, and only on items it holds; while the branch is being prepared, the emptied file is kept",
  usage: "release <item>... [--of <branch>]",
  options: [
    { name: "--of", says: "release the items from this branch's claim instead of the current branch's: a finished worker's claim, dropped from here" },
  ],
  examples: ["release export-drops", "release export-drops --of worker/export-alpha"],
  run(args, ctx) {
    const p = parse(args, { of: { type: "string" } })
    const refs = p.positionals
    if (!refs.length) throw usageError(this)
    // --of: a finished worker's claim, dropped from here (the owner's window does it); an emptied copy on this branch overrides the worker's.
    const branch = (p.values["of"] as string | undefined) ?? currentBranch(ctx.root)
    const mine = myClaim(ctx, branch)
    if (!mine) throw new Error(`nothing to release: ${branch} holds no claim here`)
    const ids = new Set(refs.map((r) => claimedId(ctx, mine.items, r)))
    const kept = mine.items.filter((e) => !ids.has(e.id))
    if (kept.length === mine.items.length) throw new Error(`none of ${refs.join(", ")} is claimed on ${branch}; nothing changed`)
    ctx.out(`released ${mine.items.length - kept.length} on ${branch}`)
    if (kept.length === 0 && mine.local && !mine.preparing) {
      unlinkSync(join(ctx.trackerRoot, CLAIMS, mine.file))
      ctx.out(`removed ${join(rel(ctx, CLAIMS), mine.file)} — commit the deletion ${commitOn(ctx.root)}`)
    } else {
      // A claim read from another ref cannot be deleted from here: an emptied copy on this branch overrides it.
      mine.items = kept
      ctx.out(`wrote ${writeClaim(ctx, mine)}`)
      if (!kept.length && mine.preparing) ctx.out(`kept, empty, while ${branch} is being prepared: naima claim --not-preparing removes it`)
    }
    return 0
  },
}

/** Who holds what, as `naima claims --json` prints it and the window's claims panel shows it. */
export interface ClaimsData {
  claims: {
    branch: string
    here: boolean
    local: boolean
    claimedAt: string
    note?: string
    /** What the branch's worker posted it is doing now, and when. */
    step?: Step
    /** Whole minutes since the claim's last sign of life: the later of its step's instant and its branch's last commit; only with a step. */
    quietFor?: number
    /** The last sign of life is more than `silentAfter` minutes old: the worker is possibly stuck. */
    silent?: true
    preparing?: true
    /** When its worker ended at its context bound: the coordinator continues the items with a fresh worker, from their notes. */
    atBound?: string
    /** Why the claim no longer stands for work in progress — its branch gone or merged into the trunk, or every item it claims closed — released by `naima prune --write`. */
    stale?: string
    /** The items it claims; `status` is the item's own, and `done` says it is no longer open (fixed, proven or closed), so a worker holding only done items is finished, not stuck. */
    items: (ClaimEntry & { status?: string; done?: boolean })[]
  }[]
  /** The items more than one branch claims — allowed, and worth knowing. */
  contested: { id: string; ref: string; branches: string[] }[]
  /** Minutes without a sign of life after which a claim with a step is flagged silent: the coordination option `silentAfter`. */
  silentAfter: number
  /** How many workers may work at once, the coordination option `maxWorkers`: the work-in-progress limit Home shows; absent when the caller does not know it. */
  maxWorkers?: number
}

const SILENT_AFTER = 15

/** The coordination option `silentAfter`: minutes without a sign of life before a claim is flagged possibly stuck. */
export function readSilentAfter(options: Record<string, unknown>): number {
  const v = options["silentAfter"] ?? SILENT_AFTER
  if (typeof v !== "number" || !Number.isInteger(v) || v < 1) {
    throw new Error(
      `coordination: option silentAfter must be a positive whole number, the minutes without a sign of life before a claim is flagged possibly stuck; got ${
        JSON.stringify(v)
      }`,
    )
  }
  return v
}

/** The local branches whose tip is `main` or one of its ancestors, in one git call. */
function branchesMergedInto(repo: string, main: string): Set<string> {
  return new Set(
    (gitOrNull(repo, "for-each-ref", "--format=%(refname:short)", "--merged", main, "refs/heads") ?? "").split("\n").map((l) => l.trim()).filter(Boolean),
  )
}

/** The committer date of each local branch's tip, ISO 8601, in one git call. */
function branchCommitDates(repo: string): Map<string, string> {
  const out = new Map<string, string>()
  for (const line of (gitOrNull(repo, "for-each-ref", "--format=%(refname:short)%09%(committerdate:iso-strict)", "refs/heads") ?? "").split("\n")) {
    const [name, date] = line.split("\t")
    if (name && date) out.set(name.trim(), date.trim())
  }
  return out
}

/** Whole minutes since a claim's last sign of life — the later of its step and its branch's last commit — or undefined without a step. */
function quietFor(ctx: Context, c: Claim, commitDates?: Map<string, string>): number | undefined {
  if (!c.step) return undefined
  const stepAt = Date.parse(c.step.since)
  const commit = commitDates ? commitDates.get(c.branch) : gitOrNull(ctx.root, "log", "-1", "--format=%cI", `refs/heads/${c.branch}`)
  const commitAt = commit ? Date.parse(commit) : NaN
  const last = Math.max(...[stepAt, commitAt].filter((t) => !Number.isNaN(t)))
  if (!Number.isFinite(last)) return undefined
  return Math.max(0, Math.floor((ctx.now().getTime() - last) / 60_000))
}

/** A claim's step and its age, said in a line: what `claims` and the summary print. */
const stepLine = (c: ClaimsData["claims"][number], posted: string): string =>
  c.atBound
    ? `its worker ended at its context bound (${c.atBound}): continue with a fresh worker from the items' notes and naima recover ${c.branch}`
    : c.step
    ? `now: ${c.step.what} (${posted}${c.quietFor ?? 0} min ago)${c.silent ? ` — silent for ${c.quietFor} min — possibly stuck` : ""}`
    : ""

/** An item no longer worked on: its status is a done one, or it sits in an archive type, where naima close moves it. */
const closed = (ctx: Context, id: string): boolean => {
  const item = ctx.repo.byId.get(id)
  return item !== undefined && (!isOpen(ctx, item) || ctx.registry.types.get(item.type)?.creatable === false)
}

/**
 * Why a claim no longer stands for work in progress, or undefined while it
 * does: its branch is gone; or merged into the trunk, which carries the claim
 * file the merge brought; or every item it claims is done or closed. A stale claim is
 * released by `naima prune --write`, run where its file is.
 */
export function staleReason(
  ctx: Context,
  c: Claim,
  main: string | null = trunk(ctx.trackerGit),
  alive: Set<string> = allRefNames(ctx.trackerGit),
  merged?: Set<string>,
): string | undefined {
  if (!alive.has(c.branch)) return "its branch is gone"
  if (main && c.branch === main) return `it names ${main}, the trunk, where no claim belongs`
  if (
    main && c.branch !== main && (merged ? merged.has(c.branch) : isAncestor(ctx.trackerGit, `refs/heads/${c.branch}`, main)) &&
    filesAt(ctx.trackerGit, main, inGit(ctx, CLAIMS), ".json").some((f) => f.name === c.file)
  ) return `its branch is merged into ${main}`
  if (c.items.length && c.items.every((e) => closed(ctx, e.id))) return "every item it claims is done or closed"
  return undefined
}

/** Every claim, recombined from every branch now — only `only`'s when given — and the items more than one holds. */
export function claimsData(ctx: Context, only?: string, silentAfter: number = SILENT_AFTER, maxWorkers?: number): ClaimsData {
  const here = currentBranch(ctx.root)
  const main = trunk(ctx.trackerGit)
  const alive = allRefNames(ctx.trackerGit)
  const claimsRead = readClaims(ctx).filter((c) => !only || c.branch === only)
  // Whether each claim's branch is merged and when its last commit was, asked of git once for all the branches: a
  // question for each claim is a process each, some 35 ms on Windows (bugs/windows-failed-tests-screen-s-cold-load).
  const merged = main && claimsRead.length > 1 ? branchesMergedInto(ctx.trackerGit, main) : undefined
  const commitDates = claimsRead.length > 1 ? branchCommitDates(ctx.trackerGit) : undefined
  const list = claimsRead.map((c) => ({ c, stale: staleReason(ctx, c, main, alive, merged) }))
  const holders = new Map<string, Set<string>>()
  for (const { c, stale } of list) if (!stale) { for (const e of c.items) holders.set(e.id, (holders.get(e.id) ?? new Set()).add(c.branch)) }
  return {
    claims: list.map(({ c, stale }) => {
      const quiet = stale ? undefined : quietFor(ctx, c, commitDates)
      return {
        ...(stale ? { stale } : {}),
        branch: c.branch,
        here: c.branch === here,
        local: c.local,
        claimedAt: c.claimedAt,
        ...(c.note ? { note: c.note } : {}),
        ...(c.step ? { step: c.step } : {}),
        ...(quiet !== undefined ? { quietFor: quiet } : {}),
        ...(quiet !== undefined && quiet > silentAfter && !c.atBound ? { silent: true as const } : {}),
        ...(c.preparing ? { preparing: true as const } : {}),
        ...(c.atBound ? { atBound: c.atBound } : {}),
        items: c.items.map((e) => {
          const item = ctx.repo.byId.get(e.id)
          return { ...e, ...(item ? { status: String(item.meta["status"]) } : {}), ...(closed(ctx, e.id) ? { done: true } : {}) }
        }),
      }
    }),
    contested: [...holders].filter(([, b]) => b.size > 1).map(([id, b]) => {
      const item = ctx.repo.byId.get(id)
      return { id, ref: item ? label(item) : id, branches: [...b] }
    }),
    silentAfter,
    ...(maxWorkers !== undefined ? { maxWorkers } : {}),
  }
}

const claimsCommand = (silentAfter: number, policy: Policy, sweeping: (ctx: Context) => void): Command => ({
  name: "claims",
  says:
    "who holds what, recombined from every branch, with what each branch's worker is doing now, and after them what other plugins report for the coordinator, such as the runs Naima watches",
  enforces:
    `it reads, and first sweeps the stale work as naima stale --write does (what nothing needs is dropped, the rest named); a claim whose last sign of life (its step, or its branch's last commit) is more than silentAfter minutes old (${silentAfter} here) is flagged possibly stuck; a stale claim (branch gone or merged into the trunk, or every item closed) is listed apart, at the end, and released by naima prune --write`,
  usage: "claims [--branch <b>] [--line <gate> | --trunk] [--json]",
  options: [
    { name: "--branch", says: "only the claim of this branch" },
    {
      name: "--line",
      says: "only the claims of branches of this development line, line/<gate>; without it, the line this chat works on (naima line use), once one is chosen",
    },
    { name: "--trunk", says: "only the claims of branches of the trunk, whatever line this chat works on" },
    {
      name: "--json",
      says:
        "print the claims as JSON: each branch's items, note, step, minutes since its last sign of life and marks, the items more than one branch holds, the silentAfter threshold, and the sections other plugins report under `reports`",
    },
  ],
  examples: ["claims", "claims --branch fix/export-alpha", "claims --json"],
  run(args, ctx) {
    const p = parse(args, { branch: { type: "string" }, json: { type: "boolean" }, line: { type: "string" }, trunk: { type: "boolean" } })
    // The coordinator's periodic check also sweeps the stale work, before it reads: what it drops is not listed.
    if (!str(p, "branch")) {
      if (bool(p, "json")) sweeping(Object.create(ctx, { out: { value: () => {} } }) as Context)
      else sweeping(ctx)
    }
    const all = claimsData(ctx, str(p, "branch"), silentAfter, policy.maxWorkers)
    // Claims follow the line this chat works on, once one is chosen: those of the branches of that line, or of the trunk.
    const follow = str(p, "line") !== undefined || bool(p, "trunk") || (sessionLine(ctx.root) !== undefined && !str(p, "branch"))
    const lines = follow ? openLines(ctx.root) : []
    const gate = follow ? chosenLine(ctx, { line: str(p, "line"), trunk: bool(p, "trunk") }, lines) : null
    const onIt = (b: string): boolean => {
      try {
        return lineOf(ctx.root, b, lines) === gate
      } catch {
        return false
      }
    }
    const d = follow ? { ...all, claims: all.claims.filter((c) => onIt(c.branch)) } : all
    if (follow && !bool(p, "json")) ctx.out(onLine(gate, trunk(ctx.root)))
    const reports = str(p, "branch") ? [] : claimsReports(ctx)
    if (bool(p, "json")) {
      ctx.out(JSON.stringify({ ...d, reports }, null, 2))
      return 0
    }
    const live = d.claims.filter((c) => !c.stale)
    const stale = d.claims.filter((c) => c.stale)
    if (!live.some((c) => c.items.length)) ctx.out("no claims")
    for (const c of live) {
      ctx.out(`${c.branch}${c.here ? "  ← here" : ""}${c.local ? "  (working tree)" : ""}${c.note ? `  — ${c.note}` : ""}`)
      if (c.step) ctx.out(`  ${stepLine(c, "posted ")}`)
      for (const e of c.items) ctx.out(`  ${e.ref}  ${e.title}`)
    }
    if (stale.length) {
      ctx.out("\nstale, the work done (naima prune --write releases them):")
      for (const c of stale) ctx.out(`  ${c.branch}  ${plural(c.items.length, "item")}  — ${c.stale}`)
    }
    if (d.contested.length) {
      ctx.out("\nclaimed by more than one branch (allowed):")
      for (const c of d.contested) ctx.out(`  ${c.ref} → ${c.branches.join(", ")}`)
    }
    for (const r of reports) ctx.out(["", `${r.name}:`, ...r.lines.map((l) => `  ${l}`)].join("\n"))
    const ready = readyLines(readyNow(ctx, policy))
    if (ready.length && !str(p, "branch")) ctx.out(["", ...ready].join("\n"))
    return 0
  },
})

/** The tag that keeps a branch's commits once the branch is deleted. */
export const archiveTag = (branch: string): string => `archive/${branch}`

/** What deleting a branch does in one repository: the steps it would take, and runs them once every side may. */
interface PruneSide {
  plan: string[]
  /** Where the branch's commits stay once it is deleted: its archive tag, or the line that holds them; null when the trunk does. */
  keptOn: string | null
  run(): void
}

/**
 * One repository's side of deleting `branch`: refused when it has commits the trunk lacks and no archive tag holds
 * them (unless `archive`), or when its worktree holds anything uncommitted. `name` says which repository, when there
 * are two.
 */
function pruneSide(ctx: Context, repo: string, branch: string, write: boolean, archive: boolean, name: string): PruneSide {
  const main = trunk(repo)
  if (!main) throw new Error(`no trunk (main, master, or origin's HEAD)${name}: nothing to measure the branch against`)
  const tree = worktrees(repo).find((w) => w.branch === branch)
  if (tree?.self) throw new Error(`${branch} is the worktree you stand in: prune it from another one`)
  const tag = archiveTag(branch)
  const n = ahead(repo, main, branch)
  const tagged = gitOrNull(repo, "rev-parse", "--verify", "--quiet", `refs/tags/${tag}`) !== null &&
    gitOrNull(repo, "merge-base", "--is-ancestor", branch, `refs/tags/${tag}`) !== null
  // A branch landed on an open development line: the line holds its commits.
  const line = repo === ctx.root ? openLines(repo).find((l) => l.branch !== branch && isAncestor(repo, branch, l.branch))?.branch : undefined
  const holder = tagged ? tag : line ?? null
  const unkept = n > 0 && !holder
  if (unkept) {
    const why = `${branch} has ${plural(n, "commit")} not on ${main}${name} and no ${tag} tag holding them`
    if (!archive) {
      if (write) throw new Error(`${why}: deleting it would lose them — pass --archive to tag them as ${tag} first`)
      ctx.out(`${why}: --archive tags them first`)
    }
  }
  // Git removes a worktree holding a submodule only when forced: forced only once it is known clean, submodules included.
  const status = tree ? gitOrNull(tree.path, "status", "--porcelain", "--untracked-files=all", "--ignore-submodules=none") : ""
  if (status) {
    const why = `the worktree ${tree!.path} has changes not committed: ${status.split("\n").map((l) => l.replace(/^\s*\S{1,2}\s+/, "")).join(", ")}`
    if (write) throw new Error(`${why} — commit or discard them first`)
    ctx.out(`${why}: commit or discard them before --write`)
  }
  return {
    plan: [
      ...(unkept && archive ? [`tag ${tag} at ${branch}${name}`] : []),
      ...(tree ? [`remove the worktree ${tree.path}`] : []),
      `delete the branch ${branch}${name}`,
    ],
    keptOn: n > 0 ? (unkept ? (archive ? tag : null) : holder) : null,
    run() {
      if (unkept && archive) mustGit(repo, "tag", tag, branch)
      if (tree) { for (const l of keepSubmoduleCommits(repo, tree.path)) ctx.out(l) }
      if (tree) mustGit(repo, "worktree", "remove", ...(status === "" ? ["--force"] : []), tree.path)
      mustGit(repo, "branch", "-D", branch)
    },
  }
}

/**
 * Delete a branch and the worktree standing on it. A branch with commits the
 * trunk has not is deleted only when its archive tag holds them: `--archive`
 * makes the tag first. With the tracker in a repository of its own, the
 * tracker's branch of the same name goes too, by the same rules, first: its
 * worktree is inside the code's.
 */
function pruneBranch(ctx: Context, branch: string, write: boolean, archive: boolean): number {
  const main = trunk(ctx.root)
  if (!main) throw new Error("no trunk (main, master, or origin's HEAD): nothing to measure the branch against")
  if (branch === main) throw new Error(`${branch} is the trunk: it is never pruned`)
  if (gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `refs/heads/${branch}`) === null) throw new Error(`no branch ${branch}`)
  const paired = ctx.sibling && branch !== trunk(ctx.trackerGit) &&
    gitOrNull(ctx.trackerGit, "rev-parse", "--verify", "--quiet", `refs/heads/${branch}`) !== null
  const sides = [
    ...(paired ? [pruneSide(ctx, ctx.trackerGit, branch, write, archive, " in the tracker")] : []),
    pruneSide(ctx, ctx.root, branch, write, archive, ""),
  ]
  const plan = sides.flatMap((s) => s.plan)
  if (!write) {
    ctx.out(`would ${plan.join(", ")} — run again with --write`)
    for (const l of dropBranchRemote(ctx, branch, false)) ctx.out(l)
    return 0
  }
  for (const s of sides) s.run()
  const keptOn = sides.find((s) => s.keptOn)?.keptOn
  ctx.out(`did ${plan.join(", ")}${keptOn ? ` — its commits stay on ${keptOn}` : ""}`)
  for (const l of dropBranchRemote(ctx, branch, true)) ctx.out(l)
  return 0
}

const prune: Command = {
  name: "prune",
  says:
    "list (or with --write remove) stale claim files: their branch is gone, or is the trunk, or merged into the trunk that carries the file, or every item they claim is closed; one only another ref carries is listed with that ref, to be dropped there; and the worker branches on the remote (the shared remote, else origin) that the trunk holds, which --write deletes there. With --branch, delete a branch and its worktree, and its copy on the remote when the trunk holds it, refusing one with unmerged commits that no archive/<branch> tag holds",
  enforces:
    "the trunk is never pruned, and a branch with unmerged commits that no archive/<branch> tag holds is refused, and so is a worktree with anything uncommitted, inside its submodules too; a clean one is removed even when it holds a submodule; a branch on the remote is deleted only when its commit is the trunk's or an ancestor of it, never one with commits the trunk lacks, and a failure to delete is said, not fatal; nothing is removed without --write",
  usage: "prune [--write] | prune --branch <b> [--archive] [--write]",
  options: [
    {
      name: "--write",
      says:
        "remove the stale claim files, the merged worker branches on the remote, or the branch with its worktree and remote copy, instead of listing what would go",
    },
    { name: "--branch", says: "the branch to delete, with the worktree standing on it" },
    { name: "--archive", says: "tag the branch's commits as archive/<branch> before deleting it, so none is lost" },
  ],
  examples: ["prune", "prune --write", "prune --branch agent/old-idea --archive --write"],
  run(args, ctx) {
    const p = parse(args, { write: { type: "boolean" }, branch: { type: "string" }, archive: { type: "boolean" } })
    const write = bool(p, "write")
    const branch = str(p, "branch")
    if (branch) return pruneBranch(ctx, branch, write, bool(p, "archive"))
    if (bool(p, "archive")) throw usageError(this)
    const alive = allRefNames(ctx.trackerGit)
    const main = trunk(ctx.trackerGit)
    const stale = readClaims(ctx).map((c) => ({ c, why: staleReason(ctx, c, main, alive) })).filter((s) => s.why)
    const remoteBranches = (): void => {
      for (const l of pruneRemote(ctx, write)) ctx.out(l)
    }
    if (!stale.length) {
      ctx.out("no stale claim: every claim names a live branch with open work")
      remoteBranches()
      if (!write) ctx.out("nothing removed — run again with --write")
      return 0
    }
    // Only a file on this disk can be removed from here; one another ref carries is dropped on that ref.
    const here = stale.filter((s) => s.c.local).map((s) => s.c)
    const elsewhere = stale.filter((s) => !s.c.local).map((s) => s.c)
    const why = (c: Claim) => stale.find((s) => s.c === c)?.why
    const holds = (c: Claim) => `${c.items.length} items`
    for (const c of here) ctx.out(`  ${c.branch}  ${holds(c)}  ${c.file}  — ${why(c)}`)
    for (const c of elsewhere) {
      ctx.out(`  ${c.branch}  ${holds(c)}  ${c.file}  on ${c.ref}: drop it there (git switch ${c.ref}, naima prune --write) — ${why(c)}`)
    }
    if (!write) {
      remoteBranches()
      ctx.out("nothing removed — run again with --write")
      return 0
    }
    remoteBranches()
    for (const c of here) unlinkSync(join(ctx.trackerRoot, CLAIMS, c.file))
    ctx.out(
      `removed ${here.length} here${elsewhere.length ? `; ${elsewhere.length} must be dropped on its ref` : ""} — commit the deletions ${commitOn(ctx.root)}`,
    )
    return 0
  },
}

/** Write one new session note, the acknowledgement line first when the project's rules ask for one; the path of the file, as `pass` says it. */
export function writeSessionNote(ctx: Context, text: string, ack: string | undefined): string {
  const asked = expectedAcks(ctx)
  // Refused now rather than flagged by naima check later: a note written without it cannot be rewritten.
  if (ack === undefined && asked.length) {
    throw new Error(
      `pass needs --ack "<line>": the project's rules ask a session note to acknowledge ${
        asked.join(" · ")
      } — naima rules --audience agents prints the line to give back`,
    )
  }
  if (ack !== undefined) {
    const missing = asked.filter((phrase) => !ack.includes(phrase))
    if (missing.length) {
      throw new Error(
        `pass --ack is missing: ${missing.join(" · ")} — naima rules --audience agents prints the line to give back`,
      )
    }
  }
  const now = ctx.now()
  const date = now.toISOString().slice(0, 10)
  const branch = currentBranch(ctx.root)
  const dir = join(ctx.trackerRoot, PASSES)
  mkdirSync(dir, { recursive: true })
  const name = `${date}-${randomUUID()}.md`
  const allowance = guardPrivate("the session note", findPrivate(text, privateContext()), ctx.allowPrivate)
  const record = frontLines(beforeTextWrite(ctx, "the session note"))
  const body = [ack, text, allowance].filter(Boolean).join("\n\n")
  writeFileAtomic(
    join(dir, name),
    `---\ndate: ${date}\nat: ${now.toISOString()}\nbranch: ${branch}${ack ? `\nack: ${ack}` : ""}\n${record}---\n\n${body}\n`,
  )
  return join(rel(ctx, PASSES), name)
}

const pass: Command = {
  name: "pass",
  says: "write this session's note (one new file), or list the newest",
  enforces:
    "a session note is one new file: earlier ones are never rewritten; a note is refused without --ack when the project's active rules ask for an acknowledgement, and --ack is refused unless it carries every phrase they ask for",
  usage: 'pass "<what changed, what is proven, what is left>" [--ack "<line>"] | pass --file <f> [--ack "<line>"] | pass --list [n] [--json]',
  options: [
    { name: "--file", says: "read the note from a file instead of the arguments; - reads standard input" },
    {
      name: "--ack",
      says:
        "the acknowledgement line the project's rules ask for (naima rules --audience agents, last line) — written first, and refused if a phrase is missing from it",
    },
    { name: "--list", says: "print the newest n notes across every branch instead of writing one", default: "5" },
    { name: "--json", says: "with --list, print the notes as JSON: each one's date, instant, branch, ack, file and text" },
  ],
  examples: [
    'pass "Exporter keeps alpha; proof owed: tests/export-keeps-alpha" --ack "Acknowledge: Quiet mode on"',
    "pass --file note.md",
    "pass --list 3",
    "pass --list 3 --json",
  ],
  run(args, ctx) {
    const p = parse(args, { file: { type: "string" }, ack: { type: "string" }, list: { type: "boolean" }, json: { type: "boolean" } })
    if (bool(p, "json") && !bool(p, "list")) throw usageError(this)
    if (bool(p, "list")) {
      const n = positiveInt(p.positionals[0], 5, "pass --list")
      const passes = readPasses(ctx).slice(0, n)
      if (bool(p, "json")) {
        ctx.out(JSON.stringify(passes, null, 2))
        return 0
      }
      if (!passes.length) ctx.out("no session notes")
      for (const s of passes) ctx.out(`── ${s.date}  ${s.branch}${s.local ? "  (working tree)" : ""}\n${s.body}\n`)
      return 0
    }
    const file = str(p, "file")
    const text = (file ? readText(file) : p.positionals.join(" ")).trim()
    if (!text) throw usageError(this)
    ctx.out(`wrote ${writeSessionNote(ctx, text, str(p, "ack"))} — commit it ${commitOn(ctx.root)} with the work it describes`)
    return 0
  },
}

/** `open`: the worktree, the policy-named branch and the claim, in one step. */
function openCommand(policy: Policy): Command {
  return {
    name: "open",
    says: "start a piece of work: a worktree <worktrees>/<what> on a new branch <who>/<what> from the trunk, and its claim on the items, in one step",
    enforces:
      "work happens on its own branch and worktree from the trunk, and its claim on the items is recorded in the same step; a branch that already exists is never reused, and the refusal says whether it is merged into the trunk; no worker worktree is opened beyond the option maxWorkers, and the refusal names the open ones and how to raise the bound",
    usage: 'open <item>... [--as <who>] [--name <what>] [--note "why"] [--line <gate> | --trunk]',
    options: [
      { name: "--as", says: "who works: the branch's first segment", default: policy.who ?? DEFAULT_WHO },
      { name: "--name", says: "what the work is: the branch's last segment and the worktree's folder", default: "the first item's slug" },
      { name: "--note", says: "why the branch holds the items, written in the claim" },
      {
        name: "--line",
        says:
          "start the branch from the line of this gate (line/<gate>) instead of the line this chat works on; refused for an item whose own goal comes before that line's",
      },
      { name: "--trunk", says: "start the branch from the trunk, whatever line this chat works on or the item's gate has" },
    ],
    examples: [
      'open export-drops --as agent --note "alpha channel in the exporter"',
      "open export-drops export-keeps --as agent --name export-alpha",
      "open export-drops --as agent --line release-1.2",
    ],
    run(args, ctx) {
      const p = parse(args, {
        as: { type: "string" },
        name: { type: "string" },
        note: { type: "string" },
        line: { type: "string" },
        trunk: { type: "boolean" },
      })
      if (!p.positionals.length) throw usageError(this)
      const who = str(p, "as") ?? policy.who ?? DEFAULT_WHO
      const items = p.positionals.map((r) => ctx.repo.resolve(r))
      // A public code repository learns nothing of the tracker from a branch name: in sibling mode the default is opaque.
      const what = str(p, "name") ?? (ctx.sibling ? randomBytes(3).toString("hex") : items[0]?.slug ?? "")
      for (const [flag, value] of [["--as", who], ["--name", what]] as const) {
        if (!SEGMENT.test(value)) throw new Error(`${flag} ${value}: each part of a branch name is a ${SEGMENT_SAYS}`)
      }
      const gate = openLine(ctx, items, str(p, "line"), bool(p, "trunk"))
      const remote = sharedRemote(ctx)
      if (remote) {
        // On a trunk several people share, the branch starts from the remote's work and its claim is pushed at once.
        const unfetched = fetchShared(ctx, remote)
        if (unfetched) ctx.out(`could not fetch ${remote} (${unfetched}): the branch starts from the trunk as it is here`)
        else {
          const behind = bringUp(ctx, remote, gate ? lineBranch(gate) : trunk(ctx.root) ?? "")
          if (behind) ctx.out(`${behind} — the branch starts from it as it is here`)
          ctx.reload()
        }
      }
      const { path, branch, claimFile } = openWork(ctx, policy, items, who, what, str(p, "note"), gate)
      if (remote) shareClaim(ctx, remote, path, branch, join(path, claimFile), items.map((i) => ({ id: i.meta.id, ref: label(i) })), rel(ctx, CLAIMS))
      ctx.out(`next: cd ${path}, and install the dependencies a fresh checkout lacks`)
      return 0
    },
  }
}

const GATE_FIELD = { name: "gate", kind: "enum" } as const

/**
 * The line an item's branch starts from: --line or --trunk; else the open line of a gate an item stands on; else the
 * line this chat works on, once chosen, unless an item's goal comes before it, when the trunk; else the trunk (null).
 * Refused, when named, for an item whose own goal comes before the line's: its goal would wait for that line, and the
 * line for its goal.
 */
export function openLine(ctx: Context, items: Item[], line: string | undefined, toTrunk: boolean, lines: Line[] = openLines(ctx.root)): string | null {
  let gate: string | null
  const own = items.flatMap((i) => fieldValues(i, GATE_FIELD)).find((g) => lines.some((l) => l.gate === g)) ?? null
  if (line !== undefined || toTrunk) gate = chosenLine(ctx, { line, trunk: toTrunk }, lines)
  else if (sessionLine(ctx.root) !== undefined) {
    const chat = chosenLine(ctx, {}, lines)
    const earlier = chat === null ? [] : items.flatMap((i) => fieldValues(i, GATE_FIELD)).filter((g) => g !== chat && goalBefore(ctx, g, chat))
    gate = own ?? (earlier.length ? null : chat)
    if (chat !== null && gate !== chat) {
      ctx.out(
        `this chat works on ${lineBranch(chat)}, but ${items.map(label).join(", ")} ${
          gate
            ? `belongs to ${lineBranch(gate)}: its branch starts there`
            : `is on ${earlier.join(", ")}, a goal before ${chat} with no open line: its branch starts from the trunk`
        }`,
      )
    }
  } else gate = own
  if (gate === null) {
    if (lines.length) ctx.out(onLine(null, trunk(ctx.root)))
    return null
  }
  if (ctx.sibling) throw new Error("development lines need the tracker committed with its code: this project keeps the tracker in a repository of its own")
  for (const item of items) {
    const earlier = fieldValues(item, GATE_FIELD).filter((g) => g !== gate && goalBefore(ctx, g, gate!))
    if (earlier.length) {
      throw new Error(
        `${label(item)} is on ${earlier.join(", ")}, a goal ordered before ${gate}: on ${
          lineBranch(gate)
        } it could never land, since that line waits for its goal and its goal for that line — open it on the trunk (--trunk) or on its goal's line`,
      )
    }
  }
  ctx.out(onLine(gate, trunk(ctx.root)))
  return gate
}

/**
 * The worktree `<worktrees>/<what>` on a new branch `<who>/<what>` from the trunk, or from the line of `line`, with its claim on `items`: what
 * `open` does, and `fix` reuses. The claim file is written in the new worktree, not committed unless the tracker is
 * a repository of its own.
 */
export function openWork(
  ctx: Context,
  policy: Policy,
  items: Item[],
  who: string,
  what: string,
  note?: string,
  line: string | null = null,
): { path: string; branch: string; claimFile: string } {
  const branch = `${who}/${what}`
  const trees = worktrees(ctx.root)
  const path = join(worktreesDir(policy, home(ctx.root, trees)), what)
  const first = firstCommit(ctx.root, posixRelative(ctx.root, trackerOf(ctx.trackerRoot)), setupPaths())
  if (first) {
    throw new Error(
      `the repository has no commit yet, and a branch can only start from one: commit what Naima wrote first, straight on the trunk, then run naima open again: ${first}`,
    )
  }
  const base = line ? lineBranch(line) : trunk(ctx.root) ?? "HEAD"
  // An existing branch is never reused: it may be an old one, landed and behind the trunk.
  if (gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `refs/heads/${branch}`) !== null) {
    const n = ahead(ctx.root, base, branch)
    throw new Error(
      n === 0
        ? `branch ${branch} already exists and is merged into ${base}: delete it with naima prune --branch ${branch} --write, or pick another --name`
        : `branch ${branch} already exists with ${plural(n, "commit")} not on ${base}: pick another --name, or work in it where it stands`,
    )
  }
  if (exists(path)) throw new Error(`${path} already exists: pick another --name`)
  const lines = openLines(ctx.root)
  const lineOfTree = (b: string): string | null => {
    try {
      return lineOf(ctx.root, b, lines)
    } catch {
      return null
    }
  }
  const bound = workerBoundReason(
    ctx.root,
    policy,
    trees,
    lines.length ? { name: onLine(line, trunk(ctx.root)), holds: (b) => lineOfTree(b) === line } : undefined,
  )
  if (bound) throw new Error(bound)
  const trackerBase = ctx.sibling ? trunk(ctx.trackerGit) : null
  if (ctx.sibling) {
    if (!trackerBase) throw new Error("the tracker repository has no trunk (main, master, or origin's HEAD): commit the tracker first")
    if (gitOrNull(ctx.trackerGit, "rev-parse", "--verify", "--quiet", `refs/heads/${branch}`) !== null) {
      throw new Error(`branch ${branch} already exists in the tracker repository: pick another --name, or prune it there`)
    }
  }
  mustGit(ctx.root, "worktree", "add", "-q", "-b", branch, path, base)
  if (line && !ctx.sibling) bringTrunkItems(ctx, path, items)
  // The tracker's own worktree, on the branch of the same name, where the code's worktree keeps its data.
  const trackerTree = join(path, ctx.trackerDir)
  if (trackerBase) mustGit(ctx.trackerGit, "worktree", "add", "-q", "-b", branch, trackerTree, trackerBase)
  const newProgram = join(path, posixRelative(ctx.root, ctx.program))
  if (!isClone(ctx.program)) {
    ctx.out(`${posixRelative(ctx.root, ctx.program)} is not a program clone yet: ${path} will align its own on its first run (naima check)`)
  } else {
    const newData = join(path, ctx.trackerDir)
    cloneIntoNewWorktree({
      root: path,
      tracker: dirname(newData),
      program: newProgram,
      source: ctx.config.source,
      commit: ctx.config.commit,
      ...(ctx.config.verify ? { verify: ctx.config.verify } : {}),
      seeds: [ctx.program],
    }, ctx.root)
    ctx.out(`cloned ${posixRelative(path, newProgram)} from ${posixRelative(ctx.root, ctx.program)}, at ${short(ctx.config.commit)} — no network`)
  }
  const others = readClaims(ctx)
  const claim: Claim = { branch, claimedAt: today(ctx), items: [], file: `${randomUUID()}.json`, ref: branch, local: true }
  if (note) claim.note = note
  for (const item of items) {
    if (claim.items.some((e) => e.id === item.meta.id)) continue
    const holders = others.filter((c) => c.items.some((e) => e.id === item.meta.id)).map((c) => c.branch)
    if (holders.length) ctx.out(`note: ${label(item)} is also claimed by ${holders.join(", ")} — allowed, and worth knowing`)
    claim.items.push({ id: item.meta.id, ref: label(item), title: item.meta.title })
  }
  // The new worktree is outside what this run may write: git writes the claim there.
  const { file: name, ref: _ref, local: _local, ...body } = claim
  const file = `${rel(ctx, CLAIMS)}/${name}`
  // A tracker of its own is committed by Naima: the claim is the first commit of the tracker's branch.
  const claimed = `${inGit(ctx, CLAIMS)}/${name}`
  if (trackerBase) writeThroughGit(trackerTree, claimed, JSON.stringify(body, null, 2) + "\n")
  else writeThroughGit(path, file, JSON.stringify(body, null, 2) + "\n")
  const unsaved = trackerBase ? commitTrackerPaths(trackerTree, "open", [claimed]) : null
  ctx.out(`opened ${path} on ${branch}, from ${base}${trackerBase ? `, and its tracker on ${branch}, from the tracker's ${trackerBase}` : ""}`)
  const refs = claim.items.map((e) => e.ref).join(", ")
  if (!trackerBase) ctx.out(`claimed ${refs} in ${file} — commit it on ${branch} with the work`)
  else if (unsaved) ctx.out(`claimed ${refs} in ${file}, not committed (${unsaved}): commit it on the tracker's ${branch}`)
  else ctx.out(`claimed ${refs} in ${file}, committed on the tracker's ${branch}`)
  return { path, branch, claimFile: file }
}

/**
 * An item filed on the trunk after a line was cut is not on the line, so a branch from the line could neither release
 * nor close it: its folder is copied from the trunk into the new branch, in a commit of its own. The same files reach
 * the line by a sync later, and identical additions merge without a conflict.
 */
function bringTrunkItems(ctx: Context, path: string, items: Item[]): void {
  const main = trunk(ctx.root)
  if (!main) return
  const missing = items.map((i) => posixRelative(ctx.root, i.dir)).filter((dir) =>
    !dir.startsWith("..") && gitOrNull(path, "rev-parse", "--verify", "--quiet", `HEAD:${dir}`) === null &&
    gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `refs/heads/${main}:${dir}`) !== null
  )
  if (!missing.length) return
  mustGit(path, "checkout", main, "--", ...missing)
  mustGit(path, "commit", "-q", "-m", `Bring ${missing.length === 1 ? "an item" : "items"} filed on ${main} after the line was cut\n\n${missing.join("\n")}\n`)
  ctx.out(`brought from ${main}, filed after the line was cut: ${missing.join(", ")}`)
}

/** Who holds each branch, for the policy: a claim with items, or a session note written on it. */
const holders = (ctx: Context) => ({
  claimed: new Set(readClaims(ctx).filter((c) => !empty(c)).map((c) => c.branch)),
  noted: new Set(readPasses(ctx).map((p) => p.branch)),
  claims: inGit(ctx, CLAIMS),
  repo: ctx.trackerGit,
})

function worktreePolicy(policy: Policy): Check {
  return {
    name: "worktree-policy",
    says:
      "every worktree but the main one is <worktrees>/<what> on the branch <who>/<what>, every local branch but the trunk is <who>/<what>, and every worktree carries a claim — one with commits the trunk lacks and no claim, now or released in those commits, nor a session note, is a problem for the worktree being checked, and (unless naima check --all-worktrees) a note naming any other worktree in the same state; a worktree outside <worktrees> that nothing holds is not Naima's (made before it, or by plain git) and is only a note",
    run: (ctx, options) => policyFindings(ctx.root, policy, holders(ctx), options, (b) => baseOf(ctx.root, b)),
  }
}

const trunkMoved: Check = {
  name: "trunk-moved-while-preparing",
  says:
    "a branch whose claim is marked preparing is told every commit the trunk took that it lacks, and which of them the trunk's reflog records as committed on the trunk directly",
  run: (ctx) => readClaims(ctx).filter((c) => c.preparing).flatMap((c) => preparingFindings(ctx.root, c.branch, baseOf(ctx.root, c.branch))),
}

/** The commits of `repo` on its branch that its trunk lacks, with the value each gives the trailer `key`: empty on the trunk or without one. */
function ownCommits(repo: string, key: string): { sha: string; subject: string; value: string }[] {
  const main = trunk(repo)
  const here = currentBranch(repo)
  if (!main || here === "HEAD" || here === main) return []
  const out = gitOrNull(repo, "log", `--format=%H%x1f%s%x1f%(trailers:key=${key},valueonly,separator=%x1d)%x1e`, `${main}..HEAD`) ?? ""
  return out.split("\x1e").map((r) => r.replace(/^\n/, "")).filter(Boolean).map((r) => {
    const [sha = "", subject = "", value = ""] = r.split("\x1f")
    return { sha, subject, value: value.split("\x1d")[0]?.trim() ?? "" }
  })
}

/**
 * Sibling mode: the code's branch and the tracker's are the same, and every commit of each names the other's.
 * A branch out of pair is a problem (tracker writes would land on the wrong branch); a commit without its trailer, a
 * note naming the hook that adds it.
 */
const branchesPaired: Check = {
  name: "branches-paired",
  says:
    "with the tracker in a repository of its own, the tracker stands on the branch of the code's name (its trunk on the code's trunk), so work on code branch X writes to tracker branch X — any naima command pairs them, creating the tracker's branch from its trunk; a commit of the branch, in either repository, that does not name the other repository's commit in its Tracker: or Code: trailer is a note, and so is a missing trailer hook",
  run(ctx) {
    if (!ctx.sibling) return []
    const out: Finding[] = []
    const codeBranch = currentBranch(ctx.root)
    const trackerBranch = currentBranch(ctx.trackerGit)
    const want = codeBranch === "HEAD" ? trackerBranch : pairedBranch(ctx.root, ctx.trackerGit, codeBranch)
    if (trackerBranch !== want) {
      out.push({
        level: "problem",
        message:
          `the tracker is on ${trackerBranch} while the code is on ${codeBranch}: its writes would go to the wrong branch — commit or set aside what the tracker holds, then any naima command moves it to ${want}`,
      })
    }
    if (!trailerHookCurrent(ctx.root, ctx.trackerRoot)) {
      out.push({ level: "note", message: `the trailer hook that pairs the two repositories' commits is missing or out of date: naima hooks install writes it` })
    }
    for (const [repo, key, other] of [[ctx.root, TRACKER_TRAILER, "tracker"], [ctx.trackerGit, CODE_TRAILER, "code"]] as const) {
      for (const c of ownCommits(repo, key).filter((c) => !c.value)) {
        out.push({
          level: "note",
          message: `${c.sha.slice(0, 12)} "${c.subject}"${repo === ctx.root ? "" : " in the tracker"} names no ${other} commit in a ${key}: trailer`,
        })
      }
    }
    return out
  },
}

const claimsResolve: Check = {
  name: "claims-resolve",
  says: "a claim written in this worktree names items that exist",
  run: (ctx) =>
    readClaims(ctx)
      .filter((c) => c.local)
      .flatMap((c) =>
        c.items.filter((e) => !ctx.repo.byId.has(e.id)).map((e): Finding => ({
          level: "note",
          message: `claim ${c.file} names ${e.ref} (${e.id}), which is not here`,
        }))
      ),
}

/**
 * AGENTS.md: a branch does not close its own items on the strength of its own
 * tests. Its own items are the ones it claims; closing one there is marking
 * its own homework, so it waits for the trunk — or for `--force`, from the
 * one who owns the evidence.
 */
const noClosingOwnWork: WriteHook = {
  name: "no-closing-own-claims",
  says:
    "archiving an item (a move to a type that is not creatable, as naima close does) that the branch you stand on claims is refused unless --force: a branch does not close its own items on the strength of its own tests; a claim naming the trunk is stale, never the trunk's own, and refuses nothing",
  beforeWrite(write, ctx) {
    if (write.kind !== "move" || write.to?.creatable !== false || write.force) return
    const branch = currentBranch(ctx.root)
    if (branch === "HEAD") return // detached: no branch, so no claim of its own
    if (onTrunk(ctx, branch)) return // a claim naming the trunk is stale, never the trunk's own work: prune releases it
    const id = write.item.meta.id
    if (!readClaims(ctx).some((c) => c.branch === branch && c.items.some((e) => e.id === id))) return
    return `${
      label(write.item)
    } is claimed by ${branch}, the branch you are on: a branch does not close its own items on the strength of its own tests — merge the work and close it from the trunk once someone else has checked the proof, or pass --force if you own the evidence`
  },
}

/**
 * The check counterpart of no-closing-own-claims: a hand edit (a directory
 * moved into the archive, meta.json rewritten) never meets the hook, so the
 * state it protects is asserted here — nothing the branch you stand on claims
 * is archived.
 */
/** Where a stale claim is released: `prune --write` in this worktree when its file is on this disk, else on the ref that carries it. */
const releaseLine = (c: Claim): string => `naima prune --write${c.local ? "" : `, on ${c.ref}`}`

const staleClaims: Check = {
  name: "stale-claims",
  says:
    "a claim whose branch is gone, or is the trunk, or merged into the trunk (which then carries its file), or whose items are all closed, no longer stands for work in progress: one note per stale claim, naming the command that releases it",
  run(ctx) {
    const main = trunk(ctx.trackerGit)
    const alive = allRefNames(ctx.trackerGit)
    return readClaims(ctx).flatMap((c): Finding[] => {
      const why = staleReason(ctx, c, main, alive)
      return why ? [{ level: "note", message: `claim of ${c.branch} (${c.file}) is stale: ${why} — release it: ${releaseLine(c)}` }] : []
    })
  },
}

const claimsOnClosedItems: Check = {
  name: "claims-on-closed-items",
  says:
    "a claim that still names an item already closed, while the claim stands for other open work, is a note naming the command that releases the item; a claim whose items are all closed is stale-claims' note, and a closed item the branch you stand on claims is closed-not-claimed's problem",
  run(ctx) {
    const here = currentBranch(ctx.root)
    const main = trunk(ctx.trackerGit)
    const alive = allRefNames(ctx.trackerGit)
    return readClaims(ctx)
      .filter((c) => !staleReason(ctx, c, main, alive))
      .flatMap((c) =>
        c.items
          .filter((e) => closed(ctx, e.id))
          .filter((e) => !(c.branch === here && ctx.registry.types.get(ctx.repo.byId.get(e.id)!.type)?.creatable === false))
          .map((e): Finding => {
            const item = ctx.repo.byId.get(e.id)!
            return {
              level: "note",
              item,
              message: `claim of ${c.branch} (${c.file}) still names ${label(item)}, already closed — release it: naima release ${item.slug}${
                c.local ? "" : `, on ${c.ref}`
              }`,
            }
          })
      )
  },
}

const closedNotClaimed: Check = {
  name: "closed-not-claimed",
  says:
    "no archived item (one in a type that is not creatable, where naima close moves it) is claimed by the branch you stand on: what no-closing-own-claims refuses on a write, asserted on the tracker as it is, hand edits included; on the trunk nothing is asked, since a claim naming the trunk is stale",
  run(ctx) {
    const branch = currentBranch(ctx.root)
    if (branch === "HEAD" || onTrunk(ctx, branch)) return [] // a claim naming the trunk is stale-claims' note
    const mine = new Set(readClaims(ctx).filter((c) => c.branch === branch).flatMap((c) => c.items.map((e) => e.id)))
    return ctx.repo.items
      .filter((i) => mine.has(i.meta.id) && ctx.registry.types.get(i.type)?.creatable === false)
      .map((i): Finding => ({
        level: "problem",
        item: i,
        message: `${
          label(i)
        } is closed, yet ${branch}, the branch you are on, claims it: a branch does not close its own items — move it back, or, if the evidence owner closed it, release the claim (naima release ${i.slug})`,
      }))
  },
}

const sessionNoteAck: Check = {
  name: "session-note-ack",
  says:
    `a session note dated after ${ACK_REQUIRED_FROM} carries the acknowledgement line it was written with (naima pass --ack), and its body still begins with it — a rule change afterwards never invalidates a note already written, since what was asked of it then is what it recorded`,
  run(ctx) {
    const asked = expectedAcks(ctx).length > 0
    return readPasses(ctx)
      .filter((p) => p.date > ACK_REQUIRED_FROM)
      .flatMap((p): Finding[] => {
        if (!p.ack && !asked) return [] // nothing to acknowledge in a project whose rules ask for none
        if (!p.ack) {
          return [{
            level: "problem",
            subject: `${PASSES}/${p.file}`,
            message:
              `${PASSES}/${p.file}: a session note dated ${p.date} carries no acknowledgement line — naima pass --ack "<line>", or, for a note already written, naima waive session-note-ack ${PASSES}/${p.file} --reason "<why>" --as <who>`,
          }]
        }
        if (!p.body.startsWith(p.ack)) {
          return [{
            level: "problem",
            subject: `${PASSES}/${p.file}`,
            message: `${PASSES}/${p.file}: its body no longer begins with the acknowledgement line it was written with`,
          }]
        }
        return []
      })
  },
}

const whereWeWere: SummarySection = {
  name: "where we were",
  render(ctx) {
    const [newest, ...rest] = readPasses(ctx)
    const data = newest
      ? { date: newest.date, branch: newest.branch, lines: newest.body.split("\n").slice(0, 8), sameDay: rest.filter((p) => p.date === newest.date).length }
      : null
    return rendered(
      data,
      (d) =>
        d ? [`  ${d.date}  ${d.branch}`, ...d.lines.map((l) => `  ${l}`), ...(d.sameDay ? [`  (+${d.sameDay} more that day — naima pass --list)`] : [])] : [],
    )
  },
}

const inHand = (silentAfter: number): SummarySection => ({
  name: "in hand",
  render(ctx) {
    const data = claimsData(ctx, undefined, silentAfter).claims.filter((c) => c.items.length && !c.stale).map((c) => ({
      branch: c.branch,
      items: c.items.map((e) => e.ref),
      ...(c.step ? { step: c.step, line: stepLine(c, "") } : {}),
      ...(c.quietFor !== undefined ? { quietFor: c.quietFor } : {}),
      ...(c.silent ? { silent: true as const } : {}),
    }))
    return rendered(data, (claims) => claims.flatMap((c) => [`  ${c.branch}: ${c.items.join(", ")}`, ...(c.line ? [`    ${c.line}`] : [])]))
  },
})

export default function coordination(options: Record<string, unknown> = {}): Plugin {
  const policy = readPolicy(options)
  const diaryPerDay = readDiaryPerDay(options)
  const silentAfter = readSilentAfter(options)
  const formatCheck = readFormatCheck(options)
  const checkpointCode = readCheckpointCode(options)
  const handover = readHandoverOptions(options)
  const staleAfter = readStaleAfter(options)
  const guarded = readTrunkGuard(options)
  const stale = (ctx: Context): StaleData =>
    staleData(ctx, {
      claims: readClaims(ctx),
      notes: readPasses(ctx),
      staleReason: reasoner(ctx),
      closed: (id) => closed(ctx, id),
      releaseLine,
      staleAfter,
    })
  /** `staleReason` with the trunk and the refs read once for every claim asked about. */
  const reasoner = (ctx: Context): (c: Claim) => string | undefined => {
    const main = trunk(ctx.trackerGit)
    const alive = allRefNames(ctx.trackerGit)
    return (c) => staleReason(ctx, c, main, alive)
  }
  const sweepInputs = (ctx: Context): SweepInputs => ({
    claims: readClaims(ctx),
    notes: readPasses(ctx),
    staleReason: reasoner(ctx),
    closed: (id) => closed(ctx, id),
    releaseLine,
    staleAfter,
    claimsPath: inGit(ctx, CLAIMS),
    readClaims: () => readClaims(ctx),
  })
  /** The stale work nothing needs dropped (when `write`) or planned, and what is only named; the stale facts it read last. */
  const sweep = (ctx: Context, write: boolean): SweepResult & { planned: SweepItem[]; data: StaleData } => gitReadScopeSync(() => sweepWithin(ctx, write))
  const sweepWithin = (ctx: Context, write: boolean): SweepResult & { planned: SweepItem[]; data: StaleData } => {
    const dropped: SweepItem[] = []
    const failed: SweepItem[] = []
    // A further pass takes the claims of the branches the one before dropped; with nothing to drop, one pass is all it costs.
    for (let pass = 0;; pass++) {
      const inputs = sweepInputs(ctx)
      const data = staleData(ctx, inputs)
      const plan = planSweep(ctx, inputs, data.stale)
      if (!write || !plan.drops.length || pass >= 2) return namedAfter(data, plan, dropped, failed, write ? [] : plan.drops)
      const r = applyPlan(plan)
      dropped.push(...r.dropped)
      failed.push(...r.failed)
      if (r.failed.length) {
        const again = sweepInputs(ctx)
        const d2 = staleData(ctx, again)
        return namedAfter(d2, planSweep(ctx, again, d2.stale), dropped, failed, [])
      }
    }
  }
  const namedAfter = (data: StaleData, plan: ReturnType<typeof planSweep>, dropped: SweepItem[], failed: SweepItem[], planned: SweepItem[]) => {
    const entries = data.stale
    const droppable = new Set(plan.drops.map((d) => d.subject))
    const named: SweepItem[] = entries.filter((e) => !e.gone && !droppable.has(e.branch) && e.next !== "drop").map((e) => ({
      kind: e.dirty.length ? "worktree with changes not committed" as const : "idle branch" as const,
      subject: e.worktree ?? e.branch,
      next: e.how,
    }))
    const byBranch = new Set(entries.filter((e) => !e.gone).map((e) => e.branch))
    const rest = plan.needs.filter((n) => n.kind !== "claim to release" || ![...byBranch].some((b) => n.subject.startsWith(`${b} `)))
    return {
      dropped,
      failed,
      needs: [...named, ...rest],
      planned: planned.map(({ kind, subject, next }) => ({ kind, subject, next })),
      data,
    }
  }
  /** naima hello installs what a project's session needs and is missing: the naima command (core/command.ts), once per user. */
  const commandSection: SummarySection = {
    name: "naima command",
    render: () => rendered([], () => []),
    greeting: () => ensureCommand(process.env, process.platform === "win32" ? "windows" : process.platform),
  }
  const sweepSection: SummarySection = {
    name: "stale sweep",
    render: () => rendered([], () => []),
    atStart: async (ctx) => {
      await readChangesAhead([ctx.root, ...(ctx.sibling ? [ctx.trackerGit] : []), ...(isGitRepo(ctx.program) ? [ctx.program] : [])])
      return sweepLines(sweep(ctx, true))
    },
  }
  /** The sweep, run where a command ends: what it dropped and what needs a person, said on the command's own output. */
  const sweeping = (ctx: Context): void => {
    try {
      const { said, needs } = sweepLines(sweep(ctx, true))
      for (const l of [...said, ...needs]) ctx.out(l)
    } catch { /* housekeeping never fails the command */ }
  }
  const landing: Command = {
    ...land,
    async run(args, ctx) {
      // On a trunk several people share, the landing fetches, lands and pushes at once, again when the push is refused.
      const remote = sharedRemote(ctx)
      const branch = args.find((a) => !a.startsWith("-"))
      const once = async () => await land.run.call(land, args, ctx)
      const code = remote && branch && !args.includes("--repair") ? await landShared(ctx, remote, branch, once) : await once()
      if (code === 0) sweeping(ctx)
      return code
    },
  }
  return {
    name: "coordination",
    contract: CONTRACT,
    says: "claims and session notes, one file per session, recombined from every branch; the timeline, derived from the items and git",
    about:
      "No session writes a file another session writes. A claim is one file per branch, `claims/<uuid>.json`; a session note is one file per session, `passes/<date>-<uuid>.md`. " +
      "Both are written on the writer's own branch and never staged or committed by the tool: commit them with the work. " +
      "`claims`, `pass --list` and `summary` recombine them at read time from every local branch — the trunk, every branch not merged into it, whatever each worktree stands on — each read from the disk of the worktree that stands on it, uncommitted files included, or from its ref when none does; remote-tracking refs are not read. " +
      "The trunk is the branch origin's HEAD names, else `main`, else `master`; without one, every local branch is read. A claim belongs to a branch, so on a detached HEAD `claim` is refused. " +
      "Several branches may claim one item: `claim` says who else holds it rather than refusing. " +
      "There are no locks: a claim says who works on what and never excludes anyone. What one session at a time must touch — the trunk, the published site, the releases — is touched by one writer, the coordinator; workers only prepare on their own branches, and the owner decides what lands and when, when it matters. " +
      "Work happens by one scheme, checked: the worktree `<worktrees>/<what>` stands on the branch `<who>/<what>` and carries a claim; `open` makes all three in one step. " +
      "A claim marked `--preparing` is told when the trunk moves under it, and which commits were made on the trunk directly; `prune --branch` deletes a branch only when the trunk or an `archive/<branch>` tag holds its commits. A claim is stale when its branch is gone, or merged into the trunk that carries its file, or every item it claims is done or closed: `claims` lists it apart, `stale-claims` notes it, and `prune --write` releases it; a claim that still names a closed item among open ones is noted by `claims-on-closed-items`. " +
      "Work at risk is said by `naima hello` and the summary, one line each with the command that makes it safe, from git alone and the remote-tracking refs as the last fetch left them: the trunk and every open line with commits their remote branch lacks, every other branch with commits on no remote and the age of the oldest, every worktree with changes not committed and how long they have sat; nothing for a clone with no remote. " +
      "Work left behind is listed by `stale` and in the summary: every branch, worktree and claim whose claim is stale, or with no sign of life (commit, step, session note, file not committed) for `staleAfter` hours, with its facts — last commit, files not committed, commits ahead of the trunk, whether it is up to date with it, items held and their status — and the next step: resume, land, archive or drop. " +
      "Landings are semi-linear: a branch the trunk is an ancestor of enters it as one marker commit, a merge whose tree is the branch tip's and whose message names the items it closes in `Closes:` trailers; `land` makes it from the main checkout, the shortcut for `git merge --no-ff`, and moves the trunk only from the commit it read. " +
      "From the first marker on the trunk's first-parent line every first-parent commit is a marker, or `landings-are-markers` notes it, one note per commit, which `naima waive landings-are-markers <commit>` accepts with a reason; before it nothing is asked, so a history of fast-forwards keeps working. " +
      "The trunk guard holds the same line before anything lands: a git `reference-transaction` hook (git 2.28 or later), written by `naima init` and by `naima update` into the data directory's `hooks/` and named by core.hooksPath, refuses a commit, merge or fast-forward of the trunk made by hand, in one line that says to open an item and land it. It lets through what the check accepts (a marker, the record land makes after it, a commit that only adds to the tracker data or only closes items, naima init's commit), a commit that only switches the guard, one that only rewrites Naima's hooks to the text the running program writes, one `naima plugin set` made that changes only plugin options in `naima.json` (its `Naima-Command: plugin` trailer; `plugin set` on the trunk commits its own change, so setting one option is one command), a tip origin's branch of the trunk already holds (a pull), a rewind, and a commit with a `Trunk-reason:` trailer, the owner's way through, which the check then notes with its reason. Other refs cost the shell script alone; for the trunk it starts `naima guard-check`. A checkout whose copy of the hook differs from the main checkout's runs the main checkout's, so every branch, a development line among them, is guarded by the program's hook; `naima hello` in the main checkout rewrites a hook the program no longer writes, and says how to commit it. While the guard is on the check asks from the commit that added the hook to the trunk, so a project is not noted for its past; the plugin ships the rule that every change goes through an item and lands, acknowledged as \"Landing mode on\". `naima guard off` turns it off for the project (the option `trunkGuard`, the hook removed), `naima guard on` back on, and `naima hello` says when it is off. " +
      "A commit made on the trunk that only adds to the tracker data is accepted without a note: new files in the data directory outside `rules/`, `waivers/` and `naima.json`, lines added to an item's README.md with its meta.json untouched, and any change to a claim in `claims/` (added, rewritten by `claim --step` or removed by `release` and `prune --write`), so the coordinator files an item, appends a note, writes a diary entry or a session note, and keeps the claims without a branch; a status, a rule, a waiver, the lock or a release record still lands, from the worktree of an item of its own. naima init's commit, the one that adds `naima.json`, and the close after a landing are accepted too. " +
      "A repository of the project with `changes/config.json` — the project itself, or a product it holds as a submodule — names there the paths whose change is a change of behaviour; a branch that changes one adds a change note, `changes/<date>-<slug>.md`, in the same repository. `land` refuses a branch that does not, unless `--no-change-note` gives the reason, which the marker records as a `No-change-note:` trailer; `change-notes` notes it on the branch beforehand, and is a problem for a file of `changes/` that is not a change note. `changes` prints the release notes the change notes of a range make. " +
      "`naima view timeline` derives every event, with nothing stored: a gate opened is its first item reported (`created`), a gate passed its last item resolved (`closedOn`, else `fixedOn`) once none is open; an epic the same, from the items it groups; a release is a version tag, dated by its commit; a session is its note. " +
      "What has no date is counted at the foot, never placed at a guess. Only what nothing derives — a decision taken elsewhere, a build handed out, a policy, an outside fact — is a record, one file per event, `events/<date>-<uuid>.md`, written by `naima event`. " +
      '`naima diary` tells the records of kind `diary` and of kind `finding` (a stepping stone worth telling), every decision with its reason, every artifact delivered (on its `deliveredOn`, when an `artifacts` type is loaded) and every session note, day by day; each entry points at the items it is about: its own item for a decision, a delivery or a retirement, those `naima event --about` records, and those its text cites by reference. `naima diary <item>` tells the thread of one item, `naima diary --findings` only the findings, and `naima view diary` gives the entries as data with the version tags and the items filed and closed each day, what the diary screen of the UI draws. The plugin ships the rule that agents keep the diary on their own, one entry per decision taken with the owner or notable turn and never a log of routine work, acknowledged as "Diary mode on"; the check `diary-entries` notes, never failing, a day with more diary entries than the option `diaryPerDay` allows, and an entry that only restates a session note of its day or a decision taken that day. ' +
      `\`pass --ack "<line>"\` writes the acknowledgement line whichever plugin declares a rule's \`ack\` field asks an agent to give back — refused if a phrase is missing from it — and records it in the note's front matter; a note dated after ${ACK_REQUIRED_FROM} missing it, or whose body no longer starts with it, is a problem (\`session-note-ack\`), tolerating one written before — on the day it shipped, or earlier, grandfathered like a closed item on the day \`commits\` shipped — since what it recorded is what the rules asked then. A note is never edited after the fact: one written without the line is accepted with a recorded waiver, \`naima waive session-note-ack passes/<file> --reason "<why>" --as <who>\`.`,
    options: [
      { name: "who", says: "who works, when `naima open` is given no `--as`: the branch's first segment" },
      {
        name: "worktrees",
        says: "the directory every worktree is a folder of, relative to the main worktree",
        default: "../<main worktree's folder>-worktrees",
      },
      { name: "exempt", says: "branches the naming scheme does not apply to: names, or patterns with *", default: "[]" },
      {
        name: "contextWindows",
        says:
          "the context window of each model the project's sessions run on, in tokens, by model id as the transcript names it (such as the model id in the transcript): what naima handover measures a session's context against, the coordinator's and each worker's by its own model; set one with naima plugin set coordination contextWindows.<model id>=<tokens>. A model not named here whose window is published (the models of the tools Naima knows) needs no entry",
        default: "{}",
      },
      {
        name: "contextWindow",
        says:
          "the window, in tokens, of a model neither named in contextWindows nor published: a positive whole number, set by the owner. Unset, 1000000 is assumed, and every notice says the window is assumed",
      },
      {
        name: "handoverAt",
        says:
          "the share of the context window past which the coordinator is told at the turn end to hand over to a fresh session (naima handover): above 0 and at most 1. The default awaits the owner's choice",
        default: "0.6",
      },
      {
        name: "workerAt",
        says:
          "the share of its own model's window past which a worker, or any session that does not hold the coordinator role, is told at the turn end to finish its step in full, write its state into its items' notes, run naima claim --at-bound and end, for a fresh worker to continue: above 0 and at most 1. The default awaits the owner's choice",
        default: "0.6",
      },
      {
        name: "maxWorkers",
        says:
          "how many worker worktrees (folders of the worktrees directory, on a branch the scheme applies to) may be open at once: naima open refuses another, naming the open ones, and naima hello states it in one line, saying the owner can ask to change it; a positive whole number",
        default: String(MAX_WORKERS),
      },
      {
        name: "trunkGuard",
        says:
          "false turns the trunk guard off: the git hook that refuses a commit, merge or fast-forward of the trunk made by hand is removed and not put back by naima update, the landing rule is not shipped, and landings-are-markers asks only from the first marker; written by naima guard off and naima guard on",
        default: "true",
      },
      {
        name: SHARED_REMOTE,
        says:
          "the remote through which several people's coordinators share one trunk, such as origin: naima land then fetches, brings the trunk up to the remote's, merges it into the branch when the branch lacks it, lands and pushes at once, and lands again on the remote's new trunk when the push is refused, up to three times before it says the remote kept moving; once the trunk is pushed, the landed branch's copy on the remote is deleted when the trunk holds it; naima claim and naima open commit and push the claim when they make it and say who else on the remote claims the same item. Unset, nothing is fetched or pushed. Not read for a tracker kept in a repository of its own",
      },
      { name: "diaryPerDay", says: "how many diary entries a day may hold before the check diary-entries notes it: a positive whole number", default: "5" },
      {
        name: "silentAfter",
        says:
          "minutes without a sign of life (a step posted with naima claim --step, or a commit on the branch) after which naima claims and naima summary flag a claim with a step as possibly stuck: a positive whole number",
        default: String(SILENT_AFTER),
      },
      {
        name: "landingHost",
        says:
          "the host heavy landing checks run on (one that declares itself heavy, such as a check that opens a browser): a host declared for naima run --host, in the long-work plugin's hosts option or in the user's private hosts; naima land sends the branch tip there, runs the check through naima run --host and waits on it; with none named, or `here`, it runs the check on this machine through naima run, in a checkout of the tip, and waits on it; the host the branch being landed names comes first, so that the branch that sets it lands by it",
        default: "none: this machine",
      },
      {
        name: "heavyBudgets",
        says:
          'how long a heavy landing check may run before its run is ended, per check: an object of check name → duration (`<n>s|m|h|d`), such as { "ui-stance-checks": "3h" }; a check not named has one hour; a check ended by its budget is reported as that, and refuses the landing',
        default: "{}",
      },
      {
        name: "checks",
        says:
          "when the landing checks, suites and model checks run: `continuous` runs every landing check on every landing; `checkpoint` has naima land run only the checks fastChecks names and write the others into the landing marker as owed (a `Checks-owed:` trailer), and has workers run only a build and their own new test; naima checkpoint, a gate step closing and a goal reached run what is owed, and a failed checkpoint blocks the gate",
        default: "continuous",
      },
      {
        name: "formatCheck",
        says:
          "the command that checks the project's files are formatted, such as `deno fmt --check`, written as words split on spaces and run without a shell: naima land runs it on the branch tip's files, as the landing check formatted, and refuses a branch for which it fails; unset, no landing checks formatting",
        default: "none",
      },
      {
        name: "checkpointCode",
        says:
          'the files behind the checkpoint\'s runs and the command that tests them: { "files": ["src/plugins/coordination/checkpoint*.ts", ...], "command": "deno test -A test/plugins/coordination/checkpoint-runs.test.ts ..." } — a path prefix or a pattern with * and **, from the project root or from the root of a submodule (a moved submodule pointer counts the files it changes); naima land runs the command, as the heavy landing check checkpoint-code, when a landing changes one of those files, and refuses the branch when it fails; the check runs on every landing when it is in fastChecks, and its time is the heavyBudgets entry of checkpoint-code, such as "3m"',
        default: "none",
      },
      {
        name: "fastChecks",
        says: "in checkpoint mode, the landing checks (by name, as naima docs lists them) that still run on every landing: a list of names",
        default: "[]",
      },
      {
        name: "heavyChecks",
        says:
          "the project's answer to how often heavy checks (a browser, a suite, model checking) run: `landing` at every landing, `checkpoint` at a checkpoint, `demand` only when asked (naima checkpoint, naima check --heavy), `off` never; written by naima heavy-checks together with checks, landingHost and verifyHost; unset, a project that already set checks, a host or checkpoint runs has answered by those, and one that set none has not answered, so naima asks the owner and runs no heavy check",
        default: "unset: the owner is asked",
      },
      {
        name: "checkpointChecks",
        says: "the landing checks a checkpoint runs whether or not a landing owed them: a list of names; empty means every heavy one",
        default: "[]",
      },
      {
        name: "checkpointRuns",
        says:
          'the commands a checkpoint runs in the background through naima run, such as the project\'s suite: a list of commands, or of { "command": "...", "host": "<declared host>", "name": "...", "budget": "2h", "paths": ["src/"], "alone": true } (a command with a host runs in that host\'s checkout, moved to the checkpoint\'s tip first; every one runs at low priority, under nice where the shell has it; paths are what it can be affected by, so that a release check reruns it only when one changed); naima checkpoint --status reads them, and a failing one blocks the gate and files or updates a bug; alone starts the suite only when every other run on its host is over, so that a suite that times the UI measures on an idle host; a result of the same commit is reused, never run again',
        default: "[]",
      },
      {
        name: "verifyHost",
        says:
          "the host a checkpoint's naima verify of every property that is not current runs on (naima verify --host): a host declared in the long-work plugin's hosts option; none, or `here`, verifies on this machine",
        default: "none: this machine",
      },
      {
        name: "backgroundChecks",
        says:
          "while the project plans its heavy checks (checks=checkpoint, heavyChecks=checkpoint), when a background run of them goes between a milestone's checkpoints: `nightly`, once a night, or `landings`, every backgroundEvery landings, or `off`; it runs where the heavy checks run, only when that place is idle, never blocks work, never runs twice on a commit, and reports only failures, as bugs and at naima hello",
        default: "nightly",
      },
      {
        name: "backgroundEvery",
        says: "with backgroundChecks=landings: how many landings start a background run, a whole number",
        default: "10",
      },
      {
        name: "checkPlanSince",
        says:
          "the day, YYYY-MM-DD, the project began planning its heavy checks per milestone: a planned checkpoint whose threshold was crossed before it is skipped, so that adopting the plan starts no checkpoint for work already done",
        default: "none: every threshold counts",
      },
      {
        name: "idleLoad",
        says:
          "the load per processor of this machine under which it counts as idle, so that a planned checkpoint or a background run may start on it; heavy checks never start while a heavy run of the person's own goes where they run, nor while they are paused (naima heavy-checks pause)",
        default: "0.5",
      },
      {
        name: "heavyChecksPaused",
        says:
          "true while the person has paused the heavy checks (naima heavy-checks pause, resume): no planned checkpoint or background run starts, and the one going stops without a result, its point due again",
        default: "false",
      },
      {
        name: "staleAfter",
        says:
          "hours without a sign of life (a commit, a step, a session note, a file changed and not committed) after which naima stale and naima summary list a branch as stale work: a positive whole number",
        default: "24",
      },
    ],
    dirs: [CLAIMS, PASSES, EVENTS, CHECKPOINTS],
    checks: [
      claimsResolve,
      staleClaims,
      claimsOnClosedItems,
      worktreePolicy(policy),
      trunkMoved,
      closedNotClaimed,
      sessionNoteAck,
      landingsAreMarkers(guarded ? { from: guardedFrom, accepts: takenByGuard } : null),
      landingsPaired,
      branchesPaired,
      diaryCheck(readPasses, diaryPerDay),
      changeNotesCheck,
      landingChecksExist,
      readyWorkWaiting(policy),
    ],
    commands: [
      openCommand(policy),
      claimCommand,
      release,
      claimsCommand(silentAfter, policy, sweeping),
      recoverCommand((ctx, branch) => claimsData(ctx, branch, silentAfter)),
      landing,
      landingCheckCommand,
      checkpointCommand,
      checkPlanCommand,
      heavyChecksCommand,
      fixCommand(policy, openWork),
      carryCommand,
      guardCommand(guarded),
      guardCheckCommand,
      pushCheckCommand,
      changesCommand,
      prune,
      lineCommand(policy),
      staleCommand(staleAfter, sweep),
      pass,
      handoverCommand({
        options: handover,
        claimsData: (ctx) => claimsData(ctx, undefined, silentAfter, policy.maxWorkers),
        writeNote: writeSessionNote,
        lastNoteAt: (ctx) => readPasses(ctx)[0]?.at,
      }),
      eventCommand,
      diaryCommand(readPasses),
    ],
    views: [timelineView(readPasses), diaryView(readPasses), linesView],
    facts: [lineFacts],
    home: import.meta.url,
    contributes: {
      explanations: [
        {
          id: "worker-started",
          before: { command: "open" },
          text:
            "Naima is giving this piece of work its own separate copy of the project, so several agents can work at once without getting in each other's way.",
        },
        {
          id: "landing",
          after: { command: "land" },
          text:
            "Finished work was merged into the main line and recorded, which is the only way it gets there, so the main line only ever holds work that is complete.",
        },
        {
          id: "trunk-guard",
          text:
            "Naima refused a commit made straight on the main line by hand, because work reaches it only through a recorded landing, which keeps the main line trustworthy; it never changes your own work.",
        },
      ] satisfies Explanation[],
      "ui-views": [
        claimsUiView((ctx) => claimsData(ctx, undefined, silentAfter, policy.maxWorkers)),
        timelineUiView(readPasses),
        diaryUiView(readPasses),
        notesUiView(readPasses),
        linesUiView,
        readyUiView(policy),
        workerDiffUiView,
        workerCostUiView,
      ],
      "landing-reports": [...(formatCheck.length ? [formattedLanding(formatCheck)] : []), ...(checkpointCode ? [checkpointCodeLanding(checkpointCode)] : [])],
      rules: { folder: "rules/", settings: { trunkGuard: String(guarded) } },
    },
    // The claims are a panel of naima ui, the timeline and the session notes tabs, when the ui plugin is loaded; without it, still commands and a view.
    // The diary rule is listed by naima rules when the rules plugin is loaded; without it, the check still notes.
    optional: ["ui-views", "rules"],
    points: [landingReportsPoint, claimsReportsPoint, goalOrderPoint],
    summary: [
      whereWeWere,
      linesSection,
      atRiskSection,
      inHand(silentAfter),
      workerLimitSection(policy),
      readySection(policy),
      staleSection(stale),
      sweepSection,
      commandSection,
      guardOffSection(guarded),
      heavyChecksSection,
      checkPlanSection,
      handoverSection(handover),
    ],
    jobs: [checkPlanJob],
    setup: [guardSetup(guarded)],
    hooks: [noClosingOwnWork, trunkOnlyTracker],
  }
}
