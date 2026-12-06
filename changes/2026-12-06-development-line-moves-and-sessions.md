---
title: Moving a development line with an older program says why, a retired coordinator no longer retakes the role at hello, and the worktree check names the way out
kind: fix
affects:
  - usage
---

The git hook that guards a development line (`line/<gate>`) asked the program to check the move with `--line`. A project whose program was older than the hook
did not know the option, so the move failed with a bare "Unknown option". The hook now refuses with the reason: the program predates the line guard, and
`naima update --main` brings it.

`naima hello` in a session that handed the coordinator role over no longer takes it back, and does not make that session the one its checkout is in, so the push
check no longer takes the active coordinator for the retired session. `naima handover --take` still takes the role, on the owner's word. A `hello` run inside a
session whose hook pinned its id records that id, not a new one.

When a worktree's folder is not named after its branch's last segment, `naima check` now says how to fix it: `git worktree move`, or leaving the folder detached
and giving the branch a worktree of its own with `naima open --name`.

A program folder that is a link to the worktree's own product checkout (`naima-tracker/naima` linking to `naima/`) finds its data beside the launcher it was
started from, so `naima ui` and the push hook no longer stop with no `naima.json`.
