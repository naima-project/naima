import {
  _t as l,
  at as u,
  bt as d,
  Dt as e,
  E as t,
  gt as f,
  ht as p,
  J as n,
  j as m,
  jt as h,
  K as r,
  nt as g,
  Ot as i,
  Q as a,
  rt as _,
  U as o,
  ut as v,
  vt as y,
  wt as b,
  X as s,
  xt as x,
  yt as S,
  Z as c,
} from "./runtime-Bi5JbOE1.js"
import { $r as C, fi as T, Lr as w, p as E } from "./core-DG5PlLrL.js"
import { t as ee } from "./Segmented-OIqLjJzs.js"
import { t as te } from "./rows-CI_ZVgcN.js"
import { n as ne, r as D } from "./calm-jTIHzASl.js"
import { t as O } from "./Wall-ouPRVYgw.js"
import { t as k } from "./Beside-3qgyI4Zr.js"
var A = a(`<p class="svelte-1j7ktw8"><button class="go svelte-1j7ktw8" type="button">Try again</button></p>`),
  j = a(`<p role="alert" class="svelte-1j7ktw8"> </p>`),
  re = a(`<p data-part="shows" class="svelte-1j7ktw8"> </p>`),
  ie = a(`<!> <!> <div class="shows svelte-1j7ktw8"><!></div> <!>`, 1),
  ae = a(`<p class="told svelte-1j7ktw8" data-part="told"> </p>`),
  oe = a(
    `<p class="svelte-1j7ktw8"><button class="go svelte-1j7ktw8" type="button" data-part="its-page">The item it names <span aria-hidden="true">→</span></button></p>`,
  ),
  se = a(
    `<li class="svelte-1j7ktw8"><span class="swatch svelte-1j7ktw8" aria-hidden="true"></span><b class="svelte-1j7ktw8"> </b> <span class="muted svelte-1j7ktw8"> </span></li>`,
  ),
  ce = a(`<ul class="lines svelte-1j7ktw8"></ul>`),
  M = a(`<p class="muted svelte-1j7ktw8">No change to the work was recorded on this day.</p>`),
  N = a(`<li><span class="muted svelte-1j7ktw8"> </span> </li>`),
  P = a(`<ul class="plain svelte-1j7ktw8" data-part="records"></ul>`),
  F = a(`<li><button class="go svelte-1j7ktw8" type="button"> </button></li>`),
  I = a(`<ul class="plain svelte-1j7ktw8"></ul>`),
  L = a(`<div class="work svelte-1j7ktw8" data-part="lines"><!> <!> <!></div>`),
  R = a(`<!> <!> <p class="svelte-1j7ktw8"><button class="more svelte-1j7ktw8" type="button"> </button></p> <!>`, 1),
  z = a(`<p class="svelte-1j7ktw8"><button class="more svelte-1j7ktw8" type="button">Show earlier days</button></p>`),
  B = a(`<p class="muted end svelte-1j7ktw8" data-part="diary-end"> </p>`),
  V = a(`<!> <!>`, 1)
function H(a, g) {
  i(g, !0)
  let { diary: H, items: U, home: W } = T(),
    G = b(() => H.view),
    K = x(null),
    q = x(S({ ...w, group: `head` })),
    le = { you: `todo`, done: `check`, plain: `quiet` },
    ue = (e) => /^\d\d:\d\d/.exec(e)?.[0] ?? ``,
    J = b(() => u(G).days.flatMap((e) => [...e.moments.map((t) => ({ d: e, key: t.id, m: t })), ...e.quiet ? [{ d: e, key: `quiet:${e.day}`, m: null }] : []])),
    Y = b(() =>
      te(
        u(J).map(({ d: e, key: t, m: n }, r) => ({
          key: t,
          text: n ? n.title : `${e.quiet}.`,
          aside: n ? ue(n.when) : ``,
          mark: n ? le[n.tone] : `quiet`,
          ...r === 0 || u(J)[r - 1].d.day !== e.day ? { head: `${e.name} · ${e.date}` } : {},
        })),
      )
    ),
    X = b(() => u(J).find((e) => e.key === u(K)) ?? null),
    Z = b(() => u(G).days.flatMap((e) => e.moments)),
    Q = b(() => {
      let e = { you: 0, done: 0, plain: 0 }
      for (let t of u(Z)) e[t.tone]++
      return e
    }),
    de = b(() => [{ n: u(Q).you, tone: `now` }, { n: u(Q).done, tone: `fine` }, { n: u(Q).plain, tone: `quiet` }]),
    fe = b(() => {
      if (u(G).phase === `FAILED` && !u(G).ready) return `The diary could not be read: ${u(G).error}`
      if (!u(G).ready) return `Reading the diary…`
      if (!u(G).days.length) return u(G).empty ?? `Nothing is told yet.`
      let e = [u(Q).you ? `${u(Q).you} decided with you` : ``, u(Q).done ? `${u(Q).done} finished` : ``].filter(Boolean)
      return `${D(u(G).days.length, `day`)}, newest first${e.length ? `: ${e.join(`, `)}` : ``}.`
    }),
    $ = b(() => u(G).filters.find((e) => e.on)?.id ?? null)
  {
    let e = (e) => {
        var t = ie(),
          i = f(t),
          a = (e) => {
            var t = A(), n = l(t)
            _(`click`, n, () => H.reload()), s(e, t)
          }
        r(i, (e) => {
          u(G).phase === `FAILED` && !u(G).ready && e(a)
        })
        var o = y(i, 2),
          c = (e) => {
            var t = j(), r = l(t)
            v(() => n(r, `Reading again failed: ${u(G).error ?? ``}. This is what was read before.`)), s(e, t)
          }
        r(o, (e) => {
          u(G).phase === `FAILED` && u(G).ready && e(c)
        })
        var d = y(o, 2), m = p(d)
        {
          let e = b(() => u(G).filters.map((e) => ({ value: e.id, label: e.name })))
          ee(m, {
            label: `Show`,
            get options() {
              return u(e)
            },
            get value() {
              return u($)
            },
            onchange: (e) => H.showKind(e),
          })
        }
        h(d)
        var g = y(d, 2),
          x = (e) => {
            var t = re(), r = l(t, !0)
            v((e) => n(r, e), [() => C.find((e) => e.id === u($))?.says]), s(e, t)
          }
        r(g, (e) => {
          u($) && e(x)
        }), s(e, t)
      },
      i = b(() => u(G).ready ? String(u(Z).length) : ``),
      g = b(() => u(G).phase === `LOADING`)
    O(a, {
      name: `diary`,
      title: `History`,
      get date() {
        return W.view.dateLine
      },
      get parts() {
        return u(de)
      },
      get n() {
        return u(i)
      },
      get says() {
        return u(fe)
      },
      get busy() {
        return u(g)
      },
      more: e,
      children: (e, i) => {
        var a = V(),
          g = f(a),
          x = (e) => {
            {
              let i = (e) => {
                  {
                    let t = b(() => ne(`When`, `Day`)), n = b(() => D(u(G).days.length, `day`))
                    E(e, {
                      quiet: !0,
                      get items() {
                        return u(Y)
                      },
                      get spec() {
                        return u(t)
                      },
                      label: `What was decided and what changed the project, day by day, newest first`,
                      get slice() {
                        return `history · ${u(n) ?? ``}`
                      },
                      get open() {
                        return u(K)
                      },
                      onopen: (e) => d(K, e, !0),
                      onclose: () => d(K, null),
                      mark: (e) => e.mark,
                      nothing: `No moment matches`,
                      get view() {
                        return u(q)
                      },
                      set view(e) {
                        d(q, e, !0)
                      },
                    })
                  }
                },
                a = (e) => {
                  var i = c(),
                    a = f(i),
                    d = (e) => {
                      let i = b(() => u(X).d)
                      var a = R(),
                        c = f(a),
                        d = (e) => {
                          var t = ae(), r = l(t, !0)
                          v(() => n(r, u(X).m.text)), s(e, t)
                        }
                      r(c, (e) => {
                        u(X).m?.text && e(d)
                      })
                      var g = y(c, 2),
                        x = (e) => {
                          var t = oe(), n = l(t)
                          _(`click`, n, () => U.show(u(X).m.opens)), s(e, t)
                        }
                      r(g, (e) => {
                        u(X).m?.opens && e(x)
                      })
                      var S = y(g, 2), C = p(S), w = l(C, !0)
                      h(S)
                      var T = y(S, 2),
                        E = (e) => {
                          var a = L(),
                            c = p(a),
                            d = (e) => {
                              var r = ce()
                              o(r, 21, () => u(i).lines, (e) => e.key, (e, t) => {
                                var r = se()
                                let i
                                var a = y(p(r)), o = l(a, !0), c = y(a, 2), d = l(c, !0)
                                h(r),
                                  v(() => {
                                    i = m(r, ``, i, { "--line": u(t).paint }), n(o, u(t).name), n(d, u(t).says)
                                  }),
                                  s(e, r)
                              }),
                                h(r),
                                v(() => t(r, `aria-label`, `Lines of work on ${u(i).date ?? ``}`)),
                                s(e, r)
                            },
                            f = (e) => {
                              var t = M()
                              s(e, t)
                            }
                          r(c, (e) => {
                            u(i).lines.length ? e(d) : e(f, -1)
                          })
                          var g = y(c, 2),
                            b = (e) => {
                              var r = P()
                              o(r, 21, () => u(i).records, (e) => e.id, (e, t) => {
                                var r = N(), i = p(r), a = l(i, !0), o = y(i)
                                h(r),
                                  v(() => {
                                    n(a, u(t).when), n(o, ` ${u(t).title ?? ``}${u(t).text ? ` · ${u(t).text}` : ``}`)
                                  }),
                                  s(e, r)
                              }),
                                h(r),
                                v(() => t(r, `aria-label`, `Machine records of ${u(i).date ?? ``}`)),
                                s(e, r)
                            }
                          r(g, (e) => {
                            u(i).records.length && e(b)
                          })
                          var x = y(g, 2),
                            S = (e) => {
                              var r = I()
                              o(r, 23, () => u(i).noted, (e, t) => `${e.ref}#${t}`, (e, t) => {
                                var r = F(), i = p(r), a = l(i)
                                h(r), v(() => n(a, `${u(t).done ? `Finished: ` : ``}${u(t).title ?? ``}`)), _(`click`, i, () => U.show(u(t).ref)), s(e, r)
                              }),
                                h(r),
                                v(() => t(r, `aria-label`, `Noted on ${u(i).date ?? ``}`)),
                                s(e, r)
                            }
                          r(x, (e) => {
                            u(i).noted.length && e(S)
                          }),
                            h(a),
                            s(e, a)
                        }
                      r(T, (e) => {
                        u(i).open && e(E)
                      }),
                        v(() => {
                          t(C, `aria-expanded`, u(i).open), n(w, u(i).open ? `Hide who worked on what` : `Who worked on what that day`)
                        }),
                        _(`click`, C, () => H.toggle(u(i).place)),
                        s(e, a)
                    }
                  r(a, (e) => {
                    u(X) && e(d)
                  }), s(e, i)
                },
                g = b(() => !!u(X)),
                x = b(() => u(X) ? `${u(X).d.name} · ${u(X).d.date}${u(X).m?.when ? ` · ${u(X).m.when}` : ``}` : ``),
                S = b(() => u(X) ? u(X).m?.title ?? `${u(X).d.quiet}` : ``)
              k(e, {
                get open() {
                  return u(g)
                },
                get kind() {
                  return u(x)
                },
                get title() {
                  return u(S)
                },
                onclose: () => d(K, null),
                list: i,
                detail: a,
                $$slots: { list: !0, detail: !0 },
              })
            }
          }
        r(g, (e) => {
          u(G).ready && u(Y).length && e(x)
        })
        var S = y(g, 2),
          C = (e) => {
            var t = c(),
              i = f(t),
              a = (e) => {
                var t = z(), n = l(t)
                _(`click`, n, () => H.showEarlier()), s(e, t)
              },
              o = (e) => {
                var t = B(), r = l(t, !0)
                v(() => n(r, u(G).end)), s(e, t)
              }
            r(i, (e) => {
              u(G).earlier ? e(a) : u(G).end && e(o, 1)
            }), s(e, t)
          }
        r(S, (e) => {
          u(G).ready && e(C)
        }), s(e, a)
      },
      $$slots: { more: !0, default: !0 },
    })
  }
  e()
}
g([`click`])
export { H as default }
