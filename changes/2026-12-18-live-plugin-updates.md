---
title: Stances and plugins are updated in a live tracker with a diff, a compatibility check, a rehearsal and a way back
kind: feature
affects:
  - usage
---

`naima stance diff|update|rollback <name>` and `naima plugin diff|update|rollback <name>` update a pin in a tracker that is
in use. `diff` shows the commits, the files and the changes in `naima-plugin.json` between the pin and the newer commit,
without running the new code. `update` checks the plugin's new `compat` field (the core data format it reads, the oldest
format of its own data it migrates, the options it needs), rehearses the pin move and the data migrations on a copy of the
tracker and runs the project's check on it, and only then moves the pin, on a branch, never on the trunk, recording the
previous pin and the files the migrations changed. `rollback` restores them, or restores nothing when they changed since.
The order of these steps is a state machine modelled in mCRL2, with its properties checked, and the code runs the machine
naima-codegen generates from it. A plugin pinned to a commit is imported under that commit, so a process that loads one
plugin at two pins runs each pin's own code.
