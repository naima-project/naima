# When the coordinator's session gets long

An agent that has talked with you for a long time slowly gets worse. Its early turns are compacted away, and rules and decisions from the start of the day can
be forgotten. Naima's coordinator, the agent you talk to, avoids this by handing over to a fresh session first. You don't count anything. When the coordinator
suggests it, you say yes or not now, and after a yes you open the new session it gives you.

## How it works

At the end of each turn Naima compares the size of the coordinator's context, in tokens, with the window of the model it runs on. This needs a tool that reports
the usage of its last answer, as a tool whose adapter reads its transcript does. For any other tool Naima says it has no measure and does nothing, because a
guessed number would suggest a handover at the wrong time.

The window comes from the project when you set it for that model, or from the window published for the model (mostly 1,000,000 tokens). When neither says, Naima
assumes 1,000,000 tokens and says so. It states only the size, for example "the context is 420,000 tokens of an assumed 1,000,000-token window", never a share
of fullness. The notice never outranks the project's rules: the coordinator skips and hurries nothing because its context is large.

When the context passes the threshold, you decide. The coordinator finalizes only after your yes.

1. **It suggests the handover in its next reply**, after answering what you asked (`naima handover --propose` gives it the words): what a handover does, that
   the pending work is finished first and that nothing is lost.
2. **If you say no**, it carries on (`naima handover --postpone`) and suggests it again once the context has grown by another 5% of the window.
3. **If you say yes** (`naima handover --agreed`), it finalizes the pending work. It lands what is ready and hands off the rest with its state written in the
   items. It then goes through every request and decision you made since the last [session note](glossary.md#session-note), writes down where each is recorded,
   files what is missing, and records that review, signed against the checklist that keeps private details out of the tracker. Naima does not guess which
   messages are requests. It only refuses to hand over without a review recorded after the last thing you said.
4. **Then it hands over** (`naima handover --done`). That keeps a private copy of the conversation's text for the new session, writes a session note with what
   is still in flight, records that this session has given up the coordinator role and prints the first message for the new session.

Open a new session in the project's main checkout and paste that message. The new session runs `naima hello`, which takes the role, reads the note and points to
the predecessor's conversation. `naima handover --read --find <words>` prints excerpts of it (the last messages with `--last`), so the new coordinator can look
up what the note leaves open before asking you to repeat anything. The old session no longer lands, pushes or publishes, because only one session at a time is
the [single writer](rules.md#no-locks-the-coordinator-is-the-single-writer). Workers keep running, since they never held the role.

The conversation's copy is in the project's private state folder inside the git directory. It is never committed, and no tracker text names its path. Delete it
there when you no longer want it kept.

## Workers stay short

A worker fills its context too, and it has no handover of its own. So the coordinator gives each worker a piece of work that fits well inside a share of its own
model's window. A worker that still goes past it is told at the end of a turn. It finishes the step it is in, writes what it did and what is left into the
item's notes, and ends. The coordinator continues the item with a fresh worker that starts from the item and its notes. Other sessions, such as a side session
doing one task, are told about their own bound the same way and are never addressed as the coordinator.

## Changing the windows and the threshold

Set them with `naima plugin set coordination <option>=<value>`. On the main branch that command commits its own change, so it needs no item.

| Option           | Meaning                                                                                         | Default         |
| ---------------- | ----------------------------------------------------------------------------------------------- | --------------- |
| `contextWindows` | the window of each model, in tokens, by model id: `contextWindows.my-model=1000000`             | none            |
| `contextWindow`  | the window of any model neither named there nor published                                       | 1000000 assumed |
| `handoverAt`     | the share of the window past which the coordinator suggests a handover (0 to 1)                 | 0.6             |
| `workerAt`       | the share of its own model's window past which a worker ends and a fresh one continues (0 to 1) | 0.6             |

The coordinator and the workers may run on different models. Each is measured against its own window. `naima handover --status` shows who holds the role, where
the handover stands, the windows and where each comes from, the two shares, and whether the tool gives a measure.

## Where the single writer is held

`naima land` and `naima push-check` (which the push hook runs) refuse the session that handed over, and a script that publishes can ask
`naima handover --check`, which fails for that session. In a tool whose session-start hook can set the environment, `naima hello` puts the session id into the
environment of every later command, so the old session is not mistaken for its successor, which starts in the same checkout. A tool that cannot do this cannot
tell the two apart once the successor has started, so the refusal then rests on the old session ending.
