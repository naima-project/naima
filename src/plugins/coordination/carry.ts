// naima carry: an item filed on a branch (a development line's, a worker's) is copied to the trunk under its own id, as it
// was filed, so that the branch's landing meets the same item and not a second one of the same title. An item made again
// with naima new would have another id, and the line's copy would collide with it in the same folder.

import { join } from "node:path"
import {
  type Command,
  commitTrackerPaths,
  contextAt,
  currentBranch,
  gitOrNull,
  mustGit,
  parse,
  posixRelative,
  readText,
  runGit,
  str,
  trunk,
  usageError,
  writeFileAtomic,
} from "../../core/api.ts"

/** What a branch's own work writes on an item, which the copy leaves behind: its fixed mark and its runs. */
const OWN_WORK = ["fixedOn", "lastTestRun", "lastRun", "redSeen", "evidenceKind"]

export const carryCommand: Command = {
  name: "carry",
  says:
    "copy an item filed on a branch to the trunk under its own id, as it was filed: its folder, id, title, fields and links, as filed, committed on the trunk, so that the landing of the branch merges cleanly",
  enforces:
    "it runs on the trunk of a project whose tracker shares the code's repository, and refuses an item the trunk holds already, by id or by folder, or one the branch does not have; the fixed mark and the run fields stay the branch's own; the commit names the command, which the trunk guard takes for a tracker addition",
  usage: "carry <item> --from <branch>",
  options: [{ name: "--from", says: "the branch that holds the item: a development line (line/<gate>) or a worker's branch" }],
  examples: ["carry bugs/export-drops-alpha --from line/release-1.3"],
  run(args, ctx) {
    const p = parse(args, { from: { type: "string" } })
    const ref = p.positionals[0]?.trim()
    const from = str(p, "from")?.trim()
    if (!ref || p.positionals.length > 1 || !from) throw usageError(this)
    if (ctx.sibling) throw new Error("carry copies within one repository: with a tracker of its own, copy the item's folder between its branches with git")
    const main = trunk(ctx.root)
    if (!main || currentBranch(ctx.root) !== main) throw new Error(`carry runs on the trunk (${main ?? "none"}), where the item is to be filed`)
    if (gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `refs/heads/${from}`) === null) throw new Error(`no branch ${from}`)
    const at = contextAt(ctx, `refs/heads/${from}`)
    let id: string, dir: string
    try {
      const item = at.ctx.repo.resolve(ref)
      id = item.meta.id
      dir = posixRelative(at.ctx.trackerRoot, item.dir)
    } finally {
      at.dispose()
    }
    if (ctx.repo.byId.has(id)) throw new Error(`${ref} is on ${main} already, under the same id: nothing to carry`)
    const prefix = posixRelative(ctx.root, ctx.trackerRoot)
    const where = prefix ? `${prefix}/${dir}` : dir
    if (gitOrNull(ctx.root, "rev-parse", "--verify", "--quiet", `refs/heads/${main}:${where}`) !== null) {
      throw new Error(`${where} exists on ${main} already, for another item: nothing was copied`)
    }
    // As it was filed: the folder in the commit of the branch that added it, so that the branch's own copy, unchanged since,
    // is the same blob and the landing meets it with no conflict.
    const added =
      (gitOrNull(ctx.root, "log", "--reverse", "--diff-filter=A", "--format=%H", `refs/heads/${from}`, "--", `${where}/meta.json`) ?? "").split("\n")[0]
    const filed = added || `refs/heads/${from}`
    const listed = runGit(ctx.root, ["ls-tree", "-r", "--name-only", filed, "--", where])
    const files = listed.ok ? listed.out.split("\n").filter(Boolean) : []
    if (!files.length) throw new Error(`${from} holds no folder ${where}`)
    mustGit(ctx.root, "checkout", filed, "--", ...files)
    const metaPath = files.find((f) => f.endsWith("/meta.json"))
    if (metaPath) {
      const file = join(ctx.root, metaPath)
      const meta = JSON.parse(readText(file)) as Record<string, unknown>
      // What the filing itself carried of the branch's own work stays behind; a copy as filed has none, as a rule.
      if (OWN_WORK.some((k) => k in meta)) {
        for (const k of OWN_WORK) delete meta[k]
        writeFileAtomic(file, JSON.stringify(meta, null, 2) + "\n")
      }
    }
    const failed = commitTrackerPaths(ctx.root, "carry", files, prefix)
    if (failed) throw new Error(`the item is copied to ${where} but not committed (${failed}): commit ${where} on the trunk`)
    ctx.out(`carried ${ref} (${id}) from ${from} to ${main}, committed: its landing meets the same item`)
    return 0
  },
}
