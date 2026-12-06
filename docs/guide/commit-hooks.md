# Commit hooks and companion records

Records meant to be written "later" tend not to get written, like a fix that lands with no test to prove it, or a feature that changes with no note saying why.
So Naima asks for those records in the same commit that makes the change. The agents set this up and run the commands below for you, unless you want to do it
yourself.

## Companion rules

A companion rule says that when a commit makes a certain change, it must also carry a certain record. The change can be

- a file staged under a path (`"when": { "paths": ["src"] }`),
- any change to an item of a type (`"when": { "type": "features" }`),
- a field set to a new value (`"when": { "field": "fixedOn" }`), optionally on one type only.

The record it requires is exactly one of these:

| `requires`                  | holds when the same commit                                                 |
| --------------------------- | -------------------------------------------------------------------------- |
| `{ "type": "tests" }`       | changes an item of that type (another one than the item that triggered it) |
| `{ "field": "commits" }`    | leaves that field set on the item                                          |
| `{ "note": true }`          | changes the item's page, for example with a `naima note` on it             |
| `{ "link": "verified-by" }` | leaves the item linked by that relation, stored on either side             |

A rule on paths has no item of its own, so it can only require a change to an item of a type.

One rule is built in, `fixed-has-test`: setting `fixedOn` has to come with a linked test that verifies the item. `"builtin": false` switches it off. The project
adds its own rules in `naima.json`:

```json
"plugins": {
  "commit-hooks": {
    "options": {
      "companions": [
        { "name": "fix-names-commits", "when": { "field": "fixedOn" }, "requires": { "field": "commits" } },
        { "name": "source-has-test", "says": "a source change comes with its test", "when": { "paths": ["src"] }, "requires": { "type": "tests" } }
      ]
    }
  }
}
```

A malformed rule makes Naima refuse to load and name the rule, so a broken rule cannot quietly check nothing. To write a rule down for people as well, file it as
a [project rule](write-a-project-rule.md) with `enforcedBy` set to `companions`.

## Checking a commit before making it

```sh
git add -A
naima check --staged   # only the checks that read the staged change
naima hooks            # the rules, the watched paths, and whether the hook is installed
```

Each problem names the item, what it lacks and the rule, for example
`bugs/export-drops: no item is linked to it by verified-by — companion rule fixed-has-test: …`. `naima close` moving an item to the archive counts as one change
to one item, so a field the item already had does not trigger a rule again.

## The pre-commit hook

```sh
naima hooks install
git add naima-tracker/naima-data/hooks/pre-commit
git commit -m "Hold companion records in every commit"
```

`install` writes the hook into the data directory, where it is tracked like the rest of the tracker, and sets git's `core.hooksPath` to that directory. Do this
once per clone; every worktree of the clone shares the setting. The hook starts Naima only when a staged file is under the data directory or under one of the
rules' paths, and then runs `naima check --staged`. Any problem it finds stops the commit. Any other commit costs one `git diff`.

- `git commit --no-verify` skips the hook. Say why in the commit message.
- A hook already in `.git/hooks/pre-commit` still runs, first.
- If `core.hooksPath` already names another directory, `install` refuses. `--force` points it at Naima's directory and records the other directory in `chained-hooks-path` there, so that every hook Naima writes runs the other directory's hook of the same name too, and none stops running. Commit that file with the rest.
- `naima hooks uninstall` gives `core.hooksPath` back to the recorded directory, or unsets it when none is recorded, when it names Naima's directory, and leaves anything else alone.
- After changing the rules, run `naima hooks install` again. The hook-current check fails while the committed hook watches different paths from the rules.

## The trunk guard

The same folder holds a second hook, `reference-transaction`, which `naima init` and `naima update` write without being asked. It refuses a commit, merge or
fast-forward of the trunk made by hand, so that work goes through an item, its worktree and `naima land`
([the rule](rules.md#every-change-goes-through-an-item-and-lands)). It ignores every ref other than the trunk, and for the trunk it runs `naima guard-check`.

`core.hooksPath` is a setting of one clone, not a committed file, so someone who clones the project has the hooks but not the setting. Their first run of Naima
sets it and says so in one line. For every hook name that git knows and Naima does not write, the folder holds a stub that runs the hook of that name in
`.git/hooks`, so the clone's own hooks keep working. After `naima hooks uninstall` the setting stays unset in that clone.

```sh
naima guard        # on or off, and whether it runs in this clone
naima guard off    # turn it off for the project: recorded in naima.json, the hook removed
naima guard on     # turn it back on
```

Commit `naima.json` and the hook after changing the guard. That commit goes straight on the trunk, since the guard lets it through.

Setup commits go straight on the trunk too, each with a `Naima-Setup:` trailer that the command already carries: the installer's first commit (`install`), its
move of a copied program to a git clone (`migrate`), and the update that brings the guard into a project whose trunk lacks it (`update`). The guard takes such a
commit only when it touches nothing but the tracker folder, `AGENTS.md` and the files each agent tool's setup writes (its entry file such as `CLAUDE.md`, and its
settings such as `.claude/settings.json`). Once the guard is on the trunk, an update is landed through an item like any other change.

Each checkout runs the main checkout's copy of the hooks, so a branch made before the program moved is guarded like the trunk. When the program changes without
`naima update` writing the hooks, `naima hello` in the main checkout rewrites them and prints the commit to make. The trunk takes that commit without a
`Trunk-reason:`.

When the tracker is kept as a repository of its own ([sibling mode](private-tracker.md#sibling-mode)), that repository runs the same hook, and its trunk is guarded
too. Naima commits every write to it with a `Naima-Command:` trailer naming the command, which the hook recognises without starting Naima. The tracker's trunk
takes those commits, landing markers and commits with a `Trunk-reason:` trailer, and refuses any other commit made by hand.

### Guarding the trunk on the server

The hook guards only a clone that runs it. A clone made elsewhere, a clone before its first run of Naima, or a tool that skips hooks can still push the trunk.
When the code's `origin` is on GitHub, the server can refuse those pushes too. Naima says so when it installs the guard and in `naima guard`, but never turns
the protection on by itself. That is the owner's decision and command.

```sh
naima guard server           # make the ruleset on GitHub, with the GitHub CLI
naima guard server --print   # only say the ruleset, the request and the web page
```

`naima guard server` makes a branch ruleset named `naima: only the coordinator pushes the trunk`. It refuses an update, a deletion or a force-push of the trunk
from everyone except the repository's admins, and the coordinator pushes as an admin. It needs the GitHub CLI, `gh`, signed in with an account that may
administer the repository, and does nothing if the ruleset exists. Without `gh`, or with `--print`, it sends nothing and prints the ruleset as JSON, the `gh api`
and `curl` requests that make it, and the repository settings page where it can be made by hand.

Every option is in the [reference](../reference/reference.md#commit-hooks).
