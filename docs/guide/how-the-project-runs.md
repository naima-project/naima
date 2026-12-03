# How the project runs

This page follows one piece of work from the moment you say something to the moment it is done and proven. [The primer](primer.md) explains the ideas it uses (items,
gates, claims, proofs). The [agents](glossary.md#agent) run every command below. They are shown so you can see what happens and check it.

## From a report to a close

Every piece of work follows the same [flow](glossary.md#flow):

```
report → file → triage → claim → work → prove → close
```

| Step   | Who                                         | What happens                                                                                                  | Command                                                                                      |
| ------ | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Report | you, or anyone                              | you say what you noticed, in your own words, or write the item yourself                                       | none                                                                                         |
| File   | an agent                                    | the report becomes an [item](glossary.md#item) at once, before anyone works on it                             | `naima new bugs "Save button does nothing on a phone"`                                       |
| Triage | an agent                                    | it rewrites the report as a clear description, links duplicates and ranks it                                  | `naima triage set <item> impact=high priority=now confidence=reported`                       |
| Claim  | the agent that takes the work               | it opens its own [worktree](glossary.md#worktree) and records that it holds the item                          | `naima claim <item> --note "why"`                                                            |
| Work   | that agent                                  | it does the work (code, a script, a paragraph) in its own copy, in small [commits](glossary.md#commit)        | git, handled by the agent                                                                    |
| Prove  | that agent, then another                    | the [proof](glossary.md#proof) is written as an item of its own and run, and the result is saved as evidence | `naima new tests "…"`, `naima link <test> verifies <item>`, `naima set <test> status=passed` |
| Close  | someone other than the one who did the work | after the merge, from the main branch, the item moves to the archive with its proof                           | `naima close <item>`                                                                         |

Naima checks three things instead of taking them on trust:

- `naima close` refuses an item that has not been proven ([fixed, resolved and closed](primer.md#status-fixed-resolved-and-closed)).
- `naima close` refuses on the branch that [claims](glossary.md#claim-file) the item, so whoever did the work doesn't close it
  ([the rule](rules.md#whoever-fixes-does-not-also-close)).
- A proof counts only for what it was run on. If that changes, the proof stops counting until it is run again ([prove and close](prove-and-close.md)).

An example from a paper written with colleagues: a co-author writes that section 4 contradicts the abstract. The agent files a bug and notes which sentence contradicts
which. Triage finds an older report of the same problem and links the two with `duplicate-of`. A worker claims the item, rewrites the paragraph on its own branch and
files a test item saying "every claim in the abstract appears in the body". Another agent runs that test and marks it `passed`, and the item is closed from the main
branch.

Details: [file a bug](file-a-bug.md), [file a feature](file-a-feature.md), [triage](triage.md), [prove and close](prove-and-close.md) and, for agents,
[reporting and triage](../agents/reporting-and-triage.md).

## Work that lasts longer than one session

Agents forget everything between [sessions](glossary.md#session), and the project doesn't, because everything is written in files:

- A session note is written at the end of every session with `naima pass "what changed, what is proven, what is left" --ack "<line>"`, where the line acknowledges the
  project's rules. The next agent reads it in `naima summary`.
- A claim file exists for every piece of work in progress. `naima claim` makes it and `naima release` removes it. `naima claims` shows who holds what, across every branch.
- One worktree per piece of work keeps two agents from writing into each other's files ([work on several branches at once](several-branches.md)).
- One coordinator talks to you and the workers report to it ([the coordinator and the workers](../agents/coordinator-and-workers.md)).

`naima open` creates a worktree and its branch under one naming scheme, with a claim file, and `naima check` fails when either is broken
([the rule](rules.md#worktrees-and-branches-are-named-by-one-scheme-and-every-worktree-carries-a-claim)). For agents, [opening a worktree](../agents/opening-a-worktree.md)
and [closing a worktree](../agents/closing-a-worktree.md) have a page each. [While you are away](while-you-are-away.md) describes agents that keep going until only your
work is left.

## What an agent asks you

An agent asks only about what is yours: a judgement, a decision, a credential such as a password, or something physical. It asks one question at a time and says the
answer it would give. Anything it can find out itself, it finds out. A permission you give stays given
([what an agent will ask you](working-with-agents.md#what-an-agent-will-ask-you)).

Your standing choices become [rules](glossary.md#rule) that every agent reads before it starts work. Each answer is also recorded once as a
[decision](glossary.md#decision), and agents search the decisions (`naima decisions <words>`) before asking, so a settled question is not asked again.

```sh
naima new rules "Ask before deleting" --set audience=agents --set strength=must
naima rules --audience agents
```

More in [write a project rule](write-a-project-rule.md) and [requirements, specifications and decisions](plan-with-requirements-specs-and-decisions.md).

## What agents do with git

You never type a git command. The agents install git if it is missing, create a repository if there isn't one, keep secrets and private data out of it, and save the work in
small commits that they never rewrite ([git, handled for you](../agents/git-for-the-owner.md)).

## Then the commands

The [guide](README.md#everyday-tasks) has a page for each task, and the [reference](../reference/reference.md), generated from the code, documents every command.
