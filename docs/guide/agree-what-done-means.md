# Agree what done means

An agent that can't meet a check is tempted to change the check. It raises a limit a little, or deletes a test that no longer fits, and the work looks finished.
A [contract](glossary.md#contract) prevents that, because you and the agent agree what "done" means before the work starts, and Naima holds the result to what
you agreed. The agents run the commands on this page for you, after you say yes.

## Agree it before the work

A contract belongs to an [item](glossary.md#item). It names the checks that must pass and the files that may not change.

```sh
naima contract agree faster-export --check "speed=deno test test/speed.test.ts" --fixed test/limits.ts --words "Yes: under a second, and the limit stays"
```

The test file that a check's command names is protected without asking, and so are the files it imports from the same top folder. The product's own files stay
free to change, since they are what the check judges. When the proof is a [property](glossary.md#property) or a test that a person performs, name that item with
`--proof` instead of a command.

The command runs only on the [trunk](glossary.md#trunk), and only while the item is open and not yet fixed. The contract counts once it is committed there.

## Protect files whatever the work

Some files matter for every piece of work, such as the ones that hold your limits. List them in the options of the `contracts` plugin, in `naima.json`.

```json
"contracts": { "options": { "fixed": ["test/limits.ts"], "kept": ["test/**/*.test.ts"] } }
```

A `fixed` file may not change without your yes. A `kept` file may change, but it may not be deleted. Moving it to another protected place with the same content is
fine, and so is adding new ones.

## Run the checks

```sh
naima contract run faster-export
naima contract faster-export
```

The first command runs each check on the committed files and records the result beside the item. The second says whether the contract is kept and what is
missing. A result stops counting when a file it depends on changes, so the checks run again after the last edit. If a check depends only on part of the project,
say which part with `--reads` when you agree it, and other edits will leave its result standing.

A test that the agent marks as passed by hand doesn't count for a check that has a command.

## Say yes to a change

Sometimes the change is right, and the old limit no longer makes sense. The agent lists what its branch changes and shows it to you.

```sh
naima contract approve worker/export
naima contract approve worker/export test/limits.ts --words "Yes, 1.9 is fine for this screen"
```

Your yes covers each file exactly as it is at that moment. If the agent edits the file again, Naima asks again. The yes is a small file in the tracker's
`approvals/` folder on the trunk, so the project's history keeps who recorded it, when, and in what words. To change the contract itself, agree it again.

## Report first, then refuse

At the start Naima only reports. `naima land`, `naima close`, `naima gates`, `naima show` and `naima check` all say what breaks a contract, and nothing is stopped.
When you trust what it reports, set `"mode": "enforce"` in the same options. From then on `naima land` refuses the branch, `naima close` refuses the item even
with `--force`, and a [gate](glossary.md#gate) counts the item as unfinished.

## What it can't do

A contract keeps an agent that works in good faith from loosening a check without asking you. It can't stop one that means harm. Agents run as your user on your
machine, so such an agent could write your yes for you, edit Naima itself or commit without it. All of that stays visible in the project's history, as long as
your git server refuses to rewrite the trunk and the [development lines](lines.md).

Naima can't tell a stricter limit from a looser one, so it asks about both. It also doesn't notice a protected test that stays in place but checks less, unless
the file is in a contract or among the `fixed` ones.
