import { assertEquals } from "jsr:@std/assert@1"
import { leakyMessages, pushedRange } from "./messages.ts"

const git = (cwd: string, ...a: string[]) => {
  const r = new Deno.Command("git", { args: ["-c", "user.name=t", "-c", "user.email=t@t.t", ...a], cwd, stdout: "piped", stderr: "piped" }).outputSync()
  if (!r.success) throw new Error(new TextDecoder().decode(r.stderr))
  return new TextDecoder().decode(r.stdout).trim()
}

Deno.test("push-check: a leaky commit already published in another remote branch passes, a new one is refused", () => {
  const d = Deno.makeTempDirSync()
  git(d, "init", "-q", "-b", "main")
  git(d, "commit", "-q", "--allow-empty", "-m", "base")
  const base = git(d, "rev-parse", "HEAD")
  git(d, "commit", "-q", "--allow-empty", "-m", "see /Users/someone/secret/dir")
  const old = git(d, "rev-parse", "HEAD")
  git(d, "update-ref", "refs/remotes/origin/other", old) // published elsewhere on the remote
  git(d, "update-ref", "refs/remotes/origin/main", base) // the remote's main lacks it
  git(d, "commit", "-q", "--allow-empty", "-m", "clean one")
  const clean = git(d, "rev-parse", "HEAD")
  assertEquals(leakyMessages(d, pushedRange(d, clean, base)!).length, 0)
  git(d, "commit", "-q", "--allow-empty", "-m", "new leak in /Users/someone/other/place")
  const fresh = git(d, "rev-parse", "HEAD")
  assertEquals(leakyMessages(d, pushedRange(d, fresh, base)!).length, 1)
})
