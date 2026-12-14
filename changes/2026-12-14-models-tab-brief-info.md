---
title: The Models tab is brief, its explanations behind an (i), and study views get an Info widget
kind: feature
affects:
  - usage
  - api
---

The Models tab's cards (what happened and what can happen, the saved paths and bookmarks, the model's files, the properties, the code) keep at most one short
line in their body. What a card is for and how it is used is behind an (i) button in its header, which shows the text under it and hides it again with a click,
Enter or Space, Escape or a press outside. The note on where to start and a study's introduction show one line too, the rest behind an (i) beside it.

The study widget library that a study's view imports as `@naima/study` has a new widget for the same purpose: `<Info label="About the hubs">…</Info>`, from
`@naima/study/Info.svelte`. It is a small (i) button, usable from the keyboard, sized for a finger on a touch screen, and styled with the frame's theme variables,
so it follows light and dark. The guide on writing a study by hand documents it and asks a view's parts to open with one short line and put the rest behind it.
