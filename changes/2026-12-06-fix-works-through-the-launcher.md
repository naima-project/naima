---
title: naima fix run through the launcher no longer stops after opening its worktree
kind: fix
affects:
  - usage
---

`naima fix` files the item, opens its worktree and writes the claim there. Run through the launcher, which lets the program read and write only inside the
project, it then stopped with "outside the project", because it read the claim and the item's meta.json in the new worktree, which stands outside the project,
directly. It now reads and writes those files through git, as `naima open` writes the claim, so the fix goes on to commit and land.
