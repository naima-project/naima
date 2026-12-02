# Writing a paper: sections and reviews

A paper has steps with no command to rerun. A section is done when its prose matches the outline you agreed, and a co-author decides that by reading it. The
`pack-papers` pack is built for this. It is the second worked example of a non-software pack, after `pack-analyses` ([Extending Naima](extending-naima.md)).
The agents run the commands below for you, unless you want to run them yourself.

To turn it on, add it to the project's plugins:

```json
"plugins": { "pack-papers": {} }
```

It adds two item types.

- **`sections`** is one section of the paper. It starts as `proposed`.
- **`reviews`** is a co-author's pass over one section. It starts as `open`. It becomes `answered` when every objection is addressed and the section matches
  the outline, or `standing` when an objection was never addressed and the section still does not match.

A review proves a section the way a test proves a requirement, with the same relation, `verifies`/`verified-by`. The proof is a reviewer reading the prose.

```sh
naima new sections "Related work"
naima new reviews "Ada reviews related work" --set reviewer="Ada"
naima link <the review> verifies <the section>
naima set <the review> status=answered       # every objection addressed
naima set <the section> status=confirmed
```

`naima check` notes a section marked `confirmed` that no review has answered, and a section that already matches its outline but is still `proposed`. If a
review is later set to `standing`, the check says which section to move back to `disputed`.

Source: [`naima/src/plugins/pack-papers/index.ts`](https://github.com/naima-project/naima/blob/main/naima/src/plugins/pack-papers/index.ts).
