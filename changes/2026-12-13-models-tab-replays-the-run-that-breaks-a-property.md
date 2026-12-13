---
title: The Models tab replays the run that breaks a property, step by step, and lights the state a formula's value names
kind: feature
affects:
  - usage
---

In the Models tab, Replay the counterexample now plays the whole run its explanation walks, steps beyond mCRL2's path included. While it plays, the explanation marks the step you stand on and says which part of the formula it matches, and the path marks the state where the property is violated or stuck, or where its endless loop starts. Pointing at a value in a formula now also lights the parts of the state that hold it: they come first in the state card, under a heading naming the value, and the study's views light the elements that name them.
