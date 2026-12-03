import {
  _t as p,
  At as e,
  at as m,
  Dt as t,
  dt as h,
  E as n,
  gt as g,
  ht as _,
  it as v,
  J as r,
  jt as y,
  K as i,
  mt as b,
  nt as x,
  Ot as a,
  Q as o,
  rt as S,
  S as s,
  Tt as c,
  tt as C,
  U as l,
  ut as w,
  vt as T,
  W as u,
  wt as E,
  X as d,
  yt as D,
  Z as f,
} from "./runtime-Bi5JbOE1.js"
import { fi as O } from "./core-DG5PlLrL.js"
var k = o(`<strong> </strong> `, 1),
  A = o(`<p class="says svelte-xgyych"> </p>`),
  j = o(`<p class="says svelte-xgyych">It has gone quiet. Looking shows what it holds; releasing frees its items for another agent.</p>`),
  ee = o(`<p class="note svelte-xgyych">Reading it…</p>`),
  te = o(`<p class="note svelte-xgyych">Its text could not be read.</p>`),
  M = o(`<p class="says detail svelte-xgyych"> </p>`),
  N = o(` <button type="button" class="plain svelte-xgyych"> </button>`, 1),
  P = o(`<p class="note svelte-xgyych">Waiting on it: <!> </p>`),
  F = o(
    `<li><button type="button" class="choice svelte-xgyych"><kbd class="svelte-xgyych"> </kbd><span class="label svelte-xgyych"> </span> <span class="does svelte-xgyych"> </span></button></li>`,
  ),
  I = o(
    `<label class="box svelte-xgyych">Or write your own answer <textarea rows="3" placeholder="Your answer" class="svelte-xgyych"></textarea></label> <button type="button" class="choice send svelte-xgyych"><span class="label svelte-xgyych">Send my answer</span> <span class="does svelte-xgyych"> </span></button>`,
    1,
  ),
  L = o(`<p class="note svelte-xgyych">The bridge cannot settle this one. Tell the agent: <code> </code></p>`),
  R = o(
    `<article class="card svelte-xgyych"><p class="kind svelte-xgyych"> </p> <h3 class="svelte-xgyych"> </h3> <p class="unblocks svelte-xgyych" data-part="unblocks"><!>.</p> <!> <!> <!> <ul class="choices svelte-xgyych"></ul> <!></article>`,
  ),
  z = o(
    `<p class="note svelte-xgyych"> </p> <button type="button" class="choice svelte-xgyych"><span class="label svelte-xgyych">Take them now</span></button>`,
    1,
  ),
  B = o(
    `<div class="card done svelte-xgyych" data-part="decide-empty"><p class="says svelte-xgyych"> </p> <!> <button type="button" class="choice svelte-xgyych"><span class="label svelte-xgyych">Back to Now</span></button></div>`,
  ),
  V = o(`<p class="error svelte-xgyych" role="alert"> </p>`),
  H = o(`<div class="toast svelte-xgyych" role="status" data-part="undo"><span> </span> <button type="button" class="svelte-xgyych">Undo (u)</button></div>`),
  U = o(
    `<div class="decide svelte-xgyych" role="dialog" aria-modal="true" aria-labelledby="decide-h" data-part="decide"><header class="svelte-xgyych"><h2 id="decide-h" class="svelte-xgyych">Decide</h2> <span class="count svelte-xgyych"> </span> <button type="button" class="close svelte-xgyych">Close (Esc)</button></header> <!> <!> <!></div>`,
  )
function W(o, x) {
  a(x, !0)
  let { decide: W, items: G } = O(), K = E(() => W.view), q = E(() => m(K).card), J = D({}), Y = E(() => m(K).pending[0] ?? null)
  h(() => {
    m(K).open && m(q) && W.want()
  })
  let X = (e) => {
      if (!m(K).open || e.metaKey || e.ctrlKey || e.altKey) return
      let t = !!e.target?.closest(`input, textarea, select, [contenteditable]`)
      if (e.key === `Escape`) W.close()
      else if (t) return
      else if (e.key === `1` || e.key === `2` || e.key === `3`) W.choose(e.key)
      else if (e.key === `u`) W.undo()
      else return
      e.preventDefault()
    },
    ne = () => {
      m(q) && (W.choose(`typed`, J[m(q).row.key] ?? ``), J[m(q).row.key] = ``)
    }
  var Z = f()
  v(`keydown`, b, X)
  var Q = g(Z),
    $ = (t) => {
      var a = U(), o = _(a), h = T(_(o), 2), v = p(h, !0), b = T(h, 2)
      y(o)
      var x = T(o, 2),
        D = (t) => {
          let a = E(() => m(q).row)
          var o = R(),
            h = _(o),
            v = p(h, !0),
            b = T(h, 2),
            x = p(b, !0),
            D = T(b, 2),
            O = _(D),
            z = (e) => {
              var t = k(), n = g(t), i = p(n, !0), a = T(n)
              w(() => {
                r(i, m(q).unblocks), r(a, ` open ${m(q).unblocks === 1 ? `item waits` : `items wait`} on this`)
              }), d(e, t)
            },
            B = (e) => {
              var t = C(`No open item waits on this`)
              d(e, t)
            }
          i(O, (e) => {
            m(q).unblocks ? e(z) : e(B, -1)
          }),
            e(),
            y(D)
          var V = T(D, 2),
            H = (e) => {
              var t = A(), n = p(t, !0)
              w(() => r(n, m(a).why)), d(e, t)
            }
          i(V, (e) => {
            m(a).why && e(H)
          })
          var U = T(V, 2),
            Y = (e) => {
              var t = j()
              d(e, t)
            },
            X = (e) => {
              var t = f(),
                n = g(t),
                a = (e) => {
                  var t = ee()
                  d(e, t)
                },
                o = (e) => {
                  var t = te()
                  d(e, t)
                },
                s = (e) => {
                  var t = f(), n = g(t)
                  l(n, 17, () => m(K).evidence.lines, u, (e, t) => {
                    var n = M(), i = p(n, !0)
                    w(() => r(i, m(t))), d(e, n)
                  }), d(e, t)
                }
              i(n, (e) => {
                m(K).evidence.phase === `READING` ? e(a) : m(K).evidence.phase === `FAILED` ? e(o, 1) : e(s, -1)
              }), d(e, t)
            }
          i(U, (e) => {
            m(a).helper ? e(Y) : m(K).evidence && e(X, 1)
          })
          var Z = T(U, 2),
            Q = (t) => {
              var n = P(), i = T(_(n))
              l(i, 18, () => m(q).unblocked.slice(0, 4), (e) => e, (t, n, i) => {
                e()
                var a = N(), o = g(a, !0), s = T(o), c = p(s, !0)
                w((e) => {
                  r(o, m(i) ? `, ` : ``), r(c, e)
                }, [() => n.split(`/`)[1]?.replace(/-/g, ` `) ?? n]),
                  S(`click`, s, () => G.show(n)),
                  d(t, a)
              })
              var a = T(i, 1, !0)
              y(n), w(() => r(a, m(q).unblocked.length > 4 ? ` and ${m(q).unblocked.length - 4} more` : ``)), d(t, n)
            }
          i(Z, (e) => {
            m(q).unblocked.length && e(Q)
          })
          var $ = T(Z, 2)
          l($, 21, () => m(q).choices, (e) => e.key, (e, t) => {
            var i = F(), a = _(i), o = _(a), s = p(o, !0), c = T(o), l = p(c, !0), u = T(c, 2), f = p(u, !0)
            y(a),
              y(i),
              w(() => {
                n(a, `data-choice`, m(t).key), r(s, m(t).key), r(l, m(t).label), r(f, m(t).does)
              }),
              S(`click`, a, () => W.choose(m(t).key)),
              d(e, i)
          }), y($)
          var re = T($, 2),
            ie = (e) => {
              var t = I(), n = g(t), i = T(_(n))
              c(i), y(n)
              var o = T(n, 2), l = T(_(o), 2), u = p(l)
              y(o),
                w((e) => {
                  o.disabled = e,
                    r(
                      u,
                      `Records it as your answer; ${
                        m(q).unblocks
                          ? `${m(q).unblocks} open ${m(q).unblocks === 1 ? `item` : `items`} waiting on it can start`
                          : `no open item waits on it yet`
                      }.`,
                    )
                }, [() => !(J[m(a).key] ?? ``).trim()]),
                s(i, () => J[m(a).key], (e) => J[m(a).key] = e),
                S(`click`, o, ne),
                d(e, t)
            },
            ae = (e) => {
              var t = L(), n = T(_(t)), i = p(n, !0)
              y(t), w(() => r(i, m(q).tell)), d(e, t)
            }
          i(re, (e) => {
            m(q).typed ? e(ie) : m(q).tell && e(ae, 1)
          }),
            y(o),
            w(() => {
              n(o, `data-kind`, m(a).kind), n(o, `data-key`, m(a).key), r(v, m(a).label), r(x, m(a).title)
            }),
            d(t, o)
        },
        O = (e) => {
          var t = B(),
            n = _(t),
            a = p(n, !0),
            o = T(n, 2),
            s = (e) => {
              var t = z(), n = g(t), i = p(n), a = T(n, 2)
              w(() => r(i, `${m(K).deferred ?? ``} put off for later.`)), S(`click`, a, () => W.bringBack()), d(e, t)
            }
          i(o, (e) => {
            m(K).deferred && e(s)
          })
          var c = T(o, 2)
          y(t), w(() => r(a, m(K).finished)), S(`click`, c, () => W.close()), d(e, t)
        }
      i(x, (e) => {
        m(q) ? e(D) : e(O, -1)
      })
      var X = T(x, 2),
        Z = (e) => {
          var t = V(), n = p(t, !0)
          w(() => r(n, m(K).error)), d(e, t)
        }
      i(X, (e) => {
        m(K).error && e(Z)
      })
      var Q = T(X, 2),
        $ = (e) => {
          var t = H(), n = _(t), i = p(n), a = T(n, 2)
          y(t), w((e) => r(i, `${m(Y).said ?? ``}. Written in ${e ?? ``} s.`), [() => W.secondsLeft(m(Y))]), S(`click`, a, () => W.undo(m(Y).id)), d(e, t)
        }
      i(Q, (e) => {
        m(Y) && e($)
      }),
        y(a),
        w(() => r(v, m(q) ? `${m(K).position} of ${m(K).total}` : ``)),
        S(`click`, b, () => W.close()),
        d(t, a)
    }
  i(Q, (e) => {
    m(K).open && e($)
  }),
    d(o, Z),
    t()
}
x([`click`])
export { W as default }
