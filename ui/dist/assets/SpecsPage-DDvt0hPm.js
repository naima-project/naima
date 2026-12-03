import { at as o, Dt as e, gt as s, h as c, ht as l, jt as u, Ot as t, Q as n, st as d, V as r, wt as f, X as i, Z as a } from "./runtime-Bi5JbOE1.js"
import { fi as p } from "./core-DG5PlLrL.js"
import { a as m, u as h } from "./specs-BDqXaVEG.js"
import { t as g } from "./Segmented-OIqLjJzs.js"
import { t as _ } from "./CalmPage-ky7HXUju.js"
var v = n(`<div data-part="specs-parts"><!></div>`)
function y(n, y) {
  t(y, !0)
  let b = c(y, `busy`, 3, !1), { specs: x, shell: S } = p()
  d(() => x.want())
  let C = new Date().toISOString().slice(0, 10),
    w = [
      { value: `SPECS_REQUIREMENTS`, label: `Requirements`, hint: `What the project must do, each with what checks it` },
      { value: `SPECS_SPECIFICATIONS`, label: `Specifications`, hint: `Exactly how each part behaves, in numbered versions` },
      { value: `SPECS_MODELS`, label: `Models`, hint: `The models the properties are checked on` },
      { value: `SPECS_PROPERTIES`, label: `Properties`, hint: `Every property, what it means and its last result` },
      { value: `SPECS_RUNS`, label: `Runs`, hint: `Every check recorded as evidence, newest first` },
    ],
    T = f(() => {
      let e = x.view.data
      if (!e) return x.phase === `FAILED` ? `The specs could not be read: ${x.error}` : `Reading the specs…`
      let t = m(h(e, C).map((e) => e.mark))
      if (!t.total) return `No requirement is recorded yet.`
      let n = [
        t.unchecked ? `${t.unchecked} with no check yet` : ``,
        t.claimed ? `${t.claimed} whose checks do not pass` : ``,
        t.stale ? `${t.stale} stale` : ``,
      ].filter(Boolean)
      return `${t.proven} of ${t.total} requirements proven on this commit${n.length ? `; ${n.join(`, `)}` : ``}.`
    })
  _(n, {
    name: `specs`,
    title: `Specs`,
    get line() {
      return o(T)
    },
    get busy() {
      return b()
    },
    row: (e) => {
      var t = v(), n = l(t)
      g(n, {
        label: `The parts of Specs`,
        get options() {
          return w
        },
        get value() {
          return y.at
        },
        onchange: (e) => e !== y.at && S.go(e),
      }),
        u(t),
        i(e, t)
    },
    children: (e, t) => {
      var n = a(), o = s(n)
      r(o, () => y.children), i(e, n)
    },
    $$slots: { row: !0, default: !0 },
  }), e()
}
export { y as t }
