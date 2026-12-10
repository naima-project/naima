---
title: The checkouts a check makes on a Windows host take paths longer than 260 characters
kind: fix
affects:
  - usage
---

A checkpoint's or a landing's check makes a checkout of its own on its host. On a Windows host whose git had no `core.longpaths`, that checkout failed with "Filename too long" for the deep attachment folders of a tracker, and the landing was refused. Every git step Naima writes for such a checkout on a Windows host now carries `-c core.longpaths=true` (the submodule's checkout included), and the checkout's own config keeps it. A host needs no `git config --global core.longpaths true` any more.
