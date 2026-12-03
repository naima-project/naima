import { C as e, Dt as t, g as o, h as s, Ot as n, Q as r, S as i, w as c, X as a } from "./runtime-Bi5JbOE1.js"
var l = new Set([`$$slots`, `$$events`, `$$legacy`, `value`, `invalid`, `type`]), u = r(`<input/>`)
function d(r, d) {
  n(d, !0)
  let f = s(d, `value`, 15, ``), p = s(d, `invalid`, 3, !1), m = s(d, `type`, 3, `text`), h = o(d, l)
  var g = u()
  c(g, () => ({ class: `input`, type: m(), "aria-invalid": p() || void 0, ...h, [e]: { invalid: p() } }), void 0, void 0, void 0, `svelte-1l12wkj`, !0),
    i(g, f),
    a(r, g),
    t()
}
export { d as t }
