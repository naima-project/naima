// The command line a host runs for a run of a checkpoint or of a landing check: in a checkout of its own at the commit under
// test, with the program the commit's lock names (never the host's own checkout or program, which can be older).
import { type Context, gitOrNull, type Host, hostTreeLine, lowPriority, projectHosts, trackerFolder } from "../../core/api.ts"

/**
 * The word of the run for a host's shell: the command line the host runs, in the checkpoint's own checkout there, at the
 * checkpoint's tip, never in the host's own checkout. `opts.name` gives the run a checkout of its own beside the others of
 * the checkpoint, `opts.ref` is the ref the tip was sent under when it is not the checkpoint's, `opts.trunk: false` a tip sent
 * without the trunk.
 */
export function hostLine(ctx: Context, host: string, tip: string, command: string, opts: { name?: string; ref?: string; trunk?: boolean } = {}): string {
  let h: Host | undefined
  try {
    h = projectHosts(ctx.config.plugins["long-work"]?.options ?? {}).get(host)
  } catch {
    // the host is reported where it is read
  }
  const windows = h?.shell === "cmd"
  if (!h) return lowPriority(command, windows)
  const tracker = trackerFolder(ctx.root, ctx.trackerRoot)
  return hostTreeLine(
    h,
    tip,
    lowPriority(command, windows),
    { ...opts, ...(tracker && !tracker.startsWith("..") ? { trackerDir: tracker, ...lockOf(ctx, tip, tracker) } : {}) },
  )
}

/** What the tip's lock names (naima.json in the tracker's data): the source the program's origin on the host must be, and the commit the program is at; none of either when unread. */
function lockOf(ctx: Context, tip: string, tracker: string): { source?: string; lock?: string } {
  try {
    const text = gitOrNull(ctx.root, "show", `${tip}:${tracker}/naima-data/naima.json`)
    const read = JSON.parse(text ?? "") as { source?: unknown; commit?: unknown }
    return {
      ...(typeof read.source === "string" && read.source ? { source: read.source } : {}),
      ...(typeof read.commit === "string" && /^[0-9a-f]{40}$/.test(read.commit) ? { lock: read.commit } : {}),
    }
  } catch {
    return {}
  }
}

/** The launcher's command, from the project's root, for the host's shell: the program the tip's own lock names, run in the tip's checkout. */
export function tipLauncher(ctx: Context, windows: boolean, args: string[], quote: (w: string) => string): string {
  const tracker = trackerFolder(ctx.root, ctx.trackerRoot)
  const launcher = tracker && !tracker.startsWith("..") ? tracker : "naima-tracker"
  return [windows ? `${launcher.split("/").join("\\")}\\naima.cmd` : `sh ${launcher}/naima.sh`, ...args.map(quote)].join(" ")
}
