---
title: The push check also reads pushes of a submodule checked out in a worktree
kind: fix
affects:
  - usage
---

The pre-push hook that refuses commit messages holding a home path, a machine name or a user name ran in the project and in the submodules of its main
checkout, and not in the product submodule of a worker's worktree: git keeps `core.hooksPath` per clone, and a worktree gets a fresh clone of the submodule
without it. A worker's push of the product from there went through unread, and only the push to the trunk was refused. Every Naima command now points each
submodule it finds checked out at the project's hooks, as it already did for the project itself, so a push from any worktree is read like any other.
