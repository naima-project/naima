---
title: "The program holds no test of its own any more; Home fits a phone at large text"
kind: fix
affects:
  - usage
---

A test of the Models tab had been left in Naima's program. In a project, `deno test` found it under `naima-tracker/naima/`, checked it and failed, and a test
suite measured with the `deno` preset wrote no report. The program holds no test now: a suite that failed for this passes again with no change to the project.
At 320 px with the text at 200%, Home's cards stay inside the window, and the current goal is no longer cut at the right edge.
