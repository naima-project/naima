---
title: naima check in a clone with no local trunk branch says so once
kind: fix
affects:
  - usage
---

In a clone with no local trunk branch, the check that every closed item names a commit reachable from the trunk reported each closed item as failing. It now reads the trunk from origin's branch when there is one, and otherwise reports one problem that names the missing trunk.
