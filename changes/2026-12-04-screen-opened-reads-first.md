---
title: A screen opened while the page was reading the others no longer waits for them, and the page starts with less work in one go
kind: fix
affects:
  - usage
---

The page reads the screens nobody looks at a few seconds after it opens, one read at a time. A screen opened meanwhile found its own reads already queued there,
behind the others, and asked for nothing again, so on a slow host (a cold Windows machine) its tab stayed on "Reading the project…" or a skeleton for as long as
every read ahead of it took, up to minutes. Opening a screen, or picking a tab on it, now takes to the front the reads that screen asked for, whoever queued
them. A read that fails as it is sent gives its place back too.

The answers to reads are now given one to a task, so that answers that arrive together are not all drawn at once: on a phone's processor the page's first screen
blocked the main thread for 420 ms in one task, and now spreads that over several, about half the time blocked.
