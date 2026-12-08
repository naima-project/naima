---
title: A drag over the app's chrome no longer selects the key hint of the Find button
kind: fix
affects:
  - usage
---

The page marked every kbd element as text to copy, so the key hint inside the Find button (the command key and K) was painted as selected by a drag across the top
of the page. A key hint inside a button is part of the control and is no longer selectable; kbd elsewhere, in documents, still is.
