# Write a project rule

A project's own rules cover how an agent works here (quiet, simple or fast modes), how it reports, and what it asks before acting. Each is an
[item](glossary.md#item) in `naima-tracker/naima-data/rules/`, and Naima shows them to whoever starts work. The rules every project holds to are on
[the rules page](rules.md). The agents run these commands for you unless you would rather run them yourself.

## One rule, one item

```sh
naima new rules "Ask before deleting" --set audience=agents --set strength=must
```

Then write its page, `rules/ask-before-deleting/README.md`. State the rule so it can be followed without asking, and say why it exists.

```markdown
# Ask before deleting

Ask first before deleting data or items, force-pushing, or discarding someone's uncommitted work.

Why: what cannot be undone is the owner's decision.
```

| Field        | Values                                                                                                   |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| `audience`   | `agents`, `people`, `everyone`                                                                           |
| `strength`   | `must` (always), `should` (unless there is a reason, given where the work is recorded)                   |
| `enforcedBy` | optional: the name of the check or [gate](glossary.md#gate) that holds the rule                          |
| `ack`        | optional: the exact phrase an agent gives back to acknowledge the rule; if it's unset, none is asked for |

A rule with `ack` is checked. `naima rules` and `naima guide` print the phrases of all active rules as the one line an agent must give back
(`Acknowledge: Quiet mode on · Fast mode on`). `naima pass --ack "<line>"` refuses a session note unless every phrase is in it, and `naima check` flags a later
note that lacks them. `naima rules check-ack <file|->` checks any other text, such as a worker's reply.

## Retiring a rule

A rule starts `active`. When it is no longer in force, run `naima set <rule> status=retired` and say on its page what replaced it. It stays in the tracker as
history and is shown nowhere. No board of open work lists it.

## Ready-made templates

Some lessons come up in every project: a predicate checked in two places, a "do not restore" comment nobody acts on, user data written into a file the next
update overwrites, a cache keyed by an id nothing cleans up, and migration code kept for a format no release produces. The optional `rule-templates` plugin
ships one rule for each:

```json
"plugins": { "rule-templates": {} }
```

```sh
naima rule-templates                    # list what it ships, each with its id
naima rule-templates add one-predicate  # writes it as an ordinary rules item
```

`add` writes an ordinary rules item with `audience: agents`, which you edit like any rule. Turning the plugin on adds nothing by itself.

## What `naima check` holds

The check fails on an active rule with no text (an empty page, or a template's own text), with a missing or unknown audience, or whose `enforcedBy` names no
check or gate. See the [reference](../reference/reference.md#rules).

How the agents read these rules is described in [read the project's rules](../agents/read-the-project-rules.md).
