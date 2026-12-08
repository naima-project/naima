# Work on several goals at once: development lines

A development line is a long-lived branch for one goal of the project, such as the next release, kept apart from the [trunk](glossary.md#trunk) until the trunk
is ready to take it. Work for a later goal goes on its line while the trunk finishes the goal before it, or while the trunk is frozen. The agents run these
commands for you, unless you want to run them yourself.

## What a line is

A line is the branch `line/<gate>`, tied to one [gate](glossary.md#gate) of the trunk, its goal. Naima stores nothing about it: where it started, how far it
lags the trunk and when it was last updated all come from git. A line starts only from the trunk, never from another line.

```sh
naima line new release-1.2     # line/release-1.2, from the trunk
naima line list                # the open lines: gate, latest update, how far each lags, the items fixed on it
naima line use release-1.2     # this chat works on that line
naima line use --trunk         # this chat works on the trunk again
```

`naima line new` refuses a gate the project does not declare. The line starts with a commit of its own that changes nothing, so that every branch opened from it
carries a commit the trunk lacks: that is how Naima tells which line a branch belongs to.

## Work on a line

An item's work happens on its own branch ([several branches](several-branches.md)), but the branch starts from the line and lands back on it:

```sh
naima open export-speed --as ada               # from the line of the item's gate, or of this chat
naima land ada/export-speed                    # lands on line/release-1.2, and closes nothing
```

- `naima open` starts the branch from the line given with `--line <gate>`; else, when the item stands on a gate that has an open line, from that line; else from
  the line this chat works on; else from the trunk. `--trunk` always starts from the trunk. It says first where it starts: `on line line/release-1.2`.
- An item whose own goal comes before a line's goal never goes on that line, since it could never land: its goal would wait for the line, and the line for its
  goal. `naima open --line` refuses it, and with the chat on such a line, `naima open` starts it from the trunk and says why.
- `naima show` on the trunk says of an item fixed on an open line: `fixed on line line/<gate>, not yet on the trunk`.
- `naima land` of a branch of a line lands it on the line as one merge whose tree is the branch tip's. It closes nothing. The item stays fixed, named in the
  merge's `Fixes:` trailer, and is closed when the line lands. The trunk does not move.
- Before it lands on the line, the landing checks run on the branch's files, in the branch's worktree when it is clean at its tip, else in a checkout of the
  tip. A failing check refuses the landing. A proof that is not current is only said, since the line's landing on the trunk is the one that asks for it.
- The coordination option `maxWorkers` counts per line: the trunk is one line, each development line another.

The trunk keeps the board, and a branch of a line writes the tracker data of the work it holds, which travels with its code and reaches the trunk when the line
lands. On a line, and on a branch opened from one, Naima lets through:

- an item's own work: its fixed mark (`fixedOn`), its test runs, its session note and its change note;
- any write about an item the branch works on: an item its claim names, an item linked to one (such as the properties of a feature the branch formalises), and
  an item filed on the line, which the trunk does not hold: a note, a description, a field, a link, an attachment;
- the filing of a new item by a branch that holds a claim. The item is born on the line, and the line's landing brings it to the trunk.

Everything else is refused with a message saying to run the command in the trunk's checkout, where the line gets it at its next sync. That covers a change to an
item the trunk holds and the branch does not work on, a move of such an item, an event, a diary entry, and any change to `naima.json`, which changes only on the
trunk. Two branches that write the same item, or a branch and the trunk, meet as a merge conflict at the sync or at the landing, resolved as for code.

The UI never shows that refusal for what the owner does in it. With `naima ui` open on a line's checkout, a comment, a note, a decision, a move to a goal,
closing as won't fix, starting an item and the meeting actions run in the trunk's checkout under the same name, and the UI says "saved on main; the line gets it
at its next sync". When the trunk's checkout is missing or holds changes of its own in the item's files, nothing is written and the UI says so. An item filed on
the line is still written on the line.

## Keep a line up to date with the trunk

The trunk goes into a line, never the other way round, and never by a rebase.

```sh
naima line sync release-1.2
```

It opens a short branch `sync/<gate>` from the line in its own worktree and merges the trunk into it. When the merge is clean, it lands on the line at once,
with a `Sync:` trailer naming the trunk commit it took, and the short branch is removed. When the merge conflicts, it stops there: resolve the conflicts in that
worktree, commit the merge, and run `naima land sync/<gate>`.

A fix belongs on the trunk and reaches the lines by their next sync. Only a defect in code that exists only on the line is fixed on the line.

## Goals: their order, and when one is finished

Lines land in the order of their goals, so the gates have an order:

```sh
naima gate set release-1.2 --after launch     # release-1.2 comes after launch
```

Gates with a version are ordered by version, and gates with a due date by date; `--after` adds to that order and never replaces it, so a release named after
another goal still comes after every earlier release. A goal is finished when its version is released (a git tag carries it), or, for a gate with no version,
when it holds and its due date, if any, has come.

## Freezes

A freeze belongs to a goal, not to a line:

```sh
naima gate set launch --freeze 2026-11-01     # from that date until launch is finished
naima gate set launch --freeze ""             # the owner clears it
```

While a goal is frozen and not finished, no landing on the trunk may close a feature, wherever it comes from; fixes still land. Lines of later goals keep taking
features, since nothing on a line reaches the trunk. A line that holds only fixes may land on the trunk during its own goal's freeze. The owner can clear a
freeze at any time, which a frozen goal needs when one of its own features has not reached the trunk yet.

## Land a line on the trunk

A line lands when the trunk and the line are both ready:

- the trunk is ready when every goal ordered before the line's goal is finished and no freeze refuses what the line closes;
- the line is ready when it is up to date with the trunk and its goal holds on its tip.

```sh
naima line sync release-1.2
naima gate show release-1.2 --line   # the gate judged on the line's tip, and whether the line may land
naima land line/release-1.2          # one merge that closes every item fixed on the line
naima prune --branch line/release-1.2 --write
```

`naima land` refuses a line that is not ready and says why. A branch that was opened from the line and had not landed when the line did belongs to the trunk
from then on: bring it up to date with the trunk and land it there.

## Withdraw a fixed mark

When an item marked fixed on a line holds less than it claimed, the coordinator withdraws the mark, so the line's landing leaves the item open:

```sh
naima line unfix release-1.2 export-speed --reason "only the reader was built: the writer is left"
```

It puts one marker on the line, with an `Unfixes:` trailer naming the item and the reason in its message, and takes the item's `fixedOn` off the line's copy.
The item's work stays on the line and reaches the trunk with it. A later landing on the line that fixes the item marks it fixed again. Once the line has landed,
what is left of the item is best split off into an item of its own.

## Abandon a line

```sh
naima line abandon release-1.2
```

It tags the line's commits as `archive/line/<gate>`, so none is lost, and deletes the branch. Nothing is written on the trunk: the items fixed on the line are
open there again, since the trunk never saw their fix. A branch opened from the abandoned line cannot land anywhere; `naima line abandon` lists each one, and
`naima prune --branch <branch> --archive --write` removes it.

## What protects the lines

- The [trunk guard](commit-hooks.md#the-trunk-guard) also guards every `line/*` branch: a line takes only landings and withdrawn marks, and a commit made on it
  by hand is refused.
- `naima land` and the trunk guard refuse to put on the trunk a branch that carries commits of a line that has not landed, or commits of two lines, even for a
  merge that looks like a landing marker. Only the line's own landing brings its work. The check `landings-are-markers` reports a trunk that holds such work.
- `naima check`, `naima stale`, `naima recover` and `naima claim --preparing` measure a branch of a line against its line. `naima claim` refuses on a line, as
  on the trunk.
- Naima's settings in `naima.json` (the lock, the gates, the options) change on the trunk only. On a line, every command that would change `naima.json` is
  refused, `naima update` and `naima plugin` among them.

## Which line you are on

`naima line use` records this chat's line in the session record Naima keeps in the git directory, outside the repository. `naima open`, `naima claims` and
`naima queue --ready` follow it and say first which line they act on; `--line` and `--trunk` override it. `naima land` follows the branch's own line.
`naima hello` lists the open lines, each with its gate and latest update, and the line this chat works on. A worker needs none of this, since its branch shows
its line. Two chats in one checkout share one session record unless `NAIMA_SESSION` is set, so such chats name their line with `--line`.

Lines need the tracker committed with the code. A project that keeps its tracker in a repository of its own cannot use them yet.

## Heavy checks are agreed with you

A heavy check opens a browser, runs a test suite or model-checks. It costs your machines and time, so where and how often it runs is your choice. A project that
has a heavy check and has not answered gets the question, and no heavy check runs until it is answered: a landing leaves the check owed, and `naima checkpoint`
and `naima check --heavy` say the question and stop. The answer is one command:

```sh
naima heavy-checks checkpoint --host here    # at a checkpoint, on this machine
naima heavy-checks landing --host <host>     # at every landing, on a declared host
naima heavy-checks demand --host here        # only when asked: naima checkpoint, naima check --heavy
naima heavy-checks off                       # never; every start of a heavy check honours it
naima heavy-checks pause                     # hold them for now; the one running stops without a result
naima heavy-checks resume                    # let them go on
naima heavy-checks                           # show the answer, or the question
```

It records the coordination option `heavyChecks` and sets `checks`, `landingHost` and `verifyHost` with it. A project that already set `checks`, a landing host,
a verify host, fast checks or checkpoint runs has answered by those and keeps its choice. With `demand`, closing a gate step or reaching a goal starts no
checkpoint, and `naima checkpoint` runs one whenever you ask. With `off`, a checkpoint runs only the landing checks that are not heavy.

## Checks at checkpoints

By default every landing runs every landing check (the coordination option `checks` is `continuous`). A project in rapid development can set `checks` to
`checkpoint`. `naima land` then runs only the checks named by the option `fastChecks` and records the others in the landing marker as owed, in a `Checks-owed:`
trailer. Workers run a build and their own new test, nothing wider. `naima gates` lists what is owed since the last checkpoint.

A branch that changes what the checkpoint itself runs must not wait for the next checkpoint to find it failing. The option `checkpointCode` lists the files behind
the checkpoint's runs and the command that tests them; the landing check `checkpoint-code`, named in `fastChecks` and given a short time in `heavyBudgets`, runs
that command when a landing changes one of those files, and refuses the branch when it fails. `reference-current` does the same for the generated reference page.

### The check plan of a milestone

When heavy checks run at checkpoints, each milestone has a plan for them. Fast checks run at every landing. The heavy ones (the full suites, the model checks,
the browser checks, the audit) run at two checkpoints: once about half the milestone's items are closed, and once all of them are. A milestone of one item has
only the second. Then comes the release check. Naima starts each checkpoint itself, at the landing that crosses its threshold or at the hourly tick that finds
it crossed, and never earlier. `naima checkpoint <gate>` is refused while no point of the plan is ready, and says when the next one comes. A project that adopts
the plan with work already done sets the option `checkPlanSince` to that day, and a threshold crossed before it is skipped.

```sh
naima check-plan                  # every milestone's plan: its points, their state and how long each is expected to take
naima check-plan release-1.2      # one milestone
naima checkpoint release-1.2 --release   # the release check, once the full checkpoint passed
```

A point is waiting, ready, running, passed or failed. Its expected duration is the mean of the last checkpoints that ran, or the longest budget of the project's
suites when none has run. `naima gates` adds the plan under each milestone, and Home's river marks each checkpoint with a small tick.

Heavy checks run where the project's heavy checks run, by the same rules everywhere. By default that is this machine. Naima starts a heavy run only when the
machine is idle: none of your own heavy runs (anything you started with `naima run`) is going, and its load per processor is under the option `idleLoad` (0.5 by
default). Each run goes at low priority, under `nice` where the shell has it, within its time budget. When your own heavy work starts while a checkpoint runs,
or when you pause the heavy checks, the checkpoint stops without a result and its point is ready again for the next idle moment. With a named host
(`naima heavy-checks checkpoint --host <host>`), the runs go there by the same rules. Only one checkpoint runs at a time.

A result belongs to the commit it ran on, and Naima never computes it again for that commit. A second checkpoint on the same commit takes the results already
recorded, and so does the release check. When nothing landed after the full checkpoint, that checkpoint is the release check. Otherwise the release reruns only
what the later commits can affect: the checks their landings owe, the suites whose `paths` they change, the properties they make not current. A failed
checkpoint blocks the milestone until a later one passes. A landing that comes in while it runs does not hide the failure.

Between milestones a background run checks the trunk: nightly by default, every few landings with the option `backgroundChecks` set to `landings`
(`backgroundEvery`, 10 by default), or never with `off`. It follows the same rules, never runs on a commit that already has results, and blocks nothing. It says
nothing when it passes. When it fails, it files a bug for each failing check or suite, and `naima hello` says so until a later background run passes.

A checkpoint also runs the project's test suites and model checks in the background through `naima run`. The coordination option `checkpointRuns` lists the
commands, each a plain command or an object with a `command`, a `host`, a `budget` and the `paths` it can be affected by:

```json
"checkpointRuns": ["deno task verify", { "command": "deno task verify", "host": "<host>", "name": "suite", "paths": ["src/", "test/"] }]
```

A command with a host runs in that host's checkout, which `naima checkpoint` first moves to the checkpoint's tip. A transfer to a host is dropped after about 30
seconds without an answer, runs at most ten minutes, and is tried twice more; one that still fails fails the run, with the reason. The checkpoint also runs
`naima verify` on every property that is not current, on the host named by the option `verifyHost`, or on this machine when none is named.

When the project declares metrics ([metrics](metrics-and-budgets.md)) and the data holds no record of the tip, the checkpoint also measures them, as a run named `metrics`,
on the host named by `verifyHost`, in the same checkout of the tip: `naima metrics run --record --emit` there. The metrics include the whole test suite and the
coverage, so they are never measured on the machine the checkpoint starts from; with no `verifyHost`, the checkpoint says that it records none. When the run is
over, `naima checkpoint --status` writes the record it printed in the data directory, beside the checkpoint's own, and it is committed with it. A metric that
misses its bound does not fail the run; a number that could not be taken does.

`naima checkpoint` returns once the runs have started. `naima checkpoint --status` reads each of them and, when all are over, settles the record as a pass or a
failure, and `naima checkpoint --wait` waits for them, reading them again every minute. A run that fails fails the checkpoint, blocks the gate, and files a bug titled "Checkpoint run <name>
fails" (or adds a note to the one already open). So does a run that stays silent past its `--stale` window: it fails at once, and its record names the run, how long
it has been silent and the last thing it said it was waiting for, instead of the checkpoint waiting out the run's whole time budget; `naima run stop <run>` ends it. While the runs go, the gate is blocked as running. `naima gates` shows the last checkpoint's result, each
run's, and what is still owed. A record copies a run's failure text with host names, home paths and user names replaced by `<host>`, `<path>` and `<user>`. In a
checkout of a development line, the options that say where and when heavy checks run (`heavyChecks`, `checks`, `landingHost`, `verifyHost`) take the trunk's
recorded values, since the line's copy of `naima.json` may predate the owner's choice. The line's own value is used only when the trunk records none.
