---
title: Naima answers its common read-only git questions from git's files, without starting git
kind: feature
affects:
  - usage
---

The questions Naima asks of git hundreds of times in one command (where the trunk is, which branches, tags and worktrees there are, what a ref or HEAD names, where the working tree starts,
what the configuration says) are now answered from git's own files when the repository is laid out as usual, with the same answers git gives. Questions about which branches are merged are
asked of git once for the same branch tips. On Windows, where starting a git process costs about 25 milliseconds, the tests stage and every command that reads the project get much shorter.
`NAIMA_GIT_SPAWN=1` turns it off, so that the two can be compared; a repository with a reftable, a bare one, or a configuration that this does not read plainly is still asked of git.
