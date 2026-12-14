---
title: A property's formula is read on its page in Work › Properties, and Specs has no Properties tab
kind: behaviour-change
affects:
  - usage
---

A property is what the project wants to know, and how it is checked is a separate matter: a formula, a test or a program.
The UI now has one Properties screen, under Work. On a property's page, each check that model checking runs shows its
formula part by part with what each part means, the model it is checked on (a link to its drawing in Specs › Models), its
last run, and a recorded counterexample that can be played on the model's drawing. Specs keeps Requirements,
Specifications, Models and Runs; its Properties tab is gone, and `#specs_properties` no longer names a screen.
