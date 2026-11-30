---
title: "Naima's UI shows in the window on Linux with a WebKitGTK older than 2.40, such as Ubuntu 20.04's"
kind: fix
affects:
  - usage
---

On Ubuntu 20.04, whose WebKitGTK is 2.38, `naima ui` opened its window but the page stayed blank: the bundle used regular expressions with lookbehind,
which WebKit parses only from WebKitGTK 2.40 (Safari 16.4), so its main script failed to load. The UI now writes those expressions without lookbehind,
with the same results on every engine, and a test keeps lookbehind out of the UI's sources and of its bundle. Nothing changes where the window already
showed the UI.
