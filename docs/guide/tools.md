# Tools: what a plugin needs, installed by Naima

A model checker such as mCRL2 or Storm is a separate program. The plugin that uses it declares the exact version it needs and where each platform gets it. When
you say yes, Naima installs it in a directory of its own. The agents type the commands below for you, and you can run them yourself.

## What this machine has

```sh
naima tools
```

```text
tools on this machine (darwin-arm64), in /Users/you/Library/Application Support/naima/tools:
  mcrl2    202607.0         installed  [verifier-mcrl2]
  python   3.13.16+20261003 missing — naima tools install python  [verifier-mcrl2, storm]
  storm    1.14.0           missing — naima tools install storm  [storm]
```

This lists every tool the project's plugins declare, each as `installed`, `missing` (with the command that installs it), `unavailable here` (with the reason and
what to do instead), or `no declaration for` this platform. It writes nothing. `--json` prints it as data.

`naima tools show storm` prints what an install would fetch for the tool and the tools it needs: source, size, sha256 and licence.

## Install one

```sh
naima tools install mcrl2
```

Naima prints the plan (source, size, licence) and asks `Install? [y/N]`. It goes on only after `y`. An agent has no terminal to ask on, so it shows you the
plan, asks in chat, and passes your answer with `--consent "<your yes, restated>" --by <you>`. The yes, who gave it, how and when are kept in the install's
receipt.

Naima then downloads the file, checks its size and sha256 against the declared ones, unpacks it, and runs the tool once to see that it works here (for mCRL2,
`mcrl22lps --version` must say `202607.0`). If any step fails, nothing is kept. From then on, the verifier that declared the tool uses it without anything on
your `PATH`.

## Where the tools go

| System  | Directory                                                             |
| ------- | --------------------------------------------------------------------- |
| macOS   | `~/Library/Application Support/naima/tools`                           |
| Linux   | `$XDG_DATA_HOME/naima/tools`, by default `~/.local/share/naima/tools` |
| Windows | `%LOCALAPPDATA%\naima\tools`                                          |

Set `NAIMA_TOOLS` to an absolute path to use another directory. There is one directory per user and machine, shared by every project and worktree. Naima writes
nowhere else, needs no administrator rights, and leaves your `PATH` and shell files alone. Deleting the directory removes every tool.

## Remove one

```sh
naima tools remove storm
```

This removes every version of the tool. If another installed tool needs it, as Storm needs its Python, the removal is refused until that tool is removed.

## The first tools

| Tool     | Version        | Plugin                    | macOS arm64            | macOS x86_64           | Linux x86_64             | Linux arm64              | Windows x86_64     |
| -------- | -------------- | ------------------------- | ---------------------- | ---------------------- | ------------------------ | ------------------------ | ------------------ |
| `mcrl2`  | 202607.0       | `verifier-mcrl2`          | yes                    | yes                    | yes, glibc 2.38 or later | no build published       | yes                |
| `storm`  | stormpy 1.14.0 | `storm`                   | yes, macOS 14 or later | yes, macOS 15 or later | yes, glibc 2.34 or later | yes, glibc 2.34 or later | no build published |
| `python` | 3.13.16        | `verifier-mcrl2`, `storm` | yes                    | yes                    | yes                      | yes                      | yes                |
| `node`   | 24.22.2        | `runtimes`                | yes                    | yes                    | yes                      | yes                      | yes                |
| `bun`    | 1.4.4          | `runtimes`                | yes                    | yes                    | yes, with AVX2           | yes                      | yes, with AVX2     |

- On Linux, mCRL2 comes from its `.deb` package, unpacked into the tools directory and never installed into the system.
- Storm is installed as its Python package, in an environment of its own, on a Python that Naima also installs. The system's Python is never used.
  `naima tools path storm python` prints that Python, which can import `stormpy`. The `storm` plugin stays off until `naima plugin enable storm`.
- Node and Bun are the JavaScript runtimes a project's tests can run on besides Deno. Each comes from its official archive, with the sha256 its release
  publishes. The `runtimes` plugin stays off until `naima plugin enable runtimes`.
- Python also starts naima-codegen, the code generator behind the Models tab and `naima verify`. Where the system has no usable Python (a Windows `python` that
  only opens the Store, or one an ssh session cannot reach), `naima tools install python` gives Naima its own, and it is used before the one on `PATH`.
- Where a platform has no build, `naima tools` says so. Run that work on another machine (below).

## On another machine

```sh
naima tools --host lab
naima tools install mcrl2 --host lab
```

`--host` asks a machine declared for [long work](long-work.md#on-another-machine), through its own Naima, over ssh. An install there shows that machine's plan,
asks for your yes here, and puts the tool in that machine's tools directory.

## For plugin authors

A plugin declares a tool under `contributes.tools` with `name`, `title`, `says`, `version` (one exact version), `licence`, `homepage`, `source` and `authors`
(these feed [`naima credits`](announce.md#credits)), `needs`, `programs`, `verify` (a program, its arguments, and what its output must contain), and
`platforms`. `platforms` has one entry for each of `darwin-arm64`, `darwin-x64`, `linux-x64`, `linux-arm64` and `windows-x64`. An entry is a source (`url`,
`size`, `sha256`, `format` as `zip`, `tar.gz`, `dmg`, `deb` or `pip`, and `bin`) or `{ "unavailable": "<why, and what to do>" }`. A declaration missing any
field except `source` and `authors` stops the project loading, and the error names the plugin. The plugin finds an installed program with
`installedProgram(tool, program)`. The [reference](../reference/reference.md) lists every declared tool.
