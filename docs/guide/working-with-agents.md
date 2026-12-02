# Working with AI agents

Naima is built for projects where [agents](glossary.md#agent) do the machine work and you, the [owner](glossary.md#owner), make the decisions. This page covers how to get an
agent going, what to ask of it and what it will ask of you. You don't need to know git, code or project management. [The primer](primer.md) explains the ideas, and
[how the project runs](how-the-project-runs.md) shows how the work moves. What the agent itself reads is in [the pages for agents](../agents/README.md).

## Get an agent going

On a project without Naima, follow [Start here](naima-in-one-minute.md). The agent installs what is missing, starts a repository if the folder has none
([git, handled for you](../agents/git-for-the-owner.md)) and adds one line to the project's agent instruction file (`AGENTS.md` or the one your agent reads), so that
every later agent runs `naima hello` when a session starts ([running naima hello at every session start](../reference/install-internals.md#running-naima-hello-at-every-session-start)).

On a project with Naima, point the agent's tool at the [skill](glossary.md#skill), which ships inside the program directory. How depends on the tool. With
Claude Code, for example, you do this once, from the project's root:

```sh
mkdir -p .claude/skills && ln -s ../../naima-tracker/naima/skills/naima .claude/skills/naima
```

With a tool that doesn't load skills, tell the agent to read `naima-tracker/naima/skills/naima/SKILL.md` first. The skill teaches it to run `naima hello` at the start of
a session, to update Naima only after you say yes, to change the tracker only through the commands, and to follow the [flows](glossary.md#flow) and [the rules](rules.md).

## What to ask of an agent

Ask in plain words. The agent turns what you say into [items](glossary.md#item) and commands.

| You say                     | The agent does                                                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| "This is broken: …"         | files a bug in its own words, then [triages](glossary.md#triage) it ([file a bug](file-a-bug.md))                                    |
| "I'd like it to …"          | files a feature as `requested` and writes down what done means for you to confirm ([file a feature](file-a-feature.md))              |
| "Where are we?"             | runs `naima summary` and tells you the one thing you need to decide                                                                  |
| "Fix the next thing"        | takes the most urgent open item, claims it in its own [worktree](glossary.md#worktree), fixes it and writes the test that proves it  |
| "What do you need from me?" | runs `naima queue --human`, which lists the items only you can do, each with the reason                                              |
| "Close what is proven"      | closes, from the [trunk](glossary.md#trunk), the items that someone other than the fixer has checked                                 |

A request is not an order to start work. The agent writes the definition of done on the item and waits for your go. Someone other than the agent that made a fix checks
its [proof](glossary.md#proof) before the item closes ([the rule](rules.md#whoever-fixes-does-not-also-close)).

## What an agent will ask you

An agent asks only about things that are yours to decide, one question at a time ([the rule](rules.md#dont-ask-the-human-if-you-know-the-answer)). Each question
says which of four reasons it falls under:

| Reason       | Example                                                      |
| ------------ | ------------------------------------------------------------ |
| `judgement`  | "Which of these two colours reads better on the dark theme?" |
| `decision`   | "Ship the export change in this release, or the next?"       |
| `credential` | "Sign in to the store account so I can upload the build."    |
| `physical`   | "Plug the device in and press the button."                   |

A good question comes with the answer the agent would give, so you can reply in one word. If an agent asks something it could have found out itself, such as what a
command prints, tell it so. That is a defect in how it works.

## Work handed to you

Items whose proof needs a person carry `runBy: human` and say why. `naima queue --human` lists them. For each one, read its page and do what it says. Then put what you saw
in its `attachments/` folder (`naima attach <item> <file> --own`) and set the result (`naima set <item> status=passed`, or `failed`). You can also tell the agent what you
saw and ask it to record it.

## Your chat stays private

What you say to an agent stays between the two of you. The agent writes reports and notes in its own words, and copies your words or attaches a file or screenshot you
shared only after you say yes ([the rule](rules.md#the-owners-chat-stays-private)).

## Several agents at once

Usually one agent talks to you (the [coordinator](glossary.md#coordinator)) and hands the work to others (the [workers](glossary.md#worker)), each in its own worktree. You
talk only to the coordinator ([the coordinator and the workers](../agents/coordinator-and-workers.md)).

## Reading what agents did

- `naima summary` shows where things stand, with the latest [session notes](glossary.md#session-note).
- `naima pass --list` shows the newest session notes in full.
- `git log` shows every change with its reason.

## Where each item comes from

Every item records its origin when it is filed, in the field `origin` of its `meta.json`. Nothing changes it afterwards except who asked for it. The origin says who asked
(`askedBy`: you, the `owner`; the `coordinator` or a `worker`; an `agent` that found it on its own; a `person` other than you, by name; or `unknown`), who filed it and in
what role, the session, the moment, the branch, and the item it came from when there is one. Agents say `--asked-by owner` only for what you said.

A requirement an agent filed on its own is proposed. No gate counts it, and `naima check` reminds you of it, until you say yes and the agent records your words with
`naima confirm <requirement> --words "<your yes, restated>"`.

To review a session, use `naima origin`. The session id comes from `naima hello` at the start of each session (or from the agent tool). A worker's filings count in the
session of the coordinator that started it.

```sh
naima origin                           # the session this worktree is in
naima origin 2026-10-27-1a2b3c4d       # what that session filed, who asked for each, and what else it changed
naima list requirements --origin agent # requirements nobody but an agent asked for
```

A session that drifted is undone item by item from that list: drop what should not have been filed and revert the changes with git. `naima origin --backfill` (try
`--dry-run` first) gives older items an origin inferred from git, with `askedBy` left `unknown`. Correct who asked with `naima origin --set`:

```sh
naima origin --set bugs/export-crashes --asked-by owner
naima origin --set bugs/export-crashes --asked-by "person:Ada"
```
