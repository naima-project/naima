---
title: A metric reads the results a test run wrote, and waits for them when that run is still going
kind: feature
affects:
  - usage
---

A metric that reads a file can now say `awaits`: how long to wait for the file, and for it to hold the commit being measured when it names one (`"10m"`). The
metrics run of a checkpoint reads the number of tests, the time of the tests and the coverage from what the checkpoint's own test run left, and no longer runs
the whole suite again to find them. The guard that ends a silent command moved to the long-work plugin, which owns the process helpers it uses.
