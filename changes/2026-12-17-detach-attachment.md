---
title: naima detach takes an attachment out of an item
kind: feature
affects:
  - usage
---

`naima detach <item> <name>` removes an attachment and its record of whose it is, so a wrongly named one no longer
leaves a stale record that `naima check` flags. A folder it empties is removed too.
