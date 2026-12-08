---
title: The hooks of a core.hooksPath folder the project already uses keep running when Naima's hooks are set
kind: feature
affects:
  - usage
---

When core.hooksPath already named a folder of the project's own committed hooks, Naima left it alone, so its trunk guard stayed off, or pointing it at Naima's folder stopped the project's hooks. Naima now records that folder in `chained-hooks-path` in its hooks folder, which is committed, sets core.hooksPath to its own, and every hook it writes runs the recorded folder's hook of the same name too, after the clone's own. `naima hooks install --force` does the same, and `naima hooks uninstall` gives the recorded folder back. The stubs older Naimas wrote are rewritten once so that they chain.
