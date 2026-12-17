---
title: naima land undoes an earlier landing that was interrupted
kind: fix
affects:
  - usage
---

While a landing checks the branch tip's files in the main checkout, it keeps a note in the git directory. When a session ends in the middle, the next landing finds the note, puts the checkout back to the trunk's files and goes on, instead of refusing on staged changes.
