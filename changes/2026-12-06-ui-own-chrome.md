---
title: The UI's own context menu, selection and zoom button
kind: fix
affects:
  - usage
---

The web view's own context menu no longer opens anywhere in the UI, in a search field either: a right click or a long press there does nothing the page did not
design. Interface text such as the Record metrics button is not selected by a click or a drag any more, and text that is meant to be copied stays selectable.
The Fit button of a chart's zoom is an action again, not a toggle, so it is no longer drawn in the accent (the orange of what needs the owner) when the whole
chart is shown.
