import { at as a, Dt as e, dt as o, ft as s, ht as c, jt as l, K as t, Ot as n, Q as r, wt as u, X as i } from "./runtime-Bi5JbOE1.js"
import { bt as d, fi as f, p, xt as m } from "./core-DG5PlLrL.js"
var h = r(`<p class="none svelte-1bmz1ni">Reading the work order…</p>`), g = r(`<div class="work svelte-1bmz1ni" data-part="stage-work"><!></div>`)
function _(r, _) {
  n(_, !0)
  let { home: v, stage: y, work: b } = f(),
    x = u(() => y.view),
    S = u(() => a(x).goal || v.view.board.goal?.gate || ``),
    C = u(() => a(S) ? v.view.board.kinds.goalName(a(S)) : ``),
    w = u(() => b.view.rows(a(S)))
  o(() => b.want(a(S))),
    s(() => {
      b.views.work = m({ kinds: a(x).kinds })
    })
  let T = d()
  var E = g(),
    D = c(E),
    O = (e) => {
      {
        let t = u(() => a(C) ? ` of ${a(C)}` : ``), n = u(() => a(x).item || null)
        p(e, {
          quiet: !0,
          get slice() {
            return a(C)
          },
          get items() {
            return a(w)
          },
          get spec() {
            return T
          },
          get label() {
            return `The work order${a(t) ?? ``}`
          },
          get open() {
            return a(n)
          },
          onopen: (e) => y.item(e),
          onclose: () => y.list(),
          mark: (e) => e.mark,
          nothing: `No item matches`,
          get view() {
            return b.views.work
          },
          set view(e) {
            b.views.work = e
          },
          get saved() {
            return b.saved.work.saved
          },
          set saved(e) {
            b.saved.work.saved = e
          },
        })
      }
    },
    k = (e) => {
      var t = h()
      i(e, t)
    }
  t(D, (e) => {
    a(w) ? e(O) : e(k, -1)
  }),
    l(E),
    i(r, E),
    e()
}
export { _ as default }
