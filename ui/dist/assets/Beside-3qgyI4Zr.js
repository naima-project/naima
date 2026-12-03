import {
  _t as u,
  Dt as e,
  E as t,
  h as d,
  ht as f,
  J as n,
  jt as p,
  K as r,
  M as i,
  Mt as a,
  nt as m,
  Ot as o,
  Q as s,
  rt as h,
  ut as g,
  V as c,
  vt as _,
  X as l,
} from "./runtime-Bi5JbOE1.js"
var v = s(`<p class="kind svelte-14n3s61"> </p>`),
  y = s(`<p class="back svelte-14n3s61"><button class="quiet svelte-14n3s61" type="button">Back to the list</button></p>`),
  b = s(
    `<article class="detail svelte-14n3s61" data-part="detail"><!> <h3 class="title svelte-14n3s61"> </h3> <hr class="rule svelte-14n3s61"/> <div class="sections svelte-14n3s61"><!></div> <!></article>`,
  ),
  x = s(`<div data-part="beside"><div class="list svelte-14n3s61"><!></div> <!></div>`)
function S(s, m) {
  o(m, !0)
  let S = d(m, `kind`, 3, ``), C = d(m, `title`, 3, ``)
  var w = x()
  let T
  var E = f(w), D = f(E)
  c(D, () => m.list), p(E)
  var O = _(E, 2),
    k = (e) => {
      var i = b(),
        o = f(i),
        s = (e) => {
          var t = v(), r = u(t, !0)
          g(() => n(r, S())), l(e, t)
        }
      r(o, (e) => {
        S() && e(s)
      })
      var d = _(o, 2), x = u(d, !0), w = _(d, 4), T = f(w)
      c(T, () => m.detail ?? a), p(w)
      var E = _(w, 2),
        D = (e) => {
          var t = y(), n = u(t)
          h(`click`, n, () => m.onclose?.()), l(e, t)
        }
      r(E, (e) => {
        m.onclose && e(D)
      }),
        p(i),
        g(() => {
          t(i, `aria-label`, C()), n(x, C())
        }),
        l(e, i)
    }
  r(O, (e) => {
    m.open && e(k)
  }),
    p(w),
    g(() => T = i(w, 1, `beside svelte-14n3s61`, null, T, { open: m.open })),
    l(s, w),
    e()
}
m([`click`])
export { S as t }
