---
title: naima checkpoint --wait waits for a suite marked alone, which starts once its host is free
kind: fix
affects:
  - usage
---

`naima checkpoint <gate> --wait` stopped with exit 2 and "no run ... here" when a suite of the coordination option `checkpointRuns` was marked `"alone": true`, since that suite is not started while other runs on its host go. The wait now waits only on the runs that have started, settles the checkpoint as `naima checkpoint --status` does (which starts the alone suite once its host is free), goes on waiting for that suite once it runs, and returns when the checkpoint has passed or failed.
