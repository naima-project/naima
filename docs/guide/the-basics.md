# The basics

Your coding agent runs Naima for you, so you say what you want to it and it runs the commands. A coding agent is a program such as Claude Code, Codex or Cursor
that works in your project's folder; a chat window in the browser is not one. Name Naima in what you say, for example "Update Naima to the latest beta",
"Open Naima's dashboard", "Use Naima to file a bug: the login page fails on an empty password" or "Use Naima to set a goal: a first public version by the end of
January". If you want the commands, `naima hello` greets you, `naima ui` opens the dashboard and `naima help` lists the rest.

Naima can do a lot, but three things are enough to start with. You set a goal, you reach it in steps, and you publish what you made. This page explains each of
them. Your agent does the work and keeps the records; you decide.

## Set a goal

A goal in Naima is called a gate. It has a name and a short description, such as "the first public version" or "the paper ready for submission", and the work
that has to be finished before it is reached. Every piece of work that matters for it, a feature to build or a bug to fix, is placed on the gate. The gate holds
when all of that work is done and checked, and not before.

You don't need to create gates yourself. Tell your agent what you want to reach and by when, and it sets up the gate and puts the work on it. It knows the next
goal and how far away it is from the start of every session, and tells you when you ask or when it bears on what you asked.

## Reach it in steps

A large goal is easier to reach in smaller steps. Each step is a milestone, a smaller gate with a date. When you ask how things stand, each milestone shows how
many days are left and what is still missing, item by item. When only one or two things are left, Naima names them, so you know exactly what comes next. A
milestone that passes its date without holding is pointed out to you.

## Publish

A release is a gate with a version number, such as 1.0. When it holds, everything it needed is done and checked, and what you publish follows from it. The
version is tagged in the project's history, and from then on the release is behind you: Naima names the next one. A tag counts however the version is written
(v1.1.0 is version 1.1), in the project or in a submodule it holds, such as a product the project tracks. The release notes are put together from what the
release did and proved (`naima announce`), and from the short notes written with each change where the project keeps them, so nobody has to remember afterwards
what went in. Where the project has a website, it is published too.

## Everything else

## What Naima tells you as it goes

You don't need a tutorial. The first time a process happens in your project, Naima says in one plain sentence what just happened and why it helps: a request kept
as an item, a check that passed, a decision written down, a landing, a goal made. It says each only once, and your agent passes it on. If you already know
Naima, tell your agent, or run `naima explanations off`: from then on it just works ([explanations](explanations.md)).

Behind these three steps there is more: tests that check every change, proofs of the properties that matter most, several agents working side by side, and
models of how the system behaves. You don't need any of it to start. Ask your agent about any of these when you are curious, and it will explain the part you
asked about.

**Next:** [Naima in one minute](naima-in-one-minute.md) says what Naima is, and
[planning with epics, milestones and gates](plan-with-epics-milestones-and-gates.md) goes further into goals and steps.
