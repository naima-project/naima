import {
  $ as e,
  _t as f,
  a as p,
  At as t,
  at as m,
  bt as h,
  Dt as n,
  E as r,
  gt as g,
  ht as _,
  it as v,
  J as i,
  j as y,
  jt as b,
  K as a,
  M as o,
  nt as x,
  Ot as s,
  Q as c,
  rt as S,
  U as l,
  ut as C,
  vt as w,
  w as T,
  wt as E,
  X as u,
  xt as D,
  Z as d,
  z as O,
} from "./runtime-Bi5JbOE1.js"
import { fi as j, l as M, Qr as k, Xr as A } from "./core-DG5PlLrL.js"
import { n as ee, t as te } from "./minimize-2-DVpXSlIp.js"
import { t as ne } from "./Figure-CEmtnK83.js"
import { t as re } from "./TimeWindow-D7LvD5xg.js"
var ie = c(`<button type="button" class="tool svelte-1dy73bm" data-act="collapse" aria-label="Collapse to the list"><!> Collapse</button>`),
  ae = c(`<button type="button" class="tool svelte-1dy73bm" data-act="expand" aria-label="Expand into the map"><!> Expand</button>`),
  oe = c(
    `<ul class="legend svelte-1dy73bm" aria-label="How to read the map"><li class="svelte-1dy73bm"><svg width="20" height="16" aria-hidden="true" class="svelte-1dy73bm"><circle class="station svelte-1dy73bm" cx="10" cy="8" r="5.5"></circle></svg> A ring is a day on the finished work line. A click brings that day into view.</li> <li class="svelte-1dy73bm"><svg width="20" height="16" aria-hidden="true" class="svelte-1dy73bm"><circle class="dot-key svelte-1dy73bm" cx="10" cy="8" r="3.5"></circle></svg> A dot is a moment of note inside a day. A click brings it into view.</li></ul>`,
  ),
  N = c(`<button type="button" class="link svelte-1dy73bm"> </button>`),
  P = c(`<span> </span>`),
  se = c(`<small> </small>`),
  ce = c(`<li class="svelte-1dy73bm"><span class="swatch svelte-1dy73bm" aria-hidden="true"></span> <!> <!></li>`),
  le = c(`<ul class="key svelte-1dy73bm" aria-label="The lines of work"></ul>`),
  ue = e(`<text class="lane-name svelte-1dy73bm"> </text>`),
  de = e(`<svg class="lane-names svelte-1dy73bm" height="104" aria-hidden="true"></svg>`),
  fe = e(`<line y1="0" y2="50%" class="svelte-1dy73bm"></line>`),
  pe = e(`<line y1="50%" y2="100%" class="svelte-1dy73bm"></line>`),
  F = e(`<line y1="50%" y2="50%" class="svelte-1dy73bm"></line>`),
  me = e(`<g><circle class="hit svelte-1dy73bm" cy="50%"></circle><circle class="stop svelte-1dy73bm" cy="50%" r="4.5"></circle></g>`),
  he = e(`<svg><circle class="hit svelte-1dy73bm" cx="8" cy="0"></circle><!></svg>`),
  ge = e(`<g class="lane svelte-1dy73bm"><!><!><!><!><!><!></g>`),
  _e = e(`<g><circle class="hit svelte-1dy73bm" cy="50%"></circle><circle class="station big svelte-1dy73bm" cy="50%" r="8"></circle></g>`),
  ve = e(`<g><circle class="hit svelte-1dy73bm" cy="50%"></circle><circle cy="50%" r="6.5"></circle></g>`),
  ye = e(`<g><circle class="hit svelte-1dy73bm" cy="50%"></circle><circle cy="50%" r="3.5"></circle></g>`),
  be = e(`<circle class="dot svelte-1dy73bm" cy="50%" r="3.5"></circle>`),
  xe = e(
    `<g><path class="branch svelte-1dy73bm" d="M14 0 C14 14 34 6 34 20"></path><svg><circle class="hit svelte-1dy73bm" cx="8" cy="0"></circle><!></svg></g>`,
  ),
  Se = c(`<span class="away svelte-1dy73bm"><span> </span> <button type="button" class="chip svelte-1dy73bm">Back to now</button></span>`),
  Ce = c(
    `<span class="name svelte-1dy73bm"><button type="button" class="link strong svelte-1dy73bm">Now</button> <small class="svelte-1dy73bm"> </small></span> <!>`,
    1,
  ),
  we = c(`<span class="robot-text svelte-1dy73bm"><!> <small> </small></span>`),
  Te = c(`<button type="button" class="chip svelte-1dy73bm">See it then</button>`),
  Ee = c(
    `<span class="name svelte-1dy73bm"><button type="button" class="link strong svelte-1dy73bm"> <small class="svelte-1dy73bm"> </small></button> <!></span>`,
  ),
  I = c(`<button type="button" class="link quiet svelte-1dy73bm"> </button>`),
  De = c(`<div class="card svelte-1dy73bm" role="tooltip"> </div>`),
  Oe = c(
    `<li><svg class="rail svelte-1dy73bm" role="group" aria-label="The lines at this row"><!><line class="spine svelte-1dy73bm"></line><!></svg> <!> <!></li>`,
  ),
  ke = c(`<p class="quietly svelte-1dy73bm">Reading the days…</p>`),
  Ae = c(`<p class="quietly svelte-1dy73bm" data-part="list-end"> </p>`),
  je = c(
    `<aside id="contents" aria-labelledby="contents-h" data-part="contents"><div class="head svelte-1dy73bm"><h2 id="contents-h" class="svelte-1dy73bm">Days</h2> <span class="tools svelte-1dy73bm"><!> <button type="button" class="close svelte-1dy73bm" aria-label="Close"><!></button></span></div> <!> <!> <!> <!> <ol class="route svelte-1dy73bm"></ol> <!> <!></aside>`,
  )
function L(e, c) {
  s(c, !0)
  let { arrive: x, grow: L } = j().motion,
    { contents: R, items: z, dockWidth: B, metro: V, spotlight: H } = j(),
    U = E(() => R.view),
    Me = E(() => m(U).rows),
    Ne = (e) => e === `trunk` ? `var(--color-accent)` : `var(--color-line-${e.slice(1)})`,
    W = (e) => 14 + 18 * (e + 1),
    G = E(() => m(U).expanded && m(U).columns ? W(m(U).columns - 1) + 18 : 56),
    Pe = E(() => B.view[m(U).expanded ? `map` : `list`]),
    K = D(null),
    q = (e, t) => () => h(K, { text: e, row: t }, !0),
    J = (e, t, n) => ({
      role: `button`,
      tabindex: 0,
      "aria-label": e,
      onpointerenter: q(e, t),
      onfocus: q(e, t),
      onpointerleave: () => h(K, null),
      onblur: () => h(K, null),
      onclick: n,
      onkeydown: (e) => {
        ;(e.key === `Enter` || e.key === ` `) && (e.preventDefault(), n())
      },
    }),
    Y = (e, t, n) => e === 1 ? `1 ${t}` : `${e} ${n}`,
    Fe = (e) => {
      let t = A(V.view.data, null, e)
      return t ? `${Y(t, `commit`, `commits`)} landed on the finished work this day` : `A day of the diary: no commit landed on the finished work`
    },
    Ie = (e, t, n) => {
      let r = A(V.view.data, t, n)
      return `${Y(r, `commit`, `commits`)} on the line "${e}" this day`
    },
    Le = (e) => m(U).lanes.find((t) => t.key === e)?.name ?? e,
    Re = (e) => e.length > 15 ? `${e.slice(0, 14)}…` : e
  var X = d(),
    ze = g(X),
    Z = (e) => {
      var n = je()
      let s, c
      var h = _(n),
        D = w(_(h), 2),
        A = _(D),
        j = (e) => {
          var n = ie(), r = _(n)
          M(r, {
            children: (e, t) => {
              te(e, {})
            },
            $$slots: { default: !0 },
          }),
            t(),
            b(n),
            S(`click`, n, () => R.collapse()),
            u(e, n)
        },
        B = (e) => {
          var n = ae(), r = _(n)
          M(r, {
            children: (e, t) => {
              ee(e, {})
            },
            $$slots: { default: !0 },
          }),
            t(),
            b(n),
            S(`click`, n, () => R.expand()),
            u(e, n)
        }
      a(A, (e) => {
        m(U).expanded ? e(j) : e(B, -1)
      })
      var V = w(A, 2), q = _(V)
      M(q, {
        children: (e, t) => {
          p(e, {})
        },
        $$slots: { default: !0 },
      }),
        b(V),
        b(D),
        b(h)
      var Y = w(h, 2)
      re(Y, {})
      var X = w(Y, 2),
        ze = (e) => {
          var t = oe()
          u(e, t)
        }
      a(X, (e) => {
        m(U).expanded && e(ze)
      })
      var Z = w(X, 2),
        Be = (e) => {
          var t = le()
          l(t, 21, () => m(U).lanes, (e) => e.key, (e, t) => {
            var n = ce()
            let s
            var c = w(_(n), 2),
              l = (e) => {
                var n = N(), r = f(n, !0)
                C(() => i(r, m(t).robot.does)), S(`click`, n, () => z.show(m(t).robot.opens)), u(e, n)
              },
              d = (e) => {
                var n = P(), r = f(n, !0)
                C(() => i(r, m(t).robot?.does ?? m(t).name)), u(e, n)
              }
            a(c, (e) => {
              m(t).robot?.opens ? e(l) : e(d, -1)
            })
            var p = w(c, 2),
              h = (e) => {
                var n = se(), a = f(n, !0)
                C(() => {
                  o(n, 1, `state ${m(t).robot.status ?? ``}`, `svelte-1dy73bm`), r(n, `data-state`, m(t).robot.state), i(a, m(t).robot.state)
                }), u(e, n)
              }
            a(p, (e) => {
              m(t).robot && e(h)
            }),
              b(n),
              C(() => {
                r(n, `data-lane`, m(t).key), s = y(n, ``, s, { "--line": m(t).paint })
              }),
              O(3, n, () => x),
              u(e, n)
          }),
            b(t),
            u(e, t)
        }
      a(Z, (e) => {
        m(U).expanded && m(U).lanes.length && e(Be)
      })
      var Ve = w(Z, 2),
        He = (e) => {
          var t = d(),
            n = g(t),
            o = (e) => {
              var t = de()
              l(t, 21, () => m(U).lanes.filter((e, t, n) => n.findIndex((t) => t.col === e.col) === t), (e) => e.key, (e, t) => {
                var n = ue()
                let a
                var o = f(n, !0)
                C((e, s) => {
                  r(n, `transform`, `translate(${e ?? ``} 100) rotate(-90)`), a = y(n, ``, a, { fill: m(t).paint }), i(o, s)
                }, [() => W(m(t).col) + 4, () => Re(m(t).name)]), u(e, n)
              }),
                b(t),
                C(() => r(t, `width`, m(G))),
                u(e, t)
            }
          a(n, (e) => {
            m(U).lanes.length && e(o)
          }), u(e, t)
        }
      a(Ve, (e) => {
        m(U).expanded && e(He)
      })
      var Q = w(Ve, 2)
      l(Q, 23, () => m(Me), (e) => e.key, (e, t, n) => {
        var s = Oe()
        let c
        var d = _(s), p = _(d)
        l(p, 17, () => m(t).bits, (e) => e.key, (e, n) => {
          var i = ge()
          let o
          var s = _(i),
            c = (e) => {
              var t = fe()
              C((e, n) => {
                r(t, `x1`, e), r(t, `x2`, n)
              }, [() => W(m(n).col), () => W(m(n).col)]), u(e, t)
            }
          a(s, (e) => {
            m(n).up && e(c)
          })
          var l = w(s),
            d = (e) => {
              var t = pe()
              C((e, n) => {
                r(t, `x1`, e), r(t, `x2`, n)
              }, [() => W(m(n).col), () => W(m(n).col)]), u(e, t)
            }
          a(l, (e) => {
            m(n).down && e(d)
          })
          var f = w(l),
            p = (e) => {
              var t = F()
              r(t, `x1`, 14), C((e) => r(t, `x2`, e), [() => W(m(n).col)]), u(e, t)
            }
          a(f, (e) => {
            ;(m(n).fork || m(n).join) && e(p)
          })
          var h = w(f),
            g = (e) => {
              var t = F()
              r(t, `x1`, 14), C((e) => r(t, `x2`, e), [() => W(m(n).col)]), u(e, t)
            }
          a(h, (e) => {
            m(n).dot && !m(n).up && !m(n).down && !m(n).robot && e(g)
          })
          var v = w(h),
            x = (e) => {
              var i = me()
              T(
                i,
                (e) => ({ class: `mk`, ...e }),
                [() =>
                  J(
                    m(t).kind === `day` ? Ie(Le(m(n).key), m(n).key, m(t).station.day) : `The line "${Le(m(n).key)}"`,
                    m(t).key,
                    () => m(t).kind === `day` && R.jump({ kind: `day`, day: m(t).station.day }),
                  )],
                void 0,
                void 0,
                `svelte-1dy73bm`,
              )
              var a = _(i), o = w(a)
              b(i),
                C((e, t) => {
                  r(a, `cx`, e), r(o, `cx`, t)
                }, [() => W(m(n).col), () => W(m(n).col)]),
                u(e, i)
            }
          a(v, (e) => {
            m(n).dot && e(x)
          })
          var S = w(v),
            E = (e) => {
              var r = he()
              T(
                r,
                (e, t) => ({ x: e, y: `50%`, overflow: `visible`, ...t }),
                [() => W(m(n).col) - 8, () =>
                  J(
                    `Worker ${m(n).robot.key}, ${m(n).robot.state}: ${m(n).robot.does}. A click shows its items`,
                    m(t).key,
                    () => m(n).robot && H.show(m(n).robot.key),
                  )],
                void 0,
                void 0,
                `svelte-1dy73bm`,
              )
              var i = w(_(r))
              ne(i, {
                kind: `robot`,
                get name() {
                  return m(n).robot.key
                },
                get look() {
                  return m(n).robot.look
                },
                get says() {
                  return m(n).robot.says
                },
                y: -11,
                scale: .8,
                decorative: !0,
              }),
                b(r),
                u(e, r)
            }
          a(S, (e) => {
            m(n).robot && e(E)
          }),
            b(i),
            C(() => o = y(i, ``, o, { "--line": m(n).paint })),
            u(e, i)
        })
        var h = w(p)
        r(h, `x1`, 14), r(h, `x2`, 14)
        var x = w(h),
          E = (e) => {
            var n = _e()
            T(
              n,
              (e) => ({ class: `mk`, ...e }),
              [() => J(`Now: ${m(t).date}. A click shows the project as it is now`, m(t).key, () => R.now())],
              void 0,
              void 0,
              `svelte-1dy73bm`,
            )
            var i = _(n)
            r(i, `cx`, 14)
            var a = w(i)
            r(a, `cx`, 14), b(n), u(e, n)
          },
          D = (e) => {
            var n = ve()
            T(
              n,
              (e) => ({ class: `mk`, ...e }),
              [() =>
                J(
                  `${m(t).station.name} ${m(t).station.date}: ${Fe(m(t).station.day)}. A click brings the day into view`,
                  m(t).key,
                  () => R.jump({ kind: `day`, day: m(t).station.day }),
                )],
              void 0,
              void 0,
              `svelte-1dy73bm`,
            )
            var i = _(n)
            r(i, `cx`, 14)
            var a = w(i)
            let s
            r(a, `cx`, 14), b(n), C(() => s = o(a, 0, `station svelte-1dy73bm`, null, s, { shown: m(t).shown })), u(e, n)
          },
          k = (e) => {
            var n = ye()
            T(
              n,
              (e) => ({ class: `mk`, ...e }),
              [() => J(`A moment of note: ${m(t).title}. A click brings it into view`, m(t).key, () => R.jump({ kind: `stop`, day: m(t).day, id: m(t).id }))],
              void 0,
              void 0,
              `svelte-1dy73bm`,
            )
            var i = _(n)
            r(i, `cx`, 14)
            var a = w(i)
            r(a, `cx`, 14), b(n), C(() => o(a, 0, `dot ${m(t).tone ?? ``}`, `svelte-1dy73bm`)), u(e, n)
          },
          A = (e) => {
            var t = be()
            r(t, `cx`, 14), u(e, t)
          },
          j = (e) => {
            var n = xe()
            let r, i
            var a = w(_(n))
            T(
              a,
              (e) => ({ x: `24`, y: `50%`, overflow: `visible`, ...e }),
              [() => J(`Worker ${m(t).robot.key}, ${m(t).robot.state}: ${m(t).robot.does}. A click shows its items`, m(t).key, () => H.show(m(t).robot.key))],
              void 0,
              void 0,
              `svelte-1dy73bm`,
            )
            var s = w(_(a))
            ne(s, {
              kind: `robot`,
              get name() {
                return m(t).robot.key
              },
              get look() {
                return m(t).robot.look
              },
              get says() {
                return m(t).robot.says
              },
              y: -11,
              scale: .85,
              decorative: !0,
            }),
              b(a),
              b(n),
              C((e) => {
                r = o(n, 0, `svelte-1dy73bm`, null, r, { lit: H.view.lit === m(t).robot.key }), i = y(n, ``, i, { "--line": e })
              }, [() => Ne(m(t).robot.colour)]),
              u(e, n)
          }
        a(x, (e) => {
          m(t).kind === `now`
            ? e(E)
            : m(t).kind === `day`
            ? e(D, 1)
            : m(t).kind === `stop`
            ? e(k, 2)
            : m(t).kind === `section`
            ? e(A, 3)
            : m(t).kind === `robot` && e(j, 4)
        }), b(d)
        var M = w(d, 2),
          ee = (e) => {
            var n = Ce(), r = g(n), o = _(r), s = w(o, 2), c = f(s, !0)
            b(r)
            var l = w(r, 2),
              d = (e) => {
                var n = Se(), r = _(n), a = f(r), o = w(r, 2)
                b(n), C(() => i(a, `Showing the project as it was on ${m(t).away ?? ``}`)), S(`click`, o, () => R.live()), u(e, n)
              }
            a(l, (e) => {
              m(t).away && e(d)
            }),
              C(() => i(c, m(t).date)),
              S(`click`, o, () => R.now()),
              u(e, n)
          },
          te = (e) => {
            var n = N(), r = f(n, !0)
            C(() => i(r, m(t).name)), S(`click`, n, () => R.jump({ kind: `section`, id: m(t).id })), u(e, n)
          },
          re = (e) => {
            var n = we(),
              s = _(n),
              c = (e) => {
                var n = N(), r = f(n, !0)
                C(() => i(r, m(t).robot.does)), S(`click`, n, () => z.show(m(t).robot.opens)), u(e, n)
              },
              l = (e) => {
                var n = P(), r = f(n, !0)
                C(() => i(r, m(t).robot.does)), u(e, n)
              }
            a(s, (e) => {
              m(t).robot.opens ? e(c) : e(l, -1)
            })
            var d = w(s, 2), p = f(d, !0)
            b(n),
              C(() => {
                o(d, 1, `state ${m(t).robot.status ?? ``}`, `svelte-1dy73bm`), r(d, `data-state`, m(t).robot.state), i(p, m(t).robot.state)
              }),
              u(e, n)
          },
          ie = (e) => {
            var n = Ee(), r = _(n), o = _(r), s = w(o), c = f(s, !0)
            b(r)
            var l = w(r, 2),
              d = (e) => {
                var n = Te()
                S(`click`, n, () => R.travel(m(t).station)), u(e, n)
              }
            a(l, (e) => {
              m(t).station.commit && !m(t).shown && e(d)
            }),
              b(n),
              C(() => {
                i(o, `${m(t).station.name ?? ``} `), i(c, m(t).station.date)
              }),
              S(`click`, r, () => R.jump({ kind: `day`, day: m(t).station.day })),
              u(e, n)
          },
          ae = (e) => {
            var n = I(), r = f(n, !0)
            C(() => i(r, m(t).title)), S(`click`, n, () => R.jump({ kind: `stop`, day: m(t).day, id: m(t).id })), u(e, n)
          },
          oe = (e) => {
            var n = I(), r = f(n)
            C(() => i(r, `and ${m(t).n ?? ``} more`)), S(`click`, n, () => R.jump({ kind: `day`, day: m(t).day })), u(e, n)
          }
        a(M, (e) => {
          m(t).kind === `now`
            ? e(ee)
            : m(t).kind === `section`
            ? e(te, 1)
            : m(t).kind === `robot`
            ? e(re, 2)
            : m(t).kind === `day`
            ? e(ie, 3)
            : m(t).kind === `stop`
            ? e(ae, 4)
            : e(oe, -1)
        })
        var se = w(M, 2),
          ce = (e) => {
            var t = De()
            let n
            var r = f(t, !0)
            C(() => {
              n = y(t, ``, n, { "inset-inline-start": `${m(G) + 8}px` }), i(r, m(K).text)
            }), u(e, t)
          }
        a(se, (e) => {
          m(K)?.row === m(t).key && e(ce)
        }),
          b(s),
          C(() => {
            c = o(s, 1, `row ${m(t).kind ?? ``}`, `svelte-1dy73bm`, c, { lit: m(t).kind === `robot` && H.view.lit === m(t).robot.key }),
              r(s, `data-row`, m(t).kind),
              r(s, `data-branch`, m(t).kind === `robot` ? m(t).robot.key : void 0),
              r(d, `width`, m(G)),
              r(h, `y1`, m(n) === 0 ? `50%` : `0`),
              r(h, `y2`, m(n) === m(Me).length - 1 ? `50%` : `100%`)
          }),
          v(`pointerenter`, s, function (...e) {
            ;(m(t).kind === `robot` ? () => H.point(m(t).robot.key) : void 0)?.apply(this, e)
          }),
          v(`pointerleave`, s, function (...e) {
            ;(m(t).kind === `robot` ? () => H.point(null) : void 0)?.apply(this, e)
          }),
          O(3, s, () => L),
          u(e, s)
      }), b(Q)
      var $ = w(Q, 2),
        Ue = (e) => {
          var t = ke()
          u(e, t)
        }
      a($, (e) => {
        m(U).ready || e(Ue)
      })
      var We = w($, 2),
        Ge = (e) => {
          var t = Ae(), n = f(t, !0)
          C((e) => i(n, e), [() => k(m(U).days, m(U).filtered)]), u(e, t)
        },
        Ke = E(() => m(U).ready && k(m(U).days, m(U).filtered))
      a(We, (e) => {
        m(Ke) && e(Ge)
      }),
        b(n),
        C(() => {
          s = o(n, 1, `contents svelte-1dy73bm`, null, s, { expanded: m(U).expanded }),
            r(n, `data-size`, m(U).expanded ? `map` : `list`),
            c = y(n, ``, c, { "--rail-width": `${m(G)}px`, "--panel-set": m(Pe) === null ? null : `${m(Pe)}px`, "inset-block-start": `0` })
        }),
        S(`click`, V, () => R.toggle()),
        u(e, n)
    }
  a(ze, (e) => {
    m(U).here && m(U).open && e(Z)
  }),
    u(e, X),
    n()
}
x([`click`])
export { L as default }
