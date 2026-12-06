---
title: A checkpoint records the project's metrics, measured on its host
kind: fix
affects:
  - usage
commands:
  - changed metrics
  - changed checkpoint
---

A checkpoint recorded no metric, so the Metrics view's ranges stayed empty. When the project declares metrics and the data holds no record of the tip, a
checkpoint now starts a run named `metrics` on the host named by the option `verifyHost`, in the checkout of the tip, which measures and records them there.
With no such host it says that it records none: the metrics include the whole test suite and the coverage, and are never measured on the machine the checkpoint
starts from.

`naima metrics run --record --emit` ends with the record as one line and exits 0 although a number misses its bound; only a number that could not be taken fails
it. `naima checkpoint --status` reads that line when the run is over and writes the record in the data directory, so it is committed with the checkpoint's own.
