---
title: A network failure of the moment is tried again, and a lasting one says why
kind: fix
affects:
  - usage
---

A git command that talks to GitHub (clone, fetch, ls-remote, pull, push) and fails for the network's moment, such as a name that does not resolve, a connection
that breaks or a server answering 502, is now tried up to twice more after a short wait. If it still fails, the message says so, with how often it was tried
and git's own reason. A failure that is no passing moment, a repository that does not exist or a refused credential, is reported at once.

The question whether a repository is public (what `naima init` asks before it places the tracker) waits up to fifteen seconds for GitHub's answer instead of
five, and asks a second time when the first request failed or the server failed, so a slow first request through a proxy no longer leaves an owner with a
question that has an answer. A failed fetch of the stance list now names the cause behind the runtime's bare "fetch failed".
