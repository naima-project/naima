---
title: A heavy landing check can have more than an hour, and a check ended by its budget says so
kind: feature
affects:
  - usage
  - api
---

A heavy landing check on the landing host had one hour, and a check that needed longer was ended and reported as "not run". The coordination option
`heavyBudgets` now gives a check its own time, such as `{ "ui-stance-checks": "3h" }`; a check not named keeps the hour. A check ended by its budget is reported
as having run and been ended by it, with the budget and the option that changes it, and it still refuses the landing, since what it found is not known.
