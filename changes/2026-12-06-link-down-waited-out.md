---
title: A link to a host that drops for minutes is waited out
kind: fix
affects:
  - usage
---

Every ssh call Naima makes to a host now gives up on a silent connection after about a minute (a keep-alive every 10 seconds, three missed), the removal of a
sent ref and the questions asked of a host's Naima included. A send of a commit to a host that meets a dropped link is tried again for about three and a half
minutes, not twice, so a link that is down for a few minutes no longer ends a checkpoint or a verification. While it waits, the progress line says that it is
waiting for the host and when it sends again. A transfer that stalled until its time limit is still tried only twice more.
