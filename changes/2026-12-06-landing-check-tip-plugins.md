---
title: A landing check runs the plugins of the commit it checks
kind: fix
affects:
  - usage
---

A landing check run on a host (`naima landing-check`, which a checkpoint and `naima land` start there) loaded the plugins of the host's own checkout. A host left
at an older pin of the UI stance asked the older rules of a commit that pins newer ones, and reported a problem the newer stance accepts. The command now reads the
plugins the checked commit pins in its naima.json; when they differ from the ones loaded, it opens the commit's checkout as it is, fetching each plugin at its pin,
and runs the check there. Where the pins are the same, nothing changes.
