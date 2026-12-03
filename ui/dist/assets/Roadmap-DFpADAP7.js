import {
  _t as f,
  At as e,
  at as p,
  bt as m,
  Dt as t,
  dt as h,
  E as n,
  gt as g,
  ht as _,
  it as v,
  J as r,
  j as y,
  jt as b,
  K as i,
  M as a,
  Mt as o,
  nt as x,
  Ot as s,
  Q as c,
  rt as S,
  st as C,
  tt as w,
  U as l,
  ut as T,
  vt as E,
  wt as D,
  X as u,
  xt as O,
  yt as k,
  Z as d,
} from "./runtime-Bi5JbOE1.js"
import { fi as j, Lr as A, p as M } from "./core-DG5PlLrL.js"
import { t as N } from "./Figure-CEmtnK83.js"
import { t as P } from "./CalmPage-ky7HXUju.js"
import { t as F } from "./Room-CElQGRrA.js"
import { t as I } from "./shown-aG8_PTkq.js"
import { a as L, i as R, n as z, o as ee, r as te, t as ne } from "./plan-lists-Cz6DEK9Q.js"
import { n as B } from "./plan-chart-Te82t0yK.js"
var re = c(
    `<span><span class="swatch svelte-lexk61" aria-hidden="true"></span> <!> <button type="button" class="link svelte-lexk61" title="Its line on the rail is lit while you point at it; click to list what it holds here"> </button> <small class="state svelte-lexk61"> </small></span>`,
  ),
  ie = c(`<p class="calm svelte-lexk61"> </p>`),
  ae = c(`<p class="calm svelte-lexk61">The gates view does not know this goal.</p>`),
  oe = c(
    `<p class="date svelte-lexk61"> </p> <details class="how svelte-lexk61"><summary class="svelte-lexk61">How this date is worked out</summary> <p class="svelte-lexk61"> </p></details>`,
    1,
  ),
  se = c(`<!><button type="button" class="count inline svelte-lexk61"> </button>`, 1),
  ce = c(` <!>.<!>`, 1),
  le = c(
    `<div class="switch svelte-lexk61" role="group" aria-label="Show what is left as"><button type="button" class="svelte-lexk61">Summary</button> <button type="button" class="svelte-lexk61">List</button></div>`,
  ),
  ue = c(`<th scope="col" class="num svelte-lexk61"><span aria-hidden="true"></span> </th>`),
  de = c(`<span></span>`),
  fe = c(`<button type="button" class="count svelte-lexk61"> </button>`),
  V = c(`<span class="none svelte-lexk61" aria-label="none">–</span>`),
  pe = c(`<td class="num svelte-lexk61"><!></td>`),
  me = c(
    `<tr><th scope="row" class="svelte-lexk61"> </th><td class="bar-col svelte-lexk61"><span class="bar svelte-lexk61"></span></td><!><td class="num svelte-lexk61"><button type="button" class="count strong svelte-lexk61"> </button></td></tr>`,
  ),
  he = c(`<button type="button" class="count strong svelte-lexk61"> </button>`),
  ge = c(`<li><span aria-hidden="true"></span><strong> </strong> </li>`),
  _e = c(`<div class="by-agent svelte-lexk61"><!> <!></div>`),
  ve = c(`<div class="agents"></div>`),
  ye = c(
    `<div class="group svelte-lexk61"><h5 class="svelte-lexk61"> <button type="button" class="count svelte-lexk61"> </button> <span class="hint svelte-lexk61"> </span></h5> <!></div>`,
  ),
  be = c(`<span aria-hidden="true">unblocks</span>`),
  xe = c(`<li><button type="button" class="link svelte-lexk61"> </button><!></li>`),
  Se = c(
    `<div class="group svelte-lexk61" data-group="chain"><h5 class="svelte-lexk61">What decides the date <span class="hint svelte-lexk61"> </span></h5> <ol class="chain svelte-lexk61"></ol></div>`,
  ),
  Ce = c(`<h4 class="svelte-lexk61">What matters first</h4> <!> <!>`, 1),
  we = c(
    `<table class="grid svelte-lexk61" data-part="left-summary"><caption class="sr svelte-lexk61">What is left by kind and state; each count lists its items</caption><thead class="svelte-lexk61"><tr><th scope="col" class="svelte-lexk61">Kind</th><th scope="col" class="bar-col svelte-lexk61"><span class="sr svelte-lexk61">Share</span></th><!><th scope="col" class="num svelte-lexk61">All</th></tr></thead><tbody class="svelte-lexk61"></tbody><tfoot class="svelte-lexk61"><tr><th scope="row" class="svelte-lexk61">Every kind</th><td class="bar-col svelte-lexk61"></td><!><td class="num svelte-lexk61"><button type="button" class="count strong svelte-lexk61"> </button></td></tr></tfoot></table> <ul class="legend svelte-lexk61"></ul> <!>`,
    1,
  ),
  Te = c(`<button type="button" class="more svelte-lexk61"> </button>`),
  Ee = c(`<div class="filter svelte-lexk61" data-part="left-list"><p class="svelte-lexk61"><strong> </strong> </p> <!></div> <!>`, 1),
  De = c(`<div class="when svelte-lexk61"><!></div> <div class="top svelte-lexk61"><p class="sum svelte-lexk61"><!></p> <!></div> <!>`, 1),
  Oe = c(
    `<section id="whats-left" class="ready svelte-lexk61" aria-labelledby="wl-h" data-part="readiness"><header class="svelte-lexk61"><h3 id="wl-h" class="svelte-lexk61"> </h3> <button type="button" class="x svelte-lexk61">Close</button></header> <!></section>`,
  )
function H(c, h) {
  s(h, !0)
  let x = (e, t = o, n = o) => {
      var i = re()
      let s, c
      var l = E(_(i), 2)
      N(l, {
        kind: `robot`,
        get name() {
          return t().branch
        },
        get look() {
          return t().look
        },
        get says() {
          return `Agent ${t().name ?? ``}, ${t().state ?? ``}`
        },
        standalone: !0,
        decorative: !0,
        scale: .7,
      })
      var d = E(l, 2), m = f(d, !0), g = E(d, 2), x = f(g)
      b(i),
        T((e, n) => {
          s = a(i, 1, `agent svelte-lexk61`, null, s, { lit: p(Ae) === t().branch, stuck: t().stuck }),
            c = y(i, ``, c, { "--line": e }),
            r(m, t().name),
            r(x, `${t().state ?? ``}${t().stuck ? `, possibly stuck` : ``}${n ?? ``}`)
        }, [() => Re(t()), () => n() === null ? `` : ` · ${ze(n(), `item`)} here`]),
        v(`pointerenter`, d, () => P.point(t().branch)),
        v(`pointerleave`, d, () => P.point(null)),
        v(`focus`, d, () => P.point(t().branch)),
        v(`blur`, d, () => P.point(null)),
        S(`click`, d, () => h.screen.heldBy(t().branch)),
        u(e, i)
    },
    { items: C, spotlight: P } = j(),
    F = D(() => h.screen.data),
    I = D(() => h.screen.forecast),
    B = D(() => h.screen.chain),
    H = D(() => h.screen.kinds),
    U = D(() => h.screen.totals),
    W = D(() => h.screen.left.length),
    ke = D(() => Math.max(1, ...p(H).map((e) => e.total))),
    Ae = D(() => P.view.lit),
    G = D(() => h.screen.states),
    K = D(() => p(G).map((e) => e.state)),
    q = D(() => Object.fromEntries(p(G).map((e) => [e.state, e.word]))),
    je = { proven: `proven`, claimed: `no passing proof`, stale: `proof older than the fix` },
    J = k({}),
    Y = (e, t, n) => J[e] ?? te(t, n, !1),
    Me = (e) => (t) => J[e] = t,
    Ne = (e) => e.some((e) => e.total > e.n && !R(Y(e.id, e.total, e.n))),
    Pe = (e) => {
      let t = Ne(e)
      for (let n of e) {
        let e = Y(n.id, n.total, n.n)
        J[n.id] = { ...e, folded: t ? [...new Set([...e.folded, `rest`])] : e.folded.filter((e) => e !== `rest`) }
      }
    },
    Fe = D(() => z(5)),
    Ie = D(() => z(2)),
    Le = D(() =>
      ee(
        p(q),
        (e) =>
          [e.failing ? `fixed, but its proof fails` : ``, e.state === `proof` && h.screen.mark(e.ref) ? je[h.screen.mark(e.ref).kind] : ``].filter(Boolean)
            .join(` · `),
      )
    ),
    X = O(k(A)),
    Re = (e) => e.colour === `trunk` ? `var(--color-text-muted)` : `var(--color-line-${e.colour.slice(1)})`,
    ze = (e, t, n = `${t}s`) => `${e} ${e === 1 ? t : n}`
  var Z = Oe(), Q = _(Z), $ = _(Q), Be = f($), Ve = E($, 2)
  b(Q)
  var He = E(Q, 2),
    Ue = (e) => {
      var t = ie(), n = f(t, !0)
      T(() => r(n, h.screen.phase === `FAILED` ? `Could not be read: ${h.screen.error}` : `Reading what the goal owes…`)), u(e, t)
    },
    We = (e) => {
      var t = ae()
      u(e, t)
    },
    Ge = (t) => {
      var o = De(),
        s = g(o),
        c = _(s),
        v = (e) => {
          var t = oe(), n = g(t), i = f(n, !0), a = E(n, 2), o = E(_(a), 2), s = f(o, !0)
          b(a),
            T(() => {
              r(i, p(I).says), r(s, p(I).method)
            }),
            u(e, t)
        },
        O = (e) => {
          var t = ie(), n = f(t, !0)
          T(() => r(n, p(I)?.why || `No date yet.`)), u(e, t)
        }
      i(c, (e) => {
        p(I)?.says ? e(v) : p(W) && e(O, 1)
      }), b(s)
      var k = E(s, 2),
        A = _(k),
        j = _(A),
        N = (e) => {
          var t = ce(), a = g(t), o = E(a)
          l(o, 19, () => h.screen.parts, (e) => e.state, (e, t, a) => {
            var o = se(),
              s = g(o),
              c = (e) => {
                var t = w()
                T(() => r(t, p(a) === h.screen.parts.length - 1 ? ` and ` : `, `)), u(e, t)
              }
            i(s, (e) => {
              p(a) > 0 && e(c)
            })
            var l = E(s), d = f(l, !0)
            T(() => {
              n(l, `aria-label`, `${p(t).text ?? ``}: list them`), r(d, p(t).text)
            }),
              S(`click`, l, () => h.screen.pick(null, p(t).state)),
              u(e, o)
          })
          var s = E(o, 2),
            c = (e) => {
              var t = w()
              T(() => r(t, ` ${p(W) === 1 ? `No agent holds it now.` : `No agent holds any of them now.`}`)), u(e, t)
            }
          i(s, (e) => {
            h.screen.unheld && e(c)
          }),
            T(() => r(a, `${p(W) ?? ``} item${p(W) === 1 ? `` : `s`} left: `)),
            u(e, t)
        },
        P = (e) => {
          var t = w()
          T(() => r(t, h.screen.says)), u(e, t)
        }
      i(j, (e) => {
        p(W) ? e(N) : e(P, -1)
      }), b(A)
      var F = E(A, 2),
        R = (e) => {
          var t = le(), r = _(t), i = E(r, 2)
          b(t),
            T(() => {
              n(r, `aria-pressed`, h.screen.shown === `summary`), n(i, `aria-pressed`, h.screen.shown === `list`)
            }),
            S(`click`, r, () => h.screen.show(`summary`)),
            S(`click`, i, () => h.screen.everything()),
            u(e, t)
        }
      i(F, (e) => {
        p(W) && e(R)
      }), b(k)
      var z = E(k, 2),
        ee = (t) => {
          var o = we(), s = g(o), c = E(_(s)), m = _(c), v = E(_(m), 2)
          l(v, 16, () => p(K), (e) => e, (e, t) => {
            var n = ue(), i = _(n), o = E(i, 1, !0)
            b(n),
              T(() => {
                a(i, 1, `key ${t ?? ``}`, `svelte-lexk61`), r(o, p(q)[t])
              }),
              u(e, n)
          }),
            e(),
            b(m),
            b(c)
          var w = E(c)
          l(w, 21, () => p(H), (e) => e.kind, (e, t) => {
            var o = me(), s = _(o), c = f(s, !0), m = E(s), v = _(m)
            let x
            l(v, 20, () => p(K), (e) => e, (e, r) => {
              var o = d(),
                s = g(o),
                c = (e) => {
                  var i = de()
                  let o
                  T((e) => {
                    a(i, 1, `seg ${r ?? ``}`, `svelte-lexk61`),
                      n(i, `title`, `${p(t).word ?? ``}, ${e ?? ``}: ${p(t).cells[r] ?? ``}`),
                      o = y(i, ``, o, { "flex-grow": p(t).cells[r] })
                  }, [() => p(q)[r].toLowerCase()]),
                    S(`click`, i, () => h.screen.pick(p(t).kind, r)),
                    u(e, i)
                }
              i(s, (e) => {
                p(t).cells[r] && e(c)
              }), u(e, o)
            }),
              b(v),
              b(m)
            var C = E(m)
            l(C, 16, () => p(K), (e) => e, (e, a) => {
              var o = pe(),
                s = _(o),
                c = (e) => {
                  var i = fe(), o = f(i, !0)
                  T((e, s) => {
                    n(i, `aria-label`, `${p(t).cells[a] ?? ``} ${e ?? ``} ${s ?? ``}: list them`), r(o, p(t).cells[a])
                  }, [() => p(t).word.toLowerCase(), () => p(q)[a].toLowerCase()]),
                    S(`click`, i, () => h.screen.pick(p(t).kind, a)),
                    u(e, i)
                },
                l = (e) => {
                  var t = V()
                  u(e, t)
                }
              i(s, (e) => {
                p(t).cells[a] ? e(c) : e(l, -1)
              }),
                b(o),
                u(e, o)
            })
            var w = E(C), D = _(w), O = f(D, !0)
            b(w),
              b(o),
              T((e) => {
                r(c, p(t).word),
                  x = y(v, ``, x, { width: `${p(t).total / p(ke) * 100}%` }),
                  n(D, `aria-label`, `${p(t).total ?? ``} ${e ?? ``} in all: list them`),
                  r(O, p(t).total)
              }, [() => p(t).word.toLowerCase()]),
              S(`click`, D, () => h.screen.pick(p(t).kind, null)),
              u(e, o)
          }), b(w)
          var O = E(w), k = _(O), A = E(_(k), 2)
          l(A, 16, () => p(K), (e) => e, (e, t) => {
            var a = pe(),
              o = _(a),
              s = (e) => {
                var i = he(), a = f(i, !0)
                T((e) => {
                  n(i, `aria-label`, `${p(U)[t] ?? ``} ${e ?? ``}: list them`), r(a, p(U)[t])
                }, [() => p(q)[t].toLowerCase()]),
                  S(`click`, i, () => h.screen.pick(null, t)),
                  u(e, i)
              },
              c = (e) => {
                var t = V()
                u(e, t)
              }
            i(o, (e) => {
              p(U)[t] ? e(s) : e(c, -1)
            }),
              b(a),
              u(e, a)
          })
          var j = E(A), N = _(j), P = f(N, !0)
          b(j), b(k), b(O), b(s)
          var F = E(s, 2)
          l(F, 21, () => p(G), (e) => e.state, (e, t) => {
            var n = ge(), i = _(n), o = E(i), s = f(o, !0), c = E(o)
            b(n),
              T(() => {
                a(i, 1, `key ${p(t).state ?? ``}`, `svelte-lexk61`), r(s, p(t).word), r(c, `: ${p(t).means ?? ``}`)
              }),
              u(e, n)
          }), b(F)
          var I = E(F, 2),
            R = (e) => {
              var t = Ce(), a = E(g(t), 2)
              l(a, 17, () => h.screen.attention, (e) => e.id, (e, t) => {
                let a = D(() =>
                  p(t).id === `held`
                    ? p(t).agents.map((e) => ({ id: `${p(t).id}/${e.holder.branch}`, total: e.items.length, n: 2 }))
                    : [{ id: p(t).id, total: p(t).items.length, n: 5 }]
                )
                var o = ye(), s = _(o), c = _(s), d = E(c), m = f(d, !0), h = E(d, 2), g = f(h, !0)
                b(s)
                var v = E(s, 2),
                  y = (e) => {
                    var n = ve()
                    l(n, 21, () => p(t).agents, (e) => e.holder.branch, (e, n) => {
                      let r = D(() => `${p(t).id}/${p(n).holder.branch}`)
                      var i = _e(), a = _(i)
                      x(a, () => p(n).holder, () => p(n).items.length)
                      var o = E(a, 2), s = () => Y(p(r), p(n).items.length, 2), c = Me(p(r))
                      {
                        let e = D(() => ne(p(n).items))
                        M(o, {
                          quiet: !0,
                          compact: !0,
                          get items() {
                            return p(e)
                          },
                          get spec() {
                            return p(Ie)
                          },
                          get label() {
                            return `What ${p(n).holder.name ?? ``} holds here`
                          },
                          get view() {
                            return s()
                          },
                          set view(e) {
                            c(e)
                          },
                          onopen: (e) => C.show(e),
                          get mark() {
                            return L
                          },
                        })
                      }
                      b(i), u(e, i)
                    }),
                      b(n),
                      u(e, n)
                  },
                  w = (e) => {
                    var n = () => Y(p(t).id, p(t).items.length, 5), r = Me(p(t).id)
                    {
                      let i = D(() => ne(p(t).items))
                      M(e, {
                        quiet: !0,
                        compact: !0,
                        get items() {
                          return p(i)
                        },
                        get spec() {
                          return p(Fe)
                        },
                        get label() {
                          return p(t).title
                        },
                        get view() {
                          return n()
                        },
                        set view(e) {
                          r(e)
                        },
                        onopen: (e) => C.show(e),
                        get mark() {
                          return L
                        },
                      })
                    }
                  }
                i(v, (e) => {
                  p(t).id === `held` ? e(y) : e(w, -1)
                }),
                  b(o),
                  T((e) => {
                    n(o, `data-group`, p(t).id),
                      r(c, `${p(t).title ?? ``} `),
                      n(d, `aria-expanded`, e),
                      n(d, `aria-label`, `${p(t).items.length ?? ``}: show every one`),
                      r(m, p(t).items.length),
                      r(g, p(t).says)
                  }, [() => Ne(p(a))]),
                  S(`click`, d, () => Pe(p(a))),
                  u(e, o)
              })
              var o = E(a, 2),
                s = (e) => {
                  var t = Se(), n = _(t), a = E(_(n)), o = f(a)
                  b(n)
                  var s = E(n, 2)
                  l(s, 23, () => p(B), (e) => e.ref, (e, t, n) => {
                    var a = xe(),
                      o = _(a),
                      s = f(o, !0),
                      c = E(o),
                      l = (e) => {
                        var t = be()
                        u(e, t)
                      }
                    i(c, (e) => {
                      p(n) < p(B).length - 1 && e(l)
                    }),
                      b(a),
                      T(() => r(s, p(t).title)),
                      S(`click`, o, () => C.show(p(t).ref)),
                      u(e, a)
                  }),
                    b(s),
                    b(t),
                    T(() => r(o, `${p(B).length ?? ``} open items wait on each other in a row; the first has to be done first`)),
                    u(e, t)
                }
              i(o, (e) => {
                p(B).length && e(s)
              }), u(e, t)
            }
          i(I, (e) => {
            ;(h.screen.attention.length || p(B).length) && e(R)
          }),
            T(() => {
              n(N, `aria-label`, `${p(W) ?? ``} in all: list them`), r(P, p(W))
            }),
            S(`click`, N, () => h.screen.everything()),
            u(t, o)
        },
        te = (e) => {
          let t = D(() => h.screen.listed)
          var n = Ee(), a = g(n), o = _(a), s = _(o), c = f(s, !0), l = E(s)
          b(o)
          var d = E(o, 2),
            v = (e) => {
              var t = Te(), n = f(t)
              T(() => r(n, `Show everything left (${p(W) ?? ``})`)), S(`click`, t, () => h.screen.everything()), u(e, t)
            }
          i(d, (e) => {
            ;(h.screen.filter.kind || h.screen.filter.state || h.screen.filter.holder) && e(v)
          }), b(a)
          var y = E(a, 2)
          M(y, {
            quiet: !0,
            compact: !0,
            get items() {
              return p(t)
            },
            get spec() {
              return p(Le)
            },
            get label() {
              return h.screen.listSays
            },
            onopen: (e) => C.show(e),
            get mark() {
              return L
            },
            nothing: `Nothing is left here`,
            get view() {
              return p(X)
            },
            set view(e) {
              m(X, e, !0)
            },
          }),
            T((e) => {
              r(c, h.screen.listSays), r(l, `: ${e ?? ``}`)
            }, [() => ze(p(t).length, `item`)]),
            u(e, n)
        }
      i(z, (e) => {
        p(W) && h.screen.shown === `summary` ? e(ee) : p(W) && e(te, 1)
      }), u(t, o)
    }
  i(He, (e) => {
    p(F) ? p(F).gate ? e(Ge, -1) : e(We, 1) : e(Ue)
  }),
    b(Z),
    T(() => r(Be, `What's left on ${p(F)?.gate?.title ?? `the goal` ?? ``}`)),
    S(`click`, Ve, () => h.onclose?.()),
    u(c, Z),
    t()
}
x([`click`])
var U = c(`<button class="quiet svelte-1mb7zg4" type="button" data-part="to-map">The goals on the map →</button>`),
  W = c(`<div class="left svelte-1mb7zg4" data-part="plan-left"><!></div>`)
function ke(e, n) {
  s(n, !0)
  let { shell: r, readiness: a } = j(), o = D(() => a.view), c = D(() => n.screen.chart)
  h(() => {
    C(() => n.screen.want())
  })
  let l = D(() => {
      let e = [], t = p(c)?.bars ?? []
      for (let n of t) {
        e.push({ gate: n.gate, title: n.title, when: B(n, p(c).today), at: e.length, group: `With a date`, rank: 0, done: n.done, late: n.late && !n.done })
      }
      return (n.screen.whole?.horizons ?? []).forEach((n, r) => {
        for (let i of n.goals) {
          t.some((e) => e.gate === i.gate) ||
            e.push({ gate: i.gate, title: i.title, when: i.says, at: e.length, group: n.title, rank: r + 1, done: !1, late: !1 })
        }
      }),
        e
    }),
    f = {
      key: (e) => e.gate,
      columns: [{ id: `title`, label: `Goal`, value: (e) => e.title, width: `grow`, column: !0 }, {
        id: `when`,
        label: `When`,
        value: (e) => e.at,
        text: (e) => e.when,
        width: `fit`,
      }],
      facets: [{ id: `state`, label: `State`, values: (e) => [e.done ? `finished` : e.late ? `late` : `open`] }],
      groupings: [{ id: `when`, label: `When`, group: (e) => ({ key: e.group, title: e.group, rank: e.rank }) }],
    },
    v = O(k({ ...A, group: `when` })),
    y = D(() => p(c)?.bars.find((e) => !e.done) ?? null),
    x = D(() =>
      n.screen.phase === `FAILED` && !n.screen.data
        ? `The plan could not be read: ${n.screen.error}`
        : p(c)
        ? p(y)
          ? `Next, ${p(y).title}: ${B(p(y), p(c).today).replace(/^\w/, (e) => e.toLowerCase())}.`
          : p(l).length
          ? `No goal has a date or a forecast yet.`
          : `No goal is planned yet.`
        : `Reading the plan…`
    ),
    w = D(() => p(l).find((e) => e.gate === p(o).gate) ?? null),
    T = I(`MAP`)
  {
    let t = (e) => {
        var t = d(),
          n = g(t),
          a = (e) => {
            var t = U()
            S(`click`, t, () => r.go(`MAP`)), u(e, t)
          }
        i(n, (e) => {
          T && e(a)
        }), u(e, t)
      },
      s = D(() => n.screen.phase === `LOADING`)
    P(e, {
      name: `roadmap-screen`,
      title: `Plan`,
      get line() {
        return p(x)
      },
      get busy() {
        return p(s)
      },
      row: t,
      children: (e, t) => {
        var n = d(),
          r = g(n),
          s = (e) => {
            {
              let t = (e) => {
                  {
                    let t = D(() => p(o).gate ?? null)
                    M(e, {
                      quiet: !0,
                      slice: `goals`,
                      get items() {
                        return p(l)
                      },
                      get spec() {
                        return f
                      },
                      label: `Every goal, the dated ones first`,
                      get open() {
                        return p(t)
                      },
                      onopen: (e) => e !== p(o).gate && a.toggle(e),
                      onclose: () => p(o).close(),
                      mark: (e) => e.done ? `quiet` : e.late ? `silent` : `todo`,
                      nothing: `No goal matches`,
                      get view() {
                        return p(v)
                      },
                      set view(e) {
                        m(v, e, !0)
                      },
                    })
                  }
                },
                n = (e) => {
                  var t = d(),
                    n = g(t),
                    r = (e) => {
                      var t = W()
                      H(_(t), {
                        get screen() {
                          return p(o)
                        },
                        onclose: () => p(o).close(),
                      }),
                        b(t),
                        u(e, t)
                    }
                  i(n, (e) => {
                    p(w) && e(r)
                  }), u(e, t)
                },
                r = D(() => !!p(w)),
                s = D(() => p(w) ? `What's left on ${p(w).title}` : ``)
              F(e, {
                get open() {
                  return p(r)
                },
                get label() {
                  return p(s)
                },
                part: `plan`,
                list: t,
                detail: n,
                $$slots: { list: !0, detail: !0 },
              })
            }
          }
        i(r, (e) => {
          p(c) && p(l).length && e(s)
        }), u(e, n)
      },
      $$slots: { row: !0, default: !0 },
    })
  }
  t()
}
x([`click`])
export { ke as default }
