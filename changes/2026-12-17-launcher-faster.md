---
title: A launcher run is faster on Windows, with no PowerShell start-up and the probe answer kept
kind: fix
affects:
  - usage
---

`naima.cmd` runs Naima directly when the program and Deno are present, and hands over to `naima.ps1` only to repair
what is missing, which spares PowerShell's start-up on every run. The launcher also keeps the answer of its probe of the
programs a project's plugins start, per program commit, `naima.json` and plugin files, in a folder beside the tools
folder that no command may write, instead of starting a third Deno process each run.
