import {
  $ as e,
  _t as m,
  At as t,
  at as h,
  b as g,
  bt as _,
  Dt as n,
  dt as v,
  E as r,
  gt as y,
  h as b,
  ht as x,
  it as S,
  J as i,
  j as C,
  jt as w,
  K as a,
  M as o,
  N as s,
  nt as T,
  Ot as c,
  ot as E,
  Q as l,
  rt as D,
  st as O,
  tt as k,
  U as u,
  ut as A,
  vt as j,
  W as d,
  wt as M,
  X as f,
  x as N,
  xt as P,
  yt as F,
  Z as p,
} from "./runtime-Bi5JbOE1.js"
import { f as L, fi as ee, k as te, Lr as I, p as R, z } from "./core-DG5PlLrL.js"
import { t as B } from "./Segmented-OIqLjJzs.js"
import { t as V } from "./ZoomControls-BS2ADYJo.js"
import { t as H } from "./ZoomAxis-DM09NcEG.js"
import { t as U } from "./Wall-ouPRVYgw.js"
import { a as W, o as ne } from "./small-ClOYY9KA.js"
var G = e(`<path class="carry svelte-r5f2b"></path>`),
  K = e(`<path class="series svelte-r5f2b"></path>`),
  q = e(`<circle class="pt end svelte-r5f2b" r="1.75"></circle>`),
  J = e(`<line class="cursor svelte-r5f2b"></line>`),
  Y = e(`<svg aria-hidden="true" focusable="false" class="svelte-r5f2b"><!><!><!><!></svg>`),
  X = e(`<text class="ylab svelte-r5f2b" text-anchor="end"> </text>`),
  re = e(`<circle class="pt end svelte-r5f2b" r="2.25"></circle>`),
  ie = l(`<div class="zbar svelte-r5f2b"><!></div>`),
  ae = e(`<line class="grid svelte-r5f2b"></line><text class="ylab svelte-r5f2b" text-anchor="end"> </text>`, 1),
  oe = e(`<line class="axis svelte-r5f2b"></line>`),
  se = e(`<rect class="band svelte-r5f2b"></rect>`),
  ce = e(`<line class="bound svelte-r5f2b"></line><text class="blab svelte-r5f2b" text-anchor="end"> </text>`, 1),
  Z = e(`<line class="trend svelte-r5f2b"></line>`),
  Q = e(`<circle class="pt svelte-r5f2b"></circle>`),
  le = e(`<rect class="fail svelte-r5f2b" width="6" height="6"><title> </title></rect>`),
  ue = e(`<circle class="cursor-pt svelte-r5f2b" r="3"></circle>`),
  de = e(`<line class="cursor svelte-r5f2b"></line><!>`, 1),
  fe = e(`<line class="hover-line svelte-r5f2b"></line>`),
  pe = l(
    `<div class="tip svelte-r5f2b"><strong> </strong><br/><span class="muted svelte-r5f2b"> </span><br/><span class="muted svelte-r5f2b">Click, or Enter, to select it</span></div> <p class="vh svelte-r5f2b" aria-live="polite"> </p>`,
    1,
  ),
  me = l(
    `<p class="vh svelte-r5f2b"> </p> <!> <svg role="group" tabindex="0" class="svelte-r5f2b"><!><!><defs><clipPath><rect y="0"></rect></clipPath></defs><!><g><!><!><!><!><!><!><!><!><!></g></svg> <!>`,
    1,
  ),
  he = l(`<div><!></div>`)
function $(e, s) {
  c(s, !0)
  let l = b(s, `compact`, 3, !1),
    p = b(s, `calm`, 3, !1),
    T = b(s, `summary`, 3, ``),
    E = b(s, `point`, 19, () => -1),
    O = b(s, `controls`, 3, !0),
    k = P(0),
    F = M(() => s.draw(h(k))),
    I = `c${Math.random().toString(36).slice(2, 8)}`,
    L = P(void 0)
  v(() => {
    if (!h(L) || !s.zoom) return
    let e = h(L),
      t = s.zoom,
      n = (n) => {
        let r = h(F)?.shape.time
        r && t.wheel(n, r.at(n.clientX - e.getBoundingClientRect().left), r.perPx) && n.preventDefault()
      }
    return e.addEventListener(`wheel`, n, { passive: !1 }), () => e.removeEventListener(`wheel`, n)
  })
  function ee(e) {
    if (!h(F)) return
    let t = e.currentTarget.getBoundingClientRect(), n = h(F).nearest(e.clientX - t.left)
    s.onpoint?.(n)
    let r = h(F).shape.hits[n]
    r && s.onchoose?.(r.hash)
  }
  function te(e) {
    let t = h(F)?.shape.hits.length ?? 0
    if (!t || !s.onpoint) return
    let n = E() < 0 ? t - 1 : E()
    if (e.key === `Enter` || e.key === ` `) {
      e.preventDefault()
      let t = h(F)?.shape.hits[n]
      t && s.onchoose?.(t.hash)
      return
    }
    let r = e.key === `ArrowLeft` ? Math.max(0, n - 1) : e.key === `ArrowRight` ? Math.min(t - 1, n + 1) : e.key === `Home` ? 0 : e.key === `End` ? t - 1 : -2
    r !== -2 && (e.preventDefault(), s.onpoint(r))
  }
  var R = he()
  let z
  var B = x(R),
    U = (e) => {},
    W = (e) => {
      let t = M(() => h(F).shape)
      var n = Y(),
        i = x(n),
        o = (e) => {
          var n = G()
          A(() => r(n, `d`, h(t).carry)), f(e, n)
        }
      a(i, (e) => {
        h(t).carry && e(o)
      })
      var c = j(i),
        l = (e) => {
          var n = K()
          A(() => r(n, `d`, h(t).line)), f(e, n)
        }
      a(c, (e) => {
        h(t).line && e(l)
      })
      var u = j(c),
        d = (e) => {
          var n = q()
          A(() => {
            r(n, `cx`, h(t).end.x), r(n, `cy`, h(t).end.y)
          }), f(e, n)
        }
      a(u, (e) => {
        h(t).end && e(d)
      })
      var p = j(u),
        m = (e) => {
          var n = J()
          A(() => {
            r(n, `x1`, h(t).cursor.x), r(n, `x2`, h(t).cursor.x), r(n, `y1`, h(t).top), r(n, `y2`, h(t).bottom)
          }), f(e, n)
        }
      a(p, (e) => {
        h(t).cursor && e(m)
      }),
        w(n),
        A(() => {
          r(n, `width`, h(t).width), r(n, `height`, s.height), r(n, `viewBox`, `0 0 ${h(t).width ?? ``} ${s.height ?? ``}`)
        }),
        f(e, n)
    },
    ne = (e) => {
      let t = M(() => h(F).shape), n = M(() => h(t).grid.length > 1 ? [h(t).grid[0], h(t).grid[h(t).grid.length - 1]] : h(t).grid)
      var o = Y(),
        c = x(o),
        l = (e) => {
          var a = X(), o = m(a, !0)
          A(() => {
            r(a, `x`, h(t).left - 6), r(a, `y`, h(n)[h(n).length - 1].y + 4), i(o, h(n)[h(n).length - 1].text)
          }), f(e, a)
        }
      a(c, (e) => {
        h(n).length > 1 && e(l)
      })
      var u = j(c),
        d = (e) => {
          var n = G()
          A(() => r(n, `d`, h(t).carry)), f(e, n)
        }
      a(u, (e) => {
        h(t).carry && e(d)
      })
      var p = j(u),
        g = (e) => {
          var n = K()
          A(() => r(n, `d`, h(t).line)), f(e, n)
        }
      a(p, (e) => {
        h(t).line && e(g)
      })
      var _ = j(p),
        v = (e) => {
          var n = re()
          A(() => {
            r(n, `cx`, h(t).end.x), r(n, `cy`, h(t).end.y)
          }), f(e, n)
        }
      a(_, (e) => {
        h(t).end && e(v)
      }),
        w(o),
        A(() => {
          r(o, `width`, h(t).width), r(o, `height`, s.height), r(o, `viewBox`, `0 0 ${h(t).width ?? ``} ${s.height ?? ``}`)
        }),
        f(e, o)
    },
    $ = (e) => {
      let n = M(() => h(F).shape), o = M(() => E() >= 0 ? h(n).hits[E()] ?? null : null)
      var c = me(),
        l = y(c),
        p = m(l, !0),
        v = j(l, 2),
        b = (e) => {
          var t = ie(), n = x(t)
          V(n, {
            get zoom() {
              return s.zoom
            },
            what: `the chart`,
          }),
            w(t),
            f(e, t)
        }
      a(v, (e) => {
        s.zoom && O() && h(n).time && e(b)
      })
      var k = j(v, 2), N = x(k)
      u(N, 17, () => h(n).grid, (e) => e.y, (e, t) => {
        var a = ae(), o = y(a), s = j(o), c = m(s, !0)
        A(() => {
          r(o, `x1`, h(n).left),
            r(o, `x2`, h(n).right),
            r(o, `y1`, h(t).y),
            r(o, `y2`, h(t).y),
            r(s, `x`, h(n).left - 6),
            r(s, `y`, h(t).y + 4),
            i(c, h(t).text)
        }), f(e, a)
      })
      var P = j(N),
        R = (e) => {
          var t = oe()
          A(() => {
            r(t, `x1`, h(n).axis.x1), r(t, `x2`, h(n).axis.x2), r(t, `y1`, h(n).axis.y), r(t, `y2`, h(n).axis.y)
          }), f(e, t)
        }
      a(P, (e) => {
        h(n).axis && e(R)
      })
      var z = j(P), B = x(z), U = m(B)
      w(z)
      var W = j(z),
        ne = (e) => {
          {
            let t = M(() => s.height - 4)
            H(e, {
              get ruler() {
                return h(n).time.ruler
              },
              get y() {
                return h(n).axis.y
              },
              get labelY() {
                return h(t)
              },
              toward: `down`,
            })
          }
        }
      a(W, (e) => {
        h(n).time && h(n).axis && e(ne)
      })
      var q = j(W),
        J = x(q),
        Y = (e) => {
          var t = se()
          A((e, i) => {
            r(t, `x`, h(n).left), r(t, `y`, h(n).band.y1), r(t, `width`, e), r(t, `height`, i)
          }, [() => Math.max(0, h(n).right - h(n).left), () => Math.max(0, h(n).band.y2 - h(n).band.y1)]), f(e, t)
        }
      a(J, (e) => {
        h(n).band && e(Y)
      })
      var X = j(J),
        re = (e) => {
          var t = ce(), a = y(t), o = j(a), s = m(o, !0)
          A(() => {
            r(a, `x1`, h(n).left),
              r(a, `x2`, h(n).right),
              r(a, `y1`, h(n).bound.y),
              r(a, `y2`, h(n).bound.y),
              r(o, `x`, h(n).right),
              r(o, `y`, h(n).bound.y - 4),
              i(s, h(n).bound.text)
          }), f(e, t)
        }
      a(X, (e) => {
        h(n).bound && e(re)
      })
      var he = j(X),
        $ = (e) => {
          var t = G()
          A(() => r(t, `d`, h(n).carry)), f(e, t)
        }
      a(he, (e) => {
        h(n).carry && e($)
      })
      var ge = j(he),
        _e = (e) => {
          var t = Z()
          A(() => {
            r(t, `data-way`, h(n).trend.way), r(t, `x1`, h(n).trend.x1), r(t, `y1`, h(n).trend.y1), r(t, `x2`, h(n).trend.x2), r(t, `y2`, h(n).trend.y2)
          }), f(e, t)
        }
      a(ge, (e) => {
        h(n).trend && e(_e)
      })
      var ve = j(ge),
        ye = (e) => {
          var t = K()
          A(() => r(t, `d`, h(n).line)), f(e, t)
        }
      a(ve, (e) => {
        h(n).line && e(ye)
      })
      var be = j(ve)
      u(be, 17, () => h(n).dots, d, (e, t) => {
        var n = Q()
        A(() => {
          r(n, `cx`, h(t).x), r(n, `cy`, h(t).y), r(n, `r`, h(t).r)
        }), f(e, n)
      })
      var xe = j(be)
      u(xe, 17, () => h(n).fails, d, (e, t) => {
        var n = le(), a = x(n), o = m(a, !0)
        w(n),
          A(() => {
            r(n, `x`, h(t).x - 3), r(n, `y`, h(t).y - 3), i(o, h(t).title)
          }),
          f(e, n)
      })
      var Se = j(xe),
        Ce = (e) => {
          var t = de(),
            i = y(t),
            o = j(i),
            s = (e) => {
              var t = ue()
              A(() => {
                r(t, `cx`, h(n).cursor.x), r(t, `cy`, h(n).cursor.dot)
              }), f(e, t)
            }
          a(o, (e) => {
            h(n).cursor.dot !== null && e(s)
          }),
            A(() => {
              r(i, `x1`, h(n).cursor.x), r(i, `x2`, h(n).cursor.x), r(i, `y1`, h(n).cursor.y1), r(i, `y2`, h(n).cursor.y2)
            }),
            f(e, t)
        }
      a(Se, (e) => {
        h(n).cursor && e(Ce)
      })
      var we = j(Se),
        Te = (e) => {
          var t = fe()
          A(() => {
            r(t, `x1`, h(o).x), r(t, `x2`, h(o).x), r(t, `y1`, h(n).top), r(t, `y2`, h(n).bottom)
          }), f(e, t)
        }
      a(we, (e) => {
        h(o) && e(Te)
      }),
        w(q),
        w(k),
        g(k, (e) => _(L, e), () => h(L))
      var Ee = j(k, 2),
        De = (e) => {
          var r = pe(), a = y(r)
          let s
          var c = x(a), l = m(c, !0), u = j(c, 2), d = m(u, !0)
          t(2), w(a)
          var p = j(a, 2), g = m(p)
          A((e, t) => {
            s = C(a, ``, s, { left: e, top: t }), i(l, h(o).text), i(d, h(o).date), i(g, `${h(o).text ?? ``}, ${h(o).date ?? ``}.`)
          }, [() => `${Math.min(Math.max(0, h(o).x - 60), Math.max(0, h(n).width - 170))}px`, () => `${Math.max(0, h(o).y - 64)}px`]), f(e, r)
        }
      a(Ee, (e) => {
        h(o) && e(De)
      }),
        A(() => {
          r(l, `id`, `${I}-sum`),
            i(p, T()),
            r(k, `width`, h(n).width),
            r(k, `height`, s.height),
            r(k, `viewBox`, `0 0 ${h(n).width ?? ``} ${s.height ?? ``}`),
            r(
              k,
              `aria-label`,
              `${
                s.name ?? ``
              }, chart: the arrow keys go through its records; click one, or press Enter, to see the numbers of that day and open the record of its run`,
            ),
            r(k, `aria-describedby`, `${I}-sum`),
            r(B, `id`, `${I}-clip`),
            r(U, `x`, h(n).left - 4),
            r(U, `width`, h(n).right - h(n).left + 8),
            r(U, `height`, s.height),
            r(q, `clip-path`, `url(#${I}-clip)`)
        }),
        D(`click`, k, ee),
        S(`blur`, k, () => s.onpoint?.(-1)),
        S(`focus`, k, () => s.onpoint?.(h(n).hits.length - 1)),
        D(`keydown`, k, te),
        f(e, c)
    }
  a(B, (e) => {
    h(F) ? l() ? e(W, 1) : p() ? e(ne, 2) : e($, -1) : e(U)
  }),
    w(R),
    A(() => z = o(R, 1, `chart svelte-r5f2b`, null, z, { compact: l() })),
    N(R, `clientWidth`, (e) => _(k, e)),
    f(e, R),
    n()
}
T([`click`, `keydown`])
var ge = l(
    `<li><button class="tile svelte-1dr0n1g" type="button"><span class="name svelte-1dr0n1g"> </span> <span class="n svelte-1dr0n1g" data-large-value=""> </span> <span class="spark svelte-1dr0n1g"><!></span></button></li>`,
  ),
  _e = l(`<ul class="tiles svelte-1dr0n1g"></ul>`)
function ve(e, t) {
  c(t, !0)
  let { metrics: a } = ee()
  var o = _e()
  u(o, 21, () => t.metrics, (e) => e.name, (e, t) => {
    var n = ge(), o = x(n), s = x(o), c = m(s, !0), l = j(s, 2), u = m(l, !0), d = j(l, 2), p = x(d)
    {
      let e = M(() => a.drawing(h(t).name, 72, !1))
      $(p, {
        get draw() {
          return h(e)
        },
        get name() {
          return h(t).label
        },
        height: 72,
        calm: !0,
      })
    }
    w(d),
      w(o),
      w(n),
      A(() => {
        r(o, `data-metric`, h(t).name), r(o, `title`, `Open ${h(t).label ?? ``}`), i(c, h(t).label), i(u, h(t).now.value)
      }),
      D(`click`, o, () => a.open(h(t).name)),
      f(e, n)
  }),
    w(o),
    f(e, o),
    n()
}
T([`click`])
var ye = l(`<p data-run-how="" class="svelte-il3sjw"> </p>`),
  be = l(`<dt class="svelte-il3sjw"> </dt> <dd> </dd>`, 1),
  xe = l(`<dl class="run-rows svelte-il3sjw"></dl>`),
  Se = l(`<details data-run-details=""><summary class="svelte-il3sjw">Technical details</summary> <dl class="run-rows svelte-il3sjw"></dl></details>`),
  Ce = l(`<details><summary class="svelte-il3sjw">The end of its log</summary> <pre class="log svelte-il3sjw" data-run-log=""> </pre></details>`),
  we = l(`<p data-run-result=""> </p> <!> <!> <!> <!>`, 1),
  Te = l(`<p class="bad svelte-il3sjw"> </p>`),
  Ee = l(`<p class="muted svelte-il3sjw">Reading the record of the run…</p>`),
  De = l(
    `<section class="run svelte-il3sjw" aria-labelledby="run-h" data-part="run-record"><div class="run-head svelte-il3sjw"><h3 id="run-h" class="svelte-il3sjw"> </h3> <button class="go svelte-il3sjw" type="button">Close</button></div> <!></section>`,
  ),
  Oe = l(`<button class="go back svelte-il3sjw" type="button" data-part="back-to-all"><span aria-hidden="true">←</span> All metrics</button>`),
  ke = l(`<p class="svelte-il3sjw"><button class="go svelte-il3sjw" type="button">Try again</button></p>`),
  Ae = l(`<p class="moment past svelte-il3sjw" role="status">As it was then: every number below is that day's.</p>`),
  je = l(`<p class="moment svelte-il3sjw" data-age=""><span> </span> <!>.</p>`),
  Me = l(
    `<p data-part="refresh" class="svelte-il3sjw">To refresh it, run <span class="mono svelte-il3sjw">naima metrics run --record</span>: the test suite, then every measurement, a few minutes.</p>`,
  ),
  Ne = l(`<p role="alert" class="svelte-il3sjw"> <button class="go svelte-il3sjw" type="button">Try again</button></p>`),
  Pe = l(`<!> <!> <!>`, 1),
  Fe = l(`<!> <!>`, 1),
  Ie = l(`<p class="quiet-line svelte-il3sjw">No metric is declared: add one under metrics in naima.json, then record it with naima metrics run --record.</p>`),
  Le = l(`<details class="record-log"><summary class="svelte-il3sjw">The end of the run's log</summary> <pre class="log svelte-il3sjw"> </pre></details>`),
  Re = l(`<div class="act svelte-il3sjw"><!></div> <p role="status" data-recording=""> </p> <!>`, 1),
  ze = l(`<div class="record svelte-il3sjw" data-part="record"><p class="svelte-il3sjw"><!> <!></p> <!></div>`),
  Be = l(`<section class="group svelte-il3sjw"><h3 class="group-h svelte-il3sjw"> </h3> <!></section>`),
  Ve = l(`<p class="quiet-line svelte-il3sjw"> </p>`),
  He = l(
    `<p class="quiet-line svelte-il3sjw">This metric has no record in the days shown. <button class="go svelte-il3sjw" type="button">All metrics</button></p>`,
  ),
  Ue = l(`<div class="range svelte-il3sjw"><!></div>`),
  We = l(`<p data-method="" class="svelte-il3sjw"> </p>`),
  Ge = l(`<p class="muted svelte-il3sjw"> </p>`),
  Ke = l(`<p data-bound=""> </p>`),
  qe = l(`<p class="muted svelte-il3sjw" data-last-change=""> </p>`),
  Je = l(`<div class="refs svelte-il3sjw" data-part="refs"><!></div>`),
  Ye = l(`<div id="about-more" class="about-more svelte-il3sjw" data-part="method"><!> <!> <!> <!></div>`),
  Xe = l(
    `<section class="big-chart svelte-il3sjw" aria-labelledby="chart-h"><h3 id="chart-h" class="vh svelte-il3sjw"> </h3> <p class="value svelte-il3sjw"><span class="n svelte-il3sjw" data-chart-value=""> </span> <span class="muted svelte-il3sjw"> </span></p> <!> <!></section> <section class="about svelte-il3sjw" data-part="about"><button class="go more svelte-il3sjw" type="button" aria-controls="about-more" data-part="details-toggle">How it is measured <span aria-hidden="true"> </span></button> <!></section> <!>`,
    1,
  ),
  Ze = l(`<div class="place svelte-il3sjw" data-part="metrics-place"><!></div>`)
function Qe(e, l) {
  c(l, !0)
  let d = (e) => {
      var t = p(),
        n = y(t),
        r = (e) => {
          var t = De(), n = x(t), r = x(n), c = m(r, !0), l = j(r, 2)
          w(n)
          var d = j(n, 2),
            p = (e) => {
              let t = M(() => h(V).shown)
              var n = we(),
                r = y(n),
                c = m(r, !0),
                l = j(r, 2),
                d = (e) => {
                  var n = ye(), r = m(n, !0)
                  A(() => i(r, h(t).how)), f(e, n)
                }
              a(l, (e) => {
                h(t).how && e(d)
              })
              var p = j(l, 2),
                g = (e) => {
                  var n = xe()
                  u(n, 21, () => h(t).rows, (e) => e.label, (e, t) => {
                    var n = be(), r = y(n), a = m(r, !0), s = j(r, 2)
                    let c
                    var l = m(s, !0)
                    A(() => {
                      i(a, h(t).label), c = o(s, 1, `svelte-il3sjw`, null, c, { mono: h(t).mono }), i(l, h(t).value)
                    }), f(e, n)
                  }),
                    w(n),
                    f(e, n)
                }
              a(p, (e) => {
                h(t).rows.length && e(g)
              })
              var _ = j(p, 2),
                v = (e) => {
                  var n = Se(), r = j(x(n), 2)
                  u(r, 21, () => h(t).details, (e) => e.label, (e, t) => {
                    var n = be(), r = y(n), a = m(r, !0), s = j(r, 2)
                    let c
                    var l = m(s, !0)
                    A(() => {
                      i(a, h(t).label), c = o(s, 1, `svelte-il3sjw`, null, c, { mono: h(t).mono }), i(l, h(t).value)
                    }), f(e, n)
                  }),
                    w(r),
                    w(n),
                    f(e, n)
                }
              a(_, (e) => {
                h(t).details.length && e(v)
              })
              var b = j(_, 2),
                S = (e) => {
                  var n = Ce(), r = j(x(n), 2), a = m(r, !0)
                  w(n), A(() => i(a, h(t).log)), f(e, n)
                }
              a(b, (e) => {
                h(t).log && e(S)
              }),
                A(() => {
                  o(r, 1, s(h(t).good ? `good` : `muted`), `svelte-il3sjw`), i(c, h(t).result)
                }),
                f(e, n)
            },
            g = (e) => {
              var t = Te(), n = m(t)
              A(() => i(n, `The record of the run could not be read: ${h(V).error ?? ``}`)), f(e, t)
            },
            _ = (e) => {
              var t = Ee()
              f(e, t)
            }
          a(d, (e) => {
            h(V).shown ? e(p) : h(V).phase === `FAILED` ? e(g, 1) : e(_, -1)
          }),
            w(t),
            A(() => i(c, h(V).shown ? h(V).shown.title : `The record of the run`)),
            D(`click`, l, () => b.close()),
            f(e, t)
        }
      a(n, (e) => {
        h(V) && e(r)
      }), f(e, t)
    },
    { metrics: b, recording: S, shell: C } = ee(),
    T = M(() => b.view),
    N = M(() => S?.view ?? null),
    V = M(() => h(T).run),
    H = M(() => h(T).timeline),
    G = M(() => h(T).chosen),
    K = M(() => h(T).place === `ONE`),
    q = M(() => h(T).gap),
    J = M(() => h(T).age),
    Y = M(() => h(T).groups.flatMap((e) => e.metrics)),
    X = M(() => {
      let e = { better: 0, worse: 0, same: 0 }
      for (let t of h(T).areas.flatMap((e) => e.metrics)) e[t.way ?? `same`]++
      return e
    }),
    re = M(() => [{ n: h(X).better, tone: `fine` }, { n: h(X).worse, tone: `now` }, { n: h(X).same, tone: `quiet` }]),
    ie = M(() => h(T).picked.replace(/[-_.]+/g, ` `).replace(/^./, (e) => e.toUpperCase())),
    ae = M(() =>
      h(H)
        ? h(K)
          ? h(G) ? `${h(G).explained.meaning} ${h(G).explained.better}` : `This metric has no record in the days shown.`
          : h(T).health
          ? `${h(T).health.status ? `${h(T).health.status} ` : ``}${h(T).health.says}`
          : `No metric is measured yet.`
        : h(T).phase === `FAILED`
        ? `The metrics could not be read: ${h(T).error}`
        : `Reading the metrics…`
    ),
    oe = M(() => W(h(G)?.references ?? [])),
    se = P(F(I)),
    ce = M(() => h(G) ? z(h(G)) : null),
    Z = M(() => h(G) ? te(h(G)) : null)
  v(() => {
    C && C.view.screen !== `METRICS` && O(() => void b.all())
  }), v(() => () => O(() => void b.all()))
  let Q = P(void 0), le = O(() => h(T).place)
  v(() => {
    let e = h(T).place
    if (e === le) return
    le = e
    let t = O(() => h(T).picked)
    E().then(() => {
      e === `ONE`
        ? h(Q)?.focus({ preventScroll: !0 })
        : document.querySelector(`[data-part=metrics-place] [data-metric="${CSS.escape(t)}"]`)?.focus({ preventScroll: !0 })
    })
  })
  {
    let n = (e) => {
        var t = p(),
          n = y(t),
          r = (e) => {
            var t = Oe()
            g(t, (e) => _(Q, e), () => h(Q)), D(`click`, t, () => b.back()), f(e, t)
          }
        a(n, (e) => {
          h(K) && e(r)
        }), f(e, t)
      },
      s = (e) => {
        var n = Fe(),
          s = y(n),
          c = (e) => {
            var t = ke(), n = m(t)
            D(`click`, n, () => b.retry()), f(e, t)
          }
        a(s, (e) => {
          !h(H) && h(T).phase === `FAILED` && e(c)
        })
        var l = j(s, 2),
          u = (e) => {
            var n = Pe(),
              s = y(n),
              c = (e) => {
                var t = Ae()
                A(() => r(t, `data-commit`, h(T).momentCommit)), f(e, t)
              },
              l = (e) => {
                var n = je(), r = x(n)
                let s
                var c = m(r, !0),
                  l = j(r),
                  u = j(l),
                  d = (e) => {
                    var t = k()
                    A(() => i(t, ` ${h(J).day ?? ``}`)), f(e, t)
                  }
                a(u, (e) => {
                  h(J).day && e(d)
                }),
                  t(),
                  w(n),
                  A(() => {
                    s = o(r, 1, `svelte-il3sjw`, null, s, { old: h(J).old }), i(c, h(J).status), i(l, `, ${h(J).text ?? ``}`)
                  }),
                  f(e, n)
              }
            a(s, (e) => {
              h(H).moment ? e(c) : h(K) || e(l, 1)
            })
            var u = j(s, 2),
              d = (e) => {
                var t = Me()
                f(e, t)
              }
            a(u, (e) => {
              !h(K) && !h(H).moment && !h(N) && (h(J).old || h(q) > 0) && e(d)
            })
            var p = j(u, 2),
              g = (e) => {
                var t = Ne(), n = x(t), r = j(n)
                w(t), A(() => i(n, `This moment could not be read: ${h(T).error ?? ``}. `)), D(`click`, r, () => b.retry()), f(e, t)
              }
            a(p, (e) => {
              h(T).phase === `FAILED` && e(g)
            }), f(e, n)
          }
        a(l, (e) => {
          h(H) && e(u)
        }), f(e, n)
      },
      c = M(() => h(K) ? h(G)?.label ?? h(ie) : `Health`),
      l = M(() => h(H) && !h(K) ? String(h(Y).length) : ``),
      v = M(() => !h(K)),
      C = M(() => h(T).phase === `LOADING`)
    U(e, {
      name: `metrics-screen`,
      get title() {
        return h(c)
      },
      get date() {
        return h(T).dateLine
      },
      get parts() {
        return h(re)
      },
      get n() {
        return h(l)
      },
      get ring() {
        return h(v)
      },
      get says() {
        return h(ae)
      },
      get busy() {
        return h(C)
      },
      above: n,
      more: s,
      children: (e, t) => {
        var n = Ze(),
          s = x(n),
          c = (e) => {
            var t = p(),
              n = y(t),
              s = (e) => {
                var t = Ie()
                f(e, t)
              },
              c = (e) => {
                var t = Pe(),
                  n = y(t),
                  s = (e) => {
                    var t = ze(),
                      n = x(t),
                      r = x(n),
                      s = (e) => {
                        var t = k()
                        A(() => i(t, `The newest ${h(q) === 1 ? `change to the code is` : `${h(q)} changes to the code are`} not measured yet.`)), f(e, t)
                      }
                    a(r, (e) => {
                      h(q) > 0 && e(s)
                    })
                    var c = j(r, 2),
                      l = (e) => {
                        var t = k(`Record metrics measures the code as it is now and adds a point to the charts; it takes a few minutes.`)
                        f(e, t)
                      }
                    a(c, (e) => {
                      h(N) && e(l)
                    }), w(n)
                    var u = j(n, 2),
                      d = (e) => {
                        var t = Re(), n = y(t), r = x(n)
                        {
                          let e = M(() => !h(N).can)
                          L(r, {
                            label: `Record metrics`,
                            get disabled() {
                              return h(e)
                            },
                            onclick: () => S?.record(),
                          })
                        }
                        w(n)
                        var s = j(n, 2)
                        let c
                        var l = m(s, !0),
                          u = j(s, 2),
                          d = (e) => {
                            var t = Le(), n = j(x(t), 2), r = m(n, !0)
                            w(t),
                              A((e) => i(r, e), [() =>
                                h(N).tail.join(`
`)]),
                              f(e, t)
                          }
                        a(u, (e) => {
                          h(N).tail.length && h(N).phase !== `DONE` && e(d)
                        }),
                          A(() => {
                            c = o(s, 1, `svelte-il3sjw`, null, c, { bad: h(N).phase === `FAILED` }), i(l, h(N).says)
                          }),
                          f(e, t)
                      }
                    a(u, (e) => {
                      h(N) && e(d)
                    }),
                      w(t),
                      f(e, t)
                  }
                a(n, (e) => {
                  !h(H).moment && (h(q) > 0 || h(N)) && e(s)
                })
                var c = j(n, 2)
                u(c, 17, () => h(T).groups, (e) => e.label, (e, t) => {
                  var n = Be(), a = x(n), o = m(a, !0)
                  ve(j(a, 2), {
                    get metrics() {
                      return h(t).metrics
                    },
                  }),
                    w(n),
                    A(() => {
                      r(n, `aria-label`, h(t).label), i(o, h(t).label)
                    }),
                    f(e, n)
                })
                var l = j(c, 2),
                  d = (e) => {
                    var t = Ve(), n = m(t, !0)
                    A(() => i(n, h(T).held)), f(e, t)
                  }
                a(l, (e) => {
                  h(T).held && e(d)
                }), f(e, t)
              },
              l = (e) => {
                var t = He(), n = j(x(t))
                w(t), D(`click`, n, () => b.back()), f(e, t)
              },
              g = (e) => {
                var t = Xe(), n = y(t), s = x(n), c = m(s, !0), l = j(s, 2), u = x(l), p = m(u, !0), g = j(u, 2), v = m(g)
                w(l)
                var S = j(l, 2),
                  C = (e) => {
                    var t = Ue(), n = x(t)
                    {
                      let e = M(() => h(T).ranges.map((e) => ({ value: e.id, label: e.label })))
                      B(n, {
                        label: `How much of the code's history the chart shows`,
                        get options() {
                          return h(e)
                        },
                        get value() {
                          return h(T).range
                        },
                        onchange: (e) => b.setRange(e),
                      })
                    }
                    w(t), f(e, t)
                  }
                a(S, (e) => {
                  h(T).ranges.length > 1 && e(C)
                })
                var E = j(S, 2)
                {
                  let e = M(() => b.drawing(h(G).name, 300, !1))
                  $(E, {
                    get draw() {
                      return h(e)
                    },
                    get zoom() {
                      return b.zoom
                    },
                    get name() {
                      return h(G).label
                    },
                    height: 300,
                    get summary() {
                      return h(G).summary
                    },
                    get point() {
                      return h(T).point
                    },
                    onpoint: (e) => b.pointAt(e),
                    onchoose: (e) => b.choose(e),
                  })
                }
                w(n)
                var O = j(n, 2), k = x(O), N = j(x(k)), P = m(N, !0)
                w(k)
                var F = j(k, 2),
                  I = (e) => {
                    let t = M(() => h(G).explained)
                    var n = Ye(),
                      r = x(n),
                      s = (e) => {
                        var n = We(), r = m(n, !0)
                        A(() => i(r, h(t).method)), f(e, n)
                      },
                      c = (e) => {
                        var n = Ge(), r = m(n, !0)
                        A(() => i(r, h(t).meaning)), f(e, n)
                      }
                    a(r, (e) => {
                      h(t).method ? e(s) : e(c, -1)
                    })
                    var l = j(r, 2),
                      u = (e) => {
                        var t = Ke()
                        let n
                        var r = m(t, !0)
                        A(() => {
                          n = o(t, 1, `svelte-il3sjw`, null, n, { off: !h(Z).met }), i(r, h(Z).says)
                        }), f(e, t)
                      }
                    a(l, (e) => {
                      h(Z) && e(u)
                    })
                    var d = j(l, 2),
                      p = (e) => {
                        var t = qe(), n = m(t)
                        A(() => i(n, `Last change ${h(ce).says ?? ``}`)), f(e, t)
                      }
                    a(d, (e) => {
                      h(ce) && e(p)
                    })
                    var g = j(d, 2),
                      v = (e) => {
                        var t = Je(), n = x(t)
                        {
                          let e = M(() => ne(`Reading`))
                          R(n, {
                            quiet: !0,
                            compact: !0,
                            slice: `further reading`,
                            get items() {
                              return h(oe)
                            },
                            get spec() {
                              return h(e)
                            },
                            label: `Further reading`,
                            onopen: (e) => window.open(e, `_blank`, `noopener,noreferrer`),
                            get view() {
                              return h(se)
                            },
                            set view(e) {
                              _(se, e, !0)
                            },
                          })
                        }
                        w(t), f(e, t)
                      }
                    a(g, (e) => {
                      h(G).references?.length && e(v)
                    }),
                      w(n),
                      f(e, n)
                  }
                a(F, (e) => {
                  h(T).details && e(I)
                }), w(O)
                var L = j(O, 2)
                d(L),
                  A(() => {
                    i(c, h(G).label),
                      i(p, h(G).now.value),
                      i(v, `${h(G).now.change.text ?? ``} since ${h(G).since ?? ``}`),
                      r(k, `aria-expanded`, h(T).details),
                      i(P, h(T).details ? `−` : `+`)
                  }),
                  D(`click`, k, () => b.reveal(!h(T).details)),
                  f(e, t)
              }
            a(n, (e) => {
              h(H).metrics.length ? h(K) ? h(G) ? e(g, -1) : e(l, 2) : e(c, 1) : e(s)
            }), f(e, t)
          }
        a(s, (e) => {
          h(H) && e(c)
        }),
          w(n),
          A(() => {
            r(n, `data-place`, h(T).place), r(n, `data-run`, h(V) ? `open` : `shut`), r(n, `data-details`, h(T).details ? `open` : `shut`)
          }),
          f(e, n)
      },
      $$slots: { above: !0, more: !0, default: !0 },
    })
  }
  n()
}
T([`click`])
export { Qe as default }
