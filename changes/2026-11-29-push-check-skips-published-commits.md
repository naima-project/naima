---
title: A push never re-reads a commit already published on any remote branch
kind: fix
affects:
  - workflow
commands:
  - changed push-check
action: Run naima update.
---

`naima push-check` read every commit between the remote's tip and the pushed one, so an old commit already published in another branch of the remote, but not
yet in the pushed branch, was refused again for its message, and could only be reworded by rewriting the history of branches already published. It now reads only
the commits no remote-tracking branch holds, as it already did for a new branch. Every new commit is checked as before.
