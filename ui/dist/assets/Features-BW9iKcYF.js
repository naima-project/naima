import {
  $ as e,
  _ as S,
  _t as C,
  At as t,
  at as w,
  B as n,
  b as T,
  bt as E,
  D as r,
  Dt as i,
  dt as D,
  E as a,
  et as O,
  F as o,
  g as k,
  gt as A,
  h as j,
  ht as M,
  it as N,
  J as s,
  jt as P,
  K as c,
  l as F,
  M as l,
  Mt as u,
  N as d,
  nt as I,
  O as f,
  Ot as p,
  Q as m,
  R as h,
  rt as L,
  s as R,
  st as ee,
  T as g,
  tt as z,
  U as _,
  ut as B,
  V as v,
  vt as V,
  W as y,
  wt as H,
  X as b,
  x as te,
  xt as U,
  yt as W,
  Z as x,
  z as G,
} from "./runtime-Bi5JbOE1.js"
import { Cr as K, ei as ae, fi as q, Jr as ne, l as J, Lr as re, p as oe, St as ie, y as Y } from "./core-DG5PlLrL.js"
import { t as se } from "./Stack-DbgCN8Od.js"
import { t as X } from "./check-DoExNiWS.js"
import { t as ce } from "./ZoomControls-BS2ADYJo.js"
import { t as le } from "./ZoomAxis-DM09NcEG.js"
import { t as ue } from "./linked-view-DMsSTuPa.js"
import { o as de } from "./calm-jTIHzASl.js"
import { t as fe } from "./Screen-Dnj0-_sr.js"
var pe = {
  name: `circle-alert`,
  size: 24,
  node: [[`circle`, { cx: `12`, cy: `12`, r: `10` }], [`line`, { x1: `12`, x2: `12`, y1: `8`, y2: `12` }], [`line`, {
    x1: `12`,
    x2: `12.01`,
    y1: `16`,
    y2: `16`,
  }]],
  aliases: [`alert-circle`],
}
pe.node
var me = new Set([`$$slots`, `$$events`, `$$legacy`])
function he(e, t) {
  let n = k(t, me)
  F(
    e,
    S(() => n, {
      get icon() {
        return pe
      },
    }),
  )
}
var Z = {
  name: `flag`,
  size: 24,
  node: [[`path`, {
    d: `M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528`,
  }]],
}
Z.node
var ge = new Set([`$$slots`, `$$events`, `$$legacy`])
function _e(e, t) {
  let n = k(t, ge)
  F(
    e,
    S(() => n, {
      get icon() {
        return Z
      },
    }),
  )
}
var Q = {
  name: `target`,
  size: 24,
  node: [[`circle`, { cx: `12`, cy: `12`, r: `10` }], [`circle`, { cx: `12`, cy: `12`, r: `6` }], [`circle`, { cx: `12`, cy: `12`, r: `2` }]],
}
Q.node
var ve = new Set([`$$slots`, `$$events`, `$$legacy`])
function ye(e, t) {
  let n = k(t, ve)
  F(
    e,
    S(() => n, {
      get icon() {
        return Q
      },
    }),
  )
}
var be = {
  name: `bug`,
  size: 24,
  node: [
    [`path`, { d: `M12 20v-9` }],
    [`path`, { d: `M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z` }],
    [`path`, { d: `M14.12 3.88 16 2` }],
    [`path`, { d: `M21 21a4 4 0 0 0-3.81-4` }],
    [`path`, { d: `M21 5a4 4 0 0 1-3.55 3.97` }],
    [`path`, { d: `M22 13h-4` }],
    [`path`, { d: `M3 21a4 4 0 0 1 3.81-4` }],
    [`path`, { d: `M3 5a4 4 0 0 0 3.55 3.97` }],
    [`path`, { d: `M6 13H2` }],
    [`path`, { d: `m8 2 1.88 1.88` }],
    [`path`, { d: `M9 7.13V6a3 3 0 1 1 6 0v1.13` }],
  ],
}
be.node
var xe = new Set([`$$slots`, `$$events`, `$$legacy`])
function Se(e, t) {
  let n = k(t, xe)
  F(
    e,
    S(() => n, {
      get icon() {
        return be
      },
    }),
  )
}
var Ce = { name: `chart-line`, size: 24, node: [[`path`, { d: `M3 3v16a2 2 0 0 0 2 2h16` }], [`path`, { d: `m19 9-5 5-4-4-3 3` }]], aliases: [`line-chart`] }
Ce.node
var we = new Set([`$$slots`, `$$events`, `$$legacy`])
function Te(e, t) {
  let n = k(t, we)
  F(
    e,
    S(() => n, {
      get icon() {
        return Ce
      },
    }),
  )
}
var Ee = {
  name: `box`,
  size: 24,
  node: [[`path`, { d: `M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z` }], [`path`, {
    d: `m3.3 7 8.7 5 8.7-5`,
  }], [`path`, { d: `M12 22V12` }]],
}
Ee.node
var De = new Set([`$$slots`, `$$events`, `$$legacy`])
function Oe(e, t) {
  let n = k(t, De)
  F(
    e,
    S(() => n, {
      get icon() {
        return Ee
      },
    }),
  )
}
var ke = m(`<p class="num svelte-1tv8vn7"><button type="button" class="pick big svelte-1tv8vn7"> <small class="svelte-1tv8vn7"> </small></button></p>`),
  Ae = m(`<p class="num svelte-1tv8vn7"> <small class="svelte-1tv8vn7"> </small></p>`),
  $ = m(`<span> </span> `, 1),
  je = m(`<button type="button" class="pick svelte-1tv8vn7"> </button>`),
  Me = m(
    `<section class="lead svelte-1tv8vn7" aria-labelledby="lead-h" data-part="lead"><h3 id="lead-h"><!> <span class="when svelte-1tv8vn7"> </span></h3> <!> <p class="says svelte-1tv8vn7"><!><!></p></section>`,
  )
function Ne(e, t) {
  p(t, !0)
  var n = Me(), r = M(n), o = M(r)
  J(o, {
    children: (e, n) => {
      var r = x(),
        i = A(r),
        a = (e) => {
          _e(e, {})
        },
        o = (e) => {
          ye(e, {})
        },
        s = (e) => {
          Se(e, {})
        },
        l = (e) => {
          X(e, {})
        },
        u = (e) => {
          Te(e, {})
        },
        d = (e) => {
          Oe(e, {})
        },
        f = (e) => {
          he(e, {})
        }
      c(i, (e) => {
        t.lead.icon === `flag`
          ? e(a)
          : t.lead.icon === `target`
          ? e(o, 1)
          : t.lead.icon === `bug`
          ? e(s, 2)
          : t.lead.icon === `check`
          ? e(l, 3)
          : t.lead.icon === `chart`
          ? e(u, 4)
          : t.lead.icon === `box`
          ? e(d, 5)
          : e(f, -1)
      }), b(e, r)
    },
    $$slots: { default: !0 },
  })
  var u = V(o), f = V(u), m = C(f, !0)
  P(r)
  var h = V(r, 2),
    g = (e) => {
      var n = ke(), r = M(n), i = M(r, !0), a = V(i), o = C(a, !0)
      P(r),
        P(n),
        B(() => {
          s(i, t.lead.number), s(o, t.lead.unit)
        }),
        L(`click`, r, () => t.onpick(t.lead.pick)),
        b(e, n)
    },
    v = (e) => {
      var n = Ae(), r = M(n, !0), i = V(r), a = C(i, !0)
      P(n),
        B(() => {
          s(r, t.lead.number), s(a, t.lead.unit)
        }),
        b(e, n)
    }
  c(h, (e) => {
    t.onpick && t.lead.pick ? e(g) : e(v, -1)
  })
  var S = V(h, 2),
    T = M(S),
    E = (e) => {
      var n = $(), r = A(n), i = C(r, !0), a = V(r, 1, !0)
      a.nodeValue = ` `,
        B(() => {
          l(r, 1, d(t.lead.tone), `svelte-1tv8vn7`), s(i, t.lead.status)
        }),
        b(e, n)
    }
  c(T, (e) => {
    t.lead.status && e(E)
  })
  var D = V(T),
    O = (e) => {
      var n = x(), r = A(n)
      _(r, 17, () => t.lead.parts, y, (e, n) => {
        var r = x(),
          i = A(r),
          o = (e) => {
            var r = je(), i = C(r, !0)
            B(() => {
              a(r, `aria-label`, w(n).label), s(i, w(n).text)
            }),
              L(`click`, r, () => t.onpick(w(n).pick)),
              b(e, r)
          },
          l = (e) => {
            var t = z()
            B(() => s(t, w(n).text)), b(e, t)
          }
        c(i, (e) => {
          w(n).pick ? e(o) : e(l, -1)
        }), b(e, r)
      }), b(e, n)
    },
    k = (e) => {
      var n = z()
      B(() => s(n, t.lead.says)), b(e, n)
    }
  c(D, (e) => {
    t.onpick && t.lead.parts ? e(O) : e(k, -1)
  }),
    P(S),
    P(n),
    B(() => {
      l(r, 1, `head ${t.lead.tone ?? ``}`, `svelte-1tv8vn7`), s(u, ` ${t.lead.head ?? ``} `), s(m, t.lead.when)
    }),
    b(e, n),
    i()
}
I([`click`])
var Pe = m(`<span class="why svelte-o7h736"> </span>`),
  Fe = m(`<span><span class="you svelte-o7h736">Needs you</span> </span>`),
  Ie = m(`<span class="text svelte-o7h736"><span class="k label svelte-o7h736"> </span> <span class="what title svelte-o7h736"> </span> <!> <!></span>`),
  Le = m(`<span class="proof svelte-o7h736">Its proof: <a class="plain svelte-o7h736"> </a></span>`),
  Re = m(`<a class="entry svelte-o7h736"><!> <span> </span></a> <!>`, 1),
  ze = m(`<div class="entry svelte-o7h736"><!></div>`),
  Be = m(`<li class="svelte-o7h736"><!></li>`),
  Ve = m(`<ul class="waits svelte-o7h736"></ul>`)
function He(e, t) {
  p(t, !0)
  let n = (e, t = u) => {
      var n = Ie(),
        r = M(n),
        i = C(r, !0),
        o = V(r, 2),
        d = C(o, !0),
        f = V(o, 2),
        p = (e) => {
          var n = Pe(), r = C(n, !0)
          B(() => s(r, t().why)), b(e, n)
        }
      c(f, (e) => {
        t().why && e(p)
      })
      var m = V(f, 2),
        h = (e) => {
          let n = H(() => g(t().ref))
          var r = Fe()
          let i
          var o = V(M(r))
          P(r),
            B(() => {
              i = l(r, 1, `mark svelte-o7h736`, null, i, { on: w(n).meeting !== null }), a(r, `data-meeting`, w(n).meeting ?? ``), s(o, ` · ${w(n).says ?? ``}`)
            }),
            b(e, r)
        },
        _ = H(() => g(t().ref))
      c(m, (e) => {
        w(_) && e(h)
      }),
        P(n),
        B((e) => {
          s(i, t().label), s(d, e)
        }, [() => ae(t().title)]),
        b(e, n)
    },
    { arrive: r, reorder: o } = q().motion,
    d = j(t, `main`, 3, !1),
    f = j(t, `marks`, 3, !0),
    m = (() => {
      try {
        return q().meetings
      } catch {
        return null
      }
    })(),
    g = (e) => f() && m ? m.view.markerOf(e) : null,
    v = (e) => `#item/${e}`,
    y = (e, n) => {
      e.preventDefault(), K(n) || t.onopen?.(n)
    }
  var x = Ve()
  _(x, 31, () => t.entries, (e) => e.ref, (e, i, u) => {
    var f = Be(),
      p = M(f),
      m = (e) => {
        var t = Re(), r = A(t), o = M(r)
        n(o, () => w(i))
        var f = V(o, 2)
        let p
        var m = C(f, !0)
        P(r)
        var h = V(r, 2),
          g = (e) => {
            var t = Le(), n = V(M(t)), r = C(n, !0)
            P(t),
              B((e) => {
                a(n, `href`, e), s(r, w(i).proof.title)
              }, [() => v(w(i).proof.ref)]),
              L(`click`, n, (e) => y(e, w(i).proof.ref)),
              b(e, t)
          }
        c(h, (e) => {
          w(i).proof && e(g)
        }),
          B((e) => {
            a(r, `href`, e), p = l(f, 1, `act svelte-o7h736`, null, p, { main: d() && w(u) === 0 }), s(m, w(i).action)
          }, [() => v(w(i).ref)]),
          L(`click`, r, (e) => y(e, w(i).ref)),
          b(e, t)
      },
      g = (e) => {
        var t = ze(), r = M(t)
        n(r, () => w(i)), P(t), b(e, t)
      }
    c(p, (e) => {
      t.onopen ? e(m) : e(g, -1)
    }),
      P(f),
      B(() => a(f, `data-ref`, w(i).ref)),
      G(3, f, () => r),
      h(f, () => o, null),
      b(e, f)
  }),
    P(x),
    b(e, x),
    i()
}
I([`click`])
var Ue = (e) => {
    var t = We(), n = M(t)
    J(n, {
      children: (e, t) => {
        R(e, {})
      },
      $$slots: { default: !0 },
    }),
      P(t),
      b(e, t)
  },
  We = m(`<span class="chev svelte-pr88kh"><!></span>`),
  Ge = m(`<p class="calm svelte-pr88kh" data-part="calm"><span class="ok svelte-pr88kh"><!></span> </p>`),
  Ke = m(`<div class="rows you-rows svelte-pr88kh"><!></div>`),
  qe = m(`<span class="act svelte-pr88kh"> <!></span>`),
  Je = m(
    `<li class="svelte-pr88kh"><button type="button" class="card svelte-pr88kh"><span class="k svelte-pr88kh"> </span> <span class="what svelte-pr88kh"> </span> <span class="line svelte-pr88kh"> </span> <!></button></li>`,
  ),
  Ye = m(`<ul class="grid svelte-pr88kh"></ul>`),
  Xe = m(
    `<li class="svelte-pr88kh"><button type="button" class="entry svelte-pr88kh"><span class="t svelte-pr88kh"><span class="k svelte-pr88kh"> </span><span class="what svelte-pr88kh"> </span><span class="line svelte-pr88kh"> </span></span> <!></button></li>`,
  ),
  Ze = m(`<ul class="rows svelte-pr88kh"></ul>`),
  Qe = m(
    `<section class="group svelte-pr88kh"><h3><button type="button" class="head svelte-pr88kh"><!><span class="name"> </span> <small class="svelte-pr88kh"> </small></button></h3> <div><!></div></section>`,
  ),
  $e = m(`<p class="none svelte-pr88kh" data-part="empties"> </p>`),
  et = m(`<!> <!> <!>`, 1)
function tt(e, t) {
  p(t, !0)
  let { arrive: n, reorder: r } = q().motion,
    o = j(t, `calm`, 3, null),
    u = j(t, `cards`, 3, !1),
    f = H(() => t.groups.filter((e) => e.entries.length)),
    m = H(() => t.groups.filter((e) => !e.entries.length)),
    g = H(() => {
      let e = w(m).map((e) => e.title.replace(/,.*$/, ``))
      return e.length ? `Nothing in ${e.length > 1 ? `${e.slice(0, -1).join(`, `)} or ${e.at(-1)}` : e[0]}.` : ``
    })
  var v = et(),
    y = A(v),
    S = (e) => {
      var t = Ge(), n = M(t), r = M(n)
      J(r, {
        children: (e, t) => {
          X(e, {})
        },
        $$slots: { default: !0 },
      }), P(n)
      var i = V(n, 1, !0)
      P(t), B(() => s(i, o())), b(e, t)
    }
  c(y, (e) => {
    o() && e(S)
  })
  var T = V(y, 2)
  _(T, 17, () => w(f), (e) => e.key, (e, i) => {
    let o = H(() => t.shows(w(i)))
    var f = Qe(), p = M(f), m = M(p), g = M(m)
    Ue(g)
    var v = V(g), y = C(v, !0), S = V(v, 2), T = C(S, !0)
    P(m), P(p)
    var E = V(p, 2),
      D = M(E),
      O = (e) => {
        var o = x(),
          l = A(o),
          d = (e) => {
            var n = Ke(), r = M(n)
            {
              let e = H(() =>
                w(i).entries.map((e) => ({ ref: e.ref, label: e.kicker, title: e.title, why: e.line, action: e.action ?? `Open`, proof: e.proof ?? null }))
              )
              He(r, {
                get entries() {
                  return w(e)
                },
                get onopen() {
                  return t.onopen
                },
                main: !0,
              })
            }
            P(n), b(e, n)
          },
          f = (e) => {
            var o = Ye()
            _(o, 29, () => w(i).entries, (e) => e.ref, (e, i) => {
              var o = Je(),
                l = M(o),
                u = M(l),
                d = C(u, !0),
                f = V(u, 2),
                p = C(f, !0),
                m = V(f, 2),
                g = C(m, !0),
                _ = V(m, 2),
                v = (e) => {
                  var t = qe(), n = M(t, !0)
                  Ue(V(n)), P(t), B(() => s(n, w(i).action)), b(e, t)
                }
              c(_, (e) => {
                w(i).action && e(v)
              }),
                P(l),
                P(o),
                B((e) => {
                  a(o, `data-ref`, w(i).ref), s(d, w(i).kicker), s(p, e), s(g, w(i).line)
                }, [() => ae(w(i).title)]),
                L(`click`, l, () => t.onopen(w(i).ref)),
                G(3, o, () => n),
                h(o, () => r, null),
                b(e, o)
            }),
              P(o),
              b(e, o)
          },
          p = (e) => {
            var o = Ze()
            _(o, 29, () => w(i).entries, (e) => e.ref, (e, i) => {
              var o = Xe(), c = M(o), l = M(c), u = M(l), d = C(u, !0), f = V(u), p = C(f, !0), m = V(f), g = C(m, !0)
              P(l),
                Ue(V(l, 2)),
                P(c),
                P(o),
                B((e) => {
                  a(o, `data-ref`, w(i).ref), s(d, w(i).kicker), s(p, e), s(g, w(i).line)
                }, [() => ae(w(i).title)]),
                L(`click`, c, () => t.onopen(w(i).ref)),
                G(3, o, () => n),
                h(o, () => r, null),
                b(e, o)
            }),
              P(o),
              b(e, o)
          }
        c(l, (e) => {
          w(i).key === `you` ? e(d) : u() ? e(f, 1) : e(p, -1)
        }), b(e, o)
      }
    c(D, (e) => {
      w(o) && e(O)
    }),
      P(E),
      P(f),
      B(() => {
        a(f, `aria-labelledby`, `g-${w(i).key ?? ``}`),
          a(f, `data-group`, w(i).key),
          l(p, 1, d(w(i).tone), `svelte-pr88kh`),
          a(m, `id`, `g-${w(i).key ?? ``}`),
          a(m, `aria-expanded`, w(o)),
          a(m, `aria-controls`, `gl-${w(i).key ?? ``}`),
          s(y, w(i).title),
          s(T, w(i).entries.length),
          a(E, `id`, `gl-${w(i).key ?? ``}`),
          a(E, `hidden`, !w(o))
      }),
      L(`click`, m, () => t.ontoggle(w(i).key)),
      b(e, f)
  })
  var E = V(T, 2),
    D = (e) => {
      var t = $e(), n = C(t, !0)
      B(() => s(n, w(g))), b(e, t)
    }
  c(E, (e) => {
    w(g) && e(D)
  }),
    b(e, v),
    i()
}
I([`click`])
var nt = m(`<label><input class="radio svelte-pkxvjk" type="radio"/> <!></label>`),
  rt = m(`<div class="toggle svelte-pkxvjk" role="radiogroup" data-part="view-toggle"></div>`)
function it(e, t) {
  let o = O()
  p(t, !0)
  let s = j(t, `label`, 3, `View as`)
  var c = rt()
  _(c, 21, () => t.modes, (e) => e.id, (e, i) => {
    let s = H(() => w(i).icon)
    var c = nt()
    let u
    var d = M(c)
    g(d)
    var p = V(d, 2)
    J(p, {
      children: (e, t) => {
        var r = x(), i = A(r)
        n(i, () => w(s), (e, t) => {
          t(e, {})
        }), b(e, r)
      },
      $$slots: { default: !0 },
    }),
      P(c),
      B(() => {
        u = l(c, 1, `option svelte-pkxvjk`, null, u, { chosen: t.value === w(i).id }),
          a(c, `title`, w(i).label),
          a(d, `name`, `${o}-view`),
          f(d, w(i).id),
          a(d, `aria-label`, w(i).label),
          r(d, t.value === w(i).id)
      }),
      L(`change`, d, () => t.onchange(w(i).id)),
      b(e, c)
  }),
    P(c),
    B(() => a(c, `aria-label`, s())),
    b(e, c),
    i()
}
I([`change`])
var at = {
  name: `layout-grid`,
  size: 24,
  node: [[`rect`, { width: `7`, height: `7`, x: `3`, y: `3`, rx: `1` }], [`rect`, { width: `7`, height: `7`, x: `14`, y: `3`, rx: `1` }], [`rect`, {
    width: `7`,
    height: `7`,
    x: `14`,
    y: `14`,
    rx: `1`,
  }], [`rect`, { width: `7`, height: `7`, x: `3`, y: `14`, rx: `1` }]],
}
at.node
var ot = new Set([`$$slots`, `$$events`, `$$legacy`])
function st(e, t) {
  let n = k(t, ot)
  F(
    e,
    S(() => n, {
      get icon() {
        return at
      },
    }),
  )
}
var ct = {
  name: `list`,
  size: 24,
  node: [[`path`, { d: `M3 5h.01` }], [`path`, { d: `M3 12h.01` }], [`path`, { d: `M3 19h.01` }], [`path`, { d: `M8 5h13` }], [`path`, { d: `M8 12h13` }], [
    `path`,
    { d: `M8 19h13` },
  ]],
}
ct.node
var lt = new Set([`$$slots`, `$$events`, `$$legacy`])
function ut(e, t) {
  let n = k(t, lt)
  F(
    e,
    S(() => n, {
      get icon() {
        return ct
      },
    }),
  )
}
var dt = {
  name: `table`,
  size: 24,
  node: [[`path`, { d: `M12 3v18` }], [`rect`, { width: `18`, height: `18`, x: `3`, y: `3`, rx: `2` }], [`path`, { d: `M3 9h18` }], [`path`, {
    d: `M3 15h18`,
  }]],
}
dt.node
var ft = new Set([`$$slots`, `$$events`, `$$legacy`])
function pt(e, t) {
  let n = k(t, ft)
  F(
    e,
    S(() => n, {
      get icon() {
        return dt
      },
    }),
  )
}
var mt = m(`<div class="tools svelte-kejfmw"><!></div>`)
function ht(e, t) {
  p(t, !0)
  let n = j(t, `extra`, 19, () => []),
    r = H(() => [{ id: `table`, label: `Table`, icon: pt }, { id: `tiles`, label: `Cards`, icon: st }, { id: `list`, label: `List`, icon: ut }, ...n()]),
    { listViews: a } = q(),
    o = H(() => a.view.mode(t.screen, w(r).map((e) => e.id)))
  var s = mt()
  it(M(s), {
    get modes() {
      return w(r)
    },
    get value() {
      return w(o)
    },
    onchange: (e) => a.choose(t.screen, e),
  }),
    P(s),
    b(e, s),
    i()
}
var gt = m(`<div><!></div>`)
function _t(e, t) {
  let n = j(t, `gap`, 3, `sm`), r = j(t, `justify`, 3, `start`), i = j(t, `align`, 3, `center`)
  var a = gt(), o = M(a)
  v(o, () => t.children), P(a), B(() => l(a, 1, `cluster gap-${n() ?? ``} justify-${r() ?? ``} align-${i() ?? ``}`, `svelte-2y2hj5`)), b(e, a)
}
var vt = m(`<!> <!> <!>`, 1), yt = m(`<dialog class="dialog svelte-1nbstz7"><!></dialog>`)
function bt(e, n) {
  let r = O()
  p(n, !0)
  let o = U(void 0)
  D(() => {
    w(o) && (n.open && !w(o).open && w(o).showModal(), !n.open && w(o).open && w(o).close())
  })
  var l = yt(), u = M(l)
  se(u, {
    gap: `lg`,
    children: (e, i) => {
      var a = vt(), o = A(a)
      Y(o, {
        as: `h2`,
        size: `lg`,
        strong: !0,
        get id() {
          return `${r}-title`
        },
        children: (e, r) => {
          t()
          var i = z()
          B(() => s(i, n.title)), b(e, i)
        },
        $$slots: { default: !0 },
      })
      var l = V(o, 2)
      v(l, () => n.children)
      var u = V(l, 2),
        d = (e) => {
          _t(e, {
            gap: `sm`,
            justify: `end`,
            children: (e, t) => {
              var r = x(), i = A(r)
              v(i, () => n.actions), b(e, r)
            },
            $$slots: { default: !0 },
          })
        }
      c(u, (e) => {
        n.actions && e(d)
      }), b(e, a)
    },
    $$slots: { default: !0 },
  }),
    P(l),
    T(l, (e) => E(o, e), () => w(o)),
    B(() => a(l, `aria-labelledby`, `${r}-title`)),
    N(`close`, l, () => n.open && n.onclose()),
    b(e, l),
    i()
}
var xt = m(`<button type="button" class="type svelte-59an3m"> <span class="n svelte-59an3m"> </span></button>`),
  St = m(`<div class="controls svelte-59an3m"><div class="types svelte-59an3m" role="group" aria-label="Item types"></div></div>`),
  Ct = e(`<line class="svelte-59an3m"></line>`),
  wt = e(`<line class="now svelte-59an3m"></line><text class="now-t svelte-59an3m"> </text>`, 1),
  Tt = e(`<rect class="mark svelte-59an3m" height="20" rx="4"></rect>`),
  Et = e(`<circle class="mark svelte-59an3m" r="10"></circle>`),
  Dt = e(
    `<line aria-hidden="true"></line><g role="button" aria-haspopup="dialog"><title> </title><rect class="hit svelte-59an3m" height="44" rx="8"></rect><!><text text-anchor="middle" class="svelte-59an3m"> </text></g>`,
    1,
  ),
  Ot = e(`<g class="band svelte-59an3m" tabindex="-1" role="group" aria-label="Gates and milestones"></g>`),
  kt = e(
    `<g class="fold svelte-59an3m" role="button"><rect class="hit svelte-59an3m" width="44" height="44" rx="8"></rect><path class="chev svelte-59an3m"></path></g>`,
  ),
  At = e(`<tspan> </tspan>`),
  jt = e(`<line class="due svelte-59an3m"><title>Due</title></line>`),
  Mt = e(`<text class="gname svelte-59an3m"><title> </title> <!></text><text class="gcount svelte-59an3m"> </text><text></text><!><text> </text>`, 1),
  Nt = e(`<rect class="lane svelte-59an3m" height="18" rx="6"></rect><text class="fname svelte-59an3m"> </text><text class="lanet svelte-59an3m"> </text>`, 1),
  Pt = e(`<tspan class="tag svelte-59an3m"> </tspan>`),
  Ft = e(`<tspan><!> </tspan>`),
  It = e(`<text class="nodate svelte-59an3m">no date yet</text>`),
  Lt = e(`<rect class="plan svelte-59an3m" height="20" rx="7"></rect>`),
  Rt = e(`<rect height="11" rx="4"></rect>`),
  zt = e(`<rect class="expb svelte-59an3m" height="11" rx="4"></rect><path class="est svelte-59an3m"></path>`, 1),
  Bt = e(`<line></line>`),
  Vt = e(`<g class="full svelte-59an3m" aria-hidden="true"><rect rx="6" class="svelte-59an3m"></rect><text class="fname svelte-59an3m"></text></g>`),
  Ht = e(
    `<a><title> </title><rect class="hitrow svelte-59an3m" x="0" rx="6"></rect><text class="fname svelte-59an3m"></text><!><!><!><!><!><text> </text><!></a>`,
  ),
  Ut = e(`<g><!><!></g>`),
  Wt = e(`<rect class="ovl" height="14" rx="4"><title> </title></rect>`),
  Gt = e(`<path><title> </title></path><!>`, 1),
  Kt = e(`<rect class="ld over svelte-59an3m"></rect>`),
  qt = e(`<rect><title> </title></rect><!>`, 1),
  Jt = e(`<text class="gcount svelte-59an3m"> </text>`),
  Yt = e(
    `<g class="hist" role="img"><text class="gname svelte-59an3m" x="12">Resource histogram</text><text class="gcount svelte-59an3m" x="12">pieces in progress a day</text><text class="gcount svelte-59an3m" x="12"> </text><!><line class="cap svelte-59an3m"></line><line class="base svelte-59an3m"></line><text> </text><!></g>`,
  ),
  Xt = m(`<li class="svelte-59an3m">each trunk commit its own place along the time axis: Ctrl or ⌘ and scroll, or − + Fit, to zoom</li>`),
  Zt = m(
    `<li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><rect class="ld svelte-59an3m" x="8" y="4" width="5" height="10"></rect><rect class="ld over svelte-59an3m" x="14" y="0" width="5" height="4"></rect><rect class="ld svelte-59an3m" x="14" y="4" width="5" height="10"></rect></svg>over-allocated: above capacity</li>`,
  ),
  Qt = m(`<section class="detail svelte-59an3m" aria-live="polite"><!> <!> <!> <!> <div class="detail-actions svelte-59an3m"><!> <!></div></section>`),
  $t = m(`<!> <!>`, 1),
  en = m(
    `<section class="gantt svelte-59an3m"><div class="head svelte-59an3m"><!> <!></div> <!> <figure class="chart svelte-59an3m"><div class="zbar svelte-59an3m"><!></div> <svg role="group" class="svelte-59an3m"><defs><clipPath><rect y="0"></rect></clipPath><pattern width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="exp-bg svelte-59an3m" width="6" height="6"></rect><line class="exp-ln svelte-59an3m" x1="0" y1="0" x2="0" y2="6"></line></pattern><pattern width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line class="ovl-ln svelte-59an3m" x1="0" y1="0" x2="0" y2="5"></line></pattern><marker viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arr svelte-59an3m" d="M0 0 L8 4 L0 8 z"></path></marker><marker viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arr bad svelte-59an3m" d="M0 0 L8 4 L0 8 z"></path></marker></defs><g class="axis svelte-59an3m" aria-hidden="true"><!><!><text class="svelte-59an3m">Against the plan</text></g><line class="axisline svelte-59an3m"></line><!><!><!><!><!></svg></figure> <ul class="key svelte-59an3m" aria-label="How to read the Gantt"><!> <li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><rect class="plan svelte-59an3m" x="1" y="1" width="24" height="12" rx="4"></rect></svg>planned, as first set</li> <li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><rect class="seg work svelte-59an3m" x="1" y="3" width="24" height="8" rx="3"></rect></svg>actual</li> <li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><rect class="seg stalled svelte-59an3m" x="1" y="3" width="24" height="8" rx="3"></rect></svg>stalled or paused</li> <li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><rect x="1" y="3" width="24" height="8" rx="3"></rect></svg>expected, from now to the forecast</li> <li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><path class="est svelte-59an3m" d="M13 1 l6 6 l-6 6 l-6 -6 z"></path></svg>expected end</li> <li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><rect class="seg work ended svelte-59an3m" x="1" y="3" width="24" height="8" rx="3"></rect></svg>landed or closed</li> <li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><line class="drift late svelte-59an3m" x1="1" x2="25" y1="7" y2="7"></line></svg>drift: late against the plan</li> <li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><path class="dep svelte-59an3m" d="M2 3 h4 V11 H20"></path></svg>blocked by the one before</li> <li class="svelte-59an3m"><svg viewBox="0 0 26 14" aria-hidden="true" class="svelte-59an3m"><rect x="3" y="2" width="20" height="10" rx="3"></rect></svg>overlap: starts before that one ends</li> <!></ul> <!> <!></section>`,
  )
function tn(e, n) {
  let r = O()
  p(n, !0)
  let u = (e, t, n) => t < n.length - 1 ? `${e} ` : e,
    f = j(n, `goals`, 19, () => []),
    m = j(n, `pins`, 19, () => []),
    h = j(n, `types`, 3, null),
    g = j(n, `histogram`, 3, !0),
    v = U(void 0),
    S = U(void 0),
    k = U(0),
    N = new Map(),
    F = H(() =>
      n.state.draw(n.data, {
        now: n.now,
        goals: f(),
        pins: m(),
        types: h(),
        histogram: g(),
        ...n.label ? { label: n.label } : {},
        ...w(k) ? { width: w(k) } : {},
      })
    ),
    I = H(() => w(F).axis.ruler.marks.filter((e) => e.label && e.level !== `commit`)),
    R = U(void 0)
  D(() => {
    if (!w(R)) return
    let e = w(R),
      t = (t) => {
        let r = e.getBoundingClientRect(), i = (t.clientX - r.left) * w(F).width / Math.max(1, r.width)
        n.state.zoom.wheel(t, w(F).axis.at(i), w(F).axis.perPx) && t.preventDefault()
      }
    return e.addEventListener(`wheel`, t, { passive: !1 }), () => e.removeEventListener(`wheel`, t)
  })
  let W = H(() => w(F).rows.find((e) => e.kind !== `goal` && e.kind !== `lane` && e.id === n.state.picked) ?? null),
    G = H(() => w(F).pins.find((e) => e.pin.id === n.state.opened?.id) ?? null),
    K = H(() => w(F).rows.filter((e) => e.kind === `goal`).map((e) => e.id.slice(2))),
    re = H(() => w(F).rows.some((e) => e.kind === `goal` && !e.folded)),
    ie = () => typeof matchMedia == `function` && matchMedia(`(prefers-reduced-motion: reduce)`).matches
  D(() => {
    n.state.connect({
      focusPin: (e) => N.get(e)?.focus(),
      focusBand: () => w(v)?.focus(),
      scrollToPicked: () => queueMicrotask(() => w(S)?.scrollIntoView({ block: `nearest`, behavior: ie() ? `auto` : `smooth` })),
    })
  }),
    D(() => {
      let e = n.data, t = m()
      ee(() => n.state.reload(e, t))
    })
  let ae = (e, t) => {
      ;(e.key === `Enter` || e.key === ` `) && (e.preventDefault(), t())
    },
    q = (e, t) => (N.set(t, e), { destroy: () => N.delete(t) }),
    J = (e) => e.tag ? `${e.tag} ${e.title}` : e.title,
    oe = (e) => e.pin.kind === `gate` ? Math.max(10, e.text.length * 3.6 + 4) : 10,
    se = (e, t) => e.length > t ? e.slice(0, t - 1) + `…` : e
  var X = en(), ue = M(X), de = M(ue)
  Y(de, {
    as: `h3`,
    size: `md`,
    strong: !0,
    children: (e, n) => {
      t()
      var r = z()
      B(() => s(r, w(K).length ? `Timeline by goal` : `Timeline`)), b(e, r)
    },
    $$slots: { default: !0 },
  })
  var fe = V(de, 2),
    pe = (e) => {
      {
        let r = H(() => !n.state.chartEnabled)
        ne(e, {
          variant: `ghost`,
          get disabled() {
            return w(r)
          },
          onclick: () => n.state.foldAll(w(K)),
          children: (e, n) => {
            t()
            var r = z()
            B(() => s(r, w(re) ? `Fold every goal` : `Unfold every goal`)), b(e, r)
          },
          $$slots: { default: !0 },
        })
      }
    }
  c(fe, (e) => {
    w(K).length && e(pe)
  }), P(ue)
  var me = V(ue, 2),
    he = (e) => {
      var t = St(), r = M(t)
      _(r, 21, () => w(F).types, (e) => e.type ?? ``, (e, t) => {
        var r = xt(), i = M(r), o = V(i), c = C(o, !0)
        P(r),
          B(() => {
            a(r, `aria-pressed`, n.state.type === w(t).type), r.disabled = !n.state.chartEnabled, s(i, `${w(t).label ?? ``} `), s(c, w(t).n)
          }),
          L(`click`, r, () => n.state.show(w(t).type)),
          b(e, r)
      }),
        P(r),
        P(t),
        b(e, t)
    }
  c(me, (e) => {
    h() || e(he)
  })
  var Z = V(me, 2), ge = M(Z), _e = M(ge)
  ce(_e, {
    get zoom() {
      return n.state.zoom
    },
    what: `the Gantt`,
  }), P(ge)
  var Q = V(ge, 2), ve = M(Q), ye = M(ve), be = C(ye), xe = V(ye), Se = V(xe), Ce = V(Se), we = V(Ce)
  P(ve)
  var Te = V(ve), Ee = M(Te)
  _(Ee, 17, () => w(I), y, (e, t) => {
    var n = Ct()
    B(() => {
      a(n, `x1`, w(t).x), a(n, `x2`, w(t).x), a(n, `y1`, w(F).top), a(n, `y2`, w(F).height - 6)
    }), b(e, n)
  })
  var De = V(Ee),
    Oe = (e) => {
      var t = wt(), n = A(t), r = V(n), i = C(r, !0)
      B(() => {
        a(n, `x1`, w(F).now.x),
          a(n, `x2`, w(F).now.x),
          a(n, `y1`, w(F).top),
          a(n, `y2`, w(F).height - 6),
          a(r, `x`, w(F).now.x + 4),
          a(r, `y`, w(F).height - 10),
          s(i, w(F).now.label)
      }), b(e, t)
    },
    ke = H(() => w(F).axis.inside(w(F).now.x))
  c(De, (e) => {
    w(ke) && e(Oe)
  })
  var Ae = V(De)
  P(Te)
  var $ = V(Te), je = V($)
  {
    let e = H(() => w(F).axisY - 12)
    le(je, {
      get ruler() {
        return w(F).axis.ruler
      },
      get y() {
        return w(F).axisY
      },
      get labelY() {
        return w(e)
      },
      toward: `up`,
    })
  }
  var Me = V(je),
    Ne = (e) => {
      var t = Ot()
      _(t, 21, () => w(F).pins, (e) => e.pin.id, (e, t) => {
        var r = Dt(), i = A(r)
        let u
        var d = V(i)
        let f
        var p = M(d),
          m = C(p, !0),
          h = V(p),
          g = V(h),
          _ = (e) => {
            var n = Tt()
            B((e, r) => {
              a(n, `x`, e), a(n, `y`, w(t).y - 10), a(n, `width`, r)
            }, [() => w(t).x - oe(w(t)), () => 2 * oe(w(t))]), b(e, n)
          },
          v = (e) => {
            var n = Et()
            B(() => {
              a(n, `cx`, w(t).x), a(n, `cy`, w(t).y)
            }), b(e, n)
          }
        c(g, (e) => {
          w(t).pin.kind === `gate` ? e(_) : e(v, -1)
        })
        var y = V(g), x = C(y, !0)
        P(d),
          o(d, (e, t) => q?.(e, t), () => w(t).pin.id),
          B((e, r, o) => {
            u = l(i, 0, `pinl s-${w(t).state ?? ``}`, `svelte-59an3m`, u, { gate: w(t).pin.kind === `gate` }),
              a(i, `x1`, w(t).x),
              a(i, `x2`, w(t).x),
              a(i, `y1`, w(t).y + 10),
              a(i, `y2`, w(F).height - 6),
              f = l(d, 0, `pin s-${w(t).state ?? ``}`, `svelte-59an3m`, f, { gate: w(t).pin.kind === `gate` }),
              a(d, `tabindex`, n.state.chartEnabled ? 0 : -1),
              a(d, `aria-label`, w(t).says),
              s(m, w(t).says),
              a(h, `x`, e),
              a(h, `y`, w(t).y - 22),
              a(h, `width`, r),
              a(y, `x`, w(t).x),
              a(y, `y`, w(t).y + 4.5),
              s(x, o)
          }, [
            () => w(t).x - Math.max(oe(w(t)) + 2, 22),
            () => Math.max(2 * oe(w(t)) + 4, 44),
            () => w(t).pin.kind === `gate` ? se(w(t).text, 8) : se(w(t).text, 3),
          ]),
          L(`click`, d, () => n.state.openPin(w(t).pin)),
          L(`keydown`, d, (e) => ae(e, () => n.state.openPin(w(t).pin))),
          b(e, r)
      }),
        P(t),
        T(t, (e) => E(v, e), () => w(v)),
        b(e, t)
    }
  c(Me, (e) => {
    w(F).pins.length && e(Ne)
  })
  var Pe = V(Me)
  _(Pe, 17, () => w(F).rows, (e) => e.id, (e, t) => {
    let i = H(() => 12 + w(t).level * 14), o = H(() => w(i) + (w(t).foldable ? 16 : 0))
    var d = Ut(),
      f = M(d),
      p = (e) => {
        var r = kt(), o = M(r), s = V(o)
        P(r),
          B(() => {
            a(r, `tabindex`, n.state.chartEnabled ? 0 : -1),
              a(r, `aria-expanded`, !w(t).folded),
              a(r, `aria-label`, `${w(t).folded ? `Unfold` : `Fold`} ${w(t).title ?? ``}`),
              a(o, `x`, w(i) - 24),
              a(o, `y`, w(t).mid - 22),
              a(s, `d`, w(t).folded ? `M${w(i) + 2} ${w(t).mid - 5} l5 5 l-5 5` : `M${w(i)} ${w(t).mid - 3} l5 5 l5 -5`)
          }),
          L(`click`, r, () => n.state.fold(w(t).id.startsWith(`g:`) ? w(t).id.slice(2) : w(t).id)),
          L(`keydown`, r, (e) => ae(e, () => n.state.fold(w(t).id.startsWith(`g:`) ? w(t).id.slice(2) : w(t).id))),
          b(e, r)
      }
    c(f, (e) => {
      w(t).foldable && e(p)
    })
    var m = V(f),
      h = (e) => {
        let n = H(() => w(t).textY + (w(t).lines.length - 1) * 20)
        var i = Mt(), d = A(i), f = M(d), p = C(f, !0), m = V(f, 2)
        _(m, 17, () => w(t).lines, y, (e, n, r) => {
          var i = At()
          a(i, `dy`, r ? 20 : 0)
          var c = C(i, !0)
          B((e) => {
            a(i, `x`, w(o)), s(c, e)
          }, [() => u(w(n), r, w(t).lines)]), b(e, i)
        }), P(d)
        var h = V(d), g = C(h, !0), v = V(h)
        let x
        _(v, 21, () => w(t).sayLines, y, (e, n, r) => {
          var i = At()
          a(i, `dy`, r ? 17 : 0)
          var c = C(i, !0)
          B((e) => {
            a(i, `x`, w(o)), s(c, e)
          }, [() => u(w(n), r, w(t).sayLines)]), b(e, i)
        }), P(v)
        var S = V(v),
          T = (e) => {
            var n = jt()
            B(() => {
              a(n, `clip-path`, `url(#plot-${r})`), a(n, `x1`, w(t).due), a(n, `x2`, w(t).due), a(n, `y1`, w(t).mid - 13), a(n, `y2`, w(t).mid + 13)
            }), b(e, n)
          }
        c(S, (e) => {
          w(t).due !== null && e(T)
        })
        var E = V(S), D = C(E, !0)
        B((e) => {
          a(d, `x`, w(o)),
            a(d, `y`, w(t).textY),
            s(p, w(t).title),
            a(h, `x`, w(o)),
            a(h, `y`, w(n) + 18),
            s(g, e),
            x = l(v, 0, `gwords svelte-59an3m`, null, x, { late: w(t).tone === `late` }),
            a(v, `x`, w(o)),
            a(v, `y`, w(n) + 35),
            l(E, 0, `t-${w(t).tone ?? ``}`, `svelte-59an3m`),
            a(E, `x`, w(F).width - w(F).right + 10),
            a(E, `y`, w(t).mid + 4),
            s(D, w(t).short)
        }, [() => se(w(t).count, Math.floor((w(F).left - w(o) - 12) / 7))]), b(e, i)
      },
      g = (e) => {
        var n = Nt(), r = A(n), i = V(r), c = C(i, !0), l = V(i), u = C(l, !0)
        B(() => {
          a(r, `x`, w(F).left),
            a(r, `y`, w(t).mid - 9),
            a(r, `width`, w(F).width - w(F).left - w(F).right),
            a(i, `x`, w(o)),
            a(i, `y`, w(t).textY),
            s(c, w(t).title),
            a(l, `x`, w(F).left + 10),
            a(l, `y`, w(t).mid + 4),
            s(u, w(t).says)
        }), b(e, n)
      },
      v = (e) => {
        var i = Ht()
        let d
        var f = M(i), p = C(f), m = V(f), h = V(m)
        _(h, 21, () => w(t).lines, y, (e, n, r) => {
          var i = Ft()
          a(i, `dy`, r ? 20 : 0)
          var l = M(i),
            d = (e) => {
              var n = Pt(), r = C(n, !0)
              B(() => s(r, w(t).tag)), b(e, n)
            }
          c(l, (e) => {
            r === 0 && w(t).tag && e(d)
          })
          var f = V(l, 1, !0)
          P(i),
            B((e) => {
              a(i, `x`, w(o)), s(f, e)
            }, [() => u(w(n), r, w(t).lines)]),
            b(e, i)
        }), P(h)
        var g = V(h),
          v = (e) => {
            var n = It()
            B(() => {
              a(n, `x`, w(F).left + 10), a(n, `y`, w(t).mid + 4)
            }), b(e, n)
          }
        c(g, (e) => {
          w(t).kind === `nodate` && e(v)
        })
        var x = V(g),
          S = (e) => {
            var n = Lt()
            B(() => {
              a(n, `clip-path`, `url(#plot-${r})`), a(n, `x`, w(t).plan.x0), a(n, `y`, w(t).mid - 10), a(n, `width`, w(t).plan.x1 - w(t).plan.x0)
            }), b(e, n)
          }
        c(x, (e) => {
          w(t).plan && e(S)
        })
        var T = V(x)
        _(T, 17, () => w(t).segments, y, (e, n) => {
          var i = Rt()
          let o
          B(() => {
            o = l(i, 0, `seg ${w(n).kind ?? ``}`, `svelte-59an3m`, o, { ended: w(t).ended }),
              a(i, `clip-path`, `url(#plot-${r})`),
              a(i, `x`, w(n).x0),
              a(i, `y`, w(t).mid - 5.5),
              a(i, `width`, w(n).x1 - w(n).x0)
          }), b(e, i)
        })
        var E = V(T),
          D = (e) => {
            var n = zt(), i = A(n), o = V(i)
            B((e) => {
              a(i, `clip-path`, `url(#plot-${r})`),
                a(i, `fill`, `url(#exp-${r})`),
                a(i, `x`, w(t).expected.x0),
                a(i, `y`, w(t).mid - 5.5),
                a(i, `width`, e),
                a(o, `clip-path`, `url(#plot-${r})`),
                a(o, `d`, `M${w(t).expected.x1 ?? ``} ${w(t).mid - 5} l5 5 l-5 5 l-5 -5 z`)
            }, [() => Math.max(3, w(t).expected.x1 - w(t).expected.x0)]), b(e, n)
          }
        c(E, (e) => {
          w(t).expected && e(D)
        })
        var O = V(E),
          k = (e) => {
            var n = Bt()
            let i
            B(() => {
              i = l(n, 0, `drift svelte-59an3m`, null, i, { late: w(t).drift.late }),
                a(n, `clip-path`, `url(#plot-${r})`),
                a(n, `x1`, w(t).drift.x0),
                a(n, `x2`, w(t).drift.x1),
                a(n, `y1`, w(t).mid + 12),
                a(n, `y2`, w(t).mid + 12)
            }), b(e, n)
          }
        c(O, (e) => {
          w(t).drift && e(k)
        })
        var j = V(O),
          N = C(j, !0),
          I = V(j),
          R = (e) => {
            var n = Vt(), r = M(n), i = V(r)
            _(i, 21, () => w(t).full, y, (e, n, r) => {
              var i = Ft()
              a(i, `dy`, r ? 20 : 0)
              var l = M(i),
                d = (e) => {
                  var n = Pt(), r = C(n, !0)
                  B(() => s(r, w(t).tag)), b(e, n)
                }
              c(l, (e) => {
                r === 0 && w(t).tag && e(d)
              })
              var f = V(l, 1, !0)
              P(i),
                B((e) => {
                  a(i, `x`, w(o)), s(f, e)
                }, [() => u(w(n), r, w(t).full)]),
                b(e, i)
            }),
              P(i),
              P(n),
              B((e) => {
                a(r, `x`, w(o) - 6), a(r, `y`, w(t).y + 2), a(r, `width`, w(F).width - w(o)), a(r, `height`, e), a(i, `x`, w(o)), a(i, `y`, w(t).y + 21)
              }, [() => Math.max(w(t).h - 4, w(t).full.length * 20 + 10)]),
              b(e, n)
          }
        c(I, (e) => {
          w(t).full && e(R)
        }),
          P(i),
          B((e, r) => {
            a(i, `href`, `#item=${w(t).id ?? ``}`),
              a(i, `aria-label`, `${e ?? ``}: ${w(t).says ?? ``}`),
              a(i, `aria-expanded`, n.state.picked === w(t).id),
              a(i, `tabindex`, n.state.chartEnabled ? 0 : -1),
              d = l(i, 0, `svelte-59an3m`, null, d, { on: n.state.picked === w(t).id }),
              s(p, `${r ?? ``}: ${w(t).says ?? ``}`),
              a(m, `y`, w(t).y),
              a(m, `width`, w(F).width),
              a(m, `height`, w(t).h),
              a(h, `x`, w(o)),
              a(h, `y`, w(t).textY),
              l(j, 0, `t-${w(t).tone ?? ``}`, `svelte-59an3m`),
              a(j, `x`, w(F).width - w(F).right + 10),
              a(j, `y`, w(t).mid + 4),
              s(N, w(t).short)
          }, [() => J(w(t)), () => J(w(t))]),
          L(`click`, i, (e) => {
            e.preventDefault(), n.state.pick(w(t).id)
          }),
          b(e, i)
      }
    c(m, (e) => {
      w(t).kind === `goal` ? e(h) : w(t).kind === `lane` ? e(g, 1) : e(v, -1)
    }),
      P(d),
      B(() => {
        l(d, 0, `row k-${w(t).kind ?? ``}`, `svelte-59an3m`), a(d, `data-row`, w(t).id)
      }),
      b(e, d)
  })
  var Fe = V(Pe)
  _(Fe, 17, () => w(F).links, (e) => e.from + ` ` + e.to, (e, t) => {
    var n = Gt(), i = A(n)
    let o
    var u = M(i), d = C(u, !0)
    P(i)
    var f = V(i),
      p = (e) => {
        var n = Wt(), i = M(n), o = C(i, !0)
        P(n),
          B(() => {
            a(n, `clip-path`, `url(#plot-${r})`),
              a(n, `fill`, `url(#ovl-${r})`),
              a(n, `x`, w(t).overlap.x),
              a(n, `y`, w(t).overlap.y),
              a(n, `width`, w(t).overlap.w),
              s(o, w(t).says)
          }),
          b(e, n)
      }
    c(f, (e) => {
      w(t).overlap && e(p)
    }),
      B(() => {
        o = l(i, 0, `dep svelte-59an3m`, null, o, { bad: w(t).bad }),
          a(i, `clip-path`, `url(#plot-${r})`),
          a(i, `d`, w(t).path),
          a(i, `marker-end`, `url(#${w(t).bad ? `arr-bad-${r}` : `arr-${r}`})`),
          s(d, w(t).says)
      }),
      b(e, n)
  })
  var Ie = V(Fe),
    Le = (e) => {
      let t = H(() => w(F).histogram)
      var n = Yt(), i = M(n), o = V(i), u = V(o), f = C(u), p = V(u)
      _(p, 17, () => w(t).bars, (e) => e.day.day, (e, n) => {
        var i = qt(), o = A(i)
        let u
        var d = M(o), f = C(d, !0)
        P(o)
        var p = V(o),
          m = (e) => {
            var i = Kt()
            B(() => {
              a(i, `clip-path`, `url(#plot-${r})`),
                a(i, `x`, w(n).x),
                a(i, `y`, w(t).base - w(n).ok - w(n).over),
                a(i, `width`, w(n).w),
                a(i, `height`, w(n).over)
            }), b(e, i)
          }
        c(p, (e) => {
          w(n).over && e(m)
        }),
          B(() => {
            u = l(o, 0, `ld svelte-59an3m`, null, u, { forecast: w(n).day.forecast }),
              a(o, `clip-path`, `url(#plot-${r})`),
              a(o, `x`, w(n).x),
              a(o, `y`, w(t).base - w(n).ok),
              a(o, `width`, w(n).w),
              a(o, `height`, w(n).ok),
              s(f, w(n).says)
          }),
          b(e, i)
      })
      var m = V(p),
        h = V(m),
        g = V(h),
        v = C(g, !0),
        y = V(g),
        x = (e) => {
          var n = Jt(), r = C(n, !0)
          B(() => {
            a(n, `x`, w(F).width - w(F).right + 10), a(n, `y`, w(t).y + 40), s(r, w(t).peakDetail)
          }), b(e, n)
        }
      c(y, (e) => {
        w(t).peakDetail && e(x)
      }),
        P(n),
        B(() => {
          a(
            n,
            `aria-label`,
            `Resource histogram: pieces in progress a day against the ${w(t).capacity ?? ``} the agents carry; ${w(t).peak ?? ``}${
              w(t).peakDetail ? `, ${w(t).peakDetail}` : ``
            }`,
          ),
            a(i, `y`, w(t).y + 16),
            a(o, `y`, w(t).y + 34),
            a(u, `y`, w(t).y + 50),
            s(f, `the agents carry ${w(t).capacity ?? ``}`),
            a(m, `x1`, w(F).left),
            a(m, `x2`, w(F).width - w(F).right),
            a(m, `y1`, w(t).capY),
            a(m, `y2`, w(t).capY),
            a(h, `x1`, w(F).left),
            a(h, `x2`, w(F).width - w(F).right),
            a(h, `y1`, w(t).base),
            a(h, `y2`, w(t).base),
            l(g, 0, d(w(t).over ? `t-late` : `t-ok`), `svelte-59an3m`),
            a(g, `x`, w(F).width - w(F).right + 10),
            a(g, `y`, w(t).y + 24),
            s(v, w(t).peak)
        }),
        b(e, n)
    }
  c(Ie, (e) => {
    w(F).histogram && e(Le)
  }),
    P(Q),
    T(Q, (e) => E(R, e), () => w(R)),
    P(Z)
  var Re = V(Z, 2),
    ze = M(Re),
    Be = (e) => {
      var t = Xt()
      b(e, t)
    },
    Ve = H(() => w(F).axis.segments.some((e) => e.count))
  c(ze, (e) => {
    w(Ve) && e(Be)
  })
  var He = V(ze, 2), Ue = M(He), We = C(Ue)
  t(), P(He)
  var Ge = V(He, 6), Ke = M(Ge), qe = C(Ke)
  t(), P(Ge)
  var Je = V(Ge, 8), Ye = M(Je), Xe = C(Ye)
  t(), P(Je)
  var Ze = V(Je, 2), Qe = M(Ze), $e = C(Qe)
  t(), P(Ze)
  var et = V(Ze, 2),
    tt = (e) => {
      var n = Zt(), i = M(n), o = M(i), s = V(o), c = V(s)
      P(i),
        t(),
        P(n),
        B(() => {
          a(o, `clip-path`, `url(#plot-${r})`), a(s, `clip-path`, `url(#plot-${r})`), a(c, `clip-path`, `url(#plot-${r})`)
        }),
        b(e, n)
    }
  c(et, (e) => {
    w(F).histogram && e(tt)
  }), P(Re)
  var nt = V(Re, 2),
    rt = (e) => {
      let r = H(() => w(W).piece)
      var i = Qt(), a = M(i)
      Y(a, {
        as: `h3`,
        size: `lg`,
        strong: !0,
        children: (e, n) => {
          t()
          var r = z()
          B((e) => s(r, e), [() => J(w(W))]), b(e, r)
        },
        $$slots: { default: !0 },
      })
      var o = V(a, 2)
      Y(o, {
        children: (e, n) => {
          t()
          var r = z()
          B(() => s(r, w(W).says)), b(e, r)
        },
        $$slots: { default: !0 },
      })
      var l = V(o, 2),
        u = (e) => {
          Y(e, {
            tone: `muted`,
            children: (e, n) => {
              t()
              var i = z()
              B(() => s(i, w(r).drift.says)), b(e, i)
            },
            $$slots: { default: !0 },
          })
        }
      c(l, (e) => {
        w(r).drift && e(u)
      })
      var d = V(l, 2),
        f = (e) => {
          Y(e, {
            children: (e, n) => {
              t()
              var i = z()
              B((e) => s(i, `Blocked by ${e ?? ``}.`), [() => w(r).waitsOn.join(`, `)]), b(e, i)
            },
            $$slots: { default: !0 },
          })
        }
      c(d, (e) => {
        w(r).waitsOn.length && e(f)
      })
      var p = V(d, 2),
        m = M(p),
        h = (e) => {
          ne(e, {
            onclick: () => n.onopen(w(r).piece.ref),
            children: (e, n) => {
              t()
              var r = z(`Open the item`)
              b(e, r)
            },
            $$slots: { default: !0 },
          })
        }
      c(m, (e) => {
        n.onopen && e(h)
      })
      var g = V(m, 2)
      ne(g, {
        variant: `ghost`,
        onclick: () => n.state.pick(w(W).id),
        children: (e, n) => {
          t()
          var r = z(`Fold it away`)
          b(e, r)
        },
        $$slots: { default: !0 },
      }),
        P(p),
        P(i),
        T(i, (e) => E(S, e), () => w(S)),
        b(e, i)
    }
  c(nt, (e) => {
    w(W)?.piece && e(rt)
  })
  var it = V(nt, 2)
  {
    let e = (e) => {
        var r = $t(),
          i = A(r),
          a = (e) => {
            ne(e, {
              onclick: () => n.state.opened?.ref && n.onopen(n.state.opened.ref),
              children: (e, n) => {
                t()
                var r = z(`Open the item`)
                b(e, r)
              },
              $$slots: { default: !0 },
            })
          }
        c(i, (e) => {
          n.state.opened?.ref && n.onopen && e(a)
        })
        var o = V(i, 2)
        ne(o, {
          variant: `primary`,
          onclick: () => n.state.closePin(),
          children: (e, n) => {
            t()
            var r = z(`Close`)
            b(e, r)
          },
          $$slots: { default: !0 },
        }), b(e, r)
      },
      r = H(() => n.state.opened !== null),
      i = H(() => n.state.opened ? `${n.state.opened.kind === `gate` ? `Gate` : `Milestone`}: ${n.state.opened.title}` : ``)
    bt(it, {
      get open() {
        return w(r)
      },
      get title() {
        return w(i)
      },
      onclose: () => n.state.closePin(),
      actions: e,
      children: (e, r) => {
        var i = x(),
          a = A(i),
          o = (e) => {
            var r = $t(), i = A(r)
            Y(i, {
              children: (e, n) => {
                t()
                var r = z()
                B(() => s(r, w(G).says)), b(e, r)
              },
              $$slots: { default: !0 },
            })
            var a = V(i, 2),
              o = (e) => {
                Y(e, {
                  tone: `muted`,
                  children: (e, r) => {
                    t()
                    var i = z()
                    B(() => s(i, `On ${n.state.opened.goal ?? ``}.`)), b(e, i)
                  },
                  $$slots: { default: !0 },
                })
              }
            c(a, (e) => {
              n.state.opened?.goal && e(o)
            }), b(e, r)
          }
        c(a, (e) => {
          w(G) && e(o)
        }), b(e, i)
      },
      $$slots: { actions: !0, default: !0 },
    })
  }
  P(X),
    B(() => {
      a(X, `aria-label`, w(F).label),
        a(Q, `viewBox`, `0 0 ${w(F).width ?? ``} ${w(F).height ?? ``}`),
        a(Q, `width`, w(F).width),
        a(Q, `height`, w(F).height),
        a(Q, `aria-label`, w(F).label),
        a(ye, `id`, `plot-${r}`),
        a(be, `x`, w(F).left - 6),
        a(be, `width`, w(F).width - w(F).left - w(F).right + 12),
        a(be, `height`, w(F).height),
        a(xe, `id`, `exp-${r}`),
        a(Se, `id`, `ovl-${r}`),
        a(Ce, `id`, `arr-${r}`),
        a(we, `id`, `arr-bad-${r}`),
        a(Ae, `x`, w(F).width - w(F).right + 10),
        a(Ae, `y`, w(F).top - 4),
        a($, `x1`, w(F).left),
        a($, `x2`, w(F).width - w(F).right),
        a($, `y1`, w(F).axisY),
        a($, `y2`, w(F).axisY),
        a(We, `clip-path`, `url(#plot-${r})`),
        a(qe, `fill`, `url(#exp-${r})`),
        a(Xe, `clip-path`, `url(#plot-${r})`),
        a($e, `fill`, `url(#ovl-${r})`)
    }),
    te(Z, `clientWidth`, (e) => E(k, e)),
    b(e, X),
    i()
}
I([`click`, `keydown`])
var nn = {
  name: `chart-gantt`,
  size: 24,
  node: [[`path`, { d: `M10 6h8` }], [`path`, { d: `M12 16h6` }], [`path`, { d: `M3 3v16a2 2 0 0 0 2 2h16` }], [`path`, { d: `M8 11h7` }]],
}
nn.node
var rn = new Set([`$$slots`, `$$events`, `$$legacy`])
function an(e, t) {
  let n = k(t, rn)
  F(
    e,
    S(() => n, {
      get icon() {
        return nn
      },
    }),
  )
}
var on = m(`<p class="muted svelte-28y2lc" role="alert"> </p>`),
  sn = m(`<p class="muted svelte-28y2lc" aria-live="polite">Reading the features…</p>`),
  cn = m(`<p class="where svelte-28y2lc" data-part="where"> </p>`),
  ln = m(`<section class="chart svelte-28y2lc" aria-label="The features on a Gantt chart"><!></section>`),
  un = m(`<div id="features-list-h" class="list" aria-live="polite"><!></div>`),
  dn = m(`<!> <!> <!> <div class="bar2 svelte-28y2lc"><!></div> <!>`, 1)
function fn(e, t) {
  p(t, !0)
  let { listViews: n, filters: r } = q(),
    a = H(() => t.screen.view),
    o = H(() => w(a).clean),
    l = [{ id: `gantt`, label: `Gantt chart`, icon: an }],
    u = H(() => n.view.mode(`features`, w(a).openSchedule ? [`table`, `tiles`, `list`, `gantt`] : [`table`, `tiles`, `list`])),
    d = U(W({ ...re, group: `category` })),
    f = ue(r, `features`, { get: () => w(d), set: (e) => E(d, e, !0) }),
    m = H(() => de(w(a).rows, `features`))
  {
    let n = H(() => w(a).phase === `LOADING`)
    fe(e, {
      name: `features-screen`,
      window: !0,
      title: `Features`,
      get date() {
        return w(a).dateLine
      },
      get busy() {
        return w(n)
      },
      children: (e, n) => {
        var r = x(),
          i = A(r),
          d = (e) => {
            var t = on(), n = C(t)
            B(() => s(n, `The features could not be read: ${w(a).error ?? ``}`)), b(e, t)
          },
          p = (e) => {
            var t = sn()
            b(e, t)
          },
          h = (e) => {
            var n = dn(),
              r = A(n),
              i = (e) => {
                var t = on(), n = C(t)
                B(() => s(n, `Reading again failed: ${w(a).error ?? ``}. This is what was read before.`)), b(e, t)
              }
            c(r, (e) => {
              w(a).phase === `FAILED` && e(i)
            })
            var d = V(r, 2)
            Ne(d, {
              get lead() {
                return w(o).lead
              },
            })
            var p = V(d, 2),
              h = (e) => {
                var t = cn(), n = C(t, !0)
                B(() => s(n, w(a).where)), b(e, t)
              }
            c(p, (e) => {
              w(a).where && e(h)
            })
            var g = V(p, 2), _ = M(g)
            {
              let e = H(() => w(a).openSchedule ? l : [])
              ht(_, {
                screen: `features`,
                get extra() {
                  return w(e)
                },
              })
            }
            P(g)
            var v = V(g, 2),
              y = (e) => {
                var n = ln()
                tn(M(n), {
                  get data() {
                    return w(a).openSchedule
                  },
                  get state() {
                    return t.screen.gantt
                  },
                  get now() {
                    return w(a).now
                  },
                  get goals() {
                    return w(a).goals
                  },
                  get pins() {
                    return w(a).pins
                  },
                  types: [`features`],
                  histogram: !1,
                  label: `Features, planned against expected`,
                  onopen: (e) => K(e),
                }),
                  P(n),
                  b(e, n)
              },
              x = (e) => {
                var t = () => f.get(), n = (e) => f.set(e)
                {
                  let r = H(ie), i = H(() => w(a).nothing || `No feature matches`)
                  oe(e, {
                    quiet: !0,
                    get items() {
                      return w(m)
                    },
                    get spec() {
                      return w(r)
                    },
                    label: `Every feature, by where it stands`,
                    get slice() {
                      return `features · ${w(m).length ?? ``}`
                    },
                    get view() {
                      return t()
                    },
                    set view(e) {
                      n(e)
                    },
                    onopen: (e) => K(e),
                    mark: (e) => e.mark,
                    get nothing() {
                      return w(i)
                    },
                  })
                }
              },
              S = (e) => {
                var n = un(), r = M(n)
                {
                  let e = H(() => w(u) === `tiles`)
                  tt(r, {
                    get cards() {
                      return w(e)
                    },
                    get groups() {
                      return w(o).groups
                    },
                    get calm() {
                      return w(o).calm
                    },
                    shows: (e) => t.screen.shows(e),
                    ontoggle: (e) => t.screen.toggle(e),
                    onopen: (e) => K(e),
                  })
                }
                P(n), b(e, n)
              }
            c(v, (e) => {
              w(u) === `gantt` && w(a).openSchedule ? e(y) : w(u) === `table` ? e(x, 1) : e(S, -1)
            }), b(e, n)
          }
        c(i, (e) => {
          w(a).phase === `FAILED` && !w(o) ? e(d) : w(o) ? e(h, -1) : e(p, 1)
        }), b(e, r)
      },
      $$slots: { default: !0 },
    })
  }
  i()
}
export { fn as default }
