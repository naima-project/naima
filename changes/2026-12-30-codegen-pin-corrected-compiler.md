---
title: "The verifier naima-codegen is made for a commit whose compiler has the reported defects corrected"
kind: fix
affects:
  - usage
---

The pinned naima-codegen is e6ce4ab847d2. Its compiler no longer stops with a fault on some conditions and values that have an answer, no longer misses steps
that hide the same action several times, and comes to an end on scopes around a family of processes. Run the `program` properties again: a run recorded with the
commit before may say an error or a difference that was the compiler's. A program that hides may still be told as different, because silent steps are offered
together only by `check-program --joint`, which the property cannot ask for yet.
