# Agree what done means

Every test can pass while the work is still not what you asked for. A new home page can be fast and tidy, and leave you unable to find the decision that waits
for you. A [contract](glossary.md#contract) says what must be true before a piece of work counts as done. You and the agent agree it before the work starts, and
Naima holds the result to what you agreed. The agents run the commands on this page for you, after you say yes.

A contract is a list of gates. Some are decided by a program. The others are judged by an agent that did not do the work, or by you. The project's ordinary
tests stay as they are, and passing them doesn't replace any gate.

## Agree it before the work

A contract belongs to an [item](glossary.md#item). This one has a gate that a program decides, and a file that may not change.

```sh
naima contract agree faster-export --check "speed=deno test test/speed.test.ts" --fixed test/limits.ts --words "Yes: under a second, and the limit stays"
```

The test file that a check's command names is protected without asking, and so are the files it imports from the same top folder. The product's own files stay
free to change, since they are what the check judges.

When the proof is a [property](glossary.md#property) or a test that a person performs, name that item with `--proof` instead of a command. Naima keeps what the
item asks, so rewriting its question later counts as a change of the contract. A property can also hold because the case it speaks of never comes up, so Naima
asks for the item that shows the case happens, with `--reaches "<property>=<item>"`.

The command runs only on the [trunk](glossary.md#trunk), and only while the item is open and not yet fixed. The contract counts once it is committed there.

## Agree what someone must judge

No command can tell whether you understand a page at a glance. For a gate like that, write down what must be seen, how to tell, and what the judge must point
at.

```json
[
  {
    "name": "my-decision",
    "result": "From Home I see which decision waits for me, and how to open it",
    "criterion": "With one block for the owner and one for an agent, a reader who did not build Home names the owner's, opens it, and does not give the owner the other",
    "evidence": "The place on Home that says it, and the screen it opens",
    "judge": "agent",
    "reads": ["ui/src/**"]
  }
]
```

```sh
naima contract agree clear-home --gates gates.json --words "Yes: someone else must find my decision from Home"
```

`judge` is `agent` for an agent that did not do the work, or `owner` when only you can say. `reads` names the files the result depends on.

When the work is ready, another agent asks what to look at and then records what it found.

```sh
naima contract judge clear-home my-decision --on worker/home
naima contract judge clear-home my-decision --on worker/home --pass --by "second reader" --why "Found the decision and opened it" --evidence "Home, first card"
```

The judgement is written on the trunk, and it speaks for the files as they were at that moment. When one of them changes, the gate waits for a new judgement. A
refusal stays until the files change, and another judge's pass doesn't cancel it. If you disagree with a judge, your own word settles it, with `--owner`.

Whatever the tests say, this is what the gate gives:

| Judgement                       | The contract is     |
| ------------------------------- | ------------------- |
| none yet                        | not shown yet       |
| given by the author of the work | not shown yet       |
| refused                         | broken              |
| passed by another agent         | kept, for this gate |

## Protect files whatever the work

Some files matter for every piece of work, such as the ones that hold your limits. List them in the options of the `contracts` plugin, in `naima.json`.

```json
"contracts": { "options": { "fixed": ["test/limits.ts"], "kept": ["test/**/*.test.ts"] } }
```

A `fixed` file may not change without your yes. A `kept` file may change, but it may not be deleted. Moving it to another protected place with the same content
is fine, and so is adding new ones.

## Run the checks

```sh
naima contract run faster-export
naima contract faster-export
```

The first command runs each check on the committed files and records the result beside the item. The second says whether the contract is kept and what is
missing. A result stops counting when a file it depends on changes, so the checks run again after the last edit. If a check depends only on part of the project,
say which part with `--reads` when you agree it, and other edits will leave its result standing.

A test that the agent marks as passed by hand doesn't count for a check that has a command.

Landing and acceptance are two things. A part of the work can land under an item of its own while the item with the contract stays open. That item is accepted
when every gate is met, and landing the branch that closes it asks for the same.

## Say yes to a change

Sometimes the change is right, and the old limit no longer makes sense. The agent lists what its branch changes and shows it to you.

```sh
naima contract approve worker/export
naima contract approve worker/export test/limits.ts --words "Yes, 1.9 is fine for this screen"
```

Your yes covers each file exactly as it is at that moment. If the agent edits the file again, Naima asks again. The yes is a small file in the tracker's
`approvals/` folder on the trunk, so the project's history keeps who recorded it, when, and in what words. To change the contract itself, agree it again.

## Report first, then refuse

At the start Naima only reports. `naima land`, `naima close`, `naima gates`, `naima show` and `naima check` all say what breaks a contract, and nothing is
stopped. When you trust what it reports, set `"mode": "enforce"` in the same options. From then on `naima land` refuses the branch, `naima close` refuses the
item even with `--force`, and a [gate](glossary.md#gate) counts the item as unfinished.

## What it can't do

Naima refuses a judgement by a name that worked on the item, and one written on the branch that is judged. It can't prove that two agents are independent: it
knows the name each one gives, and records the session it ran in. In the same way, `--words` and `--owner` record that you said yes, and don't prove that it was
you.

A contract keeps an agent that works in good faith from loosening a check without asking you. It can't stop one that means harm. Agents run as your user on your
machine, so such an agent could write your yes for you, edit Naima itself or commit without it. All of that stays visible in the project's history, as long as
your git server refuses to rewrite the trunk and the [development lines](lines.md).

Naima can't tell a stricter limit from a looser one, so it asks about both. It also doesn't notice a protected test that stays in place but checks less, unless
the file is in a contract or among the `fixed` ones.
