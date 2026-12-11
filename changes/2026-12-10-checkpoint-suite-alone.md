---
title: A checkpoint suite can run alone on its host
kind: feature
affects:
  - usage
---

A suite in the coordination option `checkpointRuns` can be marked `"alone": true`. A checkpoint then starts it only when every other run on its host is over, so a suite that times the UI, such as the UI stance check's speed budget on a mid-range phone, measures on an otherwise idle host instead of failing from the load of the other suites. It runs in a checkout of its own, like any later suite on the host, and the checkpoint stays pending until it ends. A suite with nothing else on its host to wait for starts at once, as before.
