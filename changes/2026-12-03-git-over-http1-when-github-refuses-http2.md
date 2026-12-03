---
title: Naima reaches GitHub from git 2.43, as in Claude's cloud sessions
kind: fix
affects:
  - usage
---

GitHub now answers some anonymous requests from git 2.43 over HTTP/2 with a request for a user name, even for a public repository. Ubuntu 24.04 ships that git,
and so do Claude's cloud sessions, where `naima stance adopt ui` failed with "could not read Username". When a fetch, clone or ls-remote fails this way, Naima
now tries it once more over HTTP/1.1, which goes through.
