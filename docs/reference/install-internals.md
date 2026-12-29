# How Naima runs in a project

This page holds the details behind [installing Naima](../guide/install.md): what the installer writes, how every run finds the same program, how the agent's
tools are wired in, and how worktrees and updates behave. A newcomer does not need it. An agent or a maintainer follows it when something is unusual.

## Migrating from a copy

A `naima-tracker/naima/` that is not a git clone (plain files from an earlier Naima, or a checkout with `naima/src/cli.ts` at its top) is moved aside to
`naima-tracker/.naima-legacy-<date>` when the installer is run again. A fresh clone is made at the lock's commit, and `naima update` runs once, giving one
commit. By hand, use the commands in [fresh clones and worktrees](#fresh-clones-and-worktrees).

## Data discovery

`naima` finds its data directory from `--data <dir>`, then `NAIMA_DATA`, then the folder `naima-data` next to the program directory. If that folder is missing,
the program creates it on its first run, as `init` does, but only inside a git work tree. So a plain `git clone` of Naima into `naima-tracker/naima/` followed
by any `naima` command gives the same result as the installer.

## The clone

```
<project>/naima-tracker/            versioned: README.md, .gitignore ("/naima/")
<project>/naima-tracker/naima/      a git clone of Naima, gitignored
<project>/naima-tracker/naima-data/ versioned: naima.json and the items
```

The clone holds only what runs Naima: `naima.ts`, `src/`, `docs/`, `skills/`, `bin/` (the release step's script), `README.md` and `LICENSE`. Naima's tests,
site, development rules and own tracker live in the workshop, a separate repository that is private for now. Tests keep the clone clean: no test runner,
type-checker or agent harness that walks the file system finds anything of Naima's own in it, and every import and relative link in it resolves inside it.

## The lock is git

`naima.json` holds `source` (the clone's `origin`, credentials removed) and `commit` (a commit of Naima's `main`). Together they are the lock. A project that
runs a release also has `version` and `sha256`, the checksum of the release's archive, which a fresh copy fetched from the network must match.

On every run, Naima compares `commit` with the clone's `HEAD`. If they differ, it fetches the commit, first from a local seed (another worktree's program on
this disk) and then from `origin`, checks it out detached, and starts again. If the source lacks the locked commit, Naima refuses with one line naming both. A
commit only the clone has is refused too. A lock that names a commit from the old layout (one with `naima/src/cli.ts`) is moved by `naima update` to the
product's head.

## The host's own tools

Git ignores the program directory, but `deno check`, `tsc` and `prettier` walk the file system without reading `.gitignore`, and the clone holds `.ts` files.
The project's own configuration has to exclude it. `init` prints one line for each configuration it finds:

| Found                                          | Line                                                                                                           |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `deno.json`, `deno.jsonc`                      | `"exclude": ["naima-tracker/naima/"]`                                                                          |
| `tsconfig.json`                                | `"exclude": ["node_modules", "naima-tracker/naima"]` (tsc drops its default exclusion once `exclude` is given) |
| `.prettierignore`, or a prettier configuration | `naima-tracker/naima/`                                                                                         |

`naima init --write-excludes` writes these lines itself, adding to a JSON list or creating a file. A file with comments (JSONC) is left alone and the line is
printed. With the pointer line and the session-start hooks ([below](#the-agent-harness-entry-point)), these are the only things Naima writes outside
`naima-tracker/`, and the launcher grants access to exactly these files, for `init` and `update` only. Test runners need nothing, because the clone holds no
tests.

The installer, and `naima hello` when the command is missing, also install a `naima` command once, without administrator rights: a small script in
`~/.local/bin` on macOS and Linux (the installer prints the line to add to your profile when that folder is not on your PATH), and `naima.cmd` in
`%LOCALAPPDATA%\Programs\naima` on Windows, which is added to your PATH. A `naima` command that is not Naima's is left alone. Typed in a project that uses
Naima, it runs that project's own launcher, so each project keeps the Naima its lock names. The rest of the documentation writes `naima <command>`. Without the
command, `sh naima-tracker/naima.sh <command>` (on Windows `naima-tracker\naima.cmd <command>`) is the same.

## The agent-harness entry point

Each agent tool reads its own always-on file: `AGENTS.md`, which many tools read, and the file each tool's adapter names (such as `CLAUDE.md` or `GEMINI.md`). A
project can name its own with `entryFiles` in `naima.json`. If one of these files points at a file that was moved or deleted, nothing errors and the agent is
taught nothing, so `naima check` reports a pointer to a missing file.

`naima init` adds one line to the host's `AGENTS.md`, or to the first other entry file the project has, or creates `AGENTS.md`, unless an entry file holds it
already. The line reads "Naima is in `naima-tracker/` (`naima/` the program, `naima-data/` the data); at the start of every session, run
`sh naima-tracker/naima.sh hello` (on Windows `naima-tracker\naima.cmd hello`), which installs Deno and the program first when either is missing, and pass on
what it says, unless its output is already in the conversation because a session-start hook ran it: then pass that on and do not run it again; when a naima
command prints a NAIMA-MESSAGE line, tell the owner what it says at once, and never acknowledge a message for them; if you find Naima elsewhere, update this
line".

### Running naima hello at every session start

An agent may still skip that line. For tools that can run a command when a session starts, an adapter installs a session-start hook running `naima hello`, so
its greeting reaches you and the agent before the first message. For tools that can also run a command when the agent ends its turn, it installs a turn-end hook
that runs Naima's tick, so you see what Naima has for you during a long session (a newer Naima, a long run that is due, an urgent message). The hook never makes
the model run again ([what Naima tells you while you work](../guide/messages.md)). Naima works with any agent. An adapter only knows how one tool is configured.

| Tool        | Its id in `agents` | Hooks                                                                                                                                                                                                                                                                                                                                                                                                                        | Where                                                                                        |
| ----------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Claude Code | `claude-code`      | a `SessionStart` hook running `sh "$CLAUDE_PROJECT_DIR/naima-tracker/naima.sh" hello --hook claude-code`, whose greeting Claude Code shows you directly as one line, with the rest, and every command written as it runs in the project, given to the agent; and a `Stop` hook running a small shell script shipped with Naima, which starts Naima only when something can be due and then has the agent tell you what it is | `.claude/settings.json`, merged into what the file holds: every other setting and hook stays |

Naima's session-start hook runs `naima hello` once. If you add a command to it by hand, as in `naima hello && <your command>`, the next `naima init` or
`naima update` gives your command a hook of its own beside Naima's and says so, since the tool shows Naima's greeting only when nothing else is printed with it.
A hook that ties `naima hello` to something else with a pipe, `||` or a condition is left as it is, no second one is added, and the update says what to change.
There is no need to print the rules at a session start: `naima hello` has the agent read them, and a tool cuts a hook's output of that size.

Claude Code also gets three hooks on sub-agents, so that every sub-agent has the project's rules before it acts
([sub-agents get the rules too](../agents/read-the-project-rules.md#sub-agents-get-the-rules-too)). A `SubagentStart` hook runs
`naima subagent --hook claude-code`, which puts the rules in the sub-agent's context. A `PreToolUse` hook on Bash, Write, Edit, MultiEdit and NotebookEdit runs
a small script shipped with Naima, which holds a sub-agent's call until it has the rules. A `SubagentStop` hook runs the same script and only logs a sub-agent
that never had them. Cursor, GitHub Copilot and Gemini CLI have no sub-agent hooks, so there a worker's brief has to tell it to read the rules.

`naima init` installs the hooks of each tool the project uses: the tools `agents` in `naima.json` names, or, without it, the tools whose files the project holds
(Claude Code's `CLAUDE.md` or `.claude/`) and the tool Naima is running inside. The `Stop` hook also reminds the agent, once, to file what you settled when a
turn changed the project and nothing in the tracker. `naima init --no-session-hook` writes only the line. A settings file that is not plain JSON is left alone
and the hook to add by hand is printed.

`naima update` adds whatever is missing to a project set up before, and says each thing it writes outside `naima-tracker/` in one sentence. These files go in
the update's commit. An update started by a version whose launcher doesn't allow them asks to be run once more
([update](../guide/update-naima.md#when-the-update-asks-to-be-run-once-more)). `naima check` notes a missing line and each tool whose hooks are missing or out
of date.

### The committed launchers

Every hook, the entry-file line and Git's hooks run Naima through a launcher committed in `naima-tracker/`: `naima.sh` on macOS and Linux (and under Git Bash on
Windows, where it hands over to `naima.ps1`), and `naima.cmd`, which runs `naima.ps1`, on Windows. `naima init` writes the three files, `naima update` rewrites
them when the program holds a newer copy, and `naima check` notes one that is missing or edited by hand. CRLF line endings from `core.autocrlf` count as current
for `naima.ps1` and `naima.cmd`. `naima.sh` must keep LF.

When Deno and the program are both there, the launcher runs Naima and says nothing. A fresh clone or a machine set up from scratch has neither, because the
program is gitignored. The launcher then repairs both and says each repair in one line on standard error:

```text
naima: Deno was missing: installed Deno 2.9.7 into naima-tracker/.bin/, SHA-256 checked
naima: the program was missing: restored version 1.2.0 from its release, SHA-256 checked, at 5be972fd2dc5
```

The launcher pins Deno by version and by the SHA-256 of each platform's archive, and installs it into the gitignored `naima-tracker/.bin/`, with no
administrator rights. A Deno on the `PATH` or where its own installer puts it is used instead. The program is restored from the lock: the locked release's
archive, checked against the checksum in `naima.json` and the commit its tag names, or, for a lock with no release, a clone of the lock's source. On Windows,
`naima.cmd` starts PowerShell with `-ExecutionPolicy Bypass` and quotes every path, so the script policy and folder names with spaces do not stop it.

## Fresh clones and worktrees

A fresh clone of a project that uses Naima has `naima-data/` but no `naima/`. Any command through the committed launcher, such as
`sh naima-tracker/naima.sh check`, restores it. Running the installer again also works, as does this command from the tracker's own `README.md`, followed by any
`naima` command, which aligns the clone with the lock:

```sh
git clone <source> naima-tracker/naima
```

A new [worktree](../guide/glossary.md#worktree) is the same case. `naima open` makes its program a local clone of the current one (`git clone --local`, then a
checkout of the lock), so opening a worktree never touches the network.

A launcher run by its path from inside another project serves that project only while it has no program of its own, and then clones the program there at the
lock. Once that project has a program, the launcher always serves its own project, wherever it is run from.

## Every run aligns the program

Before anything else, every run makes `naima-tracker/naima/` match the `source` and `commit` in `naima.json`. It clones the program if it is missing and checks
out the locked commit if another one is checked out. So a fresh clone, a new worktree, a colleague and CI all run the same Naima. If the project has no program
yet, it has no launcher either: run the launcher of any Naima you have, such as the main worktree's, from inside the project.

- **It never overwrites work.** A clone changed in place is refused. Publish the change as a fork and set `source` ([modifying Naima](#modifying-naima)).
- **It refuses a commit it can't reach**, naming the source and the commit, as with a rewritten history or a deleted fork.
- **It mirrors the source's tags.** A release is checked against its archive's checksum, the commit the archive records and that commit's files, never against a
  tag in the program.
- **It needs the network once per commit and machine**, to fetch the commit. It says so in one line when nothing is reachable. A commit already checked out
  somewhere on this disk needs no network ([offline](../guide/install.md#offline)).
- **It repairs the program, and says so.** Deleted files are restored from git. A clone git can't read is moved aside, never deleted, and cloned again. Each
  repair is one line ([update Naima](../guide/update-naima.md#when-the-program-is-damaged)).
- **It follows the lock, and says so.** When a pulled `naima.json` has a moved `commit`, the run follows it and prints
  `naima: the program moved to the locked commit, <a> → <b>; naima.json is unchanged` once.
- **It refuses a changed source.** When a pulled `naima.json` has a different `source`, the run refuses and names both sources and commits, because Naima runs
  whatever its source holds. Review why it changed, then run:

  ```sh
  naima update --accept-source     # align to the locked commit of the new source; nothing else moves
  ```

  `naima update --check` still answers meanwhile.
- **It checks signatures, if asked to.** With `"verify": "signed"` in `naima.json`, a commit is run or updated to only if `git verify-commit` verifies it with
  the keys git trusts (gpg, or ssh with `gpg.ssh.allowedSignersFile`). Otherwise it is refused and the program stays where it was.
- **It leaves a worktree that differs from the trunk alone** ([below](#worktrees-and-the-lock)). In the main checkout, a program that is a link is never moved,
  and every run says when it is not at the lock.
- **It never pulls.** Only `naima update` asks the source for anything, since running whatever lands on a branch would be a supply chain risk.

## Worktrees and the lock

Each worktree runs the Naima its own lock names, in its own clone. A worktree whose branch predates the trunk's last `naima update` runs the older Naima until
the trunk is merged into it. A worktree whose `naima-tracker/naima` is a symbolic link shares another checkout's clone, and aligning it would move that clone to
the worktree's lock.

In both cases Naima moves nothing. `naima hello`, `naima verify` and `naima run` print a prompt instead, ready to paste into a conversation on the main
checkout, naming the worktree, its branch and the two Naimas, with what to do:

- **The worktree's lock is older than the trunk's:** merge the trunk into the worktree's branch, then run `naima hello` there, which moves its clone to the new
  lock. Land a finished branch with `naima land`.
- **The worktree's lock is newer than the trunk's:** the branch carries an update of Naima. Merge the trunk into it and land it if the update is meant to land,
  or merge the trunk and keep the trunk's lock if not.
- **The worktree's program is a link:** remove the link (only the link, never what it points to) and run `sh naima-tracker/naima.sh hello` in the worktree,
  which clones the program at its lock from a copy on this disk.

A worktree made with `naima open` has a clone of its own at the trunk's lock, so none of this applies until the trunk's lock moves on.

## Modifying Naima

Change Naima on a full checkout of `main`, never in `naima-tracker/naima/`, where alignment refuses local changes. Publish your change as a fork, then set
`source` in `naima.json` to the fork and `commit` to your commit (or run `naima update` once the fork's `main` has it). The whole team then runs that fork at
that commit. A plugin of your own lives in the fork's `naima/`, and `plugins` names it by its path there. Without a fork, a plugin can live in the project or in
its own git repository, pinned by its hash or commit ([third-party plugins](../guide/config.md#third-party-plugins)). The data stays compatible as long as the
fork keeps [the format](../reference/format.md). Improvements go back through pull requests.

## Other runtimes

The code uses only standard APIs that Deno, Node and Bun share, and has no dependencies. Its tests run on all three on macOS and Linux, not on Windows. Deno is
the documented runtime because of its permissions. Run directly with Node or Bun (`node naima-tracker/naima/src/cli.ts <command>`), Naima works on the data, but
it doesn't align or update, and nothing restricts what it can do. Node runs the TypeScript source from version 22.18 or 23.6, and from 22.6 to 22.17 with
`node --experimental-strip-types`. An older Node, or one built without TypeScript support, cannot run it.

## Deno by hand

Naima runs on Deno, one program. To install it yourself, for your user only and without administrator rights, do what Deno's own installers
(`deno.land/install.sh`, `deno.land/install.ps1`) do: download the zip of the latest release into `~/.deno/bin`, unpack it there, and put that folder on your
`PATH`.

**macOS and Linux**, in a terminal. Pick the line for your machine, then run the rest (`unzip` is needed; `sudo apt install unzip` on Debian or Ubuntu if it is
missing):

```sh
target=aarch64-apple-darwin          # macOS, Apple silicon (M1 and later)
target=x86_64-apple-darwin           # macOS, Intel
target=x86_64-unknown-linux-gnu      # Linux, x86_64
target=aarch64-unknown-linux-gnu     # Linux, arm64

version="$(curl -s https://dl.deno.land/release-latest.txt)"
mkdir -p "$HOME/.deno/bin"
curl --fail --location --output "$HOME/.deno/bin/deno.zip" "https://dl.deno.land/release/$version/deno-$target.zip"
expected="$(curl --fail --silent "https://dl.deno.land/release/$version/deno-$target.zip.sha256sum" | grep -Eo '[0-9a-fA-F]{64}' | head -n 1 | tr 'A-F' 'a-f')"
actual="$( (shasum -a 256 "$HOME/.deno/bin/deno.zip" 2>/dev/null || sha256sum "$HOME/.deno/bin/deno.zip") | cut -d ' ' -f 1)"
[ -n "$expected" ] && [ "$expected" = "$actual" ] || { echo "deno.zip does not match its published sha256: stopping" >&2; rm -f "$HOME/.deno/bin/deno.zip"; exit 1; }
unzip -d "$HOME/.deno/bin" -o "$HOME/.deno/bin/deno.zip"
chmod +x "$HOME/.deno/bin/deno"
rm "$HOME/.deno/bin/deno.zip"
```

Then add this line to your shell's startup file (`~/.zshrc` on macOS, `~/.bashrc` on most Linux systems) and open a new terminal:

```sh
export PATH="$HOME/.deno/bin:$PATH"
```

(The installer writes the same line into `~/.deno/env` and adds `. "$HOME/.deno/env"` to `~/.profile`, `~/.bashrc` and `~/.zshrc`.)

**Windows**, in PowerShell (Windows 10 version 1709 or later, which ships `curl.exe` and `tar.exe`). The installer always takes the x86_64 build, which Windows
on ARM runs emulated:

```powershell
$ErrorActionPreference = 'Stop'
$BinDir = "$Home\.deno\bin"
$Version = curl.exe --ssl-revoke-best-effort -s "https://dl.deno.land/release-latest.txt"
$Zip = "deno-x86_64-pc-windows-msvc.zip"
New-Item $BinDir -ItemType Directory -Force | Out-Null
curl.exe --ssl-revoke-best-effort -Lo "$BinDir\deno.zip" "https://dl.deno.land/release/$Version/$Zip"
$Expected = ((curl.exe --ssl-revoke-best-effort -s "https://dl.deno.land/release/$Version/$Zip.sha256sum") -join ' ' |
  Select-String -Pattern '[0-9A-Fa-f]{64}').Matches[0].Value
if ((Get-FileHash "$BinDir\deno.zip" -Algorithm SHA256).Hash -ne $Expected) {
  Remove-Item "$BinDir\deno.zip"
  throw "deno.zip does not match its published sha256: stopping"
}
tar.exe xf "$BinDir\deno.zip" -C $BinDir
Remove-Item "$BinDir\deno.zip"
$Path = [Environment]::GetEnvironmentVariable('Path', 'User')
if (($Path -split ';') -notcontains $BinDir) {
  [Environment]::SetEnvironmentVariable('Path', "$Path;$BinDir", 'User')
}
if (($Env:Path -split ';') -notcontains $BinDir) { $Env:Path += ";$BinDir" }
```

Saved as a `.ps1` file and run rather than pasted, the script needs `powershell -ExecutionPolicy Bypass -File <file>`. Run twice, it adds nothing to the `PATH`
the second time.

**Check it**, in a new terminal:

```sh
deno --version
```

It prints `deno 2.x.y` and the versions of V8 and TypeScript. If it says `command not found`, the new `PATH` is not read yet: open a new terminal, or run
`~/.deno/bin/deno --version` (`& "$Home\.deno\bin\deno.exe" --version` on Windows) to see that Deno itself works. The steps above already compare the download
with the sha256 Deno publishes in `https://dl.deno.land/release/<version>/deno-<target>.zip.sha256sum` before unpacking it, and stop if they differ.
