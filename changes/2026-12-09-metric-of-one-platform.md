---
title: A metric can be taken on one system only
kind: feature
affects:
  - usage
---

A metric may name the system it is taken on, `"platform": "windows"`, `"linux"` or `"macos"`. On another system `naima metrics run` leaves it out and says so. A
time measured on the Windows host no longer fails the metrics run of a checkpoint on Linux, or is read from the Linux run.
