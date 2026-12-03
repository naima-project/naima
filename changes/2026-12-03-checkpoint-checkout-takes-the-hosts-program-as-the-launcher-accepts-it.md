---
title: A checkpoint's checkout on a host takes the host's program in a form the launcher accepts
kind: fix
affects:
  - usage
---

A checkpoint's own checkout on a host copied the host's program as a bare clone: it held the commit but none of the source's branches, and no origin. The
launcher read that commit as work the source did not have and refused to run, so a checkpoint on a host whose program is a link to another clone (or a clone
kept at a development line's head) could not start its suite.

The copy now brings the remote-tracking refs the host's program knows and gets as origin the source the lock names, as the launcher itself does when it copies a
clone on the same disk. The launcher then runs in the checkpoint's checkout as it does anywhere, moving the program to the locked commit.

The send to a Windows host also stopped failing when the commit under test moves the product's pointer: git fetched the pointer's product commit on its own,
before it was sent, and ended with "Errors during submodule fetch". The fetch no longer recurses into submodules; the product's commit is sent right after.

A second checkpoint on the same host used to end with "ref updates aborted by hook": the first run's launcher had set core.hooksPath in the checkpoint's
checkout, and the trunk guard there took the trunk the checkpoint sent for a trunk moved by hand. The checkpoint's own moves of that checkout's refs now run
without the project's hooks; every other git command, and every launcher run in it, keeps them.
