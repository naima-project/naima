import { at as a, Dt as e, ht as o, jt as s, K as t, Ot as n, Q as r, wt as c, X as i } from "./runtime-Bi5JbOE1.js"
import { ct as l, fi as u, p as d } from "./core-DG5PlLrL.js"
import { n as f, t as p } from "./rows-CI_ZVgcN.js"
var m = r(`<p class="none svelte-90jo5k">Nothing ahead has a day yet.</p>`), h = r(`<div class="ahead svelte-90jo5k" data-part="ahead"><!></div>`)
function g(r, g) {
  n(g, !0)
  let { home: _, stage: v, work: y } = u(), b = c(() => v.view), x = c(() => l(_.view.board.riverAt(240)?.marks ?? []))
  var S = h(),
    C = o(S),
    w = (e) => {
      {
        let t = c(() => p(a(x))), n = c(f), r = c(() => a(b).item || null)
        d(e, {
          quiet: !0,
          get items() {
            return a(t)
          },
          get spec() {
            return a(n)
          },
          label: `Everything ahead with a day, the nearest first`,
          get open() {
            return a(r)
          },
          onopen: (e) => v.item(e),
          onclose: () => v.list(),
          mark: (e) => e.mark,
          get view() {
            return y.views.ahead
          },
          set view(e) {
            y.views.ahead = e
          },
          get saved() {
            return y.saved.ahead.saved
          },
          set saved(e) {
            y.saved.ahead.saved = e
          },
        })
      }
    },
    T = (e) => {
      var t = m()
      i(e, t)
    }
  t(C, (e) => {
    a(x).length ? e(w) : e(T, -1)
  }),
    s(S),
    i(r, S),
    e()
}
export { g as default }
