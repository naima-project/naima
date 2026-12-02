# Announce only what is true

What your project tells the world in its release notes, changelog, README and site is worked out from the tracker. A [feature](glossary.md#feature) can be
announced once it is _announceable_: it is user-facing, shipped, documented, and checked by a person or end to end. The agents run the commands on this page
for you, unless you want to run them yourself.

## Mark what a feature is for

Two fields describe this. Set them when the feature is filed or later:

```sh
naima set features/search facing=user      # someone using the software sees it
naima set features/cache facing=internal   # only who works on it does: never announced
naima set features/search major=true       # an announcement leads with it
```

## See what may be announced

```console
$ naima announce
2 announceable
  ★ features/search  Search  (shipped 2026-01-10)
  · features/export  Export  (shipped 2026-01-12)
```

`★` marks a major feature. `--since 2026-01-01` keeps the features shipped since that date. `--gate v1` keeps those on a [gate](glossary.md#gate), which is
what a release made from that gate announces. `--json` prints the list as data. A feature closed with `naima close` counts as shipped.

`naima announce --all` also lists each user-facing feature that is not announceable yet, with what it lacks:

```console
1 user-facing, not announceable
  ✗ features/sharing  Sharing — not documented: set docs=<path>[#heading]
```

| Lacks       | Fix                                                                                                                                                                                                      |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| user-facing | `facing=user`, if it is                                                                                                                                                                                  |
| shipped     | it is not on the main branch yet: nothing to announce                                                                                                                                                    |
| documented  | the page that documents it, named in `docs`                                                                                                                                                              |
| checked     | a [test item](glossary.md#test-item) that verifies it and has passed, run by a person (`runBy=human`) or by an agent driving the running software (`runBy=agent-hands`); a unit test alone is not enough |

## The changelog

If the project keeps one file for each change of behaviour in a `changes/` folder ([the format](../../changes/README.md)), the changelog is built from them:

```sh
naima changes --from v1.0.0
```

This prints Markdown release notes for everything since that tag. Breaking changes and changes you have to act on come first, then new features, other
changes and fixes. Without `--from` it starts at the newest version tag.

## Credits

Release notes end with a Credits section. It lists Naima, every plugin or stance loaded from outside Naima, and every tool the loaded plugins install or run.
Each entry gives where it is published, who made it, its licence and the version in use. `naima changes` and `naima announce --gate <gate>` add it. To see it
on its own:

```sh
naima credits             # as text
naima credits --markdown  # as the Credits section of release notes
naima credits --json      # one object for each credit
```

Each credit comes from an attribution the plugin declares: `name`, `homepage`, `source`, `authors`, `license` and `version`. A plugin or stance from outside
Naima declares it under `attribution` in its manifest. A tool declares `source` and `authors` beside its `homepage`, `licence` and `version`. A program a
plugin only runs, such as one it finds on the PATH, goes under `credits`. When a field is missing, `naima credits` says which. This way of crediting is
provisional, and the fields may change.

## The README and the site

`naima check` fails when the README names a feature that is not announceable, by its label (`features/sharing`) or by its full title. To check the site's
pages too, list them in the option `copy`:

```json
"plugins": { "announce": { "options": { "copy": ["README.md", "site/index.html"] } } }
```

The agent that writes announcements, and what it refuses to write, are in [the announcer](../agents/announcer.md). Every option is in the
[reference](../reference/reference.md).
