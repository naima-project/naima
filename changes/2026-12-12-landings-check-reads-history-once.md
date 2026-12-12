---
title: The check of landing markers no longer runs git once per merge
kind: fix
affects:
  - usage
---

`naima check` decided for every merge on the trunk, one `git merge-base --is-ancestor` process at a time, whether the branch contained the trunk; on a long history that took 40 seconds on a fast machine and many minutes on a loaded one. The check now reads the trunk's commit graph with one `git rev-list --parents` and answers each merge from it. The findings are the same.
