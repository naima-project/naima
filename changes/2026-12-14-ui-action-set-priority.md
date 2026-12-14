---
title: The UI can set how urgent an item is
kind: feature
affects:
  - usage
---

The UI's bridge has a new action, `set-priority`, which runs `naima set <item> priority=<priority>` under `naima run` in the person's name, as
the other actions of an item's page do. It takes exactly two plain arguments, the item and one of `now`, `next`, `later` or `parked`, and refuses
anything else. The new UI uses it for Set its urgency on a bug's page.
