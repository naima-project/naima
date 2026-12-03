---
title: A landing's checks read the branch's product, not the main checkout's
kind: fix
affects:
  - usage
---

`naima land` on the trunk now runs the landing checks (formatted, goals, properties-current and the others) in a checkout of the branch tip, with each submodule
at the commit the branch pins. Before, they read the main checkout, whose product stayed at the trunk's pointer: a branch that formats a product file was
refused for that file, and a branch that left a product file unformatted landed unseen.
