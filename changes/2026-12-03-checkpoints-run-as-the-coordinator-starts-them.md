---
title: A checkpoint runs in a checkout of its own on a host, and is never stopped as the person's own work
kind: fix
affects:
  - usage
---

A checkpoint started inside `naima run`, as the long-run rule asks, was counted by the check plan as the person's own heavy work and stopped. A run whose
command is `naima checkpoint` is now a check run. A checkpoint the plan does stop records why, in its runs and in its findings, and a `naima checkpoint --wait`
that sees the stopped runs no longer writes over that reason.

On a host, a checkpoint no longer moves the host's own checkout. It sends the commit under test and the trunk, and runs the suite in a repository of its own
beside the checkout (`<folder>-checkpoint`), so edits left in the host's checkout, its stale trunk and its leftover branches can no longer fail it with only
"Aborting" or change what its check reads. `naima run list --json` now also gives each run's command.
