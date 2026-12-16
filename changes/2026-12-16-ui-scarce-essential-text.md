---
title: naima ui speaks for itself with scarce text; the UI stance's rule 30 asks for it in place of question headings
kind: behaviour-change
affects:
  - usage
---

The screens of `naima ui` no longer open with a question or a sentence that
explains them. Bugs, Features, Tests and Properties show their name, the day and
their key numbers, then Releases; History shows its switch over the days; an
item's page heads its parts with short nouns (Description, Waiting, Links,
Orders) and leaves out the empty ones. The actions under an item are Start,
Urgency, Move, Comment and Won't fix (Withdraw for a feature or a test, Run for
a test an agent runs). A list's status line names only a filter, a grouping or
a sort away from its default, and Adjust is its glyph. What a person truly needs
to read on a screen at rest sits behind an (i).

The UI stance's rule 30 is now `ui-scarce-essential-text`: no heading is a
question, a heading is a short noun of at most three words, labels are terse,
and a screen at rest shows at most 25 words outside its data, which the page
marks with `data-data`. It replaces `ui-views-state-their-questions`.
