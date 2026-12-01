# What Naima tells you the first time

Naima does a lot quietly: it files each request as an item, records a proof when a check passes, keeps decisions, gives every piece of work a copy of its own,
merges finished work through a recorded landing, and refuses a commit made by hand on the main line. A new user comes to understand this a little at a time, with
no tutorial. The first time a process happens in the project, Naima says one plain sentence about what just happened and why it helps you, through the
[message channel](messages.md) your agent already relays, and never says it again in that project.

## What is explained

| The first time | What Naima says it is |
| --- | --- |
| an item is filed | each request, bug or task is kept as an item of its own, so nothing is lost |
| a check passes | the check is recorded as proof, so a change counts as done only when something shows it holds |
| an item is fixed, proven and closed | it moves to the archive, so what is open is what is left to do |
| a decision is recorded | it is written down with its reason, so it is never asked again |
| a piece of work is opened | it gets a separate copy of the project, so agents do not get in each other's way |
| work lands | it is merged into the main line through a recorded landing, so the main line only holds finished work |
| a goal (a gate) is made | it says what must be true for a release or milestone, and Naima tells you whether it holds yet |
| the trunk guard refuses a commit made by hand | work reaches the main line only through a landing |
| the first metrics run | each number is kept next to the version it was taken at |
| the first change with states or concurrency | such a change starts from a small checked model; the strictness of that rule is asked of you here |
| the first landing, when the project has no remote | whether to keep the project in a private GitHub repository is asked of you here |

The last two are questions rather than explanations. `naima init` asks you nothing: each question comes at the moment it matters.

## Turning it off

Explanations are on in a project `naima init` makes, and off in a project made before they existed, so an update changes nothing there.

```sh
naima explanations          # whether they are on
naima explanations off      # for an owner who already knows Naima: Naima just works
naima explanations on
```

The setting is the option `on` of the plugin `explain`, in `naima.json`. A missing option is off. Your agent turns them off when you use Naima's own terms or
say you already know it.

## How it is kept

What was said is recorded in the tracker, one small file `explained/<id>.json` per explanation, holding only its format. It is written by the command that told it,
beside the tracker change that command made (or alone, where it made none, such as a refusal of a hand commit), and committed with the project. A fresh clone, such as
a cloud session starts from, already holds it, so nothing is said twice. `naima check` reads the records. A plugin contributes its explanations to the point `explanations`, each with the command after which it is told
([extending Naima](extending-naima.md)).
