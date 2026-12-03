import {
  _t as l,
  Dt as e,
  E as t,
  h as u,
  ht as d,
  J as n,
  jt as f,
  K as r,
  M as i,
  nt as p,
  Ot as a,
  Q as o,
  rt as m,
  ut as h,
  V as s,
  vt as g,
  X as c,
} from "./runtime-Bi5JbOE1.js"
import { fi as v, Mn as _ } from "./core-DG5PlLrL.js"
var y = o(`<p class="line svelte-5t1naz" data-part="line" aria-live="polite"> </p>`),
  b = o(`<div class="row svelte-5t1naz"><!></div>`),
  x = o(
    `<div role="region" aria-labelledby="screen-h" data-part="calm-page"><p class="date svelte-5t1naz"><span> </span> <button class="quiet svelte-5t1naz" type="button" data-part="to-home" title="Back to Home (H)">← Home</button></p> <header class="head svelte-5t1naz"><h2 id="screen-h" class="title svelte-5t1naz"> </h2> <!> <!></header> <hr class="rule svelte-5t1naz"/> <!></div>`,
  )
function S(o, p) {
  a(p, !0)
  let S = () => {
      let e = new Date()
      return new Date(e.getTime() - e.getTimezoneOffset() * 6e4).toISOString().slice(0, 10)
    },
    C = u(p, `date`, 19, () => _(S())),
    w = u(p, `line`, 3, ``),
    T = u(p, `busy`, 3, !1),
    { stage: E } = v()
  var D = x(), O = d(D), k = d(O), A = l(k, !0), j = g(k, 2)
  f(O)
  var M = g(O, 2),
    N = d(M),
    P = l(N, !0),
    F = g(N, 2),
    I = (e) => {
      var t = y(), r = l(t, !0)
      h(() => n(r, w())), c(e, t)
    }
  r(F, (e) => {
    w() && e(I)
  })
  var L = g(F, 2),
    R = (e) => {
      var t = b(), n = d(t)
      s(n, () => p.row), f(t), c(e, t)
    }
  r(L, (e) => {
    p.row && e(R)
  }), f(M)
  var z = g(M, 4)
  s(z, () => p.children),
    f(D),
    h(() => {
      i(D, 1, `calm ${p.name ?? ``}`, `svelte-5t1naz`), t(D, `aria-busy`, T()), n(A, C()), n(P, p.title)
    }),
    m(`click`, j, () => E.home()),
    c(o, D),
    e()
}
p([`click`])
export { S as t }
