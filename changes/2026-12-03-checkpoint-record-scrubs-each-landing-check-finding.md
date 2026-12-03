---
title: A checkpoint's record scrubs each landing check's finding
kind: fix
affects:
  - usage
---

A checkpoint wrote a landing check's finding into the `results` of its record as the check printed it. A finding that quoted a home-directory path (as `deno fmt`
does) or a host name stayed in the record, and the next checkpoint's tracker check refused the record. The record now scrubs the findings of its results, as it
already did its failures and runs: paths, host names and user names become `<path>`, `<host>` and `<user>` before the file is written. The notes of the bugs a
checkpoint files were already scrubbed and are covered by a test.
