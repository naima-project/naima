import {
  $ as e,
  _t as p,
  at as m,
  Dt as t,
  E as n,
  h,
  ht as g,
  J as r,
  j as _,
  jt as v,
  K as i,
  M as a,
  Mt as o,
  Ot as s,
  Q as c,
  U as l,
  ut as y,
  V as u,
  vt as b,
  W as d,
  wt as x,
  X as f,
} from "./runtime-Bi5JbOE1.js"
import { t as S } from "./calm-jTIHzASl.js"
var C = e(`<circle class="arc svelte-sn9yg" cx="68" cy="68" fill="none" stroke-width="8" transform="rotate(-90 68 68)"></circle>`),
  w = c(
    `<span class="ring svelte-sn9yg" aria-hidden="true"><svg viewBox="0 0 136 136" focusable="false" class="svelte-sn9yg"><circle class="track svelte-sn9yg" cx="68" cy="68" fill="none" stroke-width="8"></circle><!></svg> <span class="n svelte-sn9yg"> </span></span>`,
  )
function T(e, i) {
  s(i, !0)
  let a = 2 * Math.PI * 60, o = x(() => S(i.parts))
  var c = w(), u = g(c), h = g(u)
  n(h, `r`, 60)
  var T = b(h)
  l(T, 17, () => m(o), d, (e, t, r) => {
    var i = C()
    n(i, `r`, 60),
      _(i, ``, {}, { "--i": r }),
      y(() => {
        n(i, `data-tone`, m(t).tone),
          n(i, `stroke-linecap`, m(o).length === 1 ? `round` : `butt`),
          n(i, `stroke-dasharray`, `${m(t).length * a} 376.99111843077515`),
          n(i, `stroke-dashoffset`, -m(t).from * a)
      }),
      f(e, i)
  }), v(u)
  var E = b(u, 2), D = p(E, !0)
  v(c), y(() => r(D, i.n)), f(e, c), t()
}
var E = c(`<div class="above svelte-9kz8u3" data-part="above"><!></div>`),
  D = c(`<div class="ring"><!></div>`),
  O = c(`<div class="more svelte-9kz8u3"><!></div>`),
  k = c(
    `<section aria-labelledby="screen-h"><h2 id="screen-h"> </h2> <p class="date svelte-9kz8u3"> </p> <!> <header data-part="head"><!> <div class="words"><p class="title svelte-9kz8u3" aria-hidden="true"> </p> <p class="caption says svelte-9kz8u3" data-part="says" role="status"> </p> <!></div></header> <hr class="rule svelte-9kz8u3"/> <div class="body svelte-9kz8u3"><!></div></section>`,
  )
function A(e, t) {
  let s = h(t, `parts`, 19, () => []), c = h(t, `n`, 3, ``), l = h(t, `ring`, 3, !0), d = h(t, `busy`, 3, !1)
  var m = k(),
    _ = g(m),
    x = p(_, !0),
    S = b(_, 2),
    C = p(S, !0),
    w = b(S, 2),
    A = (e) => {
      var n = E(), r = g(n)
      u(r, () => t.above), v(n), f(e, n)
    }
  i(w, (e) => {
    t.above && e(A)
  })
  var j = b(w, 2)
  let M
  var N = g(j),
    P = (e) => {
      var t = D()
      T(g(t), {
        get parts() {
          return s()
        },
        get n() {
          return c()
        },
      }),
        v(t),
        f(e, t)
    }
  i(N, (e) => {
    l() && e(P)
  })
  var F = b(N, 2),
    I = g(F),
    L = p(I, !0),
    R = b(I, 2),
    z = p(R, !0),
    B = b(R, 2),
    V = (e) => {
      var n = O(), r = g(n)
      u(r, () => t.more), v(n), f(e, n)
    }
  i(B, (e) => {
    t.more && e(V)
  }),
    v(F),
    v(j)
  var H = b(j, 4), U = g(H)
  u(U, () => t.children ?? o),
    v(H),
    v(m),
    y(() => {
      a(m, 1, `calm ${t.name ?? ``}`, `svelte-9kz8u3`),
        n(m, `aria-busy`, d()),
        r(x, t.title),
        r(C, t.date),
        M = a(j, 1, `head svelte-9kz8u3`, null, M, { bare: !l() }),
        r(L, t.title),
        r(z, t.says)
    }),
    f(e, m)
}
export { A as t }
