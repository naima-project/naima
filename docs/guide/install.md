# Installing and updating Naima

Your coding agent installs and updates Naima for you, and [Start here](naima-in-one-minute.md) gives the sentences to say to it. This page lists the steps the
agent follows, for when you want to see them or do them by hand. To update, see [update Naima](update-naima.md). Terms are in the [glossary](glossary.md).

A project runs `naima-tracker/naima/`, a git clone of Naima made from one release. The project locks that release in `naima.json`, so everyone who works on it
runs the same version. Deno runs the clone's TypeScript directly.

## Deno, once per machine

Apart from git, which an agent installs when it is missing ([git, handled for the owner](../agents/git-for-the-owner.md#1-have-git)), Deno is the only thing
installed on the machine. Install it once with its official installer:

```sh
curl -fsSL https://deno.land/install.sh | sh     # macOS, Linux
irm https://deno.land/install.ps1 | iex          # Windows PowerShell
```

[Deno by hand](../reference/install-internals.md#deno-by-hand) gives the same steps one at a time.

Nothing else is installed globally. Each project carries the Naima it runs, so two projects on one machine never clash. The tools a plugin needs, such as a
model checker, go into a directory that belongs to Naima ([tools](tools.md)).

## Bootstrap a project

In the root of a git repository, run one line from [the site](https://naima-project.github.io/naima/):

```sh
curl -fsSL https://naima-project.github.io/naima/install.sh | sh     # macOS, Linux
irm https://naima-project.github.io/naima/install.ps1 | iex          # Windows PowerShell
```

The installer needs git and works at the top of the repository it is run in. Outside a repository it stops and asks whether this is the project's root. If it
is, ask the agent to create a repository there and install Naima. If Deno is missing, the installer installs it and says so, unless `NAIMA_NO_DENO_INSTALL` is
set, in which case it prints the command and stops.

It downloads the newest release's archive and checksum from GitHub, checks them against each other and against the commit the release's tag names, and unpacks
the archive into `naima-tracker/naima/`. That folder becomes a git clone of the source at that commit, so updates and worktrees work as in any clone. Then it
runs `naima init`, which records the version and checksum in the lock, and `naima check`. The download counts the install
([Naima updates to releases](update-naima.md#naima-updates-to-releases)). Run again in a project that already has a lock, it only restores a missing clone
and runs `naima check`. Only `naima update` moves the lock.

These variables change what it does:

- `NAIMA_VERSION` names the release to install, a pre-release included. Without it the installer takes the newest stable release built for archive installs
  (`1.1.0-beta.4` and later), or the newest pre-release while no stable one exists.
- `NAIMA_SOURCE` names another repository, such as a fork or a path on this disk, and `NAIMA_RELEASES` where its release files are downloaded from.
- `NAIMA_REF` installs a branch or tag with `git clone` instead of a release, as does a source with no releases.
- `NAIMA_TRACKER` chooses where the tracker lives ([below](#where-the-tracker-lives)).

For agents, the site's `llms.txt` says the same. To do it by hand, in a git repository that doesn't use Naima yet:

```sh
git clone https://github.com/naima-project/naima.git naima-tracker/naima
deno run -A naima-tracker/naima/naima.ts init
git add naima-tracker && git commit -m "Track this project with Naima"
```

In a repository with no commit yet, that commit comes first, since no branch or worktree can start before the trunk has one. `init` prints it as its next step,
with the `Naima-Setup: install` trailer the trunk guard takes, and `naima open` refuses until it is made.

`init` writes `naima-tracker/README.md`, `naima-tracker/.gitignore` (which ignores `naima/`) and `naima-tracker/naima-data/naima.json`. Outside
`naima-tracker/` it writes only the line that makes an agent run `naima hello` at every session start ([below](../reference/install-internals.md#the-agent-harness-entry-point)) and, when
asked, the exclusion lines for the host's tools ([below](../reference/install-internals.md#the-hosts-own-tools)). What goes in the folder is in [using Naima in your project](tracker-folder.md).
If the project already keeps a `TODO.md` or an issue list, `naima adopt` brings it in ([adopt an existing board](adopt-an-existing-board.md)).

`init` locks only something everyone else can fetch: it refuses a clone with uncommitted changes or a commit its origin lacks. It strips credentials from the
origin URL before writing it to the committed `naima.json`. When the project's repository is public on GitHub, it ends with an offer for the agent to pass on:
adding the topic `naima` to the repository so that people can find projects that use Naima. The agent runs `gh repo edit <owner>/<repo> --add-topic naima` only
after your yes.

Without being asked, `init` leaves the defaults on (the [trunk guard](several-branches.md), strict model first, the metrics that fit the project) and tells you
in one line that Naima is set up. Each default is explained when it first matters ([what Naima tells you the first time](messages.md#what-naima-tells-you-the-first-time)).
It then asks whether to create a private GitHub repository with `naima backup create`, or to keep working locally with `naima backup decline`, which
`naima hello` recalls in one line each session ([a remote for every repository](private-tracker.md#a-remote-for-every-repository)).

### Where the tracker lives

Before it writes the data, `init` decides whether the tracker is committed with the code.

- A repository with no remote, a path remote or a private remote keeps the tracker inside.
- With a public remote, `init` stops and writes nothing. The tracker has to be kept private beside the code, with `naima init --private-tracker`, which makes a
  git repository of its own in `naima-tracker/naima-data/` that the code repository ignores.
- When the visibility cannot be told, `init` asks the owner once. Yes is `naima init --tracker-inside`, no is `naima init --private-tracker`.
- With the installer, set `NAIMA_TRACKER` to `private`, `inside`, or the URL of an existing tracker repository, which `init --tracker <url>` clones.
- A tracker already committed inside a public repository is left as it is, and `init` says how to move it out.

Visibility is asked of GitHub's API without credentials, so the launcher lets every command reach `api.github.com`. After `init`, Naima asks again at most once
a day, so that a repository made public later is noticed before the next write. [Keep the tracker private](private-tracker.md) covers how the two repositories
are kept in step and how to move a tracker out.

## Updating

[Update Naima](update-naima.md) covers updating: what `naima update` does, how a session hears of a newer release, and how to go back.

## The permissions

`naima.ts` is the launcher. It runs with every permission, works out where the project and the program are, and runs the program under Deno with only these:

- **read:** the repository, the program, the data directory of every other worktree of the project, and the [tools directory](tools.md#where-the-tools-go).
- **write:** `naima-tracker/` (or the moved data or program directory), the tick's state in the clone's git directory, and, for `init` and `update` only, the
  entry files, the session-start settings of the tools in use and, with `init --write-excludes`, the host tools' configuration.
- **run:** `git`, `tar`, and the programs the loaded plugins declare, by name or by absolute path in the tools directory (a
  [verifier](glossary.md#verifier)'s model checker, a declared [metric](metrics-and-budgets.md)'s program).
- **env:** an allow-list (`ENV` in `src/launcher.ts`) of `HOME`, `PATH`, the user, shell, terminal, locale and temporary-directory variables, the proxy
  variables, Windows' system ones, and every `NAIMA_*`, `GIT_*`, `SSH_*`, `LC_*` and `DENO_*`. Deno can't grant a named list and still let the program pass its
  environment to git, so the launcher gives the program only those variables. An unrelated secret, such as a cloud key, is not there.
- **net:** `api.github.com` and the hosts a release's archive comes from (`github.com` and the two GitHub redirects it to), or the servers `NAIMA_RELEASES` and
  `NAIMA_RELEASES_API` name.

Some commands get more, for that command only:

- `naima tools` and `naima backup create` (which installs gh through it) may write to the tools directory, reach any host and run any program, since an install
  follows redirects and runs unpackers, a Python and the tool it verifies, none of which exists when the launcher starts ([tools](tools.md)).
- `naima verify` may also run `naima-codegen` from the `PATH` ([the checks of naima-codegen](prove-and-close.md#the-checks-of-naima-codegen)), and, with
  `--host`, `ssh`.
- `naima land`, `naima run` and `naima wait` may also run `ssh`, to run a heavy landing check on the landing host ([closing a worktree](../agents/closing-a-worktree.md)).
- `naima recover` may also read the folders where the agent tools in use keep their session transcripts, to brief the worker that resumes a stuck one
  ([several branches](several-branches.md#see-who-is-doing-what)).
- `naima describe`, `naima note`, `naima attach` and `naima pass` may also read the system's temporary folder, where an agent keeps the files it hands them.
  What they read is checked for private data and secrets like any other text.

**A normal run never touches the network.** Only these commands do, each granted it by the launcher for that command alone: `naima update` and alignment (git,
and a release's download), `naima tools install` and `naima backup create`, `naima issues`, and `naima hello` through gh, and `naima run --host`,
`naima verify --host` and a heavy landing check of `naima land` through ssh. Besides these, any command may ask GitHub's API whether the tracker's repository is
public or private, at most once a day ([where the tracker lives](#where-the-tracker-lives)).

A command that tries anything else fails with Deno's own error, such as `Requires write access to "…/escaped.txt"`. A project or program path that contains a
comma is refused with one line naming it. `naima docs --write` run through the launcher can only write inside the tracker folder, so Naima's own repository
regenerates its reference with the development build (`deno task docs`).

The launcher waits for the program and exits with its code. On Windows, Deno sometimes keeps a thread busy after the output is complete. If the process is
still there 10 seconds after the program wrote its code, the launcher ends it and returns that code. With `NAIMA_DEBUG=1` it also prints
`naima: the program had finished, exit code <n>, but its process did not end within 10 s: ended it`.

**What this does not protect.** The permissions stop a bug or a compromised dependency from reaching beyond `naima-tracker/` and `git`. They can't stop a
malicious commit that a project has chosen to update to, because the launcher is part of that commit. The protection is the update, an explicit commit that can
be reviewed. Nothing moves the lock without one.

## Offline

Installing and `naima update` need the network once, to read the releases, download the archive and reach the source. Without it, `naima update` says why and
leaves the lock where it is. A new worktree or second clone tries a local seed first and needs no network when one is available. A fresh clone on another
machine needs the network once, to fetch the locked commit.
