---
title: Features and Failed tests answer their questions at a glance, and an item opens as a page in the centre
kind: feature
affects:
  - usage
---

The Features and Failed tests screens of the UI take the overview the owner chose for Bugs. Their headings are their questions: what is
being built and when it is done, and what fails now and since when, then what matters release by release. On Features, Open stands on its
own card with a stacked bar of where the open features stand, and Asked and Built share a panel with a bar for each of the last 30 days. On
Failed tests, Failing stands on its own card, green when nothing fails, and Passing and Holding share a panel. Each release has a card: on
Features the nearest release first, showing its first three features and, on the others, the features being built; on Failed tests the
tests grouped by release, the most failing first, then those waiting for the owner to try, three rows on the first card and one on the
others. The rest is one click away.

A feature or a test opens as a page in the centre column, as a bug does: a breadcrumb back to the screen and its release, its state, what it
says, its history and its details, with J and K for the next and previous item, Escape or the breadcrumb back to the overview where it was
left, and the item in the address. A feature's page offers Start now, Move to a release, Comment and Withdraw; a test's page offers Run it
(or, on a test the owner runs, Passed and Failed), Move to a release, Comment and Withdraw. A failing property stands on the release its
item names. The `items` view now says who runs a test (`runBy`).
