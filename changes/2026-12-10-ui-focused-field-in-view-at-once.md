---
title: A field that takes the focus is in view at once, even with the keyboard up
kind: fix
affects:
  - usage
---

The screens scroll smoothly, so the glide the browser starts to bring a focused field into view could still be under way when the on-screen keyboard rose over the lower half of the page, leaving the search field of a list (such as the agents at work, with a worker opened) out of view while it had the focus. A field that takes the focus now scrolls into view at once.
