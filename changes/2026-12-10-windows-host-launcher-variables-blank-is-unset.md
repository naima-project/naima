---
title: A run on a Windows host whose Naima command is naima.cmd no longer reads a blank NAIMA_DATA
kind: fix
affects:
  - usage
---

A checkpoint's check on a Windows host first clears the launcher's variables. When the host's Naima command was `naima-tracker\naima.cmd`, the quotes of that line were dropped on the way (Windows PowerShell 5.1 passes quotes in arguments on without escaping them), so cmd set `NAIMA_DATA` to one space and Naima stopped with "is outside the project". The line is now written without quotes and with no space before each `&`, which means the same whatever happens to the quotes; the launcher `naima.ps1` quotes its arguments itself on Windows PowerShell 5.1; and the launcher and the program treat a blank `NAIMA_DATA`, `NAIMA_LAUNCHED`, `NAIMA_LAUNCHER_SET` or `NAIMA_TICK_DIR` as not set. Projects get the new `naima.ps1` with `naima update`.
