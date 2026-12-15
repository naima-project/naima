---
title: The UI's upper part is compact, one row for the top bar and one for a screen's head
kind: behaviour-change
affects:
  - usage
---

The top of every screen of `naima ui` is shorter. The brand, the project, the
tabs, Back, Forward and the theme now share one row across the window; on a
window too narrow for it, the tabs take a row of their own that scrolls
sideways. A screen's head is one row too: its title with one short explanation
on the same line, the day and the way back Home at its end, and the rest of
the explanation behind an (i). With a study open on Models, the study's title,
its first sentence and the (i) share one line above the cards. In a window of
1280 by 800 everything above a screen's content takes at most 120 CSS px. In
the desktop app on macOS the window's own title bar is folded into the top row:
the traffic lights stand at its left end and the row's empty room drags the
window. An installed desktop app shows this only once it is rebuilt with
`naima ui --install-desktop`.
