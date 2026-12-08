---
title: Home's header, once condensed, draws no block of it that has scrolled out of view
kind: fix
affects:
  - usage
---

When Home folds into the top bar, its header glides up under the bar and is hidden once the glide has ended. In the moment between, with the text at 200%, the
words of the river's Current goal control lay (clipped, unseen) over the bar's Home wordmark, which the stance's reflow rule counted as text over text. Each
block of the header now hides itself as soon as it has scrolled wholly above the box that clips it, in CSS only. Nothing seen changes.
