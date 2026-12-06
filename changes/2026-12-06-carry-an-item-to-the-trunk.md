---
title: naima carry copies an item filed on a branch to the trunk under its own id
kind: feature
affects:
  - usage
---

A new command, run on the trunk, copies an item from a branch as it was filed (its folder, id, title, fields and links) and commits it, so that the landing of the branch meets the same item and not a second one of the same title. The copy is taken from the commit that added the item, and the item is refused when the trunk holds it already.
