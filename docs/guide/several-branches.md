# Work on several branches at once

Several people or agents can work on one project at the same time with nothing but git. Each piece of work has its own [worktree](glossary.md#worktree) and its
own [branch](glossary.md#branch) ([the rule](rules.md#one-worktree-per-piece-of-work)). The agents run the commands on this page for you, unless you want to run
them yourself. The agents' full procedure, with the reason for each step, is in [opening a worktree](../agents/opening-a-worktree.md),
[closing a worktree](../agents/closing-a-worktree.md) and [worktree isolation](../agents/worktree-isolation.md).

## Start a piece of work

```sh
naima open export-drops --as ada --name export-alpha --note "fixing the alpha channel"
cd ../project-worktrees/export-alpha
git add naima-tracker && git commit -m "Claim export-drops"
```

- `naima open` makes a second checkout in its own folder, on a new branch from the [trunk](glossary.md#trunk), and claims the item there. The branch is named
  `<who>/<what>` (here `ada/export-alpha`), and the folder is `<what>` in `<project>-worktrees` beside the main checkout. `naima check` fails on a worktree or
  branch that does not follow this scheme, and on a worktree that has work but no claim. A worktree elsewhere with no claim, such as one made before Naima was
  installed, is left alone with a note ([the rule](rules.md#worktrees-and-branches-are-named-by-one-scheme-and-every-worktree-carries-a-claim)). Install the
  project's dependencies there before running anything.
- `naima open` refuses a new worktree once as many worker worktrees are open as the coordination option `maxWorkers` allows (3 by default), because every worker
  is paid for while it runs. The refusal lists the open ones. Remove one that has landed with `naima prune --branch <branch> --write`, give related items to one
  worker, or raise the bound: `"plugins": { "coordination": { "options": { "maxWorkers": 4 } } }`. `naima hello` states the bound.
- The first `naima` command run in the new worktree fetches its own copy of Naima from the main checkout's copy, at the same locked commit.
- The claim is one file belonging to this branch, saying what it works on. `naima claim` adds items to it. Others see it at once, and nobody is locked out:
  several branches may claim the same [item](glossary.md#item), and `claim` tells you who else holds it.

## See who is doing what

```sh
naima claims        # every claim, from every local branch
naima summary       # the same, with the last session notes
naima claim --step "running the gates"    # say what this branch is doing now
```

These views read every local branch and every worktree's folder, including uncommitted files. A branch that exists only on someone else's machine shows up once
it has been fetched and checked out.

`naima claim --step` replaces the branch's previous step and records the time. `naima claims` and `naima summary` show the step and how many minutes ago it was
posted. When neither a step nor a commit on the branch is newer than the coordination option `silentAfter` (15 minutes by default), the claim is marked "silent
for N min — possibly stuck".

When a worker has died or is stuck, `naima recover <branch>` gathers what the worker that takes over needs: the claim's items and last step, the commits the
trunk lacks, what is not committed in its worktree, and the last entries of the stuck worker's agent transcript (12 unless `--tail <n>` says otherwise, each cut
to a line). Those entries hold what it had found or decided but not yet written down. The transcript is found the way each agent tool keeps them, and a tool
without a reader gets the rest of the report only. It is read only to continue the work, and is never written to a file or copied into the repository, because
[the owner's chat stays private](rules.md#the-owners-chat-stays-private).

## Finish a piece of work

From inside the worktree:

```sh
naima claim --preparing     # told when the trunk moves under the branch
naima release export-drops
naima pass "Fixed export of the alpha channel; proven by tests/export-keeps-alpha; layered PSD files not tried" --ack "<line>"
naima check
git add -A && git commit -m "Release the claim; session note"
git merge --no-edit main
```

- `naima release` drops this branch's claim. Run it here, not on the trunk. `naima claim` refuses to run on the trunk, because a claim there would be copied to
  every branch that merges the trunk.
- `naima pass` writes a [session note](glossary.md#session-note) saying what changed, what is proven, and what was **not** verified.
- Merging the trunk into the branch first makes the trunk its ancestor, which landing requires. Resolve any conflicts here and run the checks again.

Then, from the main checkout, on the trunk:

```sh
naima land ada/export-alpha                     # one marker commit, Closes: export-drops
naima prune --branch ada/export-alpha --write   # the worktree and the branch
```

`naima land` makes a [marker](glossary.md#marker): a merge commit with the branch tip's tree that names each item it closes in a `Closes:` trailer. By hand that
is `git merge-base --is-ancestor main ada/export-alpha && git merge --no-ff ada/export-alpha -m "Land ada/export-alpha" -m "Closes: <item id>"`. Right after the
marker, `naima land` adds one more commit that records the marker's hash in the `commits` field of each item it closes, so `naima close` finds a commit
reachable from the trunk. A landing made by hand needs `naima set <item> commits=<marker>` instead.

If `naima land` refuses because the trunk is not an ancestor of the branch, the trunk has moved. Merge it into the branch again
([the rule](rules.md#every-landing-is-a-marker-naming-the-items-it-closes)).

Before the trunk moves, `naima land` checks the proofs of what the branch changed. A property verified on a file the branch changed has to hold on a current
run, and a test suite that reads one has to have a passing recorded run on the branch's files. Models in development are left out. If something is not current,
nothing lands: the worker runs `naima verify` or `naima metrics run --record` on the branch and commits the runs. When a proof cannot be made current in time
(it takes days, say), `--stale-proofs "<reason>"` lands the branch anyway, and the marker keeps the reason in a `Stale-proofs:` trailer
([when the rules apply](prove-and-close.md#when-the-rules-apply)).

A branch may close no item in two cases:

- It changes only tracker data, such as the notes and decisions of a review. `naima land <branch> --tracker-only "<reason>"` lands it, and the marker keeps the
  reason in a `Tracker-only:` trailer in place of `Closes:`. It still closes the items the branch claimed or that `--closes` names, once they are done or fixed.
  An item the branch claimed and did not fix stays open, so a branch opened on a discussion that waits for the owner can land a better description of it. It is
  refused when the branch changes any file outside the tracker data.
- Its work meets a [requirement](glossary.md#requirement). A requirement is met by the test that verifies it, not closed.
  `naima land <branch> --meets <requirement>` lands it, and the marker names the requirement in a `Meets:` trailer. Naima checks the branch tip first: a test
  (or another item) that verifies the requirement must have passed there, nothing may refute it, and that test must not have passed on the trunk already, so the
  branch is what made it pass. The items the branch claimed or that `--closes` names are still closed, except a claimed requirement.

`naima prune --branch` deletes a branch only when the trunk or an `archive/<branch>` tag holds its commits. It also deletes the branch's copy on the remote (the
shared remote, else `origin`) when the trunk holds that copy's commit. `naima prune --write` with no branch also deletes every merged worker branch it finds on
the remote and says what it removed; without `--write` it lists them. A failed delete is reported and never stops the prune. `--archive` makes the tag, for work
set aside rather than merged. A worktree is removed only when nothing in it is uncommitted, submodules included.

## Work for a later goal: lines

Work for a later goal, such as the next release, goes on that goal's line, the long-lived branch `line/<gate>`. Items' branches start from it and land on it,
and it lands on the trunk when the trunk is ready ([development lines](lines.md)).

## A small fix in one command

For a fix small enough to need no plan, `naima fix "<title>"` goes the whole way in one step, starting from a change already made and not committed.

- On the main checkout, on the trunk, it files the item (a bug unless `--type` names another type with `fixedOn`) and commits it on the trunk, opens the item's
  worktree and branch, moves the change there, sets `fixedOn`, releases the claim, commits, lands the branch and prunes it. The branch is `<who>/<what>`. `--as`
  names who, or else the coordination plugin's `who` option, or else `coordinator` when an agent runs it. When none says, it asks for `--as` before writing
  anything.
- On a worker's branch it files the item, claims it, sets `fixedOn`, releases the claim and commits everything on the branch. It then says the branch is handed
  over, with the `naima land` line the coordinator runs, and never touches the trunk.

It takes the same steps as the normal path and stops where that path stops. If the trunk moved since the branch was made, it merges the trunk into the branch
and tries the landing once more. If a step is refused once the worktree is open, the branch, the worktree and what was committed stay, with the claim held in
the worktree. A refused landing has its reason added as a note on the item, and the run says what to do next. Once the cause is fixed, running `naima fix` again
with the same title takes up that branch and worktree and lands it. The item still needs its proof checked before `naima close`. With the tracker in a
repository of its own, the steps are taken one by one.

## One writer: no locks

Naima has no locks. A claim says who is working on what and never excludes anyone. The things that only one session at a time should touch (the trunk, the
published site and the release tags) have a single writer, the coordinator. Only the coordinator lands branches, pushes the trunk, publishes the site and makes
releases, and when it matters the owner decides what lands and when. Every worker prepares its part on its own branch (the code, the site's sources, a draft of
the release notes) and hands the branch over ([the rule](rules.md#no-locks-the-coordinator-is-the-single-writer)).

A role can own a kind of work without writing to the trunk. A project declares its roles in the roles plugin's `roles` option. For example, a website manager
could prepare the site's changes, and `naima queue --role website-manager` would list the items of kind `site` that everyone else files:

```sh
naima plugin set roles 'roles={"website-manager":{"title":"Website manager","owns":"the site'"'"'s sources: it prepares every site change on its branch","refuses":["making a site change filed by someone else without its item"],"kinds":["site"],"types":[]}}'
naima new todos "Site: fix the install line" --set kind=site
```

## Two branches, one title

Two branches that open an item with the same title would create the same folder, so `naima new` first looks at every other local branch and picks a free name
(`…-2`). It cannot see a branch on another machine that has not been fetched, so a collision is still possible, and git reports it at the merge.

## Claims left behind

```sh
naima prune            # stale claims, and why each is stale
naima prune --write    # remove them; commit the deletions
```

A claim is stale when its branch is gone, when it names the trunk (an older program wrote such claims), when its branch is merged into the trunk and the merge
brought its file there, or when every item it claims is done or closed. `naima claims` lists stale claims apart, at the end, and `naima check` adds a note for
each one. A claim that names a closed item next to open ones gets a note with the `naima release` that drops the closed item. Release someone else's claim by
hand only when nothing is being worked on there and nothing on that branch is left unmerged.

## Work at risk

Naima pushes nothing by itself. `naima land` merges without pushing, and a worker's branch may exist only on your machine. So `naima hello` lists, one line
each, what a lost disk would take with it: the trunk and every open line with commits their remote branch lacks, every other branch with commits on no remote
(and how old the oldest is), and every worktree with uncommitted changes (and how long they have sat). Each line ends with the command that makes it safe, such
as `git push origin main`. Nothing is listed when everything is safe or the clone has no remote. It reads only git, from the remote branches as your last fetch
left them, and never touches the network.

## Work left behind

```sh
naima stale            # every branch, worktree and claim left behind, with the next step
naima stale --write    # drop what nothing needs, as prune --write does
naima stale --json     # the same, as data
```

Workers stop without warning: a session ends, an agent crashes. A branch counts as stale when its claim is stale, or when nothing has happened on it for
`staleAfter` hours (24 unless the coordination plugin's options say otherwise). Something happening means a commit, a step posted with `naima claim --step`, a
session note written on the branch, or a file changed in its worktree and not yet committed.

For each one `naima stale` shows the worktree, the last commit, the files not committed, how many commits the trunk lacks, whether the branch is up to date with
the trunk, and the items its claim holds with their status. It then suggests the next step:

- **resume** when anything is not committed, or the branch is behind the trunk with open items: hand the worktree to a new worker, who looks at `git status`
  first and never throws away what is there;
- **land** when the branch is ahead of the trunk, up to date with it and holds open items: run its gates, then `naima land <branch>`;
- **archive** when it has commits the trunk lacks but no open item claimed: `naima prune --branch <branch> --archive --write` keeps them under an
  `archive/<branch>` tag;
- **drop** when the trunk already has everything, or the branch is gone: `naima prune --branch <branch> --write`, then `naima prune --write` for the claim.

`naima summary` has a "stale work" section with one line per entry.

### Dropped by itself

Naima drops what nothing needs, without asking, at `naima hello`, after every `naima land` and at `naima claims`. That is:

- a branch the trunk or a line already holds all of, with its clean worktree, in the project and in Naima's own clone;
- a landed branch whose worktree holds only a claim file left over from the landing;
- a worktree that git reports as prunable because its folder is gone;
- a claim whose branch is gone, or is only a remote-tracking ref whose work is on a line or the trunk and has been quiet for `staleAfter` hours. A claim on your
  disk is removed as `naima prune --write` does, to be committed. One that a development line carries is removed by a commit on that line, made from the main
  checkout.

Everything else is only named, with its next step: a worktree with uncommitted changes, a branch with commits no line holds, a detached worktree, a claim whose
items are all closed. `naima hello` says one line for each kind dropped and one for what needs you. The check reads git alone and takes under a second.
