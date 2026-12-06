---
title: naima-codegen accepts a model without observers or outputs, refuses labels that are mCRL2 words, and writes UTF-8 on Windows
kind: fix
affects:
  - usage
---

naima-codegen generate no longer needs an observers.mcrl2 file next to the model, as its specification always said. The TypeScript it writes for a
model with no output action now type-checks under the strictest compiler options and under svelte-check, where it failed before. An input whose name
without the c_ is a word of mCRL2, such as c_hide, is refused by generate with a message naming the label, where check-refinement used to fail later on a
syntax error in a generated file.

On Windows with a code page other than UTF-8, naima-codegen now writes its check lines as UTF-8 and reads every file and tool output as UTF-8, so
naima verify reads the report it prints. The generated Rust stepper no longer imports VecDeque where no queue parameter uses it, and every project's
manifest changes with the generator's sources: run naima-codegen generate once after updating it.
