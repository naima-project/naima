---
title: Closing many items takes one reading of the checks
kind: fix
affects:
  - usage
---

`naima close` ran every check of the project for each item it closed, and asked git twice about each closed item's commit, so on a large tracker one close took
a minute or more. It now takes several items, `naima close <item>...`, and runs the checks once for all of them. An item that cannot be closed is reported and
the others still close. `naima land` closes the items it proved the same way. The commits on the trunk are read in one git call, which makes `naima check`
faster too.
