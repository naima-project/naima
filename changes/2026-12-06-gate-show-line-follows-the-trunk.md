---
title: naima gate show --line counts a goal's items as the trunk gates them
kind: fix
affects:
  - usage
---

On a line's tip the copy of an item the owner had moved to another goal on the trunk still counted on the line's goal, so `naima gate show --line` and the check that a line may land counted work that was not the goal's. An item the trunk holds and does not gate on the goal is now left out of the count, and the verdict follows what is left.
