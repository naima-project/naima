---
title: A checkout that only serves runs sent to it no longer starts the planned checkpoint by itself
kind: fix
affects:
  - usage
---

Naima starts a milestone's planned checkpoint on its own, at a landing and at the hourly tick, which any Naima command in the checkout can trigger. In the checkout of a remote host, where a person ran a first command to check it, that started the planned half checkpoint there; it failed for lack of the hosts its runs name and wrote its findings into that checkout's tracker. A planned or background check is now started only on a machine that declares every host its checks run on (the checkpoint runs and the verify host, in naima.json or in the private hosts file). Otherwise nothing starts and the check plan says that the check is due and not started, and why. A project whose checks all run on this machine is unaffected.
