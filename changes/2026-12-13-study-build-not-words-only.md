---
title: A study that declares a build or sources but no stepper is a study, not words only
kind: fix
affects:
  - usage
---

A `%@ui` block with `% build`, `% build-windows` or `% sources` and no `% stepper` was read as words for the Models tab only, so the tab listed none of its
sources and offered no Generate. Such a block now declares a study: its sources are listed and saved, and Generate and Check run its build.
