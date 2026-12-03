import {
  $ as e,
  _t as d,
  at as f,
  b as p,
  bt as m,
  Dt as t,
  dt as h,
  E as n,
  et as g,
  gt as _,
  ht as v,
  J as r,
  jt as y,
  K as i,
  M as a,
  N as o,
  nt as b,
  Ot as s,
  Q as c,
  rt as x,
  st as S,
  U as l,
  ut as C,
  vt as w,
  wt as T,
  X as u,
  xt as E,
} from "./runtime-Bi5JbOE1.js"
import { d as te, fi as D, Gt as ee } from "./core-DG5PlLrL.js"
var ne = e(`<line x1="0" stroke-width="1"></line><text text-anchor="end"> </text>`, 1),
  re = e(`<line class="track svelte-1nmp0yo" x1="0" stroke-width="1"></line><text class="count svelte-1nmp0yo" text-anchor="end"> </text>`, 1),
  ie = e(`<line stroke-width="1"></line><text> </text>`, 1),
  ae = e(`<path class="band svelte-1nmp0yo"></path>`),
  oe = e(
    `<line class="now path svelte-1nmp0yo" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"></line><circle class="milestone svelte-1nmp0yo" r="5" stroke-width="2"></circle>`,
    1,
  ),
  se = e(`<line class="edge svelte-1nmp0yo" y1="0" stroke-width="1"></line>`),
  ce = e(`<text class="pct svelte-1nmp0yo" font-size="16"> </text>`),
  le = e(`<line stroke-width="1.5"></line><circle class="dot svelte-1nmp0yo" r="3.5"></circle><!>`, 1),
  ue = e(
    `<svg aria-hidden="true" focusable="false" class="svelte-1nmp0yo"><defs><clipPath><rect x="0" y="0"></rect></clipPath></defs><!><!><!><g><!><!></g><g class="later svelte-1nmp0yo"><path class="line svelte-1nmp0yo" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></path></g><g><path class="area svelte-1nmp0yo"></path><path class="line svelte-1nmp0yo" fill="none" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></path></g><!><!></svg>`,
  ),
  O = c(
    `<div class="goal-chart svelte-1nmp0yo"><button class="all-metrics svelte-1nmp0yo" type="button" data-part="all-metrics">Every metric, large <span aria-hidden="true">↗</span></button> <button class="chart svelte-1nmp0yo" type="button"><span class="plot svelte-1nmp0yo"><span><!></span></span></button></div>`,
  )
function k(e, c) {
  let b = g()
  s(c, !0)
  let k = D(),
    { home: A, riverView: j, mark: M, wall: N, board: de, shell: fe } = k,
    P = T(() => A.view.board),
    F = T(() => j.view),
    I = T(() => M.view),
    pe = `chart-past-${b}`,
    L = E(1e3),
    R = E(void 0)
  h(() => {
    let e = f(R)
    if (!e) return
    let t = () => {
      let t = Number(/chart-units (\d+)/.exec(getComputedStyle(e).counterReset)?.[1] ?? 0)
      t > 0 && m(L, t, !0)
    }
    t()
    let n = new ResizeObserver(t)
    return n.observe(e), () => n.disconnect()
  })
  let z = () => typeof matchMedia == `function` && matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    B = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--motion-duration-swipe`)) || 460,
    V = (e) => 1 - (1 - e) ** 3,
    H = E(null),
    me = 0
  h(() => {
    if (!f(F).glide) return
    let e = S(() => f(L) ? f(P).riverAt(f(L), { span: f(F).span, start: null })?.start : null), t = me
    if (z() || !e || !t || Math.abs(e - t) < 1) return
    let n = performance.now(),
      r = B(),
      i = 0,
      a = (o) => {
        let s = Math.min(1, Math.max(0, (o - n) / r))
        m(H, t + (e - t) * V(s)), s < 1 ? i = requestAnimationFrame(a) : m(H, null)
      }
    return i = requestAnimationFrame(a), () => {
      cancelAnimationFrame(i), m(H, null)
    }
  })
  let U = T(() => f(L) > 0 ? f(P).riverAt(f(L), { span: f(F).span, start: f(H) ?? f(F).start }) : null)
  h(() => {
    f(U) && (me = f(U).start)
  })
  let he = T(() => {
      let e = f(P).goal, t = A.view
      return f(I).t === null || f(I).mark !== `THEN` || !e || t.reading || t.moment !== `PAST`
        ? null
        : { t: f(I).t, gate: e.gate, pct: e.pct, done: e.done, items: e.items }
    }),
    ge = T(() =>
      de.view.face === `CHART` && fe.view.screen === `HOME` && f(U) ? `${Math.floor((f(U).start - 864e5) / 36e5)}:${Math.ceil(f(U).end / 36e5)}` : ``
    )
  h(() => {
    let [e, t] = f(ge) ? f(ge).split(`:`).map((e) => Number(e) * 36e5) : [0, 0]
    A.sample(e, t)
  })
  let _e = new Map(), ve = E(0), ye = 0, be = !1
  h(() => {
    if (!A.view.sampled || z()) return
    let e = performance.now(),
      t = B(),
      n = 0,
      r = (i) => {
        m(ve, i, !0), i - e < t + 50 && (n = requestAnimationFrame(r))
      }
    return n = requestAnimationFrame(r), () => cancelAnimationFrame(n)
  })
  let xe = (e) => {
      if (z()) return 1
      let t = performance.now(), n = _e.get(e)
      return n === void 0 && (n = be ? t : -1 / 0, _e.set(e, n)), V(Math.min(1, Math.max(0, (t - n) / B())))
    },
    W = T(() => {
      f(ve)
      let e = A.view.sampled
      return be = e !== ye, ye = e, f(U) ? f(P).chart(f(U), 124, f(he), xe) : null
    }),
    G = E(null)
  h(() => {
    if (!f(I).gliding) return
    let e = S(() => f(U) && f(I).from !== null && `t` in f(I).from ? ee(f(U), f(I).from.t) : null), t = S(() => f(U)?.anchored ? f(U).today : null)
    if (z() || e === null || t === null || Math.abs(t - e) < 1) return
    let n = performance.now(),
      r = B(),
      i = 0,
      a = (o) => {
        let s = Math.min(1, Math.max(0, (o - n) / r))
        m(G, e + (t - e) * V(s)), s < 1 ? i = requestAnimationFrame(a) : m(G, null)
      }
    return i = requestAnimationFrame(a), () => {
      cancelAnimationFrame(i), m(G, null)
    }
  })
  let K = T(() => f(I).t),
    q = T(() =>
      !f(U) || !f(W)
        ? null
        : f(G) === null
        ? f(K) === null ? f(U).anchored ? f(W).end : null : f(W).at(f(K))
        : f(W).at(f(U).origin + (f(G) - f(U).lead) / Math.max(1e-12, f(U).k))
    ),
    J = T(() =>
      f(q)
        ? { x: f(q).x < 120 ? f(q).x + 7 : f(q).x - 7, anchor: f(q).x < 120 ? `start` : `end`, y: f(q).y - 9 < (f(W)?.top ?? 0) + 2 ? f(q).y + 20 : f(q).y - 9 }
        : null
    ),
    Se = T(() => (f(q)?.count ?? f(W)?.end.count ?? ``).replace(/ of \d+ items? closed$/, ` closed`))
  var Y = O(), Ce = v(Y), X = w(Ce, 2), Z = v(X), Q = v(Z)
  let $
  var we = v(Q),
    Te = (e) => {
      var t = ue(), s = v(t), c = v(s), p = d(c)
      y(s)
      var m = w(s)
      l(m, 19, () => f(W).values, (e) => e.says, (e, t, i) => {
        var s = ne(), c = _(s), l = w(c)
        let p
        var m = d(l, !0)
        C(() => {
          a(c, 0, o(f(t).y === f(W).bottom ? `track` : `grid`), `svelte-1nmp0yo`),
            n(c, `y1`, f(t).y),
            n(c, `x2`, f(W).width),
            n(c, `y2`, f(t).y),
            p = a(l, 0, `axis svelte-1nmp0yo`, null, p, { count: f(i) === f(W).values.length - 1 }),
            n(l, `x`, f(W).width - 2),
            n(l, `y`, f(t).y - 5),
            n(l, `font-size`, f(i) === f(W).values.length - 1 ? 13 : 12),
            r(m, f(i) === f(W).values.length - 1 ? `${f(t).says} · ${f(Se)}` : f(t).says)
        }), u(e, s)
      })
      var h = w(m),
        g = (e) => {
          var t = re(), i = _(t), a = w(i), o = d(a, !0)
          C(() => {
            n(i, `y1`, f(W).bottom),
              n(i, `x2`, f(W).width),
              n(i, `y2`, f(W).bottom),
              n(a, `x`, f(W).width),
              n(a, `y`, f(W).top - 8),
              n(a, `font-size`, 13),
              r(o, f(q)?.count ?? f(W).end.count)
          }), u(e, t)
        }
      i(h, (e) => {
        f(W).values.length || e(g)
      })
      var b = w(h)
      l(b, 17, () => f(W).times, (e) => e.kind, (e, t) => {
        var i = ie(), o = _(i)
        let s
        var c = w(o)
        let l
        var p = d(c, !0)
        C(() => {
          s = a(o, 0, `tick svelte-1nmp0yo`, null, s, { today: f(t).kind === `today` }),
            n(o, `x1`, f(t).x),
            n(o, `y1`, f(W).bottom),
            n(o, `x2`, f(t).x),
            n(o, `y2`, f(W).bottom + 5),
            l = a(c, 0, `axis svelte-1nmp0yo`, null, l, { today: f(t).kind === `today`, "ahead-words": f(t).kind === `expected` || f(t).kind === `likely` }),
            n(c, `x`, f(t).lx),
            n(c, `y`, f(W).axisY),
            n(c, `font-size`, 12),
            r(p, f(t).says)
        }), u(e, i)
      })
      var x = w(b)
      let S
      var T = v(x),
        E = (e) => {
          var t = ae()
          C(() => n(t, `d`, f(W).band)), u(e, t)
        }
      i(T, (e) => {
        f(W).band && e(E)
      })
      var ee = w(T),
        te = (e) => {
          var t = oe(), r = _(t), i = w(r)
          C(() => {
            n(r, `x1`, f(W).path.x1),
              n(r, `y1`, f(W).path.y1),
              n(r, `x2`, f(W).path.x2),
              n(r, `y2`, f(W).path.y2),
              n(i, `cx`, f(W).path.x2),
              n(i, `cy`, f(W).path.y2)
          }), u(e, t)
        }
      i(ee, (e) => {
        f(W).path && e(te)
      }), y(x)
      var D = w(x), O = d(D), k = w(D), A = v(k), j = w(A)
      y(k)
      var M = w(k),
        N = (e) => {
          var t = se()
          C(() => {
            n(t, `x1`, f(U).today), n(t, `x2`, f(U).today), n(t, `y2`, f(W).bottom)
          }), u(e, t)
        }
      i(M, (e) => {
        f(U).anchored && f(K) === null && f(G) === null || e(N)
      })
      var de = w(M),
        fe = (e) => {
          var t = le(), o = _(t)
          let s
          var c = w(o),
            l = w(c),
            p = (e) => {
              var t = ce(), i = d(t)
              C(() => {
                n(t, `x`, f(J).x), n(t, `y`, f(J).y), n(t, `text-anchor`, f(J).anchor), r(i, `${f(q).pct ?? ``}%`)
              }), u(e, t)
            }
          i(l, (e) => {
            f(J) && e(p)
          }),
            C(() => {
              s = a(o, 0, `now mark svelte-1nmp0yo`, null, s, { held: f(I).mark === `DRAG` }),
                n(o, `x1`, f(q).x),
                n(o, `y1`, f(W).top - 10),
                n(o, `x2`, f(q).x),
                n(o, `y2`, f(W).bottom + 4),
                n(c, `cx`, f(q).x),
                n(c, `cy`, f(q).y)
            }),
            u(e, t)
        }
      i(de, (e) => {
        f(q) && e(fe)
      }),
        y(t),
        C(() => {
          n(t, `viewBox`, `0 0 ${f(W).width ?? ``} ${f(W).height ?? ``}`),
            n(c, `id`, pe),
            n(p, `width`, f(q) ? f(q).x : f(W).width),
            n(p, `height`, f(W).height),
            S = a(x, 0, `ahead svelte-1nmp0yo`, null, S, { away: f(K) !== null }),
            n(O, `d`, f(W).line),
            n(k, `clip-path`, `url(#${pe})`),
            n(A, `d`, f(W).area),
            n(j, `d`, f(W).line)
        }),
        u(e, t)
    }
  i(we, (e) => {
    f(W) && f(U) && e(Te)
  }),
    y(Q),
    y(Z),
    p(Z, (e) => m(R, e), () => f(R)),
    y(X),
    y(Y),
    C(() => {
      n(X, `aria-label`, `${f(W)?.says ?? `The goal over time.`} Back to the ring.`), $ = a(Q, 1, `box svelte-1nmp0yo`, null, $, { then: f(K) !== null })
    }),
    x(`click`, Ce, () => te(k)),
    x(`click`, X, () => N.unflip()),
    u(e, Y),
    t()
}
b([`click`])
export { k as default }
