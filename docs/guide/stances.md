# Stances

A stance is a set of choices and rules that someone has written down and that a project takes on as a whole. It settles questions that would otherwise be
argued again in every project. The UI stance, for example, says where an app's logic lives, how a component gets its data, and that every colour is a design
token. When you adopt a stance, your agents get its rules, `naima check` runs its checks, and you get the code it ships.

To Naima, a stance is a [plugin](glossary.md#plugin) whose manifest says `kind: "stance"`. It is loaded from git, pinned to an exact commit (see
[add a plugin someone gave you](add-a-plugin.md)).

## Find one

Stances are published in the naima-project organisation on GitHub. The stance `<name>` is the repository `naima-stance-<name>`, with its plugin in
`plugin/index.mjs`. To list them:

```sh
naima stances
```

This asks GitHub's public API, with no credentials, and prints each stance with a line about it. One this project already uses is marked `adopted`. Without a
network it says so and stops.

A repository can be named like a stance and not be one. Each repository describes its plugin in `naima-plugin.json` at its root
([describing a plugin](extending-naima.md#describing-a-plugin-naima-pluginjson)), and a stance's says `"kind": "stance"`. `naima stances` reads that file
and prints `not a stance` and why when it is missing, invalid or says another kind.

## Adopt one

```sh
naima stance adopt ui
```

Naima takes the stance's newest release. It downloads the archive, checks it against its checksum and the commit the release's tag names, and writes that
commit into `naima.json` as the plugin `stance-ui`. The download is what counts the adoption on the stance's releases page, as for Naima itself
([Naima updates to releases](update-naima.md#naima-updates-to-releases)). A stance with no releases is pinned to the head of its main branch. The pin looks
like this:

```json
{
  "plugins": {
    "stance-ui": {
      "source": { "git": "https://github.com/naima-project/naima-stance-ui.git", "commit": "<full commit>", "path": "plugin/index.mjs" }
    }
  }
}
```

Naima fetches the stance and loads it. If it does not say it is a stance, `naima.json` is put back and nothing is adopted. If the stance has an adoption step
(a command named after its plugin that takes `adopt`, such as `naima stance-ui adopt`), Naima runs it. If the stance asks the agent tool to run something, such
as its checks after every edit, Naima installs that hook as part of the adoption ([hooks in the agent tool](extending-naima.md#hooks-in-the-agent-tool)).

What you write after the name goes to one of two places. An option the stance declares, such as the UI stance's `--app <folder>`, is written under `options` in
the stance's entry in `naima.json`, where its checks read it, and stays there on a later adoption. Everything else goes to the adoption step. So
`naima stance adopt ui --app web --mood dusk` records that the app is in `web/` and copies the UI stance's widget set into it with the dusk mood board.

Before the adoption step runs, Naima says where it will write: the app's folder when the stance has an `app` option, otherwise the project's root. If that is
the root and the project keeps an app in a subfolder (one with a `package.json` or a Svelte configuration), Naima refuses, puts `naima.json` back and names the
folders it found. Pass `--app <folder>` for that app, or `--app .` to adopt at the root anyway.

The adoption writes into the checkout you run it from. In another worktree of the project, run with the trunk checkout's Naima, the pin and files land on that
worktree's branch. If the worktree has no data of its own, Naima refuses and says which Naima to run instead.

The pin moves only once the adoption step has succeeded. If the step stops, on a conflict in a file or any other error, `naima.json` is put back as it was and
Naima says so.

Where the pin goes is chosen before anything is written. Without a flag it is the stance's newest release, or, for a stance with no releases, the head of the
line the pin already follows. `--branch <name>` follows another branch of the stance's repository and records it in the pin as `branch`; `--commit <hash>` pins
a commit of the repository (a branch or a tag name works too), after Naima has checked that the repository holds it. A move to a commit older than the pin, or
one that is not a descendant of it, is refused before `naima.json` is written; `--commit` moves it there on purpose and says so.

Commit the change to `naima.json`, and whatever the adoption step wrote, like any other change.

## Keep up with a stance

```sh
naima stance status
```

This lists the adopted stances, the commit each is pinned to, and whether a newer commit exists along the line the pin follows: the branch recorded with the
pin, else the stance's default branch when it holds the pin, else the branch that does. A commit older than the pin, such as the default branch's head when the
pin follows a development line the default branch has not merged, is never offered as newer. Nothing moves by itself. To take the newer commit, read what
changed in the stance's repository, then run `naima stance adopt ui` again. It moves the pin and runs the adoption step again.

The daily update check also looks at every adopted stance, and the greeting at the start of a session says, one line per stance, that a newer version exists.
When updates are off, none of this is asked.

## Examples

A stance may list example apps that follow its rules, as paths in its repository under `examples`. Once it is adopted:

```sh
naima stance examples ui
```

prints each example and where it is in the stance's copy in the tracker folder.

## Write a stance

A stance is written like any plugin ([extending Naima](extending-naima.md)), with two more manifest keys: `kind: "stance"`, which adoption checks, and the
optional `examples`.

A stance can also bring a method, the order its work is done in, as steps a gate follows
([steps as sub-goals](plan-with-epics-milestones-and-gates.md#follow-a-stances-method-steps-as-sub-goals)). It declares each method under `contributes.methods`
and lists `methods` under `optional`, so it still loads in a Naima without them:

```js
contributes: {
  methods: [{
    name: "design",
    title: "Design an interface",
    says: "from a mood board to the screens, each step chosen by the owner",
    steps: [
      { name: "mood-board", title: "Mood board", exit: "the owner chose a mood board among the variants" },
      { name: "palette", title: "Palette", exit: "the owner chose a palette among the variants" },
      { name: "screens", title: "Screens", exit: "the owner approved the screens" },
    ],
  }],
},
optional: ["methods"],
```

A step's `name` is lowercase letters, digits and dashes. Its `exit` says what must be true for it to close. A method has at least one step. A gate follows it
with `naima gate set <gate> --method <stance>/<method>`.

The repository holds `naima-plugin.json` at its root with `"kind": "stance"`, and `entry` naming `plugin/index.mjs`. For its adoption step, the plugin adds a
command named after its entry (`stance-<name>`) whose usage includes `adopt`. Checks that refuse a landing while they fail are `refuses` landing reports. The
hooks it wants in the agent tool are `agent-hooks`. To be listed by `naima stances`, it is published as `naima-stance-<name>` in the naima-project
organisation.
