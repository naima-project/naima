// Whether a project looks public: what `naima init` decides where the tracker lives from.
//
// From the code repository's `origin`: none, or a path on this disk, is
// private; a GitHub repository is asked of GitHub's public API without
// credentials — 404 is private (or not there, which is no more public), a 200
// is what the answer's `private` field says, since a proxy that signs the
// request sees the owner's private repositories too —; anything else, or no
// answer, is unknown, which init treats as public: it asks before it commits
// a tracker where anyone could read it.

import { gitOrNull } from "./git.ts"
import { transientError, transientStatus } from "./net.ts"

export type Visibility = "none" | "private" | "public" | "unknown"

/** The host the probe asks: what the launcher lets init reach. */
export const VISIBILITY_HOST = "api.github.com"

/** `owner/repo` of a GitHub remote URL, https or ssh; null for any other. */
export function githubRepo(url: string): string | null {
  const m = url.trim().match(/^(?:https?:\/\/(?:[^@/]+@)?github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([^/\s]+)\/([^/\s]+?)(?:\.git)?\/?$/)
  return m ? `${m[1]}/${m[2]}` : null
}

/** Whether a remote URL names a repository on this disk: a path, or file://. */
export const isLocalRemote = (url: string): boolean => /^(file:\/\/|\/|\.{1,2}\/|[A-Za-z]:[\\/])/.test(url.trim())

/** How long one request to GitHub's API may take: a first request through a proxy sets up its tunnel and TLS, which takes seconds. */
export const PROBE_TIMEOUT_MS = 15_000
/** A failed request (no answer, or a server's failure of the moment) is asked once more after this wait. */
export const PROBE_RETRY_PAUSE_MS = 1_000

/** How a URL's visibility is asked: GitHub's public API, up to twice, fifteen seconds at most each. */
export async function probeVisibility(
  url: string,
  ask: typeof fetch = fetch,
  o: { timeoutMs?: number; pauseMs?: number } = {},
): Promise<Visibility> {
  const repo = githubRepo(url)
  if (!repo) return "unknown"
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const r = await ask(`https://${VISIBILITY_HOST}/repos/${repo}`, {
        headers: { "user-agent": "naima-init", accept: "application/vnd.github+json" },
        signal: AbortSignal.timeout(o.timeoutMs ?? PROBE_TIMEOUT_MS),
      })
      if (transientStatus(r.status) && attempt === 1) {
        await r.body?.cancel()
      } else if (r.status !== 200) {
        await r.body?.cancel()
        return visibilityOfAnswer(r.status, null)
      } else {
        return visibilityOfAnswer(200, await r.json().catch(() => null))
      }
    } catch (e) {
      if (attempt === 2 || !transientError(e)) return "unknown"
    }
    await new Promise((go) => setTimeout(go, o.pauseMs ?? PROBE_RETRY_PAUSE_MS))
  }
  return "unknown"
}

/**
 * What GitHub's answer about a repository says of its visibility. A 200 is not proof of public: a proxy
 * that signs the request (a cloud sandbox, a company gateway) is shown the owner's private repositories
 * too, so the answer's own `private` and `visibility` fields decide.
 */
export function visibilityOfAnswer(status: number, body: unknown): Visibility {
  if (status === 404) return "private"
  if (status !== 200) return "unknown"
  const b = (body ?? {}) as { private?: unknown; visibility?: unknown }
  if (b.private === true || b.visibility === "private" || b.visibility === "internal") return "private"
  return b.private === false || b.visibility === "public" ? "public" : "unknown"
}

/** The visibility of the repository at `root`, from its origin; `probe` asks a URL (injected by tests). */
export async function remoteVisibility(
  root: string,
  probe: (url: string) => Promise<Visibility> = probeVisibility,
): Promise<{ visibility: Visibility; url: string | null }> {
  const url = gitOrNull(root, "remote", "get-url", "origin")
  if (!url) return { visibility: "none", url: null }
  if (isLocalRemote(url)) return { visibility: "private", url }
  return { visibility: await probe(url), url }
}
