---
title: A failed checkpoint run's reason is its failure, not a notice
kind: fix
affects:
  - usage
---

`naima checkpoint --status` and the bug a failed run files give the last line of the run's log as the reason. When that line was a NAIMA-MESSAGE notice the program prints (an overdue goal, for one), the notice was shown instead of the failure. The reason now skips NAIMA-MESSAGE lines and blank lines, and names the last line that says something of the run.
