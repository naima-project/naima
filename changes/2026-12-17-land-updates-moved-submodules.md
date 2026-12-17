---
title: naima land brings the submodules it moved to the commit the trunk pins
kind: fix
affects:
  - usage
---

After a landing moved a submodule's pointer, the main checkout's submodule stayed at the old commit and showed as modified, so the next landing refused on uncommitted changes. The landing now runs git submodule update --init for the submodules it moved and says so; if that cannot run, it says the command.
