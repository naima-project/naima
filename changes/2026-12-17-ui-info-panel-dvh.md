---
title: naima ui's Info panel is as tall as the visible window, not the phone's tallest one
kind: fix
affects:
  - usage
---

The panel that opens behind an (i) limits its height to 60% of the dynamic viewport (`60dvh`), so on a phone, whose browser bars come and go, it never runs past
the visible window. It was `60vh`, which counts the window with the bars hidden.
