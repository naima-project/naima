---
title: In the Models tab, a study built again shows its new view and observer without a page reload
kind: fix
affects:
  - usage
---

After Generate the code, and after a check that ends well (a check generates or builds the study first), the Models tab reads the study again and, when
the build wrote its view or observer again, frames both anew: the view cards and the observer load the new bundle, and the path shown is replayed on them.
Before, on a study with a `% build` and no codegen.toml, the path showed the new names while the view cards kept drawing the old bundle until the page was
reloaded. The `study` bridge command's `frames` now carry `stamp`, the latest modification time of the study's observer and view files.
