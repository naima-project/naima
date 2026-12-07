---
title: A checkpoint's checkout sees the released version tags, and a checkpoint command that starts with cd runs
kind: fix
affects:
  - usage
---

A checkpoint's checkout on a host took its copy of the product from the host's own product checkout, which never received the product's tags, so the site's
version badge test saw an older newest tag than the one released. The checkpoint now sends the product's version tags (`v*`) to that checkout along with the
tip, and the checkout it makes fetches them, also when it was made before.

A checkpoint command is run at low priority through `nice`, which runs one program: a command that starts with the shell's own `cd`, or chains several
commands, failed with "nice: cd: No such file or directory". Such a command now runs as a whole under `nice` through a shell.
