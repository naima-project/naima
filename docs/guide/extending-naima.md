# Extending Naima: writing a plugin

This page is for programmers who want Naima to do something specific to their project: a new [item](glossary.md#item) type, a field, a check, a command or a
way of proving something. To use a [plugin](glossary.md#plugin) someone else wrote, see [add a plugin someone gave you](add-a-plugin.md). Terms are in the
[glossary](glossary.md).

Almost everything in Naima is a plugin. The eight that ship with it ([first-party](glossary.md#first-party-plugin): `trackers`, `coordination`, `triage`,
`gates`, `beta-markers`, `verifier`, `docs`, `rules`) are written the way a project's own would be. The small core only loads them and runs what they declare.
The page ends with an example of using Naima for research instead of software.

## What a plugin declares

A plugin is a module whose default export is a factory. Given the project's options and a small API object, it returns a **manifest** listing what the plugin
adds, with documentation for each thing. [The reference](../reference/reference.md) is generated from these manifests. A plugin can add to any **extension
point**: item types, statuses, fields, relations, checks, views, gates, verifiers, commands, summary sections, rank terms and data migrations. A project can
declare new extension points too. Each one says what a contribution looks like and how it is checked. The full contract is in the
[plugin contract](../reference/plugin-contract.md).

## Rules a plugin ships

A plugin can ship [rules](rules.md) that apply in every project that loads it. `naima rules` lists them beside the project's own. Each rule is a Markdown file in
a folder of the plugin, and the manifest names the folder:

```ts
export default (): Plugin => ({ name: "mine", says: "…", home: import.meta.url, contributes: { rules: "rules/" } })
```

`home` says where the plugin is, so the folder is found next to its module. A plugin loaded from a `source` or a `replacedBy` gets it automatically. One the
program imports, like the first-party plugins, sets it to `import.meta.url`.

A file holds one rule: a short header between two `---` lines, the rule as plain paragraphs, then its reason under `## Why`:

```markdown
---
name: quiet-mode
title: Quiet mode
audience: agents
strength: must
ack: Quiet mode on
verifiedBy: agent
---

Routine steps stay silent: during a task, speak only to ask before a high-risk step.

## Why

The owner's attention is the scarcest thing in the work.
```

The header takes these keys and no others:

| Key          | What it holds                                                                                                                                                                                                                                                                                                                            |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`       | The rule's name, lower case with dashes. Required. Its id is `<plugin>/<name>`, which a project's `retire` option can name.                                                                                                                                                                                                              |
| `title`      | The rule in one line. Required.                                                                                                                                                                                                                                                                                                          |
| `audience`   | `agents`, `people` or `everyone`. Required.                                                                                                                                                                                                                                                                                              |
| `strength`   | `must` or `should`. Required.                                                                                                                                                                                                                                                                                                            |
| `ack`        | The phrase an agent gives back to acknowledge the rule, when it asks for one.                                                                                                                                                                                                                                                            |
| `enforcedBy` | The check or gate that enforces it, when one does. `naima check` reports a name that is neither.                                                                                                                                                                                                                                         |
| `verifiedBy` | How the rule is verified: the check or gate that verifies it, or `agent` for a convention the agent verifies by reading its own work against the rule. Left out, it is the `enforcedBy` check. `naima rules` shows it when it differs from that check, and `naima rules --json` always gives it.                                         |
| `covers`     | For a rule the agent verifies, the files it is about, from the project's root: a path, which covers everything under it, or a pattern with `*` and `**`. One value or a list. A landing that changes one of them without a recorded review of the rule gets a note ([below](#a-review-the-agent-records)). `{{setting}}` works here too. |
| `when`       | A condition on the plugin's settings, `<setting>=<value>`, or a list of them that must all hold. Without it, the file always applies.                                                                                                                                                                                                    |

The header is a strict subset of YAML read by Naima itself: one `key: value` per line, or `key:` followed by lines starting with `-` for a list. A value is
plain text or a string in double or single quotes. Quote a value that contains a colon followed by a space or `#`, or starts with a quote, a dash or another
YAML indicator. A nested map, a bracketed list, a multi-line value or an unknown key stops the project loading, and the message names the file, the line and the
problem.

The body is the rule, then exactly one `## Why` section. Wrapped lines of a paragraph are joined by a space. Files are read in the order of their names, so a
number in front sets the order (`01-quiet-mode.md`). Without the number and `.md`, the file's name is the rule's name, which the header's `name` must match.

Some rules depend on how the project configures the plugin. The plugin then names the folder together with its settings, each a piece of text:

```ts
contributes: { rules: { folder: "rules/", settings: { modelFirst: "advisory", adopted: " at commit 0123abcd4567" } } }
```

A `when` condition picks which file applies, so one rule can have a file for each setting, named `<name>.<variant>.md`: `02-behaviour-designed-from-a-model.md`
with `when: modelFirst=strict`, and `02-behaviour-designed-from-a-model.advisory.md` with `when: modelFirst=advisory`. A rule with no file whose condition holds
is not shipped, which is how the landing rule goes away when the trunk guard is off. `{{setting}}` in the title, text or reason is replaced by the setting's
value, which the plugin leaves empty where a phrase does not apply. A condition or `{{…}}` naming a setting the plugin does not give is refused, and so are two
files holding the same rule for the same settings.

### A review the agent records

No check can hold a rule verified by `agent`. The agent reads its change against the rule and records that it did, on the item the change lands with:

```sh
naima reviewed stance-ui/ui-consistent-help --item bugs/help-moves "the help link stays last in the header on every page, the new settings page included"
```

This writes one small file under `rule-reviews/` in the tracker, committed on the branch with the change. When the branch lands, `naima land` prints each review
it carries. If the landing changes a file such a rule `covers` and carries no review of it, `naima land` adds a note naming the rule, the files and this
command. The note does not stop the landing. `naima reviewed` refuses a rule that a check verifies, since `naima check` already runs that check.

## Sharing a project's vocabulary

When a plugin reads a field, type or relation it does not own (as `gates` reads the `fixedOn` field that `trackers` declares), it declares that it `uses` it. If
the owner is switched off or replaced, loading fails with a clear message instead of quietly doing nothing. Two plugins can also agree on a role, such as "the
field that marks an item fixed", so neither needs the other's field names.

## Extending another plugin's types and fields

- **Traits.** A type can carry a tag such as `fixable`, so a field can apply "to every fixable type" and keep working as types are added.
- **Additive `extends`.** A project or another plugin can add a status to an existing type (a `blocked` status on bugs) or a value to an existing field's list.
  It cannot redefine a status or move one between the open and done halves of a life cycle.

A status can also declare flags beside the built-in open/done one, such as `refutes: true` for a status that actively defeats a claim, and a map of which
statuses it may move to.

## Write-time hooks

Every write (creating an item, setting a field, linking, moving or closing) goes through hooks, in the order the plugins were loaded. A `beforeWrite` hook can
refuse the write with a message a person or agent can act on. An `afterWrite` hook runs once the write has gone through. With these a plugin can stamp a date,
reset a property to open when what it checks has changed, or refuse a status set by hand when only a passing verifier should set it.

## Hooks in the agent tool

A plugin can ask the agent tool to run one of its commands at a moment the tool knows, such as after every edit. It declares the hook under `agent-hooks` and
Naima writes it:

```ts
contributes: {
  "agent-hooks": [{
    name: "edit",
    says: "reruns the fast checks after an agent edits a file they read",
    tool: "<adapter id>",
    event: "PostToolUse",
    matcher: "Edit|Write|MultiEdit",
    command: [api.plugin, "hook"],
  }],
}
```

`tool` is the agent tool's adapter id, as `agents` in `naima.json` names it. `event` and `matcher` are in that tool's own terms. `command` is the naima command
to run, as a list of words. Naima marks the installed hook with its id (`<plugin>/<name>`) to find it again.

Naima installs the hook in the settings file the tool's adapter names, at `naima init`, `naima update` and `naima stance adopt`, and keeps the project's own
hooks. A changed declaration is rewritten in place. A hook whose plugin is no longer loaded is removed at the next `naima update`, and `naima check` notes it
until then. A plugin never writes the tool's settings itself.

## Views and proof currency

A [view](glossary.md#plugin) (`naima view <name>`) returns its data and a way to render it as text, so one view can be printed, exported as JSON or included in
Markdown without being computed twice. A check, gate or view may work asynchronously, for example by calling an external tool.

A property or test that passed once is not proven forever. If its statement, its verifier or its model has changed, the proof is stale and no longer counts.
[`naima close`](prove-and-close.md) runs every check first and refuses if any reports a problem with an item's proof, so a stale proof cannot close anything.

## Names

Every contribution gets a qualified id `<plugin>/<name>` (`gates/v1`, `trackers/fixedOn`). Data on disk keeps the short name, which resolves automatically while
one plugin declares it. If two plugins declare the same short name, Naima refuses to load and names both ids until `naima.json` says which is which with a
`rename` map.

## Configuring a plugin

Every plugin is configured under `plugins` in `naima.json`: `options`, `enabled: false` to switch it off, `replacedBy` to swap in a fork, and `checks` to weigh
its checks as `off`, `note` or `problem`. See [configuration](config.md) and [configure the project](configure-the-project.md).

## Plugins from outside the program

A project can point `plugins.<name>.source` at a file of its own (pinned by sha256) or a git repository (pinned by a full commit) without forking Naima.
[Add a plugin someone gave you](add-a-plugin.md) shows both. Such a plugin declares the contract version it was written for, so one written for an older Naima
fails to load with a clear message. It can import only a small, explicit set of functions from the core.

### Describing a plugin: naima-plugin.json

A manifest is what a module returns, so reading it means running the module. A plugin published in its own repository also describes itself as data in
`naima-plugin.json` at the repository root, so Naima and the people choosing it can tell what it is without running anything:

```json
{
  "name": "stance-ui",
  "kind": "stance",
  "entry": "plugin/index.mjs",
  "contract": 4,
  "examples": ["examples/calculator"],
  "attribution": { "name": "UI stance", "authors": ["make become"], "license": "MIT", "version": "0.1.0" }
}
```

- `name` is the plugin's name.
- `entry` is the path of its module in the repository, the `path` a project pins.
- `contract` is the plugin contract the module is written for, as in its manifest.
- `kind` is optional. `stance` marks a [stance](stances.md).
- `examples`, `attribution` and `compat` are optional and say what the manifest's say. `compat` is what an update of the plugin checks before anything is copied: `core.format` (a range `{ min, max }` of the core's data format it reads), `data.from` (the oldest format of its own data its migrations take) and `options` (names of options the project must have set) ([take an update](stances.md#take-an-update)).

The file and the module must agree. When a project loads a plugin from git and the checkout has a `naima-plugin.json`, Naima compares the entry with the pinned
path, and the kind, contract, examples, attribution and compat with the manifest's. If they differ, the plugin is not loaded and the message names each difference.
The name is not compared. `naima stances` reads only the file to tell a stance from a repository merely named like one.

## Data migrations

Each plugin keeps its own data-format number in `naima.json`. A plugin that renames a field or moves data contributes its own migration, which `naima update`
runs after the core's, so one plugin's migration never forces another's format to change. The core's are in [migrations](../reference/format.md#migrations).

## Trusting the source

Every run realigns the program directory to the source and commit `naima.json` names, and refuses to run rather than follow a change to either
([the rule](../reference/install-internals.md#every-run-aligns-the-program)). A verifier adapter that runs an external tool declares the programs it runs, so the launcher allows
exactly those.

## Two behaviours that affect every project

- **Slug uniqueness.** `naima new` checks the name it is about to give an item against unmerged work on every branch, so two people on separate branches do not
  give different items the same folder name. If a collision still happens, the item's id is used.
- **Triage fallbacks.** An item with no [impact](glossary.md#impact) or [priority](glossary.md#priority) is ranked in the middle of the scale. An item with no
  [effort](glossary.md#effort) is ranked as the worst case, because effort is never guessed ([triage](triage.md)).

## A worked example: adopting Naima for a data analysis

Nothing above is specific to software. A research group replicating a published study can track it like a codebase. File the work with
`naima new todos "redo table 2 from the raw survey"`, triage it, claim it in a [worktree](glossary.md#worktree), and close it only once a test item proves it.
Here the proof is a script that recomputes the table and a note that the new numbers match the paper. Bugs, todos and features cover most of this
([what Naima is for](../purpose.md) has more examples).

A plugin is needed only when the built-in types no longer fit, for instance when a group wants its own kind of item with a field naming the command that
reproduces it. `pack-analyses` ships with Naima as a minimal example, with one type and nothing else:

```json
"plugins": { "pack-analyses": {} }
```

```sh
naima new analyses "Table 2, rebuilt from the raw survey" --set command="scripts/table2.sh"
naima new tests "Rerun scripts/table2.sh and diff against table 2"
naima link <the test> verifies <the analysis>
naima set <the test> status=passed      # the rerun matched
naima set <the analysis> status=confirmed
```

An `analyses` item is proven like a requirement. `naima check` notes one that is confirmed without a passing test, and one that is proven but still
`proposed`. Its source
([`naima/src/plugins/pack-analyses/index.ts`](https://github.com/naima-project/naima/blob/main/naima/src/plugins/pack-analyses/index.ts)) shows how little a
non-software pack needs: one type, one field, and a check that reuses `verifies`/`verified-by`. For work with no command to rerun, such as a paper's sections
and reviews, see [Writing a paper: sections and reviews](paper-sections-and-reviews.md).
