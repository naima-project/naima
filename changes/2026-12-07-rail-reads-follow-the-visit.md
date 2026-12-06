---
title: The first opening of the Map no longer waits behind the reads of the first screen
kind: fix
affects:
  - usage
---

The Map draws nothing until the rail's map of the lines of work is read, and the page asked for that read once, after the reads of the first screen. A tab opened
meanwhile put those reads in an earlier visit, which goes out one at a time, so the rail's read came last, a second or more after the click (five seconds on
Windows). The rail's read, which no screen owns, now goes out with the visit of a screen that draws from it (the Map, the Roadmap, the Goals), with that screen's reads.
