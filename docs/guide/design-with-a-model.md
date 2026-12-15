# Design with a model

Some behaviour has states. A job is queued, runs, fails and is tried again. Two processes read and write the same data at the same time. Such behaviour goes
wrong in an order of events nobody thought to test, because there are far more orders than anyone can try by hand.

So a Naima project designs such behaviour with a [model](glossary.md#model) first: a short description of the states and the moves between them, written before
the code. A [model checker](glossary.md#model-checker) explores every order of events the model allows and says whether each [property](glossary.md#property)
holds, such as "a job is never retried more than twice". When a property fails, it shows the steps that break it. The agents write the model, the properties and
the code. You decide what the behaviour must and must not do
([the rule](rules.md#behaviour-with-states-is-modelled-and-verified-before-it-is-coded)).

## When a model is written

A model comes before implementing a lifecycle, a protocol, a scheduler, a retry loop, or two processes sharing data. A trivial change, such as renaming a state or
fixing a message, needs none. If the agent skips the model for behaviour that is not trivial, it files a waiver with the reason, so the choice can be questioned
later.

```sh
naima waive model-first features/job-retries --reason "<the reason>"
```

When a requirement you state concerns such behaviour, the agent proposes a model and properties to check it
([requirements come from every conversation](plan-with-requirements-specs-and-decisions.md#requirements-come-from-every-conversation)).

## How strictly a project applies it

Each project chooses a setting and can change it at any time. `naima model-first` shows it and sets it.

- **Strict** is the default. Every change with states or concurrency starts from a verified model, and `naima check` notes one that landed without a model or a
  waiver.
- **Advisory** suits a project with a lot of existing code. A model is advised, and `naima check` says so as advice. A change to code that predates the setting
  is exempt unless it rewrites that code. A new protocol or new concurrency still needs a model.
- **Deferred** suits a project not ready for model checking. You name a gate, a milestone or a date, and a todo for adopting it is filed on that gate. Until you
  decide, `naima hello` reminds the agent each session, and `naima check` notes the deferral instead of each change.

```sh
naima model-first advisory
naima model-first deferred --until v1
naima model-first deferred --until 2027-03-01
```

`naima init` proposes strict for a new project and advisory when the repository already holds a lot of code (20 source files or 2000 lines).

In an advisory project the agent records at triage which kind of change it is: `statefulKind=protocol` for a new protocol or new concurrency, `new` for other new
behaviour with states, `existing` for a change to existing behaviour. If none is recorded, a change whose files all predate the setting, none mostly rewritten,
counts as existing.

```sh
naima set features/job-retries statefulKind=protocol
```

## Which form the model takes

Any form a tool can check is welcome. These are the usual ones.

- A **state machine**, as a table of states, actions and next states, or drawn. It is the easiest to read, and a good start for a single thing moving through
  states.
- An **mCRL2 specification**, for processes that run side by side and talk to each other. The mCRL2 verifier checks it
  ([the mCRL2 model checker](prove-and-close.md#the-mcrl2-model-checker)).
- A **state machine encoded in mCRL2**, which reads like the table and can still be checked. Naima has no state-machine language of its own, so the template
  below is the way to do this.

## A state machine in mCRL2: a template

This template describes a job. It starts queued, runs, and finishes or fails. A failed job is retried at most twice or given up, and a finished or given-up job can
be reset. The comment at the top is the state machine as a table, and each row is one line of the process below it.

```mcrl2
% A job as a state machine, encoded in mCRL2.
%
%   from      action    to        when
%   Queued    start     Running
%   Running   finish    Done
%   Running   fail      Failed
%   Failed    retry     Running   fewer than 2 retries so far
%   Failed    give_up   GivenUp
%   Done      reset     Queued
%   GivenUp   reset     Queued
%
% Leaves out what the job computes and how long it takes: only the order of its steps is modelled.

% The states of the table.
sort State = struct Queued | Running | Done | Failed | GivenUp;

% The moves of the table, one action each.
act start, finish, fail, retry, give_up, reset;

% One summand per row of the table: (guard) -> action . Machine(next state).
proc Machine(s: State, retries: Nat) =
    (s == Queued) -> start . Machine(Running, retries)
  + (s == Running) -> finish . Machine(Done, retries)
  + (s == Running) -> fail . Machine(Failed, retries)
  + (s == Failed && retries < 2) -> retry . Machine(Running, retries + 1)
  + (s == Failed) -> give_up . Machine(GivenUp, retries)
  + (s == Done || s == GivenUp) -> reset . Machine(Queued, 0);

init Machine(Queued, 0);
```

To adapt it, list the states in the `sort` line and the actions in the `act` line, then write one line of the process per table row. The part before `->` is the
condition under which the move is possible, and the call after the action is the state it leads to. Data the behaviour remembers, such as the number of retries,
is an extra parameter. `init` names the starting state.

Each property is a formula in its own `.mcf` file. These three hold of the template. The first says the job never gets stuck.

```mcf
% The job never gets stuck: some action is always possible.
[true*]<true>true
```

The second says something bad never happens, here a third retry before a reset.

```mcf
% A job is retried at most twice before it is reset.
[true* . retry . (!reset)* . retry . (!reset)* . retry]false
```

The third says one event never follows another, here finishing after being given up.

```mcf
% A job that was given up never finishes before it is reset.
[true* . give_up . (!reset)* . finish]false
```

If `retries < 2` were changed to `retries < 3`, the second property would fail, and the checker would show the steps of a job retried three times.

## Each property is an item

The model and its formulas are files in the project, for example under `models/`. Each property is a [property item](glossary.md#property), tracked and kept
current like any proof. The agent creates it, points it at the model and the formula, links it to the feature or requirement it proves, and runs the check.

```sh
naima new properties "A job is retried at most twice"
naima set properties/job-retried-at-most-twice verifier=mcrl2 model=models/job.mcrl2 property=models/job-at-most-two-retries.mcf
naima link properties/job-retried-at-most-twice verifies features/job-retries
naima verify properties/job-retried-at-most-twice
```

The mCRL2 verifier is switched on in `naima.json`, and its tools are installed once per machine ([tools](tools.md)). How a property becomes `holds`, and what happens
when it does not, is in [prove and close](prove-and-close.md#properties-proven-by-a-tool).

## Explain the formal work

People who read a model know what a state machine is but not the notation, so each formula and model carries plain words. A property records `says`, one sentence of
at most 35 words stating what must hold and of what, and `glosses`, parts of its formula each paired with a short phrase, in reading order. A part is named by its
exact text: a sub-formula, or only the head of a modality or fixpoint, such as `[true* . give_up]` or `nu X.`.

```sh
naima explain properties/job-retried-at-most-twice \
  --says "However the job runs, it is never retried a third time before it is reset." \
  --gloss "[true* . retry . (!reset)* . retry . (!reset)* . retry]=after a run with three retries and no reset between them" \
  --gloss "false=this never happens"
```

A gloss for a part already glossed replaces its phrase, `--replace` starts the list again, and a part not in the formula is refused. `naima explain --file <file>`
explains many properties at once: a JSON object from each property to its `says`, its `glosses` as `[part, phrase]` pairs and an optional `note`, all checked before any
is written. `naima refine --file` does the same for refinements. The sentence states what the formula requires, including over which histories ("after any sequence
of steps", "as long as the job has not been reset"). If the property's title claims more or less than the formula, the sentence says what the formula says, and a note
on the item says so.

A model file opens with a comment saying what it models and, in a paragraph beginning "Leaves out" or "Left out", what it leaves out, as the template does. Each
declaration in its `act` and `proc` sections has a one-line comment, above it or at the end of its first line.

When one model refines another, the link records the relation it is checked by, the actions hidden or renamed before comparing, and one sentence on what the lower
model guarantees with respect to the upper:

```sh
naima refine models/job-detailed.mcrl2 models/job.mcrl2 --relation "trace inclusion" --hide log,tick \
  --says "Every run of the detailed job is a run of the job, once its logging and its clock are hidden."
```

The UI shows these words: a property's page in Properties leads with its sentence, and lists each recorded gloss under its folded formula; the Specs place shows
each refinement as a rung of the models' ladder. A property also names how its page draws its run, in one line of its own: `naima set <property> runView=sequence`
for a property about messages between agents, `steps` for one about states, `none` for one that simply holds or fails; with none named, the page shows the steps
when a run is recorded or the property fails, and nothing otherwise. With the mCRL2 verifier on, the check `explained-formal-work` of `naima check` names every
property, model file and refinement that lacks its words, including each pair of systems a naima-codegen `MANIFEST.json` relates by refinement. The findings are
notes. Set the option `explained` of the `verifier-mcrl2` plugin to `problem` to raise them once your material is up to the rule.

## Keep the model in step with the code

The model and the code change together. When behaviour changes, the agent changes the model first, checks the properties again, then changes the code. `naima check`
reports a property whose model or formula changed since its last run as no longer current, and `naima verify` runs it again.

## Keep generated models small

A generated model can grow large unnoticed, and every tool that reads it pays. The usual cause is a condition repeated in every summand. Take a policy where an output
fires only when no output of higher priority is enabled. Generating that by copying the negation of every higher-priority guard into each summand makes each summand
carry the others' conditions, and linearising expands them further. In one generated scheduler model nearly all of the linear process was summand conditions.

Write the order once. Define one derived predicate over the state, a mapping such as `higher_enabled(s, o)` whose equations say when an output of higher priority than
`o` can fire, and let each guard call it. The behaviour is the same, the guards stay short, and the tools run much faster. After linearising, `naima verify` lists the
summands whose condition is above the limit, and `naima check` notes the model ([prove and close](prove-and-close.md#properties-proven-by-a-tool)).

## Generate the code from the model

Once a state machine's model holds its properties, its code can be generated instead of written by hand.
[naima-codegen](https://github.com/naima-project/naima-codegen) is a public tool of the Naima project that reads a process written in mCRL2, in the subset it accepts,
and writes the same state machine as a Rust crate, a Python package, or TypeScript modules with a Svelte 5 class for user interfaces. Each output is checked against
mCRL2, and its tests compare the outputs with each other. The generated code decides which events are allowed and what comes next, and the code around it only carries
out the actions the model names, so a change of behaviour is a change of the model.

The model must be one linear process, `proc Core`, whose every summand is a condition, one labelled action and the next state, each label declared an input (an event
from outside) or an output (an action the process decides). Anything else is refused with a list of problems, each naming the part of naima-codegen's specification it
breaks. The tool needs the mCRL2 tools at the version the model pins and Python 3.11 or later. Naima works with one commit of it
([the checks of naima-codegen](prove-and-close.md#the-checks-of-naima-codegen)).

When the project has a model, `naima hello` says once that code can be generated from it. The agent then works like this:

1. It writes the naima-codegen project beside the model: `codegen.toml`, which declares each parameter, each label as input or output, and the languages to
   write, and the model under `model/` (`core.mcrl2` with `proc Core`, and `codegen-init.mcrl2` with its initial state).
2. It runs `naima-codegen generate --front-end` to learn whether the model is in the subset, and fixes the model until it is, checking its properties again with
   `naima verify` after each change.
3. It runs `naima-codegen generate`, which writes the code under `generated/`, never edited by hand, and commits it with the model in the same change.
4. When the model comes with a policy, it adds one property with verifier `naima-codegen` and property `refines`, which checks that the generated stepping rules
   stay inside the model, and one with property `properties`, which checks the model's properties on the refined systems. `naima verify` runs both through
   `naima-codegen check-refinement` and records the run. It does so as soon as the code is generated. Running that command by hand leaves no record
   ([the checks of naima-codegen](prove-and-close.md#the-checks-of-naima-codegen)).
5. After every later change of the model, `naima-codegen generate --check` says whether `generated/` is still what the model gives.

How to write `codegen.toml`, the policy and the checks is in naima-codegen's own documentation, with two complete examples: a job queue with retries and a form for a
user interface.
