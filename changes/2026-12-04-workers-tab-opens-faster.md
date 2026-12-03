---
title: The Workers tab shows its content sooner on its first opening
kind: fix
affects:
  - usage
---

The ready queue behind the Workers tab asked git one question for each open worker worktree, and each question read the whole history for landing markers. It
now reads the markers once for all the worktrees and takes each branch's tip from the worktree list, so the first opening of the tab waits on far fewer git
processes, which matters most on Windows and on a busy machine.
