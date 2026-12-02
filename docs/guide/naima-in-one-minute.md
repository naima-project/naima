# Start here: Naima in one minute

Naima is a way of working that you add to a project you build by asking an AI. It writes down what you ask for, checks every change with a test before it counts
as done, and remembers what was decided, so a new session does not start from nothing. It is free and open source, it needs no account and no server, and
everything it keeps is plain files in your project's folder, under git.

## 1. Use a coding agent

Naima works through a coding agent, a program that reads and changes the files of your project and runs commands in its folder. Claude Code and Codex are coding
agents, and so is GitHub Copilot in agent mode, in VS Code or in Copilot CLI. A chat window in the browser, such as Claude on the web, is not one, because it
cannot touch your files. A Claude subscription includes Claude Code (instructions at code.claude.com/docs). You do not need to know git or code, because the
agent does that part.

Claude Code runs Naima by itself at the start of each session. Other agents, Copilot among them, do not, so begin each session by saying "Run naima hello."

## 2. Install it

Open your agent in your project's folder, or in a new empty folder, and say:

> Install Naima in this repository: https://github.com/naima-project/naima

The agent installs what is missing (git and Deno, the program Naima runs on), adds a `naima-tracker/` folder to the project and changes nothing else. When it
finishes, it tells you what it did.

This is the beta channel of Naima 1.2. It gets frequent updates. The first public release will be 1.2.0, and after it beta becomes a channel you choose, with
stable the default from then on. To take an update, say "Update Naima to the latest beta."

## 3. Say what you want

Name Naima in your sentences, so the agent knows what you mean. For example:

- "Use Naima to set a goal: a first public version by the end of January."
- "Use Naima to file a bug: the login page fails on an empty password."
- "Ask Naima where the project stands."

## 4. Open the dashboard

Say "Open Naima's dashboard." The agent runs `naima ui`, which opens a window on your project with its goals, its open work and the proof behind each finished
piece. Run by hand, the command is `sh naima-tracker/naima.sh ui` on macOS and Linux, and `naima-tracker\naima.cmd ui` on Windows. [The window](the-window.md)
describes what it shows.

## Where to go next

- [The basics](the-basics.md) explains the three things to start with: a goal, the steps to it, and a release.
- [Naima in ten minutes](naima-in-ten-minutes.md) says what else it does.
- [Questions](faq.md) answers the ones people ask first, and the [glossary](glossary.md) defines every term.
- [The guide](README.md) lists a page for each task.
