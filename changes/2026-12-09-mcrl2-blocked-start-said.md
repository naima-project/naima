---
title: naima verify says when the operating system blocks one of mCRL2's tools
kind: fix
affects:
  - usage
---

When the operating system refuses to start an mCRL2 tool (Windows application control or a Defender scan, or a permission or quarantine refusal elsewhere), the start is tried once more after two seconds, since such a block can pass at once. If it is blocked again, the run is an error that names the tool, its path and how to allow it, with an exclusion or a policy exception for its folder. The log of the run says that the first start was blocked and that it was tried again, also when the second start worked.
