---
title: The trunk guard accepts the landing's record for every item the branch fixed
kind: fix
affects:
  - usage
---

The commit land makes after a marker, which records the marker in the items the branch fixed, was refused by the trunk guard for an item the landing did not close (a landing with --no-proof, --tracker-only, or an item fixed and waiting for its proof), and was left uncommitted. The guard now accepts the record for any item that is marked fixed, and a marker that closes nothing can be followed by one.
