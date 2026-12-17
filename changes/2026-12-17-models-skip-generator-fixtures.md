---
title: naima ui's Models tab no longer lists a codegen.toml that has no model/ folder beside it
kind: fix
affects:
  - usage
---

A naima-codegen project keeps its model in `model/`. A `codegen.toml` with no `model/`
folder beside it, such as a test case of the generator with its Core at the top, is
not a model of the project: the Models tab leaves it and its files out, instead of
showing a card that cannot open.
