---
title: The metrics plugin reads the checkpoint folders through the core's public API
kind: fix
affects:
  - metrics
---

The metrics plugin imported the core's checkpoint-trees file directly, which the architecture test refuses: a plugin may import only the core's public API. The
three lookups it uses (checkpointRunsDir, siblingRuns, siblingTrees) are now exported from core/api.ts and the plugin imports them there.
