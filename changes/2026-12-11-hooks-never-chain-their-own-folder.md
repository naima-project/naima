---
title: Git hooks no longer run themselves forever after an update
kind: fix
affects:
  - usage
---

A clone whose `core.hooksPath` named the project's hooks folder by its absolute path, as older versions set it, no longer gets that same folder recorded as a folder to chain when Naima points the setting at its hooks again: the setting is compared as the folder it names, and it is rewritten as a path from the project's root. A `chained-hooks-path` record that names the hooks' own folder, which made every hook run itself and left commits and submodule checkouts hanging, is removed the next time Naima runs, so a clone that was caught heals by itself; commit the removal. Every hook also skips a chained folder that is its own. A `core.hooksPath` outside the project is left as it is and never recorded in the committed `chained-hooks-path`, since that would put a path of one machine in the repository.
