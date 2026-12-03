import {
  $ as e,
  _ as u,
  _t as d,
  At as t,
  at as f,
  Dt as n,
  E as r,
  g as p,
  gt as m,
  h,
  ht as g,
  J as i,
  jt as _,
  K as a,
  l as v,
  M as o,
  Ot as s,
  ut as y,
  vt as b,
  wt as x,
  X as c,
  Z as l,
} from "./runtime-Bi5JbOE1.js"
import { t as S } from "./check-DoExNiWS.js"
import { t as C } from "./cog-DT6o5WO_.js"
var w = {
  name: `circle-question-mark`,
  size: 24,
  node: [[`circle`, { cx: `12`, cy: `12`, r: `10` }], [`path`, { d: `M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3` }], [`path`, { d: `M12 17h.01` }]],
  aliases: [`help-circle`, `circle-help`],
}
w.node
var T = new Set([`$$slots`, `$$events`, `$$legacy`])
function E(e, t) {
  let n = p(t, T)
  v(
    e,
    u(() => n, {
      get icon() {
        return w
      },
    }),
  )
}
var D = {
  name: `flask-conical`,
  size: 24,
  node: [[`path`, { d: `M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2` }], [`path`, {
    d: `M6.453 15h11.094`,
  }], [`path`, { d: `M8.5 2h7` }]],
}
D.node
var O = new Set([`$$slots`, `$$events`, `$$legacy`])
function k(e, t) {
  let n = p(t, O)
  v(
    e,
    u(() => n, {
      get icon() {
        return D
      },
    }),
  )
}
var A = {
  name: `pause`,
  size: 24,
  node: [[`rect`, { x: `14`, y: `3`, width: `5`, height: `18`, rx: `1` }], [`rect`, { x: `5`, y: `3`, width: `5`, height: `18`, rx: `1` }]],
}
A.node
var j = new Set([`$$slots`, `$$events`, `$$legacy`])
function M(e, t) {
  let n = p(t, j)
  v(
    e,
    u(() => n, {
      get icon() {
        return A
      },
    }),
  )
}
var ee = e(`<title> </title>`),
  te = e(`<line class="body svelte-kc3hgg" x1="10" y1="3.5" x2="10" y2="0.8"></line><circle cx="10" cy="0.8" r="1.4"></circle>`, 1),
  ne = e(`<path class="body svelte-kc3hgg" fill="none" d="M7 4.5 L6 1.5 M10 3.8 L10 0.8 M13 4.5 L14 1.5"></path>`),
  re = e(`<rect x="1" y="8" width="2.5" height="4" rx="1"></rect><rect x="16.5" y="8" width="2.5" height="4" rx="1"></rect>`, 1),
  N = e(`<circle class="body svelte-kc3hgg" cx="10" cy="10" r="6.5"></circle>`),
  P = e(`<rect class="body svelte-kc3hgg" x="3.5" y="4" width="13" height="12" rx="3"></rect>`),
  F = e(`<polygon class="body svelte-kc3hgg" points="6,4 14,4 17,8 17,13 14,16 6,16 3,13 3,8"></polygon>`),
  I = e(`<circle cx="7.5" cy="10" r="1.3"></circle><circle cx="12.5" cy="10" r="1.3"></circle>`, 1),
  L = e(`<rect x="6" y="8.8" width="8" height="2.4" rx="1.2"></rect>`),
  R = e(
    `<rect class="ink svelte-kc3hgg" x="6.2" y="8.6" width="2.6" height="2.6"></rect><rect class="ink svelte-kc3hgg" x="11.2" y="8.6" width="2.6" height="2.6"></rect>`,
    1,
  ),
  z = e(`<!><!><!><rect class="body svelte-kc3hgg" x="5.5" y="17.5" width="9" height="7" rx="2"></rect>`, 1),
  B = e(`<path class="ink svelte-kc3hgg" d="M5 6.5 Q10 0.5 15 6.5 Q10 4 5 6.5Z"></path>`),
  V = e(`<path class="body svelte-kc3hgg" fill="none" d="M6 4 Q10 1 14 4"></path>`),
  H = e(`<path d="M5 7 Q5 1.5 10 1.8 Q15 1.5 15 7 L13.5 5 Q10 3.5 6.5 5Z"></path>`),
  U = e(
    `<circle class="body svelte-kc3hgg" cx="10" cy="7" r="5"></circle><!><path class="body svelte-kc3hgg" d="M2.5 25 Q2.5 14 10 14 Q17.5 14 17.5 25Z"></path>`,
    1,
  ),
  W = e(`<g class="spin svelte-kc3hgg"><!></g>`),
  G = e(`<g transform="translate(17 3)"><circle r="5"></circle><!></g>`),
  K = e(`<g><!><g class="frames svelte-kc3hgg"><!></g><!></g>`),
  q = e(`<svg class="alone svelte-kc3hgg" width="24" height="28" viewBox="-1 -1 24 28" aria-hidden="true"><!></svg>`)
function J(e, u) {
  s(u, !0)
  let p = (e) => {
      var n = K()
      let s
      var l = g(n),
        p = (e) => {
          var t = ee(), n = d(t, !0)
          y(() => i(n, u.says)), c(e, t)
        }
      a(l, (e) => {
        O() || e(p)
      })
      var h = b(l),
        x = g(h),
        D = (e) => {
          var n = z(),
            i = m(n),
            o = (e) => {
              var t = te(), n = b(m(t))
              y(() => r(n, `fill`, f(j))), c(e, t)
            },
            s = (e) => {
              var t = ne()
              c(e, t)
            },
            l = (e) => {
              var t = re(), n = m(t), i = b(n)
              y(() => {
                r(n, `fill`, f(j)), r(i, `fill`, f(j))
              }), c(e, t)
            }
          a(i, (e) => {
            f(Y) === 0 ? e(o) : f(Y) === 1 ? e(s, 1) : e(l, -1)
          })
          var u = b(i),
            d = (e) => {
              var t = N()
              y(() => r(t, `fill`, f(A))), c(e, t)
            },
            p = (e) => {
              var t = P()
              y(() => r(t, `fill`, f(A))), c(e, t)
            },
            h = (e) => {
              var t = F()
              y(() => r(t, `fill`, f(A))), c(e, t)
            }
          a(u, (e) => {
            f(J) === 0 ? e(d) : f(J) === 1 ? e(p, 1) : e(h, -1)
          })
          var g = b(u),
            _ = (e) => {
              var t = I(), n = m(t), i = b(n)
              y(() => {
                r(n, `fill`, f(j)), r(i, `fill`, f(j))
              }), c(e, t)
            },
            v = (e) => {
              var t = L()
              y(() => r(t, `fill`, f(j))), c(e, t)
            },
            x = (e) => {
              var n = R()
              t(), c(e, n)
            }
          a(g, (e) => {
            f(X) === 0 ? e(_) : f(X) === 1 ? e(v, 1) : e(x, -1)
          })
          var S = b(g)
          y(() => r(S, `fill`, f(A))), c(e, n)
        },
        q = (e) => {
          var t = U(),
            n = m(t),
            i = b(n),
            o = (e) => {
              var t = B()
              c(e, t)
            },
            s = (e) => {
              var t = V()
              c(e, t)
            },
            l = (e) => {
              var t = H()
              y(() => r(t, `fill`, f(j))), c(e, t)
            }
          a(i, (e) => {
            f(J) === 0 ? e(o) : f(J) === 1 ? e(s, 1) : e(l, -1)
          })
          var u = b(i)
          y(() => {
            r(n, `fill`, f(A)), r(u, `fill`, f(A))
          }), c(e, t)
        }
      a(x, (e) => {
        u.kind === `robot` ? e(D) : e(q, -1)
      }), _(h)
      var Q = b(h),
        $ = (e) => {
          var t = G(), n = g(t)
          let r
          var i = b(n),
            s = (e) => {
              E(e, { class: `ic`, x: `-5`, y: `-5`, size: 10, strokeWidth: 1.3, absoluteStrokeWidth: !0 })
            },
            l = (e) => {
              var t = W(), n = g(t)
              C(n, { class: `ic`, x: `-3.5`, y: `-3.5`, size: 7, strokeWidth: 1.3, absoluteStrokeWidth: !0 }), _(t), c(e, t)
            },
            u = (e) => {
              k(e, { class: `ic`, x: `-3.5`, y: `-3.5`, size: 7, strokeWidth: 1.3, absoluteStrokeWidth: !0 })
            },
            d = (e) => {
              M(e, { class: `ic`, x: `-3.5`, y: `-3.5`, size: 7, strokeWidth: 1.3, absoluteStrokeWidth: !0 })
            },
            p = (e) => {
              S(e, { class: `ic`, x: `-3.5`, y: `-3.5`, size: 7, strokeWidth: 1.3, absoluteStrokeWidth: !0 })
            }
          a(i, (e) => {
            f(Z) === `question` ? e(s) : f(Z) === `gear` ? e(l, 1) : f(Z) === `flask` ? e(u, 2) : f(Z) === `pause` ? e(d, 3) : e(p, -1)
          }),
            _(t),
            y(() => {
              o(t, 0, `badge ${f(Z) ?? ``}`, `svelte-kc3hgg`), r = o(n, 0, `bg svelte-kc3hgg`, null, r, { bare: f(Z) === `question` })
            }),
            c(e, t)
        }
      a(Q, (e) => {
        f(Z) && e($)
      }),
        _(n),
        y(() => {
          s = o(n, 0, `fig ${u.kind ?? ``}`, `svelte-kc3hgg`, s, { active: f(ie) }),
            r(n, `transform`, `translate(${v() ?? ``} ${w() ?? ``})${T() === 1 ? `` : ` scale(${T()})`}`),
            r(n, `role`, O() ? void 0 : `img`),
            r(n, `aria-label`, O() ? void 0 : u.says),
            r(n, `aria-hidden`, O() ? `true` : void 0),
            r(n, `data-figure`, u.kind),
            r(n, `data-name`, u.name),
            r(n, `data-badge`, f(Z))
        }),
        c(e, n)
    },
    v = h(u, `x`, 3, 0),
    w = h(u, `y`, 3, 0),
    T = h(u, `scale`, 3, 1),
    D = h(u, `standalone`, 3, !1),
    O = h(u, `decorative`, 3, !1),
    A = x(() => u.look.fill),
    j = x(() => u.look.det),
    J = x(() => u.look.shape),
    Y = x(() => u.look.top),
    X = x(() => u.look.eyes),
    Z = x(() => u.look.badge),
    ie = x(() => u.look.active)
  var Q = l(),
    $ = m(Q),
    ae = (e) => {
      var t = q(), n = g(t)
      p(n), _(t), c(e, t)
    },
    oe = (e) => {
      p(e)
    }
  a($, (e) => {
    D() ? e(ae) : e(oe, -1)
  }),
    c(e, Q),
    n()
}
export { J as t }
