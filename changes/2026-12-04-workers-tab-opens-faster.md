---
title: A tab opened just after the page opens no longer waits for the page's other reads
kind: fix
affects:
  - usage
---

As the page opened it asked some twenty views at once, and a second later it read the screens nobody looks at. The browser keeps six connections to the server,
so a tab opened in those seconds waited for a free connection, first for its own code and then for its reads; on Windows, where the views take longer, the first
opening of the Workers tab took several seconds. The page now has three reads under way at most, those of the screen visited last first, and two for the reads
of an earlier screen or of the prefetch, so that a tab opened meanwhile finds connections free.

The ready queue behind the Workers tab also asked git one question for each open worker worktree, each reading the whole history for landing markers. It now
reads the markers once for all the worktrees and takes each branch's tip from the worktree list.
