---
title: The item a row opens in the drawer is no longer read behind the screen's other reads
kind: fix
affects:
  - usage
---

Since the page reads a few views at a time, the item that a row opens in the drawer could wait behind the reads of the screen shown, and on a slow host the
drawer was there for seconds without the item's words. What a person has just asked for, the item and its chain in the drawer, now goes out at once, ahead of
the queue and not counted against the few reads under way.

The reads of an earlier screen or of the prefetch are at most one at a time now (before, two), so that a connection is always free for the item and for the code
of a screen opened meanwhile.
