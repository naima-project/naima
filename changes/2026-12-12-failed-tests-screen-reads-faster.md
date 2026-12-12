---
title: The Failed tests screen opens faster on a large tracker
kind: fix
affects:
  - usage
---

Opening a screen that asks several live views at once (Failed tests asks three) read the tracker's items again for each view; views asked within a second of one that read them now share that read, and an action, a change seen by the changes feed or a closed window still makes the next view read them fresh. Reading the items also looks at each file once instead of checking it exists and then reading it, and the metrics' timeline asks git for its commits in one log instead of two. On the Windows host the screen's own reads went from about 650 ms to about 400 ms.
