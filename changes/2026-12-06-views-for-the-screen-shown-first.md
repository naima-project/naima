---
title: The UI server answers what a person looks at before the page's pre-reads, and does not wait for its view workers to start
kind: fix
affects:
  - usage
---

The page reads the screens nobody looks at a few seconds after it opens. The server answered those reads in the order they came, so a read for the screen a
person had just opened could wait behind them, on a large project for about half a minute. The page now marks those reads as background reads. The server
puts every other read ahead of them, never lets them take its last free view worker, and a background read that is still waiting goes ahead as soon as a
person asks for the same view.

The view workers need several seconds to load the program on a fresh checkout, longest on Windows. A read a person looks at no longer waits for them: until a
worker has opened the project, the server's own thread answers it.
