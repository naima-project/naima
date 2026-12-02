# Naima

**Website: [naima-project.github.io/naima](https://naima-project.github.io/naima/)**

Naima is a way of working that you add to a project you build by asking an AI. It writes down what you ask for, checks every change with a test before it counts
as done, and remembers what was decided from one session to the next. It is free and open source, with no account and no server. It keeps its records as plain
files in your project, under git, and it works for programs, data analyses and papers.

## Start in two minutes

Naima works through a coding agent, a program that reads and changes the files of your project and runs commands in its folder. Claude Code, Codex, Cursor and
GitHub Copilot in agent mode are coding agents. A Claude subscription includes Claude Code (instructions at code.claude.com/docs). A chat window in the browser,
Copilot's plain chat included, is not a coding agent, because it cannot touch your files.

Open your coding agent in your project's folder, or in a new empty folder, and say:

> Install Naima in this repository: https://github.com/naima-project/naima

Then say what you want, naming Naima so the agent knows what you mean: "Use Naima to file a bug: the login page fails on an empty password", or "Open Naima's
dashboard". [Start here](docs/guide/naima-in-one-minute.md) walks through the first steps.

This is the beta channel of Naima 1.2. It gets frequent updates. The first public release will be 1.2.0, and after it beta becomes a channel you choose, with
stable the default from then on.

## What you get

- Written requirements, tests and reviews before anything ships, and nothing counts as done until a test shows it works.
- A project that remembers: decisions, open problems and what each session did are kept as files, so the next session starts where the last one stopped.
- Formal methods where they help: properties of the design checked by a model checker, without your needing to know how it works.
- Code-quality measures on every commit (complexity, duplication, coverage), recorded beside the tests.

## Install by hand

Your agent does this for you. To do it yourself, run one line in the root of a git repository:

```sh
curl -fsSL https://naima-project.github.io/naima/install.sh | sh     # macOS, Linux
irm https://naima-project.github.io/naima/install.ps1 | iex          # Windows PowerShell
```

The installer sets up [Deno](https://deno.com), the one program Naima runs on, when it is missing. It clones Naima into `naima-tracker/naima/`, writes the rest
of `naima-tracker/` and a line in your agent's instruction file, and changes nothing else in your project. It needs no administrator rights.
[Installing and updating](docs/guide/install.md) explains the rest, including how to install Deno yourself. To keep the tracker private beside public code, see
[keep the tracker private](docs/guide/private-tracker.md).

## Documentation

- [Start here](docs/guide/naima-in-one-minute.md): install, first sentences, the dashboard.
- [The guide](docs/guide/README.md): a page for each task, and [the primer](docs/guide/primer.md) for the ideas.
- [What Naima is for](docs/purpose.md).
- For agents: [the skill](skills/naima/SKILL.md).
- [Contributing](docs/CONTRIBUTING.md): report a problem, ask for a feature or send a fix.

## Licence

MIT: [LICENSE](LICENSE).
