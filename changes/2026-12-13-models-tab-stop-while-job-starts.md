---
title: The Models tab's Stop works on a check, a generation or a run that is still starting
kind: fix
affects:
  - usage
---

In the Models tab, Stop pressed on Check all, Check, Generate, Run or Build in the moment between pressing it and the job's run being started on the server
did nothing: the job ran on to its end while its Stop button stayed. The Stop is now kept and the run is stopped as soon as it is started.
