---
title: A stance's pin is compared along the line it follows, moves only when the copy succeeds, and can be set to a commit
kind: fix
affects:
  - api
  - usage
commands:
  - changed stance
options:
  - added plugins.stance-<name>.source.branch
---

The greeting and `naima stance status` offered the head of the stance's default branch as a newer version even when it was older than the pin, because the pin
follows a development line the default branch has not merged. A newer version is now looked for along the line the pin follows (the branch recorded with it,
else the default branch when it holds the pin, else the branch that does), and a commit older than the pin is never offered.

`naima stance adopt <name>` now has `--commit <hash>`, which pins a commit of the stance's repository after checking that it exists, and `--branch <name>`,
which follows another branch and records it as `branch` in the pin. A move to a commit older than the pin, or not a descendant of it, is refused before
`naima.json` is written; `--commit` moves it there on purpose. The pin also moves only once the stance's adoption step has succeeded: when the step stops, the
pin is put back as it was.
