import { _t as o, E as e, h as s, ht as c, jt as l, K as t, M as n, nt as u, Q as r, rt as d, ut as f, V as i, vt as p, X as a } from "./runtime-Bi5JbOE1.js"
var m = r(`<p class="close svelte-1thoxsi"><button class="quiet svelte-1thoxsi" type="button" data-part="close">Close</button></p>`),
  h = r(`<section class="detail svelte-1thoxsi" data-part="detail"><!> <!></section>`),
  g = r(`<div><div class="list"><!></div> <!></div>`)
function _(r, u) {
  let _ = s(u, `label`, 3, ``), v = s(u, `part`, 3, `room`)
  var y = g()
  let b
  var x = c(y), S = c(x)
  i(S, () => u.list), l(x)
  var C = p(x, 2),
    w = (n) => {
      var r = h(),
        s = c(r),
        g = (e) => {
          var t = m(), n = o(t)
          d(`click`, n, function (...e) {
            u.onclose?.apply(this, e)
          }), a(e, t)
        }
      t(s, (e) => {
        u.onclose && e(g)
      })
      var v = p(s, 2)
      i(v, () => u.detail), l(r), f(() => e(r, `aria-label`, _())), a(n, r)
    }
  t(C, (e) => {
    u.open && u.detail && e(w)
  }),
    l(y),
    f(() => {
      b = n(y, 1, `room svelte-1thoxsi`, null, b, { open: u.open }), e(y, `data-part`, v())
    }),
    a(r, y)
}
u([`click`])
export { _ as t }
