// A shell command read as the list of commands it runs in turn, for telling what a hook's command holds besides Naima's
// own (adapters/claude-code.ts). Only a plain list is read, commands joined by `&&`, `;` or a new line: what is taken out
// of it leaves the others running as they did. Anything more — a pipe, `||`, a group, a command in another's words, a
// loop — ties its commands together, and is left to a person.

/** The words that open or continue a compound command: a list holding one is not plain. */
const RESERVED = /^(if|then|else|elif|fi|for|while|until|do|done|case|esac|select|function|time|\{|\}|!|\[\[)(\s|$)/

/** One command of a plain list, as written, and whether it runs only once the one before it succeeded (`&&`). */
export interface Listed {
  command: string
  then: boolean
}

/** The commands of a list left once some are taken out, as one command: `&&` between two that only `&&` joined, else `;`. */
export const joinList = (list: readonly Listed[]): string => list.map((l, i) => (i ? (l.then ? " && " : "; ") : "") + l.command).join("")

/** The commands `text` runs in turn; null when it is not a plain list of them. */
export function plainList(text: string): Listed[] | null {
  const out: Listed[] = []
  let then = false
  let part = ""
  let quote: "'" | '"' | null = null
  const cut = (): void => {
    if (part.trim()) out.push({ command: part.trim(), then })
    part = ""
  }
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!
    if (c === "\\" && quote !== "'") {
      part += c + (text[++i] ?? "")
      continue
    }
    if (quote !== "'" && (c === "`" || (c === "$" && text[i + 1] === "("))) return null
    if (quote) {
      if (c === quote) quote = null
      part += c
      continue
    }
    if (c === "'" || c === '"') quote = c
    else if (c === "&" && text[i + 1] === "&") {
      i++
      cut()
      then = true
      continue
    } else if (c === ";" || c === "\n") {
      if (text[i + 1] === ";") return null
      cut()
      then = false
      continue
    } else if (/[&|()<>#]/.test(c)) return null
    part += c
  }
  cut()
  return quote || out.some((p) => RESERVED.test(p.command)) ? null : out
}
