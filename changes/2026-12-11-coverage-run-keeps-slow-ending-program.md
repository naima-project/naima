---
title: A coverage run no longer ends a program that is still writing its coverage
kind: fix
affects:
  - usage
---

A program the launcher started is ended when it has recorded its exit code and still runs ten seconds later. While coverage is being collected (`DENO_COVERAGE_DIR` or `NODE_V8_COVERAGE` set), the runtime writes its coverage record as the process ends, which on a busy machine can take longer; the program is now never ended for being slow then, so no empty or partial record is left behind. The project's own coverage report also skips such a record with a one-line warning naming the file, instead of stopping the run.
