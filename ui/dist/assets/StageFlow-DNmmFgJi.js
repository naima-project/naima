import { at as a, Dt as e, ht as o, jt as s, K as t, Ot as n, Q as r, wt as c, X as i } from "./runtime-Bi5JbOE1.js"
import { dt as d, fi as f, Jt as l, Kt as u, ni as p, p as m, qt as h } from "./core-DG5PlLrL.js"
import { n as g, t as _ } from "./rows-CI_ZVgcN.js"
var v = r(`<p class="none svelte-1gmriev">Reading the items…</p>`),
  y = r(`<p class="none svelte-1gmriev">No item stands here.</p>`),
  b = r(`<div class="flow-list svelte-1gmriev" data-part="flow-list"><!></div>`)
function x(r, x) {
  n(x, !0)
  let { stage: S, mark: C, metricFaces: w, work: T } = f(),
    E = c(() => S.view),
    D = c(() => S.view.state),
    O = c(() => w.view.series(u)),
    k = (e) => p(e, { day: `numeric`, month: `short` }),
    A = c(() => a(O)?.kind === `FLOW` && l(a(D)) ? d(a(O).items, a(D), C.view.t ?? Date.now(), k) : [])
  var j = b(),
    M = o(j),
    N = (e) => {
      {
        let t = c(() => _(a(A))), n = c(g), r = c(() => l(a(D)) ? h[a(D)] : ``), i = c(() => a(E).item || null)
        m(e, {
          quiet: !0,
          get items() {
            return a(t)
          },
          get spec() {
            return a(n)
          },
          get label() {
            return `The items ${a(r) ?? ``}, the latest first`
          },
          get open() {
            return a(i)
          },
          onopen: (e) => S.item(e),
          onclose: () => S.list(),
          mark: (e) => e.mark,
          get view() {
            return T.views.flow
          },
          set view(e) {
            T.views.flow = e
          },
          get saved() {
            return T.saved.flow.saved
          },
          set saved(e) {
            T.saved.flow.saved = e
          },
        })
      }
    },
    P = (e) => {
      var t = v()
      i(e, t)
    },
    F = (e) => {
      var t = y()
      i(e, t)
    }
  t(M, (e) => {
    a(A).length ? e(N) : a(O) === null ? e(P, 1) : e(F, -1)
  }),
    s(j),
    i(r, j),
    e()
}
export { x as default }
