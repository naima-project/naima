---
title: A checkpoint on a host runs the program the lock names
kind: fix
affects:
  - usage
---

A checkpoint's own checkout on a host took its tracker program from the host's own program, whatever commit that was, so the lock check and every naima
command of the suite ran a program older than the one under test. The checkout now takes the program at the commit the lock names, from the product
checkout the checkpoint has just made or else from the host's program. The host's own program is used only when neither holds that commit, and the run
says so in its log.
