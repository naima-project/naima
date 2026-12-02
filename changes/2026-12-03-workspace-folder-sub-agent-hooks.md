---
title: Workers get the project's rules when the session starts in a folder above the project
kind: fix
affects:
  - usage
---

Claude Code reads its hooks from the folder a session starts in. When that is a workspace folder holding the project below it, the project's own hooks never
ran, so no worker was given the rules and nothing held it until it had read them.

`naima hello` now checks that folder. If its session-start hook goes into the project, hello adds the three sub-agent hooks to the folder's
`.claude/settings.json`, each going into the project first, and says so in one line. Every other hook and setting there stays as it was, and a second hello
changes nothing. If hello may not write there, it says so with the entries to add by hand.

The session-start hook can pass the folder on in `NAIMA_WORKSPACE`. Without it, hello looks at the folder just above the project, so existing settings keep
working.
