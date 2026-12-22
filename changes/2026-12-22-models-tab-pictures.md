---
title: Every model in the Models tab has a picture
kind: fix
affects:
  - api
  - workflow
commands:
  - changed model-explore
---

Each card of the Models tab now shows a small drawing of its model's first states. Before, a model nobody had opened kept an empty dark box. The drawing is made
the first time the card is seen, in a second or two, and kept until the model changes. A card that cannot be drawn says why, for example that it needs mCRL2.
The parts of a study's own view are chosen from the Picture menu at the foot of its card. `naima model-explore` takes `--within <seconds>`, the longest an
exploration may last.
