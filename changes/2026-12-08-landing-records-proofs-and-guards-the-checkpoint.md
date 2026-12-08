---
title: A landing records its commit in every item it fixes, asks for a test, and guards the checkpoint
kind: fix
affects:
  - usage
  - api
---

`naima land` now adds its marker to the `commits` of every item it fixes, however the item is named: `--closes`, a claim of the branch, a `Fixes:` or `Closes:`
trailer of a commit it brings, or a `fixedOn` it sets. Before, only the items it was told to close were recorded, and `naima close` refused the others.

A landing that marks an item fixed, or closes one that is fixed, with nothing linked that verifies it is refused. The refusal names the item and the command
that links a test; `--no-proof "<reason>"` lands it, and the marker keeps the reason in a `No-proof:` trailer. A branch that merely touches an older fixed item
is not refused. `naima fix` takes the same option.

A checkpoint run silent past its `--stale` window fails at once, naming the run and the last thing it said it was waiting for, and `naima checkpoint --wait`
reads its runs every minute, so a stuck run is not waited for to the end of its budget.

The new landing check `checkpoint-code`, set by the option `checkpointCode`, runs the tests of the checkpoint's own code when a landing changes it. The docs
plugin contributes the landing check `reference-current`, set by the option `landingReference`, which compares the reference page with the manifests of the
landed commit; before, the name in `fastChecks` matched no check. `naima check` now says a name in `fastChecks` or `checkpointChecks` that no plugin
contributes.

A context made for a checkout of a commit (`contextIn`, `contextAt`) now carries the program's whole registry, as the project's own context does, so a check
that generates the reference from the manifests finds the same page there.
