---
title: The UI's change feed no longer says one commit as two events
kind: fix
affects:
  - usage
---

When a commit was made while the UI's watch took its look at the project, the look could hold the new HEAD with the old branches. The feed then said the commit
and the branch move as two events, and a window refreshed twice. The look is now taken again when HEAD moved while it was read, so one commit is one event.
