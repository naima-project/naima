---
title: A landing can send its commit to a Windows landing host
kind: fix
affects:
  - usage
---

A heavy check that a landing runs on a Windows host receives the commit as a file copied with `scp`. The launcher let `naima checkpoint` run `scp` and not `naima
land`, so such a landing was refused with "this command may not run it". `naima land` may run it now.
