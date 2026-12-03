/**
 * What may name a program a contribution runs: one word, or an absolute path, which may hold spaces (a Windows home
 * folder such as C:\Users\Ada Lovelace\.deno\bin\deno.exe). Never a comma, which Deno's permission flags split on, and
 * never a command line: a space followed by a dash inside a path is read as an option.
 */
const WORD = /^[^\s,]+$/
const ABSOLUTE = /^(?:[A-Za-z]:[\\/]|\/|\\\\)(?!.*\s-)[^,]+$/

export function isProgramName(program: unknown): program is string {
  return typeof program === "string" && (WORD.test(program) || ABSOLUTE.test(program))
}
