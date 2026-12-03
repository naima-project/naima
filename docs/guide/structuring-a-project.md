# Structuring a project from the start

A few choices made before the first line of a new project decide whether it can still grow two years later: which language or languages to use, how to split the
work into small independent parts, and how to keep settings and data out of the code. They are cheap to change today and expensive later. This page is the
checklist a new project goes through at its first commit. Each choice is recorded once as a [decision](glossary.md#decision), so nobody argues it again. The
agents run the commands below for you, unless you want to run them yourself.

## The checklist

Group the choices in an [epic](glossary.md#epic) to follow their progress in one place:

```sh
naima new epics "Structuring the project"
```

Take each choice in turn. The agent raises it, the owner answers, and the answer is recorded as a decision before any code follows from it.

1. **Which language or languages.** A single language is the simplest to review and test. More than one can be right, for example a scripting language for data
   and a systems language for performance, but choose it on purpose.
2. **Small, independently testable parts.** Split the work so each part can be built, tested and understood alone before anything is wired together. A part that
   can't be tested alone is probably split in the wrong place.
3. **Settings and data out of the code.** Configuration and data live in plain files that the code reads, never typed into the source. A number in a paper, a
   threshold in an analysis or a price in a product can then be traced to the file it came from.

## Recording each choice

```sh
naima new decisions "One language: TypeScript, for the whole project"
naima epic add structuring-the-project decisions/one-language-typescript-for-whole-project
```

Agents search these decisions before they ask the same question again
([decisions](plan-with-requirements-specs-and-decisions.md#decisions-asked-once-never-again)). Once every choice has a decision, the epic is done:

```sh
naima epic structuring-the-project
```

```text
epics/structuring-the-project  Structuring the project  [done]  3 of 3 closed
```

## Today, and what is planned

At the moment an agent proposes these choices in chat at the start of a new project and records each as a decision once the owner has answered. This page is the
checklist the agent, or a person working directly, follows by hand. Having the agent run it on its own at a project's first commit is
[planned](../planned.md#structuring-a-project-from-the-start).
