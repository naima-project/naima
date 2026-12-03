import {
  $ as e,
  _t as f,
  at as p,
  b as m,
  bt as h,
  Dt as t,
  dt as g,
  E as n,
  gt as _,
  h as v,
  ht as y,
  it as b,
  J as r,
  j as x,
  jt as S,
  K as i,
  M as a,
  nt as C,
  Ot as o,
  Q as s,
  rt as w,
  st as T,
  U as c,
  ut as E,
  vt as D,
  W as l,
  wt as O,
  X as u,
  x as ee,
  xt as k,
  yt as te,
  Z as d,
} from "./runtime-Bi5JbOE1.js"
import { dr as re, f as A, fi as ie, Mr as ne, v as ae } from "./core-DG5PlLrL.js"
import { a as j, n as oe, o as se, s as ce, t as le } from "./model-Bf9Gwk7I.js"
import { t as ue } from "./Select-aOPoXKMZ.js"
import { t as de } from "./Segmented-OIqLjJzs.js"
import { t as fe } from "./plus-DHW3Ubw2.js"
import { t as pe } from "./minus-DuEGc2_C.js"
var me = s(`<button type="button" class="chip svelte-k6whsd"> </button>`),
  he = s(`<div class="layers svelte-k6whsd" id="pm-layers" role="group" aria-label="Layers"><!> <!></div>`),
  ge = s(`<button type="button" class="adjust svelte-k6whsd" aria-controls="pm-layers"> </button> <!>`, 1),
  _e = s(
    `<div class="bar svelte-k6whsd"><!> <span class="zoom svelte-k6whsd"><!> <!></span> <p class="where svelte-k6whsd" aria-live="polite"><span class="range svelte-k6whsd"> </span> <span class="level svelte-k6whsd"> </span></p> <!></div>`,
  ),
  ve = s(`<div class="head svelte-k6whsd" aria-hidden="true"></div>`),
  ye = s(`<span class="holds svelte-k6whsd"> </span>`),
  be = s(`<span><span class="sw svelte-k6whsd" aria-hidden="true"></span><span class="t svelte-k6whsd"> </span></span>`),
  xe = s(`<button type="button"><span class="sw svelte-k6whsd" aria-hidden="true"></span><span class="t svelte-k6whsd"> </span></button>`),
  Se = s(
    `<div class="lane-name svelte-k6whsd"><button type="button" class="fold svelte-k6whsd"><span class="chev svelte-k6whsd" aria-hidden="true"> </span> <!></button> <!></div>`,
  ),
  Ce = s(`<div class="names svelte-k6whsd" aria-label="Lanes"><!> <div class="lanes svelte-k6whsd" aria-hidden="false"></div></div>`),
  we = e(`<rect class="hist svelte-k6whsd" width="2"></rect>`),
  Te = e(`<line class="og svelte-k6whsd"></line>`),
  Ee = e(
    `<svg class="overview svelte-k6whsd" preserveAspectRatio="none" role="img" aria-label="The whole project, with the window shown"><!><!><line class="otoday svelte-k6whsd" y1="0" y2="32"></line><rect class="window svelte-k6whsd" y="1" height="30" rx="4"></rect></svg>`,
  ),
  De = s(`<div class="frame svelte-k6whsd" aria-busy="true"><p class="calm svelte-k6whsd"> </p></div>`),
  Oe = e(`<rect class="future svelte-k6whsd" y="0"></rect>`),
  ke = e(`<rect x="0"></rect>`),
  Ae = e(`<text y="12"> </text>`),
  je = e(`<line y1="16"></line><!>`, 1),
  Me = e(`<g class="break svelte-k6whsd"><title> </title><rect y="14" class="svelte-k6whsd"></rect><path class="svelte-k6whsd"></path></g>`),
  Ne = e(`<line></line>`),
  Pe = e(`<path><title> </title></path>`),
  Fe = e(`<path></path>`),
  Ie = e(`<line class="today svelte-k6whsd" y1="14"></line><text class="today-l svelte-k6whsd" y="12">Today</text>`, 1),
  Le = e(`<text> </text>`),
  Re = e(`<path class="shape svelte-k6whsd"></path>`),
  ze = e(`<rect class="shape svelte-k6whsd" rx="1.5"></rect>`),
  Be = e(`<circle class="shape svelte-k6whsd"></circle>`),
  Ve = e(`<text class="count svelte-k6whsd" text-anchor="middle"> </text>`),
  He = e(`<g aria-hidden="true"><!><!></g>`),
  Ue = s(`<button type="button" class="tap svelte-k6whsd"></button>`),
  We = s(`<strong> </strong>`),
  Ge = s(`<div class="card svelte-k6whsd" role="tooltip"><!> <span class="svelte-k6whsd"> </span></div>`),
  Ke = s(`<span class="open-hint svelte-k6whsd">Open the Map</span>`),
  qe = s(
    `<div class="canvas svelte-k6whsd" role="application" aria-label="The project map: + and - zoom, arrows move, 0 fits the whole project"><svg class="svelte-k6whsd"><!><!><!><!><!><!><!><!><!><!><!></svg> <!> <!> <!></div>`,
  ),
  Je = s(`<!> <!>`, 1),
  Ye = s(`<li><button type="button" class="it svelte-k6whsd"><span class="t svelte-k6whsd"> </span><span class="s svelte-k6whsd"> </span></button></li>`),
  Xe = s(
    `<section class="list svelte-k6whsd"><header class="svelte-k6whsd"><strong> </strong><button type="button" class="close svelte-k6whsd" aria-label="Close the list">×</button></header> <ul class="svelte-k6whsd"></ul></section>`,
  ),
  Ze = s(
    `<section data-part="project-map" aria-label="The project map"><!> <div class="probe svelte-k6whsd" aria-hidden="true"></div> <div class="grid svelte-k6whsd"><!> <div class="plot svelte-k6whsd"><!></div></div> <!></section>`,
  )
function M(e, s) {
  o(s, !0)
  let C = 1200, M = v(s, `form`, 3, `full`), { projectMap: N, shell: P, diary: Qe, metro: $e, items: et, stage: tt } = ie(), F = k(!1)
  g(() => {
    T(() => N.want())
  })
  let nt = O(() => M() === `full` ? 188 : M() === `compact` ? 150 : 0),
    I = C,
    rt = O(() => s.height ?? 520),
    it = O(() => M() !== `full`),
    L = k(24),
    R = k(0),
    z = k(void 0),
    B = k(0),
    at = O(() => M() === `full` && p(R) > 0 ? Math.ceil(Math.max(p(L), p(B)) * C / p(R)) : p(L))
  g(() => {
    p(R), p(L), h(B, 0)
  }),
    g(() => {
      if (!p(z) || M() !== `full`) return
      p(at), p(R), p(L)
      let e = requestAnimationFrame(() => {
        let e = 0
        for (let t of p(z).querySelectorAll(`.row-name, .fold`)) t.scrollHeight > t.clientHeight + 1 && (e = Math.max(e, t.scrollHeight))
        e > p(B) && h(B, e, !0)
      })
      return () => cancelAnimationFrame(e)
    })
  let V = k(void 0)
  g(() => {
    if (!p(V)) return
    let e = matchMedia(`(pointer: coarse)`), t = () => h(L, Math.ceil(p(V).getBoundingClientRect().width), !0)
    t(), e.addEventListener(`change`, t)
    let n = new ResizeObserver(t)
    return n.observe(p(V)), () => {
      e.removeEventListener(`change`, t), n.disconnect()
    }
  })
  let H = O(() =>
      oe(N.input, { win: N.win, width: I, height: p(rt), off: N.off, folded: N.folded, filter: N.filter, focus: N.focus, compact: p(it), rowMin: p(at) })
    ),
    ot = O(() => {
      let e = new Set(), t = -1 / 0
      for (let n of [...p(H).ticks].sort((e, t) => e.x - t.x)) {
        p(H).breaks.some((e) => n.x > e.x - 6 && n.x < e.x + 28 + 6) || n.x - t < 34 && !n.major || (e.add(n.x), t = n.x)
      }
      return e
    }),
    st = (e) => e === `all` ? 1 : p(H).weights[e],
    ct = (e) => e === `all` ? 1 : Math.max(0, (p(H).weights[e] - .5) * 2),
    lt = O(() => new Map(p(H).marks.map((e) => [e.id, e]))),
    U = O(() => N.pointed ? p(lt).get(N.pointed) ?? null : null),
    ut,
    W = () => {
      clearTimeout(ut), ut = setTimeout(() => N.settle(), 350)
    },
    dt = O(() => {
      let e = p(H).scale.gaps, t = e.reduce((e, t) => e + (t.to - t.from), 0)
      return (N.win.to - N.win.from - t) / Math.max(1, I - e.length * 28)
    }),
    G = { f: 1, at: 0, dt: 0 },
    ft = 0,
    pt = () => {
      ft = 0
      let e = G
      G = { f: 1, at: 0, dt: 0 }, e.f !== 1 && N.zoom(e.f, e.at), e.dt && N.pan(e.dt), W()
    },
    mt = () => {
      ft ||= requestAnimationFrame(pt)
    },
    ht = (e) => {
      let t = p(K)?.getBoundingClientRect()
      return t ? (e.clientX - t.left) * C / Math.max(1, t.width) : 0
    },
    K = k(void 0)
  function gt(e) {
    M() !== `strip` &&
      (e.preventDefault(),
        Math.abs(e.deltaX) > Math.abs(e.deltaY) && !e.ctrlKey
          ? G.dt += e.deltaX * p(dt)
          : (G.f *= re(e.deltaY, e.deltaMode, e.ctrlKey), G.at = p(H).scale.t(ht(e))),
        mt())
  }
  function _t(e) {
    G.dt -= e * C / Math.max(1, p(K)?.getBoundingClientRect().width ?? C) * p(dt), mt()
  }
  function vt(e) {
    if (M() === `strip`) return
    let t = N.win.to - N.win.from, n = (N.win.from + N.win.to) / 2, r = e.key
    if (r === `+` || r === `=`) N.zoom(.7, n)
    else if (r === `-` || r === `_`) N.zoom(1 / .7, n)
    else if (r === `ArrowLeft`) N.pan(-t * .15)
    else if (r === `ArrowRight`) N.pan(t * .15)
    else if (r === `0`) N.fit()
    else if (r === `Escape` && (N.list || N.focus)) N.list ? N.unlist() : N.unfocus()
    else return
    e.preventDefault(), e.stopPropagation(), W()
  }
  let yt = O(() => {
      let e = p(R) > 0 ? p(R) / I : 1, t = (t, n) => Math.abs(t.x - n.x) * e < bt && Math.abs(t.y - n.y) * e < bt, n = []
      for (let e of [...p(H).marks].sort((e, t) => e.x - t.x)) {
        let r = n.filter((n) => n.some((n) => t(n, e)))
        if (r.length === 0) n.push([e])
        else {
          let t = r[0]
          t.push(e)
          for (let e of r.slice(1)) t.push(...e), n.splice(n.indexOf(e), 1)
        }
      }
      return n.map((e) => {
        let t = e.map((e) => e.x),
          n = e.map((e) => e.y),
          [r, i, a, o] = [Math.min(...t), Math.max(...t), Math.min(...n), Math.max(...n)],
          s = [...e].sort((e, t) => e.x - t.x || e.y - t.y)
        return { id: s.map((e) => e.id).join(`|`), members: s, x: (r + i) / 2, y: (a + o) / 2, dx: i - r, dy: o - a }
      }).sort((e, t) => e.x - t.x || e.y - t.y)
    }),
    bt = 24.5,
    q = te({}),
    J = (e) => e.members[Math.min(q[e.id] ?? 0, e.members.length - 1)],
    xt = (e) => e.members.length === 1 ? e.members[0].says : `${J(e).says} (${(q[e.id] ?? 0) + 1} of ${e.members.length} here: arrows for the others)`,
    St = (e, t) => {
      let n = p(wt)?.getBoundingClientRect()
      if (!n || e.members.length === 1) return e.members[0]
      let r = e.members[0], i = 1 / 0
      for (let a of e.members) {
        let e = Math.hypot(n.left + a.x / I * n.width - t.clientX, n.top + a.y / p(H).height * n.height - t.clientY)
        e < i && ([r, i] = [a, e])
      }
      return r
    },
    Ct = (e, t) => {
      if ((e.key === `ArrowRight` || e.key === `ArrowLeft`) && t.members.length > 1) {
        e.preventDefault(), e.stopPropagation()
        let n = (q[t.id] ?? 0) + (e.key === `ArrowRight` ? 1 : -1)
        q[t.id] = (n + t.members.length) % t.members.length, N.point(J(t).id)
      } else Tt(e, () => Y(J(t).opens))
    },
    wt = k(void 0)
  function Y(e) {
    if (e) {
      if (M() === `strip`) return void P.go(`MAP`)
      if (e.kind === `item`) return void et.show(e.ref)
      if (e.kind === `day`) {
        if (!ne(`DIARY`)) {
          P.go(`HOME`), tt.diary(), tt.item(e.day)
          return
        }
        Qe.reveal(e.day), P.go(`DIARY`)
      } else {
        if (e.kind === `commit`) return void P.select($e.ids.commit(e.hash))
        if (e.kind === `playhead`) {
          let t = [...N.input.index.routes.find((e) => e.route.kind === `trunk`)?.commits ?? []].reverse().find((t) => t.at <= e.at + j / 2)
          t && P.select($e.ids.commit(t.hash))
        } else N.showList(e.title, e.entries)
      }
    }
  }
  let Tt = (e, t) => {
      ;(e.key === `Enter` || e.key === ` `) && (e.preventDefault(), t())
    },
    Et = O(() => {
      let e = p(U), t = N.deps
      if (!e?.refs || !t) return []
      let n = new Map(t.nodes.map((e) => [e.id, e.ref])), r = new Set(e.refs), i = (e) => p(H).marks.find((t) => t.refs?.includes(e)), a = []
      for (let [o, s] of t.edges) {
        let t = n.get(o), c = n.get(s), l = t && r.has(t) ? c : c && r.has(c) ? t : void 0, u = l ? i(l) : void 0
        if (!u) continue
        let d = Math.min(60, Math.abs(u.x - e.x) / 3 + 12)
        a.push({ d: `M${e.x} ${e.y}C${e.x} ${e.y - d} ${u.x} ${u.y - d} ${u.x} ${u.y}`, blocks: !!(t && r.has(t)) })
      }
      return a
    }),
    X = O(() => {
      let e = N.span, t = Math.max(j, (Math.max(e.last, e.now) - e.first) * .02)
      return { from: e.first - t, to: Math.max(e.last, e.now + 7 * j) + t }
    }),
    Z = (e) => (e - p(X).from) / Math.max(1, p(X).to - p(X).from) * I,
    Dt = O(() => {
      let e = new Map()
      for (let t of N.input.index.times) {
        let n = Math.floor(t / j)
        e.set(n, (e.get(n) ?? 0) + 1)
      }
      let t = Math.max(1, ...e.values())
      return [...e].map(([e, n]) => ({ x: Z(e * j), h: 3 + n / t * 20 }))
    }),
    Ot = k(void 0)
  function kt(e) {
    let t = p(Ot)?.getBoundingClientRect()
    if (!t) return
    let n = p(X).from + (e - t.left) / Math.max(1, t.width) * (p(X).to - p(X).from)
    N.pan(n - (N.win.from + N.win.to) / 2), W()
  }
  let At = {
      far: `Seen from far: goals, releases and deadlines, with items counted per month`,
      middle: `Seen closer: milestones, checkpoints and meetings, with commits and items counted per day`,
      near: `Seen up close: every commit and every item`,
    },
    jt = (e) => `${le(e.from)} – ${le(e.to)}`,
    Mt = O(() => N.input.goals?.lines ?? []),
    Nt = O(() => N.input.index.routes.filter((e) => e.route.kind !== `trunk`))
  function Pt(e) {
    if (!e) return N.setFilter(null)
    let [t, ...n] = e.split(`:`)
    N.setFilter({ kind: t, value: n.join(`:`) })
  }
  let Ft = O(() => N.filter ? `${N.filter.kind}:${N.filter.value}` : ``),
    It = (e) => {
      let t = e.r
      return e.shape === `diamond`
        ? `M${e.x} ${e.y - t}L${e.x + t} ${e.y}L${e.x} ${e.y + t}L${e.x - t} ${e.y}Z`
        : e.shape === `triangle`
        ? `M${e.x} ${e.y - t}L${e.x + t} ${e.y + t * .8}L${e.x - t} ${e.y + t * .8}Z`
        : ``
    },
    Lt = (e) => p(H).lanes.find((t) => t.id === e),
    Rt = O(() => p(U) ? `clamp(0%, calc(${p(U).x / I * 100}% - 140px), calc(100% - 300px))` : `0`)
  var Q = Ze(),
    zt = y(Q),
    Bt = (e) => {
      var t = _e(), a = y(t)
      {
        let e = O(() => ce.map((e) => ({ value: e.id, label: e.label })))
        de(a, {
          label: `How much of the project to show`,
          get options() {
            return p(e)
          },
          get value() {
            return N.preset
          },
          onchange: (e) => N.setPreset(e),
        })
      }
      var o = D(a, 2), s = y(o)
      A(s, {
        label: `Zoom in`,
        hint: `Zoom in (+)`,
        get icon() {
          return fe
        },
        compact: !0,
        size: `sm`,
        onclick: () => (N.zoom(.7), W()),
      })
      var l = D(s, 2)
      A(l, {
        label: `Zoom out`,
        hint: `Zoom out (-)`,
        get icon() {
          return pe
        },
        compact: !0,
        size: `sm`,
        onclick: () => (N.zoom(1 / .7), W()),
      }), S(o)
      var d = D(o, 2), m = y(d), g = f(m, !0), v = D(m, 2), b = f(v, !0)
      S(d)
      var x = D(d, 2),
        C = (e) => {
          var t = ge(),
            a = _(t),
            o = f(a, !0),
            s = D(a, 2),
            l = (e) => {
              var t = he(), i = y(t)
              c(i, 17, () => se, (e) => e.id, (e, t) => {
                var i = me(), a = f(i, !0)
                E((e) => {
                  n(i, `aria-pressed`, e), r(a, p(t).label)
                }, [() => !N.off.has(p(t).id)]),
                  w(`click`, i, () => N.toggle(p(t).id)),
                  u(e, i)
              })
              var a = D(i, 2)
              {
                let e = O(
                  () => [
                    { value: ``, label: `Everything in full` },
                    ...p(Mt).map((e) => ({ value: `goal:${e.gate}`, label: `Goal: ${e.title}` })),
                    ...p(Nt).map((e) => ({ value: `worker:${e.route.name}`, label: `Line or worker: ${e.name}` })),
                    { value: `kind:feature`, label: `Kind: features` },
                    { value: `kind:bug`, label: `Kind: bugs` },
                    { value: `kind:commit`, label: `Kind: commits` },
                    { value: `kind:decision`, label: `Kind: decisions` },
                    { value: `kind:failed`, label: `Kind: failed checks` },
                    { value: `kind:stalled`, label: `Kind: silent workers` },
                  ],
                )
                ue(a, {
                  label: `Dim all but`,
                  caption: !0,
                  get value() {
                    return p(Ft)
                  },
                  onchange: Pt,
                  get options() {
                    return p(e)
                  },
                })
              }
              S(t), u(e, t)
            }
          i(s, (e) => {
            p(F) && e(l)
          }),
            E(() => {
              n(a, `aria-expanded`, p(F)), r(o, p(F) ? `Done` : `Adjust`)
            }),
            w(`click`, a, () => h(F, !p(F))),
            u(e, t)
        }
      i(x, (e) => {
        M() === `full` && e(C)
      }),
        S(t),
        E((e) => {
          r(g, e), n(v, `title`, At[p(H).level]), r(b, At[p(H).level])
        }, [() => jt(N.win)]),
        u(e, t)
    }
  i(zt, (e) => {
    M() !== `strip` && e(Bt)
  })
  var Vt = D(zt, 2)
  m(Vt, (e) => h(V, e), () => p(V))
  var $ = D(Vt, 2)
  let Ht
  var Ut = y($),
    Wt = (e) => {
      var t = Ce(),
        o = y(t),
        s = (e) => {
          var t = ve()
          u(e, t)
        }
      i(o, (e) => {
        M() === `full` && e(s)
      })
      var l = D(o, 2)
      c(l, 21, () => p(H).lanes, (e) => e.id, (e, t) => {
        var o = Se()
        let s
        var l = y(o),
          m = y(l),
          h = f(m, !0),
          g = D(m),
          v = D(g),
          b = (e) => {
            var n = ye(), i = f(n, !0)
            E(() => r(i, p(t).holds)), u(e, n)
          }
        i(v, (e) => {
          p(t).folded && e(b)
        }), S(l)
        var C = D(l, 2),
          T = (e) => {
            var o = d(), s = _(o)
            c(s, 17, () => p(t).rows, (e) => e.id, (e, o) => {
              var s = d(),
                c = _(s),
                l = (e) => {
                  var i = be()
                  let s, c
                  var l = D(y(i)), d = f(l, !0)
                  S(i),
                    E(() => {
                      s = a(i, 1, `row-name svelte-k6whsd`, null, s, { done: p(o).done, dim: p(o).dim }),
                        n(i, `title`, p(o).says),
                        c = x(i, ``, c, { top: `${(p(o).y - p(t).y) / p(t).h * 100}%`, height: `${p(o).h / p(t).h * 100}%`, "--p": p(o).paint }),
                        r(d, p(o).name)
                    }),
                    u(e, i)
                },
                m = (e) => {
                  var i = xe()
                  let s, c
                  var l = D(y(i)), d = f(l, !0)
                  S(i),
                    E(() => {
                      s = a(i, 1, `row-name svelte-k6whsd`, null, s, { done: p(o).done, dim: p(o).dim }),
                        n(i, `title`, p(o).says),
                        c = x(i, ``, c, { top: `${(p(o).y - p(t).y) / p(t).h * 100}%`, height: `${p(o).h / p(t).h * 100}%`, "--p": p(o).paint }),
                        r(d, p(o).name)
                    }),
                    w(`click`, i, () => Y(p(o).opens)),
                    u(e, i)
                }
              i(c, (e) => {
                p(it) ? e(l) : e(m, -1)
              }), u(e, s)
            }), u(e, o)
          }
        i(C, (e) => {
          !p(t).folded && p(t).rows.length && p(t).rows[0].h >= 9 && e(T)
        }),
          S(o),
          E(() => {
            s = x(o, ``, s, { top: `${p(t).y / p(H).height * 100}%`, height: `${p(t).h / p(H).height * 100}%` }),
              n(l, `aria-expanded`, !p(t).folded),
              l.disabled = p(it),
              n(l, `title`, p(t).folded ? `Unfold ${p(t).label}` : `Fold ${p(t).label}`),
              r(h, p(t).folded ? `▸` : `▾`),
              r(g, `${p(t).label ?? ``} `)
          }),
          w(`click`, l, () => N.fold(p(t).id)),
          u(e, o)
      }),
        S(l),
        S(t),
        m(t, (e) => h(z, e), () => p(z)),
        u(e, t)
    }
  i(Ut, (e) => {
    p(nt) && e(Wt)
  })
  var Gt = D(Ut, 2), Kt = y(Gt)
  {
    let e = O(() => M() === `strip` ? void 0 : _t)
    ae(Kt, {
      label: `The project map`,
      slide: `.overview`,
      onslide: (e) => kt(e),
      get onpan() {
        return p(e)
      },
      children: (e, t) => {
        var o = Je(),
          s = _(o),
          d = (e) => {
            var t = Ee()
            n(t, `viewBox`, `0 0 1200 32`)
            var r = y(t)
            c(r, 17, () => p(Dt), l, (e, t) => {
              var r = we()
              E(() => {
                n(r, `x`, p(t).x), n(r, `y`, 30 - p(t).h), n(r, `height`, p(t).h)
              }), u(e, r)
            })
            var i = D(r)
            c(i, 17, () => p(Mt), (e) => e.gate, (e, t) => {
              var r = Te()
              let i
              E((e, a) => {
                n(r, `x1`, e),
                  n(r, `x2`, a),
                  n(r, `y1`, 4 + p(t).paint % 4 * 2),
                  n(r, `y2`, 4 + p(t).paint % 4 * 2),
                  i = x(r, ``, i, { stroke: `var(--color-line-${p(t).paint ?? ``})` })
              }, [() => Z(p(t).start), () => Z(p(t).end)]), u(e, r)
            })
            var a = D(i), o = D(a)
            S(t),
              m(t, (e) => h(Ot, e), () => p(Ot)),
              E((e, t, r, i) => {
                n(a, `x1`, e), n(a, `x2`, t), n(o, `x`, r), n(o, `width`, i)
              }, [() => Z(N.input.now), () => Z(N.input.now), () => Z(N.win.from), () => Math.max(6, Z(N.win.to) - Z(N.win.from))]),
              u(e, t)
          }
        i(s, (e) => {
          M() === `full` && e(d)
        })
        var g = D(s, 2),
          v = (e) => {
            var t = De()
            let n
            var i = y(t), a = f(i, !0)
            S(t),
              E(() => {
                n = x(t, ``, n, { "aspect-ratio": `1200 / ${p(rt) ?? ``}` }), r(a, N.failed ? `The map could not be read: ${N.failed}` : `Reading the project…`)
              }),
              u(e, t)
          },
          C = (e) => {
            var t = qe()
            let o
            var s = y(t),
              d = y(s),
              g = (e) => {
                var t = Oe()
                E((e) => {
                  n(t, `x`, p(H).today), n(t, `width`, e), n(t, `height`, p(H).height)
                }, [() => Math.max(0, I - p(H).today)]), u(e, t)
              }
            i(d, (e) => {
              p(H).today !== null && e(g)
            })
            var v = D(d)
            c(v, 17, () => p(H).lanes, (e) => e.id, (e, t) => {
              var r = ke()
              let i
              n(r, `width`, I),
                E(() => {
                  i = a(r, 0, `lane-bg svelte-k6whsd`, null, i, { alt: p(t).id === `goals` || p(t).id === `signals` }),
                    n(r, `y`, p(t).y),
                    n(r, `height`, p(t).h)
                }),
                u(e, r)
            })
            var C = D(v)
            c(C, 17, () => p(H).ticks, (e) => e.x, (e, t) => {
              var o = je(), s = _(o)
              let c
              var l = D(s),
                d = (e) => {
                  var i = Ae()
                  let o
                  var s = f(i, !0)
                  E(() => {
                    o = a(i, 0, `tick-l svelte-k6whsd`, null, o, { major: p(t).major }), n(i, `x`, p(t).x + 3), r(s, p(t).label)
                  }), u(e, i)
                },
                m = O(() => p(ot).has(p(t).x) && (p(H).today === null || p(t).x < p(H).today - 44 || p(t).x > p(H).today + 44))
              i(l, (e) => {
                p(m) && e(d)
              }),
                E(() => {
                  c = a(s, 0, `tick svelte-k6whsd`, null, c, { major: p(t).major }), n(s, `x1`, p(t).x), n(s, `x2`, p(t).x), n(s, `y2`, p(H).height)
                }),
                u(e, o)
            })
            var T = D(C)
            c(T, 17, () => p(H).breaks, (e) => e.x, (e, t) => {
              var i = Me(), a = y(i), o = f(a, !0), s = D(a), c = D(s)
              S(i),
                E(() => {
                  r(o, p(t).says),
                    n(s, `x`, p(t).x),
                    n(s, `width`, 28),
                    n(s, `height`, p(H).height - 14),
                    n(c, `d`, `M${p(t).x + 8} 16l5 5l-5 5M${p(t).x + 15} 16l5 5l-5 5`)
                }),
                u(e, i)
            })
            var k = D(T)
            c(k, 17, () => p(H).moments, (e) => e.id, (e, t) => {
              var r = Ne()
              let i, o
              E((e, s) => {
                i = a(r, 0, `moment ${p(t).kind ?? ``}`, `svelte-k6whsd`, i, { future: p(t).future }),
                  n(r, `x1`, p(t).x),
                  n(r, `x2`, p(t).x),
                  n(r, `y1`, e),
                  n(r, `y2`, p(H).height),
                  o = x(r, ``, o, { opacity: s })
              }, [() => (Lt(`moments`)?.y ?? 20) + 4, () => st(p(t).level) * .9]), u(e, r)
            })
            var te = D(k)
            c(te, 17, () => p(H).bands, (e) => e.id, (e, t) => {
              var i = Pe()
              let o, s
              var c = y(i), l = f(c, !0)
              S(i),
                E(() => {
                  o = a(i, 0, `band svelte-k6whsd`, null, o, { dim: p(t).dim }), n(i, `d`, p(t).d), s = x(i, ``, s, { fill: p(t).paint }), r(l, p(t).says)
                }),
                u(e, i)
            })
            var ne = D(te)
            c(ne, 17, () => p(H).strokes, (e) => e.id, (e, t) => {
              var r = Fe()
              let i, o
              E(() => {
                i = a(r, 0, `stroke ${p(t).style ?? ``}`, `svelte-k6whsd`, i, { dim: p(t).dim, hot: p(t).hot }),
                  n(r, `d`, p(t).d),
                  o = x(r, ``, o, { stroke: p(t).paint, "stroke-width": p(t).width, opacity: p(t).fade ?? 1 })
              }), u(e, r)
            })
            var re = D(ne)
            c(re, 17, () => p(Et), l, (e, t) => {
              var r = Fe()
              let i
              E(() => {
                i = a(r, 0, `dep svelte-k6whsd`, null, i, { blocks: p(t).blocks }), n(r, `d`, p(t).d)
              }), u(e, r)
            })
            var A = D(re),
              ie = (e) => {
                var t = Ie(), r = _(t), i = D(r)
                E(() => {
                  n(r, `x1`, p(H).today),
                    n(r, `x2`, p(H).today),
                    n(r, `y2`, p(H).height),
                    n(i, `x`, p(H).today > 1156 ? p(H).today - 4 : p(H).today + 4),
                    n(i, `text-anchor`, p(H).today > 1156 ? `end` : `start`)
                }), u(e, t)
              }
            i(A, (e) => {
              p(H).today !== null && e(ie)
            })
            var ae = D(A)
            c(ae, 17, () => p(H).labels, (e) => e.id, (e, t) => {
              var i = Le()
              let o, s
              var c = f(i, !0)
              E((e) => {
                o = a(i, 0, `label ${p(t).kind ?? ``}`, `svelte-k6whsd`, o, { dim: p(t).dim }),
                  n(i, `x`, p(t).x),
                  n(i, `y`, p(t).y),
                  n(i, `text-anchor`, p(t).anchor),
                  s = x(i, ``, s, { opacity: e }),
                  r(c, p(t).text)
              }, [() => ct(p(t).level)]), u(e, i)
            })
            var j = D(ae)
            c(j, 17, () => p(H).marks, (e) => e.id, (e, t) => {
              var o = He()
              let s, c
              var l = y(o),
                d = (e) => {
                  var r = Re()
                  E((e) => n(r, `d`, e), [() => It(p(t))]), u(e, r)
                },
                m = (e) => {
                  var r = ze()
                  E(() => {
                    n(r, `x`, p(t).x - p(t).r), n(r, `y`, p(t).y - p(t).r), n(r, `width`, p(t).r * 2), n(r, `height`, p(t).r * 2)
                  }), u(e, r)
                },
                h = (e) => {
                  var r = Be()
                  E(() => {
                    n(r, `cx`, p(t).x), n(r, `cy`, p(t).y), n(r, `r`, p(t).r)
                  }), u(e, r)
                }
              i(l, (e) => {
                p(t).shape === `diamond` || p(t).shape === `triangle` ? e(d) : p(t).shape === `square` ? e(m, 1) : e(h, -1)
              })
              var g = D(l),
                _ = (e) => {
                  var i = Ve(), a = f(i, !0)
                  E(() => {
                    n(i, `x`, p(t).x), n(i, `y`, p(t).y + 3.5), r(a, p(t).count)
                  }), u(e, i)
                }
              i(g, (e) => {
                p(t).count && p(t).r >= 7 && e(_)
              }),
                S(o),
                E((e) => {
                  s = a(o, 0, `mark ${p(t).shape ?? ``} ${p(t).state ?? `` ?? ``}`, `svelte-k6whsd`, s, {
                    dim: p(t).dim,
                    hot: p(t).hot,
                    on: N.pointed === p(t).id,
                  }), c = x(o, ``, c, { opacity: e, "--p": p(t).paint })
                }, [() => st(p(t).level)]),
                u(e, o)
            }),
              S(s),
              m(s, (e) => h(K, e), () => p(K))
            var oe = D(s, 2)
            c(oe, 17, () => p(yt), (e) => e.id, (e, t) => {
              var r = Ue()
              let i
              E((e, a) => {
                n(r, `aria-hidden`, M() === `strip` ? `true` : void 0),
                  n(r, `tabindex`, e),
                  n(r, `aria-label`, a),
                  i = x(r, ``, i, {
                    "inset-inline-start": `calc(${p(t).x ?? ``} / 1200 * 100%)`,
                    "inset-block-start": `calc(${p(t).y ?? ``} / ${p(H).height ?? ``} * 100%)`,
                    "--dx": `calc(${p(t).dx ?? ``} / 1200 * 100%)`,
                    "--dy": `calc(${p(t).dy ?? ``} / ${p(H).height ?? ``} * 100%)`,
                  })
              }, [() => M() === `strip` || st(J(p(t)).level) < .5 ? -1 : 0, () => xt(p(t))]),
                w(`click`, r, (e) => {
                  e.stopPropagation()
                  let n = St(p(t), e)
                  q[p(t).id] = p(t).members.indexOf(n), N.point(n.id), Y(n.opens)
                }),
                w(`keydown`, r, (e) => Ct(e, p(t))),
                b(`pointerenter`, r, (e) => N.point(St(p(t), e).id)),
                b(`focus`, r, () => N.point(J(p(t)).id)),
                b(`blur`, r, () => N.point(null)),
                u(e, r)
            })
            var se = D(oe, 2),
              ce = (e) => {
                var t = Ge()
                let n
                var a = y(t),
                  o = (e) => {
                    var t = We(), n = f(t, !0)
                    E(() => r(n, p(U).label)), u(e, t)
                  },
                  s = O(() => p(U).label && p(H).unlabelled.has(p(U).id))
                i(a, (e) => {
                  p(s) && e(o)
                })
                var c = D(a, 2), l = f(c, !0)
                S(t),
                  E(() => {
                    n = x(t, ``, n, { left: p(Rt), top: `calc(${p(U).y / p(H).height * 100}% + var(--space-home-line))` }), r(l, p(U).says)
                  }),
                  u(e, t)
              }
            i(se, (e) => {
              p(U) && M() !== `strip` && e(ce)
            })
            var le = D(se, 2),
              ue = (e) => {
                var t = Ke()
                u(e, t)
              }
            i(le, (e) => {
              M() === `strip` && e(ue)
            }),
              S(t),
              m(t, (e) => h(wt, e), () => p(wt)),
              E(() => {
                n(t, `tabindex`, M() === `strip` ? -1 : 0),
                  o = x(t, ``, o, { "aspect-ratio": `1200 / ${p(H).height ?? ``}` }),
                  n(s, `viewBox`, `0 0 1200 ${p(H).height ?? ``}`),
                  n(s, `aria-hidden`, M() === `strip`)
              }),
              b(`wheel`, t, gt),
              w(`keydown`, t, vt),
              w(`click`, t, () => M() === `strip` && P.go(`MAP`)),
              b(`pointerleave`, t, () => N.point(null)),
              ee(t, `clientWidth`, (e) => h(R, e)),
              u(e, t)
          }
        i(g, (e) => {
          N.ready ? e(C, -1) : e(v)
        }), u(e, o)
      },
      $$slots: { default: !0 },
    })
  }
  S(Gt), S($)
  var qt = D($, 2),
    Jt = (e) => {
      var t = Xe(), i = y(t), a = y(i), o = f(a, !0), s = D(a)
      S(i)
      var d = D(i, 2)
      c(d, 21, () => N.list.entries, l, (e, t) => {
        var n = Ye(), i = y(n), a = y(i), o = f(a, !0), s = D(a), c = f(s, !0)
        S(i),
          S(n),
          E(() => {
            r(o, p(t).label), r(c, p(t).sub)
          }),
          w(`click`, i, () => Y(p(t).opens)),
          u(e, n)
      }),
        S(d),
        S(t),
        E(() => {
          n(t, `aria-label`, N.list.title), r(o, N.list.title)
        }),
        w(`click`, s, () => N.unlist()),
        u(e, t)
    }
  i(qt, (e) => {
    N.list && e(Jt)
  }),
    S(Q),
    E(() => {
      a(Q, 1, `pm ${M() ?? ``}`, `svelte-k6whsd`), Ht = x($, ``, Ht, { "--name": `${p(nt) ?? ``}px` })
    }),
    u(e, Q),
    t()
}
C([`click`, `keydown`])
export { M as default }
