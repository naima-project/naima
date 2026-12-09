---
title: Home's header fold no longer raises a ResizeObserver loop notice
kind: fix
affects:
  - usage
---

Home's fold measured its scroll extent in a frame deferred from its size observer, to hide the browser's "ResizeObserver loop completed with undelivered notifications" notice. The header's drawn-or-not state now comes from the scroll's own timeline in the style sheet, and the observer only keeps the scroll at the bar, so the deferral is gone and the notice does not occur on resize, scroll or Tab.
