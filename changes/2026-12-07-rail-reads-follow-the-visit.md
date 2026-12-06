---
title: The first opening of the Map no longer waits behind the reads of the first screen
kind: fix
affects:
  - usage
---

The Map draws nothing until the rail's map of the lines of work is read, and the page asked for that read once, after the reads of the first screen. A tab opened
meanwhile put those reads in an earlier visit, which goes out one at a time, so the rail's read came last, a second or more after the click (five seconds on
Windows). The reads no screen owns, the rail's among them, now go out with each visit of a screen, with that screen's reads.
