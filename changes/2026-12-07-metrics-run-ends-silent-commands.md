---
title: A metrics run ends a command that prints nothing, and leaves none of its processes running
kind: fix
affects:
  - usage
---

A metric's command and a suite's command had no limit: one that stood still, such as a test suite waiting on a browser on Windows, held the whole metrics run
until its time budget, hours later, with nothing said. Every command of `naima metrics run` now runs under a guard. A command that prints nothing for 20 minutes
is ended with every process below it, the run names the processes it was waiting for, and the metric or suite reports that failure. `silence` on a metric or a
suite sets another limit (`"45m"`). When a command ends, whatever it started and did not end is ended too: on Windows the command's processes are held in a job
object, so a browser whose test process has gone ends with it.
