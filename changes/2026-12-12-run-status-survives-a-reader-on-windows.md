---
title: A run's supervisor no longer dies on Windows when its record is being read
kind: fix
affects:
  - usage
---

On Windows a rename over a file another process is reading at that moment is refused. The supervisor of a run rewrites its status file each beat through a rename, and `naima run`, `naima wait` and the UI read it all the time, so under load a beat could fail, the supervisor ended on the error, and the run was reported crashed with "its supervisor is gone and no end was recorded" while its command was fine or had just started. A record is now written again after a short wait when the rename is refused, for up to five seconds, and a beat that still cannot be written is left to the next beat instead of ending the supervisor.
