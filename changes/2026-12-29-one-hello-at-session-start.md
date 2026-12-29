---
title: An update keeps one naima hello in a session-start hook you extended
kind: fix
affects:
  - usage
---

If you had added a command of your own to Naima's session-start hook, as in `naima hello && ...`, an update did not recognise the hook and added a second one, so
`naima hello` ran twice at every start. `naima update` now leaves one: your command is kept as a hook of its own, and the update says so. When your command is
tied to `naima hello` in a way Naima cannot take apart, such as a pipe or `||`, the hook is left as it is and the update says what to change.
