// The plugin API: everything a plugin may use of the core, and nothing else.
// A plugin inside the program imports it from this file; any plugin — one a
// project pins from outside the program too — receives the same functions as
// the second argument of its factory, with its own scope, and so needs no
// import at all. Everything the entry point, the loader and the tests use
// besides is in ./internal.ts, which no plugin may import: test/arch.test.ts holds it.

export type * from "./types.ts"
import type * as Api from "./api.ts"
import type { PluginScope } from "./types.ts"

/** What a plugin's factory receives as its second argument: this whole API, with the plugin's own scope. */
export type PluginApi = Omit<typeof Api, "CONTRACT" | "OLDEST_CONTRACT"> & PluginScope & { readonly contract: number }

export { CONTRACT, OLDEST_CONTRACT } from "./contract.ts"
export {
  type CheckMode,
  checkMode,
  checkpointAfter,
  checkpointBlock,
  checkpointChecks,
  checkpointLines,
  type CheckpointRecord,
  type CheckpointRun,
  checkpointRuns,
  type CheckpointRunSpec,
  CHECKPOINTS,
  type CheckResult,
  CHECKS_OWED,
  fastChecks,
  lastPass,
  owedLine,
  owedNames,
  owedSince,
  owedTrailer,
  readCheckpoints,
  resultsAt,
  updateCheckpoint,
  verifyHost,
  writeCheckpoint,
} from "./checkpoints.ts"
export {
  backgroundDue,
  backgroundFailures,
  type BackgroundSchedule,
  backgroundSchedule,
  budgetMinutes,
  CHECK_POINTS,
  type CheckPoint,
  countedRecords,
  duePoint,
  expectedDuration,
  heavyPaused,
  idleLoad,
  type IdleVerdict,
  idleVerdict,
  isCheckRun,
  type ListedRun,
  type LoadProbe,
  lowPriority,
  type MilestonePlan,
  minutesSays,
  NIGHT,
  placesOf,
  PLAN_POINTS,
  planActive,
  planLine,
  planOf,
  type PlanPoint,
  type PlanPointName,
  type PlanState,
  reusedAll,
  systemLoad,
  thresholds,
} from "./check-plan.ts"

export {
  HEAVY_OPTION,
  HEAVY_WHEN,
  type HeavyAnswer,
  heavyAnswer,
  heavyQuestion,
  type HeavyUse,
  type HeavyVerdict,
  heavyVerdict,
  type HeavyWhen,
} from "./heavy.ts"

export { bool, type Flags, pairs, parse, type Parsed, positiveInt, str, strs, usageError } from "./args.ts"
export { appliesTo, enumRank, fieldError, type FieldRef, fieldsOf, fieldValue, fieldValues, parseFieldValue, setFieldValue, type ValueOf } from "./fields.ts"
export {
  ATTACHMENTS,
  beforeTextWrite,
  createItem,
  isUuid,
  joinProse,
  listDirs,
  META,
  moveItem,
  NOTES_HEADING,
  README,
  readReadme,
  saveMeta,
  saveProse,
  slugify,
  splitProse,
  today,
  uniqueSlug,
  writeJson,
  type WriteOptions,
} from "./item.ts"
export { storedLinks } from "./repo.ts"
export { currentSession, filerRole, sessionLine, setSessionLine } from "./origin.ts"
export {
  AGENT_OWN,
  type Comment,
  commentsOf,
  forPersonAtKeyboard,
  HISTORY,
  historyOf,
  type Order,
  orderedBy,
  orderingPeople,
  orderingPerson,
  orderLine,
  type Person,
  personAtKeyboard,
  samePerson,
  WAITS_ON,
  waitsOnOf,
} from "./people.ts"
export { type For, type WaitingEntry, waitingLine, waitingOn, waitingPoint, type WaitingRow, type WaitingSource, type WaitsFor } from "./waiting.ts"
export { adapter, ADAPTERS, type AgentAdapter } from "./adapters/index.ts"
export {
  acceptance,
  AGREED,
  agreedAt,
  type AgreedCheck,
  agreedFor,
  type Agreement,
  agreementIn,
  type Approval,
  APPROVALS,
  askedBy,
  type Change,
  changesOf,
  fingerprint,
  judged,
  type Judgement,
  JUDGEMENTS,
  proofVersion,
  rulesIn,
  RUN_PREFIX,
  staleBy,
  STATE_SAYS,
  treeAt,
  unaccepted,
  type Verdict as ContractVerdict,
  verdictOf,
} from "./acceptance.ts"
export { closedOnTip, recordsOnTip, type TipRecord } from "./closes.ts"
export { checkoutAt, contextAt, contextIn, contextOfProject, type IO } from "./context.ts"
export { type KnownProject, knownProjects, UI_SWITCH, UI_SWITCH_ENV, type UiSwitch } from "./projects.ts"
export { READY, readyQueue, type ReadyRecord, readyRecord } from "./ready.ts"
export { explain, EXPLAINED_DIR, explainedFile, explainedRefusal, explainsOn, type ExplainSwitch, type Explanation, explanationsPoint } from "./explain.ts"
export { groupBy } from "./collections.ts"
export { isProgramName } from "./program-name.ts"
export {
  ALLOW_PRIVATE,
  allowanceLine,
  findPrivate,
  guardPrivate,
  KEEP_REASON,
  KINDS,
  PRIVATE_DATA_MODES,
  PRIVATE_DATA_OPTION,
  type PrivateContext,
  privateContext,
  type PrivateData,
  privateDataOf,
  type PrivateFinding,
  redactPrivate,
  userConfigDir,
} from "./private.ts"
export { trackerExposure } from "./exposure.ts"
export { callerEnv } from "./launched.ts"
export { EXIT, isInternal, message, NaimaError } from "./errors.ts"
export { tarCommand } from "./releases.ts"
export { isRegularFile, mayRun, NEVER_SOURCE, pathMatches, readText, walkFiles, writeFileAtomic } from "./files.ts"
export {
  byUrgency,
  FILLED,
  hasFlag,
  hasTrait,
  isEvidenceType,
  isOpen,
  isRetired,
  label,
  linked,
  proves,
  refutes,
  RETIRED,
  statusDef,
  urgency,
} from "./lifecycle.ts"
export { refutedAt } from "./refuted.ts"
export { flagsOf } from "./vocabulary.ts"
export {
  addLink,
  alongside,
  atSessionStart,
  type BoardData,
  boardData,
  type BoardRow,
  goalsAtSessionStart,
  greetingsAtSessionStart,
  type ItemData,
  itemData,
  type ItemLink,
  offersAtSessionStart,
  renderBoard,
  setFields,
  summarySections,
  typeOrThrow,
} from "./base.ts"
export { type CheckReport, runChecks } from "./check.ts"
export { ATTRIBUTION_FIELDS, attributionGaps } from "./attribution.ts"
export { type Credit, creditsMarkdown, creditsOf, creditsText, NAIMA_ATTRIBUTION } from "./credits.ts"
export {
  behaviourOf,
  type ChangeNote,
  CHANGES,
  CHANGES_CONFIG,
  isNotePath,
  noteGroups,
  notesBetween,
  parseChangeNote,
  releaseNotes,
  unnoted,
} from "./changes.ts"
export {
  type AcrossOptions,
  allRefNames,
  type BranchFile,
  commitExists,
  commitOn,
  currentBranch,
  filesAt,
  firstCommit,
  forgetGitReads,
  gitDirsOf,
  gitOrNull,
  gitPath,
  gitReadScope,
  gitReadScopeSync,
  gitReason,
  type GitRun,
  headCommit,
  isAncestor,
  isGitRepo,
  mustGit,
  ownIdentity,
  projectFiles,
  readAcrossBranches,
  readGitAhead,
  readScope,
  refsWorthReading,
  runGit,
  runGitAsync,
  SETUP_STEPS,
  SETUP_TRAILER,
  setupCommit,
  type SetupStep,
  type StagedChange,
  stagedChanges,
  textsAt,
  toplevel,
  trunk,
  withTextsAt,
  type Worktree,
  worktrees,
} from "./git.ts"
export { DATA_FILE, DEFAULT_DATA, PROJECT, TRACKER_DIR, trackerOf } from "./layout.ts"
export {
  type ConversationMessage,
  conversationOf,
  locateSessionTranscript,
  type LongTimeoutCall,
  longTimeoutCalls,
  setupPaths,
  type TranscriptEntry,
  transcriptRoots,
  type TranscriptTail,
  type WorkerPlace,
  workerTranscript,
} from "./adapters/index.ts"
export {
  CHAIN_FILE,
  chainedHookLines,
  chainedHooksPath,
  checkedOutSubmodules,
  CLI_TRAILER,
  cliCommitMessage,
  CODE_TRAILER,
  commitTrackerPaths,
  DELEGATE_MARK,
  delegateHook,
  HOOKS_DIR,
  HOOKS_OFF_KEY,
  installTrailerHooks,
  naimaHooks,
  namesOwnHooks,
  ORDERED_BY,
  pairedBranch,
  pairTracker,
  pointHooksPath,
  pointSubmoduleHooksPaths,
  readHookText,
  SIBLING_FILE,
  TRACKER_TRAILER,
  trackerChanges,
  trackerPath,
  trailerHookCurrent,
  trailerOf,
  writeDelegates,
  writeGitHook,
} from "./repos.ts"
export {
  checkpointRef,
  checkpointTreeName,
  checkpointTrunkRef,
  clearLauncherEnv,
  dropRef,
  dropRefCommand,
  type Exec,
  HOST_LAUNCHER_ENV,
  hostTreeLine,
  PAUSES_MS,
  realExec,
  sendTipWith,
  sleepSync,
  trackerFolder,
  TRANSFER_LIMIT_MS,
  transferEnv,
  verifyRef,
} from "./send.ts"
export { ensureCommand } from "./command.ts"
export { githubRepo } from "./visibility.ts"
export { WAIVERS } from "./waivers.ts"
export {
  askHost,
  askHostsInBackground,
  cmdEscape,
  cmdQuote,
  DEFAULT_REMOTE_NAIMA,
  type Host,
  type HostAnswer,
  type HostShell,
  hostsInBackground,
  noHost,
  projectHosts,
  readHosts,
  remoteCommand,
  shellQuote,
  sshArgs,
  windowsArg,
  windowsCommandLine,
} from "./hosts.ts"
export { installedPython, PYTHON } from "./python.ts"
export { installedUv, UV } from "./uv.ts"
export {
  CODEGEN_MISSING,
  findCodegen,
  installDirOf,
  installedProgram,
  type InstalledToolRef,
  platformKey,
  PLATFORMS,
  programFile,
  RECEIPT,
  toolsDir,
} from "./tools.ts"
export { cell, code, sentence, table } from "./markdown.ts"
export { align, cloneIntoNewWorktree, isClone, short, type Target } from "./program.ts"
export { posixRelative } from "./config.ts"
export { commandGaps, commandSection, FIELD_KINDS, optionsTable } from "./points.ts"
export { contributionsOf } from "./manifest.ts"
export { parseFrontMatter, sectionsOf, unwrapped } from "./frontmatter.ts"
export { shortOrId } from "./names.ts"
export { cliCommands } from "./entry.ts"
export { asRendered, type Format, FORMATS, linesAs, rendered } from "./rendered.ts"
export {
  type Count,
  estimate,
  grownEstimate,
  NO_PROGRESS,
  type Progress,
  PROGRESS_TIMING,
  type ProgressEstimate,
  progressFor,
  type ProgressLine,
  progressLineOf,
  progressReporter,
  type ProgressSample,
  readProgressLine,
  type ReporterOptions,
  sameStage,
  showCount,
  showDuration,
  showProgress,
  showRate,
  stageTotal,
} from "./progress.ts"
export { announceProgramMoved, type ProgramMoved, programMoved } from "./program-moved.ts"
export { checkpointRunsDir, siblingRuns, siblingTrees } from "./checkpoint-trees.ts"
export { type JobOutcome, type Level, MESSAGE_PREFIX, messageId, messageLine, type Notice, stateDir, tickDir } from "./tick.ts"
export { dirtyIn, insideData, rememberTrunkWrite, trunkCheckout, trunkOverlay, trunkOverlayStamp, trunkSide } from "./trunk-writes.ts"
export { developmentLine, LINE_BRANCH_PREFIX, type OnLine, refuseConfigOnLine, trunkOnlyRefusal, whereOnLine } from "./trunk-only.ts"
export { spawnSyncFed } from "./spawn-fed.ts"
