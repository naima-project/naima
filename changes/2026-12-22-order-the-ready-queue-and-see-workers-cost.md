---
title: The ready queue can be ordered by hand, and the UI shows each worker's and goal's time against its estimate
kind: feature
affects:
  - usage
commands:
  - added queue --ready --order
---

`naima queue --ready --order <item>...` puts the named ready items first, in the order named, and drops the hand-given place of every ready item not named; an item without a place keeps following its start-now mark, priority, impact and effort. The UI's `queue-order` action runs it, so the Workers screen can move an item up, down or to the top. The UI also has a view `worker-cost`: per worker and per goal, the time since the claim against the effort estimated for its items, and a list of what Naima does not record (tokens spent, a planned share).
