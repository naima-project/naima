---
title: A goal's overdue message is withdrawn when the goal is superseded or its date moves
kind: fix
affects:
  - usage
---

The message a slipping goal raised (overdue or at risk) stayed until acknowledged, even when the goal was later superseded
or given another date. A job can now name the messages it raises, and one is shown only while the job's last run still
raises it: the goal alarm's messages end with their cause.
