---
title: naima gate new, set and step commit naima.json on the trunk
kind: fix
affects:
  - usage
---

`naima gate new`, `set` and `step` wrote naima.json and left it uncommitted on the trunk, where the trunk guard refuses a commit by hand. On the trunk of a
project whose tracker shares its repository they now commit it at once, as `naima plugin set` does, when it is the only tracker file changed. On a branch the
change is committed with the work, as before.
