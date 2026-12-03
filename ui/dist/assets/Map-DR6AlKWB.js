import {
  $ as e,
  _t as p,
  at as m,
  b as h,
  bt as g,
  Dt as t,
  E as n,
  F as r,
  gt as _,
  h as v,
  ht as y,
  J as i,
  j as b,
  jt as x,
  K as a,
  M as o,
  nt as S,
  Ot as s,
  Q as c,
  rt as C,
  U as l,
  ut as w,
  vt as T,
  W as u,
  wt as E,
  X as d,
  x as D,
  xt as O,
  Z as f,
} from "./runtime-Bi5JbOE1.js"
import { fi as k, g as A } from "./core-DG5PlLrL.js"
import { t as j } from "./Segmented-OIqLjJzs.js"
import M from "./ProjectMap-Boqkx_VC.js"
var N = e(`<text class="sub svelte-wun8ex"> </text>`),
  P = e(`<text><title> </title> </text><!>`, 1),
  F = e(`<line class="grid svelte-wun8ex"></line><text class="tick svelte-wun8ex"> </text>`, 1),
  I = e(`<path class="halo svelte-wun8ex"></path>`),
  L = e(`<path></path>`),
  R = e(`<line class="now svelte-wun8ex"></line>`),
  z = e(`<circle class="ring svelte-wun8ex"></circle>`),
  B = e(`<g role="button" tabindex="0"><circle class="hit svelte-wun8ex"></circle><circle></circle><!></g>`),
  V = e(`<g><title> </title><rect class="pill svelte-wun8ex" height="18" rx="9"></rect><text class="count svelte-wun8ex" text-anchor="middle"> </text></g>`),
  H = e(`<g><title> </title><circle></circle></g>`),
  U = e(`<text class="label svelte-wun8ex" aria-hidden="true"> </text>`),
  ee = e(`<!><!>`, 1),
  te = c(
    `<div class="graph svelte-wun8ex" role="region" tabindex="0"><div class="wrap svelte-wun8ex"><div class="names svelte-wun8ex"><svg aria-hidden="true" class="svelte-wun8ex"><rect class="names-bg svelte-wun8ex" x="0" y="0"></rect><!></svg></div> <svg role="group" class="svelte-wun8ex"><defs><marker id="mg-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 z" class="head svelte-wun8ex"></path></marker></defs><!><!><!><!><!></svg></div></div>`,
  )
function W(e, r) {
  s(r, !0)
  let c = v(r, `picked`, 3, null),
    h = O(0),
    S = E(() => r.draw(m(h) || 1180)),
    k = (e, t) => {
      ;(e.key === `Enter` || e.key === ` `) && (e.preventDefault(), r.onpick?.(t))
    }
  var A = te(), j = y(A)
  let M
  var W = y(j)
  let G
  var K = y(W), q = y(K), J = T(q)
  l(J, 17, () => m(S).lanes, (e) => e.id, (e, t) => {
    var r = P(), s = _(r)
    n(s, `x`, 8)
    var c = y(s), l = p(c, !0), u = T(c, 1, !0)
    x(s)
    var f = T(s),
      h = (e) => {
        var r = N()
        n(r, `x`, 8)
        var a = p(r, !0)
        w(() => {
          n(r, `y`, m(t).y + 16), i(a, m(t).sub)
        }), d(e, r)
      }
    a(f, (e) => {
      m(t).sub && e(h)
    }),
      w(() => {
        o(s, 0, `lane k-${m(t).colour ?? ``}`, `svelte-wun8ex`), n(s, `data-lane`, m(t).id), n(s, `y`, m(t).y + 4), i(l, m(t).full), i(u, m(t).label)
      }),
      d(e, r)
  }),
    x(K),
    x(W)
  var Y = T(W, 2), X = T(y(Y))
  l(X, 17, () => m(S).ticks, u, (e, t) => {
    var r = F(), a = _(r), o = T(a), s = p(o, !0)
    w(() => {
      n(a, `x1`, m(t).x),
        n(a, `x2`, m(t).x),
        n(a, `y1`, m(S).top + 6),
        n(a, `y2`, m(S).bottom),
        n(o, `x`, m(t).x + 3),
        n(o, `y`, m(S).top - 6),
        i(s, m(t).label)
    }), d(e, r)
  })
  var Z = T(X)
  l(Z, 17, () => m(S).paths, u, (e, t) => {
    var r = f(),
      i = _(r),
      o = (e) => {
        var r = I()
        w(() => n(r, `d`, m(t).d)), d(e, r)
      }
    a(i, (e) => {
      m(t).colour === `trunk` && m(t).kind === `line` && e(o)
    }), d(e, r)
  })
  var Q = T(Z)
  l(Q, 17, () => m(S).paths, u, (e, t) => {
    var r = L()
    w(() => {
      o(r, 0, `link ${m(t).kind ?? ``} k-${m(t).colour ?? ``}`, `svelte-wun8ex`),
        n(r, `data-colour`, m(t).colour),
        n(r, `d`, m(t).d),
        n(r, `marker-end`, m(t).kind === `arrow` ? `url(#mg-arrow)` : void 0)
    }), d(e, r)
  })
  var $ = T(Q),
    ne = (e) => {
      var t = R()
      w(() => {
        n(t, `x1`, m(S).now), n(t, `x2`, m(S).now), n(t, `y1`, m(S).top + 6), n(t, `y2`, m(S).bottom)
      }), d(e, t)
    }
  a($, (e) => {
    m(S).now !== null && e(ne)
  })
  var re = T($)
  l(re, 17, () => m(S).stops, (e) => e.id, (e, t) => {
    var s = ee(),
      l = _(s),
      u = (e) => {
        var i = B()
        let s
        var l = y(i)
        n(l, `r`, 12)
        var u = T(l)
        let f
        n(u, `r`, 4)
        var p = T(u),
          h = (e) => {
            var r = z()
            n(r, `r`, 7),
              w(() => {
                n(r, `cx`, m(t).x), n(r, `cy`, m(t).y)
              }),
              d(e, r)
          }
        a(p, (e) => {
          c() === m(t).id && e(h)
        }),
          x(i),
          w(() => {
            s = o(i, 0, `stop pick k-${m(t).colour ?? ``}`, `svelte-wun8ex`, s, { picked: c() === m(t).id }),
              n(i, `aria-label`, m(t).says),
              n(i, `aria-pressed`, c() === m(t).id),
              n(l, `cx`, m(t).x),
              n(l, `cy`, m(t).y),
              f = o(u, 0, `dot ${m(t).kind ?? ``}`, `svelte-wun8ex`, f, { done: m(t).done }),
              n(u, `cx`, m(t).x),
              n(u, `cy`, m(t).y)
          }),
          C(`click`, i, () => r.onpick(m(t).id)),
          C(`keydown`, i, (e) => k(e, m(t).id)),
          d(e, i)
      },
      f = (e) => {
        let r = E(() => m(t).span ?? 0)
        var a = V(), s = y(a), c = p(s, !0), l = T(s), u = T(l), f = p(u, !0)
        x(a),
          w(() => {
            o(a, 0, `stop fold k-${m(t).colour ?? ``}`, `svelte-wun8ex`),
              n(a, `data-fold`, m(t).id),
              i(c, m(t).says),
              n(l, `x`, m(t).x - m(r) / 2),
              n(l, `y`, m(t).y - 9),
              n(l, `width`, m(r)),
              n(u, `x`, m(t).x),
              n(u, `y`, m(t).y + 4),
              i(f, m(t).text)
          }),
          d(e, a)
      },
      h = (e) => {
        var r = H(), a = y(r), s = p(a, !0), c = T(a)
        let l
        x(r),
          w(() => {
            o(r, 0, `stop k-${m(t).colour ?? ``}`, `svelte-wun8ex`),
              i(s, m(t).says),
              l = o(c, 0, `dot ${m(t).kind ?? ``}`, `svelte-wun8ex`, l, { done: m(t).done }),
              n(c, `cx`, m(t).x),
              n(c, `cy`, m(t).y),
              n(c, `r`, m(t).kind === `gate` ? 6 : 4)
          }),
          d(e, r)
      }
    a(l, (e) => {
      m(t).pick && r.onpick ? e(u) : m(t).kind === `fold` ? e(f, 1) : e(h, -1)
    })
    var g = T(l),
      v = (e) => {
        var r = U(), a = p(r, !0)
        w(() => {
          n(r, `x`, m(t).x - 4), n(r, `y`, m(t).y + 16), i(a, m(t).text)
        }), d(e, r)
      }
    a(g, (e) => {
      m(t).text && m(t).kind !== `fold` && e(v)
    }), d(e, s)
  }),
    x(Y),
    x(j),
    x(A),
    w(() => {
      n(A, `aria-label`, r.title),
        M = b(j, ``, M, { width: `${m(S).width ?? ``}px` }),
        G = b(W, ``, G, { width: `${m(S).left ?? ``}px` }),
        n(K, `width`, m(S).left),
        n(K, `height`, m(S).height),
        n(K, `viewBox`, `0 0 ${m(S).left ?? ``} ${m(S).height ?? ``}`),
        n(q, `width`, m(S).left),
        n(q, `height`, m(S).height),
        n(Y, `width`, m(S).width),
        n(Y, `height`, m(S).height),
        n(Y, `viewBox`, `0 0 ${m(S).width ?? ``} ${m(S).height ?? ``}`),
        n(Y, `aria-label`, r.title)
    }),
    D(A, `clientWidth`, (e) => g(h, e)),
    d(e, A),
    t()
}
S([`click`, `keydown`])
var G = c(`<p class="caption error svelte-192o0ro"> </p>`),
  K = c(`<p class="caption svelte-192o0ro"> </p>`),
  q = c(`<section class="deps svelte-192o0ro" aria-label="Item dependencies"><!> <p class="caption why svelte-192o0ro"> </p></section>`),
  J = c(`<p class="caption why svelte-192o0ro">Today is the accent line; left of it is what happened, drawn solid, right of it the plan, dashed, and each goal's
        forecast as a band that widens from its even-odds date to its 95 % date. The lanes are the moments (releases,
        deadlines, checkpoints, meetings), the goals with the features and bugs that landed on them, the lines of work with
        their commits, and the signals (decisions, failed checks, silent workers). Zoom with the wheel, a pinch or + and -,
        drag to move, 0 to fit everything; far away items are counted by month, closer by day, near each one is a dot.
        Point at anything for what it is; click to open it, and click a moment in the past to see the project as it was then.</p>`),
  Y = c(
    `<section class="map svelte-192o0ro" aria-labelledby="screen-h" data-part="map-page"><h2 id="screen-h">Map</h2> <div class="wall svelte-192o0ro"><p class="date svelte-192o0ro"> </p> <p class="title svelte-192o0ro" aria-hidden="true">Map</p> <p class="caption svelte-192o0ro" data-part="purpose">The whole project in time: what happened left of today, what is planned right of it. Open anything by clicking it.</p> <div class="which svelte-192o0ro"><!></div></div> <!> <div class="how-box svelte-192o0ro"><button type="button" class="how svelte-192o0ro">How to read this</button> <!></div></section>`,
  )
function X(e, o) {
  s(o, !0)
  let { home: c } = k(), l = O(!1), u = O(void 0), f = E(() => o.screen.view), _ = E(() => m(f).which === `deps`)
  var v = Y(), b = T(y(v), 2), S = y(b), D = p(S, !0), N = T(S, 6), P = y(N)
  {
    let e = E(() => m(_) ? `deps` : `lines`)
    j(P, {
      label: `What the map shows`,
      options: [{ value: `lines`, label: `In time` }, { value: `deps`, label: `Which items wait for others` }],
      get value() {
        return m(e)
      },
      onchange: (e) => o.screen.show(e),
    })
  }
  x(N), x(b)
  var F = T(b, 2),
    I = (e) => {
      var t = q(),
        n = y(t),
        r = (e) => {
          W(e, {
            get title() {
              return m(f).graph.title
            },
            get draw() {
              return m(f).draw
            },
            get picked() {
              return m(f).picked
            },
          })
        },
        o = (e) => {
          var t = G(), n = p(t)
          w(() => i(n, `The dependencies could not be read: ${m(f).error ?? ``}`)), d(e, t)
        },
        s = (e) => {
          var t = K(), n = p(t, !0)
          w(() => i(n, m(f).ready ? `No item waits for another.` : `Reading the dependencies…`)), d(e, t)
        }
      a(n, (e) => {
        m(f).graph && m(f).graph.stops.length ? e(r) : m(f).phase === `FAILED` ? e(o, 1) : e(s, -1)
      })
      var c = T(n, 2), l = p(c)
      x(t), w(() => i(l, `${m(f).reading.lead ?? ``} ${m(f).reading.rest ?? ``}`)), d(e, t)
    },
    L = (e) => {
      M(e, { form: `full` })
    }
  a(F, (e) => {
    m(_) ? e(I) : e(L, -1)
  })
  var R = T(F, 2), z = y(R)
  h(z, (e) => g(u, e), () => m(u))
  var B = T(z, 2),
    V = (e) => {
      var t = J()
      d(e, t)
    }
  a(B, (e) => {
    m(l) && e(V)
  }),
    x(R),
    r(R, (e, t) => A?.(e, t), () => ({ open: m(l), close: () => g(l, !1), trigger: () => m(u) })),
    x(v),
    w(() => {
      i(D, c.view.dateLine), n(z, `aria-expanded`, m(l))
    }),
    C(`click`, z, () => g(l, !m(l))),
    d(e, v),
    t()
}
S([`click`])
export { X as default }
