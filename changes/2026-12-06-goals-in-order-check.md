---
title: A goal that is done before a goal it comes after is a problem
kind: feature
affects:
  - usage
---

A new check, goals-in-order, reports a goal whose items are all settled while a goal ordered before it, by `after`, version or due date, neither holds nor is finished, and names the open goals. A goal with no items, one whose version is released and one that was superseded are not held to it.
