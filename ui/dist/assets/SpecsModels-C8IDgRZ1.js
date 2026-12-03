import {
  $ as e,
  _t as m,
  At as t,
  at as h,
  bt as g,
  Dt as n,
  E as r,
  gt as _,
  h as v,
  ht as y,
  J as i,
  j as b,
  jt as x,
  K as a,
  M as o,
  Nt as s,
  nt as S,
  Ot as c,
  Q as l,
  rt as C,
  U as u,
  ut as w,
  vt as T,
  W as d,
  wt as E,
  X as f,
  xt as D,
  yt as O,
  Z as p,
} from "./runtime-Bi5JbOE1.js"
import { Cr as k, fi as M, Lr as A, Mn as j, p as N } from "./core-DG5PlLrL.js"
import { t as P } from "./SpecsPage-DDvt0hPm.js"
import { i as ee, r as te, t as F } from "./data-DenJGNYz.js"
import { i as I, n as ne, r as re } from "./specs.svelte-CgxfYG1g.js"
import { r as ie } from "./aut-B3_YdnDP.js"
var L = 36, R = 64, z = 24, B = 6.6, V = (e) => Math.max(56, Math.min(200, Math.round(e.length * B + 20)))
function H(e) {
  let t = e.nodes.length, n = Array(t).fill(-1), r = Array.from({ length: t }, () => [])
  for (let t of e.edges) t.from !== t.to && r[t.from].push(t.to)
  if (t === 0) return n
  n[e.initial] = 0
  let i = [e.initial]
  for (let e = 0; e < i.length; e++) {
    let t = i[e]
    for (let e of r[t]) n[e] === -1 && (n[e] = n[t] + 1, i.push(e))
  }
  let a = Math.max(0, ...n) + 1
  return n.map((e) => e === -1 ? a : e)
}
function ae(e, t) {
  let n = Math.max(-1, ...t) + 1, r = Array.from({ length: n }, () => [])
  t.forEach((e, t) => r[e].push(t))
  let i = Array.from({ length: t.length }, () => [])
  for (let t of e.edges) t.from !== t.to && (i[t.from].push(t.to), i[t.to].push(t.from))
  let a = Array(t.length).fill(0)
  r.forEach((e) => e.forEach((e, t) => a[e] = t))
  let o = (e, n) => {
      for (let o of e) {
        let e = new Map()
        for (let s of r[o]) {
          let r = i[s].filter((e) => n(t[e]))
          e.set(s, r.length ? r.reduce((e, t) => e + a[t], 0) / r.length : a[s])
        }
        r[o].sort((t, n) => e.get(t) - e.get(n) || t - n), r[o].forEach((e, t) => a[e] = t)
      }
    },
    s = r.map((e, t) => t)
  for (let e = 0; e < 4; e++) o(s.slice(1), (e) => e >= 0), o([...s].reverse(), (e) => e >= 0)
  return r
}
function U(e) {
  let t = ae(e, H(e)),
    n = e.nodes.map((e) => V(e.label)),
    r = t.map((e) => e.reduce((e, t) => e + n[t] + L + 40, -36)),
    i = Math.max(120, ...r) + 48,
    a = Array(e.nodes.length)
  t.forEach((t, o) => {
    let s = z + (i - 48 - r[o]) / 2
    for (let r of t) a[r] = { id: r, x: s, y: z + o * 94, w: n[r], h: 30, layer: o, label: e.nodes[r].label }, s += n[r] + L + 40
  })
  let o = new Map()
  e.edges.forEach((e, t) => {
    let n = `${e.from}>${e.to}`, r = o.get(n) ?? o.set(n, { from: e.from, to: e.to, labels: [], edges: [] }).get(n)
    r.labels.includes(e.label) || r.labels.push(e.label), r.edges.push(t)
  })
  let s = [...o.values()].map((e) => {
      let t = a[e.from], n = a[e.to]
      if (e.from === e.to) {
        let n = t.x + t.w, r = t.y + t.h / 2
        return { ...e, loop: !0, path: `M ${n} ${r - 7} C ${n + 30} ${r - 22}, ${n + 30} ${r + 22}, ${n} ${r + 7}`, lx: n + 26, ly: r + 4 }
      }
      let r = t.x + t.w / 2, i = n.x + n.w / 2, s = o.has(`${e.to}>${e.from}`)
      if (n.layer > t.layer) {
        let [a, o, c, l] = [r + (s ? 6 : 0), t.y + t.h, i + (s ? 6 : 0), n.y], u = (o + l) / 2
        return { ...e, loop: !1, path: `M ${a} ${o} C ${a} ${u}, ${c} ${u}, ${c} ${l}`, lx: a * .3 + c * .7 + 4, ly: o * .35 + l * .65 }
      }
      if (n.layer < t.layer) {
        let [a, o, c, l] = [r - (s ? 6 : 0), t.y, i - (s ? 6 : 0), n.y + n.h],
          u = Math.min(80, 24 + 12 * (t.layer - n.layer)),
          d = a <= c ? -1 : 1,
          f = (a + c) / 2 + d * u
        return { ...e, loop: !1, path: `M ${a} ${o} C ${f} ${o - R / 2}, ${f} ${l + R / 2}, ${c} ${l}`, lx: f, ly: (o + l) / 2 }
      }
      let c = r < i ? -1 : 1, l = c < 0 ? t.y : t.y + t.h, u = c * Math.min(48, 18 + Math.abs(i - r) / 6)
      return { ...e, loop: !1, path: `M ${r} ${l} C ${r} ${l + u}, ${i} ${l + u}, ${i} ${l}`, lx: (r + i) / 2, ly: l + u * .8 }
    }),
    c = 48 + t.length * 30 + Math.max(0, t.length - 1) * R
  return { nodes: a, edges: s, width: i + 60, height: c }
}
var W = e(`<text class="lab step svelte-1dkfh5o" role="button" tabindex="-1"> <title> </title></text>`),
  G = e(`<text class="lab svelte-1dkfh5o"> <title> </title></text>`),
  K = e(`<g><path class="svelte-1dkfh5o"><title> </title></path><!></g>`),
  q = e(`<path class="entry svelte-1dkfh5o" marker-end="url(#arr)"></path><rect rx="8" class="outer svelte-1dkfh5o"></rect>`, 1),
  J = e(`<g><!><rect rx="6" class="svelte-1dkfh5o"></rect><text text-anchor="middle" class="svelte-1dkfh5o"> </text><title> </title></g>`),
  Y = l(
    `<div class="drawing svelte-1dkfh5o" role="group"><svg role="img" class="svelte-1dkfh5o"><defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="head" d="M0,0 L10,5 L0,10 z"></path></marker><marker id="arr-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="head on" d="M0,0 L10,5 L0,10 z"></path></marker></defs><!><!></svg></div>`,
  )
function oe(e, t) {
  c(t, !0)
  let s = v(t, `current`, 3, null),
    l = v(t, `enabled`, 19, () => []),
    d = v(t, `taken`, 19, () => []),
    p = E(() => U({ nodes: t.nodes, edges: t.edges, initial: t.initial })),
    g = E(() => new Set(l())),
    S = E(() => new Set(d())),
    D = (e) => {
      let t = e.join(`, `)
      return t.length > 34 ? `${t.slice(0, 32)}…` : t
    },
    O = (e) =>
      e.map((e) => {
        let n = t.notes?.(e.replace(/\(.*$/, ``))
        return n ? `${e}: ${n}` : e
      }).join(`
`)
  var k = Y(), A = y(k)
  let j
  var M = T(y(A))
  u(M, 17, () => h(p).edges, (e) => `${e.from}>${e.to}`, (e, n) => {
    let c = E(() => s() !== null && h(n).from === s() && h(n).edges.some((e) => h(g).has(e))), l = E(() => h(n).edges.some((e) => h(S).has(e)))
    var u = K()
    let d
    var p = y(u), _ = y(p), v = m(_, !0)
    x(p)
    var b = T(p),
      k = (e) => {
        var a = W(), o = y(a, !0), s = T(o), c = m(s, !0)
        x(a),
          w((e, t) => {
            r(a, `x`, h(n).lx), r(a, `y`, h(n).ly), i(o, e), i(c, t)
          }, [() => D(h(n).labels), () => O(h(n).labels)]),
          C(`click`, a, () => t.onstep?.(h(n).edges.find((e) => h(g).has(e)))),
          f(e, a)
      },
      A = (e) => {
        var t = G(), a = y(t, !0), o = T(a), s = m(o, !0)
        x(t),
          w((e, o) => {
            r(t, `x`, h(n).lx), r(t, `y`, h(n).ly), i(a, e), i(s, o)
          }, [() => D(h(n).labels), () => O(h(n).labels)]),
          f(e, t)
      }
    a(b, (e) => {
      h(c) && t.onstep ? e(k) : e(A, -1)
    }),
      x(u),
      w((e) => {
        d = o(u, 0, `edge svelte-1dkfh5o`, null, d, { live: h(c), was: h(l) }),
          r(p, `d`, h(n).path),
          r(p, `marker-end`, h(c) ? `url(#arr-on)` : `url(#arr)`),
          i(v, e)
      }, [() => O(h(n).labels)]),
      f(e, u)
  })
  var N = T(M)
  u(N, 17, () => h(p).nodes, (e) => e.id, (e, n) => {
    var c = J()
    let l
    var u = y(c),
      d = (e) => {
        var t = q(), i = _(t), a = T(i)
        w(() => {
          r(i, `d`, `M ${h(n).x - 22} ${h(n).y + 15} L ${h(n).x - 3} ${h(n).y + 15}`),
            r(a, `x`, h(n).x - 3),
            r(a, `y`, h(n).y - 3),
            r(a, `width`, h(n).w + 6),
            r(a, `height`, h(n).h + 6)
        }), f(e, t)
      }
    a(u, (e) => {
      h(n).id === t.initial && e(d)
    })
    var p = T(u), g = T(p), v = m(g, !0), b = T(g), S = m(b)
    x(c),
      w((e) => {
        l = o(c, 0, `state svelte-1dkfh5o`, null, l, { here: h(n).id === s(), start: h(n).id === t.initial }),
          r(p, `x`, h(n).x),
          r(p, `y`, h(n).y),
          r(p, `width`, h(n).w),
          r(p, `height`, h(n).h),
          r(g, `x`, h(n).x + h(n).w / 2),
          r(g, `y`, h(n).y + h(n).h / 2 + 4),
          i(v, e),
          i(
            S,
            `${t.nodes[h(n).id]?.title ?? h(n).label ?? ``}${h(n).id === t.initial ? ` (the initial state)` : ``}${
              h(n).id === s() ? ` (the state the walk is in)` : ``
            }`,
          )
      }, [() => h(n).label.length > 30 ? `${h(n).label.slice(0, 28)}…` : h(n).label]),
      f(e, c)
  }),
    x(A),
    x(k),
    w(() => {
      r(k, `aria-label`, t.label),
        r(A, `viewBox`, `0 0 ${h(p).width} ${h(p).height}`),
        r(A, `aria-label`, t.label),
        j = b(A, ``, j, { width: `calc(${h(p).width ?? ``}px * var(--text-scale, 1))`, height: `calc(${h(p).height ?? ``}px * var(--text-scale, 1))` })
    }),
    f(e, k),
    n()
}
S([`click`])
var se = l(`<p class="muted svelte-4ipe5d" role="alert"> </p>`),
  X = l(`<p class="muted svelte-4ipe5d" aria-live="polite">Reading the models…</p>`),
  ce = l(
    `<span class="sep svelte-4ipe5d" aria-hidden="true">·</span> <span class="bad svelte-4ipe5d"><strong> </strong> with a property that does not hold</span>`,
    1,
  ),
  le = l(`<span class="sep svelte-4ipe5d" aria-hidden="true">·</span> <span><strong> </strong> not checked yet</span>`, 1),
  ue = l(`<span class="sep svelte-4ipe5d" aria-hidden="true">·</span> <span><strong> </strong> with no property yet</span>`, 1),
  de = l(`<p class="muted svelte-4ipe5d">Open a model to see its state machine, its refinement and its sources.</p>`),
  fe = l(`<p class="purpose svelte-4ipe5d"> </p>`),
  pe = l(`<p class="muted small svelte-4ipe5d"> </p>`),
  me = l(`<p class="muted small svelte-4ipe5d">No run on this model recorded the size of its state space.</p>`),
  Z = l(`<button type="button" class="svelte-4ipe5d"> </button>`),
  he = l(`<p class="muted svelte-4ipe5d">Exploring the machine…</p>`),
  ge = l(`<p class="muted svelte-4ipe5d"> </p>`),
  _e = l(`<button type="button" class="svelte-4ipe5d">Whole</button>`),
  ve = l(`<figure class="svelte-4ipe5d"><figcaption class="svelte-4ipe5d"> </figcaption> <!></figure>`),
  ye = l(`<div class="components svelte-4ipe5d"></div>`),
  be = l(`<button type="button" class="step svelte-4ipe5d"> </button>`),
  xe = l(`<span class="muted svelte-4ipe5d">No step can be taken here.</span>`),
  Se = l(`<li> </li>`),
  Ce = l(`<p class="small svelte-4ipe5d"><strong>Played:</strong> </p> <ol class="trail svelte-4ipe5d"></ol>`, 1),
  we = l(`<ol class="trail svelte-4ipe5d" aria-label="Steps taken"></ol>`),
  Te = l(
    `<section class="walk" aria-label="Walk the machine"><p class="now">Now: <strong> </strong></p> <div class="steps svelte-4ipe5d"></div> <div class="steps svelte-4ipe5d"><button type="button" class="ghost svelte-4ipe5d">Back</button> <button type="button" class="ghost svelte-4ipe5d">Reset</button></div> <!> <!></section>`,
  ),
  Ee = l(`<dt class="svelte-4ipe5d"> </dt> <dd class="svelte-4ipe5d"> </dd>`, 1),
  De = l(`<section aria-label="What each action does"><h4 class="svelte-4ipe5d">Actions</h4> <dl class="notes svelte-4ipe5d"></dl></section>`),
  Oe = l(
    `<p class="muted small svelte-4ipe5d"> </p> <div class="modes svelte-4ipe5d" role="group" aria-label="How to draw it"><!> <!> <button type="button" class="svelte-4ipe5d">Components</button></div> <!> <!> <!>`,
    1,
  ),
  ke = l(`<p class="muted svelte-4ipe5d">No refinement is recorded for this model.</p>`),
  Ae = l(`<em class="muted svelte-4ipe5d">(generated: no refinement records this pair)</em>`),
  je = l(`<li class="link svelte-4ipe5d"><p class="sentence svelte-4ipe5d"> <!></p> <p class="small muted svelte-4ipe5d"> <span> </span>.</p></li>`),
  Me = l(`<span class="small muted svelte-4ipe5d"> </span>`),
  Ne = l(`<button type="button" class="ghost svelte-4ipe5d">Read it</button>`),
  Pe = l(`<!> <li class="rung svelte-4ipe5d"><strong> </strong> <!> <!></li>`, 1),
  Fe = l(`<ol class="ladder svelte-4ipe5d"></ol>`),
  Ie = l(`<p class="muted svelte-4ipe5d">Reading…</p>`),
  Le = l(`<em class="svelte-4ipe5d"> </em>`),
  Re = l(`<span class="svelte-4ipe5d"> </span><!> `, 1),
  ze = l(`<pre class="source svelte-4ipe5d"></pre>`),
  Be = l(`<div class="files svelte-4ipe5d" role="group" aria-label="Files"></div> <!>`, 1),
  Ve = l(
    `<section aria-label="Its properties"><h4 class="svelte-4ipe5d">Properties checked on it</h4> <div class="props svelte-4ipe5d" data-part="properties"><!></div></section>`,
  ),
  He = l(
    `<header class="dhead svelte-4ipe5d"><h3 class="svelte-4ipe5d"> </h3> <button type="button" class="ghost svelte-4ipe5d" aria-label="Close the model">Close</button></header> <!> <!> <nav class="panes svelte-4ipe5d" aria-label="Model views"></nav> <!> <!>`,
    1,
  ),
  Ue = l(
    `<div class="headline svelte-4ipe5d" data-part="headline"><p class="answer svelte-4ipe5d"><span class="first svelte-4ipe5d"><strong> </strong> </span> <!> <!> <!></p> <p class="purpose svelte-4ipe5d">A model is a small state machine of how one part of the project behaves; a model checker proves its properties on every order of events. Open one to see its drawing, its properties and its sources.</p></div> <div class="room svelte-4ipe5d"><div class="wrap svelte-4ipe5d"><div class="list-pane"><!></div> <div class="detail svelte-4ipe5d" aria-live="polite"><!></div></div></div>`,
    1,
  ),
  Q = l(`<div class="specs-models"><!></div>`)
function We(e, l) {
  c(l, !0), v(l, `date`, 19, () => j(new Date().toISOString().slice(0, 10)))
  let { specsModels: b } = M(),
    S = E(() => b.data.models.view),
    L = E(() => b.view.areas),
    R = E(() => b.view.area),
    z = E(() => b.view.explored),
    B = E(() => b.view.drawn),
    V = E(() => b.view.drawMode),
    H = E(() => b.view.comments),
    ae = E(() => (h(S).data?.areas ?? []).length),
    U = E(() => {
      let e = new Map()
      for (let t of b.data.properties.view.data?.properties ?? []) {
        let n = e.get(t.area ?? ``) ?? { holds: 0, not: 0, never: 0 }
        t.last ? t.last.verdict === `holds` ? n.holds++ : n.not++ : n.never++, e.set(t.area ?? ``, n)
      }
      return e
    }),
    W = (e, t) => {
      let n = h(U).get(e)
      return t
        ? n
          ? n.not
            ? { text: `${n.not} of ${t} ${t === 1 ? `property does` : `properties do`} not hold`, bad: !0 }
            : n.never
            ? { text: n.holds ? `${n.holds} of ${t} hold, ${n.never} never checked` : `${t} ${t === 1 ? `property` : `properties`}, never checked`, bad: !1 }
            : { text: t === 1 ? `its property holds` : `all ${t} properties hold`, bad: !1 }
          : { text: `${t} ${t === 1 ? `property` : `properties`}`, bad: !1 }
        : { text: `no property yet`, bad: !1 }
    },
    G = E(() => {
      let e = 0, t = 0, n = 0, r = 0
      for (let i of h(S).data?.areas ?? []) {
        e++
        let a = h(U).get(i.path)
        i.properties ? a?.not ? t++ : (!a || a.never) && r++ : n++
      }
      return { all: e, not: t, none: n, never: r, ok: e - t - n - r }
    }),
    K = E(() => b.view.file ?? h(R)?.main ?? h(R)?.files[0]?.path ?? null),
    q = E(() => h(K) ? b.data.file(h(K)) : null),
    J = (e) => e.split(/\n\s*\n/).map((e) => e.replace(/\s*\n\s*/g, ` `).trim()),
    Y = D(O(A)),
    We = D(O(A)),
    Ge = (e) => e.last ? e.last.verdict === `holds` ? `holds` : `fails` : `not run`,
    Ke = {
      key: (e) => e.ref,
      columns: [{ id: `says`, label: `Property`, value: (e) => e.says ?? e.title, width: `grow`, column: !0 }, {
        id: `standing`,
        label: `Standing`,
        value: Ge,
        width: `narrow`,
      }],
      facets: [{ id: `standing`, label: `Standing`, values: (e) => [Ge(e)], order: [`holds`, `fails`, `not run`] }],
    },
    qe = {
      key: (e) => e.path,
      columns: [{ id: `name`, label: `Model`, value: (e) => e.name, width: `grow`, column: !0 }, {
        id: `proven`,
        label: `Proven`,
        value: (e) => W(e.path, e.properties).text,
        width: `fit`,
        column: !0,
      }, {
        id: `states`,
        label: `States`,
        value: (e) => F(e)?.states ?? null,
        text: (e) => F(e)?.states === void 0 ? `` : `${F(e).states} states`,
        width: `narrow`,
        descFirst: !0,
      }, { id: `says`, label: `What it is for`, value: (e) => Je(e.says), width: `fit`, optional: !0 }],
    },
    Je = (e) => {
      let t = J(e)[0] ?? ``, n = t.search(/[.](\s|$)/)
      return n > 0 ? t.slice(0, n + 1) : t
    },
    $ = (e) => h(H).get(e) ?? h(H).get(`c_${e}`),
    Ye = E(() => h(B) ? [...new Set(h(B).edges.map((e) => e.name))].sort() : []),
    Xe = E(() =>
      h(z).lts
        ? h(V) === `whole`
          ? `Drawn whole: ${h(z).lts.states.length} states, ${h(z).lts.edges.length} steps, the machine the UI runs, explored here from its start.`
          : h(V) === `minimised`
          ? `Drawn after minimising: ${h(z).lts.states.length} states merged into ${
            h(z).min.lts.states.length
          } that behave alike (strong bisimulation, every action visible).`
          : `Too large to draw whole (${h(z).lts.truncated ? `more than ${h(z).lts.states.length}` : h(z).lts.states.length} states${
            h(z).min && !h(z).lts.truncated ? `, ${h(z).min.lts.states.length} after minimising` : ``
          }): drawn as its components, the machine seen through each of its variables, with their sizes. Stepping still walks the whole machine.`
        : ``
    )
  {
    let n = E(() => h(S).phase === `LOADING`)
    P(e, {
      at: `SPECS_MODELS`,
      get busy() {
        return h(n)
      },
      children: (e, n) => {
        var c = Q(),
          l = y(c),
          v = (e) => {
            var t = se(), n = m(t)
            w(() => i(n, `The models could not be read: ${h(S).error ?? ``}`)), f(e, t)
          },
          D = (e) => {
            var t = X()
            f(e, t)
          },
          O = (e) => {
            var n = Ue(), c = _(n), l = y(c), v = y(l), S = y(v), D = m(S, !0), O = T(S)
            x(v)
            var A = T(v, 2),
              j = (e) => {
                var n = ce(), r = T(_(n), 2), a = y(r), o = m(a, !0)
                t(), x(r), w(() => i(o, h(G).not)), f(e, n)
              }
            a(A, (e) => {
              h(G).not && e(j)
            })
            var M = T(A, 2),
              P = (e) => {
                var n = le(), r = T(_(n), 2), a = y(r), o = m(a, !0)
                t(), x(r), w(() => i(o, h(G).never)), f(e, n)
              }
            a(M, (e) => {
              h(G).never && e(P)
            })
            var F = T(M, 2),
              H = (e) => {
                var n = ue(), r = T(_(n), 2), a = y(r), o = m(a, !0)
                t(), x(r), w(() => i(o, h(G).none)), f(e, n)
              }
            a(F, (e) => {
              h(G).none && e(H)
            }),
              x(l),
              t(2),
              x(c)
            var U = T(c, 2), X = y(U), Q = y(X), Ge = y(Q)
            {
              let e = E(() => b.view.open || null)
              N(Ge, {
                quiet: !0,
                slice: `models`,
                get items() {
                  return h(L)
                },
                get spec() {
                  return qe
                },
                label: `The models, by folder`,
                get open() {
                  return h(e)
                },
                onopen: (e) => e !== b.view.open && b.openModel(e),
                mark: (e) => W(e.path, e.properties).bad ? `silent` : `quiet`,
                nothing: `No model matches`,
                get view() {
                  return h(Y)
                },
                set view(e) {
                  g(Y, e, !0)
                },
              })
            }
            x(Q)
            var Je = T(Q, 2),
              Ze = y(Je),
              Qe = (e) => {
                var t = de()
                f(e, t)
              },
              $e = (e) => {
                var n = He(), c = _(n), l = y(c), v = m(l, !0), S = T(l, 2)
                x(c)
                var D = T(c, 2)
                u(D, 17, () => J(h(R).says || `Its opening comment says nothing yet.`), d, (e, t) => {
                  var n = fe(), r = m(n, !0)
                  w(() => i(r, h(t))), f(e, n)
                })
                var O = T(D, 2)
                u(O, 17, () => h(R).sizes, (e) => e.model, (e, t) => {
                  var n = pe(), r = m(n)
                  w((e, t, n) => i(r, `${e ?? ``}: ${t ?? ``}, as the run of ${n ?? ``} recorded.`), [
                    () => h(t).model.split(`/`).slice(-1)[0],
                    () => te(h(t)),
                    () => ee(h(t).at),
                  ]), f(e, n)
                }, (e) => {
                  var t = me()
                  f(e, t)
                })
                var A = T(O, 2)
                u(A, 20, () => [[`drawing`, `State machine`], [`ladder`, `Refinement`], [`source`, `Source`]], ([e, t]) => e, (e, t) => {
                  var n = E(() => s(t, 2))
                  let a = () => h(n)[0], o = () => h(n)[1]
                  var c = Z(), l = m(c, !0)
                  w(() => {
                    r(c, `aria-pressed`, b.view.pane === a()), i(l, o())
                  }),
                    C(`click`, c, () => b.showPane(a())),
                    f(e, c)
                }), x(A)
                var j = T(A, 2),
                  M = (e) => {
                    var t = p(),
                      n = _(t),
                      s = (e) => {
                        var t = he()
                        f(e, t)
                      },
                      c = (e) => {
                        var t = ge(), n = m(t, !0)
                        w(() => i(n, h(z).why)), f(e, t)
                      },
                      l = (e) => {
                        var t = Oe(),
                          n = _(t),
                          s = m(n),
                          c = T(n, 2),
                          l = y(c),
                          p = (e) => {
                            var t = _e()
                            w(() => r(t, `aria-pressed`, h(V) === `whole`)), C(`click`, t, () => b.drawAs(`whole`)), f(e, t)
                          }
                        a(l, (e) => {
                          h(z).lts.states.length <= 60 && !h(z).lts.truncated && e(p)
                        })
                        var g = T(l, 2),
                          v = (e) => {
                            var t = Z(), n = m(t)
                            w(() => {
                              r(t, `aria-pressed`, h(V) === `minimised`), i(n, `Minimised (${h(z).min.lts.states.length ?? ``})`)
                            }),
                              C(`click`, t, () => b.drawAs(`minimised`)),
                              f(e, t)
                          }
                        a(g, (e) => {
                          h(z).min && h(z).min.lts.states.length < h(z).lts.states.length && e(v)
                        })
                        var S = T(g, 2)
                        x(c)
                        var D = T(c, 2),
                          O = (e) => {
                            {
                              let t = E(() => `The state machine of ${h(R).name}`),
                                n = E(() =>
                                  h(B).states.map((e, t) => ({
                                    label: I(e),
                                    title: h(V) === `minimised` ? `${h(z).min.blocks[t].length} states alike: ${I(e)}` : I(e),
                                  }))
                                ),
                                r = E(() => b.view.walk?.at ?? null),
                                i = E(() => b.view.walk?.trail.map((e) => e.edge) ?? [])
                              oe(e, {
                                get label() {
                                  return h(t)
                                },
                                get nodes() {
                                  return h(n)
                                },
                                get edges() {
                                  return h(B).edges
                                },
                                get initial() {
                                  return h(B).initial
                                },
                                get current() {
                                  return h(r)
                                },
                                get enabled() {
                                  return b.view.enabled
                                },
                                get taken() {
                                  return h(i)
                                },
                                notes: $,
                                onstep: (e) => b.step(e),
                              })
                            }
                          },
                          k = (e) => {
                            var t = ye()
                            u(t, 21, () => h(z).components, (e) => e.variable, (e, t) => {
                              let n = E(() => b.view.walk ? h(t).values.indexOf(String(h(B).states[b.view.walk.at][h(t).variable])) : -1)
                              var r = ve(), a = y(r), o = m(a), s = T(a, 2)
                              {
                                let e = E(() => `The machine seen through ${h(t).variable}`),
                                  r = E(() => h(t).values.map((e) => ({ label: e.toLowerCase().replace(/_/g, ` `) })))
                                oe(s, {
                                  get label() {
                                    return h(e)
                                  },
                                  get nodes() {
                                    return h(r)
                                  },
                                  get edges() {
                                    return h(t).edges
                                  },
                                  initial: 0,
                                  get current() {
                                    return h(n)
                                  },
                                  notes: $,
                                })
                              }
                              x(r), w(() => i(o, `${h(t).variable ?? ``}: ${h(t).values.length ?? ``} values, ${h(t).edges.length ?? ``} arrows`)), f(e, r)
                            }),
                              x(t),
                              f(e, t)
                          }
                        a(D, (e) => {
                          h(B) && h(V) !== `components` ? e(O) : h(B) && e(k, 1)
                        })
                        var A = T(D, 2),
                          j = (e) => {
                            var t = Te(), n = y(t), s = T(y(n)), c = m(s, !0)
                            x(n)
                            var l = T(n, 2)
                            u(l, 20, () => b.view.enabled, (e) => e, (e, t) => {
                              let n = E(() => h(B).edges[t])
                              var a = be(), o = m(a)
                              w((e, t) => {
                                r(a, `title`, e), i(o, `${t ?? ``}${h(n).kind === `output` ? ` (output)` : ``}`)
                              }, [() => $(h(n).name) ?? `${h(n).kind === `input` ? `an input` : `an output`}`, () => h(n).label.replace(/_/g, ` `)]),
                                C(`click`, a, () => b.step(t)),
                                f(e, a)
                            }, (e) => {
                              var t = xe()
                              f(e, t)
                            }), x(l)
                            var p = T(l, 2), g = y(p), v = T(g, 2)
                            x(p)
                            var S = T(p, 2),
                              D = (e) => {
                                var t = Ce(), n = _(t), r = T(y(n))
                                x(n)
                                var a = T(n, 2)
                                u(a, 21, () => b.view.trace.played, d, (e, t) => {
                                  var n = Se()
                                  let r
                                  var a = m(n)
                                  w((e) => {
                                    r = o(n, 1, `svelte-4ipe5d`, null, r, { missed: h(t).edge === null }),
                                      i(a, `${e ?? ``}${h(t).edge === null ? `: a step of the environment, not of this machine` : ``}`)
                                  }, [() => ie(h(t).step)]), f(e, n)
                                }),
                                  x(a),
                                  w(() => i(r, ` ${b.view.trace.title ?? ``}`)),
                                  f(e, t)
                              }
                            a(S, (e) => {
                              b.view.trace && e(D)
                            })
                            var O = T(S, 2),
                              k = (e) => {
                                var t = we()
                                u(t, 21, () => re(h(B), b.view.walk), d, (e, t) => {
                                  var n = Se(), r = m(n, !0)
                                  w((e) => i(r, e), [() => h(t).replace(/^\d+\. /, ``)]), f(e, n)
                                }),
                                  x(t),
                                  f(e, t)
                              }
                            a(O, (e) => {
                              b.view.walk.trail.length && e(k)
                            }),
                              x(t),
                              w((e) => {
                                i(c, e), g.disabled = !b.view.walk.trail.length
                              }, [() => I(h(B).states[b.view.walk.at])]),
                              C(`click`, g, () => b.back()),
                              C(`click`, v, () => b.reset()),
                              f(e, t)
                          }
                        a(A, (e) => {
                          h(B) && b.view.walk && e(j)
                        })
                        var M = T(A, 2),
                          N = (e) => {
                            var t = De(), n = T(y(t), 2)
                            u(n, 20, () => h(Ye), (e) => e, (e, t) => {
                              var n = Ee(), r = _(n), a = m(r, !0), o = T(r, 2), s = m(o, !0)
                              w((e, t) => {
                                i(a, e), i(s, t)
                              }, [() => t.replace(/_/g, ` `), () => $(t) ?? `no comment in the source`]), f(e, n)
                            }),
                              x(n),
                              x(t),
                              f(e, t)
                          }
                        a(M, (e) => {
                          h(Ye).length && e(N)
                        }),
                          w((e) => {
                            i(s, `${h(Xe) ?? ``}${e ?? ``}`), r(S, `aria-pressed`, h(V) === `components`)
                          }, [() => h(z).lts.skipped.length ? ` Left out: ${h(z).lts.skipped.join(`, `)}, whose arguments cannot be enumerated.` : ``]),
                          C(`click`, S, () => b.drawAs(`components`)),
                          f(e, t)
                      }
                    a(n, (e) => {
                      h(z).phase === `LOADING` ? e(s) : h(z).lts ? e(l, -1) : e(c, 1)
                    }), f(e, t)
                  },
                  P = (e) => {
                    let n = E(() => b.view.ladder)
                    var r = p(),
                      s = _(r),
                      c = (e) => {
                        var t = ke()
                        f(e, t)
                      },
                      l = (e) => {
                        var r = Fe()
                        u(r, 23, () => h(n), (e) => e.file, (e, n, r) => {
                          var s = Pe(),
                            c = _(s),
                            l = (e) => {
                              var r = je(),
                                s = y(r),
                                c = y(s, !0),
                                l = T(c),
                                u = (e) => {
                                  var t = Ae()
                                  f(e, t)
                                }
                              a(l, (e) => {
                                h(n).link.generated && e(u)
                              }), x(s)
                              var d = T(s, 2), p = y(d), g = T(p)
                              let _
                              var v = m(g, !0)
                              t(),
                                x(d),
                                x(r),
                                w((e, t) => {
                                  i(c, h(n).link.sentence),
                                    i(p, `Relation: ${h(n).link.relation ?? ``}.${e ?? ``}${t ?? ``} Last result: `),
                                    _ = o(g, 1, `svelte-4ipe5d`, null, _, { ok: h(n).link.ok === !0, bad: h(n).link.ok === !1 }),
                                    i(v, h(n).link.result)
                                }, [
                                  () => h(n).link.hidden?.length ? ` Hidden: ${h(n).link.hidden.join(`, `)}.` : ``,
                                  () =>
                                    h(n).link.renamed && Object.keys(h(n).link.renamed).length
                                      ? ` Renamed: ${Object.entries(h(n).link.renamed).map(([e, t]) => `${e} as ${t}`).join(`, `)}.`
                                      : ``,
                                ]),
                                f(e, r)
                            }
                          a(c, (e) => {
                            h(n).link && e(l)
                          })
                          var u = T(c, 2),
                            d = y(u),
                            p = m(d),
                            g = T(d),
                            v = T(g),
                            S = (e) => {
                              var t = Me(), r = m(t, !0)
                              w((e) => i(r, e), [() => h(n).size ? ` · ${te(h(n).size)}` : ` · size not recorded`]), f(e, t)
                            }
                          a(v, (e) => {
                            h(n).name !== `The code` && e(S)
                          })
                          var D = T(v, 2),
                            O = (e) => {
                              var t = Ne()
                              C(`click`, t, () => b.showFile(h(n).file)), f(e, t)
                            },
                            k = E(() => h(R).files.some((e) => e.path === h(n).file))
                          a(D, (e) => {
                            h(k) && e(O)
                          }),
                            x(u),
                            w(() => {
                              i(p, `${h(r) + 1}. ${h(n).name ?? ``}`), i(g, `: ${h(n).what ?? ``} `)
                            }),
                            f(e, s)
                        }),
                          x(r),
                          f(e, r)
                      }
                    a(s, (e) => {
                      h(n).length ? e(l, -1) : e(c)
                    }), f(e, r)
                  },
                  F = (e) => {
                    var t = Be(), n = _(t)
                    u(n, 21, () => h(R).files, (e) => e.path, (e, t) => {
                      var n = Z(), a = m(n, !0)
                      w((e) => {
                        r(n, `aria-pressed`, h(t).path === h(K)), r(n, `title`, `${h(t).role}, ${h(t).bytes} bytes`), i(a, e)
                      }, [() => h(t).path.slice(h(R).path.length + 1)]),
                        C(`click`, n, () => b.showFile(h(t).path)),
                        f(e, n)
                    }), x(n)
                    var o = T(n, 2),
                      s = (e) => {
                        var t = Ie()
                        f(e, t)
                      },
                      c = (e) => {
                        var t = se(), n = m(t)
                        w(() => i(n, `It could not be read: ${h(q).error ?? ``}`)), f(e, t)
                      },
                      l = (e) => {
                        var t = ze()
                        u(t, 21, () => h(q).text.split(/\r?\n/), d, (e, t) => {
                          let n = E(() => ne(h(t)))
                          var r = Re(),
                            o = _(r),
                            s = m(o, !0),
                            c = T(o),
                            l = (e) => {
                              var t = Le(), r = m(t, !0)
                              w(() => i(r, h(n).comment)), f(e, t)
                            }
                          a(c, (e) => {
                            h(n).comment && e(l)
                          })
                          var u = T(c, 1, !0)
                          u.nodeValue = `
`,
                            w(() => i(s, h(n).code)),
                            f(e, r)
                        }),
                          x(t),
                          f(e, t)
                      }
                    a(o, (e) => {
                      h(q)?.phase === `LOADING` ? e(s) : h(q)?.phase === `FAILED` ? e(c, 1) : h(q) && e(l, 2)
                    }), f(e, t)
                  }
                a(j, (e) => {
                  b.view.pane === `drawing` ? e(M) : b.view.pane === `ladder` ? e(P, 1) : e(F, -1)
                })
                var L = T(j, 2),
                  H = (e) => {
                    var t = Ve(), n = T(y(t), 2), r = y(n)
                    {
                      let e = E(() => h(R)?.name ?? `the model`)
                      N(r, {
                        quiet: !0,
                        compact: !0,
                        get items() {
                          return b.view.properties
                        },
                        get spec() {
                          return Ke
                        },
                        get label() {
                          return `Properties checked on ${h(e) ?? ``}`
                        },
                        onopen: (e) => k(e, b.view.properties.map((e) => e.ref)),
                        get view() {
                          return h(We)
                        },
                        set view(e) {
                          g(We, e, !0)
                        },
                      })
                    }
                    x(n), x(t), f(e, t)
                  }
                a(L, (e) => {
                  b.view.properties.length && e(H)
                }),
                  w(() => i(v, h(R).name)),
                  C(`click`, S, () => b.close()),
                  f(e, n)
              }
            a(Ze, (e) => {
              h(R) ? e($e, -1) : e(Qe)
            }),
              x(Je),
              x(X),
              x(U),
              w(() => {
                i(D, h(G).ok), i(O, ` of ${h(ae) ?? ``} models proven`)
              }),
              f(e, n)
          }
        a(l, (e) => {
          h(S).phase === `FAILED` && !h(S).data ? e(v) : h(S).data ? e(O, -1) : e(D, 1)
        }),
          x(c),
          f(e, c)
      },
      $$slots: { default: !0 },
    })
  }
  n()
}
S([`click`])
export { We as default }
