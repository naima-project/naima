---
title: A run its host no longer knows no longer holds the check plan, and run clean removes it
kind: fix
affects:
  - usage
---

A run started on a host stayed in the local list as "unknown" after the host forgot it, and the check plan counted it as the person's own heavy work, so a
checkpoint was stopped for runs that had ended days before. Run clean refused such a run with the host's answer, "no run here", so its record had to be moved
aside by hand.

A run that its host answers it does not know is now over: the check plan does not wait for it, and run clean removes its record here, saying that the host no
longer knows it. A host that cannot be reached is no proof, so its runs still count; except a run long past its time budget (an hour or more), which cannot
still be running and no longer counts either.
