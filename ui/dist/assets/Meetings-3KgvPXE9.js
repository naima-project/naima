import {
  _t as d,
  At as e,
  at as f,
  bt as p,
  Dt as t,
  E as n,
  G as r,
  gt as m,
  ht as h,
  J as i,
  jt as g,
  K as a,
  M as o,
  nt as _,
  Ot as s,
  Q as c,
  rt as v,
  ut as y,
  vt as b,
  wt as x,
  X as l,
  xt as S,
  yt as C,
  Z as u,
} from "./runtime-Bi5JbOE1.js"
import { Bt as w, f as te, fi as ne, Ht as T, Lr as E, Mr as ee, p as O, Rt as D, zt as k } from "./core-DG5PlLrL.js"
import { t as A } from "./rows-CI_ZVgcN.js"
import { t as j } from "./play-CtxJuYZ5.js"
var M = c(`<p class="caption calm svelte-1n9k936" role="status">When something needs you, an agent puts it on a meeting, and it shows here.</p>`),
  re = c(`<div class="act svelte-1n9k936"><!></div>`),
  ie = c(`<p class="caption says svelte-1n9k936" role="status"> </p>`),
  ae = c(`<p class="caption svelte-1n9k936">Nothing is on it.</p>`),
  oe = c(
    `<article class="detail svelte-1n9k936" aria-labelledby="meeting-h" data-part="meeting"><p class="kind svelte-1n9k936"> </p> <h3 id="meeting-h" class="name svelte-1n9k936"> </h3> <p class="caption svelte-1n9k936"> </p> <!> <!> <h4 class="sub svelte-1n9k936">On its agenda</h4> <!></article>`,
  ),
  se = c(`<div class="lists svelte-1n9k936" data-part="meetings-lists"><div class="column svelte-1n9k936"><!></div> <!></div>`),
  ce = c(`<p class="caption past svelte-1n9k936">What was decided at past meetings is in the <a class="inline svelte-1n9k936" href="#diary">Diary</a>.</p>`),
  le = c(
    `<section class="meetings svelte-1n9k936" aria-labelledby="screen-h" data-part="meetings-page"><h2 id="screen-h">Meetings</h2> <div class="wall svelte-1n9k936"><p class="date svelte-1n9k936"> </p> <header class="head svelte-1n9k936" data-part="head"><span class="square svelte-1n9k936" aria-hidden="true"><svg viewBox="0 0 100 100" class="svelte-1n9k936"><rect x="8" y="8" width="84" height="84" rx="14"></rect></svg> <span class="count svelte-1n9k936"> </span></span> <div class="words svelte-1n9k936"><p class="title svelte-1n9k936" aria-hidden="true">Meetings</p> <p class="caption svelte-1n9k936" data-part="summary"> </p> <p class="caption svelte-1n9k936">The questions the agents saved up for you, to answer in one sitting.</p></div></header> <hr class="rule svelte-1n9k936"/></div> <!> <!></section>`,
  )
function N(c, _) {
  s(_, !0)
  let { meetings: N, items: ue, diary: de, shell: P, stage: fe } = ne(),
    F = x(() => N.view),
    I = x(() => f(F).cards),
    L = x(() => [...f(I).now, ...f(I).dated, ...f(I).waiting, ...f(I).held]),
    R = x(() => A(k(f(I)))),
    z = x(() => f(L).find((e) => e.name === f(F).opened) ?? null),
    B = x(() => f(z) ? A(f(z).entries.map((e) => ({ key: e.ref, text: e.title, aside: e.label, mark: `you` }))) : []),
    V = x(() => f(F).phase === `STARTING` || f(F).phase === `RUNNING`),
    H = S(C({ ...E, group: `head` })),
    U = S(C({ ...E })),
    pe = (e) => {
      e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 ||
        (e.preventDefault(), ee(`DIARY`) ? (de.showKind(`WITH_YOU`), P.go(`DIARY`)) : (P.go(`HOME`), fe.diary()))
    }
  var W = le(), G = b(h(W), 2), K = h(G), me = d(K, !0), q = b(K, 2), J = h(q), Y = h(J), he = h(Y)
  let X
  g(Y)
  var ge = b(Y, 2), _e = d(ge, !0)
  g(J)
  var Z = b(J, 2), Q = b(h(Z), 2), ve = d(Q, !0)
  e(2), g(Z), g(q), e(2), g(G)
  var $ = b(G, 2),
    ye = (e) => {
      var t = M()
      l(e, t)
    },
    be = (e) => {
      var t = se(), o = h(t), s = h(o)
      {
        let e = x(w), t = x(() => f(z)?.name ?? null)
        O(s, {
          quiet: !0,
          get items() {
            return f(R)
          },
          get spec() {
            return f(e)
          },
          label: `Every meeting with you, as they stand`,
          get open() {
            return f(t)
          },
          onopen: (e) => N.open(e),
          onclose: () => N.close(),
          mark: (e) => e.mark,
          get view() {
            return f(H)
          },
          set view(e) {
            p(H, e, !0)
          },
        })
      }
      g(o)
      var c = b(o, 2),
        _ = (e) => {
          var t = u(), o = m(t)
          r(o, () => f(z).name, (e) => {
            var t = oe(),
              r = h(t),
              o = d(r),
              s = b(r, 2),
              c = d(s, !0),
              u = b(s, 2),
              m = d(u),
              _ = b(u, 2),
              v = (e) => {
                var t = re(), n = h(t)
                {
                  let e = x(() => f(V) ? `A meeting is being started` : `Nothing can be started now`),
                    t = x(() => f(z).name === f(F).next?.name ? `primary` : `quiet`),
                    r = x(() => !f(F).can)
                  te(n, {
                    label: `Take this meeting now`,
                    hint: `Tells the agent in your chat to go through the agenda with you, one question at a time`,
                    get why() {
                      return f(e)
                    },
                    get icon() {
                      return j
                    },
                    get variant() {
                      return f(t)
                    },
                    detail: !0,
                    get disabled() {
                      return f(r)
                    },
                    onclick: () => N.take(f(z).name),
                  })
                }
                g(t), l(e, t)
              }
            a(_, (e) => {
              f(z).takeable && e(v)
            })
            var S = b(_, 2),
              C = (e) => {
                var t = ie(), n = d(t, !0)
                y(() => i(n, f(F).says)), l(e, t)
              }
            a(S, (e) => {
              f(F).asked.of === f(z).name && f(F).says && e(C)
            })
            var w = b(S, 4),
              T = (e) => {
                {
                  let t = x(D)
                  O(e, {
                    quiet: !0,
                    get items() {
                      return f(B)
                    },
                    get spec() {
                      return f(t)
                    },
                    get label() {
                      return `On the agenda of ${f(z).title ?? ``}`
                    },
                    column: !1,
                    onopen: (e) => ue.show(e),
                    mark: (e) => e.mark,
                    get view() {
                      return f(U)
                    },
                    set view(e) {
                      p(U, e, !0)
                    },
                  })
                }
              },
              E = (e) => {
                var t = ae()
                l(e, t)
              }
            a(w, (e) => {
              f(B).length ? e(T) : e(E, -1)
            }),
              g(t),
              y((e, r) => {
                n(t, `data-meeting`, f(z).name),
                  i(o, `A meeting · ${e ?? ``}`),
                  i(c, f(z).title),
                  i(m, `${f(z).when ?? ``} · ${r ?? ``} on its agenda${f(z).with ? ` · ${f(z).with}` : ``}`)
              }, [() => f(z).stateWords.toLowerCase(), () => f(z).count.toLowerCase()]),
              l(e, t)
          }), l(e, t)
        }
      a(c, (e) => {
        f(z) && e(_)
      }),
        g(t),
        y(() => n(t, `data-pane`, f(z) ? `ITEM` : `LIST`)),
        l(e, t)
    }
  a($, (e) => {
    f(F).ready && !f(L).length ? e(ye) : f(F).ready && e(be, 1)
  })
  var xe = b($, 2),
    Se = (t) => {
      var n = ce(), r = b(h(n))
      e(), g(n), v(`click`, r, pe), l(t, n)
    }
  a(xe, (e) => {
    f(F).ready && e(Se)
  }),
    g(W),
    y((e) => {
      n(W, `aria-busy`, !f(F).ready || f(V)),
        i(me, f(F).dateLine),
        X = o(he, 0, `svelte-1n9k936`, null, X, { on: f(I).now.length > 0 }),
        i(_e, f(L).length),
        i(ve, e)
    }, [() => f(F).ready ? T(f(I)) : `Reading the meetings…`]),
    l(c, W),
    t()
}
_([`click`])
export { N as default }
