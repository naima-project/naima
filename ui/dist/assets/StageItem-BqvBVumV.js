import {
  _ as p,
  _t as m,
  At as e,
  at as h,
  b as ee,
  bt as g,
  Dt as t,
  E as n,
  g as _,
  gt as v,
  ht as y,
  it as b,
  J as r,
  jt as x,
  K as i,
  l as S,
  m as te,
  Mt as a,
  nt as C,
  Ot as o,
  Q as s,
  rt as ne,
  S as c,
  Tt as l,
  U as u,
  ut as w,
  vt as T,
  W as d,
  wt as E,
  X as f,
  xt as D,
  yt as re,
} from "./runtime-Bi5JbOE1.js"
import {
  _t as oe,
  et as se,
  f as ce,
  fi as le,
  ft as ue,
  gt as de,
  Lr as O,
  ni as fe,
  p as k,
  pt as pe,
  st as me,
  ut as he,
  vt as ge,
  Xt as ie,
  Yt as ae,
} from "./core-DG5PlLrL.js"
import { t as _e } from "./Select-aOPoXKMZ.js"
import { i as ve, n as ye, o as A, r as be, s as xe, t as Se } from "./small-ClOYY9KA.js"
import { o as Ce } from "./small-lists-DmuILTWf.js"
import { t as we } from "./play-CtxJuYZ5.js"
import { n as Te, t as Ee } from "./message-square-Ci-_YPxi.js"
var j = {
  name: `arrow-right-left`,
  size: 24,
  node: [[`path`, { d: `m16 3 4 4-4 4` }], [`path`, { d: `M20 7H4` }], [`path`, { d: `m8 21-4-4 4-4` }], [`path`, { d: `M4 17h16` }]],
}
j.node
var De = new Set([`$$slots`, `$$events`, `$$legacy`])
function Oe(e, t) {
  let n = _(t, De)
  S(
    e,
    p(() => n, {
      get icon() {
        return j
      },
    }),
  )
}
var M = { name: `ban`, size: 24, node: [[`circle`, { cx: `12`, cy: `12`, r: `10` }], [`path`, { d: `M4.929 4.929 19.07 19.071` }]] }
M.node
var N = new Set([`$$slots`, `$$events`, `$$legacy`])
function ke(e, t) {
  let n = _(t, N)
  S(
    e,
    p(() => n, {
      get icon() {
        return M
      },
    }),
  )
}
var Ae = !1,
  je = s(`<span class="state svelte-tf607o"> </span>`),
  Me = s(`<label class="field svelte-tf607o"><span class="faint svelte-tf607o"> </span><textarea rows="2" class="svelte-tf607o"></textarea></label>`),
  Ne = s(`<form class="form svelte-tf607o" data-part="item-action-form"><!> <p class="actions svelte-tf607o"><!> <!></p></form>`),
  Pe = s(
    `<div class="row svelte-tf607o" role="group" aria-label="What to do with it" data-part="item-actions"></div> <!> <p class="said svelte-tf607o" role="status" data-part="item-action-said"> </p>`,
    1,
  ),
  Fe = s(
    `<section class="part svelte-tf607o" aria-labelledby="decided-h" data-part="decided"><h4 class="head svelte-tf607o" id="decided-h">Decided</h4> <!></section>`,
  ),
  Ie = s(
    `<section class="part svelte-tf607o" aria-labelledby="happened-h" data-part="happened"><h4 class="head svelte-tf607o" id="happened-h">What happened</h4> <!></section>`,
  ),
  Le = s(
    `<section class="part svelte-tf607o" aria-labelledby="landed-h" data-part="landed"><h4 class="head svelte-tf607o" id="landed-h">Landed</h4> <!></section>`,
  ),
  Re = s(`<p class="muted svelte-tf607o" data-part="counts"> </p>`),
  ze = s(`<!> <!> <!> <!>`, 1),
  Be = s(`<p class="muted svelte-tf607o"> </p> <!>`, 1),
  Ve = s(`<p class="muted svelte-tf607o"> </p>`),
  He = s(`<button class="go svelte-tf607o" type="button"><span class="words svelte-tf607o"> </span> <span aria-hidden="true">→</span></button>`),
  Ue = s(
    `<section class="part svelte-tf607o" aria-labelledby="why-h" data-part="why"><h4 class="head svelte-tf607o" id="why-h">Why it waits</h4> <p class="svelte-tf607o"> <span class="faint svelte-tf607o"> </span></p> <!> <!> <div class="act"><p class="actions svelte-tf607o"><button class="go svelte-tf607o" type="button" data-part="bring"><span class="words svelte-tf607o">Bring it to the chat</span> <span aria-hidden="true">→</span></button> <!></p> <p class="said svelte-tf607o" role="status" data-part="sent"> </p></div></section>`,
  ),
  We = s(
    `<section class="part svelte-tf607o" aria-labelledby="why-h" data-part="why"><h4 class="head svelte-tf607o" id="why-h">Why it waits</h4> <p class="svelte-tf607o"> </p> <p class="muted svelte-tf607o"> </p></section>`,
  ),
  Ge = s(
    `<section class="part svelte-tf607o" aria-labelledby="where-h"><h4 class="head svelte-tf607o" id="where-h">Where it stands</h4> <p class="svelte-tf607o"> </p></section>`,
  ),
  Ke = s(
    `<section class="part svelte-tf607o" aria-labelledby="where-h" data-part="where"><h4 class="head svelte-tf607o" id="where-h">Where it stands</h4> <p class="svelte-tf607o"> </p></section>`,
  ),
  qe = s(
    `<section class="part svelte-tf607o" aria-labelledby="ahead-h" data-part="ahead"><h4 class="head svelte-tf607o" id="ahead-h">Ahead</h4> <p class="svelte-tf607o"> </p> <!></section>`,
  ),
  Je = s(
    `<section class="part svelte-tf607o" aria-labelledby="when-h" data-part="commit"><h4 class="head svelte-tf607o" id="when-h">When and where</h4> <p class="svelte-tf607o"> </p> <!></section>`,
  ),
  Ye = s(`<p class="svelte-tf607o"> </p>`),
  Xe = s(`<p class="muted svelte-tf607o">No description yet.</p>`),
  Ze = s(
    `<section class="part svelte-tf607o" aria-labelledby="links-h" data-part="links"><h4 class="head svelte-tf607o" id="links-h">Linked to it</h4> <!></section>`,
  ),
  Qe = s(
    `<section class="part svelte-tf607o" aria-labelledby="history-h" data-part="history"><h4 class="head svelte-tf607o" id="history-h">Its history</h4> <!></section>`,
  ),
  $e = s(
    `<section class="part svelte-tf607o" aria-labelledby="about-h" data-part="description"><h4 class="head svelte-tf607o" id="about-h">What it is about</h4> <!></section> <!> <!>`,
    1,
  ),
  et = s(`<p class="muted svelte-tf607o" role="status">Reading the item…</p>`),
  tt = s(`<p class="error svelte-tf607o" role="alert"> </p>`),
  nt = s(
    `<article class="item svelte-tf607o" id="stage-item" aria-labelledby="stage-item-h"><p class="kind svelte-tf607o"> <!></p> <h3 class="title svelte-tf607o" id="stage-item-h" tabindex="-1"> </h3> <!> <div class="rule svelte-tf607o" aria-hidden="true"></div> <!> <!> <!> <!> <!> <!> <!> <!></article>`,
  )
function P(s, p) {
  o(p, !0)
  let _ = le(),
    { stage: S, home: C, stageItem: j, ledger: De, itemActions: M } = _,
    N = E(() => S.view),
    P = E(() => h(N).holds === `DIARY`),
    F = E(() => h(P) ? h(N).inner : h(N).item),
    I = E(() => h(P) && !h(N).inner ? De.view.told : null),
    rt = (e) => fe(e, { weekday: `long`, day: `numeric`, month: `long` }),
    L = E(() => j.view),
    R = E(() => ue(h(F)) && h(L).ref === h(F) ? h(L).page : null),
    it = E(() => ue(h(F)) && !h(R) && h(L).phase !== `FAILED`),
    z = E(() => _.waiting),
    B = E(() => h(N).holds === `WAITING` ? h(z)?.view.entries.find((e) => e.key === h(F)) ?? null : null),
    at = E(() => h(N).holds === `LEFT` ? pe(C.view.board.left, h(F)) : null),
    ot = E(() =>
      h(N).holds === `LEFT` ? C.view.board.left?.kinds.flatMap((e) => e.parts.flatMap((e) => e.items)).find((e) => e.ref === h(F))?.title ?? `` : ``
    ),
    st = E(() => h(N).holds === `BUGS` ? C.view.board.kinds.bugs(h(N).goal) : h(N).holds === `FEATURES` ? C.view.board.kinds.features(h(N).goal) : null),
    V = E(() => h(st)?.where.get(h(F)) ?? null),
    H = E(() => {
      if (h(N).holds !== `WORK`) return null
      let e = h(N).goal || C.view.board.goal?.gate || ``
      return _.work.view.rows(e)?.find((e) => e.ref === h(F)) ?? null
    }),
    ct = E(() => h(st)?.rows.find((e) => e.key === h(F))?.text ?? h(H)?.title ?? ``),
    U = E(() => {
      if (h(N).holds !== `COMMITS` || !h(F).startsWith(`commit:`)) return null
      let e = ae(h(N).slice)
      return e ? oe(C.view.board.riverAt(240, ge(e)), e).find((e) => e.key === h(F)) ?? null : null
    }),
    W = E(() => h(N).holds === `AHEAD` ? C.view.board.riverAt(240)?.marks.find((e) => e.key === h(F)) ?? null : null),
    G = E(() => h(W)?.gate ? C.view.board.details.goal(h(W).gate) : null),
    lt = E(() => h(I)?.says ?? h(R)?.title ?? h(B)?.sentence ?? (h(ot) || h(ct) || (h(U) ? he(h(U).subject, h(U).closes) : ``) || h(W)?.title) ?? ``),
    ut = E(() => h(I) ? rt(h(I).day) : h(R)?.kind ?? h(B)?.label ?? (h(U) ? h(U).closes.length ? `A landing` : `A commit` : h(W) ? ie[h(W).kind] : ``)),
    dt = E(() => !!h(B) && h(z)?.view.opened === h(B).key && h(z)?.view.shown === `SENT`),
    K = E(() => h(B) && h(z) ? h(z).view.outcome(h(B)) : null),
    ft = () => h(B) && h(z)?.bring(h(B).key),
    pt = (e) => fe(e, { weekday: `long`, day: `numeric`, month: `long`, hour: `2-digit`, minute: `2-digit` }),
    mt = E(() => !!h(B)?.meeting && !h(B).why.includes(h(B).meeting.title)),
    ht = D(void 0),
    gt = new Date().toISOString().slice(0, 10),
    q = re({ decided: O, happened: O, landed: O, unblocked: O, closes: O, linked: O, history: { ...O, group: `when` } }),
    _t = E(() => be((h(I)?.landed ?? []).map((e) => ({ ref: e.ref, title: e.name })))),
    vt = E(() => be(h(B)?.unblocked ?? [])),
    yt = E(() => be((h(U)?.closes ?? []).map((e) => ({ ref: e.ref, title: e.title || e.ref })))),
    bt = E(() =>
      ve([
        ...(h(R)?.proofs ?? []).map((e) => ({ ref: e.ref, title: e.title, note: e.verdict })),
        ...(h(R)?.links ?? []).map((e) => ({ ref: e.ref, title: e.title, note: `${e.relation}${e.status ? `, ${e.status.toLowerCase()}` : ``}` })),
      ])
    ),
    J = (e) => (t) => {
      let n = xe(e, t)
      n && xt(n)
    },
    xt = (e) => {
      Ae = !0, h(P) ? S.inner(e) : S.item(e)
    }
  te(() => {
    Ae && h(ht)?.focus({ preventScroll: !0 }), Ae = !1, M.leave()
  })
  let Y = E(() => M.view),
    St = { start: we, move: Oe, decide: Te, comment: Ee, wontfix: ke },
    X = E(() => h(Y).phase === `FORM` ? h(Y).row.find((e) => e.kind === h(Y).kind) ?? null : null),
    Z = D(``),
    Q = D(``),
    Ct = (e, t) => {
      g(Z, ``), g(Q, h(Y).gates[0]?.gate ?? ``, !0), t === `nothing` ? M.now(e) : M.open(e)
    }
  var $ = nt(),
    wt = y($),
    Tt = y(wt),
    Et = T(Tt),
    Dt = (e) => {
      var t = je(), i = m(t, !0)
      w(() => {
        n(t, `data-tone`, h(R).status.tone), r(i, h(R).status.text)
      }), f(e, t)
    }
  i(Et, (e) => {
    h(R) && e(Dt)
  }), x(wt)
  var Ot = T(wt, 2), kt = m(Ot, !0)
  ee(Ot, (e) => g(ht, e), () => h(ht))
  var At = T(Ot, 2),
    jt = (e) => {
      var t = Pe(), a = v(t)
      u(a, 21, () => h(Y).row, (e) => e.kind, (e, t) => {
        {
          let n = E(() => h(t).kind === `start` ? `primary` : h(t).kind === `wontfix` ? `danger` : `quiet`),
            r = E(() => h(t).why !== null || !h(Y).free),
            i = E(() => h(t).why ?? (h(Y).free ? void 0 : `One change at a time: the one on its way ends first.`)),
            a = E(() => h(Y).kind === h(t).kind && h(Y).phase === `FORM`)
          ce(e, {
            get label() {
              return h(t).label
            },
            get icon() {
              return St[h(t).kind]
            },
            size: `sm`,
            get variant() {
              return h(n)
            },
            get disabled() {
              return h(r)
            },
            get why() {
              return h(i)
            },
            get pressed() {
              return h(a)
            },
            onclick: () => Ct(h(t).kind, h(t).asks),
          })
        }
      }), x(a)
      var o = T(a, 2),
        s = (e) => {
          var t = Ne(),
            a = y(t),
            o = (e) => {
              {
                let t = E(() => h(Y).gates.map((e) => ({ value: e.gate, label: e.title })))
                _e(e, {
                  get label() {
                    return h(X).field
                  },
                  caption: !0,
                  get value() {
                    return h(Q)
                  },
                  get options() {
                    return h(t)
                  },
                  onchange: (e) => g(Q, e, !0),
                })
              }
            },
            s = (e) => {
              var t = Me(), n = y(t), i = m(n, !0), a = T(n)
              l(a), x(t), w(() => r(i, h(X).field)), c(a, () => h(Z), (e) => g(Z, e)), f(e, t)
            }
          i(a, (e) => {
            h(X).asks === `gate` ? e(o) : e(s, -1)
          })
          var u = T(a, 2), d = y(u)
          {
            let e = E(() => h(X).asks === `gate` ? !h(Q) : h(X).kind !== `decide` && !h(Z).trim())
            ce(d, {
              label: `Send`,
              size: `sm`,
              variant: `primary`,
              get disabled() {
                return h(e)
              },
            })
          }
          var p = T(d, 2)
          ce(p, { label: `Cancel`, size: `sm`, onclick: () => M.cancel() }),
            x(u),
            x(t),
            w(() => n(t, `data-kind`, h(X).kind)),
            b(`submit`, t, (e) => {
              e.preventDefault(), M.submit(h(X).asks === `gate` ? h(Q) : h(Z))
            }),
            f(e, t)
        }
      i(o, (e) => {
        h(X) && e(s)
      })
      var d = T(o, 2), p = m(d, !0)
      w(() => {
        n(d, `data-tone`, h(Y).tone === `failed` ? `danger` : h(Y).tone === `done` ? `agent` : h(Y).tone === `busy` ? `quiet` : void 0), r(p, h(Y).says)
      }), f(e, t)
    }
  i(At, (e) => {
    h(R) && h(Y).row.length && e(jt)
  })
  var Mt = T(At, 4),
    Nt = (e) => {
      let t = (e, t = a, n = a) => {
        let r = E(() => Ce(t()))
        {
          let t = E(() => A(`What`)), i = E(() => n() === `decided` ? `was decided` : `happened`), a = E(() => J(h(r)))
          k(e, {
            quiet: !0,
            compact: !0,
            get slice() {
              return n()
            },
            get items() {
              return h(r)
            },
            get spec() {
              return h(t)
            },
            get label() {
              return `What ${h(i) ?? ``} that day`
            },
            get onopen() {
              return h(a)
            },
            get view() {
              return q[n()]
            },
            set view(e) {
              q[n()] = e
            },
          })
        }
      }
      var n = ze(),
        o = v(n),
        s = (e) => {
          var n = Fe(), r = T(y(n), 2)
          t(r, () => h(I).decided, () => `decided`), x(n), f(e, n)
        }
      i(o, (e) => {
        h(I).decided.length && e(s)
      })
      var c = T(o, 2),
        l = (e) => {
          var n = Ie(), r = T(y(n), 2)
          t(r, () => h(I).happened, () => `happened`), x(n), f(e, n)
        }
      i(c, (e) => {
        h(I).happened.length && e(l)
      })
      var u = T(c, 2),
        d = (e) => {
          var t = Le(), n = T(y(t), 2)
          {
            let e = E(() => A(`Item`)), t = E(() => J(h(_t)))
            k(n, {
              quiet: !0,
              compact: !0,
              slice: `landed`,
              get items() {
                return h(_t)
              },
              get spec() {
                return h(e)
              },
              label: `What landed that day`,
              get onopen() {
                return h(t)
              },
              get view() {
                return q.landed
              },
              set view(e) {
                q.landed = e
              },
            })
          }
          x(t), f(e, t)
        }
      i(u, (e) => {
        h(I).landed.length && e(d)
      })
      var p = T(u, 2),
        ee = (e) => {
          var t = Re(), n = m(t, !0)
          w(() => r(n, h(I).counts)), f(e, t)
        }
      i(p, (e) => {
        h(I).counts && e(ee)
      }), f(e, n)
    }
  i(Mt, (e) => {
    h(I) && e(Nt)
  })
  var Pt = T(Mt, 2),
    Ft = (t) => {
      var a = Ue(), o = T(y(a), 2), s = y(o), c = T(s), l = m(c, !0)
      x(o)
      var u = T(o, 2),
        d = (e) => {
          var t = Be(), n = v(t), i = m(n), a = T(n, 2)
          {
            let e = E(() => A(`Item`)), t = E(() => J(h(vt)))
            k(a, {
              quiet: !0,
              compact: !0,
              slice: `waiting on it`,
              get items() {
                return h(vt)
              },
              get spec() {
                return h(e)
              },
              label: `The items that wait on it`,
              get onopen() {
                return h(t)
              },
              get view() {
                return q.unblocked
              },
              set view(e) {
                q.unblocked = e
              },
            })
          }
          w((e) => r(i, `${e ?? ``} ${h(B).unblocked.length === 1 ? `waits` : `wait`} on it`), [() => se(h(B).unblocked.length, `item`)]), f(e, t)
        }
      i(u, (e) => {
        h(B).unblocked.length && e(d)
      })
      var p = T(u, 2),
        ee = (e) => {
          var t = Ve(), n = m(t)
          w((e) => r(n, `On the meeting ${h(B).meeting.title ?? ``}, ${e ?? ``}.`), [
            () => h(B).meeting.when === `Whenever you're ready` ? `whenever you're ready` : h(B).meeting.when.toLowerCase(),
          ]), f(e, t)
        }
      i(p, (e) => {
        h(B).meeting && h(mt) && e(ee)
      })
      var g = T(p, 2),
        _ = y(g),
        b = y(_),
        S = T(b, 2),
        te = (t) => {
          var n = He(), i = y(n), a = m(i, !0)
          e(2), x(n), w(() => r(a, h(K).tone === `danger` ? `Try again` : `Bring it to the chat`)), ne(`click`, n, ft), f(t, n)
        }
      i(S, (e) => {
        h(dt) && h(K)?.send && e(te)
      }), x(_)
      var C = T(_, 2), D = m(C, !0)
      x(g),
        x(a),
        w((e) => {
          r(s, `${h(B).label ?? ``}${h(B).why ? `. ${h(B).why}` : `.`} `),
            r(l, e),
            b.disabled = !!h(z).view.past,
            n(C, `data-tone`, h(K)?.tone),
            r(D, h(dt) && h(K) ? h(K).says : ``)
        }, [() => h(B).raised ? h(z).view.raised(h(B)) : h(z).view.age(h(B))]),
        ne(`click`, b, ft),
        f(t, a)
    },
    It = (e) => {
      var t = We(), n = T(y(t), 2), i = m(n, !0), a = T(n, 2), o = m(a)
      x(t),
        w(() => {
          r(i, h(R).waits.why), r(o, `Waiting for: ${h(R).waits.forWhom ?? ``}.`)
        }),
        f(e, t)
    }
  i(Pt, (e) => {
    h(B) && h(z) ? e(Ft) : h(R)?.waits && e(It, 1)
  })
  var Lt = T(Pt, 2),
    Rt = (e) => {
      var t = Ge(), n = T(y(t), 2), i = m(n)
      x(t), w(() => r(i, `One of the ${h(at).kind ?? ``} left on ${C.view.board.left?.title ?? ``}, ${h(at).state ?? ``}.`)), f(e, t)
    }
  i(Lt, (e) => {
    h(at) && e(Rt)
  })
  var zt = T(Lt, 2),
    Bt = (e) => {
      var t = Ke(), n = T(y(t), 2), i = m(n)
      x(t),
        w(() =>
          r(
            i,
            `${h(V).group ?? ``}${h(V).age ? `, filed ${h(V).age === `today` ? `today` : `${h(V).age} ago`}` : ``}${
              h(V).who ? `; ${h(V).who === `you` ? `it waits for you` : `${h(V).who} holds it`}` : `; nobody holds it`
            }.`,
          )
        ),
        f(e, t)
    }
  i(zt, (e) => {
    h(V) && e(Bt)
  })
  var Vt = T(zt, 2),
    Ht = (e) => {
      var t = Ke(), n = T(y(t), 2), i = m(n)
      x(t),
        w(() =>
          r(
            i,
            `${h(H).category?.title ?? `In the order of work` ?? ``}${
              h(H).doing
                ? `; ${h(H).holder ? `${h(H).holder}: ` : ``}${h(H).doing}`
                : h(H).holder
                ? `; ${h(H).holder === `you` ? `it waits for you` : `${h(H).holder} holds it`}`
                : `; nobody holds it`
            }.`,
          )
        ),
        f(e, t)
    }
  i(Vt, (e) => {
    h(H) && e(Ht)
  })
  var Ut = T(Vt, 2),
    Wt = (e) => {
      var t = qe(),
        n = T(y(t), 2),
        a = m(n),
        o = T(n, 2),
        s = (e) => {
          var t = Ve(), n = m(t, !0)
          w(() => r(n, h(W).kind === `goal` || h(W).kind === `milestone` ? h(G).says : `On ${h(G).title}: ${h(G).says}`)), f(e, t)
        }
      i(o, (e) => {
        h(G) && (h(W).kind !== `epic` || h(G).title !== h(W).title) && e(s)
      }),
        x(t),
        w((e) => r(a, `${e ?? ``}.`), [() => me(h(W))]),
        f(e, t)
    }
  i(Ut, (e) => {
    h(W) && e(Wt)
  })
  var Gt = T(Ut, 2),
    Kt = (e) => {
      var t = Je(),
        n = T(y(t), 2),
        a = m(n),
        o = T(n, 2),
        s = (e) => {
          var t = Be(), n = v(t), i = m(n), a = T(n, 2)
          {
            let e = E(() => A(`Item`)), t = E(() => J(h(yt)))
            k(a, {
              quiet: !0,
              compact: !0,
              slice: `closed`,
              get items() {
                return h(yt)
              },
              get spec() {
                return h(e)
              },
              label: `The items it closed`,
              get onopen() {
                return h(t)
              },
              get view() {
                return q.closes
              },
              set view(e) {
                q.closes = e
              },
            })
          }
          w((e) => r(i, `It closed ${e ?? ``}`), [() => se(h(U).closes.length, `item`)]), f(e, t)
        }
      i(o, (e) => {
        h(U).closes.length && e(s)
      }),
        x(t),
        w((e, t) => r(a, `${e ?? ``}, ${t ?? ``}.`), [() => pt(h(U).t), () => h(U).branch ? `on ${de(h(U).branch)}` : `on the trunk`]),
        f(e, t)
    }
  i(Gt, (e) => {
    h(U) && e(Kt)
  })
  var qt = T(Gt, 2),
    Jt = (e) => {
      var t = $e(), n = v(t), a = T(y(n), 2)
      u(a, 17, () => h(R).description, d, (e, t) => {
        var n = Ye(), i = m(n, !0)
        w(() => r(i, h(t))), f(e, n)
      }, (e) => {
        var t = Xe()
        f(e, t)
      }), x(n)
      var o = T(n, 2),
        s = (e) => {
          var t = Ze(), n = T(y(t), 2)
          {
            let e = E(() => A(`Item`)), t = E(() => J(h(bt)))
            k(n, {
              quiet: !0,
              compact: !0,
              slice: `linked`,
              get items() {
                return h(bt)
              },
              get spec() {
                return h(e)
              },
              label: `The items linked to it`,
              get onopen() {
                return h(t)
              },
              nothing: `No linked item matches`,
              get view() {
                return q.linked
              },
              set view(e) {
                q.linked = e
              },
            })
          }
          x(t), f(e, t)
        }
      i(o, (e) => {
        ;(h(R).links.length || h(R).proofs.length) && e(s)
      })
      var c = T(o, 2),
        l = (e) => {
          var t = Qe(), n = T(y(t), 2)
          {
            let e = E(() => ye(h(R).history)), t = E(() => Se(gt))
            k(n, {
              quiet: !0,
              compact: !0,
              slice: `history`,
              get items() {
                return h(e)
              },
              get spec() {
                return h(t)
              },
              label: `Its history`,
              get view() {
                return q.history
              },
              set view(e) {
                q.history = e
              },
            })
          }
          x(t), f(e, t)
        }
      i(c, (e) => {
        h(R).history.length && e(l)
      }), f(e, t)
    },
    Yt = (e) => {
      var t = et()
      f(e, t)
    },
    Xt = (e) => {
      var t = tt(), n = m(t)
      w(() => r(n, `It could not be read: ${h(L).error ?? ``}`)), f(e, t)
    },
    Zt = E(() => ue(h(F)) && h(L).phase === `FAILED`)
  i(qt, (e) => {
    h(R) ? e(Jt) : h(it) ? e(Yt, 1) : h(Zt) && e(Xt, 2)
  }),
    x($),
    w(() => {
      n($, `data-part`, h(I) ? `stage-day` : `stage-item`),
        n($, `data-key`, h(I) ? h(I).day : h(F)),
        r(Tt, `${h(ut) ?? ``}${h(R) ? ` · ` : ``}`),
        r(kt, h(lt) || `An item`)
    }),
    f(s, $),
    t()
}
C([`click`])
export { P as default }
