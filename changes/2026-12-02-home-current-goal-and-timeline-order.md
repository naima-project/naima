---
title: Home's timeline keeps goals in order, a press on it no longer greys it out, and the current goal can be chosen
kind: fix
affects:
  - usage
---

Home's timeline drew a goal before the goal it comes after when the goal before it had no date: release 1.2, declared after release 1.1, showed earlier than
release 1.1. A goal with no date now takes a projected day after the goals before it, and a goal that comes after another is never placed before it; its label
says whether its day is set, expected or only an estimate.

A press on the timeline's mark that moved a few pixels and was let go left the timeline away from now, with every goal but the current one grey. The timeline
now stays at now unless the window was really moved.

Home has a visible way to choose the current goal: under the river, "Current goal" and a menu of the goals with work left, including goals with no forecast. The
choice is kept for the project in the browser. Agents can make the same choice with `mark.choose`.
