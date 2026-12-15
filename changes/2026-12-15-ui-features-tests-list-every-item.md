---
title: Features and Tests list every item, release by release
kind: fix
affects:
  - usage
---

In the UI, "What matters, release by release?" on Features held only the open features, and on Tests only the tests failing,
waiting for the owner or never passed, so a project with nothing open or failing, and no releases, showed nothing there. The
section now lists every feature, shipped and withdrawn too, and every test, passed and withdrawn too, in a card a release: the
releases not yet reached first, the nearest first, then those reached, the newest first, then No release for the items on no
release gate. Each row opens the item's page in the centre column. A key number that counts items (Open, Asked and Built on
Features, Failing and Passing on Tests) leads to those items alone, and Show every one brings the others back; Holding links to
Properties.
