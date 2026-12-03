import {
  _t as l,
  at as u,
  bt as d,
  Dt as e,
  gt as f,
  ht as p,
  J as t,
  jt as m,
  K as n,
  nt as h,
  Ot as r,
  Q as i,
  rt as g,
  st as _,
  U as a,
  ut as v,
  vt as y,
  W as o,
  wt as b,
  X as s,
  xt as x,
  yt as S,
  Z as c,
} from "./runtime-Bi5JbOE1.js"
import { fi as w, Lr as C, p as T } from "./core-DG5PlLrL.js"
import { t as E } from "./CalmPage-ky7HXUju.js"
import { t as D } from "./Room-CElQGRrA.js"
import { t as O } from "./linked-view-DMsSTuPa.js"
import { i as k, n as A, r as j, t as M } from "./formal-Bpvz6cks.js"
var N = { proven: `proven`, owed: `owed`, refuted: `refuted` }, P = (e) => e.standing === `proven` ? `hands` : e.standing === `refuted` ? `silent` : `todo`
function F(e = !1) {
  return {
    key: (e) => e.ref,
    columns: [{ id: `says`, label: `Property`, value: (e) => e.says, width: `grow` }, {
      id: `standing`,
      label: `Standing`,
      value: (e) => [`refuted`, `owed`, `proven`].indexOf(e.standing),
      text: (e) => N[e.standing],
      width: `narrow`,
    }],
    facets: [{ id: `standing`, label: `Standing`, values: (e) => [e.standing], name: (e) => N[e] ?? e, order: [`refuted`, `owed`, `proven`] }],
    ...e ? { second: (e) => e.glosses?.length ? e.glosses.map((e) => `${e.part}: ${e.phrase}`).join(` · `) : void 0 } : {},
  }
}
var I = i(
    `<section class="measures svelte-18jv490" data-part="measures" aria-labelledby="measures-h"><h3 id="measures-h" class="kicker svelte-18jv490">Measured over every state</h3> <!></section>`,
  ),
  L = i(`<p> </p>`),
  R = i(`<h4>What it leaves out</h4> <p data-part="leaves-out"> </p>`, 1),
  ee = i(`<span class="muted svelte-18jv490"> </span>`),
  te = i(`<p data-part="refinement"> <!></p>`),
  ne = i(`<h4>How its code is checked against it</h4> <!>`, 1),
  re = i(`<p class="muted svelte-18jv490" data-part="properties">No property is checked on it yet.</p>`),
  ie = i(`<dt class="svelte-18jv490"><code> </code></dt><dd class="svelte-18jv490"> </dd>`, 1),
  ae = i(`<dl class="glosses svelte-18jv490"></dl>`),
  oe = i(`<div data-part="properties"><!> <!></div>`),
  se = i(
    `<h3> </h3> <p class="muted svelte-18jv490"> </p> <!> <!> <!> <h4> </h4> <!> <!> <p><button class="quiet" type="button" data-part="draw">Draw it and step through it</button></p>`,
    1,
  ),
  z = i(`<p class="muted svelte-18jv490">No model is recorded: a property item names the model it is checked on.</p>`),
  B = i(`<div class="formal svelte-18jv490"><!> <!></div>`)
function V(i, h) {
  r(h, !0)
  let { specsModels: N, shell: V, filters: H } = w()
  _(() => N.data.want())
  let U = b(() => N.data.models.view),
    W = b(() => N.data.properties.view),
    G = b(() => j(u(U).data ?? null, u(W).data ?? null)),
    K = b(() => u(G).find((e) => e.key === N.open) ?? null),
    q = b(() => k(u(G))),
    ce = b(() => u(q).map((e) => e.property)),
    le = b(() => u(U).phase === `FAILED` ? `The models could not be read: ${u(U).error}` : u(U).data ? A(u(G)) : `Reading the models…`),
    ue = {
      key: (e) => e.key,
      columns: [{ id: `name`, label: `Machine`, value: (e) => e.name, width: `grow`, column: !0 }, {
        id: `props`,
        label: `Properties`,
        value: (e) => e.properties.length,
        text: (e) => e.properties.length ? M(e.counts) : `none`,
        width: `fit`,
        column: !0,
      }, {
        id: `states`,
        label: `States`,
        value: (e) => e.states ?? -1,
        text: (e) => e.states === null ? `` : String(e.states),
        width: `narrow`,
        optional: !0,
      }],
      facets: [{ id: `standing`, label: `Standing`, values: (e) => [e.standing], order: [`some refuted`, `some owed`, `all proven`, `no property`] }, {
        id: `kind`,
        label: `Kind`,
        values: (e) => [e.kind],
      }],
    },
    J = x(S(C)),
    Y = O(H, `stance_formal`, { get: () => u(J), set: (e) => d(J, e, !0) }),
    X = x(S(C)),
    Z = x(S(C)),
    Q = x(null),
    $ = b(() => u(K)?.properties.find((e) => e.ref === u(Q)) ?? null),
    de = F(!0),
    fe = F(),
    pe = (e) => e.standing === `some refuted` ? `silent` : e.standing === `some owed` ? `todo` : e.standing === `all proven` ? `hands` : `quiet`,
    me = (e) => {
      N.openModel(e.key), V.go(`SPECS_MODELS`)
    }
  {
    let e = b(() => !u(U).data)
    E(i, {
      name: `stance-formal`,
      title: `Formal models`,
      get line() {
        return u(le)
      },
      get busy() {
        return u(e)
      },
      children: (e, r) => {
        var i = B(),
          h = p(i),
          _ = (e) => {
            var t = I(), n = y(p(t), 2)
            T(n, {
              quiet: !0,
              compact: !0,
              slice: `measures`,
              get items() {
                return u(ce)
              },
              get spec() {
                return fe
              },
              label: `The measures over every state`,
              get mark() {
                return P
              },
              nothing: `No measure matches`,
              get view() {
                return u(X)
              },
              set view(e) {
                d(X, e, !0)
              },
            }),
              m(t),
              s(e, t)
          }
        n(h, (e) => {
          u(q).length && e(_)
        })
        var x = y(h, 2),
          S = (e) => {
            {
              let r = (e) => {
                  var t = () => Y.get(), n = (e) => Y.set(e)
                  T(e, {
                    quiet: !0,
                    slice: `machines`,
                    get items() {
                      return u(G)
                    },
                    get spec() {
                      return ue
                    },
                    label: `Every machine the project models`,
                    get view() {
                      return t()
                    },
                    set view(e) {
                      n(e)
                    },
                    get open() {
                      return N.open
                    },
                    onopen: (e) => e !== N.open && N.openModel(e),
                    onclose: () => N.close(),
                    mark: pe,
                    nothing: `No machine matches`,
                  })
                },
                i = (e) => {
                  var r = c(),
                    i = f(r),
                    h = (e) => {
                      var r = se(), i = f(r), c = l(i, !0), h = y(i, 2), _ = l(h, !0), b = y(h, 2)
                      a(
                        b,
                        17,
                        () =>
                          u(K).what.split(`

`).slice(0, 3),
                        o,
                        (e, n) => {
                          var r = L(), i = l(r, !0)
                          v(() => t(i, u(n))), s(e, r)
                        },
                      )
                      var x = y(b, 2),
                        S = (e) => {
                          var n = R(), r = y(f(n), 2), i = l(r, !0)
                          v(() => t(i, u(K).leavesOut)), s(e, n)
                        }
                      n(x, (e) => {
                        u(K).leavesOut && e(S)
                      })
                      var C = y(x, 2),
                        w = (e) => {
                          var r = ne(), i = y(f(r), 2)
                          a(i, 17, () => u(K).refinements, o, (e, r) => {
                            var i = te(),
                              a = p(i, !0),
                              o = y(a),
                              c = (e) => {
                                var n = ee(), i = l(n)
                                v(() =>
                                  t(
                                    i,
                                    `(${u(r).relation ?? ``}${
                                      u(r).hidden.length ? `, hiding ${u(r).hidden.length} observer ${u(r).hidden.length === 1 ? `action` : `actions`}` : ``
                                    })`,
                                  )
                                ), s(e, n)
                              }
                            n(o, (e) => {
                              u(r).relation && e(c)
                            }),
                              m(i),
                              v(() => t(a, u(r).says)),
                              s(e, i)
                          }), s(e, r)
                        }
                      n(C, (e) => {
                        u(K).refinements.length && e(w)
                      })
                      var E = y(C, 2),
                        D = l(E),
                        O = y(E, 2),
                        k = (e) => {
                          var t = re()
                          s(e, t)
                        }
                      n(O, (e) => {
                        u(K).properties.length || e(k)
                      })
                      var A = y(O, 2),
                        j = (e) => {
                          var r = oe(), i = p(r)
                          T(i, {
                            quiet: !0,
                            compact: !0,
                            slice: `its properties`,
                            get items() {
                              return u(K).properties
                            },
                            get spec() {
                              return de
                            },
                            label: `Its properties`,
                            get open() {
                              return u(Q)
                            },
                            column: !1,
                            onopen: (e) => d(Q, u(Q) === e ? null : e, !0),
                            onclose: () => d(Q, null),
                            get mark() {
                              return P
                            },
                            nothing: `No property matches`,
                            get view() {
                              return u(Z)
                            },
                            set view(e) {
                              d(Z, e, !0)
                            },
                          })
                          var o = y(i, 2),
                            c = (e) => {
                              var n = ae()
                              a(n, 21, () => u($).glosses, (e) => e.part, (e, n) => {
                                var r = ie(), i = f(r), a = p(i), o = l(a, !0)
                                m(i)
                                var c = y(i), d = l(c, !0)
                                v(() => {
                                  t(o, u(n).part), t(d, u(n).phrase)
                                }), s(e, r)
                              }),
                                m(n),
                                s(e, n)
                            }
                          n(o, (e) => {
                            u($)?.glosses.length && e(c)
                          }),
                            m(r),
                            s(e, r)
                        }
                      n(A, (e) => {
                        u(K).properties.length && e(j)
                      })
                      var N = y(A, 2), F = l(N)
                      v((e, n) => {
                        t(c, u(K).name), t(_, e), t(D, `Its properties, ${n ?? ``}`)
                      }, [
                        () => [u(K).kind === `generated` ? `its code generated from the model` : `a hand-written model`, u(K).size].filter(Boolean).join(` · `),
                        () => M(u(K).counts),
                      ]),
                        g(`click`, F, () => me(u(K))),
                        s(e, r)
                    }
                  n(i, (e) => {
                    u(K) && e(h)
                  }), s(e, r)
                },
                h = b(() => !!u(K)),
                _ = b(() => u(K) ? `The machine ${u(K).name}` : ``)
              D(e, {
                get open() {
                  return u(h)
                },
                get label() {
                  return u(_)
                },
                onclose: () => N.close(),
                part: `machines`,
                list: r,
                detail: i,
                $$slots: { list: !0, detail: !0 },
              })
            }
          },
          C = (e) => {
            var t = z()
            s(e, t)
          }
        n(x, (e) => {
          u(U).data && u(G).length ? e(S) : u(U).data && e(C, 1)
        }),
          m(i),
          s(e, i)
      },
      $$slots: { default: !0 },
    })
  }
  e()
}
h([`click`])
export { V as default }
