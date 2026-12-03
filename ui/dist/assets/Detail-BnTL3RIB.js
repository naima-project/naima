import {
  _t as d,
  at as f,
  bt as p,
  Dt as e,
  E as t,
  gt as m,
  ht as h,
  J as n,
  jt as g,
  K as r,
  Mt as i,
  nt as _,
  Ot as a,
  Q as o,
  rt as v,
  U as s,
  ut as y,
  vt as b,
  W as c,
  wt as x,
  X as l,
  xt as S,
  yt as C,
  Z as u,
} from "./runtime-Bi5JbOE1.js"
import { fi as T, Lr as w, p as E } from "./core-DG5PlLrL.js"
import { o as D, s as O } from "./small-ClOYY9KA.js"
import { a as k, i as A, t as j } from "./small-lists-DmuILTWf.js"
var M = {
  bugs: `Bugs`,
  features: `Features`,
  todos: `Tasks`,
  requirements: `Requirements`,
  discussions: `Discussions`,
  epics: `Epics`,
  tests: `Tests`,
  properties: `Properties`,
  specifications: `Specifications`,
}
function N(e, t = 72) {
  let n = e.replace(/\s+/g, ` `).trim()
  if (n.length <= t) return n
  let r = n.slice(0, t - 1), i = r.lastIndexOf(` `)
  return `${(i > t / 2 ? r.slice(0, i) : r).replace(/[\s,;:.\-–—]+$/, ``)}…`
}
function P(e) {
  let t = e.map((e, t) => {
      let n = e.ref.split(`/`)[0] ?? `items`
      return {
        key: e.ref,
        text: N(e.title),
        full: e.title,
        at: t + 1,
        kind: n,
        kindTitle: M[n] ?? n,
        goal: e.gate,
        goalTitle: e.goalTitle || e.gate || `Other`,
        goalRank: 0,
        rank: 0,
        mark: `todo`,
      }
    }),
    n = [...new Set(t.map((e) => e.goal))],
    r = [...new Set(t.map((e) => e.kind))]
  return t.map((e, t) => ({ r: { ...e, rank: r.indexOf(e.kind), goalRank: n.indexOf(e.goal) }, i: t })).sort((e, t) =>
    r.indexOf(e.r.kind) - r.indexOf(t.r.kind) || e.i - t.i
  ).map((e) => e.r)
}
function F() {
  return {
    key: (e) => e.key,
    columns: [{ id: `text`, label: `What`, value: (e) => e.text, width: `grow`, column: !0 }, {
      id: `order`,
      label: `Order`,
      value: (e) => e.at,
      text: (e) => String(e.at),
      width: `narrow`,
      column: !0,
    }, { id: `kind`, label: `Kind`, value: (e) => e.kindTitle, width: `fit`, optional: !0 }],
    facets: [{ id: `kind`, label: `Kind`, values: (e) => [e.kindTitle] }, { id: `goal`, label: `Goal`, values: (e) => [e.goal || `none`] }],
    groupings: [
      {
        id: `goal-kind`,
        label: `Goal, then kind`,
        group: (e) => ({ key: `${e.goal}/${e.kind}`, title: e.kindTitle, rank: e.rank, chapter: { key: e.goal, title: e.goalTitle, rank: e.goalRank } }),
      },
      { id: `kind`, label: `Kind`, group: (e) => ({ key: e.kind, title: e.kindTitle, rank: e.rank }) },
      { id: `goal`, label: `Goal`, group: (e) => ({ key: e.goal, title: e.goalTitle, rank: e.goalRank }) },
    ],
  }
}
var I = o(`<div class="whole svelte-1s9htf1" data-part="unlock-first"><!></div>`),
  L = o(`<button class="all svelte-1s9htf1" type="button" data-part="unlock-all"> </button>`),
  R = o(`<div class="whole svelte-1s9htf1" data-part="unlock-list"><!></div>`),
  z = o(`<div class="unlock svelte-1s9htf1" data-part="unlocks"><p class="head svelte-1s9htf1" data-part="unlock-count"> </p> <!> <!> <!></div>`),
  B = o(`<p class="head svelte-1s9htf1" data-part="unlocks">Nothing is left to close before it.</p>`)
function V(i, o) {
  a(o, !0)
  let { work: s, items: c } = T(),
    _ = x(() => P(o.set)),
    D = F(),
    O = x(() => [...f(_)].sort((e, t) => e.at - t.at).slice(0, 5)),
    k = x(() => new Map(f(_).map((e) => [e.key, e.full]))),
    A = S(!1),
    j = S(C(w))
  function M(e) {
    let t = e.target?.closest?.(`.cell.title`), n = t?.closest(`[data-key]`)?.getAttribute(`data-key`)
    t && n && !t.getAttribute(`title`) && t.setAttribute(`title`, f(k).get(n) ?? ``)
  }
  var N = u(),
    V = m(N),
    H = (e) => {
      var i = z(),
        a = h(i),
        o = d(a),
        u = b(a, 2),
        m = (e) => {
          var t = I(), n = h(t)
          E(n, {
            quiet: !0,
            compact: !0,
            slice: `to close first`,
            get items() {
              return f(O)
            },
            get spec() {
              return D
            },
            get label() {
              return `The first ${f(O).length ?? ``} to close to unlock the goal`
            },
            onopen: (e) => c.show(e),
            mark: (e) => e.mark,
            nothing: `Nothing matches`,
            get view() {
              return f(j)
            },
            set view(e) {
              p(j, e, !0)
            },
          }),
            g(t),
            v(`mouseover`, t, M),
            v(`focusin`, t, M),
            l(e, t)
        }
      r(u, (e) => {
        f(A) || e(m)
      })
      var x = b(u, 2),
        S = (e) => {
          var r = L(), i = d(r, !0)
          y(() => {
            t(r, `aria-expanded`, f(A)), n(i, f(A) ? `fewer` : `all ${f(_).length}`)
          }),
            v(`click`, r, () => p(A, !f(A))),
            l(e, r)
        }
      r(x, (e) => {
        f(_).length > f(O).length && e(S)
      })
      var C = b(x, 2),
        w = (e) => {
          var t = R(), n = h(t)
          E(n, {
            quiet: !0,
            slice: `to close`,
            get items() {
              return f(_)
            },
            get spec() {
              return D
            },
            get label() {
              return `What must close to unlock the goal, ${f(_).length ?? ``} in all`
            },
            onopen: (e) => c.show(e),
            mark: (e) => e.mark,
            nothing: `Nothing matches`,
            get view() {
              return s.views.unlock
            },
            set view(e) {
              s.views.unlock = e
            },
            get saved() {
              return s.saved.unlock.saved
            },
            set saved(e) {
              s.saved.unlock.saved = e
            },
          }),
            g(t),
            v(`mouseover`, t, M),
            v(`focusin`, t, M),
            l(e, t)
        }
      r(C, (e) => {
        f(A) && e(w)
      }),
        g(i),
        y(() => n(o, `${f(_).length === 1 ? `1 item` : `${f(_).length} items`} to close, in this order:`)),
        l(e, i)
    },
    U = (e) => {
      var t = B()
      l(e, t)
    }
  r(V, (e) => {
    f(_).length ? e(H) : e(U, -1)
  }),
    l(i, N),
    e()
}
_([`mouseover`, `focusin`, `click`])
var H = o(`<p class="line svelte-yc7o2"> </p>`),
  U = o(
    `<div class="pace svelte-yc7o2"><svg viewBox="0 0 100 24" preserveAspectRatio="none" role="img" focusable="false" class="svelte-yc7o2"><polyline fill="none" stroke-width="1.5" vector-effect="non-scaling-stroke" class="svelte-yc7o2"></polyline></svg> <p class="line svelte-yc7o2"> </p></div>`,
  ),
  ee = o(`<p class="line svelte-yc7o2">No item of this goal is in an agent's hands.</p>`),
  W = o(`<p class="sub svelte-yc7o2"> </p>`),
  te = o(`<p class="line strong svelte-yc7o2"><span class="dot svelte-yc7o2" aria-hidden="true"></span> </p> <!> <!>`, 1),
  ne = o(`<p class="line svelte-yc7o2">That agent is no longer at work.</p>`),
  re = o(`<p class="sub svelte-yc7o2" data-part="goal-waits"> </p>`),
  ie = o(`<span data-part="goal-own-none">none</span>`),
  G = o(`<span aria-hidden="true">·</span><span> </span>`, 1),
  K = o(
    `<button class="who svelte-yc7o2" type="button" data-part="goal-bugs"> </button> <span aria-hidden="true">·</span> <button class="who svelte-yc7o2" type="button" data-part="goal-features"> </button> <!>`,
    1,
  ),
  q = o(`<p class="sub svelte-yc7o2" data-part="goal-arrives"> </p>`),
  J = o(
    `<p class="line strong svelte-yc7o2"> </p> <p class="sub svelte-yc7o2"> </p> <!> <p class="sub of svelte-yc7o2" data-part="goal-own"><span>Its own items:</span> <!> <span aria-hidden="true">·</span> <button class="who svelte-yc7o2" type="button" data-part="goal-work">the work order</button></p> <!> <!>`,
    1,
  ),
  ae = o(`<p class="line strong svelte-yc7o2"> </p> <p class="sub svelte-yc7o2"> </p> <!>`, 1),
  oe = o(`<p class="line svelte-yc7o2">That is no longer ahead.</p>`),
  se = o(
    `<div class="detail svelte-yc7o2"><!> <p class="sub close svelte-yc7o2"><button class="who svelte-yc7o2" type="button" data-part="detail-close" aria-label="Close this detail">Close</button></p></div>`,
  )
function Y(o, _) {
  a(_, !0)
  let M = (e, t = i) => {
      {
        let n = x(() => f(L).unlocks(t()))
        V(e, {
          get set() {
            return f(n)
          },
        })
      }
    },
    { home: N, wall: P, decide: F, stage: I } = T(),
    L = x(() => N.view.board.details),
    R = S(C(w)),
    z = S(C(w)),
    B = S(C(w)),
    Y = x(() => _.key.replace(/^river~/, ``)),
    X = x(() => {
      if (_.kind !== `PACE`) return null
      let e = f(L).pace(), t = e.days.length, n = Math.max(1, ...e.days), r = e.days.map((e, r) => [t > 1 ? r / (t - 1) * 100 : 50, 22 - e / n * 20])
      return { says: e.says, line: r.map(([e, t]) => `${e},${t}`).join(` `), last: r.at(-1) ?? null }
    })
  var Z = se(),
    Q = h(Z),
    ce = (e) => {
      var t = H(), r = d(t, !0)
      y((e) => n(r, e), [() => f(L).count()]), l(e, t)
    },
    le = (e) => {
      var t = H(), r = d(t, !0)
      y((e) => n(r, e), [() => f(L).date()]), l(e, t)
    },
    ue = (e) => {
      var r = U(), i = h(r), a = d(i), o = b(i, 2), s = d(o, !0)
      g(r),
        y(() => {
          t(i, `aria-label`, f(X).says), t(a, `points`, f(X).line), n(s, f(X).says)
        }),
        l(e, r)
    },
    de = (e) => {
      let t = x(() => f(L).hands())
      var n = u(),
        i = m(n),
        a = (e) => {
          let n = x(() => A(f(t)))
          {
            let t = x(() => D(`Agent`))
            E(e, {
              quiet: !0,
              compact: !0,
              slice: `in agents' hands`,
              get items() {
                return f(n)
              },
              get spec() {
                return f(t)
              },
              label: `The agents that hold this goal`,
              mark: (e) => e.mark,
              onopen: (e) => P.show(`AGENT`, e),
              get view() {
                return f(R)
              },
              set view(e) {
                p(R, e, !0)
              },
            })
          }
        },
        o = (e) => {
          var t = ee()
          l(e, t)
        }
      r(i, (e) => {
        f(t).length ? e(a) : e(o, -1)
      }), l(e, n)
    },
    $ = (e) => {
      let t = x(() => N.view.board.agents.dots),
        n = x(() =>
          j(
            f(t).flatMap((e) => {
              let t = f(L).agent(e.key)
              return t ? [{ key: e.key, says: t.says, here: e.here }] : []
            }),
          )
        )
      {
        let t = x(() => D(`Agent`))
        E(e, {
          quiet: !0,
          compact: !0,
          slice: `agents at work`,
          get items() {
            return f(n)
          },
          get spec() {
            return f(t)
          },
          label: `Every agent at work`,
          mark: (e) => e.mark,
          onopen: (e) => P.show(`AGENT`, e),
          get view() {
            return f(z)
          },
          set view(e) {
            p(z, e, !0)
          },
        })
      }
    },
    fe = (e) => {
      let t = x(() => f(L).agent(f(Y)))
      var i = u(),
        a = m(i),
        o = (e) => {
          var i = te(), a = m(i), o = b(h(a), 1, !0)
          g(a)
          var u = b(a, 2),
            p = (e) => {
              var r = W(), i = d(r)
              y(() => n(i, `Now: ${f(t).step ?? ``}`)), l(e, r)
            }
          r(u, (e) => {
            f(t).step && e(p)
          })
          var _ = b(u, 2)
          s(_, 17, () => f(t).items.slice(0, 3), c, (e, t) => {
            var r = W(), i = d(r, !0)
            y(() => n(i, f(t))), l(e, r)
          }),
            y(() => n(o, f(t).says)),
            l(e, i)
        },
        p = (e) => {
          var t = ne()
          l(e, t)
        }
      r(a, (e) => {
        f(t) ? e(o) : e(p, -1)
      }), l(e, i)
    },
    pe = (e) => {
      let t = x(() => k(f(L).needs()))
      {
        let n = x(() => D(`What`))
        E(e, {
          quiet: !0,
          compact: !0,
          slice: `needs you`,
          get items() {
            return f(t)
          },
          get spec() {
            return f(n)
          },
          label: `What needs the owner`,
          mark: (e) => e.mark,
          onopen: (e) => {
            let n = O(f(t), e)
            n === `waiting` ? P.waiting(e) : n === `decide` && F.start()
          },
          get view() {
            return f(B)
          },
          set view(e) {
            p(B, e, !0)
          },
        })
      }
    },
    me = (e) => {
      let t = x(() => f(L).goal(_.key))
      var i = u(),
        a = m(i),
        o = (e) => {
          var i = J(),
            a = m(i),
            o = d(a, !0),
            s = b(a, 2),
            c = d(s, !0),
            u = b(s, 2),
            p = (e) => {
              var r = re(), i = d(r, !0)
              y(() => n(i, f(t).waits)), l(e, r)
            }
          r(u, (e) => {
            f(t).waits && e(p)
          })
          var x = b(u, 2),
            S = b(h(x), 2),
            C = (e) => {
              var t = ie()
              l(e, t)
            },
            w = (e) => {
              var i = K(),
                a = m(i),
                o = d(a),
                s = b(a, 4),
                c = d(s),
                u = b(s, 2),
                p = (e) => {
                  var r = G(), i = b(m(r)), a = d(i)
                  y(() => n(a, `${f(t).others ?? ``} other`)), l(e, r)
                }
              r(u, (e) => {
                f(t).others && e(p)
              }),
                y(() => {
                  n(o, `${f(t).bugs ?? ``} ${f(t).bugs === 1 ? `bug` : `bugs`}`), n(c, `${f(t).features ?? ``} ${f(t).features === 1 ? `feature` : `features`}`)
                }),
                v(`click`, a, () => I.work(_.key, [`bugs`])),
                v(`click`, s, () => I.work(_.key, [`features`])),
                l(e, i)
            }
          r(S, (e) => {
            f(t).own === 0 ? e(C) : e(w, -1)
          })
          var T = b(S, 4)
          g(x)
          var E = b(x, 2),
            D = (e) => {
              var r = q(), i = d(r, !0)
              y(() => n(i, f(t).arrives)), l(e, r)
            }
          r(E, (e) => {
            f(t).arrives && e(D)
          })
          var O = b(E, 2)
          M(O, () => _.key),
            y(() => {
              n(o, f(t).title), n(c, f(t).says)
            }),
            v(`click`, T, () => I.work(_.key)),
            l(e, i)
        }
      r(a, (e) => {
        f(t) && e(o)
      }), l(e, i)
    },
    he = (e) => {
      let t = x(() => f(L).ahead(_.key))
      var i = u(),
        a = m(i),
        o = (e) => {
          var r = ae(), i = m(r), a = d(i, !0), o = b(i, 2), s = d(o, !0), c = b(o, 2)
          M(c, () => _.key),
            y(() => {
              n(a, f(t).title), n(s, f(t).says)
            }),
            l(e, r)
        },
        s = (e) => {
          var t = oe()
          l(e, t)
        }
      r(a, (e) => {
        f(t) ? e(o) : e(s, -1)
      }), l(e, i)
    }
  r(Q, (e) => {
    _.kind === `COUNT`
      ? e(ce)
      : _.kind === `DATE`
      ? e(le, 1)
      : _.kind === `PACE` && f(X)
      ? e(ue, 2)
      : _.kind === `HANDS`
      ? e(de, 3)
      : _.kind === `AGENT` && f(Y) === ``
      ? e($, 4)
      : _.kind === `AGENT`
      ? e(fe, 5)
      : _.kind === `NEEDS`
      ? e(pe, 6)
      : _.kind === `GOAL`
      ? e(me, 7)
      : _.kind === `AHEAD` && e(he, 8)
  })
  var ge = b(Q, 2), _e = d(ge)
  g(Z), y(() => t(Z, `data-detail`, _.kind)), v(`click`, _e, () => P.hide()), l(o, Z), e()
}
_([`click`])
export { Y as default }
