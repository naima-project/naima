---
title: at a checkpoint a heavy landing check reads every file of the tip as changed, so it runs in full
kind: fix
affects:
  - workflow
---

A checkpoint ran each heavy landing check, such as the UI stance's `ui-stance-checks`, with only the files changed since the last passing checkpoint. When none of
those was a file the check reads, it ran nothing and printed "checked on <host>, nothing found", which read as a pass. A checkpoint now gives a heavy check every file
of the tip as changed (`naima landing-check --full`), so the check runs in full at each checkpoint. A landing keeps the rule of changed files only.
