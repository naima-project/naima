import {
  _t as s,
  at as c,
  Dt as e,
  E as t,
  gt as l,
  ht as u,
  J as n,
  jt as d,
  K as r,
  Ot as i,
  Q as a,
  ut as f,
  vt as p,
  wt as m,
  X as o,
} from "./runtime-Bi5JbOE1.js"
import { fi as g, p as _, St as h } from "./core-DG5PlLrL.js"
var v = a(`<span class="of"> </span>`),
  y = a(`<p class="count svelte-psomgq"><span class="n svelte-psomgq" data-flight=""> </span><!></p> <!>`, 1),
  b = a(`<p class="none svelte-psomgq"> </p>`),
  x = a(`<div class="kinds svelte-psomgq"><!></div>`)
function S(a, S) {
  i(S, !0)
  let { home: C, stage: w, work: T } = g(),
    E = m(() => w.view),
    D = m(() => C.view.board.kinds),
    O = m(() => c(E).holds === `BUGS` ? c(D).bugs(c(E).goal) : c(D).features(c(E).goal)),
    k = m(() => c(E).holds === `BUGS` ? `bugs` : `features`),
    A = m(() => c(E).goal ? c(D).goalName(c(E).goal) : ``)
  var j = x(),
    M = u(j),
    N = (e) => {
      var t = y(),
        i = l(t),
        a = u(i),
        g = s(a, !0),
        b = p(a),
        x = (e) => {
          var t = v(), r = s(t)
          f(() => n(r, `· ${c(A) ?? ``}`)), o(e, t)
        }
      r(b, (e) => {
        c(A) && e(x)
      }), d(i)
      var S = p(i, 2),
        C = (e) => {
          {
            let t = m(() => c(D).items(c(k), c(E).goal) ?? []),
              n = m(h),
              r = m(() => c(k)),
              i = m(() => c(A) ? ` of ${c(A)}` : ``),
              a = m(() => c(O).says),
              o = m(() => c(E).item || null),
              s = m(() => c(k).slice(0, -1))
            _(e, {
              quiet: !0,
              get items() {
                return c(t)
              },
              get spec() {
                return c(n)
              },
              get label() {
                return `The ${c(r) ?? ``}${c(i) ?? ``}: ${c(a) ?? ``}`
              },
              get open() {
                return c(o)
              },
              onopen: (e) => w.item(e),
              onclose: () => w.list(),
              mark: (e) => e.mark,
              get nothing() {
                return `No ${c(s) ?? ``} matches`
              },
              get view() {
                return T.views[c(k)]
              },
              set view(e) {
                T.views[c(k)] = e
              },
              get saved() {
                return T.saved[c(k)].saved
              },
              set saved(e) {
                T.saved[c(k)].saved = e
              },
            })
          }
        }
      r(S, (e) => {
        c(O).rows.length && e(C)
      }),
        f(() => n(g, c(O).says)),
        o(e, t)
    },
    P = (e) => {
      var t = b(), r = s(t)
      f(() => n(r, `Reading the ${c(k) ?? ``}…`)), o(e, t)
    }
  r(M, (e) => {
    c(O) ? e(N) : e(P, -1)
  }),
    d(j),
    f(() => t(j, `data-part`, `stage-${c(k) ?? ``}`)),
    o(a, j),
    e()
}
export { S as default }
