---
title: A test's page records its result and withdraws it
kind: feature
affects:
  - usage
---

On a test's page in the centre of Failed tests, a test the owner runs offers Passed and Failed: each records the result in the owner's
name, as `naima set <test> status=passed` or `status=failed` would. The UI's bridge has a new action for it, `test-result`, which takes the
test and `passed` or `failed` and nothing else. Every test's page also offers Withdraw, which asks why and sets the test withdrawn with the
reason as the owner's note: `naima close <test> --wont-fix --reason "<why>"` now works on a test, whose status for work deliberately not
done is `withdrawn`.
