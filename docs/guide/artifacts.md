# Make and keep artifacts

An [artifact](glossary.md#artifact) is something you keep: an analysis, a profile, a report, a dataset, a figure for a paper. The item says when it is due,
which files it consists of and, once delivered, what it was made from. That lets you make it again, and lets `naima check` tell you when it no longer matches its
data.

## Plan one

An artifact starts as `planned`, usually with a date. Link the todo that will make it with `produces`.

```sh
naima new artifacts "Profile of the new engine against the old one" --set due=2026-11-01
naima new todos "Profile both engines on the benchmark suite"
naima link todos/profile-both-engines-benchmark-suite produces artifacts/profile-new-engine-against-old-one
```

Set it `in-progress` while you work. Before delivering, name its files and its inputs, both as paths from the project root.

```sh
naima set artifacts/profile-new-engine-against-old-one files=reports/profile.md,reports/profile.csv inputs=bench/results
```

`files` are the files you keep; a file attached to the item counts too. `inputs` are the files or folders it is made from. If it is made from the result of a
test, a property or another artifact, link that item with `uses` instead:

```sh
naima link artifacts/profile-new-engine-against-old-one uses tests/sequential-reference-timings
```

## Deliver it

Delivering is a change of status, so no separate command exists.

```sh
naima set artifacts/profile-new-engine-against-old-one status=delivered
```

Naima refuses if a file in `files` is missing or if there are no files. Otherwise it records two fields that nobody sets by hand. `madeFrom` holds the commit,
one digest over the inputs and the items it uses, and the moment. `deliveredOn` holds the day. The delivery shows in `naima diary` on that day.

## When it goes out of date

`naima check` adds a note when an artifact is past its due date and not delivered, when a delivered artifact's inputs changed or an item it uses has a new
result, or when a planned artifact has nothing that produces it.

To make it again, set it `in-progress`, regenerate it and deliver it again, which records the new inputs. To keep the old version, create a new artifact
instead, link it with `supersedes` and set the old one to `superseded`.

```sh
naima new artifacts "Profile of the new engine against the old one, v2"
naima link artifacts/profile-new-engine-against-old-one-v2 supersedes artifacts/profile-new-engine-against-old-one
naima set artifacts/profile-new-engine-against-old-one status=superseded
```

Fields, statuses and the check are in the [reference](../reference/reference.md), under the planning plugin.
