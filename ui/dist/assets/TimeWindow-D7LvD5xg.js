import {
  _t as l,
  at as u,
  C as e,
  Dt as t,
  gt as d,
  h as f,
  ht as p,
  J as n,
  jt as m,
  K as r,
  L as i,
  nt as h,
  Ot as a,
  Q as o,
  rt as g,
  ut as _,
  vt as v,
  w as y,
  wt as b,
  X as s,
  Z as c,
} from "./runtime-Bi5JbOE1.js"
import { fi as x } from "./core-DG5PlLrL.js"
var S = o(`<span>Showing <b class="svelte-9r7j47"> </b></span> <button type="button" class="svelte-9r7j47">All time</button>`, 1)
function C(o, h) {
  a(h, !0)
  let C = f(h, `inline`, 3, !1), { time: w } = x(), T = b(() => w.view)
  var E = c(),
    D = d(E),
    O = (t) => {
      var r = c(), a = d(r)
      i(a, () => C() ? `span` : `p`, !1, (t, r) => {
        y(t, () => ({ class: `window`, "data-part": `time-window`, [e]: { inline: C() } }), void 0, void 0, void 0, `svelte-9r7j47`)
        var i = S(), a = d(i), o = v(p(a)), c = l(o, !0)
        m(a)
        var f = v(a, 2)
        _(() => n(c, u(T).says)), g(`click`, f, () => w.all()), s(r, i)
      }), s(t, r)
    }
  r(D, (e) => {
    u(T).window && e(O)
  }),
    s(o, E),
    t()
}
h([`click`])
export { C as t }
