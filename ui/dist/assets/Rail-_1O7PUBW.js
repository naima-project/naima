import {
  $ as e,
  _ as v,
  _t as y,
  a as b,
  At as t,
  at as x,
  b as S,
  bt as C,
  Dt as n,
  dt as w,
  E as r,
  G as i,
  g as T,
  gt as E,
  h as D,
  ht as O,
  it as ee,
  J as a,
  j as k,
  jt as A,
  K as o,
  l as j,
  M as s,
  Mt as c,
  mt as M,
  Nt as l,
  nt as N,
  Ot as u,
  P as d,
  Q as f,
  rt as te,
  st as P,
  tt as ne,
  U as p,
  ut as F,
  V as m,
  vt as I,
  W as h,
  wt as L,
  X as g,
  xt as R,
  yt as z,
  Z as _,
} from "./runtime-Bi5JbOE1.js"
import { _n as re, fi as ie, Jr as B, qr as V, u as ae, ui as oe, v as H, y as se } from "./core-DG5PlLrL.js"
import { t as ce } from "./chevron-down-OtwIGF6y.js"
import { t as le } from "./Input-CbyLUdfx.js"
import { t as ue } from "./Figure-CEmtnK83.js"
import { t as de } from "./TimeWindow-D7LvD5xg.js"
import { t as fe } from "./ZoomControls-BS2ADYJo.js"
import { t as pe } from "./ZoomAxis-DM09NcEG.js"
var me = {
  name: `calendar-check`,
  size: 24,
  node: [[`path`, { d: `M8 2v3` }], [`path`, { d: `M16 2v3` }], [`rect`, { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2` }], [`path`, { d: `M3 9h18` }], [
    `path`,
    { d: `m9 15 2 2 4-4` },
  ]],
}
me.node
var he = new Set([`$$slots`, `$$events`, `$$legacy`])
function ge(e, t) {
  let n = T(t, he)
  j(
    e,
    v(() => n, {
      get icon() {
        return me
      },
    }),
  )
}
var _e = {
  name: `git-branch`,
  size: 24,
  node: [[`path`, { d: `M15 6a9 9 0 0 0-9 9V3` }], [`circle`, { cx: `18`, cy: `6`, r: `3` }], [`circle`, { cx: `6`, cy: `18`, r: `3` }]],
}
_e.node
var U = new Set([`$$slots`, `$$events`, `$$legacy`])
function W(e, t) {
  let n = T(t, U)
  j(
    e,
    v(() => n, {
      get icon() {
        return _e
      },
    }),
  )
}
var ve = { name: `panel-top`, size: 24, node: [[`rect`, { width: `18`, height: `18`, x: `3`, y: `3`, rx: `2` }], [`path`, { d: `M3 9h18` }]] }
ve.node
var ye = new Set([`$$slots`, `$$events`, `$$legacy`])
function be(e, t) {
  let n = T(t, ye)
  j(
    e,
    v(() => n, {
      get icon() {
        return ve
      },
    }),
  )
}
var G = { name: `panel-bottom`, size: 24, node: [[`rect`, { width: `18`, height: `18`, x: `3`, y: `3`, rx: `2` }], [`path`, { d: `M3 15h18` }]] }
G.node
var xe = new Set([`$$slots`, `$$events`, `$$legacy`])
function K(e, t) {
  let n = T(t, xe)
  j(
    e,
    v(() => n, {
      get icon() {
        return G
      },
    }),
  )
}
var q = {
  name: `picture-in-picture-2`,
  size: 24,
  node: [[`path`, { d: `M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4` }], [`rect`, { width: `10`, height: `7`, x: `12`, y: `13`, rx: `2` }]],
}
q.node
var J = new Set([`$$slots`, `$$events`, `$$legacy`])
function Se(e, t) {
  let n = T(t, J)
  j(
    e,
    v(() => n, {
      get icon() {
        return q
      },
    }),
  )
}
var Ce = {
  name: `pin`,
  size: 24,
  node: [[`path`, { d: `M12 17v5` }], [`path`, {
    d: `M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z`,
  }]],
}
Ce.node
var we = new Set([`$$slots`, `$$events`, `$$legacy`])
function Te(e, t) {
  let n = T(t, we)
  j(
    e,
    v(() => n, {
      get icon() {
        return Ce
      },
    }),
  )
}
var Ee = {
  name: `pin-off`,
  size: 24,
  node: [[`path`, { d: `M12 17v5` }], [`path`, { d: `M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89` }], [`path`, { d: `m2 2 20 20` }], [`path`, {
    d: `M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11`,
  }]],
}
Ee.node
var Y = new Set([`$$slots`, `$$events`, `$$legacy`])
function De(e, t) {
  let n = T(t, Y)
  j(
    e,
    v(() => n, {
      get icon() {
        return Ee
      },
    }),
  )
}
function X(e, t) {
  let n = new Map()
  return e.map((e) => {
    let r = t(e), i = n.get(r) ?? 0
    return n.set(r, i + 1), [e, i ? `${r}#${i}` : r]
  })
}
var Oe = e(`<rect class="grip svelte-11jir4i" width="6" height="16" rx="2"></rect>`),
  ke = f(
    `<div class="overview svelte-11jir4i"><svg class="ov svelte-11jir4i"><!><rect class="brush svelte-11jir4i" y="1" rx="3"></rect><!></svg> <div class="hit body svelte-11jir4i"><!></div> <div class="hit grip-start svelte-11jir4i"><!></div> <div class="hit grip-end svelte-11jir4i"><!></div></div>`,
  )
function Ae(e, t) {
  u(t, !0)
  let i = D(t, `what`, 3, `the history`),
    a = L(() => t.zoom.wholeScale(t.width)),
    o = L(() => x(a).x(t.zoom.span.c0)),
    s = L(() => x(a).x(t.zoom.span.c1)),
    l = L(() => x(s) - x(o) >= 16 ? [x(o), x(s)] : [(x(o) + x(s)) / 2 - 8, (x(o) + x(s)) / 2 + 8]),
    d = typeof matchMedia == `function` && matchMedia(`(pointer: coarse)`).matches ? 48 : 28,
    f = L(() => {
      let e = Math.max(0, Math.min(x(o) - d, t.width - 3 * d)), n = e + d, r = Math.max(n + d, x(s)), i = Math.max(0, r + d - t.width)
      return { start: e - i, body: [n - i, r - i], end: r - i }
    }),
    _ = null,
    v = () => (t.zoom.extent.to - t.zoom.extent.from) / Math.max(1, t.width),
    y = () => (t.zoom.span.c1 - t.zoom.span.c0) / 10
  function b(e) {
    return (n, r, i) => {
      _ ??= t.zoom.span
      let a = n * v()
      e === `move`
        ? t.zoom.set({ c0: _.c0 + a, c1: _.c1 + a })
        : e === `start`
        ? (t.zoom.set(_), t.zoom.resize(`start`, _.c0 + a))
        : (t.zoom.set(_), t.zoom.resize(`end`, _.c1 + a)), i && (_ = null)
    }
  }
  function S(e) {
    return (n) => {
      let r = n === `left` ? -y() : y()
      e === `move` ? t.zoom.pan(r) : e === `start` ? t.zoom.resize(`start`, t.zoom.span.c0 + r) : t.zoom.resize(`end`, t.zoom.span.c1 + r)
    }
  }
  function C(e) {
    let n = e.currentTarget.getBoundingClientRect()
    t.zoom.centre(x(a).c(e.clientX - n.left))
  }
  var w = ke(), T = O(w), E = O(T)
  m(E, () => t.children ?? c)
  var ee = I(E), j = I(ee)
  p(j, 17, () => [x(o), x(s)], h, (e, n) => {
    var i = Oe()
    F(() => {
      r(i, `x`, x(n) - 3), r(i, `y`, t.height / 2 - 8)
    }), g(e, i)
  }), A(T)
  var M = I(T, 2), N = O(M)
  {
    let e = L(() => S(`move`)), t = L(() => b(`move`))
    V(N, {
      get label() {
        return `the window over ${i() ?? ``}`
      },
      moves: [`left`, `right`],
      get onmove() {
        return x(e)
      },
      get ontravel() {
        return x(t)
      },
      buttons: !1,
    })
  }
  A(M)
  var P = I(M, 2), ne = O(P)
  {
    let e = L(() => S(`start`)), t = L(() => b(`start`))
    V(ne, {
      get label() {
        return `the start of the window over ${i() ?? ``}`
      },
      moves: [`left`, `right`],
      get onmove() {
        return x(e)
      },
      get ontravel() {
        return x(t)
      },
      buttons: !1,
    })
  }
  A(P)
  var R = I(P, 2), z = O(R)
  {
    let e = L(() => S(`end`)), t = L(() => b(`end`))
    V(z, {
      get label() {
        return `the end of the window over ${i() ?? ``}`
      },
      moves: [`left`, `right`],
      get onmove() {
        return x(e)
      },
      get ontravel() {
        return x(t)
      },
      buttons: !1,
    })
  }
  A(R),
    A(w),
    F(() => {
      k(w, `width: ${t.width ?? ``}px; height: ${t.height ?? ``}px`),
        r(w, `data-c0`, t.zoom.span.c0),
        r(w, `data-c1`, t.zoom.span.c1),
        r(T, `width`, t.width),
        r(T, `height`, t.height),
        r(T, `viewBox`, `0 0 ${t.width ?? ``} ${t.height ?? ``}`),
        r(T, `aria-label`, `Overview of ${i() ?? ``}: click to move the window there`),
        r(ee, `x`, x(l)[0]),
        r(ee, `width`, x(l)[1] - x(l)[0]),
        r(ee, `height`, t.height - 2),
        k(M, `left: ${x(f).body[0] ?? ``}px; width: ${x(f).body[1] - x(f).body[0]}px`),
        k(P, `left: ${x(f).start ?? ``}px; width: ${d}px`),
        k(R, `left: ${x(f).end ?? ``}px; width: ${d}px`)
    }),
    te(`click`, T, C),
    g(e, w),
    n()
}
N([`click`])
var je = e(`<line class="ovtick svelte-1dkfm0x" y1="2"></line>`),
  Me = e(`<text class="ovlabel svelte-1dkfm0x"> </text>`),
  Ne = e(`<circle cy="10"></circle>`),
  Pe = e(`<circle cy="10" r="3.5"></circle>`),
  Fe = e(`<line class="ovph svelte-1dkfm0x" y1="0"></line>`),
  Ie = e(
    `<g class="ovd" aria-hidden="true"><!><!><line y1="10" y2="10"></line><line y1="10" y2="10"></line><!><!><line class="today-line svelte-1dkfm0x" y1="0"></line><!></g>`,
  ),
  Le = e(`<title>Ahead: planned, not reached yet</title>`),
  Re = e(`<path><!></path>`),
  ze = e(`<g class="prov" role="img"><title> </title><path></path></g>`),
  Be = e(`<text> </text>`),
  Ve = e(`<circle class="hollow svelte-1dkfm0x" r="5"></circle>`),
  He = e(`<circle class="hollow big svelte-1dkfm0x" r="8"></circle><circle class="hollow svelte-1dkfm0x" r="3.5"></circle>`, 1),
  Ue = e(
    `<text class="flabel strong svelte-1dkfm0x" aria-hidden="true" text-anchor="middle"> </text><text class="flabel svelte-1dkfm0x" aria-hidden="true" text-anchor="middle"> </text>`,
    1,
  ),
  We = e(`<g role="img"><title> </title><circle class="hit svelte-1dkfm0x" r="13"></circle><circle class="sel svelte-1dkfm0x" r="12"></circle><!><!></g>`),
  Ge = e(
    `<g role="img"><title> </title><circle class="hit svelte-1dkfm0x" r="13"></circle><circle class="sel svelte-1dkfm0x"></circle><circle class="ring svelte-1dkfm0x"></circle></g>`,
  ),
  Ke = e(`<text class="rlabel sname svelte-1dkfm0x" aria-hidden="true" text-anchor="middle"> </text>`),
  qe = e(`<g role="img"><title> </title><circle class="hollow work svelte-1dkfm0x" r="5"></circle></g>`),
  Je = e(`<text class="mlabel svelte-1dkfm0x" aria-hidden="true"> </text>`),
  Ye = e(`<g role="img"><title> </title><path class="pin svelte-1dkfm0x"></path><!></g>`),
  Xe = e(
    `<g class="full svelte-1dkfm0x" role="group" aria-label="The timeline's detail: its lines, branches, workers and goals, the past on the left, the future dotted on the right"><!><!><!><!><!><!><!><!><!></g>`,
  ),
  Ze = e(`<line class="vguide dguide svelte-1dkfm0x"></line>`),
  Qe = e(`<line class="vguide today-line svelte-1dkfm0x" aria-hidden="true" y1="0"></line>`),
  $e = e(`<g><line class="vguide svelte-1dkfm0x" x1="0" x2="0"></line></g>`),
  et = e(`<line class="ph-ghost svelte-1dkfm0x" y1="0"></line>`),
  tt = e(`<rect aria-hidden="true"></rect>`),
  nt = e(`<line class="past k-trunk svelte-1dkfm0x"></line><line></line>`, 1),
  rt = e(`<line></line>`),
  it = e(`<g role="img"><title> </title><circle></circle></g>`),
  at = e(`<circle></circle>`),
  ot = e(`<text aria-hidden="true" text-anchor="middle"> </text>`),
  st = e(`<g role="img"><title> </title><circle></circle><!></g>`),
  ct = e(`<text class="today-tag svelte-1dkfm0x" aria-hidden="true">Today</text>`),
  lt = e(`<text class="ph-says svelte-1dkfm0x"> </text>`),
  ut = e(
    `<g><g class="ph-handle ruler svelte-1dkfm0x" role="slider" tabindex="0" aria-label="Playhead: the moment the page shows"><title> </title><rect class="hit svelte-1dkfm0x" x="-24" width="48" height="48"></rect><rect class="knob svelte-1dkfm0x" x="-12" width="24" height="12" rx="4"></rect></g><!></g>`,
  ),
  dt = e(`<text class="ghost-says svelte-1dkfm0x"> </text>`),
  ft = e(
    `<svg role="group"><!><g><rect class="stick ground svelte-1dkfm0x" x="0" y="0"></rect></g><!><!><!><!><g><g class="stick"><g class="lane svelte-1dkfm0x" role="group" aria-label="Ruler: press or drag to move the playhead"><rect class="ruler lane-band svelte-1dkfm0x" x="0"></rect><!></g><g class="strip svelte-1dkfm0x"><!><!><line></line><!><!></g><!><!><!></g></g></svg>`,
  ),
  pt = f(`<div><!> <!> <!> <!></div>`)
function Z(e, i) {
  u(i, !0)
  let c = (e) => {
      var t = _(),
        n = E(t),
        i = (e) => {
          let t = L(() => 24),
            n = L(() => x(K).whole),
            i = L(() => x(K).overRuler),
            c = L(() => x(i).marks.some((e) => e.label && (e.level === `year` || e.level === `month`)))
          var u = Ie(), d = O(u)
          p(d, 17, () => x(i).marks.filter((e) => e.level !== `commit`), h, (e, n) => {
            var i = je()
            r(i, `y2`, x(t) - 8),
              F(() => {
                r(i, `x1`, x(n).x), r(i, `x2`, x(n).x)
              }),
              g(e, i)
          })
          var f = I(d)
          p(f, 17, () => x(i).marks.filter((e) => e.label && e.level !== `commit` && (!x(c) || e.level !== `day`)), h, (e, n) => {
            var i = Me()
            r(i, `y`, x(t) + 2)
            var o = y(i, !0)
            F(() => {
              r(i, `x`, x(n).x + 3), a(o, x(n).label)
            }), g(e, i)
          })
          var m = I(f), _ = I(m), v = I(_)
          p(v, 17, () => X(x(K).overDays, (e) => String(e.day)), ([e, t]) => t, (e, t) => {
            var n = L(() => l(x(t), 2))
            let i = () => x(n)[0]
            var a = Ne()
            F(() => {
              s(a, 0, `ovst k-${x(B).colour ?? ``}`, `svelte-1dkfm0x`), r(a, `cx`, i().x), r(a, `r`, i().r)
            }), g(e, a)
          })
          var b = I(v)
          p(b, 17, () => X(x(B).ticks, (e) => String(`${e.route}:${e.id}`)), ([e, t]) => t, (e, t) => {
            var i = L(() => l(x(t), 2))
            let a = () => x(i)[0]
            var o = Pe()
            F((e) => {
              s(o, 0, `ovgoal k-${x(B).colour ?? ``}`, `svelte-1dkfm0x`), r(o, `cx`, e)
            }, [() => x(n).x(a().x)]), g(e, o)
          })
          var S = I(b)
          r(S, `y2`, Oe)
          var C = I(S),
            w = (e) => {
              var t = Fe()
              r(t, `y2`, Oe),
                F((e, n) => {
                  r(t, `x1`, e), r(t, `x2`, n)
                }, [() => x(n).x(x(yt)), () => x(n).x(x(yt))]),
                g(e, t)
            }
          o(C, (e) => {
            x(yt) !== null && e(w)
          }),
            A(u),
            F((e, t, n, i, a, o) => {
              s(m, 0, `ovline k-${x(B).colour ?? ``}`, `svelte-1dkfm0x`),
                r(m, `x1`, e),
                r(m, `x2`, t),
                s(_, 0, `ovline future k-${x(B).colour ?? ``}`, `svelte-1dkfm0x`),
                r(_, `x1`, n),
                r(_, `x2`, i),
                r(S, `x1`, a),
                r(S, `x2`, o)
            }, [
              () => x(n).x(x(B).startX),
              () => x(n).x(x(B).nowX),
              () => x(n).x(x(B).nowX),
              () => x(n).x(x(B).endX),
              () => x(n).x(x(B).todayX),
              () => x(n).x(x(B).todayX),
            ]),
            g(e, u)
        }
      o(n, (e) => {
        x(B) && x(K) && e(i)
      }), g(e, t)
    },
    f = D(i, `measure`, 3, !1),
    v = D(i, `position`, 3, `top`),
    b = D(i, `cap`, 3, null),
    { shell: T, metro: j, rail: M } = ie(),
    N = M.zoom,
    z = L(() => M.width ? M.timeline() : null),
    B = L(() => x(z)?.row ?? null),
    V = L(() => i.expanded ? x(z)?.map ?? null : null),
    ae = L(() => M.view.moment),
    ce = L(() => M.view.selected),
    le = L(() => M.view.aimed),
    de = L(() => M.view.moment === `LIVE`),
    fe = L(() => M.view.liveHead),
    me = L(() => M.view.shownT),
    he = L(() => M.playhead.view.mode === `SCRUB`),
    ge = R(null),
    _e = L(() => M.aim?.says ?? (x(ae) === `LIVE` ? `Today` : M.view.label)),
    U = R(void 0),
    W = R(void 0),
    ve = R(void 0),
    ye = R(void 0),
    be = R(0)
  w(() => {
    f() && (M.width = x(be))
  })
  let G = L(() => Math.max(0, x(be))), xe = M.rows.step
  w(() => {
    if (!x(B) || !x(G)) return
    let e = Math.min(x(B).width, x(B).todayX + x(G) * .3), t = x(B).width
    P(() => N.setExtent({ from: 0, to: t, least: xe * 4 }, M.presetSpan() ?? { c0: e - x(G), c1: e }))
  })
  let K = L(() => x(B) && x(G) ? M.zoomed(x(G), i.expanded) : null),
    q = L(() => N.scale(Math.max(1, x(G)))),
    J = (e) => x(q).x(e),
    Se = R(0),
    Ce = L(() => Math.max(0, ...(x(B)?.ticks ?? []).map((e) => e.mark.due && Date.parse(e.mark.due) / 1e3 || 0)) || Date.now() / 1e3 + 1209600),
    we = (e) => x(B) ? J(re(x(B), e / 1e3, Date.now() / 1e3, x(Ce))) : 0,
    Te = L(() => x(q).k * xe),
    Ee = L(() => x(K)?.dots ?? !1),
    Y = (e, t = 24) => e >= -t && e <= x(G) + t,
    De = (e) => x(K)?.path(e) ?? e,
    Oe = 28,
    ke = M.lane,
    Z = L(() => v() === `bottom`),
    mt = L(() => x(B) ? x(V) ? 58 + x(V).height : 52 : 0),
    ht = L(() => x(Z) && x(V) ? x(V).height + 6 : 0),
    gt = L(() => x(Z) ? 0 : 58),
    Q = L(() =>
      x(Z)
        ? { line: 7, labels: 28, lane: 52 - ke, ruler0: 14, ruler1: 52, goal: 28, toward: `down` }
        : { line: 45, labels: 35, lane: 0, ruler0: 0, ruler1: 38, goal: 35, toward: `up` }
    ),
    _t = L(() => x(Z) ? [0, x(ht) + x(Q).line] : [x(Q).line, x(mt)]),
    vt = L(() => x(Z) ? [0, x(ht) + x(Q).lane + 6] : [ke - 6, x(mt)]),
    yt = L(() => M.playheadX(x(B))),
    $ = L(() => x(yt) === null ? null : J(x(yt))),
    bt = L(() => x(B) ? J(x(B).todayX) : 0),
    xt = (e) => x(K)?.textWidth(e) ?? e.length * 7,
    St = L(() => x($) !== null && x(B) !== null && (x(ae) === `LIVE` && !M.aim || Math.abs(x($) - x(bt)) < 1)),
    Ct = L(() => x(St) && x(_e) !== `Today` ? `${x(_e)} · Today` : x(_e)),
    wt = L(() => x($) !== null && x(B) !== null && !x(St) && x($) < x(bt)),
    Tt = L(() => x(wt) ? Math.max(x(bt) + 4, (x($) ?? 0) + 18) : Math.min(x(bt) - 4, (x($) ?? 1 / 0) - 18)),
    Et = L(() => x($) !== null && (x($) + 18 + xt(x(Ct)) > x(G) || x(wt) && x($) - 18 - xt(x(Ct)) > 0)),
    Dt = L(() => M.targets(x(B))),
    Ot = L(() => {
      let e = x(Dt).filter((e) => Y(J(e.x), 0) && (x(Ee) || e.kind !== `commit`)),
        t = e.map((t, n) => {
          let r = J(t.x)
          return { t, x0: n ? (J(e[n - 1].x) + r) / 2 : r - 12, x1: n < e.length - 1 ? (r + J(e[n + 1].x)) / 2 : r + 12, edge: !1 }
        }),
        n = x(Dt).filter((e) => J(e.x) < 0).at(-1),
        r = x(Dt).find((e) => J(e.x) > x(G)),
        i = n ? 24 : 0,
        a = r ? x(G) - 24 : x(G),
        o = t.filter((e) => e.x0 >= i - 12 && e.x1 <= a + 12).map((e) => ({ ...e, x0: Math.max(i, e.x0), x1: Math.min(a, e.x1), was: e.x1 - e.x0 })).filter(
          (e) => e.x1 - e.x0 >= 24 || e.x1 - e.x0 === e.was,
        ).map(({ t: e, x0: t, x1: n, edge: r }) => ({ t: e, x0: t, x1: n, edge: r }))
      return [...n ? [{ t: n, x0: 0, x1: 24, edge: !0 }] : [], ...o.filter((e) => e.x1 > e.x0), ...r ? [{ t: r, x0: x(G) - 24, x1: x(G), edge: !0 }] : []]
    }),
    kt = (e) => x(K)?.nearest(e) ?? null
  w(() => {
    let e = x(yt)
    e === null || x(he) || P(() => N.reveal(e, x(G) * .08 / Math.max(1e-6, x(q).k)))
  })
  function At() {
    if (!x(U) || !x(W)) return
    let e = x(U).scrollHeight - x(U).clientHeight, t = `translateY(${x(Z) ? x(U).scrollTop - e : x(U).scrollTop}px)`
    for (let e of x(W).querySelectorAll(`.stick`)) e.style.transform = t
  }
  w(() => {
    if (!x(U)) return
    let e = x(U)
    return e.addEventListener(`scroll`, At, { passive: !0 }), () => e.removeEventListener(`scroll`, At)
  }),
    w(() => {
      x(U) && x(W) && x(mt) && b() !== void 0 && (x(Z) && (x(U).scrollTop = x(U).scrollHeight), At())
    })
  let jt = R(void 0)
  w(() => {
    if (!x(jt)) return
    let e = x(jt),
      t = (e) => x(W) ? x(q).c(e.clientX - x(W).getBoundingClientRect().left) : (N.span.c0 + N.span.c1) / 2,
      n = (e) => {
        let n = e.target.closest?.(`.overview`), r = n ? (N.span.c0 + N.span.c1) / 2 : t(e), i = n && x(B) ? x(B).width / Math.max(1, x(G)) : 1 / x(q).k
        N.wheel(e, r, i) && e.preventDefault()
      },
      r = 1,
      i = (e) => (e.preventDefault(), r = 1),
      a = (e) => {
        let n = e
        e.preventDefault(), N.zoom(r / n.scale, t(n)), r = n.scale
      }
    return e.addEventListener(`wheel`, n, { passive: !1 }), e.addEventListener(`gesturestart`, i), e.addEventListener(`gesturechange`, a), () => {
      e.removeEventListener(`wheel`, n), e.removeEventListener(`gesturestart`, i), e.removeEventListener(`gesturechange`, a)
    }
  })
  let Mt = null, Nt = 0, Pt = 0, Ft = () => typeof matchMedia == `function` && matchMedia(`(prefers-reduced-motion: reduce)`).matches
  function It(e) {
    let t = e === null ? `` : `translate(${e}px, 0px)`
    x(ve) && (x(ve).style.transform = t), x(ye) && (x(ye).style.transform = t)
  }
  let Lt = (e) => Math.sign(e) * Math.min(48, 2 + Math.abs(e) * .3)
  function Rt(e) {
    return x(W) ? Math.max(0, Math.min(x(G), e - x(W).getBoundingClientRect().left)) : 0
  }
  function zt() {
    if (Nt = 0, Mt === null || !x(W)) return
    let e = x(W).getBoundingClientRect(), t = Mt < e.left ? Mt - e.left : Mt > e.left + x(G) ? Mt - e.left - x(G) : 0, n = N.span.c0
    t && N.pan(Lt(t) / x(q).k)
    let r = Rt(Mt)
    It(r)
    let i = Vt(r)
    i && M.scrub(i), t && N.span.c0 !== n && (Nt = requestAnimationFrame(zt))
  }
  function Bt(e, t) {
    if (cancelAnimationFrame(Pt), Ft() || Math.abs(t - e) < 1) return It(null)
    let n = performance.now(),
      r = (i) => {
        let a = Math.min(1, (i - n) / 200)
        It(e + (t - e) * (1 - (1 - a) ** 3)), Pt = a < 1 ? requestAnimationFrame(r) : 0, a === 1 && It(null)
      }
    Pt = requestAnimationFrame(r)
  }
  function Vt(e) {
    let t = x(Ot).find((t) => t.edge && e >= t.x0 && e <= t.x1)
    return t ? t.t : kt(x(q).c(e))
  }
  function Ht(e, t) {
    if (!x(B) || !x(W)) return
    if (t === `start` && (cancelAnimationFrame(Pt), C(ge, null), M.grab()), t !== `end`) {
      Mt = e, Nt ||= requestAnimationFrame(zt)
      return
    }
    cancelAnimationFrame(Nt), Nt = 0, Mt = null
    let n = Rt(e), r = Vt(n)
    r && M.scrub(r), M.drop(), Bt(n, r ? J(r.x) : n)
  }
  function Ut(e) {
    if (!x(B) || e.key !== `ArrowRight` && e.key !== `ArrowLeft`) return
    e.preventDefault()
    let t = e.key === `ArrowRight` ? 1 : -1,
      n = M.sequence(x(B)),
      r = x(ae) === `PAST` ? { kind: `commit`, id: x(ce) } : x(ae) === `FUTURE` ? { kind: `goal`, id: x(le) } : null
    if (r) M.step(x(B), r, t)
    else {
      let e = t < 0 ? n.filter((e) => e.kind === `commit`).at(-1) : n.find((e) => e.kind === `goal`)
      e?.kind === `commit` ? T.select(e.id) : e && T.showGoal(e.id)
    }
  }
  let Wt = L(() => x(K)?.ruler ?? { marks: [], finest: `year`, named: null }),
    Gt = L(() => x(K)?.routeLabels ?? new Set()),
    Kt = L(() => x(K)?.goalLabels ?? new Set()),
    qt = L(() => x(K)?.stripGoals ?? new Set()),
    Jt = L(() => x(K)?.days ?? [])
  var Yt = pt()
  let Xt, Zt
  var Qt = O(Yt),
    $t = (e) => {
      Ae(e, {
        get zoom() {
          return N
        },
        get width() {
          return x(G)
        },
        height: 28,
        children: (e, t) => {
          c(e)
        },
        $$slots: { default: !0 },
      })
    }
  o(Qt, (e) => {
    x(B) && !x(Z) && x(G) && e($t)
  })
  var en = I(Qt, 2),
    tn = (e) => {
      var t = _(), n = E(t)
      m(n, () => i.lane, () => ({ x: we, width: x(G), reach: x(Se) })), g(e, t)
    }
  o(en, (e) => {
    i.lane && x(B) && x(G) && e(tn)
  })
  var nn = I(en, 2)
  {
    let e = L(() => i.expanded ? `` : `thin`), n = L(() => b() ? `capped` : ``)
    H(nn, {
      label: `Timeline`,
      ignore: `svg`,
      slide: `.ruler`,
      onslide: Ht,
      get id() {
        return i.id
      },
      get class() {
        return `tl-box ${x(e) ?? ``} ${x(n) ?? ``}`
      },
      get box() {
        return x(U)
      },
      set box(e) {
        C(U, e, !0)
      },
      get width() {
        return x(be)
      },
      set width(e) {
        C(be, e, !0)
      },
      children: (e, n) => {
        var i = _(),
          c = E(i),
          u = (e) => {
            var t = ft()
            let n
            var i = O(t),
              c = (e) => {
                var t = Xe(), n = O(t)
                p(n, 17, () => x(V).paths, h, (e, t) => {
                  var n = Re()
                  let i
                  var a = O(n),
                    c = (e) => {
                      var t = Le()
                      g(e, t)
                    }
                  o(a, (e) => {
                    x(t).future && e(c)
                  }),
                    A(n),
                    F((e) => {
                      i = s(n, 0, `route ${x(t).kind ?? ``} k-${x(t).colour ?? ``}`, `svelte-1dkfm0x`, i, { future: x(t).future, context: !x(t).current }),
                        r(n, `d`, e)
                    }, [() => De(x(t).d)]),
                    g(e, n)
                })
                var i = I(n)
                p(i, 17, () => X(x(V).provisional, (e) => String(e.route)), ([e, t]) => t, (e, t) => {
                  var n = L(() => l(x(t), 2))
                  let i = () => x(n)[0]
                  var o = ze(), c = O(o), u = y(c, !0), d = I(c)
                  A(o),
                    F((e) => {
                      r(o, `aria-label`, i().says), a(u, i().says), s(d, 0, `provisional ${i().kind ?? ``}`, `svelte-1dkfm0x`), r(d, `d`, e)
                    }, [() => De(i().d)]),
                    g(e, o)
                })
                var c = I(i)
                p(c, 17, () => x(V).labels, h, (e, t) => {
                  var n = _(),
                    i = E(n),
                    c = (e) => {
                      var n = Be(), i = y(n, !0)
                      F((e) => {
                        s(n, 0, `rlabel k-${x(t).colour ?? ``}`, `svelte-1dkfm0x`), r(n, `x`, e), r(n, `y`, x(t).y), a(i, x(t).text)
                      }, [() => J(x(t).x)]), g(e, n)
                    },
                    l = L(() => x(Gt).has(x(t)))
                  o(i, (e) => {
                    x(l) && e(c)
                  }), g(e, n)
                })
                var u = I(c)
                p(u, 17, () => X(x(V).ticks, (e) => String(`${e.route}:${e.id}`)), ([e, t]) => t, (e, t) => {
                  var n = L(() => l(x(t), 2))
                  let i = () => x(n)[0]
                  var c = _(),
                    u = E(c),
                    d = (e) => {
                      var t = We()
                      let n
                      var c = O(t),
                        l = y(c),
                        u = I(c),
                        d = I(u),
                        f = I(d),
                        p = (e) => {
                          var t = Ve()
                          F((e) => {
                            r(t, `cx`, e), r(t, `cy`, i().y)
                          }, [() => J(i().x)]), g(e, t)
                        },
                        m = (e) => {
                          var t = He(), n = E(t), a = I(n)
                          F((e, t) => {
                            r(n, `cx`, e), r(n, `cy`, i().y), r(a, `cx`, t), r(a, `cy`, i().y)
                          }, [() => J(i().x), () => J(i().x)]), g(e, t)
                        }
                      o(f, (e) => {
                        i().mark.kind === `step` ? e(p) : e(m, -1)
                      })
                      var h = I(f),
                        _ = (e) => {
                          var t = Ue(), n = E(t), o = y(n), s = I(n), c = y(s, !0)
                          F((e, t) => {
                            r(n, `x`, e),
                              r(n, `y`, i().y + (i().above ? -31 : 24)),
                              a(o, `${i().shortText ?? ``} `),
                              r(s, `x`, t),
                              r(s, `y`, i().y + (i().above ? -15 : 40)),
                              a(c, i().infoText)
                          }, [() => J(i().x), () => J(i().x)]), g(e, t)
                        },
                        v = L(() => x(Kt).has(i()))
                      o(h, (e) => {
                        x(v) && e(_)
                      }),
                        A(t),
                        F((e, o) => {
                          n = s(t, 0, `fm k-${i().colour ?? ``}`, `svelte-1dkfm0x`, n, { on: x(le) === i().id }),
                            r(t, `data-goal`, i().id),
                            r(t, `data-kind`, i().mark.kind),
                            r(t, `aria-label`, i().says),
                            a(l, `${i().mark.kind === `step` ? `Step` : `Goal`}: ${i().says ?? ``}`),
                            r(u, `cx`, e),
                            r(u, `cy`, i().y),
                            r(d, `cx`, o),
                            r(d, `cy`, i().y)
                        }, [() => J(i().x), () => J(i().x)]),
                        g(e, t)
                    },
                    f = L(() => Y(J(i().x)))
                  o(u, (e) => {
                    x(f) && e(d)
                  }), g(e, c)
                })
                var d = I(u),
                  f = (e) => {
                    var t = _(), n = E(t)
                    p(n, 17, () => X(x(V).figures, (e) => String(e.kind + e.name)), ([e, t]) => t, (e, t) => {
                      var n = L(() => l(x(t), 2))
                      let r = () => x(n)[0]
                      var i = _(),
                        a = E(i),
                        s = (e) => {
                          {
                            let t = L(() => J(r().x))
                            ue(e, {
                              get kind() {
                                return r().kind
                              },
                              get name() {
                                return r().name
                              },
                              get look() {
                                return r().look
                              },
                              get says() {
                                return r().says
                              },
                              get x() {
                                return x(t)
                              },
                              get y() {
                                return r().y
                              },
                              get scale() {
                                return r().scale
                              },
                            })
                          }
                        },
                        c = L(() => Y(J(r().x)))
                      o(a, (e) => {
                        x(c) && e(s)
                      }), g(e, i)
                    }), g(e, t)
                  }
                o(d, (e) => {
                  x(q).k >= .4 && e(f)
                })
                var m = I(d)
                p(m, 17, () => X(x(V).stops, (e) => String(e.id)), ([e, t]) => t, (e, t) => {
                  var n = L(() => l(x(t), 2))
                  let i = () => x(n)[0]
                  var c = _(),
                    u = E(c),
                    d = (e) => {
                      let t = L(() => x(ce) === i().id || x(de) && i().id === x(fe))
                      var n = Ge()
                      let o
                      var c = O(n), l = y(c, !0), u = I(c), d = I(u), f = I(d)
                      A(n),
                        F((e, c, p) => {
                          o = s(n, 0, `st k-${i().colour ?? ``}`, `svelte-1dkfm0x`, o, { ix: i().interchange, on: x(t), later: i().t > x(me) }),
                            r(n, `data-commit`, i().id),
                            r(n, `aria-label`, i().says),
                            a(l, i().says),
                            r(u, `cx`, e),
                            r(u, `cy`, i().y),
                            r(d, `cx`, c),
                            r(d, `cy`, i().y),
                            r(d, `r`, i().interchange ? 10.5 : 8.5),
                            r(f, `cx`, p),
                            r(f, `cy`, i().y),
                            r(f, `r`, i().interchange ? 6.5 : 4.5)
                        }, [() => J(i().x), () => J(i().x), () => J(i().x)]),
                        g(e, n)
                    },
                    f = L(() => (x(Ee) || x(ce) === i().id) && Y(J(i().x)))
                  o(u, (e) => {
                    x(f) && e(d)
                  }), g(e, c)
                })
                var v = I(m),
                  b = (e) => {
                    var t = _(), n = E(t)
                    p(n, 17, () => X(x(V).stops, (e) => String(e.id)), ([e, t]) => t, (e, t) => {
                      var n = L(() => l(x(t), 2))
                      let i = () => x(n)[0]
                      var s = _(),
                        c = E(s),
                        u = (e) => {
                          var t = Ke(), n = y(t, !0)
                          F((e) => {
                            r(t, `x`, e), r(t, `y`, i().y + 22), a(n, i().name)
                          }, [() => J(i().x)]), g(e, t)
                        },
                        d = L(() => i().name && Y(J(i().x)))
                      o(c, (e) => {
                        x(d) && e(u)
                      }), g(e, s)
                    }), g(e, t)
                  }
                o(v, (e) => {
                  x(q).k >= .75 && e(b)
                })
                var S = I(v)
                p(S, 17, () => X(x(V).pending, (e) => String(e.name)), ([e, t]) => t, (e, t) => {
                  var n = L(() => l(x(t), 2))
                  let i = () => x(n)[0]
                  var c = _(),
                    u = E(c),
                    d = (e) => {
                      var t = qe(), n = O(t), o = y(n, !0), c = I(n)
                      A(t),
                        F((e) => {
                          s(t, 0, `pending k-${i().colour ?? ``}`, `svelte-1dkfm0x`),
                            r(t, `data-pending`, i().name),
                            r(t, `aria-label`, i().says),
                            a(o, i().says),
                            r(c, `cx`, e),
                            r(c, `cy`, i().y)
                        }, [() => J(i().x)]),
                        g(e, t)
                    },
                    f = L(() => Y(J(i().x)))
                  o(u, (e) => {
                    x(f) && e(d)
                  }), g(e, c)
                })
                var C = I(S)
                p(C, 17, () => X(x(V).markers, (e) => String(e.name)), ([e, t]) => t, (e, t) => {
                  var n = L(() => l(x(t), 2))
                  let i = () => x(n)[0]
                  var c = _(),
                    u = E(c),
                    d = (e) => {
                      var t = Ye()
                      let n
                      var c = O(t),
                        l = y(c, !0),
                        u = I(c),
                        d = I(u),
                        f = (e) => {
                          var t = Je(), n = y(t, !0)
                          F((e) => {
                            r(t, `x`, e), r(t, `y`, i().ly), r(t, `text-anchor`, i().anchor), a(n, i().short)
                          }, [() => J(i().x) + (i().lx - i().x)]), g(e, t)
                        }
                      o(d, (e) => {
                        x(q).k >= .6 && e(f)
                      }),
                        A(t),
                        F((e, o, c) => {
                          n = s(t, 0, `here svelte-1dkfm0x`, null, n, { main: i().main, mine: i().here }),
                            r(t, `data-checkout`, i().name),
                            r(t, `data-stop`, i().stop),
                            r(t, `aria-label`, i().says),
                            a(l, i().says),
                            r(u, `d`, `M${e ?? ``} ${i().y - 8} L${o ?? ``} ${i().y - 8} L${c ?? ``} ${i().y ?? ``} Z`)
                        }, [() => J(i().x) - 5, () => J(i().x) + 5, () => J(i().x)]),
                        g(e, t)
                    },
                    f = L(() => Y(J(i().x)))
                  o(u, (e) => {
                    x(f) && e(d)
                  }), g(e, c)
                }),
                  A(t),
                  F(() => r(t, `transform`, `translate(0 ${x(gt) ?? ``})`)),
                  g(e, t)
              }
            o(i, (e) => {
              x(V) && e(c)
            })
            var u = I(i), d = O(u)
            r(d, `height`, 52), A(u)
            var f = I(u),
              m = (e) => {
                var t = _(), n = E(t)
                p(n, 17, () => x(Wt).marks.filter((e) => e.level !== `commit` && e.label), h, (e, t) => {
                  var n = Ze()
                  F(() => {
                    r(n, `data-level`, x(t).level), r(n, `x1`, x(t).x), r(n, `x2`, x(t).x), r(n, `y1`, x(_t)[0]), r(n, `y2`, x(_t)[1])
                  }), g(e, n)
                }), g(e, t)
              }
            o(f, (e) => {
              x(V) && e(m)
            })
            var b = I(f),
              w = (e) => {
                var t = Qe()
                F(() => {
                  r(t, `x1`, x(bt)), r(t, `x2`, x(bt)), r(t, `y2`, x(mt))
                }), g(e, t)
              },
              T = L(() => Y(x(bt), 0))
            o(b, (e) => {
              x(T) && e(w)
            })
            var D = I(b),
              k = (e) => {
                var t = $e()
                let n
                var i = y(t)
                S(t, (e) => C(ve, e), () => x(ve)),
                  F(() => {
                    n = s(t, 0, `playhead svelte-1dkfm0x`, null, n, { scrubbing: x(he) }),
                      r(t, `transform`, `translate(${x($) ?? ``} 0)`),
                      r(i, `y1`, x(vt)[0]),
                      r(i, `y2`, x(vt)[1])
                  }),
                  g(e, t)
              }
            o(D, (e) => {
              x($) !== null && e(k)
            })
            var j = I(D),
              N = (e) => {
                var t = et()
                F((e, n) => {
                  r(t, `x1`, e), r(t, `x2`, n), r(t, `y2`, x(mt))
                }, [() => J(x(ge).x), () => J(x(ge).x)]), g(e, t)
              }
            o(j, (e) => {
              x(ge) && !x(he) && e(N)
            })
            var P = I(j), ne = O(P), R = O(ne), z = O(R), re = I(z)
            p(re, 17, () => X(x(Ot), ({ t: e, x0: t, x1: n, edge: r }) => String(`${e.kind}:${e.id}`)), ([{ t: e, x0: t, x1: n, edge: r }, i]) => i, (e, t) => {
              var n = L(() => l(x(t), 2))
              let i = () => x(n)[0].t, a = () => x(n)[0].x0, o = () => x(n)[0].x1, c = () => x(n)[0].edge
              var u = tt()
              let d
              F(() => {
                d = s(u, 0, `ruler cell svelte-1dkfm0x`, null, d, { edge: c() }),
                  r(u, `data-commit`, i().kind === `commit` ? i().id : void 0),
                  r(u, `data-goal`, i().kind === `goal` ? i().id : void 0),
                  r(u, `data-now`, i().kind === `now` || void 0),
                  r(u, `x`, a()),
                  r(u, `y`, x(Q).ruler0),
                  r(u, `width`, o() - a()),
                  r(u, `height`, x(Q).ruler1 - x(Q).ruler0)
              }),
                ee(`pointerenter`, u, () => C(ge, x(he) ? null : i())),
                te(`click`, u, () => M.jump(i())),
                g(e, u)
            }), A(R)
            var ie = I(R), ae = O(ie)
            pe(ae, {
              get ruler() {
                return x(Wt)
              },
              get y() {
                return x(Q).line
              },
              get labelY() {
                return x(Q).labels
              },
              get toward() {
                return x(Q).toward
              },
            })
            var oe = I(ae),
              H = (e) => {
                var t = nt(), n = E(t), i = I(n)
                F((e, t, a, o) => {
                  r(n, `x1`, e),
                    r(n, `x2`, t),
                    r(n, `y1`, x(Q).line),
                    r(n, `y2`, x(Q).line),
                    s(i, 0, `past k-${x(B).colour ?? ``}`, `svelte-1dkfm0x`),
                    r(i, `x1`, a),
                    r(i, `x2`, o),
                    r(i, `y1`, x(Q).line),
                    r(i, `y2`, x(Q).line)
                }, [() => J(x(B).startX), () => J(x(B).forkX), () => J(x(B).forkX), () => J(x(B).nowX)]), g(e, t)
              },
              se = (e) => {
                var t = rt()
                F((e, n) => {
                  s(t, 0, `past k-${x(B).colour ?? ``}`, `svelte-1dkfm0x`), r(t, `x1`, e), r(t, `x2`, n), r(t, `y1`, x(Q).line), r(t, `y2`, x(Q).line)
                }, [() => J(x(B).startX), () => J(x(B).nowX)]), g(e, t)
              }
            o(oe, (e) => {
              x(B).forkX === null ? e(se, -1) : e(H)
            })
            var U = I(oe),
              be = I(U),
              xe = (e) => {
                var t = _(), n = E(t)
                p(n, 17, () => X(x(B).stops, (e) => String(e.id)), ([e, t]) => t, (e, t) => {
                  var n = L(() => l(x(t), 2))
                  let i = () => x(n)[0]
                  var c = _(),
                    u = E(c),
                    d = (e) => {
                      var t = it()
                      let n
                      var o = O(t), c = y(o, !0), l = I(o)
                      A(t),
                        F((e) => {
                          n = s(t, 0, `st rstop svelte-1dkfm0x`, null, n, { on: x(ce) === i().id }),
                            r(t, `data-commit`, i().id),
                            r(t, `data-root`, i().root || void 0),
                            r(t, `aria-label`, i().says),
                            a(c, i().says),
                            s(l, 0, `ring k-${i().colour ?? ``}`, `svelte-1dkfm0x`),
                            r(l, `cx`, e),
                            r(l, `cy`, x(Q).line),
                            r(l, `r`, x(ce) === i().id ? 6 : 4.5)
                        }, [() => J(i().x)]),
                        g(e, t)
                    },
                    f = L(() => Y(J(i().x)) || x(ce) === i().id)
                  o(u, (e) => {
                    x(f) && e(d)
                  }), g(e, c)
                }), g(e, t)
              },
              K = (e) => {
                var t = _(), n = E(t)
                p(n, 17, () => X(x(Jt), (e) => String(e.day)), ([e, t]) => t, (e, t) => {
                  var n = L(() => l(x(t), 2))
                  let i = () => x(n)[0]
                  var a = at()
                  F(() => {
                    s(a, 0, `ring day k-${x(B).colour ?? ``}`, `svelte-1dkfm0x`),
                      r(a, `data-day`, i().day),
                      r(a, `data-count`, i().n),
                      r(a, `cx`, i().x),
                      r(a, `cy`, x(Q).line),
                      r(a, `r`, i().r)
                  }), g(e, a)
                }), g(e, t)
              }
            o(be, (e) => {
              x(Ee) ? e(xe) : e(K, -1)
            })
            var Se = I(be)
            p(Se, 17, () => X(x(B).ticks, (e) => String(`${e.route}:${e.id}`)), ([e, t]) => t, (e, t) => {
              var n = L(() => l(x(t), 2))
              let i = () => x(n)[0]
              var c = _(),
                u = E(c),
                d = (e) => {
                  var t = st()
                  let n
                  var c = O(t),
                    l = y(c, !0),
                    u = I(c),
                    d = I(u),
                    f = (e) => {
                      var t = ot()
                      let n
                      var o = y(t, !0)
                      F((e) => {
                        n = s(t, 0, `tlabel svelte-1dkfm0x`, null, n, { on: x(le) === i().id }), r(t, `x`, e), r(t, `y`, x(Q).goal), a(o, i().label)
                      }, [() => J(i().x)]), g(e, t)
                    },
                    p = L(() => x(qt).has(i()))
                  o(d, (e) => {
                    x(p) && e(f)
                  }),
                    A(t),
                    F((e) => {
                      n = s(t, 0, `fm rail-tick svelte-1dkfm0x`, null, n, { on: x(le) === i().id }),
                        r(t, `data-goal`, i().id),
                        r(t, `data-kind`, i().mark.kind),
                        r(t, `aria-label`, i().says),
                        a(l, i().says),
                        s(u, 0, `goal k-${x(B).colour ?? ``}`, `svelte-1dkfm0x`),
                        r(u, `cx`, e),
                        r(u, `cy`, x(Q).line),
                        r(u, `r`, i().mark.kind === `step` ? 4 : 5.5)
                    }, [() => J(i().x)]),
                    g(e, t)
                },
                f = L(() => Y(J(i().x)))
              o(u, (e) => {
                x(f) && e(d)
              }), g(e, c)
            }), A(ie)
            var Ce = I(ie),
              we = (e) => {
                var t = ct()
                F(() => {
                  r(t, `x`, x(Tt)), r(t, `y`, x(Q).lane + 16), r(t, `text-anchor`, x(wt) ? `start` : `end`)
                }), g(e, t)
              },
              Te = L(() => !x(St) && Y(x(bt), 0))
            o(Ce, (e) => {
              x(Te) && e(we)
            })
            var Oe = I(Ce),
              Ae = (e) => {
                var t = ut()
                let n
                var i = O(t)
                r(i, `aria-valuemin`, 0)
                var c = O(i), l = y(c), u = I(c), d = I(u)
                A(i)
                var f = I(i),
                  p = (e) => {
                    var t = lt(), n = y(t, !0)
                    F(() => {
                      r(t, `x`, x(Et) ? -18 : 18), r(t, `y`, x(Q).lane + 16), r(t, `text-anchor`, x(Et) ? `end` : `start`), a(n, x(Ct))
                    }), g(e, t)
                  }
                o(f, (e) => {
                  x(ge) || e(p)
                }),
                  A(t),
                  S(t, (e) => C(ye, e), () => x(ye)),
                  F((e, o) => {
                    n = s(t, 0, `playhead svelte-1dkfm0x`, null, n, { scrubbing: x(he) }),
                      r(t, `transform`, `translate(${x($) ?? ``} 0)`),
                      r(i, `aria-valuemax`, e),
                      r(i, `aria-valuenow`, o),
                      r(i, `aria-valuetext`, x(_e)),
                      a(l, `${x(_e) ?? ``}: drag along the ruler to move through time`),
                      r(u, `y`, x(Q).lane + (ke - 48) / 2),
                      r(d, `y`, x(Q).lane + (ke - 12) / 2)
                  }, [() => M.sequence(x(B)).length, () => M.sequence(x(B)).findIndex((e) => e.kind === `commit` ? e.id === x(ce) : e.id === x(le)) + 1]),
                  te(`keydown`, i, Ut),
                  g(e, t)
              }
            o(Oe, (e) => {
              x($) !== null && e(Ae)
            })
            var je = I(Oe),
              Me = (e) => {
                var t = dt(), n = y(t, !0)
                F((e) => {
                  r(t, `x`, e), r(t, `y`, x(Q).lane + 16), a(n, x(ge).says)
                }, [() => J(x(ge).x) + 6]), g(e, t)
              }
            o(je, (e) => {
              x(ge) && !x(he) && e(Me)
            }),
              A(ne),
              A(P),
              A(t),
              S(t, (e) => C(W, e), () => x(W)),
              F((e, i) => {
                n = s(t, 0, `timeline rail svelte-1dkfm0x`, null, n, { open: !!x(V) }),
                  r(t, `data-position`, v()),
                  r(t, `width`, x(G)),
                  r(t, `height`, x(mt)),
                  r(t, `viewBox`, `0 0 ${x(G) ?? ``} ${x(mt) ?? ``}`),
                  r(t, `aria-label`, M.view.says),
                  r(u, `transform`, `translate(0 ${x(ht) ?? ``})`),
                  r(d, `width`, x(G)),
                  r(P, `transform`, `translate(0 ${x(ht) ?? ``})`),
                  r(z, `y`, x(Q).ruler0),
                  r(z, `width`, x(G)),
                  r(z, `height`, x(Q).ruler1 - x(Q).ruler0),
                  s(U, 0, `future k-${x(B).colour ?? ``}`, `svelte-1dkfm0x`),
                  r(U, `x1`, e),
                  r(U, `x2`, i),
                  r(U, `y1`, x(Q).line),
                  r(U, `y2`, x(Q).line)
              }, [() => J(x(B).nowX), () => J(x(B).endX)]),
              ee(`pointerleave`, R, () => C(ge, null)),
              g(e, t)
          },
          d = (e) => {
            se(e, {
              size: `sm`,
              tone: `danger`,
              children: (e, n) => {
                t()
                var r = ne()
                F(() => a(r, `The map could not be read: ${j.view.error ?? ``}`)), g(e, r)
              },
              $$slots: { default: !0 },
            })
          },
          f = (e) => {
            se(e, {
              size: `sm`,
              tone: `muted`,
              children: (e, n) => {
                t()
                var r = ne(`Reading the map…`)
                g(e, r)
              },
              $$slots: { default: !0 },
            })
          }
        o(c, (e) => {
          x(B) ? e(u) : j.view.phase === `FAILED` ? e(d, 1) : e(f, -1)
        }), g(e, i)
      },
      $$slots: { default: !0 },
    })
  }
  var rn = I(nn, 2),
    an = (e) => {
      Ae(e, {
        get zoom() {
          return N
        },
        get width() {
          return x(G)
        },
        height: 28,
        children: (e, t) => {
          c(e)
        },
        $$slots: { default: !0 },
      })
    }
  o(rn, (e) => {
    x(B) && x(Z) && x(G) && e(an)
  }),
    A(Yt),
    S(Yt, (e) => C(jt, e), () => x(jt)),
    d(Yt, () => oe((e) => C(Se, e.height, !0))),
    F((e) => {
      Xt = s(Yt, 1, `tl svelte-1dkfm0x`, null, Xt, { bottom: x(Z) }),
        r(Yt, `data-finest`, x(Wt).finest),
        r(Yt, `data-per-commit`, e),
        Zt = k(Yt, ``, Zt, { "--cap": b() ? `${b()}px` : void 0 })
    }, [() => x(Te).toFixed(2)]),
    g(e, Yt),
    n()
}
N([`click`, `keydown`])
var mt = {
  name: `tag`,
  size: 24,
  node: [[`path`, {
    d: `M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z`,
  }], [`circle`, { cx: `7.5`, cy: `7.5`, r: `.5`, fill: `currentColor` }]],
}
mt.node
var ht = new Set([`$$slots`, `$$events`, `$$legacy`])
function gt(e, t) {
  let n = T(t, ht)
  j(
    e,
    v(() => n, {
      get icon() {
        return mt
      },
    }),
  )
}
var Q = f(`<span role="status"> </span>`),
  _t = f(
    `<form class="name-stop svelte-19zugc9" aria-label="Name this stop"><label for="name-stop-input" class="svelte-19zugc9"><!>Name of this stop</label> <span class="field svelte-19zugc9"><!></span> <!> <!></form>`,
  )
function vt(e, i) {
  u(i, !0)
  let { naming: c } = ie(), l = L(() => c.view), d = R(z(i.current)), f = L(() => x(l).hash === i.hash), p = L(() => x(l).cleaned(x(d)) === i.current)
  function m(e) {
    e.preventDefault(), !x(p) && (C(d, x(l).cleaned(x(d)), !0), c.name(i.hash, x(d)))
  }
  var h = _t(), _ = O(h)
  gt(O(_), { size: 16, "aria-hidden": `true` }), t(), A(_)
  var v = I(_, 2), b = O(v)
  le(b, {
    id: `name-stop-input`,
    get maxlength() {
      return x(l).max
    },
    placeholder: `No name`,
    autocomplete: `off`,
    get value() {
      return x(d)
    },
    set value(e) {
      C(d, e, !0)
    },
  }), A(v)
  var S = I(v, 2)
  {
    let e = L(() => !x(l).can || x(p))
    B(S, {
      type: `submit`,
      variant: `secondary`,
      get disabled() {
        return x(e)
      },
      children: (e, n) => {
        t()
        var r = ne()
        F((e) => a(r, e), [() => x(l).cleaned(x(d)) || !i.current ? `Name` : `Remove name`]), g(e, r)
      },
      $$slots: { default: !0 },
    })
  }
  var w = I(S, 2),
    T = (e) => {
      var t = Q()
      let n
      var i = y(t, !0)
      F(() => {
        n = s(t, 1, `says svelte-19zugc9`, null, n, { bad: x(l).phase === `FAILED` }), r(t, `data-naming`, x(l).phase), a(i, x(l).says)
      }), g(e, t)
    }
  o(w, (e) => {
    x(f) && x(l).says && e(T)
  }),
    A(h),
    F(() => r(h, `data-name-stop`, i.hash)),
    ee(`submit`, h, m),
    g(e, h),
    n()
}
var yt = f(`<!>Dock`, 1),
  $ = f(`<!>Pinned`, 1),
  bt = f(`<!>Pin`, 1),
  xt = f(`<!>Detach`, 1),
  St = f(`<!> <!>`, 1),
  Ct = f(`<!>Close`, 1),
  wt = f(`<div class="tools svelte-6lvlbs" role="toolbar" aria-label="The timeline's detail"><!> <!></div>`),
  Tt = f(`<div><!></div>`),
  Et = f(`<!> <!> <!>`, 1),
  Dt = f(`<span class="name svelte-6lvlbs"> </span>`),
  Ot = f(`<!>Today`, 1),
  kt = f(`<span class="subject"> </span>`),
  At = f(`<span class="away svelte-6lvlbs" role="status"><strong class="svelte-6lvlbs"> </strong> <!></span>`),
  jt = f(
    `<div id="rail-body" class="float svelte-6lvlbs" role="region" aria-label="The timeline's detail, detached"><div class="float-head svelte-6lvlbs"><!> <!></div> <!> <!></div>`,
  ),
  Mt = f(
    `<section id="rail" aria-labelledby="rail-name"><!> <div class="bar svelte-6lvlbs"><h2 class="sr svelte-6lvlbs" id="rail-name"> </h2> <span class="name svelte-6lvlbs"><!></span> <!> <button id="rail-h" class="toggle svelte-6lvlbs" type="button" aria-controls="rail-body"><span class="ttext svelte-6lvlbs"> </span><span><!></span></button> <!> <span class="zooms svelte-6lvlbs"><!></span> <span class="where svelte-6lvlbs"><!></span> <!> <!> <span class="moment svelte-6lvlbs" aria-live="polite"><!></span> <span class="hint svelte-6lvlbs"> </span></div> <!> <!></section>`,
  )
function Nt(e, l) {
  u(l, !0)
  let d = (e) => {
      var t = _(),
        n = E(t),
        r = (e) => {
          var t = _(), n = E(t)
          i(n, () => x(z), (e) => {
            vt(e, {
              get hash() {
                return x(z)
              },
              get current() {
                return x(re)
              },
            })
          }), g(e, t)
        }
      o(n, (e) => {
        x(z) && e(r)
      }), g(e, t)
    },
    f = (e, n = c) => {
      var r = wt(),
        i = O(r),
        a = (e) => {
          B(e, {
            variant: `ghost`,
            onclick: () => w.dock(),
            "aria-label": `Dock the detail under the strip`,
            title: `Dock the detail under the strip`,
            children: (e, n) => {
              var r = yt()
              be(E(r), { size: 16, "aria-hidden": `true` }), t(), g(e, r)
            },
            $$slots: { default: !0 },
          })
        },
        s = (e) => {
          var n = St(),
            r = E(n),
            i = (e) => {
              B(e, {
                variant: `ghost`,
                "aria-pressed": `true`,
                onclick: () => w.unpin(),
                "aria-label": `Unpin the detail: a click outside closes it`,
                title: `Unpin the detail: a click outside closes it`,
                children: (e, n) => {
                  var r = $()
                  De(E(r), { size: 16, "aria-hidden": `true` }), t(), g(e, r)
                },
                $$slots: { default: !0 },
              })
            },
            a = (e) => {
              B(e, {
                variant: `ghost`,
                "aria-pressed": `false`,
                onclick: () => w.pin(),
                "aria-label": `Pin the detail open: a click outside keeps it`,
                title: `Pin the detail open: a click outside keeps it`,
                children: (e, n) => {
                  var r = bt()
                  Te(E(r), { size: 16, "aria-hidden": `true` }), t(), g(e, r)
                },
                $$slots: { default: !0 },
              })
            }
          o(r, (e) => {
            x(D) === `PINNED` ? e(i) : e(a, -1)
          })
          var s = I(r, 2)
          B(s, {
            variant: `ghost`,
            onclick: () => w.detach(),
            "aria-label": `Detach the detail into a floating panel`,
            title: `Detach the detail into a floating panel`,
            children: (e, n) => {
              var r = xt()
              Se(E(r), { size: 16, "aria-hidden": `true` }), t(), g(e, r)
            },
            $$slots: { default: !0 },
          }), g(e, n)
        }
      o(i, (e) => {
        n() ? e(a) : e(s, -1)
      })
      var l = I(i, 2)
      B(l, {
        variant: `ghost`,
        onclick: () => w.close(),
        "aria-label": `Close the detail`,
        title: `Close the detail`,
        children: (e, n) => {
          var r = Ct(), i = E(r)
          b(i, { size: 16, "aria-hidden": `true` }), t(), g(e, r)
        },
        $$slots: { default: !0 },
      }),
        A(r),
        g(e, r)
    },
    p = (e) => {
      var t = Tt()
      let n
      var r = O(t)
      V(r, {
        label: `the timeline's detail edge`,
        moves: [`up`, `down`],
        onmove: _e,
        ontravel: he,
        onpress: () => x(D) !== `DETACHED` && w.toggle(),
        get buttons() {
          return x(k)
        },
        slim: !0,
      }),
        A(t),
        F(() => n = s(t, 1, `edge svelte-6lvlbs`, null, n, { folded: !x(k) })),
        g(e, t)
    },
    { shell: m, metro: h, rail: v, railPlace: w, timelinePlace: T } = ie(),
    D = L(() => v.view.place),
    k = L(() => x(D) === `OPEN` || x(D) === `PINNED`),
    j = L(() => v.view.lines),
    N = L(() => v.view.moment),
    P = L(() => v.view.away),
    z = L(() => m.view.moment === `PAST` ? h.ids.hashOf(m.view.at) : null),
    re = L(() => x(z) ? h.view.data?.names?.[x(z)] ?? `` : ``),
    oe = L(() => T.view.position),
    H = L(() => x(oe) === `bottom`),
    le = R(null),
    ue = 0,
    pe = () => Math.round((typeof innerHeight == `number` ? innerHeight : 800) * .45),
    me = L(() => x(k) ? x(le) ?? T.view.height ?? pe() : null)
  function he(e, t, n) {
    let r = x(H) ? -t : t
    if (x(le) === null) {
      if (x(k)) ue = x(me) ?? pe()
      else {
        if (r <= 0 || x(D) === `DETACHED`) return
        w.toggle(), ue = 0
      }
    }
    let i = Math.max(120, ue + r)
    n ? (T.resize(i), C(le, null)) : C(le, i, !0)
  }
  function _e(e) {
    let t = x(H) ? `up` : `down`
    T.resize((x(me) ?? pe()) + (e === t ? 40 : -40))
  }
  let U = R(void 0)
  function ve(e) {
    x(D) === `OPEN` && x(U) && !x(U).contains(e.target) && w.outside()
  }
  function ye(e) {
    e.key !== `Escape` || e.defaultPrevented || x(D) === `OPEN` && w.outside()
  }
  var G = Mt()
  ee(`keydown`, M, ye), ee(`pointerdown`, M, ve)
  let xe
  var q = O(G),
    J = (e) => {
      var t = Et(), n = E(t)
      p(n)
      var r = I(n, 2)
      {
        let e = L(() => x(k) ? `rail-body` : void 0)
        Z(r, {
          get expanded() {
            return x(k)
          },
          measure: !0,
          get position() {
            return x(oe)
          },
          get cap() {
            return x(me)
          },
          get id() {
            return x(e)
          },
        })
      }
      var i = I(r, 2),
        a = (e) => {
          d(e)
        }
      o(i, (e) => {
        x(k) && e(a)
      }), g(e, t)
    }
  o(q, (e) => {
    x(H) && e(J)
  })
  var Ce = I(q, 2), we = O(Ce), Ee = y(we), Y = I(we, 2)
  W(O(Y), { size: 18, "aria-hidden": `true` }), A(Y)
  var X = I(Y, 2),
    Oe = (e) => {
      {
        let t = L(() => x(H) ? `above` : `below`),
          n = L(() =>
            x(j).map((e) => ({ value: String(e.id), label: e.id === 0 ? `${e.name}, checked out here` : e.kind === `main` ? e.name : `${e.name}, ${e.kind}` }))
          )
        ae(e, {
          get label() {
            return v.view.line
          },
          get side() {
            return x(t)
          },
          variant: `ghost`,
          get choices() {
            return x(n)
          },
          onselect: (e) => Number(e) === 0 ? m.live() : m.showLine(Number(e)),
        })
      }
    },
    ke = (e) => {
      var t = Dt(), n = y(t, !0)
      F(() => a(n, v.view.line)), g(e, t)
    }
  o(X, (e) => {
    x(j).length > 1 ? e(Oe) : e(ke, -1)
  })
  var Ae = I(X, 2), je = O(Ae), Me = y(je, !0), Ne = I(je)
  let Pe
  var Fe = O(Ne)
  ce(Fe, { size: 16, "aria-hidden": `true` }), A(Ne), A(Ae)
  var Ie = I(Ae, 2)
  {
    let e = L(() => x(N) === `LIVE`),
      n = L(() => x(N) === `LIVE` ? `Today: the page shows now` : `Today: back to now`),
      r = L(() => x(N) === `LIVE` ? `The page shows now` : `Back to now: the playhead and the page to today`)
    B(Ie, {
      variant: `ghost`,
      get "aria-disabled"() {
        return x(e)
      },
      onclick: () => x(N) !== `LIVE` && v.today(),
      get "aria-label"() {
        return x(n)
      },
      get title() {
        return x(r)
      },
      children: (e, n) => {
        var r = Ot()
        ge(E(r), { size: 16, "aria-hidden": `true` }), t(), g(e, r)
      },
      $$slots: { default: !0 },
    })
  }
  var Le = I(Ie, 2), Re = O(Le)
  fe(Re, {
    get zoom() {
      return v.zoom
    },
    at: () => v.zoomAnchor(),
  }), A(Le)
  var ze = I(Le, 2), Be = O(ze)
  {
    let e = L(() => x(H) ? `Move the timeline to the top of the window` : `Move the timeline to the bottom of the window`),
      t = L(() => x(H) ? `Move the timeline to the top of the window` : `Move the timeline to the bottom of the window`)
    B(Be, {
      variant: `ghost`,
      onclick: () => T.place(x(H) ? `top` : `bottom`),
      get "aria-label"() {
        return x(e)
      },
      get title() {
        return x(t)
      },
      children: (e, t) => {
        var n = _(),
          r = E(n),
          i = (e) => {
            be(e, { size: 16, "aria-hidden": `true` })
          },
          a = (e) => {
            K(e, { size: 16, "aria-hidden": `true` })
          }
        o(r, (e) => {
          x(H) ? e(i) : e(a, -1)
        }), g(e, n)
      },
      $$slots: { default: !0 },
    })
  }
  A(ze)
  var Ve = I(ze, 2),
    He = (e) => {
      f(e, () => !1)
    }
  o(Ve, (e) => {
    x(k) && e(He)
  })
  var Ue = I(Ve, 2)
  de(Ue, { inline: !0 })
  var We = I(Ue, 2),
    Ge = O(We),
    Ke = (e) => {
      var t = At(),
        n = O(t),
        i = y(n, !0),
        s = I(n),
        c = I(s),
        l = (e) => {
          var t = kt(), n = y(t, !0)
          F(() => a(n, ` · ${x(P).subject}`)), g(e, t)
        }
      o(c, (e) => {
        x(P).subject && e(l)
      }),
        A(t),
        F(() => {
          r(t, `data-away`, x(P).moment), r(t, `title`, `${x(P).lead}: ${x(P).what}`), a(i, x(P).tag), a(s, ` · ${x(P).brief ?? ``}`)
        }),
        g(e, t)
    },
    qe = (e) => {
      var t = ne()
      F(() => a(t, v.view.label)), g(e, t)
    }
  o(Ge, (e) => {
    x(P) ? e(Ke) : x(N) !== `LIVE` && e(qe, 1)
  }), A(We)
  var Je = I(We, 2), Ye = y(Je, !0)
  A(Ce)
  var Xe = I(Ce, 2),
    Ze = (e) => {
      var t = Et(), n = E(t)
      {
        let e = L(() => x(k) ? `rail-body` : void 0)
        Z(n, {
          get expanded() {
            return x(k)
          },
          measure: !0,
          get position() {
            return x(oe)
          },
          get cap() {
            return x(me)
          },
          get id() {
            return x(e)
          },
        })
      }
      var r = I(n, 2),
        i = (e) => {
          d(e)
        }
      o(r, (e) => {
        x(k) && e(i)
      })
      var a = I(r, 2)
      p(a), g(e, t)
    }
  o(Xe, (e) => {
    x(H) || e(Ze)
  })
  var Qe = I(Xe, 2),
    $e = (e) => {
      var n = jt(), r = O(n), i = O(r)
      se(i, {
        as: `h2`,
        size: `md`,
        strong: !0,
        children: (e, n) => {
          t()
          var r = ne(`Timeline detail`)
          g(e, r)
        },
        $$slots: { default: !0 },
      })
      var a = I(i, 2)
      f(a, () => !0), A(r)
      var o = I(r, 2)
      Z(o, {
        expanded: !0,
        get position() {
          return x(oe)
        },
      })
      var s = I(o, 2)
      d(s), A(n), g(e, n)
    }
  o(Qe, (e) => {
    x(D) === `DETACHED` && e($e)
  }),
    A(G),
    S(G, (e) => C(U, e), () => x(U)),
    F(() => {
      r(G, `data-place`, x(D)),
        r(G, `data-position`, x(oe)),
        xe = s(G, 1, `svelte-6lvlbs`, null, xe, { open: x(k), bottom: x(H) }),
        a(Ee, `Timeline of ${v.view.line ?? ``}`),
        r(Ae, `aria-expanded`, x(k)),
        Ae.disabled = x(D) === `DETACHED`,
        r(Ae, `aria-label`, x(k) ? `Hide detail of the timeline` : `Show detail of the timeline`),
        r(Ae, `title`, x(k) ? `Hide the timeline's detail` : `Show the timeline's detail: every line, branch and goal`),
        a(Me, x(k) ? `Hide detail` : `Show detail`),
        Pe = s(Ne, 1, `chev svelte-6lvlbs`, null, Pe, { up: x(k) }),
        r(We, `data-moment`, x(N)),
        a(
          Ye,
          x(k)
            ? `Under the timeline, its detail: every line, branch and goal`
            : `Drag the window above · Ctrl or ⌘ and scroll to zoom · click the ruler to move the playhead`,
        )
    }),
    te(`click`, Ae, () => w.toggle()),
    g(e, G),
    n()
}
N([`click`])
export { Nt as default }
