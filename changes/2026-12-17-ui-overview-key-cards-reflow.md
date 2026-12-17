---
title: naima ui's overview pages keep their key numbers inside a narrow window at 200% text
kind: fix
affects:
  - usage
---

The key-number cards at the top of the overview pages (Bugs, Features, Tests, Metrics) sat in a grid column that could not shrink below the cards' content, so
at a window of 320 px with the text at 200% the page was wider than the window and its right edge was cut off. The column now takes only the room the window
gives, and the cards wrap their content.
