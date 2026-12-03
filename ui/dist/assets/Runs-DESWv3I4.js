import {
  _t as l,
  at as u,
  bt as d,
  Dt as e,
  E as t,
  gt as f,
  ht as p,
  J as n,
  jt as m,
  K as r,
  M as i,
  nt as h,
  Ot as a,
  Q as o,
  rt as g,
  ut as _,
  vt as v,
  wt as y,
  X as s,
  xt as b,
  yt as x,
  Z as c,
} from "./runtime-Bi5JbOE1.js"
import { fi as C, Lr as S, p as w } from "./core-DG5PlLrL.js"
import { c as T, d as E, f as D, o as O, p as k } from "./specs-BDqXaVEG.js"
import { t as A } from "./Chain-CZcirKTg.js"
import { t as j } from "./Room-CElQGRrA.js"
import { t as M } from "./shown-aG8_PTkq.js"
import { t as N } from "./SpecsPage-DDvt0hPm.js"
var P = o(`<p class="none svelte-cm7ona">No verification run is recorded: naima verify records one on each property it checks.</p>`),
  F = o(`<p><a>Its page</a></p>`),
  I = o(`<h3> </h3> <p> </p> <p class="muted"> </p> <!> <h4>From what was asked to what was checked</h4> <!>`, 1),
  L = o(`<p class="none svelte-cm7ona" data-part="purpose"> </p> <!>`, 1),
  R = o(`<div class="specs-runs"><!></div>`)
function z(o, h) {
  a(h, !0)
  let { specs: z, items: B } = C(),
    V = new Date().toISOString().slice(0, 10),
    H = Number(V.slice(0, 4)),
    U = y(() => z.view.data ? E(z.view.data) : []),
    W = y(() => u(U).find((e) => e.key === z.picked) ?? null),
    G = M(`ITEM`),
    K = (e) => `${O(e, H)}, ${e.slice(11, 16)}`,
    q = (e) => e.stale ? `${e.result}, stale` : e.result,
    J = (e) => e.stale ? `stale` : e.ok ? `passed` : `not passing`,
    Y = {
      key: (e) => e.key,
      columns: [
        { id: `title`, label: `What was checked`, value: (e) => e.title, width: `grow`, column: !0 },
        { id: `result`, label: `Result`, value: q, width: `narrow`, column: !0 },
        {
          id: `when`,
          label: `When`,
          value: (e) => e.at,
          text: (e) => K(e.at),
          width: `fit`,
          descFirst: !0,
        },
        { id: `kind`, label: `Kind`, value: (e) => e.kind === `property` ? `property, on ${T(e.model ?? ``)}` : `test`, width: `fit`, optional: !0 },
      ],
      facets: [{ id: `outcome`, label: `Result`, values: (e) => [J(e)], order: [`not passing`, `stale`, `passed`] }, {
        id: `kind`,
        label: `Kind`,
        values: (e) => [e.kind],
      }],
    },
    X = b(x(S)),
    Z = y(() => u(U).filter((e) => !e.ok).length),
    Q = y(() => u(U).filter((e) => e.stale).length)
  {
    let e = y(() => !z.view.data)
    N(o, {
      at: `SPECS_RUNS`,
      get busy() {
        return u(e)
      },
      children: (e, a) => {
        var o = R(),
          h = p(o),
          b = (e) => {
            var t = P()
            s(e, t)
          },
          x = (e) => {
            var a = L(), o = f(a), p = l(o), m = v(o, 2)
            {
              let e = (e) => {
                  w(e, {
                    quiet: !0,
                    slice: `runs`,
                    get items() {
                      return u(U)
                    },
                    get spec() {
                      return Y
                    },
                    label: `Every run, newest first`,
                    get open() {
                      return z.picked
                    },
                    onopen: (e) => e !== z.picked && z.pick(e),
                    onclose: () => z.pick(null),
                    mark: (e) => e.stale ? `you` : e.ok ? e.last ? `hands` : `quiet` : `silent`,
                    nothing: `No run matches`,
                    get view() {
                      return u(X)
                    },
                    set view(e) {
                      d(X, e, !0)
                    },
                  })
                },
                a = (e) => {
                  var a = c(),
                    o = f(a),
                    d = (e) => {
                      var a = I(), o = f(a), c = l(o, !0), d = v(o, 2)
                      let p
                      var m = l(d),
                        h = v(d, 2),
                        y = l(h, !0),
                        b = v(h, 2),
                        x = (e) => {
                          var n = F(), r = l(n)
                          _(() => t(r, `href`, `#item/${u(W).ref ?? ``}`)),
                            g(`click`, r, (e) => {
                              e.preventDefault(), B.show(u(W).ref)
                            }),
                            s(e, n)
                        }
                      r(b, (e) => {
                        G && e(x)
                      })
                      var S = v(b, 4)
                      A(S, {
                        get of() {
                          return u(W).ref
                        },
                        onopen: (e) => G ? B.show(e) : void 0,
                      }),
                        _((e) => {
                          n(c, u(W).title),
                            p = i(d, 1, `svelte-cm7ona`, null, p, { bad: !u(W).ok }),
                            n(
                              m,
                              `${(u(W).stale ? `${u(W).result}, but stale: its model changed since the run` : u(W).result) ?? ``}${
                                u(W).last ? `` : ` · a later run of it exists`
                              }`,
                            ),
                            n(y, e)
                        }, [
                          () =>
                            [
                              K(u(W).at),
                              u(W).kind === `property` ? `a property, on ${T(u(W).model ?? ``)}` : `a test`,
                              u(W).commit ? `on ${k(u(W).commit)}` : ``,
                              u(W).seconds === void 0 ? `` : D(u(W).seconds),
                              u(W).states === void 0
                                ? ``
                                : `${u(W).states} states${u(W).reducedStates === void 0 ? `` : `, ${u(W).reducedStates} after minimisation`}`,
                            ].filter(Boolean).join(` · `),
                        ]),
                        s(e, a)
                    }
                  r(o, (e) => {
                    u(W) && e(d)
                  }), s(e, a)
                },
                o = y(() => !!u(W)),
                p = y(() => u(W) ? `The run of ${u(W).title}` : ``)
              j(m, {
                get open() {
                  return u(o)
                },
                get label() {
                  return u(p)
                },
                onclose: () => z.pick(null),
                part: `runs`,
                list: e,
                detail: a,
                $$slots: { list: !0, detail: !0 },
              })
            }
            _(() =>
              n(
                p,
                `${u(U).length ?? ``} runs, newest first. ${u(Z) ? `${u(Z)} did not pass (a later run of the same check may have)` : `Every one passed`}${
                  u(Q) ? `; ${u(Q)} are stale, their model changed after the run` : ``
                }.`,
              )
            ), s(e, a)
          }
        r(h, (e) => {
          z.view.data && !u(U).length ? e(b) : z.view.data && e(x, 1)
        }),
          m(o),
          s(e, o)
      },
      $$slots: { default: !0 },
    })
  }
  e()
}
h([`click`])
export { z as default }
