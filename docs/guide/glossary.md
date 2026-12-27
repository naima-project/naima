# Glossary

This page defines every term Naima uses, once and in plain words. Other pages link a term here the first time they use it, and [the primer](primer.md) gives the overview of how the terms fit together. Terms are grouped by subject, and within a group they come in the order you are likely to meet them. Where an everyday example helps, a house renovation stands in for any long piece of work. A term marked _planned_ names something Naima doesn't have yet ([planned](../planned.md)).

## The work

### Owner

The person whose work it is and whom the project answers to. The owner decides what is built and judges the things only a person can judge. No technical knowledge is needed, because the agents do the machine work ([what Naima is for](../purpose.md)).

### Repository

The folder in which git keeps every version of the work, with its whole history. Anything kept in one, whether software, a data analysis or a paper with colleagues, is a project Naima can track.

### Commit

One saved change in the [repository](#repository), with a message saying why. Agents make small commits so that any single change can be found and undone ([git, handled for you](../agents/git-for-the-owner.md)).

### Claim

A statement that something is true, such as "this bug is fixed". On its own it proves nothing, so it needs [evidence](#evidence) and a [proof](#proof) behind it. _Everyday example:_ a plumber saying "the leak is fixed".

### Proof

A repeatable way to check a [claim](#claim), written down so someone else can do it. It is either a [test item](#test-item) or a [property](#property) that a tool checks. _Everyday example:_ "run the tap for a minute and check the floor stays dry".

### Epic

A body of work that groups other items, linked to it with `part-of`. It is open while any of them is open and done once all are closed ([plan with epics, milestones and gates](plan-with-epics-milestones-and-gates.md)). _Everyday example:_ "renovate the kitchen".

### Milestone

A [gate](#gate) with a due date, and optionally a version, created with `naima gate new <name> "<title>" --due YYYY-MM-DD`. Naima counts the days left, and `naima check` adds a note when one is overdue and still doesn't hold. _Everyday example:_ "kitchen usable by 1 March".

### Requirement

Something the result must satisfy, stated so that it can be checked, and proven by a test linked to it ([planning](plan-with-requirements-specs-and-decisions.md)). _Everyday example:_ "the counter holds 50 kg".

### Specification

The precise description of how something must behave. It is kept in numbered versions, and only one of them is current ([planning](plan-with-requirements-specs-and-decisions.md)). _Everyday example:_ the plumber's drawing with every pipe size.

### Elicitation

Working out requirements from what the [owner](#owner) says, at every prompt: the agent files or revises a requirement, restates it so a test can decide it, and settles how it will be checked ([requirements come from every conversation](plan-with-requirements-specs-and-decisions.md#requirements-come-from-every-conversation)).

### Decision

A choice that belongs to the [owner](#owner), recorded with its reason so the question isn't asked again. It is an item of its own, with a date, and agents search the decisions before they ask anything ([planning](plan-with-requirements-specs-and-decisions.md)). _Everyday example:_ "white tiles, not grey".

### Role

A job in the team of agents, defined mainly by what it refuses to do, so that nobody checks their own work ([the company and its roles](../purpose.md#the-company-and-its-roles)). `naima roles` lists them and `naima queue --role <role>` shows one's queue ([a role's queue](read-the-board.md#a-roles-queue)).

### Formal methods

Tools that check a design mathematically, covering every case rather than the few that a test tries.

### Model checker

A formal-methods tool that checks a design over every possible order of events and, when the design is wrong, prints the exact steps that break it. mCRL2 is one. Naima runs one through a [verifier](#verifier).

### Model

A short description of a behaviour's states and of the moves between them, written before the code so that a [model checker](#model-checker) can check its [properties](#property) over every order of events. It can be a state machine, an mCRL2 specification, or a state machine encoded in mCRL2 ([design with a model](design-with-a-model.md)). _Everyday example:_ the drawing of a lift's floors and doors, checked to make sure the doors never open between floors.

## The tracker

### Project

The [repository](#repository) Naima tracks, which can hold software, an analysis, a paper, or several of these at once. Naima adds one folder, `naima-tracker/`, at its root.

### Tracker

The folder `naima-tracker/` and what it holds, which is the [program](#program-directory) and the [data](#data-directory). "The tracker" also means the state it records, that is every [item](#item) and its [links](#link).

### Data directory

`naima-tracker/naima-data/`, which holds everything the project records: its items, [claim files](#claim-file), [session notes](#session-note) and `naima.json` (the [lock](#lock) and the [configuration](config.md)). It is committed with the project, and [the format](../reference/format.md) fixes its layout.

### Program directory

`naima-tracker/naima/`, the clone of Naima that the project runs. It holds only the files that run Naima, git ignores it, and it is checked out again on every [update](#update). None of your own files live in it.

### Item

One piece of the work written down, such as a bug, a todo, a feature, a test or a rule. It is a directory `<type>/<slug>/` under the data directory, holding `README.md`, `meta.json` (its [fields](#field)) and `attachments/` (its [evidence](#evidence)).

### Type

The kind of an item, which is also the directory it lives in: `bugs`, `todos`, `features`, `tests`, `properties`, `requirements`, `specs`, `decisions`, `rules`, `epics`, and `closed` (the archive). Each type has its own [statuses](#status). Plugins can add types, and `naima types` lists the ones in use.

### Bug

An item of type `bugs`, for something that is broken. "Figure 3 uses last year's data" is just as much a bug as a crash is.

### Todo

An item of type `todos`, for work that isn't a defect, such as a task, a decision or a tidy-up. _Everyday example:_ "order the tiles".

### Feature

An item of type `features`, for something the work should be able to do. It goes from `requested` to `shipped`. _Everyday example:_ "a dishwasher under the counter".

### Artifact

An item of type `artifacts`, for something the work makes and keeps: an analysis, a report, a dataset, a figure. It has a due date and the files it consists of. When it is delivered, Naima records the commit and the inputs it was made from, so `naima check` can tell you when it is out of date ([artifacts](artifacts.md)). _Everyday example:_ "the monthly sales report".

### Audit

An item of type `audits`, for an independent check of what was built against what was decided. It names what it checked against, holds the findings, and ends with a verdict: `pass`, `pass-with-findings` or `fail` ([audits](audits.md)). _Everyday example:_ "the inspection of the new kitchen against the plans".

### Knowledge entry

An item of type `knowledge`, for one statement the project knows or is finding out, kept with what it rests on: its [basis](#basis), its [kind](#kind) and the evidence linked `supports` or `contradicts`. Only evidence that succeeded counts. It goes from `hypothesis` to `established` or `refuted` ([knowledge](knowledge.md)). _Everyday example:_ "the oven runs 20 degrees hot, measured with a thermometer".

### Basis

The field `basis` of a [knowledge entry](#knowledge-entry), saying why it is believed: `given` (known without investigation, from the source named in `givenBy`), `evidence` (established by tests, analyses or proofs linked to it) or `derived` (following from other entries, linked `derives-from`).

### Lesson

A [knowledge entry](#knowledge-entry) of kind `lesson`: what experience taught, its page in three sections, What happened, The lesson and How to apply it. It is codified once a rule, a test or a property that holds it from then on is linked `codifies` to it.

### Status

Where an item is in its life, for example `open`, `partial`, `passed` or `shipped`. Every status falls into one of two categories, **open** (still to do) or **done** (settled). A status may also [prove](#proves) or [refute](#refutes).

### Field

A named value in an item's `meta.json`, such as `status`, `priority`, `fixedOn` or `gate`. Which fields exist depends on the loaded [plugins](#plugin), and the [reference](../reference/reference.md) lists every one. Fields are set with `naima set`.

### Id

An item's permanent name, a uuid such as `5353a7eb-0fbc-4066-ae70-f65e4c3b2885`. It never changes, and it is what [links](#link) store.

### Slug

An item's readable name, made from its title, such as `greet-sh-says-helo-instead-hello`. Unlike the [id](#id), it may change. On the command line an item can be named by its id, `type/slug`, its slug, or a piece of a slug that matches exactly one item.

### Section

A heading an item is grouped under on its [board](#board). It is free text, set with `--section` or `naima set <item> section=…`.

### Area

A field saying where an item lives, meaning the part of the work somebody would have open while working on it ("export", "chapter 3", "the cleaning script").

### Kind

A field saying what kind of work an item demands, such as code, decision, research or writing. The kinds are the ones the [roles](#role) take, and each one puts the item on that role's queue. Any other value is kept as a note and is never refused.

On a [knowledge entry](#knowledge-entry) the same field says what sort of statement it is: `fact`, `hypothesis`, `finding`, `lesson`, or a kind the project declares under the knowledge plugin's `kinds` option, with the page sections and fields its entries must have ([kinds](knowledge.md#kinds)).

### Announceable

A feature that may be announced because it is user-facing, shipped, documented, and checked by a person or end to end. This is computed by `naima announce`, never declared ([announce only what is true](announce.md)).

## Links

### Link

A typed connection from one item to another, made with `naima link`. Only the direction you write is stored, and the reverse is worked out when the tracker is read, so the two directions can't disagree.

### Relation

The type of a link. The relations are `verifies` / `verified-by`, `blocks` / `blocked-by`, `part-of` / `has-part`, `specified-by` / `specifies`, `satisfies` / `satisfied-by`, `settles` / `settled-by`, `supersedes` / `superseded-by`, `duplicate-of` and `relates-to`, and the [reference](../reference/reference.md) lists every one.

### Verifies

The relation from a [gesture](#gesture) (a test or a property) to the item it proves. Its reverse is `verified-by`, which reads as "is proven by".

## From report to close

### Report

What someone says, sees or finds, written down as an item with what happened, the evidence and the consequence ([file a bug](file-a-bug.md)). An agent writes it in its own words, and copies the owner's own words only if the owner says yes ([the rule](rules.md#the-owners-chat-stays-private)).

### Triage

What an agent does to a report once it is filed. It rewrites the report as a clear description, links any duplicates, and sets the four fields that rank it, which are [impact](#impact), [priority](#priority), [confidence](#confidence) and [effort](#effort) ([triage](triage.md)).

### Impact

A triage field that says who would notice if nobody touched the item. The values are `blocker` (stops a release or loses work), `high` (a newcomer would hit it and not come back), `medium` (noticeable, but can be worked around) and `low` (cosmetic).

### Priority

A triage field that says when the item should be dealt with: `now`, `next`, `later` or `parked`.

### Deferral

An item with `priority=parked`, a bug set to `wontfix` or a todo set to `dropped`. It is deliberately not being worked on for now, and the reason is on its page. See [reopensWhen](#reopenswhen) and [`naima view parked`](triage.md).

### ReopensWhen

A field on a deferral that says what would make it worth discussing again, either in words or as a link to the item or document that would. If it isn't set, the deferral tends to get argued over again, without anyone saying so, the next time someone notices it.

### Confidence

A triage field that says how well the problem is understood: `measured`, `diagnosed`, `reported` or `unclear`.

### Contract

What the owner agreed must hold for an item to be done, written on the item before the work starts: the gates it must meet, each
decided by a program, by an agent that did not do the work or by the owner, and the files that may not change. Naima reads it from the [trunk](#trunk), so a branch can't change the contract it is judged by
([agree what done means](agree-what-done-means.md)).

### Effort

A triage field that says what the work costs: `S` (under an hour), `M` (half a day), `L` (a day or two) or `XL` (more, or unknown). It is set only by someone who has looked at the work to be done, and never guessed.

### Urgency

The "most urgent first" order used in every list. It is worked out from the triage fields and the [gates](#gate) an item is on, and it is never stored.

### Fixed

The change exists and the item's `fixedOn` field is set. Nothing has been proven yet.

### Gesture

What someone does to prove a claim, such as running a command, opening a screen and looking, or measuring something. It is written as a [test item](#test-item) so that anyone can carry it out later.

### Test item

An item of type `tests`, holding a [gesture](#gesture) and its result, linked with `verifies` to what it proves. `passed` [proves](#proves) and `failed` [refutes](#refutes).

### Property

An item of type `properties`, holding a statement about the work, or about a model of it, that a [verifier](#verifier) checks. `holds` proves, and `violated` refutes.

### Witness

A [property](#property) that shows a behaviour can actually happen in the model, such as "the pool can be non-empty". It is linked with `witnesses` to the property it backs, so that property can't be holding only because the situation it talks about never arises ([proving a change to a model](prove-and-close.md#proving-a-change-to-a-model)).

### In development

The status of a model that is being changed over several landings, kept on an item of type `models` that names the model's path. While a model is in development, what its properties say is only information, and leaving development needs every property of the model to hold on a current run ([a model in development](prove-and-close.md#a-model-in-development)).

### Proves

A status that counts as evidence for what the item [verifies](#verifies), namely `passed` or `holds`.

### Refutes

A status that counts as evidence against what the item verifies, namely `failed` or `violated`. A single refuting item outweighs any number of items that prove.

### Resolved

[Fixed](#fixed) and proven. An item that verifies it is in a status that proves, and nothing that verifies it refutes.

### Closed

Resolved, and moved by `naima close` into the archive, `closed/`, together with its proof, so that a regression can be recognised if it comes back.

### Retired

An item of any type that no longer applies, moved by `naima retire` into `closed/` on the owner's word, with the reason. It leaves every queue and gate ([retire what no longer applies](prove-and-close.md#retire-what-no-longer-applies)).

### Evidence

What backs a claim, such as a log line, a number, a screenshot or a command's output, kept in the item's `attachments/`. From strongest to weakest, evidence is the owner's own gesture, a screenshot, log line or number, the live state read by tooling, a before-and-after comparison, and last "the code looks right", which proves nothing. A number always comes with what it is compared against.

### Evidence kind

The field `evidenceKind` on a test, which says what rank of [evidence](#evidence) it carries: `owner-gesture`, `observation`, `live-read`, `diff` or `inspection`.

### Red, then green

A regression test proves a fix only if it was seen failing before the fix and passing after. The field `redSeen` records the day it was seen failing. A property that proves a model change follows the same order.

### Run by

The field `runBy`, which says who has to carry out the proving gesture. The values are `agent` (a command settles it), `agent-hands` (an agent driving the running software), `human` (only a person can) and `build` (an artifact nobody here makes).

### Human because

The field `humanBecause`, which says why only a person can carry out a gesture marked `runBy: human`. The values are `judgement`, `decision`, `credential` and `physical` ([what is genuinely the owner's](../agents/asking-the-human.md#what-is-genuinely-the-owners)).

### Beta marker

A comment `naima:beta <item> <what>` in the project's source that marks behaviour shipped without proof and names the item whose passing would prove it. `naima check` fails on one that names nothing or outlives its proof.

## Seeing where things stand

### Board

The items of one type, grouped by [section](#section) with the most urgent first, as shown by `naima board bugs`.

### Gate

A condition a release waits on, made of a named list of items that must be done first. An item joins a gate by carrying `gate: <name>`, and the gate **holds** when nothing on it is in the way ([read the board, the queue and the gates](read-the-board.md)). _Everyday example:_ "we move in only when the water and the power have been signed off".

### Metric

A name and the command that measures it, such as test time, coverage or how long an analysis runs. It is recorded on every commit, held to a budget, floor or baseline, and read back with `naima metrics` ([metrics and budgets](metrics-and-budgets.md)).

### Queue

The open items on a gate, split by who has to carry out their proof, as shown by `naima queue`.

### Summary

Where the project stands, on one screen, as shown by `naima summary`.

### Check

A [rule](#rule) that a program enforces. `naima check` holds the tracker to every check and reports a **problem**, which makes it fail, or a **note**, which doesn't. A project can set each check to `problem`, `note` or `off` ([configuration](config.md#check-severity)). _Everyday example:_ a till that won't print the bill until the job is marked "seen working".

### Waiver

A recorded exemption from one finding of a [check](#check), written by `naima waive` with its reason, who gave it and when. The waived finding no longer fails `naima check` and is listed as a note instead ([the rule](rules.md#a-finding-is-fixed-or-waived-with-its-reason)).

### Invariant

What a check holds true. When every invariant holds, `naima check` ends with `all invariants hold`.

### Write hook

A rule that runs on every change to an item and can refuse it, for example a property set to `holds` by hand. Editing `meta.json` by hand bypasses write hooks, so each one has a matching [check](#check).

### No-leaks checklist

A short list, shipped as `docs/agents/NOLEAKS.md`, of what must not go into the tracker: the owner's words quoted, other private projects, unpublished papers, money, clients, machine names and home paths. An agent signs each write of free text or a file with `--revised <path of the checklist>`, and Naima refuses the write without it ([the rule](rules.md#free-text-and-files-are-signed-against-the-no-leaks-checklist)).

### Event

Something that happened which Naima can't work out from the items and git, such as a decision taken in a meeting or a build handed out. It is recorded by `naima event <date> "<what>" --kind <kind>` ([the timeline](plan-with-epics-milestones-and-gates.md#see-when-things-happened-the-timeline)).

### Diary

The project's story, day by day: the [events](#event) of kind `diary`, every decision with its reason, and every [session note](#session-note). `naima diary` tells it in order ([keep a diary](plan-with-epics-milestones-and-gates.md#keep-a-diary)).

### Derived

Computed when asked for and never written down. Boards, queues, gate states, urgency and summaries are all derived, so there is no stored copy that could go out of date.

## Working in parallel

### Branch

A line of work in git. Each piece of work has its own branch.

### Trunk

The branch that releases come from, usually `main`.

### Line

A long-lived branch `line/<gate>` for one goal, kept apart from the [trunk](#trunk) until it lands on it ([development lines](lines.md)).

### Freeze

A date from which a goal's [gate](#gate) refuses every landing on the trunk that closes a feature, until the goal is finished or the owner clears it ([development lines](lines.md#freezes)).

### Worktree

A second checkout of the same repository, in its own folder and on its own branch, where one agent works without disturbing anyone else ([work on several branches at once](several-branches.md)). _Everyday example:_ a draft on your own desk rather than on the shared one.

### Fast-forward

A merge that only moves a branch forward onto another without a merge commit (`git merge --ff-only <branch>`). A branch ready to land can be fast-forwarded, but it still lands as a [marker](#marker).

### Landing

A branch entering the trunk. The [coordinator](#coordinator) does it with `naima land <branch>`, or it can be done by hand with the same git commands. Every landing closes at least one item and leaves one [marker](#marker) on the trunk ([the rule](rules.md#every-landing-is-a-marker-naming-the-items-it-closes)).

### Marker

The commit a [landing](#landing) leaves on the trunk. It is a merge whose first parent is the trunk before it and whose second parent is the branch tip. Its message is `Land <branch>` with one `Closes: <item id>` trailer for each item it closes.

### Change note

A short Markdown file in the `changes/` folder of a repository, added by the branch that changes how the software behaves. Its header says what kind of change it is, what it touches and what a user has to do. Release notes are assembled from change notes ([the format](../../changes/README.md), [the rule](rules.md#every-change-of-behaviour-carries-a-change-note)).

### Run

A long command started by `naima run`. It has a name, keeps going without the session that started it, has a time budget, and keeps a log and a record in `naima-tracker/.runs/`. `naima wait` waits for it ([long work](long-work.md)).

### Claim file

A note that a branch is working on some items, written by `naima claim` in `claims/` and removed by `naima release`. It is not a [claim](#claim), which is a statement that something is true.

### Session note

A note of what a session changed, proved and left to do, written by `naima pass` in `passes/`. `naima summary` shows the newest one.

### Handover

The coordinator giving its role to a fresh session when its context gets large. `naima handover --done` writes the [session note](#session-note) and prints what starts the successor ([when the coordinator's session gets long](handover.md)).

## Running Naima

### Naima

The tracker itself, and the command that runs it. `naima <command>` is short for `deno run -A naima-tracker/naima/naima.ts <command>`.

### Deno

The program that runs Naima's code. It is the one thing installed on the machine, and it is installed once ([install](install.md#deno-once-per-machine)).

### Launcher

`naima-tracker/naima/naima.ts`, the file every `naima` command starts from. It lets the program read the project, write only inside `naima-tracker/`, and run only `git` and the tools its plugins declare ([the permissions](install.md#the-permissions)).

### Source

Where the project's copy of Naima comes from: Naima's own repository on GitHub (the default) or a [fork](#fork), recorded in `naima.json`.

### Lock

The `source` and `commit` in `naima.json`, which say exactly which Naima runs the project, with the release's `version` and the `sha256` of its archive. Everyone on the project runs that one.

### Alignment

What every run does first: make the program directory match the locked commit, copying it if it is missing. It never overwrites work and never pulls.

### Clone

A project's program directory, a git clone of Naima's repository checked out at the locked commit ([the clone](../reference/install-internals.md#the-clone)).

### Update

Moving the [lock](#lock) to a newer release of Naima with `naima update`, which gives one commit to review ([update Naima](update-naima.md)).

### Format

The version number of the data's layout, kept in `naima.json`. It changes only through a [migration](#migration).

### Migration

The step that rewrites the data from one [format](#format) to the next. `naima update` runs it, and it only goes forward.

### Fork

Your own copy of Naima's repository, changed to suit the project. A project runs it by naming it as its [source](#source) ([modifying Naima](../reference/install-internals.md#modifying-naima)).

## Plugins

### Plugin

A piece of Naima that adds item types, fields, checks, commands, gates or views. Almost everything in Naima is a plugin, and the small core only loads them.

### First-party plugin

A plugin that ships with Naima: `trackers`, `coordination`, `triage`, `gates`, `beta-markers`, `verifier`, `docs` and `rules`. All of them are on unless the project switches one off.

### Third-party plugin

A plugin from anywhere else, such as a colleague or another repository. It is added in `naima.json` and pinned so that only the code you reviewed runs ([add a plugin someone gave you](add-a-plugin.md)).

### Verifier

An adapter that connects Naima to a formal-methods tool, such as a model checker. `naima verify` runs it on a [property](#property) and attaches the run as evidence.

### Manifest

What a plugin declares about itself and about each thing it adds, including the documentation. The [reference](../reference/reference.md) is generated from the manifests.

## Agents

### Agent

An AI that works on the project. It reads items, writes code, runs checks and files what it finds ([working with AI agents](working-with-agents.md)).

### Skill

A page an agent tool loads to learn how to work with Naima, which is `skills/naima/SKILL.md` in the program directory ([the Naima skill](../agents/skill.md)).

### Flow

A written procedure that an agent, or a person, follows step by step for one kind of work, such as reporting, opening a worktree or closing. _Everyday example:_ the checklist a pilot runs before take-off. [How the project runs](how-the-project-runs.md) shows how the flows fit together, and [the pages for agents](../agents/README.md) hold the procedures.

### Coordinator

In a session staffed with several agents, the one that talks to the owner and hands work to the workers. It doesn't do the work itself.

### Worker

An agent doing one piece of work, in its own worktree and on its own branch.

### Session

One stretch of work by one agent, from when it starts to when it stops. Each session leaves a [session note](#session-note), and the next one starts from the files rather than from memory.

### Rule

Something the project always sticks to, along with the reason for it. The rules that apply to every project are written once on [the rules page](rules.md), each marked as either checked by Naima or kept by convention. A project's own rules are items of type `rules` ([write a project rule](write-a-project-rule.md)). _Everyday example:_ "no job is paid until the owner has seen it work". 