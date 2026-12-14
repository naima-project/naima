---
title: The UI reads every claimed property with its methods and verdicts, and runs a property's checks
kind: feature
affects:
  - api
  - usage
---

The verifier plugin gives `naima ui` a new view, `claimed-properties`: every property the project claims (a requirement with the tests and properties
items that verify it, or a test or properties item that verifies no requirement), each check with its method, its verdict, the day of its last run and
whether `naima verify` can run it again, and every method there is. A check's method is the verifier it names, else its type, so a verifier or a type of
proof a plugin adds is one more method with no change to the view or the UI. The UI's bridge has a new action, `verify`, which runs `naima verify` on the
properties items it names under `naima run`, with its progress: what a property's Run its checks starts.
