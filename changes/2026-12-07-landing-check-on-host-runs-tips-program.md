---
title: A landing check on a host runs the commit's own program, in a checkout of its own
kind: fix
affects:
  - usage
---

A heavy landing check that runs on a host (the UI stance's checks at a checkpoint or a landing) ran the host's own Naima, from the host's own checkout. A host left
with an older Naima, or at an older pin of the UI stance, applied the rules of what it was left at to a commit that pins newer ones, and reported a problem the
commit's own stance accepts. The check now runs in a checkout of the commit made for it on the host, with the program the commit's lock names, as a checkpoint's
suite does. A project with no program clone of its own in it still runs the host's Naima.

The runs of one checkpoint on a host also each have a checkout of their own, named after the run. The suite and the metrics run used to share one folder and
started over in it while the other was working.
