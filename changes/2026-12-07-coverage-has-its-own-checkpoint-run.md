---
title: A checkpoint measures coverage in a run of its own, and a metric finds the files of its checkpoint's other runs
kind: feature
affects:
  - usage
---

A project can give a checkpoint a run for coverage beside its tests (`checkpointRuns` in the coordination options), and the coverage metric reads the share that
run wrote (a file metric with `awaits`), so the checkpoint's metrics run no longer runs the suite again. Two runs of a checkpoint on one host now work in
checkouts of their own: the first in the checkpoint's, each later one in a checkout named after it. A file metric with `awaits` looks for its file in the other
checkouts of its checkpoint on the host as well, since the run that writes it is not the run that reads it, and when the file of the tip's commit does not
appear in time the metric fails instead of reading the figures of an earlier commit.
