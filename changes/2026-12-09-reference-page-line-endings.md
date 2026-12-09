---
title: The generated reference page is current with Windows line endings
kind: fix
affects:
  - usage
---

On Windows git may check the generated reference page out with CRLF line endings. `naima docs`, `naima check` and the landing check `reference-current` then
said the page was out of date although its text was right. They compare the text now, whatever its line endings.
