import {
  _t as c,
  at as l,
  bt as u,
  Dt as e,
  E as t,
  gt as d,
  ht as f,
  J as n,
  jt as p,
  K as r,
  Ot as i,
  Q as a,
  ut as m,
  vt as h,
  wt as g,
  X as o,
  xt as _,
  yt as v,
  Z as s,
} from "./runtime-Bi5JbOE1.js"
import { fi as b, Lr as y, p as x } from "./core-DG5PlLrL.js"
import { s as S } from "./small-ClOYY9KA.js"
import { n as C, r as w } from "./small-lists-DmuILTWf.js"
var T = a(`<p class="muted svelte-qq6ub9">Nothing on this day.</p>`),
  E = a(
    `<article class="day svelte-qq6ub9" aria-labelledby="day-h" data-part="calendar-day"><h3 class="title svelte-qq6ub9" id="day-h" tabindex="-1"> </h3> <div class="rule svelte-qq6ub9" aria-hidden="true"></div> <!></article>`,
  )
function D(a, D) {
  i(D, !0)
  let { calendar: O, stage: k } = b(), A = g(() => O.view.open), j = g(() => l(A) ? C(l(A).marks) : []), M = _(v({ ...y, group: `kind` }))
  var N = s(),
    P = d(N),
    F = (e) => {
      var i = E(),
        a = f(i),
        s = c(a, !0),
        d = h(a, 4),
        _ = (e) => {
          {
            let t = g(w)
            x(e, {
              quiet: !0,
              compact: !0,
              slice: `this day`,
              get items() {
                return l(j)
              },
              get spec() {
                return l(t)
              },
              get label() {
                return `What is on ${l(A).words ?? ``}`
              },
              mark: (e) => e.mark,
              onopen: (e) => {
                let t = S(l(j), e)
                t && k.meeting(t)
              },
              get view() {
                return l(M)
              },
              set view(e) {
                u(M, e, !0)
              },
            })
          }
        },
        v = (e) => {
          var t = T()
          o(e, t)
        }
      r(d, (e) => {
        l(j).length ? e(_) : e(v, -1)
      }),
        p(i),
        m(() => {
          t(i, `data-day`, l(A).day), n(s, l(A).words)
        }),
        o(e, i)
    }
  r(P, (e) => {
    l(A) && e(F)
  }),
    o(a, N),
    e()
}
export { D as default }
