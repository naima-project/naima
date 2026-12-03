import {
  $ as e,
  _t as p,
  At as t,
  at as m,
  bt as h,
  Dt as n,
  dt as g,
  E as r,
  gt as _,
  h as v,
  ht as y,
  it as b,
  J as i,
  j as x,
  jt as S,
  K as a,
  M as o,
  m as C,
  mt as w,
  nt as T,
  Ot as s,
  ot as E,
  Q as c,
  rt as D,
  U as l,
  ut as O,
  vt as k,
  W as u,
  wt as A,
  X as d,
  xt as ee,
  Z as f,
} from "./runtime-Bi5JbOE1.js"
import { et as te, fi as ne, Mr as j, p as M, yt as N } from "./core-DG5PlLrL.js"
import { n as P, t as F } from "./rows-CI_ZVgcN.js"
import { t as I } from "./Beside-3qgyI4Zr.js"
var L = e(`<circle stroke-width="3"></circle>`),
  R = c(
    `<span class="ring svelte-171vdb2" aria-hidden="true"><svg viewBox="0 0 136 136" focusable="false" class="svelte-171vdb2"><circle class="track svelte-171vdb2" cx="68" cy="68" fill="none" stroke-width="8"></circle><!></svg> <span class="n svelte-171vdb2"> </span></span>`,
  )
function z(e, t) {
  s(t, !0)
  let a = v(t, `opened`, 3, ``),
    c = v(t, `near`, 3, ``),
    u = A(() => t.beads.slice(0, 24)),
    f = (e, t) => {
      let n = e / Math.max(t, 1) * 2 * Math.PI - Math.PI / 2
      return { x: 68 + 60 * Math.cos(n), y: 68 + 60 * Math.sin(n) }
    }
  var h = R(), g = y(h), _ = y(g)
  r(_, `r`, 60)
  var b = k(_)
  l(b, 19, () => m(u), (e) => e.key, (e, t, n) => {
    let i = A(() => f(m(n), m(u).length))
    var s = L()
    let l, p
    O(() => {
      l = o(s, 0, `bead svelte-171vdb2`, null, l, { opened: m(t).key === a() || m(t).key === c() }),
        r(s, `data-mark`, m(t).mark),
        r(s, `data-kind`, m(t).kind),
        r(s, `cx`, m(i).x),
        r(s, `cy`, m(i).y),
        r(s, `r`, m(t).key === a() || m(t).key === c() ? 9 : 6.5),
        p = x(s, ``, p, { "--i": m(n) })
    }), d(e, s)
  }), S(g)
  var C = k(g, 2), w = p(C, !0)
  S(h), O(() => i(w, t.beads.length || ``)), d(e, h), n()
}
var B = c(`<h2 id="screen-h">Waiting for you</h2>`),
  re = c(`<p class="date svelte-1hzqhxs"> </p>`),
  ie = c(`<p class="caption svelte-1hzqhxs" role="status">Reading what waits for you…</p>`),
  ae = c(`<p class="caption svelte-1hzqhxs" role="status">Nothing waits for you. The agents have all they need.</p>`),
  V = c(`<p class="caption error svelte-1hzqhxs" role="alert"> </p>`),
  oe = c(`<!> <!>`, 1),
  se = c(`<p class="caption headline svelte-1hzqhxs"> </p>`),
  ce = c(`<p class="caption svelte-1hzqhxs" role="status">The agents have all they need.</p>`),
  le = c(
    `<header class="head svelte-1hzqhxs" data-part="head"><div class="ring svelte-1hzqhxs"><!></div> <div class="words svelte-1hzqhxs"><p class="title svelte-1hzqhxs" aria-hidden="true"> </p> <!> <!></div></header>`,
  ),
  ue = c(`<span class="dot svelte-1hzqhxs"></span>`),
  de = c(`<p class="unblocks svelte-1hzqhxs"><span class="dots svelte-1hzqhxs" aria-hidden="true"></span> <span> </span></p>`),
  fe = c(`<button class="quiet svelte-1hzqhxs" type="button"> </button>`),
  pe = c(`<button class="go svelte-1hzqhxs" type="button"><span class="words svelte-1hzqhxs"> </span> <span aria-hidden="true">→</span></button>`),
  me = c(`<a class="svelte-1hzqhxs"> </a>`),
  he = c(`<span class="svelte-1hzqhxs"> </span>`),
  ge = c(`<p class="wait svelte-1hzqhxs"><!></p>`),
  _e = c(`<p class="caption svelte-1hzqhxs"> </p>`),
  ve = c(`<p class="svelte-1hzqhxs"><a class="quiet-link svelte-1hzqhxs">Its page</a></p>`),
  ye = c(`<div class="context svelte-1hzqhxs"><!> <!> <!></div>`),
  be = c(
    `<p class="why svelte-1hzqhxs"> </p> <!> <div><p class="actions svelte-1hzqhxs"><button class="go svelte-1hzqhxs" type="button" data-part="bring"><span class="words svelte-1hzqhxs">Bring it to the chat</span> <span aria-hidden="true">→</span></button> <!></p> <div class="status svelte-1hzqhxs"><p class="said svelte-1hzqhxs" tabindex="-1" role="status" data-part="sent"> </p> <p class="after svelte-1hzqhxs"><!></p></div></div> <!>`,
    1,
  ),
  xe = c(`<hr class="rule svelte-1hzqhxs"/> <!>`, 1),
  Se = c(`<section><!> <div class="wall svelte-1hzqhxs"><!> <!></div></section>`)
function Ce(e, c) {
  s(c, !0)
  let x = v(c, `staged`, 3, !1),
    T = ne(),
    { items: L, motion: R, meetings: Ce, stage: H, work: U } = T,
    W = A(() => T.waiting),
    G = A(() => m(W).view),
    K = A(() => m(G).entries),
    q = A(() => m(G).opened),
    J = ee(``)
  C(() => {
    let e = setInterval(() => m(W).tock(), 6e4)
    return () => clearInterval(e)
  }),
    g(() => {
      m(G).ready && m(q) && !m(K).some((e) => e.key === m(q)) && m(W).settled()
    }),
    g(() => {
      if (!m(J) || m(G).shown !== `SENT` || m(q) !== m(J)) return
      let e = m(J)
      h(J, ``), E().then(() => document.getElementById(`said-${e}`)?.focus())
    })
  let Y = (e) => {
      h(J, e.key, !0), m(W).bring(e.key) || h(J, ``)
    },
    we = (e) => {
      let t = e.target
      x() || e.key !== `Escape` || e.defaultPrevented || !m(q) || t?.closest(`input, textarea, select, [contenteditable], dialog`) ||
        (m(W).fold(), e.preventDefault())
    },
    Te = A(() => m(q) || null),
    X = A(() => m(K).find((e) => e.key === m(q)) ?? null),
    Ee = A(() => m(K).length === 1 ? `1 entry` : `${m(K).length} entries`),
    De = (e) => Math.min(e, 12),
    Z = j(`ITEM`),
    Oe = (e) => !!e.meeting && !e.why.includes(e.meeting.title),
    ke = (e) => e.unblocked.length > 0 || Oe(e) || Z && !e.ref.startsWith(`helper:`),
    Ae = (e) => m(W).view.sending === e.key ? `sending` : e.raised?.state === `sent` ? `sent` : e.raised?.state === `in-chat` ? `in-chat` : `waiting`,
    je = A(() => m(K).map((e) => ({ key: e.key, text: e.sentence, aside: e.raised ? m(W).view.raised(e) : m(W).view.age(e), mark: N(Ae(e), e.kind) })))
  var Q = Se()
  b(`keydown`, w, we)
  let Me
  var Ne = y(Q),
    Pe = (e) => {
      var t = B()
      d(e, t)
    }
  a(Ne, (e) => {
    x() || e(Pe)
  })
  var Fe = k(Ne, 2),
    $ = y(Fe),
    Ie = (e) => {
      var t = re(), n = p(t, !0)
      O(() => i(n, m(G).past ? T.home.view.dateLine : Ce.view.dateLine)), d(e, t)
    }
  a($, (e) => {
    x() || e(Ie)
  })
  var Le = k($, 2),
    Re = (e) => {
      var t = ie()
      d(e, t)
    },
    ze = (e) => {
      var n = oe(),
        s = _(n),
        c = (e) => {
          var t = oe(),
            n = _(t),
            r = (e) => {
              var t = ae()
              d(e, t)
            }
          a(n, (e) => {
            m(K).length || e(r)
          })
          var o = k(n, 2),
            s = (e) => {
              var t = V(), n = p(t)
              O(() => i(n, `What waits could not be read: ${m(G).error ?? ``}`)), d(e, t)
            }
          a(o, (e) => {
            m(G).error && e(s)
          }), d(e, t)
        },
        h = (e) => {
          var t = le(), n = y(t), o = y(n)
          {
            let e = A(() => m(K).map((e) => ({ key: e.key, mark: Ae(e), kind: e.kind })))
            z(o, {
              get beads() {
                return m(e)
              },
              get opened() {
                return m(q)
              },
              near: ``,
            })
          }
          S(n)
          var s = k(n, 2),
            c = y(s),
            l = p(c, !0),
            u = k(c, 2),
            f = (e) => {
              var t = se(), n = p(t, !0)
              O(() => i(n, m(G).headline.says)), d(e, t)
            },
            h = (e) => {
              var t = ce()
              d(e, t)
            }
          a(u, (e) => {
            m(K).length ? e(f) : e(h, -1)
          })
          var g = k(u, 2),
            _ = (e) => {
              var t = V(), n = p(t)
              O(() => i(n, `What waits could not be read: ${m(G).error ?? ``}`)), d(e, t)
            }
          a(g, (e) => {
            m(G).error && e(_)
          }),
            S(s),
            S(t),
            O(() => {
              r(t, `data-calm`, m(K).length ? void 0 : ``), i(l, m(K).length ? `Waiting for you` : `Nothing waits for you.`)
            }),
            d(e, t)
        }
      a(s, (e) => {
        x() ? e(c) : e(h, -1)
      })
      var g = k(s, 2),
        v = (e) => {
          {
            let t = A(() => F(m(je))), n = A(P), r = A(() => H.view.item || null)
            M(e, {
              get items() {
                return m(t)
              },
              get spec() {
                return m(n)
              },
              label: `What waits for you, the longest waiting first`,
              get open() {
                return m(r)
              },
              onopen: (e) => H.item(e),
              onclose: () => H.list(),
              mark: (e) => e.mark,
              get view() {
                return U.views.waiting
              },
              set view(e) {
                U.views.waiting = e
              },
              get saved() {
                return U.saved.waiting.saved
              },
              set saved(e) {
                U.saved.waiting.saved = e
              },
            })
          }
        },
        b = (e) => {
          var n = xe(), s = k(_(n), 2)
          {
            let e = (e) => {
                {
                  let t = A(() => F(m(je))), n = A(P)
                  M(e, {
                    quiet: !0,
                    get items() {
                      return m(t)
                    },
                    get spec() {
                      return m(n)
                    },
                    label: `What waits for you, the longest waiting first`,
                    get slice() {
                      return `waiting · ${m(Ee) ?? ``}`
                    },
                    get open() {
                      return m(Te)
                    },
                    onopen: (e) => m(W).open(e),
                    onclose: () => m(W).fold(),
                    mark: (e) => e.mark,
                    get view() {
                      return U.views.waiting
                    },
                    set view(e) {
                      U.views.waiting = e
                    },
                    get saved() {
                      return U.saved.waiting.saved
                    },
                    set saved(e) {
                      U.saved.waiting.saved = e
                    },
                  })
                }
              },
              n = (e) => {
                var n = f(),
                  s = _(n),
                  c = (e) => {
                    let n = A(() => m(X)), s = A(() => m(G).shown === `REVEALED`), c = A(() => m(G).shown === `SENT`), f = A(() => m(G).outcome(m(n)))
                    var h = be(),
                      g = _(h),
                      v = p(g),
                      b = k(g, 2),
                      x = (e) => {
                        var t = de(), r = y(t)
                        l(r, 21, () => ({ length: De(m(n).unblocked.length) }), u, (e, t) => {
                          var n = ue()
                          d(e, n)
                        }), S(r)
                        var a = k(r, 2), o = p(a)
                        S(t),
                          O((e) => i(o, `${e ?? ``} ${m(n).unblocked.length === 1 ? `waits` : `wait`} on it`), [() => te(m(n).unblocked.length, `item`)]),
                          d(e, t)
                      }
                    a(b, (e) => {
                      m(n).unblocked.length && e(x)
                    })
                    var C = k(b, 2)
                    let w
                    var T = y(C),
                      E = y(T),
                      ee = k(E, 2),
                      j = (e) => {
                        var t = fe(), a = p(t, !0)
                        O(() => {
                          r(t, `aria-expanded`, m(s)), i(a, m(s) ? `Less` : `Its context`)
                        }),
                          D(`click`, t, () => m(s) ? m(W).open(m(n).key) : m(W).reveal()),
                          d(e, t)
                      },
                      ne = A(() => ke(m(n)))
                    a(ee, (e) => {
                      m(ne) && e(j)
                    }), S(T)
                    var M = k(T, 2),
                      N = y(M),
                      P = p(N, !0),
                      F = k(N, 2),
                      I = y(F),
                      R = (e) => {
                        var r = pe(), a = y(r), o = p(a, !0)
                        t(2), S(r), O(() => i(o, m(f).tone === `danger` ? `Try again` : `Bring it to the chat`)), D(`click`, r, () => Y(m(n))), d(e, r)
                      }
                    a(I, (e) => {
                      m(c) && m(f).send && e(R)
                    }),
                      S(F),
                      S(M),
                      S(C)
                    var z = k(C, 2),
                      B = (e) => {
                        var t = ye(), o = y(t)
                        l(o, 17, () => m(n).unblocked, (e) => e.ref, (e, t) => {
                          var n = ge(),
                            o = y(n),
                            s = (e) => {
                              var n = me(), a = p(n, !0)
                              O(() => {
                                r(n, `href`, `#item/${m(t).ref ?? ``}`), i(a, m(t).title)
                              }),
                                D(`click`, n, (e) => {
                                  e.metaKey || e.ctrlKey || e.shiftKey || (e.preventDefault(), L.show(m(t).ref))
                                }),
                                d(e, n)
                            },
                            c = (e) => {
                              var n = he(), r = p(n, !0)
                              O(() => i(r, m(t).title)), d(e, n)
                            }
                          a(o, (e) => {
                            Z ? e(s) : e(c, -1)
                          }),
                            S(n),
                            d(e, n)
                        })
                        var s = k(o, 2),
                          c = (e) => {
                            var t = _e(), r = p(t)
                            O((e) => i(r, `On the meeting ${m(n).meeting.title ?? ``}, ${e ?? ``}.`), [
                              () => m(n).meeting.when === `Whenever you're ready` ? `whenever you're ready` : m(n).meeting.when.toLowerCase(),
                            ]), d(e, t)
                          },
                          u = A(() => m(n).meeting && Oe(m(n)))
                        a(s, (e) => {
                          m(u) && e(c)
                        })
                        var f = k(s, 2),
                          h = (e) => {
                            var t = ve(), i = p(t)
                            O(() => r(i, `href`, `#item/${m(n).ref ?? ``}`)),
                              D(`click`, i, (e) => {
                                e.metaKey || e.ctrlKey || e.shiftKey || (e.preventDefault(), L.show(m(n).ref))
                              }),
                              d(e, t)
                          },
                          g = A(() => Z && !m(n).ref.startsWith(`helper:`))
                        a(f, (e) => {
                          m(g) && e(h)
                        }),
                          S(t),
                          d(e, t)
                      }
                    a(z, (e) => {
                      m(s) && e(B)
                    }),
                      O(() => {
                        i(v, `${m(n).label ?? ``}${m(n).why ? `. ${m(n).why}` : `.`}`),
                          w = o(C, 1, `stage svelte-1hzqhxs`, null, w, { sent: m(c) }),
                          T.inert = m(c),
                          E.disabled = !!m(G).past,
                          M.inert = !m(c),
                          r(N, `data-tone`, m(f).tone),
                          r(N, `id`, `said-${m(n).key ?? ``}`),
                          i(P, m(c) ? m(f).says : ``)
                      }),
                      D(`click`, E, () => Y(m(n))),
                      d(e, h)
                  }
                a(s, (e) => {
                  m(X) && e(c)
                }), d(e, n)
              },
              c = A(() => !!m(X)),
              h = A(() => m(X) ? m(X).label : ``),
              g = A(() => m(X)?.sentence ?? ``)
            I(s, {
              get open() {
                return m(c)
              },
              get kind() {
                return m(h)
              },
              get title() {
                return m(g)
              },
              onclose: () => m(W).fold(),
              list: e,
              detail: n,
              $$slots: { list: !0, detail: !0 },
            })
          }
          d(e, n)
        }
      a(g, (e) => {
        m(K).length && x() ? e(v) : m(K).length && e(b, 1)
      }), d(e, n)
    }
  a(Le, (e) => {
    m(G).ready ? e(ze, -1) : e(Re)
  }),
    S(Fe),
    S(Q),
    O(() => {
      Me = o(Q, 1, `waiting svelte-1hzqhxs`, null, Me, { staged: x() }),
        r(Q, `aria-labelledby`, x() ? void 0 : `screen-h`),
        r(Q, `aria-label`, x() ? `Waiting for you` : void 0),
        r(Q, `aria-busy`, !m(G).ready)
    }),
    d(e, Q),
    n()
}
T([`click`])
export { Ce as default }
