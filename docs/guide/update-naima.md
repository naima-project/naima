# Update Naima

Every project runs one exact version of Naima, recorded in `naima.json` in what we call the [lock](glossary.md#lock). The lock changes only when someone updates
Naima on purpose, and each update is a single commit you can review ([the rule](rules.md#update-deliberately-as-one-commit)).

You rarely need to do any of this yourself. The agents check for updates, tell you what a new version would change, and ask you before they apply it.

## Naima updates to releases

Naima moves from one release to another. A release is a version tag such as `v1.2.0`, with two files attached on GitHub: `naima-1.2.0.tar.gz`, which holds the
files of that version, and `naima-1.2.0.tar.gz.sha256`, its checksum. Installing and updating both download that archive from its plain address on the releases
page. Which releases exist is read from the source's tags with `git ls-remote` (a version with a suffix such as `-rc.1` is a pre-release), and GitHub's API is
asked only when git cannot read the tags. Naima checks the archive against its checksum and against the commit the tag names before it uses anything in it, and
refuses one that does not match. The lock then records the version and the checksum next to the commit.

The download is also how the project learns how many people use each version. GitHub counts the downloads of every file attached to a release, private projects
included. Naima sends nothing else anywhere.

`naima update` takes the newest release from `1.1.0-beta.4` on, the first one built to be installed from its archive. Older releases are taken only when named.
Pre-releases are skipped when a stable release exists, and `naima update --pre` asks for them. A project that already runs a pre-release keeps getting them. To
move to a particular version, forward or back, name it: `naima update --to 1.2.0`.

A lock that still names a commit of Naima's main branch (as every lock did before releases) moves to the newest release on the next update, and the update says
so once. If that commit is newer than the newest release, Naima stays where it is until the next release.

A release is tagged only after its release gate has installed and updated it end to end on macOS, Linux and Windows. `naima update` and the installer never
offer a version that has not passed.

Some projects follow a branch instead: Naima's own workshop, or a fork that publishes no releases. `naima update --main` moves the lock to the head of the
source's main branch, and the lock then names a commit with no version. A source with no releases is followed this way by plain `naima update`.

### Following another branch

To run a development line of Naima, such as `line/release-1.2`, before it is released, use `naima update --branch <name>`. It moves the lock to the head of that
branch and records `branch` in `naima.json`, so every later `naima update` follows it. `--to <commit>` names a commit of the branch instead of its head.
`naima update --main` goes back to the main branch.

## What happens when a session starts

At the start of every conversation, the agent runs `naima hello`. The first line it prints is the one the agent shows you, for example
`I'm Naima, the No-guesswork Artificial Intelligence Meta-Agent, active in this repository: version 1.0.0, commit 45ba22c1134c.` The version is the latest
release tag at or before the locked commit. `naima --version` prints that line alone.

After it come what Naima found about newer versions, one line for each long run that is due ([long work](long-work.md#when-a-long-run-is-due)), one line for
each repository you chose to keep without a remote ([a remote for every repository](private-tracker.md#a-remote-for-every-repository)), and a reminder of what
you can ask for: an explanation of Naima, a check for an update, or an update. With an agent tool that has a session-start hook, you see the first line
directly, and whether anything waits on your decision. The rest goes to the agent, which tells you, one line each, only what waits on you. `naima hello` never
changes the lock and never starts a run. Its check for a newer Naima counts as the day's update check.

## During a long session

Once a day, the first naima command to run asks the source again, and if a newer Naima has come out, the agent tells you, once. When the check keeps failing for
a week, you get an urgent message that repeats every hour until you acknowledge it ([what Naima tells you while you work](messages.md)).

How much Naima looks for updates depends on the `updates` setting in `naima.json`. Ask the agent to change it, and it runs `naima update --mode check` (or
`off`, or `update`):

| `updates` | What a session start does                                                                                           |
| --------- | ------------------------------------------------------------------------------------------------------------------- |
| `off`     | It doesn't contact the source at all, and nothing is asked during a session either.                                 |
| `check`   | It tells you when a newer release exists, and which version it is. This is the default, because it only reads.      |
| `update`  | It also tells you what the newer Naima would change, with its change notes, and the agent asks whether you want it. |

Even with `update`, nothing is applied until you say yes.

## Finding out what an update would change

```sh
naima update --check
```

This tells you whether the [source](glossary.md#source) has a newer release than the one you are locked to. It exits with 1 when it does, and when the lock
still names a commit of main that the next update moves to a release. It then reports what would change, in three parts.

First, the change notes. Every change to how Naima behaves comes with a short note ([change notes](../../changes/README.md)). Naima lists the notes added
between your version and the newer one, the important ones first: breaking changes, which you have to act on; changes that need an action, with what to do; then
new features, other changes of behaviour, and fixes.

Then what Naima works out by comparing the two versions itself:

- the commits, by their titles;
- any change to the data [format](glossary.md#format), which means a [migration](glossary.md#migration) the update will run for you;
- rules added to or removed from [the rules page](rules.md), and the rules the notes say changed, which agents will acknowledge again;
- settings in `naima.json` that the newer Naima no longer reads, by name, and what `naima update` will do about them.

Last, on request, a rehearsal. `naima update --check --rehearse` runs the newer version's own `naima check` on your project, after the running one's, and says
what would newly fail and what would newly be noted. A line such as `newly failing: …` is something to fix before or after the update. It reports its progress,
and reuses what a check found on a commit and a project that have not changed since the last rehearsal. `--rehearse-in-background` starts it as a run named
`update-rehearsal` (`naima wait update-rehearsal` follows it) and returns at once. Its result is recorded, and every later `naima update --check` says it.

Naima reads the newer version's code from its own git copy into a temporary folder that it deletes afterwards, so your project is not touched. If the newer
Naima changes the data format, the rehearsal can't run on unmigrated data. It says so, and the check at the end of the update takes its place.

While it downloads, verifies and finishes, `naima update` reports each stage with its count on standard error, or in the run's progress file under `naima run`.
`naima update --no-rehearse` leaves out, at its end, the older version's check on a temporary copy. The new version's own `naima check` still runs, and what it
finds is not filed as items.

## Updating

```sh
naima new todos "Update Naima"
naima open todos/update-naima      # its worktree; run the rest there
naima update
git add naima-tracker && git commit -m "Update Naima to version <version>"
naima set todos/update-naima status=done
```

An update changes what the project holds to, so it gets an item of its own and is made in that item's worktree. The coordinator lands it from the main checkout
with `naima land`, like any other change. Committed straight on the trunk, it draws a note from the check `landings-are-markers`. When the tracker is a
repository of its own, Naima commits the tracker's half on the item's branch, you commit the code files it names, and `naima land` lands the two together. An
update that ends on a published release needs none of this on the trunk: Naima commits the lock and the setup files it wrote as one change with a
`Naima-Setup: update` trailer, which the trunk guard takes. A lock that records a version follows its channel's releases whatever branch it once named, and
drops that branch when a release is written. Following the source's main or a branch, with the tracker in a repository of its own, is refused on the code's
trunk while the trunk guard runs there ([updating Naima in sibling mode](private-tracker.md#updating-naima)).

`naima update` shows what changes, downloads the newer release's archive and checks it, switches the program to it and records the new version, checksum and
commit in the lock. If anything fails, the previous version stays in place. Without a network it says it could not reach the releases, leaves the lock alone and
still runs the rest of its work on the version you have. Then the newer Naima finishes the update:

- it migrates your data if the format changed;
- it fixes what is mechanical in `naima.json`: a renamed option gets its new name and keeps its value, and an option the newer Naima no longer reads is removed.
  Each change is printed with the value it held;
- it names the rules that changed, so the agents read and acknowledge them again in their next session note;
- it adds what makes every agent run `naima hello` at the start of a session, if the project lacks it: a line in your entry file, such as `AGENTS.md`, and the
  hooks of each agent tool you use that has them, or a newer form of hooks installed before
  ([the entry point](../reference/install-internals.md#the-agent-harness-entry-point));
- it asks once, for each repository Naima relies on that has no remote and was never asked about, whether to create a private GitHub repository for it
  ([a remote for every repository](private-tracker.md#a-remote-for-every-repository));
- it runs `naima check`, and files a todo for each problem or note that is new since your version, once.

The rules an update adds are in `naima rules` as soon as the lock has moved. A copy of them kept in a file, such as one your agent tool imports, is not
rewritten: `naima check` notes it as out of date, with the command that writes it again, and the update files that note as a todo
([read the project's rules](../agents/read-the-project-rules.md)).

An update from a Naima older than 1.1.0-beta.1 is finished by that older Naima unless the data format changes. It shows the rules added but does not name the
rules to acknowledge again or run the newer check. After such an update, run `naima check` once.

Everything ends up in the tracker folder except that line and those hooks. For each of them the update prints one sentence saying what it installed and why, for
example:

```text
Installed a <tool> session-start hook in <its settings file>: every new conversation starts by running naima hello, and you see its greeting directly: which Naima is active, whether a newer one exists, what waits on your decision.
```

Its last line names every file to commit. You review the change, commit it on the item's branch, and land it.

### When the update asks to be run once more

The update starts in the version you had and finishes in the new one. The [launcher](install.md#the-permissions) that starts it comes from the version you had,
and it decides which files the update may write. A launcher from before the session-start hooks doesn't let the update write your entry file or a tool's
settings. The update then moves the lock, migrates and checks everything else, and ends with a line like this, exiting with 0:

```text
Naima moved to 0fde22566318; run naima update once more to finish: the line in AGENTS.md that tells agents to run naima hello and <tool>'s session-start hook in <its settings file>
```

Run `naima update` again. This time the new version starts it, so it writes what was left and prints the usual last line. Until then, `naima hello` and
`naima check` say the update is unfinished, and what is left.

The same holds for the network. A launcher from before releases doesn't let the new version download a release, so an update that started there moves the lock
along main and stops with a line saying so. Run `naima update` again and it moves on to the release. A launcher that knows this hands over instead: when an
update has moved the program to another commit, that commit's own launcher runs the rest, so one run is enough.

## Going back to the previous version

```sh
naima rollback
naima check
git add naima-tracker && git commit -m "Roll Naima back to <commit>"
```

`naima rollback` finds in the git history of `naima.json` the lock before the current one and puts it back, with its version and checksum when it named a
release. It first tells you what it undoes. It is one commit, like an update. For some other release, use `naima update --to <version>`.

Migrations only run forward, so an older Naima can't read data that a newer one has migrated. Then `naima rollback` refuses and names the commit that did the
migration. Revert that commit with `git revert`, and the data and the lock go back together. Going back to a Naima from before the `updates` setting existed
removes the setting from `naima.json`, and Naima says so.

## When the program is damaged

The program is the copy of Naima in `naima-tracker/naima/`. Before every command, Naima makes sure it is at the locked commit
([alignment](../reference/install-internals.md#every-run-aligns-the-program)). If it is damaged, Naima repairs it when it can without losing anyone's work, and
says in one line what it did:

| What Naima finds                                         | What it does                                                                                              |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Files deleted from the program, and nothing else changed | It restores them from git.                                                                                |
| A copy git can no longer read                            | It moves the copy aside to `naima.broken-<date>`, next to it, and makes a fresh one. It never deletes it. |
| No program at all                                        | It makes a fresh copy.                                                                                    |
| The program at a different commit from the lock          | It switches it to the lock.                                                                               |

A fresh copy comes from your own disk when possible, such as another worktree's program or the Naima you are running, so no network is needed. Otherwise it
downloads from the source, and for a lock that names a release it also downloads the archive and checks it against the checksum in the lock.

If someone changed files in the program by hand, Naima leaves it alone. Publish those changes as a fork
([modifying Naima](../reference/install-internals.md#modifying-naima)). If the project has no program at all, run any copy of Naima from inside the project
([fresh clones and worktrees](../reference/install-internals.md#fresh-clones-and-worktrees)).

## Settings nothing reads any more

`naima check` points out any option in the plugins table of `naima.json` that its plugin doesn't recognise, usually one a newer Naima stopped using, or a typo.
`naima plugin set <plugin> <option>=` removes it. `naima update` removes these by itself and says which.

## When a teammate updated

Pull their commit and run any `naima` command. It notices the lock moved, says
`naima: the program moved to the locked commit, <a> → <b>; naima.json is unchanged` once, and follows it.

### On a branch opened before the update

`naima check` fails with `one-format` when a branch's new [items](glossary.md#item) are in the old format and the [trunk](glossary.md#trunk)'s in the new one.
Merge the trunk into the branch, then run `naima update` again. It finishes the migration of the branch's items, or does nothing. With several branches open,
update on a branch of its own and merge it first.

## When `naima.json` names a different source

If a pulled `naima.json` names another repository, because someone switched to a fork, every command refuses to run it and names both. Find out why it changed,
then run `naima update --accept-source`. It also rewrites `naima-tracker/README.md`, which names the source a fresh clone restores the program from, when Naima
wrote that file. Commit it with `naima.json`, on the branch of an item of its own, and land it.

## When the repository has moved

A repository that moved, say to another GitHub organization, still answers at its old address, which redirects. `naima update`, `naima update --check` and
`naima hello` say so when they reach the source, with the new address. Set `source` in `naima.json` to it, then run `naima update --accept-source`.

## What can go wrong

| Naima says                                                                   | Do                                                                                                                                                   |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| the program directory has local changes, or commits its source does not have | someone changed Naima in place: publish the change as a fork and set `source` ([modifying Naima](../reference/install-internals.md#modifying-naima)) |
| it cannot reach the locked commit                                            | the source was rewritten or deleted: point `source` at a repository that has it                                                                      |
| no network, and no copy yet                                                  | connect once; once the commit is in the user's cache every copy of it works offline                                                                  |
| an archive whose SHA-256 differs from its checksum file, or from the lock    | nothing was installed: the download was altered or the release was replaced; ask whoever publishes the release                                       |
| Naima stays at its version: it cannot read the releases                      | the network or GitHub is down; the lock did not move, so run the update again later                                                                  |

Everything about the lock, alignment and the copy: [install](install.md).
