---
title: The rules state the numbers the code uses
kind: behaviour-change
affects:
  - usage
---

The rules and agent pages no longer say "a few seconds" or "a few minutes". A command expected to last more than 1 minute (60 seconds, the limit of a foreground tool call) goes through `naima run`. A long run shows its first progress within 10 seconds of starting, a check made once at the start, and a run whose progress has not advanced for 60 seconds is reported as not advancing. A worker posts its step at least every 15 minutes (the coordination option `silentAfter`), and the coordinator reads `naima claims` at every turn and at least every 15 minutes.
