import {
  _t as o,
  at as s,
  Dt as e,
  E as t,
  ht as c,
  J as n,
  jt as l,
  nt as u,
  Ot as r,
  Q as i,
  rt as d,
  ut as f,
  vt as p,
  wt as m,
  X as a,
} from "./runtime-Bi5JbOE1.js"
import { fi as h, xn as g } from "./core-DG5PlLrL.js"
var _ = i(
  `<footer class="strip svelte-ed9m4v" aria-label="Activity"><button type="button" class="open svelte-ed9m4v"><span class="dot svelte-ed9m4v" aria-hidden="true"></span> <span class="says svelte-ed9m4v" role="status"> </span></button> <span class="age svelte-ed9m4v"> </span></footer>`,
)
function v(i, u) {
  r(u, !0)
  let { activity: v, places: y } = h(),
    b = m(() => v.view),
    x = m(() => s(b).readAt === null ? `reading…` : `data ${g(s(b).now - s(b).readAt)}`),
    S = m(() =>
      [`The workers' console, on Now`, ...s(b).workers.map((e) => `${e.stalled ? `Silent: ` : ``}${e.full}`)].join(`
`)
    )
  var C = _(), w = c(C), T = p(c(w), 2), E = o(T, !0)
  l(w)
  var D = p(w, 2), O = o(D, !0)
  l(C),
    f(() => {
      t(C, `data-tone`, s(b).tone),
        t(w, `title`, s(S)),
        n(E, s(b).says),
        t(D, `title`, s(b).landing ? `Last landing: ${s(b).landing.subject}` : void 0),
        n(O, s(x))
    }),
    d(`click`, w, () => y.show({ kind: `screen`, screen: `WORKERS`, name: `Workers` })),
    a(i, C),
    e()
}
u([`click`])
export { v as default }
