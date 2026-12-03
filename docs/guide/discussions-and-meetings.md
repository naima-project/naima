# Discussions and meetings

Some questions need time with you, not a quick yes or no: a name for a new idea, the shape of a workflow, a choice between two designs. Naima keeps each as a
discussion and gathers discussions into meetings, so that a session with an agent starts with what is waiting for you.

| Word            | What it is                                                                                                  | Made with                                |
| --------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| **discussion**  | a question that needs time with a person: the question, the options, and later the decision                 | `naima new discussions "<topic>"`        |
| **meeting**     | a gate whose agenda is its discussions and anything else that waits for you; it holds once all are decided | `naima meeting new <name> "<title>"`     |
| **decision**    | what a discussion settled, recorded on it                                                                   | `naima decide <discussion> "<decision>"` |
| **package**     | the work a meeting's decisions call for, one per item they concern                                          | `naima meeting <name> --close`           |
| **ready queue** | the work you approved, which the coordinator starts when a worker is free                                   | `naima queue --ready`                    |

## File a discussion

```sh
naima new discussions "What to call authored expertise sets"
naima link discussions/what-call-authored-expertise-sets concerns features/authored-expertise-sets
```

The page has room for the question, the options so far, and what to read first. The `concerns` link ties the discussion to the items it is about.

A discussion is triaged like any item: it can have a priority, a gate or milestone it blocks, and a date.

```sh
naima set discussions/what-call-authored-expertise-sets priority=now
naima set discussions/what-call-authored-expertise-sets gate=owner,release-1.1
naima set discussions/meeting-time due=2026-11-10
```

To defer one, give it the priority `later` (or `parked`) or a future date. It stays on the agenda, at the end, and comes back to the front on its date.

## Put it on a meeting's agenda

```sh
naima meeting new owner "With the owner"
naima meeting add owner discussions/what-call-authored-expertise-sets
```

A meeting names who it needs. Without `--needs`, that is you, the owner. By default it takes place whenever those people are present, so it comes up the next
time you start a session. With `--on YYYY-MM-DD` it comes up from that day on.

```sh
naima meeting new review "Design review" --needs owner,reviewer --on 2026-11-03
```

`naima meeting` shows every agenda in the order the meeting takes it: what is due or has the priority `now`, then what blocks a release or a milestone (soonest
first), then the rest, then what is deferred. Decided discussions come last.

```text
owner — With the owner (needs owner; whenever owner is present): 3 open of 4
  due or urgent now:
  1. ✗ discussions/meeting-time  When a meeting takes place  [due 2026-11-10]
  blocks a release or a milestone:
  2. ✗ discussions/what-call-authored-expertise-sets  What to call authored expertise sets  (about features/authored-expertise-sets)  [blocks release-1.1 (2026-12-01)]
  deferred: a later priority, or a date to come:
  - ✗ discussions/plugin-icons  Whether plugins get icons  [priority later]
  ✓ discussions/meeting-flow  How a meeting runs: Run it while the agent waits
```

A meeting is also a gate, so `naima gates` lists it with its open discussions.

Anything else that waits for you can go on a meeting too, such as a question on a feature or a landing waiting for your yes. An item is on one meeting at a time,
and each move is noted on its page:

```sh
naima meeting add review features/export-formats
naima meeting move owner features/export-formats    # to another meeting
naima meeting off features/export-formats           # off every meeting: it still needs you
naima meeting date review 2026-11-20
naima meeting date review none                      # no date: it waits for you to give it a day
```

You can ask the agent instead ("move the review to Monday"). On Home you can drag a meeting's square along the river to another day, or off it to take its date
away ([Home](the-window.md#home)).

## When a meeting's day comes

A meeting with a date and nothing held on it raises an alarm from its day on, like an overdue goal. At `naima hello` and at the end of every turn, once an hour,
an urgent message says the meeting is due today or was missed. It tells the agent to tell you now and to open the meeting before any other work. It does not
wait for you to acknowledge it. It stops when you hold the meeting (take it and close it), move its date or drop it (`naima meeting date review none`).

A meeting with discussions and no date, or only the date of a meeting already held, shows as to schedule in `naima meeting`, on Home and in the Calendar. Only
meetings that need the owner raise the alarm.

## In the app

The Meetings screen lists the meeting on now, then those coming up by date, then those to schedule. Each says when it is and how many things are on it, and
opens to its agenda. Every item that waits for you, on any screen, says which meeting it is on or that it is on none. On Home, a meeting dated before the focus
horizon is two small rings on the river; a click holds it in the stage, one question at a time ([Home](the-window.md#home)).

Press **Take this meeting now**. Naima records that the meeting started and tells the agent in your chat, which opens with the agenda. From a terminal the same
is `naima meeting take <meeting>`. The agent learns of it because it keeps `naima meeting wait` running in the background, which ends when a meeting is taken and
prints its agenda.

### Waiting for you

Waiting for you opens in Home's stage from Home's sentence of what needs you, and on its own page at `#waiting`. It lists everything that waits for you, one
sentence per row with how long it has waited, longest first: questions and decisions, work waiting for your approval or test, and agents gone quiet.

It lists what lies before Home's focus horizon, the orange line on the river ([Home](the-window.md#home) explains where it stands and how to move it). A question
that only holds a later release waits until the horizon reaches it. When nothing waits, the page says so.

It lists exactly what Home's sentence counts. When the orange line or the Diary shows a past day, it shows what waited then, with its age on that day, and
sends nothing from there.

Open an entry to see why it waits and what waits on it; reveal it to see the item and the meeting it is on. **Bring it to the chat** hands it to the agent, as
for [anything in the window](the-window.md#bringing-anything-to-the-chat); the strip at the foot says when the agent has it, or offers the message to copy when no
chat session is listening. The entry leaves the list once settled. Opening and revealing have their own addresses, so Back, Forward and reload keep your place.
From a terminal, `naima meeting raise <item>` leaves the topic for an agent running `naima meeting wait`.

## At the start of a session

`naima hello` names each meeting that has discussions to take and is due: any meeting without a date, and a dated one from its date on.

```text
Meeting owner (With the owner) has 2 discussions to take (1 more deferred): when owner is here, open with its agenda, in its order — naima meeting owner — one question per message, each answer recorded at once (naima decide), no work started until it closes; owner decides when to stop, and what is left stays queued.
```

The agent opens with that agenda, one question per message, and records each answer when you give it. It starts no work while the meeting is on. You decide when
to stop, and what is left stays on the agenda.

## Record the decision

```sh
naima decide discussions/what-call-authored-expertise-sets "Call them playbooks"
```

This records the decision and the day and marks the discussion decided. A discussion cannot be marked decided without its decision. The agent can do this on the
main branch during the meeting, because deciding changes only what Naima fills in.

A decision often calls for work. The agent files it only after you say yes, and records your yes:

```sh
naima decide discussions/meeting-time "Whenever the owner is present" --follow-up "Say the agenda at session start" --consent "yes, file it"
```

The follow-up is a todo linked to the discussion with `concerns`.

## Close the meeting

When you stop, the agent closes the meeting, and a meeting you took is marked held. Naima groups the decisions into work packages, one per open item they
concern, and proposes them:

```text
$ naima meeting owner --close
Closing owner — With the owner: 3 decisions become work in 2 packages.
  1. features/authored-expertise-sets  Authored expertise sets  → queue (the default)
       discussions/what-call-authored-expertise-sets: Call them playbooks
  2. bugs/export-alpha  Export drops the alpha channel  → queue (the default)
       discussions/export-format: Keep PNG, add the alpha channel
Ask the owner about each package, one per message: queue it (the default) or start it now. Then record the answers:
  naima meeting owner --close --consent "<their yes, restated>" [--start <item>,...] [--skip <item>,...]
```

The agent asks about each package in turn. You can queue it (the default), start it now or leave it for later. It then records your answers:

```sh
naima meeting owner --close --consent "yes; start the export fix now" --start bugs/export-alpha
```

Nothing is written until you have said yes. Each package's item gets a `ready` record with the day, the meeting, the decisions, your yes and whether to start
now. Each decision is marked as turned into work, so the next close does not propose it again. A decision that concerns no open item is kept as it is. If it
calls for work, file that work, link it to the discussion with `concerns` and close again.

## The ready queue

```sh
naima queue --ready
```

This lists the approved work in the order it starts: what you said to start now, then by priority. Whenever fewer workers run than the coordination option
`maxWorkers` allows, the coordinator starts the next item with a worker without asking you, and `naima hello` and `naima claims` say which. It starts nothing
while a meeting with you is going on. `naima check` notes a worker slot left idle while approved work waits.

The commands, fields and the `meetings` option are in [the reference](../reference/reference.md), under the discussions plugin. Gates in general are in
[Plan with epics, milestones and gates](plan-with-epics-milestones-and-gates.md).
