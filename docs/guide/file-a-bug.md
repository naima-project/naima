# File a bug

When something is broken, write it down as an item before anyone tries to fix it ([the rule](rules.md#write-it-down-before-fixing-it)). Usually you tell an agent what
you saw and it does the steps below. They are here so you can follow along or run them yourself.

## Now

1. **Open the item.** Give it a title that says what happened, not what to do:

   ```sh
   naima new bugs "Export drops the alpha channel"
   ```

   It prints the folder it made, `naima-tracker/naima-data/bugs/<slug>/`, and the [item](glossary.md#item)'s permanent [id](glossary.md#id).

2. **Write the page.** Open `README.md` in that folder and put down:
   - **what happened**: what happens, what should happen, and how to see it. An agent writes this in its own words. Your chat with it is copied in only if you say yes
     ([the rule](rules.md#the-owners-chat-stays-private)).
   - **the evidence**: what you ran and what it printed, a number, or a screenshot. Put files in `attachments/` with `naima attach <item> <file> --own`. A file holding a
     secret is refused, so cut the secret out first. A machine name, IP address, home path or user name is refused too. Write `<host>`, `<ip>`, `<path>` or `<user>`
     instead ([the rule](rules.md#no-machine-names-or-private-infrastructure-in-a-repository)).
   - **what you saw and what you only suppose**, kept apart.
   - **the consequence**: who notices, and when.

   Leave out any fix you haven't tried and any cause you haven't checked.

3. **Triage it.** Set at least impact, priority and confidence ([triage](triage.md)):

   ```sh
   naima triage set export-drops impact=high priority=next confidence=reported
   ```

4. **Check and commit.**

   ```sh
   naima check
   git add naima-tracker && git commit -m "File: export drops the alpha channel"
   ```

## Is it a bug at all?

| You are saying…                                  | File it as                                     |
| ------------------------------------------------ | ---------------------------------------------- |
| "this is broken"                                 | `naima new bugs "…"`                           |
| "this needs doing" (work, a decision, a tidy-up) | `naima new todos "…"`                          |
| "I'd like it to do X", and it does not exist     | a feature: [file a feature](file-a-feature.md) |
| "this still has to be tried"                     | `naima new tests "…"`                          |

## The same thing twice

If an item already exists (`naima list bugs` shows them), add what you saw to its page. If two items are about the same thing, link them and keep the
[evidence](glossary.md#evidence) on the one that stays:

```sh
naima link export-drops-2 duplicate-of export-drops
```

## Next

- Rank it: [triage](triage.md).
- Once it's fixed, prove it: [prove and close](prove-and-close.md).
- How an agent does the same thing: [reporting and triage](../agents/reporting-and-triage.md).
