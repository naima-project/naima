import {
  _ as p,
  _t as m,
  a as ee,
  At as e,
  at as h,
  b as te,
  bt as g,
  Dt as t,
  dt as _,
  E as n,
  g as v,
  gt as y,
  H as r,
  ht as b,
  it as ne,
  J as i,
  jt as x,
  K as a,
  l as S,
  M as o,
  mt as C,
  nt as w,
  Ot as s,
  Q as c,
  rt as T,
  tt as E,
  U as l,
  ut as D,
  vt as O,
  W as u,
  wt as k,
  X as d,
  xt as A,
  Z as f,
} from "./runtime-Bi5JbOE1.js"
import { Cr as j, Er as M, fi as R, Jr as N, kr as z, l as B, mr as V, Or as P, pr as H, Sr as F, T as I, Wr as L, wr as U, xr as W } from "./core-DG5PlLrL.js"
import { t as re } from "./chevron-down-OtwIGF6y.js"
import { n as ie, r as ae, t as oe } from "./Linked-DquV4dRw.js"
import { n as G, t as K } from "./refs-DaotvPMI.js"
import { n as q, t as se } from "./Chain-CZcirKTg.js"
import { t as ce } from "./RunHistory-QOOIBqDJ.js"
var J = { name: `chevron-up`, size: 24, node: [[`path`, { d: `m18 15-6-6-6 6` }]] }
J.node
var Y = new Set([`$$slots`, `$$events`, `$$legacy`])
function le(e, t) {
  let n = v(t, Y)
  S(
    e,
    p(() => n, {
      get icon() {
        return J
      },
    }),
  )
}
function ue(e) {
  let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, {
      acceptNode: (e) => e.parentElement?.closest(`a, pre`) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    }),
    n = []
  for (let e = t.nextNode(); e; e = t.nextNode()) n.push(e)
  let r = 0
  for (let e of n) {
    let t = G(e.data)
    if (!t.some((e) => e.ref)) continue
    let n = document.createDocumentFragment()
    for (let e of t) {
      if (!e.ref) {
        n.append(e.text)
        continue
      }
      let t = document.createElement(`a`)
      t.href = K(e.ref), t.dataset.ref = e.ref, t.textContent = e.text, n.append(t), r++
    }
    e.replaceWith(n)
  }
  return r
}
var de = c(`<p class="muted svelte-e783fp" role="alert"> </p> <div><!></div>`, 1),
  fe = c(`<p class="muted svelte-e783fp" role="status">The tracker has no such item at the moment shown; a commit of the past may predate it.</p>`),
  pe = c(`<p class="muted svelte-e783fp" aria-live="polite">Reading the item…</p>`),
  me = c(`<dt class="svelte-e783fp"> </dt><dd class="svelte-e783fp"><!></dd>`, 1),
  he = c(`<dl data-part="fields" class="svelte-e783fp"></dl>`),
  ge = c(
    `<section data-part="waits" class="svelte-e783fp"><h3 class="svelte-e783fp">Why it waits</h3> <p class="svelte-e783fp"> </p> <p class="muted svelte-e783fp"> </p></section>`,
  ),
  _e = c(`<p class="muted svelte-e783fp" aria-live="polite"> </p>`),
  ve = c(
    `<section data-part="answer" class="svelte-e783fp"><h3 class="svelte-e783fp">Your answer</h3> <form class="svelte-e783fp"><!> <div><!></div></form> <!></section>`,
  ),
  ye = c(`<section data-part="item-chain" class="svelte-e783fp"><h3 class="svelte-e783fp">From what was asked to what was checked</h3> <!></section>`),
  be = c(`<p class="svelte-e783fp"> </p>`),
  xe = c(`<section data-part="item-test" class="svelte-e783fp"><h3 class="svelte-e783fp">How it fails</h3> <!> <!></section>`),
  Se = c(`<div class="md svelte-e783fp"></div>`),
  Ce = c(`<p class="svelte-e783fp"><!></p>`),
  we = c(`<p class="muted svelte-e783fp">No description yet</p>`),
  Te = c(`<li><a class="svelte-e783fp"> </a> <span> </span></li>`),
  Ee = c(`<li><a class="svelte-e783fp"> </a> <span class="muted svelte-e783fp"> </span></li>`),
  De = c(`<section data-part="links" class="svelte-e783fp"><h3 class="svelte-e783fp">Links</h3> <ul class="svelte-e783fp"><!> <!></ul></section>`),
  Oe = c(`<li><span class="when svelte-e783fp"> </span> <span><!></span></li>`),
  ke = c(`<ol class="svelte-e783fp"></ol>`),
  Ae = c(`<p class="muted svelte-e783fp">No date is recorded for it.</p>`),
  je = c(`<section data-part="history" class="svelte-e783fp"><h3 class="svelte-e783fp">History and thread</h3> <!></section>`),
  Me = c(`<p class="muted svelte-e783fp">Peeking: Space or Esc closes, Enter opens it in full.</p>`),
  Ne = c(
    `<header class="svelte-e783fp"><p class="kicker svelte-e783fp"><span class="kind svelte-e783fp"> </span> · <span> </span></p> <h2 class="svelte-e783fp"> </h2></header> <!> <!> <!> <!> <!> <section data-part="description" class="svelte-e783fp"><h3 class="svelte-e783fp">What it is about</h3> <!></section> <!> <!> <!>`,
    1,
  ),
  Pe = c(
    `<aside aria-label="Item" data-part="item-drawer"><div class="bar svelte-e783fp"><span class="place svelte-e783fp"><!></span> <!> <button type="button" class="icon svelte-e783fp" aria-label="Previous item (k)"><!></button> <button type="button" class="icon svelte-e783fp" aria-label="Next item (j)"><!></button> <button type="button" class="icon svelte-e783fp" aria-label="Close (Esc)"><!></button></div> <!></aside>`,
  )
function X(c, p) {
  s(p, !0)
  let v = R(),
    S = I({ call: (e, t) => L(e, t), metro: v.metro, moment: () => null, ref: () => F.ref, answering: v.item.answering }),
    w = k(() => S.view),
    G = k(() => h(w).page),
    J = k(() => v.item.answering.view),
    Y = k(() => F.ref !== null),
    X = A(``),
    Fe = A(void 0),
    Z = A(!1)
  _(() => {
    h(w).readme && !h(Z) && H().then(() => g(Z, !0))
  })
  let Ie = k(() => h(Z) && h(w).readme ? V(z(h(w).readme)) : ``),
    Le = () => new Date().toISOString().slice(0, 10),
    Re = k(() => M(h(w).fields, Le())),
    Q = A(void 0)
  _(() => {
    h(Q) && h(Ie) && ue(h(Q))
  })
  let ze = null
  _(() => {
    let e = v.shell.view.screen
    ze !== null && e !== ze && W(), ze = e
  })
  let Be = (e) => {
      let t = e.target?.closest(`a[data-ref]`)
      !t || e.metaKey || e.ctrlKey || e.shiftKey || (e.preventDefault(), j(t.dataset.ref, F.among))
    },
    Ve = k(() => !!F.ref && q.test(F.ref)),
    $ = k(() => F.ref && /^(tests|properties)\//.test(F.ref) ? v.failedTests?.testPanel(F.ref) ?? null : null),
    He = k(() => F.ref ? F.among.indexOf(F.ref) + 1 : 0)
  _(() => {
    let e = document.getElementById(`app`)
    if (!e || !h(Y)) return
    let t = matchMedia(`(width <= 32rem)`), n = () => e.toggleAttribute(`inert`, t.matches)
    return n(), t.addEventListener(`change`, n), () => {
      t.removeEventListener(`change`, n), e.removeAttribute(`inert`)
    }
  })
  let Ue = null
  _(() => {
    let e = F.ref
    e && e !== Ue && (g(X, ``), S.reload(), h(Fe)?.scrollTo({ top: 0 })), Ue = e
  }),
    _(() => {
      h(J).phase === `DONE` && S.reload()
    })
  let We = (e) => e instanceof HTMLElement && (e.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)),
    Ge = (e) => {
      !h(Y) || e.metaKey || e.ctrlKey || e.altKey ||
        (e.key === `Escape` ? (e.preventDefault(), W()) : We(e.target) || e.key !== `j` && e.key !== `k` || (e.preventDefault(), U(e.key === `j` ? 1 : -1)))
    },
    Ke = (e) => K(e),
    qe = (e, t) => {
      e.preventDefault(), t && j(t, F.among)
    },
    Je = () => {
      let e = F.ref
      W(), e && v.items.open(e)
    }
  var Ye = f()
  ne(`keydown`, C, Ge)
  var Xe = y(Ye),
    Ze = (t) => {
      var s = Pe()
      let c
      var p = b(s),
        _ = b(p),
        C = b(_),
        A = (e) => {
          var t = E()
          D(() => i(t, `${h(He) ?? ``} of ${F.among.length ?? ``}`)), d(e, t)
        }
      a(C, (e) => {
        F.among.length > 1 && e(A)
      }), x(_)
      var M = O(_, 2),
        I = (t) => {
          N(t, {
            variant: `ghost`,
            onclick: Je,
            children: (t, n) => {
              e()
              var r = E(`Open its page`)
              d(t, r)
            },
            $$slots: { default: !0 },
          })
        }
      a(M, (e) => {
        h(G) && !F.peek && e(I)
      })
      var L = O(M, 2), R = b(L)
      B(R, {
        children: (e, t) => {
          le(e, {})
        },
        $$slots: { default: !0 },
      }), x(L)
      var z = O(L, 2), V = b(z)
      B(V, {
        children: (e, t) => {
          re(e, {})
        },
        $$slots: { default: !0 },
      }), x(z)
      var H = O(z, 2), K = b(H)
      B(K, {
        children: (e, t) => {
          ee(e, {})
        },
        $$slots: { default: !0 },
      }),
        x(H),
        x(p)
      var q = O(p, 2),
        Y = (t) => {
          var n = de(), r = y(n), a = m(r), o = O(r, 2), s = b(o)
          N(s, {
            onclick: () => S.reload(),
            children: (t, n) => {
              e()
              var r = E(`Try again`)
              d(t, r)
            },
            $$slots: { default: !0 },
          }),
            x(o),
            D(() => i(a, `This item could not be read: ${h(w).error ?? ``}`)),
            d(t, n)
        },
        ue = (e) => {
          var t = fe()
          d(e, t)
        },
        Z = (e) => {
          var t = pe()
          d(e, t)
        },
        Le = (t) => {
          var s = Ne(), c = y(s), p = b(c), ee = b(p), _ = m(ee, !0), S = O(ee, 2), C = m(S, !0)
          x(p)
          var w = O(p, 2), A = m(w, !0)
          x(c)
          var M = O(c, 2),
            P = (t) => {
              var n = he()
              l(n, 21, () => h(Re), (e) => e.label, (t, n) => {
                var r = me(),
                  o = y(r),
                  s = m(o, !0),
                  c = O(o),
                  l = b(c),
                  u = (t) => {
                    {
                      let r = k(() => ({ kind: `goal`, gate: h(n).gate }))
                      ie(t, {
                        get to() {
                          return h(r)
                        },
                        get label() {
                          return `Open ${h(n).value ?? ``} on the Plan`
                        },
                        children: (t, r) => {
                          e()
                          var a = E()
                          D(() => i(a, h(n).value)), d(t, a)
                        },
                        $$slots: { default: !0 },
                      })
                    }
                  },
                  f = (e) => {
                    var t = E()
                    D(() => i(t, h(n).value)), d(e, t)
                  }
                a(l, (e) => {
                  h(n).gate ? e(u) : e(f, -1)
                }),
                  x(c),
                  D(() => i(s, h(n).label)),
                  d(t, r)
              }),
                x(n),
                d(t, n)
            }
          a(M, (e) => {
            !h(Ve) && h(Re).length && e(P)
          })
          var I = O(M, 2),
            L = (e) => {
              var t = ge(), n = O(b(t), 2), r = m(n, !0), a = O(n, 2), o = m(a)
              x(t),
                D(() => {
                  i(r, h(G).waits.why), i(o, `Waiting for: ${h(G).waits.forWhom ?? ``}.`)
                }),
                d(e, t)
            }
          a(I, (e) => {
            h(G).waits && e(L)
          })
          var R = O(I, 2),
            z = (t) => {
              var n = ve(), r = O(b(n), 2), o = b(r)
              ae(o, {
                label: `Say what is decided`,
                get value() {
                  return h(X)
                },
                set value(e) {
                  g(X, e, !0)
                },
              })
              var s = O(o, 2), c = b(s)
              {
                let t = k(() => !h(J).can || !h(X).trim())
                N(c, {
                  variant: `primary`,
                  type: `submit`,
                  get disabled() {
                    return h(t)
                  },
                  children: (t, n) => {
                    e()
                    var r = E(`Answer`)
                    d(t, r)
                  },
                  $$slots: { default: !0 },
                })
              }
              x(s), x(r)
              var l = O(r, 2),
                u = (e) => {
                  var t = _e(), n = m(t, !0)
                  D(() => i(n, h(J).says)), d(e, t)
                }
              a(l, (e) => {
                h(J).says && e(u)
              }),
                x(n),
                ne(`submit`, r, (e) => {
                  e.preventDefault(), F.ref && v.item.answering.answer(F.ref, h(X)) && g(X, ``)
                }),
                d(t, n)
            }
          a(R, (e) => {
            h(G).canAnswer && !F.peek && e(z)
          })
          var B = O(R, 2),
            V = (e) => {
              var t = ye(), n = O(b(t), 2)
              se(n, {
                get of() {
                  return F.ref
                },
              }),
                x(t),
                d(e, t)
            }
          a(B, (e) => {
            h(Ve) && e(V)
          })
          var H = O(B, 2),
            U = (e) => {
              var t = xe(),
                n = O(b(t), 2),
                r = (e) => {
                  var t = be(), n = m(t, !0)
                  D(() => i(n, h($).failure)), d(e, t)
                }
              a(n, (e) => {
                h($).failure && e(r)
              })
              var o = O(n, 2),
                s = (e) => {
                  ce(e, {
                    get row() {
                      return h($).history
                    },
                    onopen: (e) => j(e, F.among),
                  })
                }
              a(o, (e) => {
                h($).history && e(s)
              }),
                x(t),
                d(e, t)
            }
          a(H, (e) => {
            h($) && e(U)
          })
          var W = O(H, 2),
            re = O(b(W), 2),
            K = (e) => {
              var t = Se()
              r(t, () => h(Ie), !0), x(t), te(t, (e) => g(Q, e), () => h(Q)), T(`click`, t, Be), d(e, t)
            },
            q = (e) => {
              var t = f(), n = y(t)
              l(n, 17, () => h(G).description, u, (e, t) => {
                var n = Ce(), r = b(n)
                oe(r, {
                  get text() {
                    return h(t)
                  },
                  get among() {
                    return F.among
                  },
                }),
                  x(n),
                  d(e, n)
              }), d(e, t)
            },
            Y = (e) => {
              var t = we()
              d(e, t)
            }
          a(re, (e) => {
            h(Ie) ? e(K) : h(G).description.length ? e(q, 1) : e(Y, -1)
          }), x(W)
          var le = O(W, 2),
            ue = (e) => {
              var t = De(), r = O(b(t), 2), a = b(r)
              l(a, 17, () => h(G).proofs, (e) => e.ref ?? e.title, (e, t) => {
                var r = Te(), a = b(r), s = m(a, !0), c = O(a, 2), l = m(c, !0)
                x(r),
                  D((e) => {
                    n(a, `href`, e), i(s, h(t).title), o(c, 1, `verdict ${h(t).tone ?? ``}`, `svelte-e783fp`), i(l, h(t).verdict)
                  }, [() => h(t).ref ? Ke(h(t).ref) : `#`]),
                  T(`click`, a, (e) => qe(e, h(t).ref)),
                  d(e, r)
              })
              var s = O(a, 2)
              l(s, 17, () => h(G).links, (e) => e.ref ?? e.title, (e, t) => {
                var r = Ee(), a = b(r), o = m(a, !0), s = O(a, 2), c = m(s)
                x(r),
                  D((e, r) => {
                    n(a, `href`, e), i(o, h(t).title), i(c, `${h(t).relation ?? ``}${r ?? ``}`)
                  }, [() => h(t).ref ? Ke(h(t).ref) : `#`, () => h(t).status ? `, ${h(t).status.toLowerCase()}` : ``]),
                  T(`click`, a, (e) => qe(e, h(t).ref)),
                  d(e, r)
              }),
                x(r),
                x(t),
                d(e, t)
            }
          a(le, (e) => {
            !F.peek && (h(G).proofs.length || h(G).links.length) && e(ue)
          })
          var de = O(le, 2),
            fe = (e) => {
              var t = je(),
                n = O(b(t), 2),
                r = (e) => {
                  var t = ke()
                  l(t, 21, () => h(G).history, u, (e, t) => {
                    var n = Oe(), r = b(n), a = m(r, !0), o = O(r, 2), s = b(o)
                    oe(s, {
                      get text() {
                        return h(t).says
                      },
                      get among() {
                        return F.among
                      },
                    }),
                      x(o),
                      x(n),
                      D(() => i(a, h(t).when)),
                      d(e, n)
                  }),
                    x(t),
                    d(e, t)
                },
                o = (e) => {
                  var t = Ae()
                  d(e, t)
                }
              a(n, (e) => {
                h(G).history.length ? e(r) : e(o, -1)
              }),
                x(t),
                d(e, t)
            }
          a(de, (e) => {
            F.peek || e(fe)
          })
          var pe = O(de, 2),
            Pe = (e) => {
              var t = Me()
              d(e, t)
            }
          a(pe, (e) => {
            F.peek && e(Pe)
          }),
            D(() => {
              i(_, h(G).kind), o(S, 1, `state ${h(G).status.tone ?? ``}`, `svelte-e783fp`), i(C, h(G).status.text), i(A, h(G).title)
            }),
            d(t, s)
        }
      a(q, (e) => {
        h(w).phase === `FAILED` && !h(G) ? e(Y) : !h(G) && h(w).phase !== `LOADING` ? e(ue, 1) : h(G) ? e(Le, -1) : e(Z, 2)
      }),
        x(s),
        te(s, (e) => g(Fe, e), () => h(Fe)),
        D((e, t) => {
          c = o(s, 1, `drawer svelte-e783fp`, null, c, { peek: F.peek }), n(s, `data-ref`, F.ref), n(s, `data-peek`, F.peek), L.disabled = e, z.disabled = t
        }, [() => !P(F.ref, F.among, -1), () => !P(F.ref, F.among, 1)]),
        T(`click`, L, () => U(-1)),
        T(`click`, z, () => U(1)),
        T(`click`, H, function (...e) {
          W?.apply(this, e)
        }),
        d(t, s)
    }
  a(Xe, (e) => {
    h(Y) && e(Ze)
  }),
    d(c, Ye),
    t()
}
w([`click`])
export { X as default }
