---
title: The UI works on its own project only, with History, Health and Goal progress redrawn
kind: behaviour-change
affects:
  - usage
---

A project's Naima now reads only its own project. The All projects screen is gone, together with the UI bridge's view
that read the tracker of every project known on the machine; its old address opens the project's Home. The switcher of
recent projects stays, and it only opens another project with that project's own Naima.

The UI's new screens: History lists everything that happened as a ledger of days, and the Diary is a filter of History
rather than a page or a block of Home. Health groups the metrics by what they are about, each chart framed with its
scale and its time span, and holds the failed tests and the coverage. Goal progress shows one goal, with a framed
burn-down. The project's Home keeps every section in its place while it loads, and every action on it shows its cue at
rest.
