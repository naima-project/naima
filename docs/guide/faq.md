# Questions

These are the questions people ask most often. For how Naima works, read [the primer](primer.md).

## Do I need to read or write code to use Naima?

No, and you don't need to know git or project management either. An AI agent runs the `naima` commands and git for you. You say what you want in plain words and
make the decisions that are yours ([working with AI agents](working-with-agents.md)). Everything in [the guide](README.md) can also be done by hand, with
`naima` commands and plain text on an [item](glossary.md#item)'s page.

## Which AI agent do I need?

One that can run commands in your project's folder, because that is how it installs Naima and works with it. The Code tab of the Claude desktop app, Claude
Code, Codex and Cursor all can. A chat window that only answers in text can't, and neither can an app builder that runs in the browser. A project started in one
of those can be brought into a folder through GitHub and continued with an agent. Naima is tied to no agent or model, so you can change agent later without
losing anything.

## What does installing Naima change in my project?

It adds one folder, `naima-tracker/`, and one line in the file your agent reads at the start of each session (`AGENTS.md`, `CLAUDE.md` or similar), which tells
the agent to run `naima hello`. Nothing else is touched. `naima-tracker/naima/` holds the program and is ignored by git. `naima-tracker/naima-data/` holds your
items and is committed like any other file, so every change can be seen and undone. If [Deno](https://deno.com), the program Naima runs on, is missing, the
installer sets it up for your user without administrator rights ([install](install.md)).

For a project that looks public, the agent first asks whether to keep the tracker private. Then `naima-tracker/naima-data/` is a separate local git repository
that your project ignores, and only `naima-tracker/tracker.json` is committed with your code ([a private tracker](private-tracker.md)).

## Does Naima use more of my AI plan?

Usually yes. A test that fails before a fix and passes after it, a recorded decision and a second agent checking the work take more steps than a quick "fixed",
and each step uses some of your agent's allowance. In return the work is shown to be done and the project remembers. On a plan with tight limits, ask the agent
to do one piece of work at a time.

## Is Naima only for software?

No. It suits anything that benefits from keeping every version: software, a data analysis, a paper written with colleagues, or several of these in one project.
The item types are shaped for software today, but a bug such as "figure 3 uses last year's data" already fits. Item types for other kinds of work are
[planned](../planned.md#item-types-for-other-work).

## Is there a web page with the board?

Naima has no server and no account, so there is no hosted page. `naima board <type>` shows a board, and `naima summary --markdown` prints the state of the
project as markdown you can paste anywhere. A window on your machine with the summary, the gates and the boards is
[planned](../planned.md#design-skills-and-a-dashboard).

## Where is my data? Does anything leave my machine?

Your data is in `naima-tracker/naima-data/`, as plain files committed with your work. What you say to an agent is not copied there unless you agree
([the rule](rules.md#the-owners-chat-stays-private)). Naima itself never uses the network. Git does, only to fetch Naima when it is installed or updated
([the permissions](install.md#the-permissions)).

## Can I edit the files by hand?

You can edit an item's page (`README.md`) and its `attachments/` by hand. Its fields, in `meta.json`, are changed with `naima set`, `naima link` and the other
commands ([the rule](rules.md#change-the-tracker-only-through-the-cli)). The configuration, `naima.json`, can be edited by hand
([configure the project](configure-the-project.md)).

## Why won't Naima close my item?

To close an item, Naima needs the fix and a [proof](glossary.md#proof) that has passed. `naima close` says which one is missing, and
[prove and close](prove-and-close.md#5-close-it) lists every reason.

## Why does `naima check` fail after I pulled?

It is usually one of these:

- Someone updated Naima and your branch has items in the old format (the check `one-format`). Merge the [trunk](glossary.md#trunk) and run `naima update`
  ([update Naima](update-naima.md#on-a-branch-opened-before-the-update)).
- `naima.json` now names a different source. Find out why, then run `naima update --accept-source`.
- The data has a real problem. The error line names the item and what is wrong.

## "Fixed" and "closed": what is the difference?

Fixed means the code exists. Resolved means it is fixed and proven. Closed means it is resolved and archived. Each has its own count, and the counts are never
added together ([the rule](rules.md#fixed-resolved-and-closed-are-three-states)).

## The program folder appeared in my repository. Is that right?

Yes. `naima-tracker/naima/` is the copy of Naima your project runs. Git ignores it. Some tools that don't respect `.gitignore` may still read it, and
[keep Naima out of your own tools](configure-the-project.md#keep-naima-out-of-your-own-tools) explains how to stop that.

## Who updates Naima?

Whoever runs `naima update` does, in a single commit, usually an agent at the start of a session. Nothing updates on its own ([update Naima](update-naima.md)).

## Can two people, or two agents, work at once?

Yes. Each works on its own branch and [worktree](glossary.md#worktree), so nobody edits the same file ([work on several branches at once](several-branches.md)).

## Does it work on Windows?

It installs and runs on Windows (`install.ps1`). Its automated tests run only on Linux and macOS.

## How do I stop using Naima?

Delete `naima-tracker/` and commit. If you asked `naima init --write-excludes` to add exclusion lines to your tool configurations, remove those too.

## Can I change Naima itself?

Yes. Do it in your own copy of its repository (a [fork](glossary.md#fork)), never inside `naima-tracker/naima/`
([modifying Naima](../reference/install-internals.md#modifying-naima)).

## A word I do not know

Every term is defined in the [glossary](glossary.md).
