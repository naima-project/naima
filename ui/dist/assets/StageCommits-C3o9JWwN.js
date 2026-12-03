import { at as a, Dt as e, ht as o, jt as s, K as t, Ot as n, Q as r, wt as c, X as i } from "./runtime-Bi5JbOE1.js"
import { _t as u, fi as d, lt as f, ni as p, p as m, vt as h, Yt as l } from "./core-DG5PlLrL.js"
import { n as g, t as _ } from "./rows-CI_ZVgcN.js"
var v = r(`<p class="none svelte-1gc572h">No commit in this slice.</p>`), y = r(`<div class="commits svelte-1gc572h" data-part="commits"><!></div>`)
function b(r, b) {
  n(b, !0)
  let { home: x, stage: S, work: C } = d(),
    w = c(() => S.view),
    T = c(() => l(S.view.slice)),
    E = (e) => p(e, { weekday: `short`, hour: `2-digit`, minute: `2-digit` }),
    D = c(() => a(T) ? f(u(x.view.board.riverAt(240, h(a(T))), a(T)), E) : [])
  var O = y(),
    k = o(O),
    A = (e) => {
      {
        let t = c(() => _(a(D))), n = c(g), r = c(() => a(w).item || null)
        m(e, {
          quiet: !0,
          get items() {
            return a(t)
          },
          get spec() {
            return a(n)
          },
          label: `The slice's commits, the newest first`,
          get open() {
            return a(r)
          },
          onopen: (e) => S.item(e),
          onclose: () => S.list(),
          mark: (e) => e.mark,
          get view() {
            return C.views.commits
          },
          set view(e) {
            C.views.commits = e
          },
          get saved() {
            return C.saved.commits.saved
          },
          set saved(e) {
            C.saved.commits.saved = e
          },
        })
      }
    },
    j = (e) => {
      var t = v()
      i(e, t)
    }
  t(k, (e) => {
    a(D).length ? e(A) : e(j, -1)
  }),
    s(O),
    i(r, O),
    e()
}
export { b as default }
