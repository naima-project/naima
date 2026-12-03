# The basics

Three things are enough to start: set a goal, reach it in steps, and publish what you made. Your agent does the work and keeps the records, and you decide. If
you have not installed Naima yet, start with [Naima in one minute](naima-in-one-minute.md).

## Set a goal

A goal in Naima is called a gate. It has a name and a short description, such as "the first public version" or "the paper ready for submission", and the work
that must be finished to reach it. Every feature to build and bug to fix that matters for the goal is placed on the gate. The gate holds when all of that work
is done and checked.

You don't create gates yourself. Tell your agent what you want to reach and by when, and it sets up the gate and puts the work on it. At the start of every
session it knows the next goal and how far away it is, and it tells you when you ask or when it bears on what you asked.

## Reach it in steps

A large goal is easier to reach in smaller steps. Each step is a milestone, a smaller gate with a date. When you ask how things stand, each milestone shows the
days left and what is missing, item by item. When one or two things are left, Naima names them. A milestone that passes its date without holding is pointed out
to you.

## Publish

A release is a gate with a version number, such as 1.0. When it holds, everything it needed is done and checked, and the version is tagged in the project's
history. Naima then names the next release. A tag counts however the version is written (v1.1.0 is version 1.1), in the project or in a submodule it holds, such
as a product the project tracks. The release notes are put together from what the release did and proved (`naima announce`) and from the short notes written
with each change, where the project keeps them. Where the project has a website, it is published too.

## Everything else

The first time a process happens in your project, Naima says in one plain sentence what happened, and your agent passes it on
([what Naima tells you the first time](messages.md#what-naima-tells-you-the-first-time)).

There is more behind these three steps: tests that check every change, proofs of the properties that matter most, several agents side by side and models of how
the system behaves. You don't need any of it to start. Ask your agent about whatever you are curious about.

Next: [planning with epics, milestones and gates](plan-with-epics-milestones-and-gates.md) goes further into goals and steps.
