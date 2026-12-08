---
title: A checkpoint's metrics run reads the results of the runs it waits for, and stops at once when none can write them
kind: fix
affects:
  - usage
---

The metrics run of a checkpoint waits for the test results and the coverage figure that the checkpoint's other runs write, each in a checkout folder of its own.
The launcher fenced the metrics run to its own folder, so it could not look in the others and waited its full 10 minutes for a file that was already there. The
launcher now lets `naima metrics run` read the other checkouts of its checkpoint and the records of the checkpoint's runs, and nothing more. When the other runs
of the checkpoint have all ended and none wrote the file, or there are none, the wait ends at once and says which run failed.
