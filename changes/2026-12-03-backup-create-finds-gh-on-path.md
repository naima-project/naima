---
title: naima backup create runs a gh found on the PATH outside the project
kind: fix
affects:
  - usage
---

`naima backup create` stopped with "gh is outside the project" when gh was in a folder of the PATH outside the project, for example the Deno bin folder. It now
looks in the folders of the PATH that hold gh, and only there, and runs the gh it finds. A gh in Naima's own tools folder is found as before.
