---
title: A session starts fast in a repository with many branches
kind: fix
affects:
  - usage
---

`naima hello`, which runs at every session start, asked git one question at a time about each branch: with 32 branches that was some 400 git commands, and a
session could look stuck for many seconds. It now reads the history once and answers those questions from it, so the number of git commands no longer grows with
the branches. The network checks run together, beside the rest. The same holds for `naima stale` and `naima claims`.

The lines about work that only this machine holds ("On no remote", "Not pushed", "Not committed") no longer go missing when a start is slow.
