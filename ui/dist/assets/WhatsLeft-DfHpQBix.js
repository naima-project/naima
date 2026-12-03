import {
  _t as d,
  at as f,
  Dt as e,
  E as t,
  gt as p,
  ht as m,
  J as n,
  j as h,
  jt as g,
  K as r,
  M as i,
  Mt as a,
  nt as _,
  Ot as o,
  Q as s,
  rt as v,
  U as c,
  ut as y,
  vt as b,
  wt as x,
  X as l,
  Z as u,
} from "./runtime-Bi5JbOE1.js"
import { fi as C, ht as w, mt as T, p as E, Zt as S } from "./core-DG5PlLrL.js"
import { n as D, t as O } from "./rows-CI_ZVgcN.js"
var k = s(`<div class="items svelte-z3wfnb" data-revealed=""><!></div>`),
  A = s(`<p class="fixed-on svelte-z3wfnb" data-part="fixed-on-line"> </p>`),
  j = s(`<button class="quiet back svelte-z3wfnb" type="button" data-part="left-overview">All of what is left</button> <!>`, 1),
  M = s(`<button type="button"></button>`),
  N = s(`<span class="sep svelte-z3wfnb" aria-hidden="true">·</span>`),
  ee = s(`<button class="entry svelte-z3wfnb" type="button"><span></span><span class="n svelte-z3wfnb"> </span> </button>`),
  te = s(`<button class="entry svelte-z3wfnb" type="button"><span class="n svelte-z3wfnb"> </span> </button>`),
  ne = s(`<li><!> <!></li>`),
  re = s(
    `<li class="kind svelte-z3wfnb"><button class="name entry svelte-z3wfnb" type="button"> </button> <span class="track svelte-z3wfnb"><span class="bar svelte-z3wfnb"></span></span> <button class="count entry svelte-z3wfnb" type="button"> </button> <!> <!></li>`,
  ),
  P = s(`<div class="band svelte-z3wfnb" role="group"></div> <ul class="legend svelte-z3wfnb"></ul> <!> <ul class="kinds svelte-z3wfnb"></ul>`, 1),
  F = s(`<h3 class="head svelte-z3wfnb"><span class="big svelte-z3wfnb" data-flight=""> </span> <span class="of svelte-z3wfnb"> </span></h3> <!> <!>`, 1),
  I = s(`<p class="of svelte-z3wfnb">Nothing is left.</p>`),
  L = s(`<div><!></div>`)
function R(s, _) {
  o(_, !0)
  let R = (e, t = a, n = a, r = a) => {
      var i = k(), o = m(i)
      {
        let e = x(D), r = x(() => f(V).item || null)
        E(o, {
          quiet: !0,
          get slice() {
            return n()
          },
          get items() {
            return f(J)
          },
          get spec() {
            return f(e)
          },
          get label() {
            return `${t() ?? ``} ${n() ?? ``}`
          },
          get open() {
            return f(r)
          },
          onopen: (e) => z.item(e),
          onclose: () => z.list(),
          mark: (e) => e.mark,
          nothing: `Nothing here`,
          get view() {
            return B.views.left
          },
          set view(e) {
            B.views.left = e
          },
          get saved() {
            return B.saved.left.saved
          },
          set saved(e) {
            B.saved.left.saved = e
          },
        })
      }
      g(i), l(e, i)
    },
    { stage: z, work: B } = C(),
    V = x(() => z.view),
    H = x(() => Math.max(1, ..._.left?.kinds.map((e) => e.n) ?? [])),
    U = x(() => z.view.part),
    W = x(() => new Map((_.left?.states ?? []).map((e) => [e.id, e.says]))),
    G = x(() => z.view.pane === `ITEM`),
    K = x(() => !f(G) && f(U) !== ``),
    q = x(() => w(_.left, f(U), !0)),
    J = x(() => O(f(q).rows)),
    Y = x(() => f(U).startsWith(`*.`) ? f(U).slice(2) : ``),
    X = x(() => f(U).endsWith(`.*`) ? f(U).slice(0, -2) : ``),
    Z = x(() => T(_.left, f(U)).reduce((e, t) => e + t.n, 0))
  var Q = L()
  let $
  var ie = m(Q),
    ae = (e) => {
      var a = F(), o = p(a), s = m(o), C = d(s, !0), w = b(s, 2), T = d(w)
      g(o)
      var E = b(o, 2),
        D = (e) => {
          var t = A(), r = d(t)
          y(() => n(r, `${_.left.fixed ?? ``} proved or fixed on the line · closes at the release`)), l(e, t)
        }
      r(E, (e) => {
        _.left.fixed && e(D)
      })
      var O = b(E, 2),
        k = (e) => {
          var t = j(),
            n = p(t),
            i = b(n, 2),
            a = (e) => {
              {
                let t = x(() => `${_.left.states.find((e) => e.id === f(Y))?.says ?? ``}`)
                R(e, () => f(Z), () => f(t), () => f(Y))
              }
            },
            o = (e) => {
              {
                let t = x(() => (_.left.kinds.find((e) => e.kind === f(X))?.says ?? ``).toLowerCase())
                R(e, () => f(Z), () => f(t), () => `todo`)
              }
            },
            s = (e) => {
              var t = u(), n = p(t)
              c(n, 17, () => _.left.kinds, (e) => e.kind, (e, t) => {
                var n = u(), r = p(n)
                c(r, 17, () => f(t).parts.filter((e) => e.key === f(U)), (e) => e.key, (e, n) => {
                  {
                    let r = x(() => `${f(t).says.toLowerCase()} ${f(W).get(f(n).state) ?? ``}`)
                    R(e, () => f(n).n, () => f(r), () => f(n).state)
                  }
                }), l(e, n)
              }), l(e, t)
            }
          r(i, (e) => {
            f(Y) ? e(a) : f(X) ? e(o, 1) : e(s, -1)
          }),
            v(`click`, n, () => z.pick(f(U))),
            l(e, t)
        },
        I = (e) => {
          var a = P(), o = p(a)
          c(o, 21, () => _.left.states.filter((e) => e.n), (e) => e.id, (e, n) => {
            var r = M()
            let a
            y(() => {
              i(r, 1, `seg state s-${f(n).id ?? ``}`, `svelte-z3wfnb`),
                t(r, `aria-expanded`, f(Y) === f(n).id),
                t(r, `aria-label`, `${f(n).n ?? ``} ${f(n).says ?? ``}: show the list`),
                a = h(r, ``, a, { "flex-grow": f(n).n })
            }),
              v(`click`, r, () => z.pick(`*.${f(n).id}`)),
              l(e, r)
          }), g(o)
          var s = b(o, 2)
          c(s, 23, () => S(_.left), (e) => e.key, (e, a, o) => {
            var s = ne()
            let c
            var u = m(s),
              p = (e) => {
                var t = N()
                l(e, t)
              }
            r(u, (e) => {
              f(a).opens === `waiting` && f(o) > 0 && e(p)
            })
            var h = b(u, 2),
              _ = (e) => {
                var r = ee(), o = m(r), s = b(o), c = d(s, !0), u = b(s)
                g(r),
                  y(() => {
                    t(r, `data-part`, `state-${f(a).key ?? ``}`),
                      t(r, `aria-expanded`, f(Y) === f(a).state),
                      i(o, 1, `key s-${f(a).state ?? ``}`, `svelte-z3wfnb`),
                      n(c, f(a).n),
                      n(u, ` ${f(a).says ?? ``}`)
                  }),
                  v(`click`, r, () => z.pick(`*.${f(a).state}`)),
                  l(e, r)
              },
              x = (e) => {
                var r = te(), i = m(r), o = d(i, !0), s = b(i)
                g(r),
                  y(() => {
                    t(r, `data-part`, `state-${f(a).key ?? ``}`), n(o, f(a).n), n(s, ` ${f(a).says ?? ``}`)
                  }),
                  v(`click`, r, () => z.waiting()),
                  l(e, r)
              }
            r(h, (e) => {
              f(a).opens === `part` ? e(_) : e(x, -1)
            }),
              g(s),
              y(() => c = i(s, 1, `svelte-z3wfnb`, null, c, { joined: f(a).opens === `waiting` })),
              l(e, s)
          }), g(s)
          var u = b(s, 2),
            C = (e) => {
              {
                let t = x(() => `${_.left.states.find((e) => e.id === f(Y))?.says ?? ``}`)
                R(e, () => f(Z), () => f(t), () => f(Y))
              }
            }
          r(u, (e) => {
            f(Y) && e(C)
          })
          var w = b(u, 2)
          c(w, 21, () => _.left.kinds, (e) => e.kind, (e, a) => {
            var o = re(), s = m(o), u = d(s, !0), p = b(s, 2), _ = m(p)
            let S
            c(_, 21, () => f(a).parts, (e) => e.key, (e, n) => {
              var r = M()
              let o, s
              y((e) => {
                o = i(r, 1, `seg part s-${f(n).state ?? ``}`, `svelte-z3wfnb`, o, { on: f(U) === f(n).key }),
                  t(r, `aria-expanded`, f(U) === f(n).key),
                  t(r, `aria-label`, `${f(n).n ?? ``} ${f(a).says ?? ``} ${e ?? ``}`),
                  s = h(r, ``, s, { "flex-grow": f(n).n })
              }, [() => f(W).get(f(n).state) ?? ``]),
                v(`click`, r, () => z.pick(f(n).key)),
                l(e, r)
            }),
              g(_),
              g(p)
            var C = b(p, 2), w = d(C, !0), T = b(C, 2)
            c(T, 17, () => f(a).parts.filter((e) => e.key === f(U)), (e) => e.key, (e, t) => {
              {
                let n = x(() => `${f(a).says.toLowerCase()} ${f(W).get(f(t).state) ?? ``}`)
                R(e, () => f(t).n, () => f(n), () => f(t).state)
              }
            })
            var E = b(T, 2),
              D = (e) => {
                {
                  let t = x(() => f(a).says.toLowerCase())
                  R(e, () => f(Z), () => f(t), () => `todo`)
                }
              }
            r(E, (e) => {
              f(X) === f(a).kind && e(D)
            }),
              g(o),
              y(() => {
                t(s, `data-part`, `kind-${f(a).kind ?? ``}`),
                  t(s, `aria-expanded`, f(X) === f(a).kind),
                  n(u, f(a).says),
                  S = h(_, ``, S, { "inline-size": `${f(a).n / f(H) * 100}%` }),
                  t(C, `aria-label`, `${f(a).n ?? ``} ${f(a).says ?? ``}: show the list`),
                  n(w, f(a).n)
              }),
              v(`click`, s, () => z.pick(`${f(a).kind}.*`)),
              v(`click`, C, () => z.pick(`${f(a).kind}.*`)),
              l(e, o)
          }),
            g(w),
            y((e) => t(o, `aria-label`, e), [() => _.left.states.filter((e) => e.n).map((e) => `${e.n} ${e.says}`).join(`, `)]),
            l(e, a)
        }
      r(O, (e) => {
        f(K) ? e(k) : e(I, -1)
      }),
        y(() => {
          n(C, _.left.total), n(T, `left on ${_.left.title ?? ``}`)
        }),
        l(e, a)
    },
    oe = (e) => {
      var t = I()
      l(e, t)
    }
  r(ie, (e) => {
    _.left ? e(ae) : e(oe, -1)
  }),
    g(Q),
    y(() => $ = i(Q, 1, `left svelte-z3wfnb`, null, $, { column: f(G) })),
    l(s, Q),
    e()
}
_([`click`])
export { R as default }
