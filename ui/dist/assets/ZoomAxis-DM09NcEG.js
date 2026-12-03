import {
  $ as e,
  _t as l,
  at as u,
  Dt as t,
  E as n,
  h as d,
  ht as f,
  J as r,
  jt as p,
  M as i,
  Ot as a,
  U as o,
  ut as m,
  vt as h,
  W as s,
  wt as g,
  X as c,
} from "./runtime-Bi5JbOE1.js"
var _ = e(`<line></line>`), v = e(`<text> </text>`), y = e(`<g class="zoom-axis" aria-hidden="true"><!><!></g>`)
function b(e, b) {
  a(b, !0)
  let x = d(b, `toward`, 3, `up`), S = { year: 12, month: 10, day: 7, commit: 4 }, C = g(() => x() === `up` ? -1 : 1)
  var w = y(), T = f(w)
  o(T, 17, () => b.ruler.marks, s, (e, t) => {
    var r = _()
    m(() => {
      i(r, 0, `mk ${u(t).level ?? ``}`, `svelte-bfdc7v`),
        n(r, `data-level`, u(t).level),
        n(r, `x1`, u(t).x),
        n(r, `x2`, u(t).x),
        n(r, `y1`, b.y),
        n(r, `y2`, b.y + u(C) * S[u(t).level])
    }), c(e, r)
  })
  var E = h(T)
  o(E, 17, () => b.ruler.marks.filter((e) => e.label), s, (e, t) => {
    var a = v(), o = l(a, !0)
    m(() => {
      i(a, 0, `ml ${u(t).level ?? ``}`, `svelte-bfdc7v`),
        n(a, `data-level`, u(t).level),
        n(a, `x`, u(t).level === `commit` ? u(t).x : u(t).x + 3),
        n(a, `y`, b.labelY),
        n(a, `text-anchor`, u(t).level === `commit` ? `middle` : `start`),
        r(o, u(t).label)
    }), c(e, a)
  }),
    p(w),
    m(() => {
      n(w, `data-finest`, b.ruler.finest), n(w, `data-named`, b.ruler.named ?? ``)
    }),
    c(e, w),
    t()
}
export { b as t }
