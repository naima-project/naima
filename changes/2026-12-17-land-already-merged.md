---
title: naima land --already-merged closes the items of a line the trunk merged by hand
kind: fix
affects:
  - usage
---

naima land <line> --already-merged records the merge commit in the items fixed on the line, in one commit, and closes through naima close those whose proof has passed. It says each item it left and why: closed already, not marked fixed, or waiting for its proof. It refuses a line the trunk has not merged, and one that reached it by a fast-forward.
