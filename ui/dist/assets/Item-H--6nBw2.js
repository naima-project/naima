import {
  _ as d,
  _t as f,
  At as e,
  at as p,
  bt as m,
  Dt as t,
  E as n,
  g as h,
  gt as g,
  ht as _,
  it as v,
  J as r,
  jt as y,
  K as i,
  l as b,
  M as a,
  Ot as o,
  Q as s,
  tt as ee,
  U as c,
  ut as x,
  vt as S,
  W as l,
  wt as C,
  X as u,
  xt as w,
  yt as T,
} from "./runtime-Bi5JbOE1.js"
import { Er as E, f as k, fi as te, Lr as D, p as A, Rr as O } from "./core-DG5PlLrL.js"
import { n as ne, r as j, t as M } from "./Linked-DquV4dRw.js"
import "./refs-DaotvPMI.js"
import { n as re, t as ie } from "./message-square-Ci-_YPxi.js"
var N = { name: `rotate-cw`, size: 24, node: [[`path`, { d: `M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8` }], [`path`, { d: `M21 3v5h-5` }]] }
N.node
var P = new Set([`$$slots`, `$$events`, `$$legacy`])
function ae(e, t) {
  let n = h(t, P)
  b(
    e,
    d(() => n, {
      get icon() {
        return N
      },
    }),
  )
}
var oe = s(
    `<h2 class="title svelte-u0mpi4" id="screen-h">This item could not be read</h2> <p class="caption error svelte-u0mpi4" role="alert"> </p> <div><!></div>`,
    1,
  ),
  F = s(
    `<h2 class="title svelte-u0mpi4" id="screen-h">This item cannot be shown</h2> <p class="caption svelte-u0mpi4" role="status" data-part="absent"> </p>`,
    1,
  ),
  se = s(`<h2 class="title svelte-u0mpi4" id="screen-h">Reading the item…</h2>`),
  ce = s(`<p class="caption svelte-u0mpi4" data-part="authors"> </p>`),
  le = s(`<dt class="svelte-u0mpi4"> </dt><dd class="svelte-u0mpi4"><!></dd>`, 1),
  ue = s(`<dl class="caption svelte-u0mpi4" data-part="fields"></dl>`),
  de = s(`<p class="caption you svelte-u0mpi4"><span data-part="meeting"> </span></p>`),
  fe = s(
    `<section aria-labelledby="waits-h" data-part="waits" class="svelte-u0mpi4"><h3 class="sub svelte-u0mpi4" id="waits-h">Why it waits</h3> <p class="svelte-u0mpi4"> </p> <p class="caption svelte-u0mpi4"> </p> <!></section>`,
  ),
  pe = s(`<div data-part="waits"><p class="caption svelte-u0mpi4">Nothing waits on it.</p></div>`),
  I = s(`<p role="status"> </p>`),
  me = s(
    `<section aria-labelledby="answer-h" data-part="answer" class="svelte-u0mpi4"><h3 class="sub svelte-u0mpi4" id="answer-h">Your answer</h3> <form class="svelte-u0mpi4"><!> <div><!></div></form> <!></section>`,
  ),
  he = s(`<p class="svelte-u0mpi4"><!></p>`),
  ge = s(`<p class="caption svelte-u0mpi4">No description yet</p>`),
  _e = s(`<p class="caption svelte-u0mpi4">Nothing is linked to prove it.</p>`),
  ve = s(
    `<section aria-labelledby="links-h" data-part="links" class="svelte-u0mpi4"><h3 class="sub svelte-u0mpi4" id="links-h">Linked items</h3> <!></section>`,
  ),
  ye = s(`<p class="caption svelte-u0mpi4">No date is recorded for it.</p>`),
  be = s(
    `<section aria-labelledby="orders-h" data-part="orders" class="svelte-u0mpi4"><h3 class="sub svelte-u0mpi4" id="orders-h">Who ordered its changes</h3> <!></section>`,
  ),
  xe = s(
    `<p class="comment svelte-u0mpi4" data-part="comment-text"><span class="caption svelte-u0mpi4"><span class="who svelte-u0mpi4"> </span></span> <!></p>`,
  ),
  Se = s(`<!> <!>`, 1),
  Ce = s(`<p class="caption svelte-u0mpi4">No comment yet.</p>`),
  we = s(`<form class="svelte-u0mpi4"><!> <div><!></div></form> <!>`, 1),
  Te = s(
    `<header class="head svelte-u0mpi4"><p class="caption kind svelte-u0mpi4"> </p> <h2 class="title svelte-u0mpi4" id="screen-h"> </h2> <p class="standing svelte-u0mpi4"><span aria-hidden="true"></span><span data-says="status"> </span></p> <!> <!></header> <hr class="rule svelte-u0mpi4"/> <!> <!> <section aria-labelledby="about-h" data-part="description" class="svelte-u0mpi4"><h3 class="sub svelte-u0mpi4" id="about-h">What it is about</h3> <!></section> <section aria-labelledby="proofs-h" data-part="proofs" class="svelte-u0mpi4"><h3 class="sub svelte-u0mpi4" id="proofs-h">Proofs</h3> <!></section> <!> <section aria-labelledby="history-h" data-part="history" class="svelte-u0mpi4"><h3 class="sub svelte-u0mpi4" id="history-h">History</h3> <!></section> <!> <section aria-labelledby="comments-h" data-part="comments" class="svelte-u0mpi4"><h3 class="sub svelte-u0mpi4" id="comments-h">Comments</h3> <!> <!></section>`,
    1,
  ),
  L = s(`<section class="item svelte-u0mpi4" aria-labelledby="screen-h"><!></section>`)
function R(s, d) {
  o(d, !0)
  let { item: h, items: b, meetings: N } = te(),
    P = C(() => h.view),
    R = C(() => p(P).ref ? N.view.markerOf(p(P).ref) : null),
    z = C(() => p(P).page),
    B = C(() => h.answering.view),
    V = C(() => h.commenting?.view ?? null),
    H = w(``),
    U = w(``),
    Ee = C(() => E(p(P).fields, new Date().toISOString().slice(0, 10))),
    W = new Date().toISOString().slice(0, 10),
    De = { key: (e) => e.ref ?? e.title, columns: [{ id: `title`, label: `Item`, value: (e) => e.title, width: `grow` }], second: (e) => e.note },
    Oe = C(() => (p(z)?.proofs ?? []).map((e) => ({ ref: e.ref, title: e.title, note: e.verdict, tone: e.tone }))),
    ke = C(() =>
      (p(z)?.links ?? []).map((e) => ({ ref: e.ref, title: e.title, note: `${e.relation}${e.status ? `, ${e.status.toLowerCase()}` : ``}`, tone: `` }))
    ),
    Ae = (e) => e.tone === `good` ? `hands` : e.tone === `bad` ? `silent` : `quiet`,
    je = (e) => (t) => {
      let n = e.find((e) => (e.ref ?? e.title) === t)
      n?.ref && b.open(n.ref)
    },
    G = {
      key: (e) => e.key,
      columns: [{ id: `title`, label: `What`, value: (e) => e.title, width: `grow` }],
      groupings: [O(`when`, `Day`, (e) => e.day, { chapters: `none`, today: W })],
      second: (e) => e.note || void 0,
    },
    Me = C(() => (p(z)?.history ?? []).map((e, t) => ({ key: String(t), day: e.day, title: e.says, note: ``, body: `` }))),
    Ne = C(() => (p(z)?.orders ?? []).map((e, t) => ({ key: String(t), day: e.day, title: e.what, note: e.who, body: `` }))),
    Pe = C(() => (p(z)?.comments ?? []).map((e, t) => ({ key: String(t), day: e.day, title: e.who, note: e.text, body: e.text }))),
    Fe = w(T({ ...D, group: `when` })),
    Ie = w(T({ ...D, group: `when` })),
    Le = w(T({ ...D, group: `when` })),
    Re = w(T(D)),
    ze = w(T(D)),
    K = w(null),
    q = C(() => p(Pe).find((e) => e.key === p(K)) ?? null),
    Be = (e) => {
      e?.preventDefault(), p(P).ref && h.answering.answer(p(P).ref, p(H)) && m(H, ``)
    },
    Ve = (e) => {
      e?.preventDefault(), p(P).ref && h.commenting?.answer(p(P).ref, p(U)) && m(U, ``)
    }
  var J = L(),
    Y = _(J),
    He = (e) => {
      var t = oe(), n = S(g(t), 2), i = f(n, !0), a = S(n, 2), o = _(a)
      k(o, {
        label: `Try again`,
        get icon() {
          return ae
        },
        onclick: () => h.reload(),
      }),
        y(a),
        x(() => r(i, p(P).error)),
        u(e, t)
    },
    X = (e) => {
      var t = F(), n = S(g(t), 2), i = f(n)
      x(() =>
        r(
          i,
          `The tracker has no item ${p(P).ref ?? `` ?? ``} at the moment shown${
            p(P).ref ? `` : `, and none is chosen`
          }. A commit of the past may predate it: return to the present to read it.`,
        )
      ), u(e, t)
    },
    Ue = (e) => {
      var t = se()
      u(e, t)
    },
    Z = (t) => {
      var o = Te(), s = g(o), d = _(s), b = f(d, !0), w = S(d, 2), T = f(w, !0), E = S(w, 2), D = _(E), O = S(D), te = f(O, !0)
      y(E)
      var N = S(E, 2),
        P = (e) => {
          var t = ce(), n = f(t)
          x(() => r(n, `Asked for by ${p(z).authors.askedBy ?? ``} · filed by ${p(z).authors.filedBy ?? ``}`)), u(e, t)
        }
      i(N, (e) => {
        p(z).authors && e(P)
      })
      var ae = S(N, 2),
        oe = (t) => {
          var n = ue()
          c(n, 21, () => p(Ee), (e) => e.label, (t, n) => {
            var a = le(),
              o = g(a),
              s = f(o, !0),
              c = S(o),
              l = _(c),
              d = (t) => {
                {
                  let i = C(() => ({ kind: `goal`, gate: p(n).gate }))
                  ne(t, {
                    get to() {
                      return p(i)
                    },
                    get label() {
                      return `Open ${p(n).value ?? ``} on the Plan`
                    },
                    children: (t, i) => {
                      e()
                      var a = ee()
                      x(() => r(a, p(n).value)), u(t, a)
                    },
                    $$slots: { default: !0 },
                  })
                }
              },
              m = (e) => {
                var t = ee()
                x(() => r(t, p(n).value)), u(e, t)
              }
            i(l, (e) => {
              p(n).gate ? e(d) : e(m, -1)
            }),
              y(c),
              x(() => r(s, p(n).label)),
              u(t, a)
          }),
            y(n),
            u(t, n)
        }
      i(ae, (e) => {
        p(Ee).length && e(oe)
      }), y(s)
      var F = S(s, 4),
        se = (e) => {
          var t = fe(),
            a = S(_(t), 2),
            o = f(a, !0),
            s = S(a, 2),
            c = f(s),
            l = S(s, 2),
            d = (e) => {
              var t = de(), i = _(t), a = f(i)
              y(t),
                x(() => {
                  n(i, `data-meeting`, p(R).meeting ?? ``), r(a, `Needs you · ${p(R).says ?? ``}`)
                }),
                u(e, t)
            }
          i(l, (e) => {
            p(R) && p(z).waits.owner && e(d)
          }),
            y(t),
            x(() => {
              r(o, p(z).waits.why), r(c, `Waiting for: ${p(z).waits.forWhom ?? ``}.`)
            }),
            u(e, t)
        },
        L = (e) => {
          var t = pe()
          u(e, t)
        }
      i(F, (e) => {
        p(z).waits ? e(se) : e(L, -1)
      })
      var W = S(F, 2),
        J = (e) => {
          var t = me(), n = S(_(t), 2), o = _(n)
          j(o, {
            label: `Say what is decided`,
            get value() {
              return p(H)
            },
            set value(e) {
              m(H, e, !0)
            },
          })
          var s = S(o, 2), c = _(s)
          {
            let e = C(() => !p(B).can || !p(H).trim())
            k(c, {
              label: `Answer`,
              get icon() {
                return re
              },
              variant: `primary`,
              get disabled() {
                return p(e)
              },
              why: `Write the answer first`,
              onclick: Be,
            })
          }
          y(s), y(n)
          var l = S(n, 2),
            d = (e) => {
              var t = I()
              let n
              var i = f(t, !0)
              x(() => {
                n = a(t, 1, `caption svelte-u0mpi4`, null, n, { error: p(B).phase === `FAILED` }), r(i, p(B).says)
              }), u(e, t)
            }
          i(l, (e) => {
            p(B).says && e(d)
          }),
            y(t),
            v(`submit`, n, Be),
            u(e, t)
        }
      i(W, (e) => {
        p(z).canAnswer && e(J)
      })
      var Y = S(W, 2), He = S(_(Y), 2)
      c(He, 17, () => p(z).description, l, (e, t) => {
        var n = he(), r = _(n)
        M(r, {
          get text() {
            return p(t)
          },
        }),
          y(n),
          u(e, n)
      }, (e) => {
        var t = ge()
        u(e, t)
      }), y(Y)
      var X = S(Y, 2),
        Ue = S(_(X), 2),
        Z = (e) => {
          {
            let t = C(() => je(p(Oe)))
            A(e, {
              quiet: !0,
              compact: !0,
              slice: `proofs`,
              get items() {
                return p(Oe)
              },
              get spec() {
                return De
              },
              label: `What proves it`,
              mark: Ae,
              get onopen() {
                return p(t)
              },
              nothing: `No proof matches`,
              get view() {
                return p(Re)
              },
              set view(e) {
                m(Re, e, !0)
              },
            })
          }
        },
        We = (e) => {
          var t = _e()
          u(e, t)
        }
      i(Ue, (e) => {
        p(z).proofs.length ? e(Z) : e(We, -1)
      }), y(X)
      var Ge = S(X, 2),
        Ke = (e) => {
          var t = ve(), n = S(_(t), 2)
          {
            let e = C(() => je(p(ke)))
            A(n, {
              quiet: !0,
              compact: !0,
              slice: `linked items`,
              get items() {
                return p(ke)
              },
              get spec() {
                return De
              },
              label: `The items it is linked to`,
              mark: () => `quiet`,
              get onopen() {
                return p(e)
              },
              nothing: `No linked item matches`,
              get view() {
                return p(ze)
              },
              set view(e) {
                m(ze, e, !0)
              },
            })
          }
          y(t), u(e, t)
        }
      i(Ge, (e) => {
        p(z).links.length && e(Ke)
      })
      var Q = S(Ge, 2),
        qe = S(_(Q), 2),
        Je = (e) => {
          A(e, {
            quiet: !0,
            compact: !0,
            slice: `history`,
            get items() {
              return p(Me)
            },
            get spec() {
              return G
            },
            label: `Its history`,
            nothing: `Nothing matches`,
            get view() {
              return p(Fe)
            },
            set view(e) {
              m(Fe, e, !0)
            },
          })
        },
        Ye = (e) => {
          var t = ye()
          u(e, t)
        }
      i(qe, (e) => {
        p(z).history.length ? e(Je) : e(Ye, -1)
      }), y(Q)
      var Xe = S(Q, 2),
        Ze = (e) => {
          var t = be(), n = S(_(t), 2)
          A(n, {
            quiet: !0,
            compact: !0,
            slice: `orders`,
            get items() {
              return p(Ne)
            },
            get spec() {
              return G
            },
            label: `Who ordered its changes`,
            nothing: `Nothing matches`,
            get view() {
              return p(Ie)
            },
            set view(e) {
              m(Ie, e, !0)
            },
          }),
            y(t),
            u(e, t)
        }
      i(Xe, (e) => {
        p(z).orders.length && e(Ze)
      })
      var Qe = S(Xe, 2),
        $ = S(_(Qe), 2),
        $e = (e) => {
          var t = Se(), n = g(t)
          A(n, {
            quiet: !0,
            compact: !0,
            slice: `comments`,
            get items() {
              return p(Pe)
            },
            get spec() {
              return G
            },
            label: `Its comments`,
            get open() {
              return p(K)
            },
            column: !1,
            onopen: (e) => m(K, p(K) === e ? null : e, !0),
            onclose: () => m(K, null),
            nothing: `No comment matches`,
            get view() {
              return p(Le)
            },
            set view(e) {
              m(Le, e, !0)
            },
          })
          var a = S(n, 2),
            o = (e) => {
              var t = xe(), n = _(t), i = _(n), a = f(i, !0)
              y(n)
              var o = S(n, 2)
              M(o, {
                get text() {
                  return p(q).body
                },
              }),
                y(t),
                x(() => r(a, p(q).title)),
                u(e, t)
            }
          i(a, (e) => {
            p(q) && e(o)
          }), u(e, t)
        },
        et = (e) => {
          var t = Ce()
          u(e, t)
        }
      i($, (e) => {
        p(z).comments.length ? e($e) : e(et, -1)
      })
      var tt = S($, 2),
        nt = (e) => {
          var t = we(), n = g(t), o = _(n)
          j(o, {
            label: `Add a comment`,
            get value() {
              return p(U)
            },
            set value(e) {
              m(U, e, !0)
            },
          })
          var s = S(o, 2), c = _(s)
          {
            let e = C(() => !p(V).can || !p(U).trim())
            k(c, {
              label: `Comment`,
              get icon() {
                return ie
              },
              get disabled() {
                return p(e)
              },
              why: `Write the comment first`,
              onclick: Ve,
            })
          }
          y(s), y(n)
          var l = S(n, 2),
            d = (e) => {
              var t = I()
              let n
              var i = f(t, !0)
              x(() => {
                n = a(t, 1, `caption svelte-u0mpi4`, null, n, { error: p(V).phase === `FAILED` }), r(i, p(V).says)
              }), u(e, t)
            }
          i(l, (e) => {
            p(V).says && e(d)
          }),
            v(`submit`, n, Ve),
            u(e, t)
        }
      i(tt, (e) => {
        h.commenting && p(V) && e(nt)
      }),
        y(Qe),
        x(() => {
          r(b, p(z).kind),
            r(T, p(z).title),
            a(D, 1, `dot ${p(z).status.tone ?? ``}`, `svelte-u0mpi4`),
            a(O, 1, `state ${p(z).status.tone ?? ``}`, `svelte-u0mpi4`),
            r(te, p(z).status.text)
        }),
        u(t, o)
    }
  i(Y, (e) => {
    p(P).phase === `FAILED` && !p(z) ? e(He) : !p(z) && p(P).phase !== `LOADING` ? e(X, 1) : p(z) ? e(Z, -1) : e(Ue, 2)
  }),
    y(J),
    x(() => {
      n(J, `aria-busy`, p(P).phase === `LOADING`), n(J, `data-ref`, p(P).ref)
    }),
    u(s, J),
    t()
}
export { R as default }
