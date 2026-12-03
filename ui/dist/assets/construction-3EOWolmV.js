var e = (e) => e ? e.slice(0, 12) : `not pinned`
function t(e) {
  if (!e.length) return { state: `none`, words: `The checks have not run in this checkout.` }
  let t = e.filter((e) => e.state === `fails`)
  if (!t.length) return { state: `passes`, words: `All ${e.length} checks passed the last time they ran.` }
  let n = t.reduce((e, t) => e + t.problems, 0)
  return {
    state: `fails`,
    words: `${t.length} of ${e.length} checks failed the last time they ran: ${t.map((e) => e.name).join(`, `)}, ${n} ${n === 1 ? `problem` : `problems`}.`,
  }
}
function n(e) {
  if (!e.length) return { state: `none`, words: `Its checks have not run here yet.` }
  let t = e.filter((e) => e.state === `fails`)
  return t.length
    ? { state: `fails`, words: `Some of its checks failed the last time they ran: ${t.map((e) => e.name).join(`, `)}.` }
    : { state: `passes`, words: `Its checks passed the last time they ran.` }
}
export { e as r, n as t, t as n }
