---
title: In the desktop app the View menu's timeline place no longer fails, and a study's view parts are never squeezed
kind: fix
affects:
  - usage
---

The desktop app logged `bridge: timeline_placed -> error` at every start: the
page sent the shell's own command, which checks where the timeline stands in the
View menu, on to Naima, which has no such command. The page now sends it to the
shell, and the shell answers it whichever way it comes.

A study whose view has several parts showed them side by side in ever narrower
columns, in the browser and in the app alike: with four parts, one was a word
wide. The parts now sit in rows of at most two, each at least a quarter of the
window wide, beside a narrower column for the path. A layout kept from the old
arrangement is not carried over; the Layout menu's Reset gives the new one too.
A drawing wider than its card scrolls inside the card instead of being cut off at
its edge.
