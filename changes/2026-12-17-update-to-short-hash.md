---
title: naima update --to takes a short hash of a commit on the source's main
kind: fix
affects:
  - usage
---

`naima update --to <hash>` resolved a short hash only when the program already held the commit, so a short hash of a
fresh commit on the source's main was refused and asked for the full one. It now fetches the followed branch's head and
looks again, as it does for a release.
