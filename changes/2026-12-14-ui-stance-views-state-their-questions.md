---
title: The UI stance asks every view to state the questions it answers
kind: feature
affects:
  - usage
---

The UI stance has a new rule, `ui-views-state-their-questions`: every view (a screen, a tab, a card, a panel) says at its top, and each of its parts at its own
top, the question or questions it answers, marked `data-questions`, and what the view shows answers them. It is a convention agents verify and record with
`naima reviewed stance-ui/ui-views-state-their-questions`; no check holds it, since whether what is shown answers what is asked is a judgment about meaning.
The project follows the stance's new commit, and the generated reference lists the rule.
