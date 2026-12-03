import {
  $ as e,
  _ as d,
  _t as f,
  At as t,
  at as p,
  Dt as n,
  E as r,
  g as m,
  gt as h,
  ht as g,
  i as _,
  J as i,
  j as v,
  jt as y,
  K as a,
  l as b,
  M as o,
  nt as x,
  Ot as s,
  Q as c,
  rt as S,
  tt as C,
  U as l,
  ut as w,
  vt as T,
  wt as E,
  X as u,
} from "./runtime-Bi5JbOE1.js"
import { Jr as ee, p as te, y as D } from "./core-DG5PlLrL.js"
import { t as O } from "./Screen-Dnj0-_sr.js"
import { c as k, l as ne, s as re } from "./plan-lists-Cz6DEK9Q.js"
var A = { name: `user`, size: 24, node: [[`path`, { d: `M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2` }], [`circle`, { cx: `12`, cy: `7`, r: `4` }]] }
A.node
var j = new Set([`$$slots`, `$$events`, `$$legacy`])
function M(e, t) {
  let n = m(t, j)
  b(
    e,
    d(() => n, {
      get icon() {
        return A
      },
    }),
  )
}
var N = c(`<p class="back svelte-44tm3c"><button type="button" class="link-btn svelte-44tm3c"><!>All goals</button></p>`),
  P = c(`<p class="calm svelte-44tm3c">Reading the plan…</p>`),
  ie = c(`<p class="calm svelte-44tm3c">Nothing is open on this goal, so there is nothing to plan.</p>`),
  ae = c(`<p class="meet-line svelte-44tm3c"><!> </p>`),
  oe = c(
    `<blockquote class="note svelte-44tm3c" aria-label="The proposed note"><p class="svelte-44tm3c"> </p> <footer class="svelte-44tm3c"> </footer></blockquote>`,
  ),
  se = c(`<div class="act svelte-44tm3c"><!></div>`),
  ce = c(`<p class="said svelte-44tm3c" aria-live="polite"> </p>`),
  le = c(`<p class="crit-line svelte-44tm3c"><span class="crit-key svelte-44tm3c" aria-hidden="true"></span><strong>Critical path</strong> </p>`),
  ue = e(`<line class="checkline svelte-44tm3c" y1="8"></line>`),
  de = e(`<path></path>`),
  fe = c(`<p class="col-h svelte-44tm3c"> <span class="svelte-44tm3c"> </span></p>`),
  pe = c(`<span class="who svelte-44tm3c"><!></span>`),
  me = c(`<div><span class="n-t svelte-44tm3c"><!> </span> <span class="n-s svelte-44tm3c"> </span></div>`),
  he = c(
    `<section class="card status svelte-44tm3c" aria-labelledby="plan-status-h"><h3 id="plan-status-h" class="head svelte-44tm3c">Where the plan stands</h3> <p class="lead svelte-44tm3c"> <!></p> <!> <p> </p> <!> <!> <!></section> <h3 class="group svelte-44tm3c" id="waves-h">What runs when</h3> <div class="waves svelte-44tm3c" data-part="waves"><!></div> <!> <!> <h3 class="group svelte-44tm3c" id="graph-h">The graph</h3> <div class="graph svelte-44tm3c" role="group" aria-labelledby="graph-h"><div class="inner svelte-44tm3c"><svg aria-hidden="true" class="svelte-44tm3c"><defs><marker id="pl-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="tip svelte-44tm3c" d="M0,0 L8,4 L0,8 z"></path></marker><marker id="pl-arrow-c" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="tip c svelte-44tm3c" d="M0,0 L8,4 L0,8 z"></path></marker></defs><!><!></svg> <!> <!></div></div> <p class="key svelte-44tm3c"><span>An arrow goes from an item to the one that waits for it.</span> <span>The strong line is the critical path, the longest chain, each item weighed by its effort where it has one, else as one unit.</span> <span>Past the dotted line, the heavy runs: suites, model checks and benchmarks, run once the work is done.</span> <span>A person: a meeting with you, or something only you can do; what comes after it waits until it is held.</span></p>`,
    1,
  ),
  F = c(`<!> <!>`, 1)
function I(e, c) {
  s(c, !0)
  let d = E(() => c.screen.plan),
    m = E(() => c.screen.graph),
    b = E(() => c.screen.days),
    x = E(() => c.screen.pace),
    A = E(() => c.screen.approval),
    j = E(() => p(d) ? p(d).nodes.filter((e) => e.kind === `work`).length : 0),
    I = E(() => p(d) ? p(d).nodes.filter((e) => e.kind === `run`).length : 0),
    L = E(() => p(d) ? p(d).nodes.filter((e) => e.kind === `meeting`) : []),
    R = E(() => c.screen.criticalTitles),
    z = E(() => c.screen.size),
    ge = E(() => p(d) ? k(p(d).waves, p(b), (e) => c.screen.waveName(e)) : []),
    B = (e) => e && c.onopen?.(e),
    _e = (e, t) => {
      ;(e.key === `Enter` || e.key === ` `) && (e.preventDefault(), t())
    },
    ve = (e) => `${Number.isInteger(e) ? e : e.toFixed(1)} unit${e === 1 ? `` : `s`}`
  {
    let n = E(() => c.screen.phase === `LOADING`)
    O(e, {
      name: `plan-screen`,
      get title() {
        return c.screen.title
      },
      get date() {
        return c.screen.dateLine
      },
      get busy() {
        return p(n)
      },
      children: (e, n) => {
        var s = F(),
          O = h(s),
          k = (e) => {
            var n = N(), r = g(n), i = g(r)
            _(i, { size: 16, "aria-hidden": `true` }), t(), y(r), y(n), S(`click`, r, () => c.onback?.()), u(e, n)
          }
        a(O, (e) => {
          c.onback && e(k)
        })
        var V = T(O, 2),
          H = (e) => {
            D(e, {
              tone: `danger`,
              live: `assertive`,
              children: (e, n) => {
                t()
                var r = C()
                w(() => i(r, `The plan could not be read: ${c.screen.error ?? ``}`)), u(e, r)
              },
              $$slots: { default: !0 },
            })
          },
          U = (e) => {
            var t = P()
            u(e, t)
          },
          W = (e) => {
            var t = ie()
            u(e, t)
          },
          G = (e) => {
            var n = he(),
              s = h(n),
              _ = T(g(s), 2),
              O = g(_),
              k = T(O),
              N = (e) => {
                var t = C()
                w((e) => i(t, `Done about ${e ?? ``}, ${p(x)?.says ?? ``}.`), [() => p(b).at(-1).to]), u(e, t)
              }
            a(k, (e) => {
              p(b).length && e(N)
            }), y(_)
            var P = T(_, 2),
              ie = (e) => {
                var t = ae(), n = g(t)
                M(n, { size: 16, "aria-hidden": `true` })
                var r = T(n)
                y(t),
                  w(
                    (e) =>
                      i(
                        r,
                        ` It stops for you at ${p(L).length ?? ``} point${p(L).length === 1 ? `` : `s`}${e ?? ``}: the work after each waits until it is held.`,
                      ),
                    [() => p(L).some((e) => !e.meeting?.on) ? `, ${p(L).filter((e) => !e.meeting?.on).length} waiting for a meeting with you` : ``],
                  ),
                  u(e, t)
              }
            a(P, (e) => {
              p(L).length && e(ie)
            })
            var F = T(P, 2),
              V = f(F, !0),
              H = T(F, 2),
              U = (e) => {
                var t = oe(), n = g(t), r = f(n, !0), a = T(n, 2), o = f(a)
                y(t),
                  w(() => {
                    i(r, p(d).proposed.note),
                      i(o, `Proposed by ${p(d).proposed.name ?? p(d).proposed.role ?? ``} (${p(d).proposed.role ?? ``}), ${p(d).proposed.on ?? ``}`)
                  }),
                  u(e, t)
              }
            a(H, (e) => {
              p(d).proposed && e(U)
            })
            var W = T(H, 2),
              G = (e) => {
                var n = se(), r = g(n)
                ee(r, {
                  variant: `primary`,
                  onclick: () => c.screen.approve(),
                  get disabled() {
                    return c.screen.approving
                  },
                  get "aria-busy"() {
                    return c.screen.approving
                  },
                  children: (e, n) => {
                    t()
                    var r = C()
                    w(() => i(r, c.screen.approving ? `Approving…` : `Approve this plan`)), u(e, r)
                  },
                  $$slots: { default: !0 },
                }),
                  y(n),
                  u(e, n)
              }
            a(W, (e) => {
              p(d).approval !== `approved` && e(G)
            })
            var ye = T(W, 2),
              be = (e) => {
                var t = ce(), n = f(t, !0)
                w(() => i(n, c.screen.said)), u(e, t)
              }
            a(ye, (e) => {
              c.screen.said && e(be)
            }), y(s)
            var K = T(s, 4), xe = g(K)
            {
              let e = E(ne)
              te(xe, {
                quiet: !0,
                compact: !0,
                get items() {
                  return p(ge)
                },
                get spec() {
                  return p(e)
                },
                label: `What runs when, wave by wave`,
                get mark() {
                  return re
                },
                nothing: `No wave`,
              })
            }
            y(K)
            var q = T(K, 2),
              Se = (e) => {
                var t = le(), n = T(g(t), 2)
                y(t), w((e, t) => i(n, `, ${e ?? ``}: ${t ?? ``}.`), [() => ve(p(d).critical.units), () => p(R).join(` → `)]), u(e, t)
              }
            a(q, (e) => {
              p(R).length && e(Se)
            })
            var J = T(q, 2),
              Ce = (e) => {
                D(e, {
                  tone: `danger`,
                  children: (e, n) => {
                    t()
                    var r = C()
                    w(() => i(r, `${p(d).stuck.length ?? ``} item${p(d).stuck.length === 1 ? `` : `s`} wait on each other in a cycle and can never start.`)),
                      u(e, r)
                  },
                  $$slots: { default: !0 },
                })
              }
            a(J, (e) => {
              p(d).stuck.length && e(Ce)
            })
            var Y = T(J, 4), X = g(Y)
            let we
            var Z = g(X),
              Q = T(g(Z)),
              Te = (e) => {
                var t = ue()
                w(() => {
                  r(t, `x1`, p(m).checkpointX), r(t, `x2`, p(m).checkpointX), r(t, `y2`, p(m).height)
                }), u(e, t)
              }
            a(Q, (e) => {
              p(m).checkpointX !== null && e(Te)
            })
            var Ee = T(Q)
            l(Ee, 17, () => p(m).edges, (e) => e.from + e.to, (e, t) => {
              var n = de()
              let i
              w(() => {
                i = o(n, 0, `edge svelte-44tm3c`, null, i, { critical: p(t).critical }),
                  r(n, `d`, p(t).path),
                  r(n, `marker-end`, p(t).critical ? `url(#pl-arrow-c)` : `url(#pl-arrow)`)
              }), u(e, n)
            }), y(Z)
            var $ = T(Z, 2)
            l($, 17, () => p(m).waves, (e) => e.x, (e, t) => {
              var n = fe()
              let r
              var a = g(n), o = T(a), s = f(o, !0)
              y(n),
                w(() => {
                  r = v(n, ``, r, { left: `${p(t).x ?? ``}px`, width: `${p(z).colW ?? ``}px` }),
                    i(a, `${p(t).title ?? ``} `),
                    i(s, p(t).wave.nodes.length || ``)
                }),
                u(e, n)
            })
            var De = T($, 2)
            l(De, 17, () => p(m).nodes, (e) => e.node.id, (e, t) => {
              var n = me()
              let s, l
              var d = g(n),
                m = g(d),
                h = (e) => {
                  var t = pe()
                  M(g(t), { size: 13, "aria-hidden": `true` }), y(t), u(e, t)
                }
              a(m, (e) => {
                p(t).node.kind === `meeting` && e(h)
              })
              var _ = T(m, 1, !0)
              y(d)
              var b = T(d, 2), x = f(b, !0)
              y(n),
                w((e, a, c) => {
                  s = o(n, 1, `node svelte-44tm3c`, null, s, {
                    critical: p(t).node.critical,
                    run: p(t).node.kind === `run`,
                    outside: !!p(t).node.outside,
                    meeting: p(t).node.kind === `meeting`,
                  }),
                    r(n, `role`, p(t).node.ref ? `button` : `listitem`),
                    r(n, `tabindex`, p(t).node.ref ? 0 : void 0),
                    r(n, `aria-label`, e),
                    r(n, `title`, p(t).node.title),
                    l = v(n, ``, l, { left: `${p(t).x ?? ``}px`, top: `${p(t).y ?? ``}px`, width: `${p(z).colW ?? ``}px`, height: `${p(z).cardH ?? ``}px` }),
                    i(_, a),
                    i(x, c)
                }, [() => c.screen.nodeSays(p(t).node), () => c.screen.short(p(t).node.title, 58), () => c.screen.nodeLine(p(t).node)]),
                S(`click`, n, () => B(p(t).node.ref)),
                S(`keydown`, n, (e) => _e(e, () => B(p(t).node.ref))),
                u(e, n)
            }),
              y(X),
              y(Y),
              t(2),
              w((e, t) => {
                i(
                  O,
                  `${p(j) ?? ``} piece${p(j) === 1 ? `` : `s`} of work in ${e ?? ``} wave${t ?? ``}, at most ${p(d).capacity ?? ``} at once${
                    p(I) ? `, then ${p(I)} heavy run${p(I) === 1 ? `` : `s`} at the checkpoint` : ``
                  }. `,
                ),
                  o(F, 1, `says ${p(A)?.tone ?? ``}`, `svelte-44tm3c`),
                  r(F, `data-approval`, p(d).approval),
                  i(V, p(A)?.text),
                  we = v(X, ``, we, { width: `${p(m).width ?? ``}px`, height: `${p(m).height ?? ``}px` }),
                  r(Z, `width`, p(m).width),
                  r(Z, `height`, p(m).height),
                  r(Z, `viewBox`, `0 0 ${p(m).width ?? ``} ${p(m).height ?? ``}`)
              }, [() => p(d).waves.filter((e) => !e.checkpoint).length, () => p(d).waves.filter((e) => !e.checkpoint).length === 1 ? `` : `s`]),
              u(e, n)
          }
        a(V, (e) => {
          c.screen.phase === `FAILED` && !p(d) ? e(H) : !p(d) || !p(m) ? e(U, 1) : p(d).nodes.length ? e(G, -1) : e(W, 2)
        }), u(e, s)
      },
      $$slots: { default: !0 },
    })
  }
  n()
}
x([`click`, `keydown`])
export { I as default }
