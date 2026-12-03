// What a failed network call says and whether to ask again: the reason behind a
// fetch error (the runtimes' own message is only "fetch failed", the cause is
// one level down), and which failures are the moment's, not the answer's.

/** The reasons a failed network call gives that a second try usually clears: a name that did not resolve, a connection that broke, a server that failed for a moment. */
const TRANSIENT =
  /could not resolve host|couldn't resolve host|failed to connect|connection (?:reset|timed out|refused|closed|aborted)|operation timed out|timed out|rpc failed|early eof|unexpected disconnect|the remote end hung up|the requested url returned error: (?:5\d\d|429)|gnutls_handshake|gnutls recv error|ssl_error|tls connection|empty reply from server|temporary failure in name resolution|network is unreachable|econnreset|econnrefused|etimedout|enotfound|eai_again|epipe|socket hang up|error sending request|dns error|http\/2 stream|could not read username for 'https:|expected flush after ref listing/i

/** Whether a failure's text names something that is the network's moment and not a lasting answer (a missing repository, a refused credential). */
export const transientText = (text: string): boolean => TRANSIENT.test(text)

/**
 * The reason behind an error, with its causes: "fetch failed" alone is what Node says for every network failure; the
 * cause (getaddrinfo ENOTFOUND api.github.com, a reset connection, a certificate) is what the person can act on. Each
 * distinct message once, outermost first, then the error's code when no message names it.
 */
export function describeError(e: unknown): string {
  const parts: string[] = []
  const seen = new Set<unknown>()
  let at: unknown = e
  while (at !== undefined && at !== null && !seen.has(at) && parts.length < 6) {
    seen.add(at)
    if (at instanceof AggregateError && at.errors.length && !at.message) {
      for (const inner of at.errors) parts.push(describeError(inner))
      break
    }
    const m = at instanceof Error ? at.message : String(at)
    const code = (at as { code?: unknown } | null)?.code
    if (m && !parts.some((p) => p.includes(m))) parts.push(m)
    if (typeof code === "string" && !parts.some((p) => p.includes(code))) parts.push(code)
    at = (at as { cause?: unknown } | null)?.cause
  }
  return parts.join(": ") || String(e)
}

/** Whether a fetch that threw is a failure of the network's moment: a refused, reset or timed-out connection, a name that did not resolve; a timeout of our own limit too. */
export const transientError = (e: unknown): boolean => transientText(describeError(e)) || (e as { name?: string } | null)?.name === "TimeoutError"

/** Whether an HTTP status is a server's failure of the moment. */
export const transientStatus = (status: number): boolean => status === 429 || (status >= 500 && status <= 599)

/** Sleep `ms`, blocking: for the synchronous runs of git, which cannot await. */
export function sleepSync(ms: number): void {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)
}
