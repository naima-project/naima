---
title: The UI's top bar has a tab for every primary destination, Features, Properties and Models included
kind: fix
affects:
  - usage
---

The top bar of `naima ui` showed only Home, Bugs, Tests, Metrics and History:
Features and Properties could not be reached from it, and Models was only a link
on Home. It now has a tab for every primary destination, in this order: Home,
Bugs, Features, Tests, Properties, History, Metrics and Models. On a wide window
every tab is in view; on a phone the row scrolls sideways and keeps the page
shown in view. Home's stage index lists the same pages, with All features and
Properties added.
