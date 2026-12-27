# Configure the project

Most projects need no configuration, because every first-party [plugin](glossary.md#plugin) is on, with defaults worked out from the repository. What you do
need goes in one file, `naima-tracker/naima-data/naima.json`, under `plugins`. The agents make these changes for you. You can also edit the file, run
`naima check`, and commit it. [Configuration](config.md) lists every key and its default.

## Add a release gate

```json
{
  "plugins": {
    "gates": {
      "options": {
        "gates": {
          "v1": { "title": "First release", "says": "what the first release waits on", "holdsOn": "code" }
        }
      }
    }
  }
}
```

Then put [items](glossary.md#item) on it with `naima set <item> gate=v1`, and see where it stands with `naima gates v1`. What `holdsOn` means is explained in
[gates](read-the-board.md#gates). Add `"fullSuite": true` to make it wait for every property and test suite of the project as well
([a release gate](read-the-board.md#a-release-gate-waits-for-the-full-suite)).

## Define the values a field takes

`area` and `kind` are free text until the project lists their values. Each listed value has a title and says what it means, so a guessed value isn't grouped as
if it were agreed.

```json
{
  "extends": [
    {
      "field": "area",
      "values": {
        "cli": { "title": "Command line", "says": "the naima command and its output" },
        "docs": "the guide and the reference"
      }
    },
    { "field": "kind", "values": { "code": "a change to the program", "tester": "a gesture the tester role performs" } }
  ]
}
```

Each value is a string saying what it means, or `{ "title", "says" }`. A plugin can add values to the same list. The list is open: `naima check` reports a value
that isn't on it as a note, naming the items that hold it, and changes none of them. Define the value or set those items to one on the list. To make an off-list
value fail the check, weigh the core's `values` check as `problem` ([below](#make-a-check-stricter-or-quieter)). `naima types` prints every list, with each
value, how many items hold it, and a mark on the off-list values.

The values of `area` are the project's topics. Once they are listed, Bugs and Features in `naima ui` are divided by topic, in the order of the list, and an item's
topic is chosen from it. An item with no topic is shown last, under "No topic yet".

`gate` and `epic` have fixed lists: the gates that have been contributed and the epics that have been filed. Anything else fails the check. Add a new value, with
its meaning, in the commit that first uses it.

## Make a check stricter, or quieter

Each [check](glossary.md#check) can be weighed as `problem` (it fails `naima check`), `note` (it is only reported) or `off`. The setting goes under the plugin
that declares the check:

```json
{ "plugins": { "core": { "checks": { "duplicates": "problem" } } } }
```

The [reference](../reference/reference.md) says which plugin declares which check.

## Switch a plugin off

```sh
naima plugin disable beta-markers
```

This sets `{ "plugins": { "beta-markers": { "enabled": false } } }`. While the plugin is off, everything it declares (types, fields, checks and commands) is gone.
`naima plugin enable beta-markers` turns it back on. An opt-in plugin that starts a program, such as `verifier-mcrl2`, stays off until enabled the same way.

## Give a plugin its options

```sh
naima plugin set beta-markers 'paths=["src"]'
```

This sets `{ "plugins": { "beta-markers": { "options": { "paths": ["src"] } } } }`. The value is read as JSON when it parses (a list, a number, `true`) and as a
string otherwise. The command is refused if the plugin declares no option of that name. An empty value (`paths=`) removes the option. `naima plugin show <name>`
prints a plugin's options and what the project has set. Every option and its default is in the [reference](../reference/reference.md).

One option changes what every agent must do. By default each write of free text or a file to the tracker is signed against the no-leaks checklist with
`--revised` ([the rule](rules.md#free-text-and-files-are-signed-against-the-no-leaks-checklist)). A project whose tracker never leaves one machine can turn this
off with `naima plugin set privacy signed=false`, and back on with `naima plugin set privacy signed=`.

## Keep Naima out of your own tools

Tools such as `deno check`, `tsc` and `prettier` read every file in the project, Naima's program files included. `naima init` prints the line that excludes
`naima-tracker/naima/` from each configuration it finds, and `naima init --write-excludes` writes it ([the host's own tools](../reference/install-internals.md#the-hosts-own-tools)).

## Move the data

See [moving things](tracker-folder.md#moving-things).

To add a plugin someone gave you, see [add a plugin](add-a-plugin.md).
