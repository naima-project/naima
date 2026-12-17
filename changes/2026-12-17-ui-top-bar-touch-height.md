---
title: naima ui's top bar no longer clips its pages row by 2 px on a touch screen
kind: fix
affects:
  - usage
---

On a coarse pointer the segmented control of pages in the top bar was 4 px taller than the room the bar made for it, so its active area reached past the bar and
the bar clipped it, which the reflow check reported as cut-off text at widths of 1024 px and more. A segment is now 4 px shorter on touch, so that the control
and its border fit the bar exactly; its active area still spans the bar's full height.
