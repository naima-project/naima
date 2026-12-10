---
title: A program process that does not end after its work is done is ended without a message on standard error
kind: fix
affects:
  - usage
---

On Windows, Deno at times keeps a process alive after the program has written its output and its exit code. The launcher ends such a process after 10 seconds and
returns the code the program recorded; it no longer prints a line to standard error about it, which made a command's standard error differ from one run to the
next (`NAIMA_DEBUG=1` prints it). The program also ends its own process explicitly, once what it wrote is handed over, instead of leaving the wind-down to the
runtime.
