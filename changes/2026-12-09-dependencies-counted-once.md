---
title: The dependencies metric counts each package once
kind: fix
affects:
  - api
---

The `code.dependencies` metric now counts the distinct packages the manifests declare. A package that several manifests declare, such as the same library in
many folders, counts once instead of once per manifest. Its recorded values can drop when a project updates Naima; a budget set on the old count may need
setting again.
