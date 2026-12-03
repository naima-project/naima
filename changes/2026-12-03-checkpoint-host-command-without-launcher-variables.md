---
title: A checkpoint on a host checks its own checkout, whatever Naima the host runs
kind: fix
affects:
  - usage
---

On a host whose own Naima was older, a checkpoint's checks could read the host checkout's data and its stale trunk instead of the checkpoint's own checkout, and
report items closed without a commit reachable from the trunk. The command a checkpoint runs on a host now starts without the launcher's variables (`NAIMA_DATA`
among them), in sh and in cmd.
