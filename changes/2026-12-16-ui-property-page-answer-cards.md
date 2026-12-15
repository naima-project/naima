---
title: A property's page in naima ui leads with its verdict and meaning; its run is drawn, its formula folded
kind: behaviour-change
affects:
  - usage
---

A property opened from Properties in `naima ui` no longer opens with "How is it
verified?" and its raw formula. Its verdict stands alone, with Check again in
place of Run its checks; beside it are what the property means, its own comment
folded to one line, and its run. A property chooses how its run is drawn with
`naima set <property> runView=sequence`, `steps` or `none`: a sequence chart of
messages between agents, its steps numbered, or nothing. With none chosen, the
steps show when a run is recorded or the property fails. Only a counterexample
the verifier recorded is drawn; when none was kept the page says "No run
recorded". The formula follows, folded: laid out a conjunct to a block,
highlighted, the part the failing run names marked, with Open in Models and Copy
the formula. Glosses made up from the formula's structure are no longer shown
there, only those recorded with `naima explain`. Its checks by method and its
related properties, linked or on the same model, close the page.
