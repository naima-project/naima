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
  Ot as r,
  Q as i,
  U as a,
  ut as h,
  vt as g,
  W as o,
  wt as _,
  X as s,
  xt as v,
  yt as y,
  Z as c,
} from "./runtime-Bi5JbOE1.js"
import { fi as x, Lr as b, p as S } from "./core-DG5PlLrL.js"
import { o as C } from "./specs-BDqXaVEG.js"
import { t as ee } from "./Chain-CZcirKTg.js"
import { t as te } from "./Segmented-OIqLjJzs.js"
import { t as w } from "./Room-CElQGRrA.js"
import { t as T } from "./shown-aG8_PTkq.js"
import { t as E } from "./SpecsPage-DDvt0hPm.js"
function D(e) {
  return e.split(/\n\s*\n/).map((e) => e.trim().replace(/\s*\n\s*/g, ` `)).filter(Boolean)
}
function O(e, t) {
  let n = e.length, r = t.length, i = Array.from({ length: n + 1 }, () => Array(r + 1).fill(0))
  for (let a = n - 1; a >= 0; a--) for (let n = r - 1; n >= 0; n--) i[a][n] = e[a] === t[n] ? i[a + 1][n + 1] + 1 : Math.max(i[a + 1][n], i[a][n + 1])
  let a = [], o = 0, s = 0
  for (; o < n && s < r;) {
    e[o] === t[s]
      ? (a.push({ op: `same`, text: e[o] }), o++, s++)
      : i[o + 1][s] >= i[o][s + 1]
      ? a.push({ op: `removed`, text: e[o++] })
      : a.push({ op: `added`, text: t[s++] })
  }
  for (; o < n;) a.push({ op: `removed`, text: e[o++] })
  for (; s < r;) a.push({ op: `added`, text: t[s++] })
  return a
}
function ne(e, t = 1) {
  let n = [], r = 0
  for (; r < e.length;) {
    if (e[r].op !== `same`) {
      n.push(e[r++])
      continue
    }
    let i = r
    for (; i < e.length && e[i].op === `same`;) i++
    let a = e.slice(r, i), o = r === 0 ? 0 : t, s = i === e.length ? 0 : t
    a.length > o + s + 1 ? n.push(...a.slice(0, o), { op: `folded`, count: a.length - o - s }, ...a.slice(a.length - s)) : n.push(...a), r = i
  }
  return n
}
function re(e) {
  let t = e.filter((e) => e.op === `added`).length, n = e.filter((e) => e.op === `removed`).length
  return !t && !n
    ? `No change in the text`
    : [t ? `${t} paragraph${t === 1 ? `` : `s`} added` : ``, n ? `${n} ${t ? `` : `paragraph${n === 1 ? `` : `s`} `}removed` : ``].filter(Boolean).join(`, `)
      .replace(/\s+/g, ` `)
}
var k = i(`<p class="none svelte-1oetix2">No specification is recorded. An agent opens one with naima new specs.</p>`),
  A = i(`<p class="muted">The first version: nothing to compare it with.</p>`),
  j = i(`<p class="fold svelte-1oetix2"> </p>`),
  M = i(`<ins class="svelte-1oetix2"> </ins>`),
  N = i(`<del class="svelte-1oetix2"> </del>`),
  P = i(`<p class="same svelte-1oetix2"> </p>`),
  F = i(`<!> <p class="muted"> </p> <div class="diff svelte-1oetix2" data-part="diff"></div>`, 1),
  I = i(`<p class="muted">No item is linked to follow it.</p>`),
  L = i(`<div class="titles" data-part="following"><!></div>`),
  ie = i(
    `<h3> </h3> <p class="muted"> </p> <div class="titles" data-part="versions"><!></div> <h4>What changed</h4> <!> <h4>Items that follow it</h4> <!> <h4>From what was asked to what was checked</h4> <!>`,
    1,
  ),
  R = i(`<div class="specs-specifications"><!></div>`)
function z(i, z) {
  r(z, !0)
  let { specs: B, items: V } = x(),
    ae = new Date().toISOString().slice(0, 10),
    oe = Number(ae.slice(0, 4)),
    H = _(() => B.view.data?.specifications ?? []),
    U = _(() => u(H).find((e) => e.spec === B.spec) ?? null),
    W = (e) => e.versions.at(-1),
    G = (e) => W(e).title.replace(/\s+v[\d.]+$/i, ``),
    K = _(() => {
      if (!u(U) || u(U).versions.length < 2) return null
      let e = W(u(U))
      return u(U).versions.find((t) => t.version === B.against && t.version !== e.version) ?? u(U).versions.at(-2)
    }),
    q = _(() => u(U) && u(K) ? O(D(u(K).text), D(W(u(U)).text)) : []),
    J = T(`ITEM`),
    Y = (e) => {
      J && V.show(e)
    },
    X = (e) => {
      let t = e.versions.filter((e) => e.status === `draft`)
      return `${e.current ? `version ${e.current.replace(/^.*-v/, ``)}` : `no current version`}${
        t.length ? `, draft ${t.map((e) => e.version).join(`, `)}` : ``
      }`
    },
    se = {
      key: (e) => e.spec,
      columns: [{ id: `name`, label: `Specification`, value: G, width: `grow`, column: !0 }, {
        id: `version`,
        label: `Version`,
        value: X,
        width: `fit`,
        column: !0,
      }, {
        id: `follow`,
        label: `Open items following it`,
        value: (e) => e.followedBy.filter((e) => e.open).length,
        text: (e) => String(e.followedBy.filter((e) => e.open).length),
        width: `narrow`,
        descFirst: !0,
      }],
      facets: [{ id: `current`, label: `Version`, values: (e) => [e.current ? `has a current version` : `no current version`] }],
    },
    Z = v(y(b)),
    Q = v(y(b)),
    $ = v(y(b)),
    ce = {
      key: (e) => e.ref,
      columns: [{ id: `version`, label: `Version`, value: (e) => e.version, text: (e) => `Version ${e.version}`, width: `grow`, column: !0 }],
      second: (e) => `${e.status}${e.created ? `, ${C(e.created, oe)}` : ``}`,
    },
    le = {
      key: (e) => e.ref,
      columns: [{ id: `title`, label: `Item`, value: (e) => e.title, width: `grow`, column: !0 }],
      second: (e) => `${e.status}, follows version ${e.version}`,
    }
  {
    let e = _(() => !B.view.data)
    E(i, {
      at: `SPECS_SPECIFICATIONS`,
      get busy() {
        return u(e)
      },
      children: (e, r) => {
        var i = R(),
          v = p(i),
          y = (e) => {
            var t = k()
            s(e, t)
          },
          b = (e) => {
            {
              let r = (e) => {
                  S(e, {
                    quiet: !0,
                    slice: `specifications`,
                    get items() {
                      return u(H)
                    },
                    get spec() {
                      return se
                    },
                    label: `The specifications`,
                    get open() {
                      return B.spec
                    },
                    onopen: (e) => e !== B.spec && B.open(e),
                    onclose: () => u(U) && B.open(u(U).spec),
                    mark: (e) => e.current ? `quiet` : `todo`,
                    nothing: `No specification matches`,
                    get view() {
                      return u(Z)
                    },
                    set view(e) {
                      d(Z, e, !0)
                    },
                  })
                },
                i = (e) => {
                  var r = c(),
                    i = f(r),
                    v = (e) => {
                      let r = _(() => u(U))
                      var i = ie(), v = f(i), y = l(v, !0), b = g(v, 2), x = l(b), C = g(b, 2), w = p(C)
                      S(w, {
                        quiet: !0,
                        compact: !0,
                        get items() {
                          return u(r).versions
                        },
                        get spec() {
                          return ce
                        },
                        get label() {
                          return `Versions of ${u(r).spec ?? ``}`
                        },
                        onopen: Y,
                        get view() {
                          return u(Q)
                        },
                        set view(e) {
                          d(Q, e, !0)
                        },
                      }), m(C)
                      var T = g(C, 4),
                        E = (e) => {
                          var t = A()
                          s(e, t)
                        },
                        D = (e) => {
                          var i = F(),
                            d = f(i),
                            p = (e) => {
                              {
                                let t = _(() => u(r).versions.slice(0, -1).map((e) => ({ value: String(e.version), label: `against ${e.version}` }))),
                                  n = _(() => String(u(K).version))
                                te(e, {
                                  label: `The version compared`,
                                  get options() {
                                    return u(t)
                                  },
                                  get value() {
                                    return u(n)
                                  },
                                  onchange: (e) => B.compare(Number(e)),
                                })
                              }
                            }
                          n(d, (e) => {
                            u(r).versions.length > 2 && e(p)
                          })
                          var v = g(d, 2), y = l(v), b = g(v, 2)
                          a(b, 21, () => ne(u(q)), o, (e, r) => {
                            var i = c(),
                              a = f(i),
                              o = (e) => {
                                var n = j(), i = l(n)
                                h(() => t(i, `${u(r).count ?? ``} unchanged paragraph${u(r).count === 1 ? `` : `s`}`)), s(e, n)
                              },
                              d = (e) => {
                                var n = M(), i = l(n, !0)
                                h(() => t(i, u(r).text)), s(e, n)
                              },
                              p = (e) => {
                                var n = N(), i = l(n, !0)
                                h(() => t(i, u(r).text)), s(e, n)
                              },
                              m = (e) => {
                                var n = P(), i = l(n, !0)
                                h(() => t(i, u(r).text)), s(e, n)
                              }
                            n(a, (e) => {
                              u(r).op === `folded` ? e(o) : u(r).op === `added` ? e(d, 1) : u(r).op === `removed` ? e(p, 2) : e(m, -1)
                            }), s(e, i)
                          }),
                            m(b),
                            h((e, n) => t(y, `Version ${e ?? ``} against version ${u(K).version ?? ``}: ${n ?? ``}.`), [() => W(u(r)).version, () => re(u(q))]),
                            s(e, i)
                        }
                      n(T, (e) => {
                        u(K) ? e(D, -1) : e(E)
                      })
                      var O = g(T, 4),
                        k = (e) => {
                          var t = I()
                          s(e, t)
                        },
                        R = (e) => {
                          var t = L(), n = p(t)
                          S(n, {
                            quiet: !0,
                            compact: !0,
                            get items() {
                              return u(r).followedBy
                            },
                            get spec() {
                              return le
                            },
                            get label() {
                              return `Items that follow ${u(r).spec ?? ``}`
                            },
                            onopen: Y,
                            get view() {
                              return u($)
                            },
                            set view(e) {
                              d($, e, !0)
                            },
                          }),
                            m(t),
                            s(e, t)
                        }
                      n(O, (e) => {
                        u(r).followedBy.length ? e(R, -1) : e(k)
                      })
                      var z = g(O, 4)
                      {
                        let e = _(() => W(u(r)).ref)
                        ee(z, {
                          get of() {
                            return u(e)
                          },
                          onopen: (e) => J ? V.show(e) : void 0,
                        })
                      }
                      h((e, n) => {
                        t(y, e), t(x, `${n ?? ``} · ${u(r).versions.length ?? ``} version${u(r).versions.length === 1 ? `` : `s`}`)
                      }, [() => G(u(r)), () => X(u(r))]), s(e, i)
                    }
                  n(i, (e) => {
                    u(U) && e(v)
                  }), s(e, r)
                },
                v = _(() => !!u(U)),
                y = _(() => u(U) ? `The specification ${G(u(U))}` : ``)
              w(e, {
                get open() {
                  return u(v)
                },
                get label() {
                  return u(y)
                },
                onclose: () => u(U) && B.open(u(U).spec),
                part: `specifications`,
                list: r,
                detail: i,
                $$slots: { list: !0, detail: !0 },
              })
            }
          }
        n(v, (e) => {
          B.view.data && !u(H).length ? e(y) : B.view.data && e(b, 1)
        }),
          m(i),
          s(e, i)
      },
      $$slots: { default: !0 },
    })
  }
  e()
}
export { z as default }
