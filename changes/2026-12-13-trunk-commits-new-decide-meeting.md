---
title: naima new, decide, meeting, gate, event and the other item-writing commands commit their own writes on the trunk
kind: fix
affects:
  - usage
  - workflow
---

With the tracker in the code's repository, `naima new`, `naima decide`, `naima meeting`, `naima gate`, `naima event`, `naima link`, `naima unlink`,
`naima spec`, `naima triage`, `naima priority`, `naima confirm` and `naima epic` run on the trunk now commit what they wrote to the tracker data themselves, as
`naima set` and `naima note` already did, in one commit with a `Naima-Command:` trailer that the trunk guard takes. Before, their writes stayed uncommitted, a
hand commit of them was refused, and an item just filed could not be opened, since `naima open` cuts its branch from the trunk's commit.
