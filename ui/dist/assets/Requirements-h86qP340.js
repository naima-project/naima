import {
  _t as c,
  at as l,
  bt as u,
  Dt as e,
  E as t,
  gt as d,
  ht as f,
  J as n,
  jt as p,
  K as r,
  nt as m,
  Ot as i,
  Q as a,
  rt as h,
  ut as g,
  vt as _,
  wt as v,
  X as o,
  xt as y,
  yt as b,
  Z as s,
} from "./runtime-Bi5JbOE1.js"
import { Dr as x, fi as C, Lr as S, p as w } from "./core-DG5PlLrL.js"
import { n as T, r as E, u as D } from "./specs-BDqXaVEG.js"
import { t as O } from "./Chain-CZcirKTg.js"
import { t as k } from "./Room-CElQGRrA.js"
import { t as A } from "./shown-aG8_PTkq.js"
import { t as j } from "./SpecsPage-DDvt0hPm.js"
var M = a(`<p class="none svelte-lzlo6c">No requirement is recorded. An agent files one with naima new requirements.</p>`),
  N = a(`<p class="none svelte-lzlo6c"> </p>`),
  P = a(`<p><a>Its page</a></p>`),
  F = a(`<h3> </h3> <p class="muted"> </p> <!> <h4>From what was asked to what was checked</h4> <!>`, 1),
  I = a(`<!> <!>`, 1),
  L = a(`<div class="specs-requirements"><!></div>`)
function R(a, m) {
  i(m, !0)
  let { specs: R, items: z } = C(),
    B = new Date().toISOString().slice(0, 10),
    V = v(() => R.view.data ? D(R.view.data, B) : []),
    H = v(() => l(V).find((e) => e.ref === R.picked) ?? null),
    U = v(() => R.view.data?.missing ?? []),
    W = A(`ITEM`),
    G = { unchecked: `todo`, claimed: `silent`, stale: `you`, proven: `hands` },
    K = {
      key: (e) => e.ref,
      columns: [
        { id: `title`, label: `Requirement`, value: (e) => e.title, width: `grow`, column: !0 },
        {
          id: `mark`,
          label: `Mark`,
          value: (e) => T[e.mark],
          text: (e) => E[e.mark],
          width: `narrow`,
          column: !0,
        },
        { id: `kind`, label: `Checked by`, value: (e) => e.kind, width: `fit` },
        { id: `gate`, label: `Release or goal`, value: (e) => e.gate, text: (e) => e.gate ? x(e.gate) : ``, width: `fit`, optional: !0 },
      ],
      facets: [{ id: `mark`, label: `Mark`, values: (e) => [e.mark], name: (e) => E[e], order: [`unchecked`, `claimed`, `stale`, `proven`] }, {
        id: `kind`,
        label: `Checked by`,
        values: (e) => [e.kind],
      }],
      groupings: [{ id: `mark`, label: `Mark`, group: (e) => ({ key: e.mark, title: E[e.mark], rank: T[e.mark] }) }],
    },
    q = y(b(S))
  {
    let e = v(() => !R.view.data)
    j(a, {
      at: `SPECS_REQUIREMENTS`,
      get busy() {
        return l(e)
      },
      children: (e, i) => {
        var a = L(),
          m = f(a),
          y = (e) => {
            var t = M()
            o(e, t)
          },
          b = (e) => {
            var i = I(),
              a = d(i),
              f = (e) => {
                var t = N(), r = c(t)
                g((e) => n(r, `This Naima does not serve ${e ?? ``}: what those views give is left out.`), [() => l(U).join(`, `)]), o(e, t)
              }
            r(a, (e) => {
              l(U).length && e(f)
            })
            var p = _(a, 2)
            {
              let e = (e) => {
                  w(e, {
                    quiet: !0,
                    slice: `requirements`,
                    get items() {
                      return l(V)
                    },
                    get spec() {
                      return K
                    },
                    label: `The requirements, each with its mark`,
                    get open() {
                      return R.picked
                    },
                    onopen: (e) => e !== R.picked && R.pick(e),
                    onclose: () => R.pick(null),
                    mark: (e) => G[e.mark],
                    nothing: `No requirement matches`,
                    get view() {
                      return l(q)
                    },
                    set view(e) {
                      u(q, e, !0)
                    },
                  })
                },
                i = (e) => {
                  var i = s(),
                    a = d(i),
                    u = (e) => {
                      var i = F(),
                        a = d(i),
                        s = c(a, !0),
                        u = _(a, 2),
                        f = c(u),
                        p = _(u, 2),
                        m = (e) => {
                          var n = P(), r = c(n)
                          g(() => t(r, `href`, `#item/${l(H).ref ?? ``}`)),
                            h(`click`, r, (e) => {
                              e.preventDefault(), z.show(l(H).ref)
                            }),
                            o(e, n)
                        }
                      r(p, (e) => {
                        W && e(m)
                      })
                      var v = _(p, 4)
                      O(v, {
                        get of() {
                          return l(H).ref
                        },
                        onopen: (e) => W ? z.show(e) : void 0,
                      }),
                        g((e) => {
                          n(s, l(H).title), n(f, `${E[l(H).mark] ?? ``}: ${l(H).says ?? ``}${e ?? ``}`)
                        }, [() => l(H).gate ? ` · ${x(l(H).gate)}` : ``]),
                        o(e, i)
                    }
                  r(a, (e) => {
                    l(H) && e(u)
                  }), o(e, i)
                },
                a = v(() => !!l(H)),
                f = v(() => l(H) ? `The requirement ${l(H).title}` : ``)
              k(p, {
                get open() {
                  return l(a)
                },
                get label() {
                  return l(f)
                },
                onclose: () => R.pick(null),
                part: `requirements`,
                list: e,
                detail: i,
                $$slots: { list: !0, detail: !0 },
              })
            }
            o(e, i)
          }
        r(m, (e) => {
          R.view.data && !l(V).length ? e(y) : R.view.data && e(b, 1)
        }),
          p(a),
          o(e, a)
      },
      $$slots: { default: !0 },
    })
  }
  e()
}
m([`click`])
export { R as default }
