# Tutorial: from an empty repository to a closed bug

In everyday use an agent types these commands for you ([how the project runs](how-the-project-runs.md)). Follow this tutorial to learn how Naima works
underneath, or if you plan to run the commands by hand. The project is a tiny script, but the same steps work for any software, a data analysis or a paper.
[The primer](primer.md) gives the ideas first.

It takes about twenty minutes. You will install Naima in a small project, file a bug, rank it, look at where the project stands, fix it, prove the fix and close
the bug. The only code you touch is one word in a one-line script. Every output below is what the commands printed when the tutorial was run. Yours differs in
the item ids, dates, commits, folder and names. You need a terminal and git. Naima installs the rest.

## 1. A project to track

Naima tracks a git repository, so start by making a tiny one with a script that has a typo in it:

```console
$ mkdir demo && cd demo
$ git init -q
$ printf '#!/bin/sh\necho "Helo, $1"\n' > greet.sh
$ git add greet.sh && git commit -qm "A greeting"
$ sh greet.sh Ada
Helo, Ada
```

The "Helo" is the bug you will track.

## 2. Install Naima

Run this one line from the root of the repository (on Windows, use PowerShell and run `irm https://naima-project.github.io/naima/install.ps1 | iex` instead):

```console
$ curl -fsSL https://naima-project.github.io/naima/install.sh | sh
naima: cloning https://github.com/naima-project/naima.git (dist) into naima-tracker/naima
wrote naima-tracker/: README.md, .gitignore, naima-data/naima.json — locked to https://github.com/naima-project/naima.git at 89530499e809
…
next: naima new todos "<the first thing to do>"
0 items, 84 checks

all invariants hold

Naima is installed in ~/demo.

Next:
  git add naima-tracker AGENTS.md && git commit -m "Track this project with Naima" -m "Naima-Setup: install"
  naima hello     # in this project, or any other that uses Naima

Agents: read naima-tracker/naima/skills/naima/SKILL.md
```

The installer put a copy of Naima in `naima-tracker/naima/` (the [program directory](glossary.md#program-directory), which git ignores). `naima init` wrote the
[data directory](glossary.md#data-directory), `naima-tracker/naima-data/`, [locked](glossary.md#lock) to that copy, and `naima check` ran every
[check](glossary.md#check). With no items yet, they all hold. The line of dots stands for the launchers, the pointer added to `AGENTS.md`, the hooks for your
agent tool and a note that the trunk is guarded. If Deno was missing, the installer installed it first. It also installed the `naima` command in `~/.local/bin`,
and prints the line to add to your shell's profile if that folder is not on your PATH.

Commit, as it suggests:

```console
$ git add naima-tracker AGENTS.md && git commit -qm "Track this project with Naima" -m "Naima-Setup: install"
```

## 3. File the bug

Write the bug down before you fix it. Its title says what happened, not what to do about it:

```console
$ naima new bugs "greet.sh says Helo instead of Hello"
first write of free text in this worktree: the no-leaks checklist (naima-tracker/naima/docs/agents/NOLEAKS.md) is shown once and the write goes on — from now on, check each one against it and sign it with --revised naima-tracker/naima/docs/agents/NOLEAKS.md
  # The no-leaks checklist
  …
naima-tracker/naima-data/bugs/greet-sh-says-helo-instead-hello/  9cda8523-aba4-47d3-9d40-63c9058f4f0a
warning: bugs/greet-sh-says-helo-instead-hello: its body is still the bugs template — naima describe greet-sh-says-helo-instead-hello "<what it is about>" before it is read
```

The first time you write free text, Naima shows the [no-leaks checklist](../agents/NOLEAKS.md): five points about what must never end up in a repository, such
as machine names, home paths and things the owner said in private. Every later write of free text (a title, a note, an attached file) is refused unless you sign
it with `--revised naima-tracker/naima/docs/agents/NOLEAKS.md`, to say you read the text against the checklist
([the rule](rules.md#free-text-and-files-are-signed-against-the-no-leaks-checklist)). The commands below that need it carry it.

The bug is now an [item](glossary.md#item): a folder with a page (`README.md`), its fields (`meta.json`) and a place for evidence (`attachments/`). The long
string is its permanent [id](glossary.md#id) and the folder name is its [slug](glossary.md#slug). You can refer to it by any unique part of the slug, such as
`greet-sh-says`.

The warning says the page is still the template. Open `README.md` in that folder and write down what you saw, in your own words:

```markdown
# greet.sh says Helo instead of Hello

`sh greet.sh Ada` prints `Helo, Ada`. Anyone who runs the greeting sees the typo.
```

## 4. Triage it

[Triage](glossary.md#triage) ranks the bug against everything else. You say how bad it is ([impact](glossary.md#impact)), when it should be done
([priority](glossary.md#priority)) and how well you understand it ([confidence](glossary.md#confidence)):

```console
$ naima triage set greet-sh-says impact=high priority=now confidence=measured
bugs/greet-sh-says-helo-instead-hello: impact=high priority=now confidence=measured
```

The fourth field, [effort](glossary.md#effort), waits until someone has looked at the code, because it is never guessed.

## 5. See where the project stands

The [board](glossary.md#board) shows the items of one type, most urgent first:

```console
$ naima board bugs
# Bugs

1 open, 0 done

## (no section)
  open      greet.sh says Helo instead of Hello  — bugs/greet-sh-says-helo-instead-hello

── metrics
  nothing recorded yet — naima metrics run --record
```

The last block is the project's metrics (every board and queue ends with it), and nothing has been measured yet ([metrics and budgets](metrics-and-budgets.md)).
`naima bugs` shows how many bugs are left, as three numbers that are never added together:

```console
$ naima bugs
bugs: 1 open
  unfixed (no code)     1
  fixed, not proven     0
  resolved, not closed  0
    bugs/greet-sh-says-helo-instead-hello  greet.sh says Helo instead of Hello
```

The [queue](glossary.md#queue) lists the open items on the project's [gates](glossary.md#gate), the conditions a release waits on. This project has none yet, so
the queue is empty ([read the board, the queue and the gates](read-the-board.md)):

```console
$ naima queue
all gates: 0 open — agent 0, human 0, build 0, unclassified 0
  with no code yet: 0; owing only proof: 0
  waiting on you: 0

── metrics
  nothing recorded yet — naima metrics run --record
```

`naima summary` puts everything on one screen:

```console
$ naima summary
── items
  bugs            1 open     0 done

── bugs
  1 unfixed · 0 fixed, unproven · 0 resolved, not closed

── next up
  high    now     ·       bugs/greet-sh-says-helo-instead-hello  greet.sh says Helo instead of Hello  (0d unclaimed)
  (0 untriaged, 1 without effort — naima triage missing)

── gates
  properties       holds
  metrics          blocked by 0

── metrics
  nothing recorded yet — naima metrics run --record
```

(Every project has the gates `properties`, which holds when every formal [property](glossary.md#property) holds, and `metrics`, which holds while no recorded
number is past its bound. Neither has anything to fail on yet.)

## 6. Fix it

Change `Helo` to `Hello` in `greet.sh`, with your editor or with this line:

```console
$ printf '#!/bin/sh\necho "Hello, $1"\n' > greet.sh
$ sh greet.sh Ada
Hello, Ada
```

Record that the code exists, which makes the bug [fixed](glossary.md#fixed), and its effort (`S`, under an hour):

```console
$ naima set greet-sh-says fixedOn=2026-10-01
bugs/greet-sh-says-helo-instead-hello: fixedOn=2026-10-01
$ naima triage set greet-sh-says effort=S
bugs/greet-sh-says-helo-instead-hello: effort=S
```

Naima notes that nothing proves the fix yet:

```console
$ naima check
1 items, 84 checks

notes (not failures):
  · bugs/greet-sh-says-helo-instead-hello is fixed, and nothing verifies it

all invariants hold
```

## 7. Say how to prove it

A fix alone is only a claim. The [proof](glossary.md#proof) is a [gesture](glossary.md#gesture) someone can perform, written as a
[test item](glossary.md#test-item) linked to the bug it [verifies](glossary.md#verifies). `runBy=agent` means running a command settles it, with no person
needed ([run by](glossary.md#run-by)):

```console
$ naima new tests "greet.sh greets with Hello" --set runBy=agent --revised naima-tracker/naima/docs/agents/NOLEAKS.md
naima-tracker/naima-data/tests/greet-sh-greets-hello/  5a2210e2-8300-4db1-8ba8-bc64f168bdad
warning: tests/greet-sh-greets-hello: its body is still the tests template — naima describe greet-sh-greets-hello "<what it is about>" before it is read
$ naima link greet-sh-greets verifies greet-sh-says
tests/greet-sh-greets-hello verifies bugs/greet-sh-says-helo-instead-hello
$ naima triage set greet-sh-greets impact=high priority=now confidence=measured effort=S
tests/greet-sh-greets-hello: impact=high priority=now confidence=measured effort=S
```

Write the gesture on the test's page (`README.md` in its folder) so someone else can perform it:

```markdown
# greet.sh greets with Hello

Run `sh greet.sh Ada`. It must print exactly `Hello, Ada`.
```

The test shows as open on its own board, and the note says what the bug waits for:

```console
$ naima board tests
# Tests

1 open, 0 done

## (no section)
  open      greet.sh greets with Hello  — tests/greet-sh-greets-hello

── metrics
  nothing recorded yet — naima metrics run --record
$ naima check
2 items, 84 checks

notes (not failures):
  · bugs/greet-sh-says-helo-instead-hello is fixed, waiting for its proof: tests/greet-sh-greets-hello [open]

all invariants hold
```

Closing the bug now is refused, because a fixed bug is not yet a proven one:

```console
$ naima close greet-sh-says
naima: bugs/greet-sh-says-helo-instead-hello is fixed: closing takes fixedOn and a verified-by item that has passed
```

## 8. Perform the gesture, keep the evidence

Run the test and keep its output in the test's `attachments/` folder as [evidence](glossary.md#evidence). `naima attach` copies the file there and records that
it is your own (`--own`). A file someone else gave you goes in with their permission instead (`--consent "…"`). An attached file is free text too, so it is
signed with `--revised`.

```console
$ sh greet.sh Ada | tee run.txt
Hello, Ada
$ naima attach greet-sh-greets run.txt --own --revised naima-tracker/naima/docs/agents/NOLEAKS.md
tests/greet-sh-greets-hello: attached run.txt (your own)
$ naima set greet-sh-greets status=passed
tests/greet-sh-greets-hello: status=passed
```

## 9. Name the commit, then close it

Commit the fix, then name that commit on the bug, so the fix is tied to the code that made it.

`naima init` turns on a guard of the trunk: a commit made by hand on `main` is refused, and work lands through `naima open` and `naima land`
([working on lines](lines.md)). You are the only one at work here, so turn the guard off:

```console
$ naima guard off
the trunk guard is off: commits on main made by hand are not refused, landings-are-markers asks only from the first landing marker, and the landing rule is not shipped. Commit naima-tracker/naima-data/naima.json and the removed naima-tracker/naima-data/hooks/reference-transaction; naima guard on turns it back on
```

One commit carries the fixed script and the tracker's record so far:

```console
$ git add -A && git commit -qm "Fix the greeting"
```

Without a commit named on the bug, `naima close` refuses, because a fix with no commit reachable from the trunk has not landed:

```console
$ naima close greet-sh-says
naima: bugs/greet-sh-says-helo-instead-hello cannot be closed: none of its commits is a real commit reachable from the trunk, or one of a declared repository on its default branch — set commits, or close --force
$ naima set greet-sh-says commits=$(git rev-parse HEAD)
bugs/greet-sh-says-helo-instead-hello: commits=e2b726c91dba3ed4a81ebd0b36fd9090e7a84e68
```

The bug is now [resolved](glossary.md#resolved): fixed, proven by a test that passed, and tied to its commit. Closing it moves it to the archive with its proof:

```console
$ naima close greet-sh-says
closed → closed/greet-sh-says-helo-instead-hello
$ naima bugs
bugs: 0 open
  unfixed (no code)     0
  fixed, not proven     0
  resolved, not closed  0
$ naima check
2 items, 84 checks

notes (not failures):
  · tests/greet-sh-greets-hello passed as a regression test, and no red run is recorded — set redSeen once it is seen failing before the fix

all invariants hold
```

The note asks whether you saw the test fail before the fix, which shows a regression test can catch the bug. The tutorial fixed the code first, so there is
nothing to record.

The closed item keeps everything, including what proves it and which commit fixed it:

```console
$ naima show greet-sh-says
greet.sh says Helo instead of Hello
closed/greet-sh-says-helo-instead-hello  9cda8523-aba4-47d3-9d40-63c9058f4f0a  [closed]
  created: 2026-10-01
  impact: high
  priority: now
  confidence: measured
  triagedOn: 2026-10-01
  fixedOn: 2026-10-01
  effort: S
  commits: ["e2b726c91dba3ed4a81ebd0b36fd9090e7a84e68"]
  closedFrom: bugs
  closedOn: 2026-10-01
  is proven by tests/greet-sh-greets-hello [passed]  (inverse)
  asked by agent, filed by Ada (coordinator)
  changes, and who ordered them:
    2026-10-01 Ada (coordinator): filed — naima new
    2026-10-01 Ada (coordinator): set confidence, impact, priority, triagedOn — naima triage
    2026-10-01 Ada (coordinator): set fixedOn — naima set
    2026-10-01 Ada (coordinator): set effort — naima triage
    2026-10-01 Ada (coordinator): set commits — naima set
    2026-10-01 Ada (coordinator): moved to closed; status closed; set closedFrom, closedOn — naima close

# greet.sh says Helo instead of Hello

`sh greet.sh Ada` prints `Helo, Ada`. Anyone who runs the greeting sees the typo.
```

`naima check` asks for `commits` only from the date set in [`plugins.trackers.options.commitsRequiredFrom`](prove-and-close.md#4-name-the-commit).

On the trunk Naima commits its own tracker changes (`set`, `close`), so nothing is left to commit:

```console
$ git status --short
```

## What you did

- You installed Naima, which added one folder, `naima-tracker/`, and changed nothing else.
- You filed a bug before fixing it, and triaged it.
- You read the board, the bug count, the queue and the summary, all worked out when you ask and never stored.
- You fixed the bug, proved it with a passing test item, kept the evidence, named the commit and closed the bug. Naima refused to close it until the proof
  existed, and again until a real commit reachable from the trunk was named.

## Next

- [The guide](README.md) has one page for each everyday task.
- [The primer](primer.md) explains the ideas behind what you did.
- [Rules](rules.md) lists the rules every project holds to.
- [Working with AI agents](working-with-agents.md) shows how to let agents do all this for you.
- `naima guide`, run inside the project, prints where the documentation of the copy you run lives.
