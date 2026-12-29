---
title: "naima verify checks that a compiled mCRL2 program takes the steps of its model"
kind: feature
affects:
  - api
  - usage
  - workflow
---

The verifier `naima-codegen` takes a whole mCRL2 program too: a property whose `model` is a `.mcrl2` file and whose `property` is `program` runs
`naima-codegen check-program`, which compiles the program and compares its steps with those that mCRL2 gives. `verifierOptions` may name the model that mCRL2 reads
instead (`against`), the most states (`maxStates`) and `timeoutSeconds`. The run is recorded as evidence over the model and the files it includes.
