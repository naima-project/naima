---
title: naima land says it uses the checkout's locked commit, not that the program moved
kind: fix
affects:
  - usage
---

Run from the trunk, naima land may use an older locked commit than the program of the branch being landed. It now says it lands with the commit the checkout locks, in place of the program it was started from, instead of reporting that the program moved.
