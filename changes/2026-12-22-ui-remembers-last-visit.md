---
title: The UI remembers the last visit of each project, for Home's briefing
kind: feature
affects:
  - api
commands:
  - added ui visit
---

The UI's bridge has a new command, `visit`, with the moment the UI says it is there. It keeps, per project and in Naima's state folder (never in the tracker), when the UI was last there, and answers when the previous visit ended. A UI opened again within 30 minutes, a reload included, is the same visit. Home's briefing counts what changed from that moment; before, the browser kept one moment for all projects and renewed it at every opening, so a reload emptied the briefing.
