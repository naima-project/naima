# What Naima tells you while you work

A session can last many hours, and the greeting at its start goes out of date. A newer Naima may come out, a long run may become due, or the daily update check
may keep failing offline. Naima tells you about these through the agent and never acts on them without your yes.

## The tick

Naima runs no background program. Every naima command starts with a short piece of housekeeping, the tick, which does what is due:

- once a day, it asks Naima's source whether a newer version exists. The question has a short time limit, and a failure is retried an hour later. With
  `"updates": "off"` in `naima.json` it is never asked;
- once an hour, it looks for long runs that are due ([long work](long-work.md)). It never starts one.

Plugins can add jobs. What a job finds that you should know becomes a message.

Many naima commands can run at once, in several worktrees, started by several agents. Each job still runs once in its hour or day. Each decision is a small file
that only one process can create, so nothing needs a lock or cleaning after a crash. The files live in your clone's git directory (`.git/naima/tick/`), not in
the repository.

## Messages

An info or warning message, such as "a newer Naima is available", is said once. An urgent message is said again every hour until you acknowledge it. The one
urgent message today is that the daily update check has failed every day for a week, since a fix or security update could be waiting unseen.

An urgent message is also an item of type `messages` in the tracker, so it reaches whoever works on the project next, on any machine, once the tracker is
committed. To see messages and acknowledge one:

```sh
naima messages
naima messages ack update-check-failing-since-2026-10-18
```

Only you acknowledge a message. The agent tells you about it and leaves that to you. An acknowledged message is not shown again in any worktree of your clone,
and it cannot be undone.

## How the messages reach you

With Claude Code, Naima installs two hooks in `.claude/settings.json` ([install](../reference/install-internals.md#running-naima-hello-at-every-session-start)).
At the start of a session you see Naima's greeting. At the end of each agent turn, a small script checks whether anything can be due. If nothing can, the turn
ends as usual. If something is due, Naima runs the tick and the agent tells you what it found before it stops. This happens at most once in a row.

With any other agent, the messages come with the output of the naima commands the agent runs. Each one is a line on standard error that starts with
`NAIMA-MESSAGE`, followed by the message as JSON:

```text
NAIMA-MESSAGE {"id":"update-check-failing-since-2026-10-18","level":"urgent","text":"Naima has not been able to check for a newer version since 2026-10-18","ack":"naima messages ack update-check-failing-since-2026-10-18"}
```

The line in your `AGENTS.md` asks every agent to tell you what such a line says at once. An editor can show the messages by reading these lines or
`naima messages --json`. The format is in the [reference](../reference/reference.md). To run the tick yourself, use `naima tick`.

## What Naima tells you the first time

| The first time                                    | What Naima says it is                                                                                 |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| an item is filed                                  | each request, bug or task is kept as an item of its own, so nothing is lost                           |
| a check passes                                    | the check is recorded as proof, so a change counts as done only when something shows it holds         |
| an item is fixed, proven and closed               | it moves to the archive, so what is open is what is left to do                                        |
| a decision is recorded                            | it is written down with its reason, so it is never asked again                                        |
| a piece of work is opened                         | it gets a separate copy of the project, so agents do not get in each other's way                      |
| work lands                                        | it is merged into the main line through a recorded landing, so the main line only holds finished work |
| a goal (a gate) is made                           | it says what must be true for a release or milestone, and Naima tells you whether it holds yet        |
| the trunk guard refuses a commit made by hand     | work reaches the main line only through a landing                                                     |
| the first metrics run                             | each number is kept next to the version it was taken at                                               |
| the first change with states or concurrency       | such a change starts from a small checked model; the strictness of that rule is asked of you here     |
| the first landing, when the project has no remote | whether to keep the project in a private GitHub repository is asked of you here                       |

The first time a process happens in a project, Naima says one plain sentence about what happened and why it helps, through the same channel, once per project.
The last two rows are questions. `naima init` asks you nothing: each question comes when it matters.

### Turning it off

Explanations are on in a project `naima init` makes. A project made before they existed has them off, so an update changes nothing there.

```sh
naima explanations          # whether they are on
naima explanations off      # for an owner who already knows Naima: Naima just works
naima explanations on
```

The setting is the option `on` of the plugin `explain` in `naima.json`. A missing option is off. Your agent turns them off when you use Naima's terms or say you
know it.

### How it is kept

Each explanation is recorded as one small file, `explained/<id>.json`, in the tracker. The command that told it writes it, beside its own tracker change, and it
is committed with the project. A fresh clone, such as a cloud session starts from, already holds it, so nothing is said twice. `naima check` reads the records.
A plugin contributes explanations to the point `explanations`, each with the command after which it is told ([extending Naima](extending-naima.md)).
