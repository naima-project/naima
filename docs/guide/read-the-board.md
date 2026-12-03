# Read the board, the queue and the gates

Every view on this page is [derived](glossary.md#derived): it is worked out from the [items](glossary.md#item) each time you ask and never stored, so it is
always up to date. None of these commands changes anything. The agents run them for you, and you can run them whenever you like.

## Where the project stands

```sh
naima summary          # everything, one screen
naima bugs             # how many bugs are left
naima list --open      # every open item, most urgent first
naima board bugs       # one type, grouped by section
naima show <item>      # one item: fields, links both ways, attachments, page
```

`naima summary` has a block for each plugin: item counts, bugs, what is next, the gates, who is working on what ([claims](glossary.md#claim-file)) and where the
last sessions left off ([session notes](glossary.md#session-note)). With `--markdown` it prints markdown you can paste into a report.

## How many bugs are left

```console
$ naima bugs
bugs: 1 open
  unfixed (no code)     1
  fixed, not proven     0
  resolved, not closed  0
```

The three numbers are never added together. "How many are left" is the first one, the unfixed bugs. A fixed bug that nothing proves yet has its own number, and
so does one that is proven and only waits for `naima close` ([three states](rules.md#fixed-resolved-and-closed-are-three-states)).

## Boards

```sh
naima board bugs           # open items, by section
naima board bugs --all     # done ones too
```

A [section](glossary.md#section) is a heading you give to items (`naima new bugs "…" --section Export`), so a board reads like a plan.

## Gates

A [gate](glossary.md#gate) is what a release or a merge waits on. Declare it once in the configuration, then put items on it.

1. Declare it in `naima-tracker/naima-data/naima.json` ([configure the project](configure-the-project.md#add-a-release-gate)).

   ```json
   {
     "plugins": {
       "gates": {
         "options": {
           "gates": {
             "v1": { "title": "First release", "says": "what the first release waits on", "holdsOn": "code" }
           }
         }
       }
     }
   }
   ```

2. Put items on it.

   ```sh
   naima set second-bug gate=v1
   ```

3. Ask whether it holds.

   ```console
   $ naima gates
   v1 — First release: BLOCKED by 1
     ✗ bugs/second-bug  Second bug
   properties — Every property holds [in the full suite]: HOLDS
   ```

`holdsOn` decides what blocks the gate. With `"code"`, the default, an item with no fix blocks it. A fixed item that only owes its [proof](glossary.md#proof),
and the proving gestures themselves, are listed as **owed** (`·`) and don't block. With `"proof"`, every open item on the gate blocks it.

`naima gates v1 --check` exits with 1 while the gate is blocked, so a release script or CI can wait on it.

### A release gate waits for the full suite

A gate declared with `"fullSuite": true`, or with `naima gate new v1 "First release" --full-suite`, is a release gate. Besides its own items, it waits for every
gate in the project's full suite, which `naima gates` marks `[in the full suite]`:

- `properties`: every property holds on a run of the project as it is now. A property whose model, formula file or options changed since its run blocks the
  gate, and so does one that is open, violated or in error. The properties of a [model in development](prove-and-close.md#a-model-in-development) are listed as
  owed instead.
- `suites`, once the project declares test suites: every suite passed on the current commit, by a recorded run ([metrics and budgets](metrics-and-budgets.md)).

The gate runs nothing. Before a release, run the full suite with `naima verify --all` and `naima metrics run --record`. Both reuse every result whose inputs
haven't changed. Then the gate says whether everything is current.

## The queue

The [queue](glossary.md#queue) is the list of open items on the gates, split by who has to carry out their proof ([run by](glossary.md#run-by)).

```console
$ naima queue v1 --human
v1: 2 open — agent 0, human 2, build 0, unclassified 0
  with no code yet: 1; owing only proof: 1
  bugs/second-bug  Second bug  (human)
  tests/looks-right-phone  Looks right on a phone  (judgement)
```

`--human` lists what needs a person, with the reason for each item. It is the list to hand to the [owner](glossary.md#owner). "Unclassified" counts items whose
`runBy` nobody has set. Without a gate name, `naima queue` covers every gate.

## A role's queue

Each job in the team of agents is a [role](glossary.md#role), which says what the job owns and what it refuses to do. `naima roles` lists the roles with the
number of open items on each queue. `naima queue --role <role>` lists one role's queue, most urgent first.

```console
$ naima queue --role tester
tester — Tester: 1 open
  refuses: fixing what it finds; testing what it just wrote
  tests/looks-right-phone  Looks right on a phone
```

An item goes on a role's queue by its `role` field when set (`naima set <item> role=documentarian`). Otherwise it goes by its [kind](glossary.md#kind), where
`code` belongs to the implementer, `writing` to the documentarian and `decision` to you, or by its type, so every test item belongs to the tester. With a gate
name, `naima queue v1 --role implementer` keeps only what is on that gate. A project can add or replace roles under `plugins.roles.options.roles`
([the reference](../reference/reference.md)).

## Other views

`naima view` lists the named views the loaded plugins offer, such as `next` (open items, most urgent first) and `timeline` (when each gate and epic opened and
finished, with each release and session). `naima view next --json` gives the data behind a view.

## How long a `now` item has waited

`naima view next` has an age column: the whole days since an item's priority was last confirmed (from `triagedOn`, or from `created` for an item never triaged).
A `now` item that no branch's [claim](glossary.md#claim-file) names is marked `unclaimed`.

```console
$ naima view next
  high    now     S       bugs/second-bug  Second bug  (6d unclaimed)
```

`naima check` has the check `unclaimed-now-item-aging`. It adds a note for every `now` item open longer than `plugins.triage.options.maxNowAgeDays` (3 days by
default) without a claim.
