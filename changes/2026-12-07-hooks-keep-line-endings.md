---
title: The git hooks Naima writes keep LF in every clone, and are not rewritten for line endings
kind: fix
affects:
  - usage
---

The hooks in the data folder are scripts for a POSIX shell. A clone made where git converts line endings (Windows by default) checked them out with CRLF, which
a shell does not read as it was written, and Naima, finding the file different from its text, wrote it again with LF: every hook showed as modified in a fresh
clone. The hooks folder now carries a `.gitattributes` that keeps its files at LF whatever the clone converts, written with the hooks, and Naima compares a hook
with its text ignoring line endings, so a clone that already holds CRLF copies is left as it is.
