---
title: A checkpoint wakes a sleeping host before it sends, and sends the version tags with the product's commit
kind: fix
affects:
  - usage
---

A checkpoint sent the product's version tags to a host in a transfer of their own, after the commit, and a host that had gone to sleep in between ended the
run (the suite on Windows failed with "Operation timed out"). Naima now wakes the host (a connection attempt to its ssh port) before each transfer and before
every new try of one, and the version tags travel in the same transfer as the product's commit: one connection and one run of tries instead of two.
