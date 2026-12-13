---
title: A declared study that is a whole specification opens with no stepper, and keeps a nested study's files out
kind: fix
affects:
  - usage
---

A study whose `%@ui` block declares a build or sources but no stepper, on a file that is a whole mCRL2 specification, is stepped on its space as
explored by mCRL2, as a plain model is, with its observer, view, sources and build; it no longer reports that no stepper is declared. A study's
files leave out a subfolder that declares a study of its own.
