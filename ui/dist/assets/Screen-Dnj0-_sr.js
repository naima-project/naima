import { _t as s, E as e, h as c, ht as l, J as t, jt as u, K as n, M as r, Q as i, ut as d, V as a, vt as f, X as o } from "./runtime-Bi5JbOE1.js"
import { t as p } from "./TimeWindow-D7LvD5xg.js"
var m = i(`<p class="purpose svelte-bh2zfh" data-part="purpose"> </p>`),
  h = i(
    `<section aria-labelledby="screen-h"><div class="head svelte-bh2zfh"><h2 id="screen-h" class="title svelte-bh2zfh"> </h2> <p class="date svelte-bh2zfh"> </p></div> <!> <!> <!></section>`,
  )
function g(i, g) {
  let _ = c(g, `busy`, 3, !1), v = c(g, `window`, 3, !1)
  var y = h(), b = l(y), x = l(b), S = s(x, !0), C = f(x, 2), w = s(C, !0)
  u(b)
  var T = f(b, 2),
    E = (e) => {
      var n = m(), r = s(n, !0)
      d(() => t(r, g.purpose)), o(e, n)
    }
  n(T, (e) => {
    g.purpose && e(E)
  })
  var D = f(T, 2),
    O = (e) => {
      p(e, {})
    }
  n(D, (e) => {
    v() && e(O)
  })
  var k = f(D, 2)
  a(k, () => g.children),
    u(y),
    d(() => {
      r(y, 1, `clean ${g.name ?? ``}`, `svelte-bh2zfh`), e(y, `aria-busy`, _()), t(S, g.title), t(w, g.date)
    }),
    o(i, y)
}
export { g as t }
