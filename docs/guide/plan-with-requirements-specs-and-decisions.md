# Plan with requirements, specifications and decisions

Three kinds of [item](glossary.md#item) keep the reasons behind the work written down, so that nothing important exists only in somebody's memory.

| Kind                                         | What it says                             | Everyday example                             |
| -------------------------------------------- | ---------------------------------------- | -------------------------------------------- |
| a [requirement](glossary.md#requirement)     | something the result must satisfy        | "the counter holds 50 kg"                    |
| a [specification](glossary.md#specification) | exactly how something must behave        | the plumber's drawing, every pipe size on it |
| a [decision](glossary.md#decision)           | a choice, or a permission, that is yours | "white tiles, not grey"                      |

You say them in plain words and an agent files them. The commands below are the ones the agent runs. You can run them yourself too.

## Requirements: what must hold

A requirement is worded so that it can be checked. It counts as **met** only once a test (or a [property](glossary.md#property)) that checks it has passed.
Until then it is _stated_.

```sh
naima new requirements "Every number in table 2 comes from the raw data by a script"
naima link features/redo-table-2 satisfies requirements/every-number-table-2-comes-from-raw
naima link tests/table-2-rebuilt-matches verifies requirements/every-number-table-2-comes-from-raw
```

The first link says which work delivers the requirement, and the second which test proves it. This shows every requirement, what delivers it and what proves it:

```sh
naima view requirements
```

```
✓ requirements/every-number-table-2-comes-from-raw  Every number in table 2 comes from the raw data by a script  [met] proven
    satisfied by: features/redo-table-2
    proven by:    tests/table-2-rebuilt-matches
```

`naima check` refuses a requirement marked met when no test for it has passed, or when one has failed. It reminds you of a requirement that is proven but not
marked met, and of one that nothing delivers or proves.

A requirement an agent filed on its own starts _proposed_ rather than stated ([where each item comes from](working-with-agents.md#where-each-item-comes-from)).
No gate counts it, and `naima check` reminds you of it, until you agree and the agent records your yes:

```sh
naima confirm requirements/export-takes-under-second --words "Yes, a second at most"
```

## Requirements come from every conversation

Whenever you say something about what you want, the agent checks whether it adds a requirement or changes one, and files it at once, in the background
([the rule](rules.md#requirements-are-elicited-at-every-prompt)).

- A new need becomes a new requirement.
- A need that refines a requirement, such as a tighter number, is written on that requirement's page with a note saying what changed and why. A need that
  replaces it is filed as a new requirement, and the old one is set to `dropped` with its reason. Nothing is overwritten.
- A change to exactly how something behaves becomes the next version of its specification (below).

A wish is often vague at first, like "the shop should feel fast". The agent restates it as something a test can decide, such as "a product page loads in under
one second", and works out how to check it.

| How                                           | When                                                | Example                                                                                |
| --------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------- |
| a test                                        | the result can be tried and seen                    | the exported file opens in the spreadsheet                                             |
| a [property](glossary.md#property) of a model | the behaviour has states or runs in parallel        | a job is never retried more than twice ([design with a model](design-with-a-model.md)) |
| a [metric](glossary.md#metric) with a budget  | it can be measured: a time, a size, a count, a rate | page load time, at most 1 second ([metrics and budgets](metrics-and-budgets.md))       |

The agent proposes the check and asks you only for what is yours to give, usually the number a budget holds to. The answer is written on the requirement's page,
and the test or property is linked once it exists. For a metric, the test's gesture is running the metric (`naima metrics run page-load`) and seeing it within
budget.

```sh
naima new requirements "A product page loads in under one second"
naima note requirements/product-page-loads-under-one-second "Checked by the metric page-load, with a budget of 1 s, run on every commit."
naima link tests/page-load-within-budget verifies requirements/product-page-loads-under-one-second
```

## Specifications: how it must behave, version by version

A specification describes a behaviour precisely. It is kept in numbered versions, such as `export-format-v1` and `export-format-v2`. Only one is **current**,
the one the work follows.

```sh
naima new specs "Export format"                 # export-format-v1, a draft
naima set specs/export-format status=current    # agreed: work follows it
naima link features/csv-export specified-by specs/export-format
```

When the behaviour has to change, change the specification **first**.

```sh
naima spec revise specs/export-format
```

This opens `export-format-v2` as a draft, starting from the page of version 1 and linked as replacing it. Once the new version is agreed, it becomes current and
the old one is marked superseded. A revision always starts from the current version, whichever version you name. A specification in development at version 0.3
(`naima set specs/export-format version=0.3`) is revised to 0.4, and the new item is titled `Export format v0.4`. The work is built to the new version and
checked against it before it closes. `naima spec` lists every specification with its current version and the open work that follows it. `naima check` refuses
two current versions of one specification and reminds you of work that still follows an old version.

## Decisions: asked once, never again

When something is yours to decide, an agent asks you once. Your answer is recorded as a decision, with the date, your words restated, the reason, and what would
make the question worth asking again.

```sh
naima new decisions "The paper targets the journal, not the conference"
naima link decisions/paper-targets-journal-not-conference settles todos/choose-venue
```

Before asking you anything, an agent searches what you have already decided.

```sh
naima decisions journal
```

```
decisions/paper-targets-journal-not-conference  The paper targets the journal, not the conference  (2026-10-01)
  settles todos/choose-venue
```

A permission you want to keep giving, such as "you may always rerun the analysis without asking", is recorded as a decision with `standing=true`. The search
marks it as a _standing permission_. If you change your mind, your new answer is a new decision that supersedes the old one, which stays as history.
`naima check` points out an item still waiting for your decision when a decision already answers it, so the agent acts instead of asking again.

[Asking the human](../agents/asking-the-human.md) describes how agents decide what to ask you.
