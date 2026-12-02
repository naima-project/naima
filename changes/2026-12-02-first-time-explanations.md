---
title: Naima explains each of its processes the first time it happens, and installing asks nothing up front
kind: feature
affects:
  - usage
  - data
commands:
  - added explanations
  - changed init
options:
  - added plugins.explain.options.on
migrations:
  - the record of what was explained, one file per explanation in the tracker's explained/ folder
---

In a project made by `naima init`, Naima says what it is doing for you once, in one plain sentence, the first time each of these happens: a request kept as an
item, a proof seen failing and then passing, a fix closed by a different agent, a decision kept, a piece of work given its own copy of the project, a landing, a
goal made, a hand commit refused on the main line, the first metrics run, and the first change with states. The sentence is never said again, also from a fresh
clone or a new cloud session, because the record of what was said is a file of the tracker, committed with the rest.

Installing no longer asks the owner anything up front. The strictness of model first is asked at the first change with states, and the private backup at the
first landing.

Someone who already knows Naima runs `naima explanations off`, and `naima explanations on` turns the sentences back on; `naima explanations` alone says which it
is. Projects made before this have no setting and see no change.
