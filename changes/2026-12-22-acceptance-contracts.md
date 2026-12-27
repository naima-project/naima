---
title: Agree what done means before the work, and hold the result to it
kind: feature
affects:
  - usage
  - workflow
  - api
  - data
commands:
  - added contract
checks:
  - added contracts-kept
---

The owner and an agent can now agree what "done" means for an item before the work starts: `naima contract agree` records the checks that must pass and the files
that may not change. A gate that no program can decide is agreed with its criterion, and `naima contract judge` records the judgement of an agent that did not
do the work, or the owner's. A property is agreed together with the one that shows its case happens. `naima contract run` runs the checks and records the results, and `naima contract approve` records the owner's yes to a change. The new
`contracts` plugin also takes files that are protected whatever the work: `fixed` ones may not change, `kept` ones may not be deleted. The contract is read from
the trunk, never from the branch it judges.

Naima only reports what breaks a contract, in `naima land`, `naima close`, `naima gates`, `naima show`, `naima check` and the item's page. A project that sets the
plugin's `mode` to `enforce` has the landing and the close refused until the owner approves. A project with no contract and no protected files sees no difference.

For plugins, a landing report may say `always: true`, to run at every landing even in checkpoint mode, and may give `notes`, lines said before the landing that
never refuse it.
