---
title: naima messages ack commits the acknowledgement
kind: fix
affects:
  - usage
---

naima messages ack now commits the message's changed files as a tracker write by the command, which the trunk guard accepts, instead of leaving them modified on the trunk. A tracker kept in a repository of its own is committed by the run as before.
