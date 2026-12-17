---
title: naima land keeps its interrupted-landing note in Naima's state folder, where every command may write
kind: fix
affects:
  - usage
---

The note a landing keeps while the main checkout holds the branch tip's files was written in the git directory, which the launcher's write fence refuses, so a landing failed with "may not be written". It is now in Naima's state folder in the git directory, the one place outside the tracker folder every command may write. A landing through a program that is a link to a clone, at the lock or at another commit, runs as before.
