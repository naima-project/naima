# Plan with epics, milestones and gates

Naima has three ways to say what a body of work is for and when it is done. Each takes one command, and none needs you to edit `naima.json` by hand. The agents
run these commands for you, unless you want to run them yourself.

| Word          | What it is                                                                  | Made with                                       |
| ------------- | --------------------------------------------------------------------------- | ----------------------------------------------- |
| **epic**      | a body of work that groups items; done when they all are                    | `naima new epics "<title>"`                     |
| **gate**      | what must be settled before something may happen, like a release or a merge | `naima gate new <name> "<title>"`               |
| **milestone** | a gate with a date, and optionally a version                                | `naima gate new … --due YYYY-MM-DD --version v` |

## Group work in an epic

```sh
naima new epics "Onboarding"
naima epic add onboarding bugs/first-run-crash todos/welcome-copy features/sample-project
```

Each item is now `part-of` the epic. Nobody sets the epic's status, because it follows its items: `open` while any of them is open, `done` once every one is
closed. Naima refuses to set it by hand to something its items contradict.

```sh
naima epic
```

```text
epics/onboarding  Onboarding  [open]  1 of 3 closed · gate beta
  waiting on: agent 1, human 1
  ✗ bugs/first-run-crash  First run crashes  (agent)
  ✗ features/sample-project  A sample project  (human)
```

For each open epic, this shows how many items are closed, what it still waits for, and who has to deal with each remaining item: an agent, a person or a build
([triage](triage.md)). `naima epic --all` lists finished epics too, and `naima epic remove onboarding todos/welcome-copy` takes an item out.

## Declare a gate

When someone says "that's a gate for the beta", the agent runs:

```sh
naima gate new beta "Public beta" --says "the first outside users"
naima gate add beta bugs/first-run-crash epics/onboarding
```

The items get `gate=beta` through the same checks as any `naima set`. An epic on a gate stands for its items, so the gate waits for them. An empty epic on a
gate blocks it, because nothing has been planned yet.

By default a gate waits for code: a fixed item that still owes its proof doesn't block it. `--holds-on proof` makes the gate wait for every proof as well
([prove and close](prove-and-close.md)).

```sh
naima gate show beta          # what blocks it, what is owed, whose hands
naima gate remove beta bugs/first-run-crash
```

## Give it a date: a milestone

```sh
naima gate new beta "Public beta" --due 2026-12-01 --version 0.9
```

```text
$ naima gates
beta — Public beta (version 0.9; due 2026-12-01, 17 days left): BLOCKED by 2
```

`naima gates`, `naima queue beta` and `naima summary` show the days left, `today`, or the days overdue. When the date has passed and the gate still doesn't
hold, `naima check` notes it (`milestone-overdue`). It is a note, not a failure, because a late milestone is something to know about.

Naima also says so without waiting for anyone to look. A goal with work left is at risk when its date is two days away or less, or when the pace of the last
four weeks would end it after the date. It is late once the date has passed. Each state is said once, in a message the next `naima hello` and the next turn-end
tick give the agent. A late goal sends an urgent message every hour until the owner runs `naima messages ack`. A question about the goal (move the date, cut
what is left, add capacity) also goes on the agenda of the owner's next meeting. A goal with no work left, or already released, says nothing.

`naima gate set` moves a date (`naima gate set beta --due 2026-12-15`) or takes it off (`--due ""`). It also changes a gate's title, what it says, its version,
what it holds on and its coverage lists. `--full-suite` makes it a release gate that waits for the full suite, and `--no-full-suite` undoes that.
`naima gates --json` prints each gate's name, title, timing, whether it holds, and the items that block it or still owe a proof.

## Follow a stance's method: steps as sub-goals

A [stance](stances.md) can bring a method: an ordered list of steps, each with what must be true for it to be done, such as "you chose a palette among the
variants". When a gate follows the method, those steps become sub-goals. The gate holds only once every step is done, in order, on top of its own items.

```sh
naima gate set beta --method ui/design
```

`ui/design` is the method `design` of the UI stance, which has to be adopted first. The stance's plugin name works too (`stance-ui/design`), and the gate
records that. `--method ""` takes the method off. `naima gates`, `naima gate show` and `naima hello` then show the steps:

```text
$ naima gates beta
beta — Public beta (due 2026-12-01, 17 days left): BLOCKED by 1
  ✗ step 2 of 3 of stance-ui/design is next: palette (Palette), closed when you chose a palette among the variants — naima gate step beta palette --by <item>
  steps (method stance-ui/design): 1 of 3 closed
  ✓ step 1 mood-board  Mood board — closed by decisions/the-mood-board-is-calm
  → step 2 palette  Palette — next, closed when you chose a palette among the variants
  · step 3 screens  Screens — waits for the step before
  ✗ bugs/first-run-crash  First run crashes
```

A step is closed by a record of what you decided, usually a settled decision. The agent closes the step with it.

```sh
naima gate step beta palette --by decisions/the-palette-is-dusk
```

This writes `closesStep: beta/palette` on the decision, and nothing on the gate. It refuses while the step before is not closed, and while the decision is open.
Steps are worked out from the records every time, so a record for a later step counts only once every step before it is closed. If a decision is reopened, its
step and every step after it open again. `naima check` notes a record that names a gate with no steps, or a step the gate doesn't have, and reports a gate whose
method no adopted stance provides.

When a closed step's exit turns out not to hold, reopen it:

```sh
naima gate step beta palette --reopen --reason "the variants were never shown to the owner"
```

Every record that closed the step loses it and gets a note with the reason. The steps after it wait again.

## Break a goal into steps of its own

A gate can have steps of its own, with no stance involved. Each has a name, a title and what must be true for it to be done.

```sh
naima gate step add release-1.2 skeleton "The skeleton runs" --exit "the empty app starts and serves its first screen"
naima gate step add release-1.2 screens "The screens" --exit "you accepted every screen"
naima gate step add release-1.2 live "Live server" --exit "the server pushes every change" --after skeleton
naima gate step remove release-1.2 live
```

A new step goes last, right after the one `--after` names, or first with `--first`. Steps close as a method's do, with
`naima gate step <gate> <step> --by <item>`, and are shown the same way. When a gate has a method and steps of its own, the method's steps come first. `--after`
can name the method's last step but no other, and a step of its own can't share a name with a step of the method. `naima gate step remove` refuses a step while
a record names it, so take the `closesStep` off the record first. Adding a step to a goal that already held means it no longer holds until that step is closed.

Steps are stored on the gate, under `steps` in `naima.json`. Like every setting of a gate they belong to the trunk: add or remove them there, never on a
[development line](lines.md), which gets them when it is brought up to date. This makes steps useful on a line, where a milestone that comes before the line's
goal could never land.

## Order the goals, and freeze one

`naima gate set <gate> --after <gate>,...` says which goals a gate comes after, besides the order that versions and due dates already give. `--freeze <date>`
freezes a goal from that date until it is finished (its version released, or, with no version, the gate holds and its date has come). Meanwhile no landing on
the trunk closes a feature. `--freeze ""` clears it. The order and the freezes decide when a [development line](lines.md) may land, and
`naima gate show <gate> --line` judges a gate on its line's tip.

## Close a goal that another one replaces

Sometimes the owner decides that another goal takes the place of one: a release that was planned, then folded into a later one. Such a goal would stay overdue
and its alarm would keep coming back. The owner closes it as superseded:

```sh
naima gate set release-1.1.5 --superseded-by release-1.2 --reason "its fixes shipped in 1.2" --consent "yes, 1.2 replaces 1.1.5"
```

`--reason` says why, and `--consent` restates the owner's yes, as `naima retire` asks. Both go into `naima.json` with the day. The open items still on the goal
move to the other one, and the command names each. The goal now counts as closed. It holds, the window and `naima gates` show it as "superseded by 1.2",
`naima hello` no longer names it, and neither the overdue note nor the alarm is raised for it. A message raised earlier stays until the owner runs
`naima messages ack`.

`naima gate set <gate> --superseded-by ""` undoes it: the goal counts again, and the moved items go back to it. The other goal cannot itself be superseded, and
a goal cannot be superseded by itself.

## See when things happened: the timeline

```sh
naima view timeline
```

```text
2026-09-02  gate opened   gate beta (Public beta): the first of its 12 items reported
2026-09-14  record        build: Build 3 handed to the testers
2026-10-20  gate passed   gate beta (Public beta): the last of its 12 items resolved
2026-10-21  release       version tag v0.9
undated, not placed: epic finished 1 — an item without created, or resolved without closedOn or fixedOn
```

Nothing here is stored. Each event is worked out from the items and from git every time. A gate opens on the day its first item was reported. Once none of its
items is open, it passes on the day its last item was resolved: archived (`closedOn`) or, failing that, fixed (`fixedOn`). An epic is dated the same way. A
release is a version tag (`v0.9`, `1.2`) dated by its commit, and a session is dated by its note (`naima pass`). Anything without a date is counted at the
bottom.

Write down only what the tracker can't know, such as a decision taken in a meeting, a build handed out, a policy or an outside fact. Each event is one file in
`naima-tracker/naima-data/events/`.

```sh
naima event 2026-09-14 "Build 3 handed to the testers" --kind build
```

## Say what waits on what: the order of the work

A specification waits on its requirements, a model on its specification, a release on everything it ships. Record each wait with one link.

```sh
naima link todos/write-the-specification blocked-by todos/write-the-requirements
```

Naima then reads the plan for you.

```sh
naima ready          # what can start now: every open item whose blockers are all settled
naima order          # the whole plan in an order that respects every wait, with each item's depth
```

```text
$ naima order
all items: 4 in order, deepest wait 2
  0  todos/write-requirements  Write the requirements
  1  todos/write-docs  Write the docs
  1  todos/write-specification  Write the specification
  2  todos/model-it  Model it
```

The depth is the number of waits before an item. A blocker already settled holds nothing back. Both commands accept a gate's name, to show only its items, and
`--json`. Items that wait on each other in a cycle could never start, so `naima check` fails on a cycle (`dependencies-acyclic`) and names every item in it.

Both commands list only work. An epic is done when its items are, so waiting on an epic means waiting on its open items. A requirement is what the work is held
to, and it is met when a test or property that verifies it passes. If a `blocked-by` link names a requirement, `naima check` notes it
(`dependencies-wait-on-work`). Link to the work that delivers or proves the requirement instead.

## See how a goal will be reached: its plan

`naima plan <goal>` lays out the work a goal still needs as waves that can run at the same time.

```sh
naima plan paper-ready          # the plan in a few lines
naima plan paper-ready --json   # the whole graph, as the plan view gives it
naima plan                      # one line for each goal with open work
```

The plan holds the goal's open items and every open item they wait for, even on another goal. An item waits for another through `blocked-by`, for its parts
through `has-part`, and the proof of an item (`verified-by`) runs after the item. Each wave holds what is ready once the waves before it are done, at most as
many items as the coordination option `maxWorkers` allows, the item with the longest chain after it first. The critical path is the heaviest chain. An item
weighs its effort (S is half a unit, M one, L two, XL four), or one unit when it has none. The heavy runs come at the checkpoint, once all the work is done:
proofs owed, properties to check, tests and metrics to run, and the full test suite of a release gate.

An agent proposes or revises a note on the plan with `naima plan <goal> --propose "<note>"`. The owner approves the plan with `naima plan <goal> --approve`, or
with the Approve button of the Plan view in `naima ui`. A worker or an agent can't approve. A new note clears the approval, and so does a change in the work,
which makes the plan say it needs approving again.

The plan also shows where the work stops for you. An open discussion, something only a person can do (an item whose `runBy` is `human`) and each meeting with
one of them on its agenda are nodes of their own, labelled "meeting with you", dated when the meeting has a date. Everything after them waits until the meeting
is held. An item a discussion is about (`concerns`) waits for its decision.

In the UI, select a goal on the Roadmap to unfold its waves under its bar, and open the Plan view for the whole graph with the critical path drawn strong. Under
the Roadmap's time axis, each checkpoint run (`naima checkpoint`) is a small square joined to the goal it checks: filled when it passed, red when it failed,
hollow at a goal's expected end while one is owed.

## Keep a diary

The timeline says when gates opened and epics finished. A diary says what happened and why, day by day, written as things happen.

```sh
naima event 2026-10-05 "Work on the new engine starts from its requirements" --kind diary
```

An event dated today records the moment it was written. For an earlier day, give a time with `--at 09:30`, or it sorts first in its day. Read the account back
with:

```sh
naima diary --from 2026-10-05
```

```text
2026-10-05
  --:--  decision  The GIL is always off. Why: parallel calls into Python are the point.
  09:30  diary     Work on the new engine starts from its requirements
  18:40  session   main: Day one closed: the plan is entered.
```

Each decision is shown with its reason, taken from its page, and each session note in full. An entry points at the items it is about: a decision, a delivery and
a retirement point at their own item, and any item the text names by reference, such as `features/the-new-engine`, is included. Add more with `--about`.

```sh
naima event 2026-10-05 "The model found three faults in the protocol before any code" --kind finding --about features/the-new-engine
naima diary features/the-new-engine
naima diary --findings
```

The first line writes a finding, the kind for a stepping stone you will want to tell later. The second shows only the entries about that item, and the third
only the findings. `naima check` notes an entry whose `--about` names an item that no longer exists. `naima view diary --json` gives the whole diary as data,
and the diary screen of `naima ui` shows it.

The agents write diary entries on their own for a decision taken with you in conversation, a change in the direction of the work, or something notable outside
the tracker. They write none for routine work, or for what a session note or a decision already says ([the rule](rules.md#agents-keep-the-diary)). `naima check`
notes a day with more than five diary entries, and an entry that only repeats a session note or a decision of its day. The number is the coordination plugin's
`diaryPerDay` option in `naima-tracker/naima-data/naima.json`.

```json
"plugins": {
  "coordination": { "options": { "diaryPerDay": 3 } }
}
```

## Hold a declared list to its tests: coverage

Some lists are kept elsewhere in the project, such as the paid features in a pricing file, the API endpoints in the code, or the limits. Declare the list once
by saying where it is, and Naima reads it from there on every run, so no copy can fall out of date. The declaration goes in `plugins.gates.options.coverage` of
`naima-tracker/naima-data/naima.json`.

```json
"coverage": {
  "paid": { "says": "the paid features", "json": "plans.json", "path": "plans.*.features" },
  "api": { "files": ["src/**/*.ts"], "pattern": "route\\(\"([^\"]+)\"" }
}
```

A JSON source names the file and where the list is inside it, with keys joined by dots and `*` for every element. An element that is an object is named by its
`id`, or by the field `key` names. A files source names the files and a regular expression, and each match is an entry (its first group, if it has one).

A test names the entries it proves in `covers`, for example `naima set tests/sso-signs-in covers=sso`, or `paid:sso` to name the list. Then `naima coverage`
shows what is covered.

```text
$ naima coverage
paid — the paid features: 2 of 3 covered
  export  tests/export-works [passed]
  sso     NO TEST
  audit   tests/audit-log [open]
```

`naima coverage --check` exits 1 while any entry has NO TEST. A gate can require a list, as in `naima gate new launch "Launch" --coverage paid`, and is then
blocked by each entry with NO TEST. `naima check` notes a test whose `covers` names an entry no longer on the list.

## Where it lives

Epics are items in `naima-tracker/naima-data/epics/`. Gates are under `plugins.gates.options.gates` in `naima-tracker/naima-data/naima.json`
([configuration](config.md)), with a gate's method as `method` and its own steps as `steps`. The coverage lists sit next to them under
`plugins.gates.options.coverage`. The timeline's records are in `naima-tracker/naima-data/events/`. All are committed with the work.
