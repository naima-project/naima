---
title: A triage queue for newly filed items, with a view and three actions for the UI
kind: feature
affects:
  - usage
  - data
commands:
  - added view queue
---

`naima view queue` lists the items filed in the last 14 days and not yet triaged, oldest first, and the ones snoozed aside. The UI reads the same list
as its view `triage`, and decides each item with the bridge's actions `triage-accept` (the item, a goal or release and a priority: naima triage set),
`triage-snooze` (the item and a day: naima set snoozedUntil) and `triage-merge` (the item and the item it is merged into: naima close --wont-fix), besides
the existing `wont-fix` to decline. A new field, `snoozedUntil`, holds the day a snoozed item comes back to the queue.
