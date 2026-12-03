import {
  _ as c,
  At as e,
  at as l,
  Dt as t,
  E as n,
  g as u,
  gt as d,
  ht as f,
  jt as p,
  K as r,
  l as m,
  nt as h,
  Ot as i,
  Q as a,
  rt as g,
  ut as _,
  wt as v,
  X as o,
  Z as s,
} from "./runtime-Bi5JbOE1.js"
import { fi as y, l as b } from "./core-DG5PlLrL.js"
var x = {
  name: `list-tree`,
  size: 24,
  node: [[`path`, { d: `M8 5h13` }], [`path`, { d: `M13 12h8` }], [`path`, { d: `M13 19h8` }], [`path`, { d: `M3 10a2 2 0 0 0 2 2h3` }], [`path`, {
    d: `M3 5v12a2 2 0 0 0 2 2h3`,
  }]],
}
x.node
var S = new Set([`$$slots`, `$$events`, `$$legacy`])
function C(e, t) {
  let n = u(t, S)
  m(
    e,
    c(() => n, {
      get icon() {
        return x
      },
    }),
  )
}
var w = a(`<button type="button" class="toggle svelte-1slkk82" id="contents-toggle"><!> Days</button>`)
function T(a, c) {
  i(c, !0)
  let { contents: u } = y(), m = v(() => u.view)
  var h = s(),
    x = d(h),
    S = (t) => {
      var r = w(), i = f(r)
      b(i, {
        children: (e, t) => {
          C(e, {})
        },
        $$slots: { default: !0 },
      }),
        e(),
        p(r),
        _(() => {
          n(r, `aria-expanded`, l(m).open), n(r, `aria-controls`, l(m).open ? `contents` : void 0)
        }),
        g(`click`, r, () => u.toggle()),
        o(t, r)
    }
  r(x, (e) => {
    l(m).here && e(S)
  }),
    o(a, h),
    t()
}
h([`click`])
export { T as default }
