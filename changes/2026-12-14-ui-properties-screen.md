---
title: Properties under Work shows what the project claims and what proves it, method by method
kind: feature
affects:
  - usage
---

The UI has a Properties screen, the fourth tab under Work. Its question is what the project claims and what proves it. Holding stands on its
own card; Failing and Not yet verified share a panel. Each release has a card, the most failing first, with a stacked bar of its verdicts; a
row shows a property's verdict and a mark for each method that verifies it. "Verified by" filters the screen by one method, and the address
keeps the choice.

A property opens as a page in the centre column, like a bug: its verdict by each method with the checks under each, what it says, its
history and its details. Run its checks runs `naima verify` on the checks Naima can run, shows how far it is, and reads the verdicts again
when it ends; a check that needs a person is named instead. Bugs and Properties now draw their overview from one shared layout.
