# The guide

This guide is for the people whose project Naima runs. Nothing here assumes you read or write code, know git, or have managed a project professionally. An AI
agent does the machine work, and every step is either a `naima` command or plain text on an [item](glossary.md#item)'s page. The agents run the commands for
you, although you can run them yourself if you want to. If a word is new to you, it's in the [glossary](glossary.md), and if you're starting out,
[the primer](primer.md) gives the overview.

[The purpose](../purpose.md) explains what Naima is for. It was born for software, where the agents build it for you with tests, reviews, gates and formal
methods, and it works for any other project too, with that project's own checks taking the place of tests.

## First, how the project runs

| Page                                             | What it gives you                                                                                                                                                                                                    |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Naima in one minute](naima-in-one-minute.md)    | what Naima is and why you would use it, in a minute                                                                                                                                                                  |
| [The basics](the-basics.md)                      | the three things to start with: set a goal, reach it in steps, publish                                                                                                                                               |
| [Naima in ten minutes](naima-in-ten-minutes.md)  | what it does and how, from the everyday parts to the advanced ones, with no commands                                                                                                                                 |
| [The primer](primer.md)                          | every concept (item, bug, todo, feature, epic, gate, milestone, evidence, the diary, claims) in the order you meet it, each with one example; read it first                                                          |
| [How the project runs](how-the-project-runs.md)  | the [flow](glossary.md#flow) every piece of work follows (report, file, [triage](glossary.md#triage), claim, work, prove, close), then planning, [gates](glossary.md#gate), long work across sessions, and decisions |
| [Working with AI agents](working-with-agents.md) | how to get an agent going, what to ask of it, and what it will ask of you                                                                                                                                            |
| [Rules](rules.md)                                | the rules every project holds to, each marked as checked by Naima or kept by convention                                                                                                                              |
| [Concepts](concepts.md)                          | the ideas underneath: items, links, fixed / resolved / closed, [evidence](glossary.md#evidence), gates, working across branches                                                                                      |

## Start

| Page                               | What it gives you                                                                                                                             |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| [Tutorial](tutorial.md)            | from an empty repository to a closed bug, every command with its real output                                                                  |
| [A second tutorial](tutorial-2.md) | the project running itself: a feature, the owner's go, a coordinator and a worker, a property proven by a verifier, a release gate that holds |
| [Install](install.md)              | installing, the copy of Naima a project runs, keeping it aligned, the permissions                                                             |

## Everyday tasks

| I want to…                                                                                                                          | Page                                                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| bring in the TODO.md or issue list the project already keeps                                                                        | [Adopt an existing board](adopt-an-existing-board.md)                                                 |
| say something is broken                                                                                                             | [File a bug](file-a-bug.md)                                                                           |
| handle an issue someone outside opened on GitHub                                                                                    | [Outside issues](outside-issues.md)                                                                   |
| ask for something new                                                                                                               | [File a feature](file-a-feature.md)                                                                   |
| set a rule only this project has                                                                                                    | [Write a project rule](write-a-project-rule.md)                                                       |
| rank what is open                                                                                                                   | [Triage](triage.md)                                                                                   |
| see where things stand                                                                                                              | [Read the board, the queue and the gates](read-the-board.md)                                          |
| see the project in a window: the summary, the boards, each item with its evidence                                                   | [The Naima window](the-window.md)                                                                     |
| group work, declare a release, give it a date                                                                                       | [Plan with epics, milestones and gates](plan-with-epics-milestones-and-gates.md)                      |
| gather the questions that need time with me into a meeting, and record what we decide                                               | [Discussions and meetings](discussions-and-meetings.md)                                               |
| run the first-commit checklist on a new project (language, modularity, data out of code)                                            | [Structuring a project from the start](structuring-a-project.md)                                      |
| say what must hold, how it must behave, and what I decided                                                                          | [Plan with requirements, specifications and decisions](plan-with-requirements-specs-and-decisions.md) |
| plan an analysis, a report or a figure, deliver it, and know when it is out of date                                                 | [Make and keep artifacts](artifacts.md)                                                               |
| check what was built against what I decided, and record the findings and a verdict                                                  | [Audit what was built](audits.md)                                                                     |
| keep what the project knows (facts, findings, hypotheses, lessons) with what each one rests on                                      | [Keep what the project knows](knowledge.md)                                                           |
| have behaviour with states (a lifecycle, a protocol, a retry loop) designed from a model and checked over every order of events     | [Design with a model](design-with-a-model.md)                                                         |
| study a model step by step: play its environment, branch, replay a path or a counterexample                                         | [Study a model in the Models tab](study-a-model.md)                                                   |
| build a study of my own model by hand, with no agent: the stepper, the declaration, the observer and the view                       | [Write a study by hand](write-a-study-by-hand.md)                                                     |
| leave agents working and come back to only my part                                                                                  | [What happens while you are away](while-you-are-away.md)                                              |
| know why the agent I talk to starts a fresh session after a long day, and how to change when                                        | [When the coordinator's session gets long](handover.md)                                               |
| run a benchmark or a batch that takes hours, here or on another machine, and clean up after it                                      | [Long work: run it, wait for it, clean up after it](long-work.md)                                     |
| prove a fix and close it                                                                                                            | [Prove and close](prove-and-close.md)                                                                 |
| install the model checkers a plugin needs (mCRL2, Storm), here or on another machine                                                | [Tools: what a plugin needs, installed by Naima](tools.md)                                            |
| know what may be announced, and keep the README true                                                                                | [Announce only what is true](announce.md)                                                             |
| measure the work (test time, coverage, warnings, complexity), hold it to a budget, and see how the code's quality changes over time | [Metrics and budgets](metrics-and-budgets.md)                                                         |
| see when each piece of work was planned, is expected and really ran, how far it drifted, and how far the forecasts can be trusted   | [Planned, expected and actual schedules](schedules.md)                                                |
| work on several things at once                                                                                                      | [Work on several branches at once](several-branches.md)                                               |
| own a project with other people, each with their own agents                                                                         | [Several people own a project](several-owners.md)                                                     |
| work for a later goal on its own long-lived branch while the trunk finishes the current one                                         | [Development lines](lines.md)                                                                         |
| keep the tracker private while the code is public                                                                                   | [Keep the tracker private](private-tracker.md)                                                        |
| make sure a fix doesn't land without its test, or a change without its note                                                         | [Commit hooks and companion records](commit-hooks.md)                                                 |
| move to a newer Naima                                                                                                               | [Update Naima](update-naima.md)                                                                       |
| hear, during a long session, of a newer Naima, a long run that is due or an urgent message, and acknowledge one                     | [What Naima tells you while you work](messages.md)                                                    |
| hear what Naima does for you, one plain sentence the first time each process happens, and turn that off                           | [What Naima tells you the first time](explanations.md)                                                |
| add a gate, weigh a check, switch a plugin off                                                                                      | [Configure the project](configure-the-project.md)                                                     |
| take on a set of authored choices and rules, such as the UI stance, and keep it up to date                                          | [Stances](stances.md)                                                                                 |
| use a plugin a colleague gave me                                                                                                    | [Add a plugin someone gave you](add-a-plugin.md)                                                      |
| write a plugin, or adopt Naima outside software                                                                                     | [Extending Naima](extending-naima.md)                                                                 |
| track a paper's sections and a co-author's reviews                                                                                  | [Writing a paper: sections and reviews](paper-sections-and-reviews.md)                                |

## Look up

| Page                                    | What it holds                                                                   |
| --------------------------------------- | ------------------------------------------------------------------------------- |
| [The tracker folder](tracker-folder.md) | what is in `naima-tracker/`, the lock, migrations, moving things                |
| [Configuration](config.md)              | every key of `naima.json`: plugins, options, check weights, third-party plugins |
| [Questions](faq.md)                     | the questions people ask first                                                  |
| [Glossary](glossary.md)                 | every term, defined once                                                        |
| [Planned](../planned.md)                | everything not in Naima yet, in one place                                       |
| [Reference](../reference/reference.md)  | every command, type, status, field, check and gate, generated from the code     |
