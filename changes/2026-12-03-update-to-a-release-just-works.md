---
title: naima update to a published release works on the trunk, from any lock
kind: fix
affects:
  - usage
---

`naima update` to a published release no longer needs an item or a worktree. On the trunk, with the trunk guard running, Naima writes the lock and the
setup files and commits them itself as one change with a `Naima-Setup: update` trailer, which the guard takes; in a project whose tracker is a repository of
its own it commits the code's half the same way and the tracker's half as it always did. Following the source's main, or a branch, is still a paired landing.

A lock that records a version follows its channel's releases whatever branch it once named: the branch is dropped when a release is written, where `naima
update` used to follow that branch's tip and write a commit older than the release without version, checksum or channel. `naima update --to 1.2.0-beta.3`
takes a pre-release in such a lock too. When a lock follows a branch, `naima hello` and `naima update --check` name that branch, not the source's main.
