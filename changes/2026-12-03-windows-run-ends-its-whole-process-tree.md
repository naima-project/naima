---
title: On Windows a run that ends leaves none of its processes running
kind: fix
affects:
  - usage
---

A run started with `naima run` on Windows now keeps its command in a job object, so that every process the command starts, at any depth, ends with the run: at
its time budget, with `naima run stop`, or once the command has exited. Before, a process whose parent had already gone (a browser or a test process a hung test
left) outlived the run and slowed the runs after it. On macOS and Linux the run's process group does the same, as before.

A Naima sending a commit of a product's submodule to a host (a checkpoint on a development line) now looks for that commit in the product's own checkout, where
it is, instead of in the project's.
