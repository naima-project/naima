import { At as e, Dt as t, E as n, h as o, ht as s, jt as c, Ot as r, Q as i, tt as l, ut as u, vt as d, X as a } from "./runtime-Bi5JbOE1.js"
import { Jr as f } from "./core-DG5PlLrL.js"
import { t as p } from "./plus-DHW3Ubw2.js"
import { t as m } from "./minus-DuEGc2_C.js"
var h = i(`<span class="zoom-controls svelte-1vborko" role="group"><!> <!> <!></span>`)
function g(i, g) {
  r(g, !0)
  let _ = o(g, `what`, 3, `the timeline`), v = o(g, `at`, 3, () => void 0)
  var y = h(), b = s(y)
  f(b, {
    variant: `ghost`,
    get "aria-label"() {
      return `Zoom out ${_() ?? ``}`
    },
    get title() {
      return `Zoom out: see more of ${_() ?? ``}`
    },
    onclick: () => g.zoom.zoomOut(v()()),
    children: (e, t) => {
      m(e, { size: 16, "aria-hidden": `true` })
    },
    $$slots: { default: !0 },
  })
  var x = d(b, 2)
  f(x, {
    variant: `ghost`,
    get "aria-label"() {
      return `Zoom in ${_() ?? ``}`
    },
    get title() {
      return `Zoom in: see ${_() ?? ``} in more detail`
    },
    onclick: () => g.zoom.zoomIn(v()()),
    children: (e, t) => {
      p(e, { size: 16, "aria-hidden": `true` })
    },
    $$slots: { default: !0 },
  })
  var S = d(x, 2)
  f(S, {
    variant: `ghost`,
    get "aria-pressed"() {
      return g.zoom.whole
    },
    get "aria-label"() {
      return `Fit: show the whole of ${_() ?? ``}`
    },
    get title() {
      return `Show the whole of ${_() ?? ``}`
    },
    onclick: () => g.zoom.fit(),
    children: (t, n) => {
      e()
      var r = l(`Fit`)
      a(t, r)
    },
    $$slots: { default: !0 },
  }),
    c(y),
    u(() => n(y, `aria-label`, `Zoom ${_() ?? ``}`)),
    a(i, y),
    t()
}
export { g as t }
