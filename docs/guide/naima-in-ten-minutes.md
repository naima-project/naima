# Naima in ten minutes

This page explains what Naima does, from the everyday parts to the advanced ones, without asking you to learn any commands. To install Naima, see
[Start here](naima-in-one-minute.md).

## The problem it solves

Asking an AI to build software works well for an afternoon. Over weeks the same things go wrong. The AI reports a fix that isn't one, or a fix that quietly breaks
something else. Nothing records what was asked or decided, so each session starts from zero and you explain the same thing again. Two sessions working at once overwrite
each other. After a while nobody can say what state the project is in.

Professional teams avoid this with habits: they write requests down, test every change, review each other's work, record decisions and release only when a checklist is met.
Naima gives those habits to your AI agents, so you get the results without running the practice yourself.

## What you do, and what the agents do

You talk to your agent as you already do. "The export loses transparency" or "I'd like a dark mode" is enough. The agents then follow a fixed path, and you see only the
parts that need you.

1. The request becomes an item, a small folder with a description in the agent's own words. Duplicates are found first.
2. The item is triaged: how much it matters, how urgent it is and how sure we are about it. This sets the order of the work.
3. A worker agent claims it and works in a separate copy of the project, so parallel work never collides.
4. The fix comes with a proof, usually a test that fails on the old version and passes on the new one.
5. Another agent checks and closes it. Naima refuses to close an item without a passing proof, and refuses to let the agent that did the work close it.

When something needs your judgement, such as a design choice, a priority or a password, it goes into a short list of questions for you, each with its reason
([working with AI agents](working-with-agents.md)).

## What you get

### A project that remembers

Every request, decision and session is kept as plain files in your repository. Each session ends with a note of what changed, what is proven and what is left, and the next
session starts by reading it. Decisions are recorded once and searched before anyone asks again. Work can continue safely over days, or while you are away
([while you are away](while-you-are-away.md)).

### Done means shown to work

An item can be fixed (the change is made), proven (a test or other evidence shows it works) and closed (someone other than the fixer has accepted the proof). The proof is a
test that stays in the project, so a later change that breaks the fix makes it fail again ([prove and close](prove-and-close.md)).

### A team with separate roles

One agent coordinates and talks to you. Others file reports, build, test, judge evidence, write the documentation and prepare releases. Each role refuses some things,
chiefly checking its own work. Naima enforces some of these refusals, and the agents follow the rest as written practice ([the roles](../purpose.md)).

### Plans, milestones and release gates

Larger work is grouped into epics. A gate is a checklist that holds only when everything on it is done and proven, and a release goes out only when its gate holds. The order
of work follows what each item waits on ([plan with epics, milestones and gates](plan-with-epics-milestones-and-gates.md)).

### Several agents at once

Each worker has its own branch and copy of the project, with a claim that says who works on what. The coordinator brings finished work back one piece at a time and refuses
anything that would overwrite newer work ([several branches](several-branches.md)).

### Rules every agent follows

Your project's rules, such as "never commit a password" or "the docs change with the feature", are data that every agent reads at the start of its work. Those that can be
checked automatically are enforced before every commit ([rules](rules.md)).

### Code quality you can watch

Complexity, duplication and test coverage are recorded on every commit. A measure can have a budget, and going over it shows up as a problem to fix
([metrics and budgets](metrics-and-budgets.md)).

### Formal methods, applied for you

Where testing a few cases is not enough, Naima can state a property ("no request is ever lost") and have a model checker verify it over every possible order of events. The result is
kept as evidence like a test and expires when the model changes ([design with a model](design-with-a-model.md)).

### Honest announcements

The project announces only features that have shipped, are documented and have been checked end to end. Release notes and the README follow the same rule
([announce](announce.md)).

### Knowledge with its evidence

Facts, findings, hypotheses and lessons can be recorded with what they rest on, so an unproven hunch is never mistaken for a fact ([knowledge](knowledge.md)).

### A private tracker beside a public project

If your code is public, the record of the work can stay private, in a folder beside the public repository, linked to it commit by commit
([a private tracker](private-tracker.md)).

### Not only software

The same way of working fits other long projects, with that work's own checks in place of tests: reproducible runs for a data analysis, reviews by co-authors for a paper. A pack for
data analyses ships as a worked example, and a project can add its own item types, checks and gates with a plugin ([extending Naima](extending-naima.md)).

## What it costs, and what it doesn't do yet

Naima is free and open source. It needs no account, no server and no internet beyond what git and your agent use. The careful way of working takes more steps than a quick
"fixed", so it uses more of your agent's allowance. You need an agent that can run commands in a folder ([which agents](faq.md#which-ai-agent-do-i-need)).

What is still to come, such as a visual dashboard and more packs for work beyond software, is listed on [one page](../planned.md). No other page describes it as if it existed.

## Where to go next

[The primer](primer.md) introduces every concept with an example, and [the tutorial](tutorial.md) follows one bug from report to closing. The [glossary](glossary.md) defines every
term, and [the full documentation](../README.md) covers the rest.
