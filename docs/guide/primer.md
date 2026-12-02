# The Naima primer

## The name of the game

`main` is where your project's finished, checked work lives, in [git](https://en.wikipedia.org/wiki/Git). Naima keeps your project in git, hence "we put the AI
in your main". You never have to learn git, because the agents do all of it, and you keep using the AI you like.

### For technical readers

- [How the project runs](how-the-project-runs.md): the whole flow at once.
- [The tutorial](tutorial.md): every command, with its real output.
- [The format](../reference/format.md): how items, links and the rest are stored.
- [The reference](../reference/reference.md): every command, generated from the code.

## About this page

You don't need anything on this page to start using Naima. Once it is installed, the agents file what you report, keep track of the work, prove it and close it.
They ask you only about the things that are yours to decide. Read on if you want to know what they are doing and why.

The page walks through the ideas in the order you meet them on a real project and takes about fifteen minutes. Terms link to the [glossary](glossary.md), and each
section points to the page with the details. The commands shown along the way are the ones the agents run for you. You can run any of them yourself, but you never have to.

The running example is a small online bakery whose owner has asked a team of agents to build and run the shop.

## The project, the owner, the agents

A project is whatever lives in one git [repository](glossary.md#repository): software, a data analysis, a paper written with colleagues. You are the
[owner](glossary.md#owner). You decide what you want and judge what only a person can judge.

The [agents](glossary.md#agent) do the rest. The [coordinator](glossary.md#coordinator) is the one you talk to. The [workers](glossary.md#worker) take pieces of work,
do them in the background and report back. A [session](glossary.md#session) is one stretch of work by one agent. Agents remember nothing from one session to the
next, so everything important is written down.

It is written in the [tracker](glossary.md#tracker), a folder called `naima-tracker/` inside your repository, made of plain files that are versioned with the
work. There is no server and no account ([the tracker folder](tracker-folder.md)). Naima is the program that reads and writes that folder and checks that it stays
consistent. In the bakery, you tell the coordinator that customers should be able to order bread for the next morning, and a few seconds later that request is a
file in the tracker.

## Items and their types

Each piece of work in the tracker is an [item](glossary.md#item): a small folder with a page of text, a few fields such as status, priority and dates, and any
evidence collected along the way. Every item has a [type](glossary.md#type):

| Type                                       | What it is for                                                                  | In the bakery                                   |
| ------------------------------------------ | ------------------------------------------------------------------------------- | ----------------------------------------------- |
| [bug](glossary.md#bug)                     | something that is broken                                                        | the total ignores the discount                  |
| [todo](glossary.md#todo)                   | a job that isn't a defect                                                       | move the photos to the new folder               |
| [feature](glossary.md#feature)             | something the software should do                                                | order for tomorrow morning                      |
| [requirement](glossary.md#requirement)     | a condition the result must meet, in a way you can check                        | an order placed by 20:00 is ready by 7:00       |
| [specification](glossary.md#specification) | a precise, versioned description of how something behaves                       | orders: the form, the cut-off time, the receipt |
| [decision](glossary.md#decision)           | a choice you made, written down once                                            | no orders on Sundays                            |
| [artifact](glossary.md#artifact)           | something the work makes and keeps, such as a report or a figure, due by a date | the monthly sales report                        |
| [test](glossary.md#test-item)              | a way to check something, and what happened when it was run                     | order at 19:59 and the receipt says 7:00        |
| [property](glossary.md#property)           | a statement about a model of the design, checked by a tool                      | two orders never get the same number            |
| [rule](glossary.md#rule)                   | something the project always sticks to                                          | ask before deleting anything                    |
| [epic](glossary.md#epic)                   | a larger goal that groups other items                                           | launch the online shop                          |

Bugs, todos and features are what other trackers usually call issues. Naima keeps them as separate types because each one is checked and closed in its own way.

A [metric](metrics-and-budgets.md) is not an item. It is a measurement you declare once, such as how long the tests take, and Naima records it on every commit.

`naima types` lists the types your project has and the statuses each can take. When you report something, the agent files it at once, in its own words, with a
command like this one (as everywhere on this page, the agent runs it, not you):

```sh
naima new bugs "The total ignores the discount"
```

## Status: fixed, resolved and closed

Every item has a [status](glossary.md#status) that counts as open (something is left to do) or as done. A bug can be `open`, `partial` or `wontfix`. A feature moves
from `requested` to `planned` to `shipped`, or is `withdrawn`. A test is `open`, `passed` or `failed`.

Bugs and todos finish in three steps:

- [fixed](glossary.md#fixed): the change has been made, and nothing has been checked.
- [resolved](glossary.md#resolved): a test or property that covers the fix has passed.
- [closed](glossary.md#closed): the item is resolved and moved to the archive with its proof.

"How many bugs are left" and "how many fixes still need checking" are different numbers, and Naima reports them separately
([the rule](rules.md#fixed-resolved-and-closed-are-three-states)). In the bakery, once the agent has changed the discount code the bug is fixed. It is resolved
when a test shows the discount working.

## Triage

Right after an item is filed, an agent [triages](glossary.md#triage) it: it rewrites the description so it is clear, looks for duplicates and sets a few fields.
These are [priority](glossary.md#priority) (`now`, `next`, `later`, `parked`), [impact](glossary.md#impact) (from `blocker` down to `low`),
[effort](glossary.md#effort) (`S` to `XL`) and [confidence](glossary.md#confidence) (from `reported` up to `measured`). [Run by](glossary.md#run-by) says who has to
carry out the proof: an agent, a person or a build machine. When it has to be a person, the item says [why](glossary.md#human-because).

```sh
naima triage set total-ignores-discount priority=now impact=high
```

More in [triage](triage.md).

## Links between items

A [link](glossary.md#link) records how two items relate. You write one direction and Naima works out the reverse, so the two sides can't drift apart. The
[relations](glossary.md#relation) you will see most:

| Relation       | Meaning                   | Example                                                      |
| -------------- | ------------------------- | ------------------------------------------------------------ |
| `blocked-by`   | waits on                  | the receipt e-mail waits on the order form                   |
| `part-of`      | belongs to                | the order form belongs to the epic "launch the shop"         |
| `verifies`     | is the test for           | the 19:59 test checks the cut-off feature                    |
| `specified-by` | follows                   | the order form follows version 2 of the orders specification |
| `satisfies`    | delivers or proves        | the cut-off feature delivers "ready by 7:00"                 |
| `settles`      | answers                   | "no Sunday orders" answers "which days do we open?"          |
| `duplicate-of` | reports the same thing as | two reports of the same wrong total                          |

```sh
naima link tests/order-at-1959 verifies features/order-for-tomorrow
```

`naima ready` shows what can be started now, and `naima order` lists all the work in an order that respects the links
([say what waits on what](plan-with-epics-milestones-and-gates.md#say-what-waits-on-what-the-order-of-the-work)).

## Planning, and waiting for your go-ahead

A new request starts as a feature with status `requested`. The agent writes on the item what finished will look like, and if the behaviour has to be exact it also
writes a [specification](glossary.md#specification). Then it waits for you to say go ([the rule](rules.md#dont-start-implementing-until-the-owner-says-so)).

Your answers to its questions are saved as [decisions](glossary.md#decision). Agents search them before asking you anything, so you don't get the same question
twice.

```sh
naima decisions sunday
```

More in [plan with requirements, specifications and decisions](plan-with-requirements-specs-and-decisions.md).

## Evidence

When an agent says "the discount works now", that is a [claim](glossary.md#claim), and Naima doesn't accept it alone. It wants a [proof](glossary.md#proof), a check
anyone can repeat, and the [evidence](glossary.md#evidence) that check produced (a log line, a screenshot, a count before and after), stored with the item. There
are three kinds of proof:

- A test is something you do plus what you expect to see. A test for a bug fix counts only if it was seen failing before the fix and passing after it
  ([red, then green](glossary.md#red-then-green)).
- A property is a statement about a model of the design. A [verifier](glossary.md#verifier), a formal-methods tool, proves it or finds a counterexample.
  `naima verify` runs it and keeps the run as evidence.
- A metric keeps a number within a budget, such as "the page loads in under a second", measured on every commit.

The strongest evidence is you trying it yourself. "The code looks right" is the weakest. A proof covers only the code it ran on, so when that code changes the
proof runs again ([prove and close](prove-and-close.md)).

```sh
naima set tests/discount-applied status=passed   # once it has been seen failing, then passing
```

In the bakery, the agent writes a test saying that a 10% discount on 20 € comes to 18 €, runs it on the old code (it fails) and on the fixed code (it passes), and
attaches both outputs. The bug is now resolved. A different agent from the one that fixed it closes it ([the rule](rules.md#whoever-fixes-does-not-also-close)).

## Epics, gates and milestones

An [epic](glossary.md#epic) groups the items that serve one goal. Its status is never set by hand: it is open while any of its items is open and done once all are
closed.

```sh
naima epic add launch-the-shop features/order-for-tomorrow bugs/total-ignores-discount
```

A [gate](glossary.md#gate) is something that has to wait until certain work is finished: a release, a merge, a submission. Items join it, and it holds when none
of them is in the way. By default a gate waits for the work to be done, and it can instead wait until every proof has passed. A release is made only from a gate
that holds. A [milestone](glossary.md#milestone) is a gate with a due date and optionally a version number. If the date passes while the gate doesn't hold,
`naima check` mentions it as information, not as an error.

```sh
naima gate new launch "Shop goes live" --due 2026-12-01 --version 1.0
```

`naima epic` lists the open epics, `naima gates` shows which gates hold, and `naima gate show launch` shows what still blocks one and who has to deal with it. More in
[plan with epics, milestones and gates](plan-with-epics-milestones-and-gates.md).

## Events, the timeline and the diary

Most of the project's history can be worked out from the tracker, and `naima view timeline` puts it in order. Some things can't be worked out, such as a decision made
in a meeting, so you or an agent record them as [events](glossary.md#event). Events of kind `diary` make up the [diary](glossary.md#diary), a day-by-day account of
what happened and why. `naima diary` reads it back with each decision and the note from each session.

```sh
naima event 2026-10-15 "The shop opens to friends first, to test the orders" --kind diary
```

More in [keep a diary](plan-with-epics-milestones-and-gates.md#keep-a-diary).

## Seeing where things stand

Naima stores no state of the project. It [derives](glossary.md#derived) the state from the items each time you ask, so what you see is current.

| Command                      | What it shows                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------ |
| `naima summary`              | the whole project on one screen                                                |
| `naima board bugs`           | one type's open items, grouped, most urgent first ([board](glossary.md#board)) |
| `naima queue launch --human` | the items on a gate that need a person, and why ([queue](glossary.md#queue))   |
| `naima view timeline`        | what happened when                                                             |

More in [read the board, the queue and the gates](read-the-board.md).

## Working in parallel

Several agents work at once without getting in each other's way. Each piece of work gets its own [branch](glossary.md#branch), a separate line of history next to the
main one (the [trunk](glossary.md#trunk)), and its own [worktree](glossary.md#worktree), a separate copy of the project folder. A [claim file](glossary.md#claim-file)
records which branch works on which items. Claims are information only and don't stop anyone from working on the same item.

```sh
naima open total-ignores-discount --as agent
```

When the work on a branch is proven, the coordinator [lands](glossary.md#landing) it on the trunk as one commit that names the items it closes. At the end of each
session the agent writes a [session note](glossary.md#session-note) saying what changed, what is proven and what is open, and the next session starts from it. More in
[work on several branches at once](several-branches.md).

## Long-running work

A job that takes hours, such as a benchmark or a model checker, is started as a [run](glossary.md#run). A run has a name, keeps going after the session that started
it ends, and has a time limit (and a disk limit for the files it creates), a log and a progress file saying how far along it is. That tells a slow run from a stuck
one. Agents wait for a run by name and clean up after it.

```sh
naima run benchmark --budget-time 2h -- sh bench.sh
```

More in [long work](long-work.md).

## Rules and checks

A [rule](glossary.md#rule) is something the project always sticks to, with the reason for it. The rules that apply to every project are on [one page](rules.md), each
marked as enforced by Naima or followed by convention. Your own standing choices can become rules, and every agent reads them before starting work
([write a project rule](write-a-project-rule.md)).

A [check](glossary.md#check) is a program that enforces a rule. `naima check` runs every check over the tracker, much as tests run over code. It catches a broken
link in the documentation, a proof older than the change it covered, or two items that wait on each other. When all is in order it prints `all invariants hold`.

```sh
naima check
```

## Where to go next

- [How the project runs](how-the-project-runs.md) puts these ideas together as one flow, from a report to a closed item.
- [The tutorial](tutorial.md) goes from an empty repository to a closed bug with every command and its real output. [A second tutorial](tutorial-2.md) follows.
- The [glossary](glossary.md) defines every term, and the [reference](../reference/reference.md) documents every command.
