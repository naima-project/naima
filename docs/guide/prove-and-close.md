# Prove and close

Saying that something is fixed is only a claim, so an [item](glossary.md#item) is closed only once something proves the fix
([three states](rules.md#fixed-resolved-and-closed-are-three-states)). This page goes through the steps. [The tutorial](tutorial.md#6-fix-it) runs the whole path
for real. The agents run these commands for you, unless you want to run them yourself.

## 1. Mark it fixed

Once the change has been made, mark the item fixed.

```sh
naima set export-drops fixedOn=2026-10-01
```

The item is now [fixed](glossary.md#fixed). `naima check` notes that nothing verifies it yet, and `naima land` refuses the branch that marks it fixed until the
test of the next step is linked, or `--no-proof "<reason>"` says why no test can show it. The marker keeps the reason in a `No-proof:` trailer.

## 2. Write the gesture as a test item

```sh
naima new tests "Export keeps the alpha channel" --set runBy=agent
naima link export-keeps verifies export-drops
```

The test's page holds the [gesture](glossary.md#gesture), written so that someone who wasn't there can perform it. It says where to be, what to do and what must
appear. When the fix has that side to it, it also says what must not appear.

[`runBy`](glossary.md#run-by) says who can settle the test.

| If it is settled by…                                                           | `runBy`                                                                         |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| a command: a unit test, a script, a search                                     | `agent`                                                                         |
| driving the running software: clicking, a screenshot                           | `agent-hands`                                                                   |
| only a person: how it looks or feels, a decision, a credential, a physical act | `human`, and `humanBecause` (`judgement`, `decision`, `credential`, `physical`) |
| an artifact nobody here can make: a signed build, a second machine             | `build`                                                                         |

```sh
naima new tests "Export looks right on a phone" --set runBy=human --set humanBecause=judgement
```

`naima check` fails when `runBy=human` has no `humanBecause` ([the rule](rules.md#work-handed-to-a-person-says-why)).

## 3. Perform it, keep the evidence

Whoever runs the test does what the page says. They attach what they saw (the output, a screenshot, a number) with `naima attach`, which puts the file in the
test's `attachments/` folder and records with `--own` that it is theirs. Then they set the result.

```sh
naima attach export-keeps run.txt --own
naima set export-keeps status=passed      # or failed, or partial
```

| Status    | Means                                                                                         |
| --------- | --------------------------------------------------------------------------------------------- |
| `passed`  | it holds, and the page carries the measurement, so this [proves](glossary.md#proves) the item |
| `failed`  | it does not hold, so this [refutes](glossary.md#refutes) the item and blocks closing          |
| `partial` | performed in part; the page lists what is left as `- [ ]` lines                               |

The test also records what kind of evidence was kept. The kinds run from strongest to weakest.

| Rank | `evidenceKind`  | The evidence                                                                            |
| ---- | --------------- | --------------------------------------------------------------------------------------- |
| 1    | `owner-gesture` | the owner performed the gesture and saw the result                                      |
| 2    | `observation`   | a screenshot, a log line or a number, kept with the item                                |
| 3    | `live-read`     | the live state, read by tooling: a query, an API call, the running program's own answer |
| 4    | `diff`          | a before-and-after comparison: counts, sizes, outputs                                   |
| 5    | `inspection`    | "the code looks right", which proves nothing                                            |

```sh
naima set export-keeps evidenceKind=observation
```

A number counts only next to what it is compared with, such as before and after, or expected and seen. `naima check` notes any passed test whose `evidenceKind`
is `inspection`.

A test that verifies a bug is a regression test. Run it on the code from before the fix, where it should fail (red), then on the fixed code, where it should pass
(green). Write down the day it failed and keep both runs.

```sh
naima set export-keeps redSeen=2026-01-13
```

`naima check` notes a passed regression test with no `redSeen` (`regression-test-saw-red`).

Two more notes keep the pages current. Each can be raised to a problem, or switched off, under `plugins.trackers.checks` in `naima.json`.

- An open item has an unticked `- [ ]` clause that names a test which has already passed, as `tests/<slug>` or as "the linked test"
  (`unticked-clause-names-passed-test`). Tick the clause, or reopen the test.
- An open test marked `runBy: agent` says on its page that it couldn't run because something was held up (`test-excuses-itself`). An agent's gesture depends on
  no one else, so the agent should run it now, or say who has to. The phrases the check looks for are the `excusePhrases` option of the `trackers` plugin.

### Tests a suite runs

When the gesture is an automated test in one of the project's [test suites](metrics-and-budgets.md#record-the-test-suites-test-by-test), nobody attaches its
output or sets its status by hand. The test item names the tests it stands for in `testNames`, a field that exists once the project declares a suite.

```sh
naima set export-keeps testNames="export > keeps the alpha channel"
```

Each time `naima metrics run --record` records a run of the suite, the item gets the result: its status becomes `passed` or `failed`, the results are attached with
the commit and each failure's message, and `evidenceKind` becomes `observation`. `redSeen` is set when the test passes after a recorded run in which it failed. For
a regression test, record a run on the code before the fix, where it fails, and another on the fix, where it passes. Both stay in `naima-data/test-runs/`.

## Optional: a session for the sitting itself

Usually the test's own page and status say enough. When several tests were run together, or something was noticed beyond one test's result, a `sessions` item (in
the `planning` plugin) keeps a dated record that is only added to, never edited to change what happened.

```sh
naima new sessions "2026-11-03 export sitting"
naima link sessions/2026-11-03-export-sitting records export-drops-test
naima set sessions/2026-11-03-export-sitting sittingRun=export-sitting-1
```

`sittingRun` groups the sessions of one sitting.

## 4. Name the commit

```sh
naima set export-drops commits=3f2c1a9
```

`commits` lists the git commit hashes of the code on the trunk that fixed the item. Hashes are never filled in afterwards by guessing. When the item lands with
`naima land`, the landing adds its marker here, and this step is already done.

When the fix lives in another repository, such as a stance, a plugin or Naima itself, name its commit there as `<repository>@<hash>`:

```sh
naima set export-drops commits=https://github.com/naima-project/naima-stance-ui@a48955f
```

That commit counts when the repository is one the project declares and the commit is on its default branch. The declared repositories are the Naima the project
runs (`source` in `naima.json`), every plugin pinned from git (an adopted stance among them), and those in `plugins.trackers.options.repositories`. Naima reads
the repository with git and keeps a copy of its commits only. When it can't be read, offline for instance, `naima close` and `naima check` say the commit cannot be
checked, and it doesn't count.

## 5. Close it

When the item lands with `naima land`, the landing closes it if it is fixed and its proof has passed, in a commit on the trunk right after the marker. If the proof
has not passed yet, the landing says it is waiting, and the later landing that marks the proof passed closes the item. To close it by hand:

```sh
naima close export-drops
```

The item moves to `closed/`, taking its [proof](glossary.md#proof) with it. `naima check` fails on an item that is fixed, proven and landed but still open
(`proven-but-open`). It lists each item fixed and waiting for its proof as a note (`fixed-waiting-for-proof`). `naima hello` says both.

Naima refuses to close an item, by hand or in a landing, in these cases:

- It isn't fixed, or nothing that verifies it has passed.
- Something that verifies it refutes it, such as a failed test.
- Its proof is no longer current, because the model of a property, a file it includes or the tool's version has changed since the run. Run `naima verify` again.
- None of its `commits` is a real commit reachable from the trunk, or a commit of a declared repository on that repository's default branch.
- The branch you are on [claims](glossary.md#claim-file) it. Close the item from the [trunk](glossary.md#trunk), after the merge, once someone other than whoever
  made the fix has checked the proof ([the rule](rules.md#whoever-fixes-does-not-also-close)).

`naima close --force` overrides the last two. It is meant for the person who owns the [evidence](glossary.md#evidence), for instance when someone else performed
a proof that is recorded here.

The `commits` rule applies from a set date, `plugins.trackers.options.commitsRequiredFrom` in `naima-tracker/naima-data/naima.json` (2026-10-01 by default). An
item closed before then is not checked for a commit. One closed on that very day was grandfathered with `commits=legacy`, which is never a guessed hash and never
enough for `naima close` itself. `naima check` reports a closed item from that date onwards that has neither a commit nor `legacy`, and any item whose `commits`
names a hash git doesn't have.

### A review or a decision

Some todos have no code to fix and no test to pass: a review of changes with the owner, or a decision to take. Their work is a judgement, written in the item's
notes. Mark such a todo with its kind and, when it is finished, its status. Then close it with a reason instead of a proof.

```sh
naima set review-last-two-days kind=review status=done
naima close review-last-two-days --reason "each change reviewed with the owner; the decisions are in the item's notes"
```

Only a todo whose `kind` is `review` or `decision`, and whose status is `done` or `dropped`, can be closed this way. Naima asks for no `fixedOn`, proof or commit,
and keeps the reason in `closedBecause`. `naima check` lists every such item as a note (`closed-without-proof`) with its reason. The notes of such a review
usually reach the trunk on a branch that changes only tracker data, landed with `naima land <branch> --tracker-only "<reason>"` ([several
branches](several-branches.md)).

## Retire what no longer applies

Sometimes an item will never be fixed or proven because it stopped applying: a property whose model was deleted when the design changed, a requirement the owner
gave up, a todo filed twice by mistake. Retire it, and only when the owner says so.

```sh
naima retire scheduler-no-deadlock --reason "its model was deleted with the old scheduler design" \
  --replaced-by scheduler-v2-no-deadlock --consent "yes, retire the two old scheduler properties"
```

Any type of item can be retired. It moves to `closed/` with the status `retired`. Its `retiredBecause` field keeps the reason, `retiredConsent` keeps the owner's
yes in the agent's words, `closedFrom` keeps its former type and `closedOn` the day. `--replaced-by` is optional. It links the item to whatever took its place,
and that item shows the link back as `replaces`. There is no delete: an item filed by mistake is retired with "filed by mistake" as the reason.

A retired item drops out of every queue, gate and long run, and `naima hello` stops mentioning it. `naima show` still reads it and `naima list closed --status
retired` lists them all. The timeline and `naima diary` show each one on its day, with its reason.

Retiring must not become a quiet way to get rid of a failing proof, so it stays visible:

- `naima check` lists every retired item as a note (`retired-items`) with its reason and the consent.
- A gate that depended on a retired item, or on a proof of one of its items, shows it under `naima gates` as `! depended on …`, with the reason.
- A requirement stops counting a retired test or property as its proof. If the requirement is `met` and has no other passed proof, `naima check` reports a problem
  that names the retired proof.

Only `naima retire` sets the status `retired`. Setting or removing it by hand is refused. When a property's model or formula file no longer exists, `naima verify`,
`naima check`, `naima gates` and `naima hello` say "model file missing" (or "property file missing") and suggest `naima retire`.

## Properties, proven by a tool

A [property](glossary.md#property) is proven by a [verifier](glossary.md#verifier), which is a model checker, instead of by hand. `naima verifiers` lists the
available verifiers. `naima verify <property>` runs one and attaches the run. That is the only way a property becomes `holds`; `naima set` can't do it. A long
verification reports its progress, such as how many of the requested properties are done and, for mCRL2, the states explored and the equations generated.

The run records every file the tool read (the model and each file it includes), one digest over all of them, and the tool's version. If any of them changes,
`naima check` reports that the property is no longer current, and `naima verify` has to run again. Files are hashed by the content git commits, so CRLF line
endings count as LF and a run made on a Windows checkout is current on any other.

A run already made is not made again. A run is identified by its digest, the tool's version, the property, the verifier, the model and `verifierOptions`. When
`naima verify` finds an earlier run with the same identity that reached a verdict (`holds` or `violated`), it takes that verdict, says `reused` and names the run.
A model you changed and changed back gets its old verdict at once. A run that ended in an error is always made again. To run a property again anyway, give a
reason, which is kept in the new run's record.

```sh
naima verify <property> --force "the first run was cut short by a reboot"
```

Every run stays in the property's `attachments/`. The tool's output is redacted before it is attached: the project's folder becomes `<root>`, and home-directory
paths, machine or user names and addresses become `<path>`, `<host>`, `<user>` and `<ip>`.

Some flags change only what a tool prints. A verifier declares which ones, and `--tool-args` passes them; anything else is refused. For mCRL2 they are
`--verbose` and `--timings`. They are kept in the run's record as `toolArgs` but are not part of its identity, so give `--force` with a reason to make a new run
with them. The flags start with a dash, so they follow an `=`.

```sh
naima verify <property> --tool-args="--verbose --timings" --force "to see how long each tool takes"
```

A heavy check can run on another machine declared as a [host](long-work.md#on-another-machine).

```sh
naima verify <property> --host lab
naima run verify-lab --budget-time 8h -- naima verify --all --host lab     # hours-long: runs here, keeps the ssh connection
```

Naima sends the commit this checkout is at to the host. The copy of Naima there runs the verifier on a checkout made for the run, without submodules, and prints the
run. The run is attached here with `host` set to the machine's name, and kept only when it was made on exactly what this checkout has. Uncommitted changes to what
the verification reads make the command refuse, so commit them first. The tool's version is the host's, and `naima check` says so when it differs from this
machine's.

### The mCRL2 model checker

Naima ships one model-checking verifier, mCRL2, in a separate plugin that needs mCRL2 installed on the machine. Because it starts a program, it stays off until
`naima.json` names it.

```json
"plugins": {
  "verifier-mcrl2": {}
}
```

The model is an mCRL2 specification. The property is a modal mu-calculus formula, written in `property` itself or kept in an `.mcf` file, in which case
`property` holds that file's path from the project root.

```sh
naima new properties "the switch never deadlocks"
naima set <property> verifier=mcrl2 model=models/switch.mcrl2 property=models/no-deadlock.mcf
naima verify <property>
```

The property holds when mCRL2 says `true`. When it says `false`, the sequence of steps that breaks the formula is attached as the counterexample. The tools come
from the directory in `plugins.verifier-mcrl2.options.bin`. Without it, they come from the mCRL2 that `naima tools install mcrl2` installed ([tools](tools.md)),
then from `PATH`. A `bin` written on one machine may not exist on another, since `naima.json` is shared. There the verifier says once that the directory is
missing and takes the installed mCRL2, then `PATH`. A missing tool makes the run an error whose output begins `tool missing:`, never a `holds`.

For models with few states but heavy data, the standard route can spend hours rewriting data. The **LTS route** generates the state space once and checks each
formula on a shrunk copy of it, which takes seconds per property. Choose it in `verifierOptions`.

```sh
naima set <property> 'verifierOptions={"route":"lts","threads":8,"maxStates":50000000}'
```

Naima picks, for each formula, the most shrinking method that keeps its answer, and the run's record says which and why. `maxStates` stops generating at that many
states and records the run as `unknown`. `"route":"cross-check"` runs both routes and holds only when they agree. Run it once on a model small enough for the
standard route before relying on the LTS route alone. A counterexample from the LTS route shows each hidden action as `tau`.

`verifierOptions` takes only options that leave the answer as it is. Any other key is an error that names the accepted ones. Two options change how fast the
tools go. `linearise` set to `"no-rewrite"` can make them about twice as fast on some models and hours slower on others, so try it model by model. `rewriter` set
to `"jittyc"` (the compiled rewriter) is much faster on large state spaces. The [reference](../reference/reference.md#verifier-mcrl2) lists every option, where
`rewriter` can be set, what a run records, and the `summandConditionLimit` behind the note `mcrl2-summand-conditions`
([how to keep conditions small](design-with-a-model.md#keep-generated-models-small)).

### The checks of naima-codegen

[naima-codegen](https://github.com/naima-project/naima-codegen) writes a model's state machine as code
([generate the code](design-with-a-model.md#generate-the-code-from-the-model)), and its `check-refinement` command checks the generated machine against the model.
The verifier `naima-codegen` comes with Naima and needs no plugin. It runs those checks through `naima verify`, so each check leaves a run with its evidence. The
`model` of the property is the codegen project's `codegen.toml`. The `property` says which check to run:

- `refines` runs `naima-codegen check-refinement`. It holds when every check that the generated machine stays inside the model holds. The failing checks are the
  counterexample.
- `properties` runs `check-refinement --properties`, which checks every property item of the codegen project on the refined systems.
- The path of one of those items' `.mcf` files, from the codegen project, judges the property on that file alone.
- `program` is for another `model`: a `.mcrl2` file that is a whole program, with its parallel processes. It runs `naima-codegen check-program`, which compiles the
  program and compares its steps, in every state that it reaches, with those that mCRL2 gives, by strong bisimilarity. It is `violated` only when a difference was
  found; a tool that fails, or a model that is refused, is an error, and what is the same only up to silent steps is not taken for the same.

```sh
naima new properties "the generated form stays inside its model"
naima set <property> verifier=naima-codegen model=form/codegen.toml property=refines
naima set <property> 'verifierOptions={"group":"small"}'
naima verify <property>
```

`verifierOptions` may name the codegen project's directory in `project`, limit the run to some groups in `group`, skip the trace inclusion check with
`"noModel": true`, and end a long run with `timeoutSeconds`. The run reads every file of the codegen project, so a change to any of them, a regeneration included,
makes the property no longer current. A project naima-codegen refuses is recorded as an error whose output begins `refused:`.

For `program`, `verifierOptions` may name in `against` the model that mCRL2 reads instead, where the program creates processes and mCRL2 cannot linearise it: the
same with all of them there from the start. `sourceRoot` is the folder that the includes may not leave, when it is not that of the model.
`maxStates` is the most states to explore: a run that passes it is `unknown`, and so is one in which mCRL2 gives two answers. The run reads the model, the files that
it includes and the one in `against`. It needs cargo and the mCRL2 tools.

`naima tools` does not install naima-codegen, and it has no releases yet. The verifier is made for one commit of it. Clone the repository, check out that commit
and put its `naima-codegen` script on `PATH`. The script runs through uv (`naima tools install uv`), which fetches the Python and the mCRL2 tools it needs.

```sh
git clone https://github.com/naima-project/naima-codegen
git -C naima-codegen checkout e6ce4ab847d2c2216a6b7b44acc53a9fa5544c1d
```

Each run records the commit the script runs from, with a note when it isn't the pinned one. Without the script, the run is an error whose output begins
`tool missing:`.

## Proving a change to a model

When an item changes a model, such as a bug in a protocol or a feature that adds a buffer pool, the linked property must show that the change made a difference. A
property that holds both before and after says nothing, because it may hold for a reason unrelated to the change. So run the property twice: on the model before
the change, where it should be violated, and on the changed model, where it should hold. It is the same red-then-green order as a regression test.

```sh
naima new properties "a pooled unit can be reused"
naima set <property> verifier=mcrl2 model=models/pool.mcrl2 property=models/reuse.mcf
naima link <property> verifies <bug>
naima verify <property>     # on the model before the change: violated
# the model is changed
naima verify <property>     # on the changed model: holds
```

Both runs stay in `attachments/`, and the violated one keeps its counterexample as evidence that the property could fail. `naima check` notes a property that holds
and verifies or satisfies a bug, a todo or a feature when none of its runs is a violated run of the same property, with a counterexample, on other inputs than the
ones it holds on (`property-failed-first`). Sometimes there is no earlier model, for instance when the model was written with the change already in it. Then the
agent waives the note with a reason, and the waiver stays visible in every `naima check`.

```sh
naima waive property-failed-first properties/<slug> --reason "the model was written with the pool in it"
```

A property can also hold only because the situation it talks about never arises. "Every pooled unit is reused correctly" holds on a model where nothing is ever
pooled. A [witness](glossary.md#witness) rules that out. It is a second property that shows the new behaviour can happen, such as "the pool can be non-empty",
linked to the property it backs.

```sh
naima new properties "the pool can be non-empty"
naima set <witness> verifier=mcrl2 model=models/pool.mcrl2 property=models/pool-non-empty.mcf
naima link <witness> witnesses <property>
naima verify <witness>
```

`naima check` notes a property that holds and proves a change when no witness that holds is linked to it (`property-witnessed`). When a witness makes no sense, for
instance because the property is itself about reaching the new behaviour, the agent waives the note with a reason, as above.

### A refactoring, proved by equivalence

A refactoring changes how a model is written but not what it does. There is no bug to see violated first, and running every property again would repeat what is
known. Instead, compare the two versions. When they behave the same, every earlier result still holds.

```sh
# the model is rewritten
naima equivalent models/pool.mcrl2
```

`naima equivalent` finds in git the version of the model that each property's last run read (`--from <revision>` names another). The verifier compares that
version with the model as it is now. For mCRL2 that means the state space of each version, then `ltscompare`. When they are equivalent, each property gets a new run
with the earlier verdict, marked `carried`, which names the run it came from, the earlier version, the equivalence and what the comparison printed. From then on
`naima verify` reuses that run.

`--modulo` picks the equivalence. `bisim`, strong bisimilarity, is the default, and every property carries over under it. `dpbranching-bisim`,
divergence-preserving branching bisimilarity, also accepts a model that takes different internal steps, and carries over only the properties the
[LTS route](#the-mcrl2-model-checker) accepts. A property it doesn't preserve is named, to verify again.

When the versions are not equivalent, nothing carries over. The command names the properties to verify again and prints what tells the versions apart (for mCRL2,
a formula that one satisfies and the other doesn't). A result also stays where it is when anything besides the model changed since its run, such as the property,
its options, an included formula file or the tool's version.

### A model in development

Some changes to a model take several landings, and in between the model is half done. Its properties may be violated or out of date for a while. For such a model,
file an item of type `models` that names it. It starts in the status `development`.

```sh
naima new models "Buffer pool" --set model=models/pool.mcrl2
```

While the model is in development, a property verified on it whose run is out of date is a note in `naima check` instead of a problem, and the two checks above ask
nothing of its properties. `naima close` also doesn't stop on such a run, so close an item proved by these properties after the model leaves development. To leave
development, every property whose `model` is that path must hold on a run of the model as it is now. Setting the status to `stable` is refused otherwise, and the
refusal names each property that isn't current.

```sh
naima verify --all
naima set buffer-pool status=stable
```

A model with no property can't leave development. `naima check` reports a `models` item that names no model or the same model as another one. It notes a stable
model when one of its properties no longer holds on a current run (`model-development`). Then verify the property again, or put the model back to `development`
while it changes.

### When the rules apply

Work on a branch is in development by nature. While a branch is prepared, nothing above is asked of it, and the agent runs what it needs, normally the item's own
property before and after the change. The rules apply at these moments.

- **Landing.** Every property verified on a file the branch changed, or on the property itself, holds on a current run. Every test suite that reads a changed file
  has a passing recorded run on the branch. Otherwise the landing is blocked, unless `naima land --stale-proofs "<reason>"`.
- **Leaving development.** Every property of the model holds on a current run, or the model can't be set `stable`.
- **A long run is due.** The full suite, or a declared long run, covers something no longer current or hasn't succeeded within its threshold. `naima hello` and
  `naima summary` say so, `naima run due` files a todo, and the owner decides when it starts ([long work](long-work.md#when-a-long-run-is-due)). Nothing starts on
  its own.
- **Release.** A gate declared with `--full-suite` waits for every property to hold on a current run and every test suite to pass
  ([a release gate](read-the-board.md#a-release-gate-waits-for-the-full-suite)).
- **Any `naima check`.** It notes `property-failed-first` and `property-witnessed`. A property that claims to hold on an out-of-date run is a problem outside
  development, and blocks `naima close`.

`naima verify` reuses every run whose inputs haven't changed, so a property of a model nobody touched costs nothing at any of these moments. Suites that take hours
or days belong to the release and to a long run the owner starts, never to a landing or a clock ([nothing runs unattended](rules.md#nothing-runs-unattended)).
