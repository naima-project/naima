import {
  _t as p,
  at as m,
  Dt as e,
  E as t,
  f as h,
  gt as g,
  ht as _,
  J as n,
  j as v,
  jt as y,
  K as r,
  M as i,
  nt as b,
  O as a,
  Ot as o,
  Q as s,
  R as c,
  rt as x,
  T as l,
  tt as S,
  U as u,
  ut as C,
  vt as w,
  wt as T,
  X as d,
  Z as f,
  z as E,
} from "./runtime-Bi5JbOE1.js"
import { fi as O, Lt as D, ri as k } from "./core-DG5PlLrL.js"
var A = (e) => e
function ee(e, { delay: t = 0, duration: n = 400, easing: r = A } = {}) {
  let i = +getComputedStyle(e).opacity
  return { delay: t, duration: n, easing: r, css: (e) => `opacity: ${e * i}` }
}
var j = s(`<button class="quiet svelte-v65u8s" type="button">No date</button>`),
  M = s(
    `<label class="date svelte-v65u8s"><span class="faint svelte-v65u8s"> </span> <input type="date" data-part="meeting-date" class="svelte-v65u8s"/></label> <!>`,
    1,
  ),
  N = s(`<p class="faint svelte-v65u8s" role="status"> </p>`),
  P = s(`<span class="faint svelte-v65u8s">Click it to bring it into the chat.</span>`),
  F = s(
    `<p class="kind svelte-v65u8s"> </p> <button class="go svelte-v65u8s" type="button" data-part="bring-question"><span class="words svelte-v65u8s"> </span></button> <p class="said svelte-v65u8s" role="status" data-part="question-says"><!></p>`,
    1,
  ),
  I = s(`<button class="back svelte-v65u8s" type="button"> </button>`),
  L = s(`<li><!></li>`),
  R = s(`<ol class="questions svelte-v65u8s" aria-label="Its questions, the one up first"></ol>`),
  z = s(`<p class="empty svelte-v65u8s">Nothing left on this meeting.</p>`),
  B = s(
    `<article class="meeting svelte-v65u8s" data-part="stage-meeting"><p class="when svelte-v65u8s"><span> </span> <!></p> <!> <div class="rule svelte-v65u8s" aria-hidden="true"></div> <!></article>`,
  ),
  V = s(`<p class="empty svelte-v65u8s">This meeting is not there any more.</p>`)
function H(s, b) {
  o(b, !0)
  let { meetingHeld: A, meetingDate: H } = O(),
    U = T(() => A.view),
    W = T(() => m(U).held),
    G = T(() => H.view),
    K = T(() => m(U).up ? [m(U).up, ...m(U).behind] : []),
    q = () => typeof matchMedia == `function` && matchMedia(`(prefers-reduced-motion: reduce)`).matches,
    J = (e) => q() ? 0 : parseFloat(getComputedStyle(document.documentElement).getPropertyValue(e)) || 0,
    Y = T(() => m(W) && m(G).name === m(W).key && m(G).place !== `REST` ? m(G).day : m(W)?.on ?? ``),
    X = (e) => {
      let t = e.currentTarget.value
      m(W) && t && H.choose(m(W).key, t)
    }
  var Z = f(),
    Q = g(Z),
    $ = (e) => {
      var o = B(),
        s = _(o),
        f = _(s),
        b = p(f),
        T = w(f, 2),
        O = (e) => {
          var t = M(), i = g(t), o = _(i), s = p(o, !0), c = w(o, 2)
          l(c), y(i)
          var u = w(i, 2),
            f = (e) => {
              var t = j()
              C(() => t.disabled = m(G).place === `SENT`), x(`click`, t, () => H.choose(m(W).key, ``)), d(e, t)
            }
          r(u, (e) => {
            m(Y) && e(f)
          }),
            C(() => {
              n(s, m(Y) ? `Date` : `Give it a date`), a(c, m(Y)), c.disabled = m(G).place === `SENT`
            }),
            x(`change`, c, X),
            d(e, t)
        }
      r(T, (e) => {
        m(W).datable && m(W).key && e(O)
      }), y(s)
      var V = w(s, 2),
        q = (e) => {
          var t = N(), r = p(t, !0)
          C(() => n(r, m(G).says)), d(e, t)
        }
      r(V, (e) => {
        m(G).says && m(G).name === m(W).key && e(q)
      })
      var Z = w(V, 4),
        Q = (e) => {
          var a = R()
          u(a, 31, () => m(K), (e) => e.ref, (e, a, o) => {
            var s = L()
            let l
            var u = _(s),
              f = (e) => {
                var t = F(), i = g(t), o = p(i, !0), s = w(i, 2), c = _(s), l = p(c, !0)
                y(s)
                var u = w(s, 2),
                  f = _(u),
                  h = (e) => {
                    var t = S()
                    C(() => n(t, m(U).says)), d(e, t)
                  },
                  v = (e) => {
                    var t = P()
                    d(e, t)
                  }
                r(f, (e) => {
                  m(U).says ? e(h) : e(v, -1)
                }),
                  y(u),
                  C((e) => {
                    n(o, e), s.disabled = !m(U).can, n(l, m(a).title)
                  }, [() => k(m(a).ref).label]),
                  x(`click`, s, () => A.bring()),
                  d(e, t)
              },
              b = (e) => {
                var r = I(), i = p(r, !0)
                C(() => {
                  r.disabled = !m(U).can && m(U).state === `BRINGING`, t(r, `aria-label`, `Bring it into the chat: ${m(a).title ?? ``}`), n(i, m(a).title)
                }),
                  x(`click`, r, () => A.ask(m(a).ref)),
                  d(e, r)
              }
            r(u, (e) => {
              m(o) === 0 ? e(f) : e(b, -1)
            }),
              y(s),
              C((e) => {
                l = i(s, 1, `q svelte-v65u8s`, null, l, { up: m(o) === 0 }), v(s, `--i: ${e ?? ``}`)
              }, [() => Math.min(m(o), 4)]),
              c(s, () => h, () => ({ duration: J(`--motion-duration-swipe`) })),
              E(2, s, () => ee, () => ({ duration: J(`--motion-duration-normal`) })),
              d(e, s)
          }),
            y(a),
            d(e, a)
        },
        $ = (e) => {
          var t = z()
          d(e, t)
        }
      r(Z, (e) => {
        m(K).length ? e(Q) : e($, -1)
      }),
        y(o),
        C((e, r) => {
          t(o, `aria-label`, m(W).title), t(o, `data-up`, m(U).state), t(o, `data-bring`, e), n(b, `${m(W).when ?? ``}${r ?? ``}`)
        }, [
          () =>
            m(W).key
              ? JSON.stringify({
                kind: `meeting`,
                id: m(W).key,
                label: m(W).title,
                text: `${m(W).title}, ${m(W).when}${m(W).questions.length ? `, ${D(m(W).questions.length)}` : ``}`,
              })
              : void 0,
          () => m(W).questions.length ? ` · ${D(m(W).questions.length)}` : ``,
        ]),
        d(e, o)
    },
    te = (e) => {
      var t = V()
      d(e, t)
    }
  r(Q, (e) => {
    m(W) ? e($) : e(te, -1)
  }),
    d(s, Z),
    e()
}
b([`change`, `click`])
export { H as default }
