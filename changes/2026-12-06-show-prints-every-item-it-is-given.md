---
title: naima show prints each item it is given
kind: fix
affects:
  - usage
---

`naima show` given several items printed the first and said nothing of the others. It now prints each in turn, and with `--json` prints a list; one item still
prints one object. An item that matches nothing refuses the whole call before anything is printed.
