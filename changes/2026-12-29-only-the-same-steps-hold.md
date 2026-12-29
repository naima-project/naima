---
title: "A compiled program holds only when its steps are the same, and a tool that fails is not a violation"
kind: fix
affects:
  - api
  - usage
---

The property `program` of the verifier `naima-codegen` holds only for a program that is strongly bisimilar to its model, and is violated only when a difference was
found. The naima-codegen of before also said `same` of programs that are the same only up to silent steps, and ended as for a difference when a tool had failed: its
answers are now errors. Install naima-codegen at e8a39d335136 or later and run these properties again: a run recorded before may say too much. `verifierOptions.sourceRoot` is
new: the folder that the includes may not leave.
