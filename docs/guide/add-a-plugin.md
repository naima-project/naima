# Add a plugin someone gave you

A colleague or another project may hand you a [plugin](glossary.md#plugin), as a single file or a git repository. You do not need to read its code to add it,
but adding it means you trust it, because it runs inside Naima. Naima runs only a plugin that is pinned, so what runs is what you reviewed
([the rule](rules.md#third-party-code-runs-only-pinned)). The agents can do every step below for you.

## A file

1. Put it in the project, for example `tools/hello.mjs`, and commit it.
2. Find its fingerprint, which is its sha256:

   ```console
   $ shasum -a 256 tools/hello.mjs
   91532e4fc03758f98e3e2721b64f12d26c7e42536ae7c1bca388f8edb48ac96c  tools/hello.mjs
   ```

   On Windows: `Get-FileHash tools/hello.mjs`.

3. Name it in `naima-tracker/naima-data/naima.json` with that fingerprint. You choose the name (`hello` here): lowercase letters, digits and dashes.

   ```json
   {
     "plugins": {
       "hello": { "source": { "path": "tools/hello.mjs", "sha256": "91532e4fc03758f98e3e2721b64f12d26c7e42536ae7c1bca388f8edb48ac96c" } }
     }
   }
   ```

4. Run the checks and confirm it is loaded:

   ```sh
   naima check
   naima plugins
   ```

If the file changes, every command refuses to run until you pin the new fingerprint:

```console
$ naima check
naima: naima.json: plugins.hello: tools/hello.mjs has changed since it was pinned: its sha256 is 91532e4fc03758f98e3e2721b64f12d26c7e42536ae7c1bca388f8edb48ac96c, not 0000000000000000000000000000000000000000000000000000000000000000 — review it, then pin the new hash
```

Review what changed, then copy the new fingerprint into `naima.json`.

## A git repository

Name the repository, the full commit to run, and the file inside it:

```json
{
  "plugins": {
    "ops": { "source": { "git": "https://example.org/ops-plugin.git", "commit": "<the full 40-character commit>", "path": "index.mjs" } }
  }
}
```

The first run fetches it into `naima-tracker/plugins/ops/`, which git ignores. To move to a newer version, change `commit`. If the repository has a
`naima-plugin.json` at its root ([describing a plugin](extending-naima.md#describing-a-plugin-naima-pluginjson)), its `entry` is the `path` to pin.

## Its options

If the plugin takes options, they go next to `source`:

```json
{ "plugins": { "hello": { "source": { "path": "tools/hello.mjs", "sha256": "…" }, "options": { "strict": true } } } }
```

Its own documentation describes what it adds. `naima docs` also prints the reference of every loaded plugin.

## Removing it

Delete its entry from `plugins`. If it added a type, its [items](glossary.md#item) stay on disk, and `naima check` reports a folder that no loaded plugin owns
(the check `layout`).

To write a plugin of your own, see [extending Naima](extending-naima.md) and the [plugin contract](../reference/plugin-contract.md).
