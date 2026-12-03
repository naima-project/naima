---
title: The site and release checks name the reason when a fetch fails
kind: fix
affects:
  - usage
---

The check that follows a site publish now names the error behind a failed fetch (the host, and the cause beneath "fetch failed") instead of the runtime's two
words. When it can fetch no installer at all, three attempts in a row, it stops with exit code 3 and says the installers were not checked, and never says they
are stale. A fetch that fails once among good ones is tried again within its budget.

The release check says git's own message when its fetch of the product's tags is refused. For a tag that the local clone holds at another commit than the
source, as after a rewritten history, it names the tag and the command that brings it in line, `git -C naima fetch --force --tags`.
