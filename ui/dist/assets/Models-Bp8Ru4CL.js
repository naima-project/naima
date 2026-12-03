import {
  $ as e,
  _ as S,
  _t as C,
  a as w,
  At as t,
  at as T,
  B as n,
  b as E,
  bt as D,
  Dt as r,
  dt as O,
  E as i,
  et as k,
  ft as A,
  G as a,
  g as j,
  gt as M,
  h as N,
  ht as P,
  i as ee,
  it as F,
  J as o,
  j as I,
  jt as L,
  K as s,
  l as R,
  M as c,
  m as z,
  Mt as l,
  mt as te,
  Nt as u,
  nt as B,
  Ot as d,
  ot as V,
  p as H,
  Q as f,
  rt as U,
  S as p,
  s as ne,
  St as m,
  st as re,
  T as h,
  Tt as g,
  tt as ie,
  U as _,
  ut as W,
  V as v,
  vt as G,
  W as y,
  wt as K,
  X as b,
  x as ae,
  xt as q,
  yt as J,
  Z as x,
} from "./runtime-Bi5JbOE1.js"
import { f as Y, fi as ce, l as le, Lr as oe, p as X, qr as ue, Tr as se, v as de } from "./core-DG5PlLrL.js"
import { t as fe } from "./Segmented-OIqLjJzs.js"
import { t as pe } from "./plus-DHW3Ubw2.js"
import { n as me, t as he } from "./uitab-CP0tGknQ.js"
import { n as ge, t as _e } from "./minimize-2-DVpXSlIp.js"
import { t as Z } from "./cog-DT6o5WO_.js"
import { t as ve } from "./linked-view-DMsSTuPa.js"
import { t as ye } from "./play-CtxJuYZ5.js"
import { a as be, c as Q, l as xe, o as Se, r as Ce } from "./stepper-C78DITLX.js"
import { t as we } from "./construction-3EOWolmV.js"
var Te = {
    sections: [`sort`, `cons`, `map`, `var`, `eqn`, `act`, `proc`, `init`, `glob`, `pbes`, `form`],
    operators: [`sum`, `allow`, `block`, `hide`, `rename`, `comm`, `delta`, `tau`, `dist`],
    data: [`struct`, `whr`, `end`, `lambda`, `forall`, `exists`, `if`, `div`, `mod`, `in`, `val`],
    fixpoints: [`mu`, `nu`],
    sorts: [`Bool`, `Pos`, `Nat`, `Int`, `Real`, `List`, `Set`, `Bag`, `FSet`, `FBag`],
    atoms: [`true`, `false`, `nil`],
  },
  Ee = new Map([
    ...Te.sections.map((e) => [e, `keyword`]),
    ...Te.operators.map((e) => [e, `controlKeyword`]),
    ...Te.data.map((e) => [e, `operatorKeyword`]),
    ...Te.fixpoints.map((e) => [e, `definitionKeyword`]),
    ...Te.sorts.map((e) => [e, `typeName`]),
    ...Te.atoms.map((e) => [e, `bool`]),
  ]),
  De = `<=>,=>,->,<>,||_,||,|>,<|,++,&&,==,!=,<=,>=,|,+,-,*,.,!,<,>,#,=,:,@`.split(`,`),
  Oe = {
    name: `mcrl2`,
    startState: () => ({ ui: !1 }),
    token(e, t) {
      if (e.eatSpace()) return null
      if (e.peek() === `%`) {
        let n = e.match(/^%@[A-Za-z-]+(\s+(begin|end))?/)
        return n
          ? (/%@ui\s+begin/.test(n[0]) && (t.ui = !0), /%@ui\s+end/.test(n[0]) && (t.ui = !1), `meta`)
          : t.ui && e.match(/^%\s+[A-Za-z][A-Za-z-]*/)
          ? `propertyName`
          : (e.skipToEnd(), `lineComment`)
      }
      if (e.match(/^"(?:[^"\\]|\\.)*"?/)) return `string`
      if (e.match(/^\d+/)) return `number`
      let n = e.match(/^[A-Za-z_][A-Za-z0-9_']*/)
      if (n) return Ee.get(n[0]) || (/^[A-Z]/.test(n[0]) ? `className` : `variableName`)
      for (let t of De) if (e.match(t)) return `operator`
      return e.match(/^[()[\]{},;]/) ? `punctuation` : (e.next(), null)
    },
    languageData: { commentTokens: { line: `%` } },
  }
function ke(e) {
  return {
    mcrl2: `mCRL2`,
    mcf: `mCRL2 formula`,
    rs: `Rust`,
    toml: `TOML`,
    sh: `shell`,
    ts: `TypeScript`,
    svelte: `TypeScript`,
    json: `JSON`,
  }[/\.([A-Za-z0-9]+)$/.exec(e)?.[1]?.toLowerCase() ?? ``] ?? `text`
}
var Ae = [
  { key: `app-parts`, title: `The app's parts`, rank: 0, under: [`develop/models/ui/`] },
  {
    key: `ui-behaviour`,
    title: `How the UI behaves`,
    rank: 1,
    under: [`develop/models/ui-at-start/`, `develop/models/ui-noise/`, `develop/models/ui-server/`],
  },
  {
    key: `coordination`,
    title: `Coordination`,
    rank: 2,
    under: [
      `develop/models/coordination/`,
      `develop/models/shared-trunk/`,
      `develop/models/handover/`,
      `develop/models/worker-bound/`,
      `develop/models/stale-sweep/`,
      `develop/models/run-watch/`,
      `develop/models/turn-end-hook/`,
    ],
  },
  {
    key: `releases`,
    title: `Releases and checks`,
    rank: 3,
    under: [
      `develop/models/check-plan/`,
      `develop/models/landing/`,
      `develop/models/lines/`,
      `develop/models/method-steps/`,
      `develop/models/small-fix/`,
      `develop/models/sibling-update/`,
      `develop/models/verify-resume/`,
    ],
  },
  { key: `meetings`, title: `Meetings and decisions`, rank: 4, under: [`develop/models/meeting/`, `develop/models/plan-approval/`] },
  { key: `work`, title: `Goals and work`, rank: 5, under: [`develop/models/goal-alarm/`, `develop/models/outside-issue/`, `develop/models/schedule/`] },
  { key: `bridge`, title: `The bridge`, rank: 6, under: [`develop/models/revalidate/`, `develop/models/shared-reads/`] },
  { key: `site`, title: `Examples on the site`, rank: 7, under: [`site/models/`] },
  { key: `fixtures`, title: `Test fixtures`, rank: 8, under: [`test/`] },
]
function je(e) {
  let t = Ae.find((t) => t.under.some((t) => e.file.startsWith(t)))
  if (t) return { key: t.key, title: t.title, rank: t.rank }
  let n = e.folder ?? ``
  return { key: `folder:${n}`, title: n || `The project's root`, rank: Ae.length }
}
function Me(e) {
  if ((e.kind ?? `declared`) === `declared`) return { key: ``, title: `Studies`, rank: 0 }
  let t = e.folder ?? ``
  return { key: t, title: t || `The project's root`, rank: 1 }
}
var $ = { declared: `a study`, codegen: `naima-codegen: stepped through its generated code`, plain: `mCRL2: stepped on its explored states` },
  Ne = (e) => !((e.kind ?? `declared`) === `declared` && e.problems.length > 0),
  Pe = (e, t) => t === null && Ne(e),
  Fe = (e, t) => t === e.id ? `hands` : e.problems.length ? `todo` : `quiet`
function Ie(e, t, n) {
  let r = [t.says(e) ?? ``, ...e.problems.map((e) => `Problem: ${e}`)]
  return t.opening === e.id &&
    r.push(
      t.openingSays ??
        (n
          ? e.id === t.appId ? `Getting the app ready.` : `Getting this part ready.`
          : `Exploring the model: the first states are shown as soon as they are found.`),
    ),
    r.filter(Boolean).join(` · `) || void 0
}
var Le = (e) => $[e.kind ?? `declared`]
function Re(e) {
  let t = [{ id: `area`, label: `Area`, group: je }, { id: `folder`, label: `Folder`, group: Me }]
  return {
    key: (e) => e.id,
    columns: [{ id: `name`, label: `Model`, value: (t) => e.name(t), width: `grow`, column: !0 }, {
      id: `says`,
      label: `What it says`,
      value: (e) => e.says ?? ``,
      width: `fit`,
      optional: !0,
    }, { id: `file`, label: `File`, value: (e) => e.file, width: `fit`, optional: !0 }],
    facets: [{ id: `area`, label: `Area`, values: (e) => [je(e).title], order: Ae.map((e) => e.title) }, {
      id: `kind`,
      label: `Made as`,
      values: (e) => [Le(e)],
    }, { id: `problem`, label: `Problems`, values: (e) => [e.problems.length ? `has a problem` : `no problem`] }],
    groupings: t,
    second: (t) => Ie(t, e, !1),
  }
}
function ze(e) {
  return {
    key: (e) => e.id,
    columns: [{ id: `name`, label: `Part`, value: (t) => e.name(t), width: `grow`, column: !0 }],
    groupings: [{
      id: `app`,
      label: `App`,
      group: (t) => t.id === e.appId ? { key: `app`, title: `The app`, rank: 0 } : { key: `parts`, title: `Parts of the app`, rank: 1 },
    }],
    second: (t) => Ie(t, e, !0),
  }
}
var Be = { ...oe, group: `area`, sort: `name` },
  Ve = { ...oe, group: `app` },
  He = {
    name: `ellipsis`,
    size: 24,
    node: [[`circle`, { cx: `12`, cy: `12`, r: `1` }], [`circle`, { cx: `19`, cy: `12`, r: `1` }], [`circle`, { cx: `5`, cy: `12`, r: `1` }]],
    aliases: [`more-horizontal`],
  }
He.node
var Ue = new Set([`$$slots`, `$$events`, `$$legacy`])
function We(e, t) {
  let n = j(t, Ue)
  R(
    e,
    S(() => n, {
      get icon() {
        return He
      },
    }),
  )
}
var Ge = f(`<span class="word svelte-2ahgga"> </span>`),
  Ke = f(`<li class="rule svelte-2ahgga" role="separator"></li>`),
  qe = f(`<li class="group svelte-2ahgga" role="presentation"> </li>`),
  Je = f(`<span class="why svelte-2ahgga"> </span>`),
  Ye = f(`<button type="button" class="remove svelte-2ahgga"><!></button>`),
  Xe = f(
    `<!> <!> <li tabindex="-1" class="svelte-2ahgga"><span class="mark svelte-2ahgga" aria-hidden="true"><!></span> <span class="words svelte-2ahgga"> <!></span> <!></li>`,
    1,
  ),
  Ze = f(`<ul role="menu"></ul>`),
  Qe = f(`<span class="menu svelte-2ahgga"><button aria-haspopup="menu"><!></button> <!></span>`)
function $e(e, t) {
  let a = k()
  d(t, !0)
  let l = N(t, `align`, 3, `end`),
    u = q(!1),
    f = q(void 0),
    p = q(void 0),
    m = q(void 0),
    h = () => [...T(p)?.querySelectorAll(`[role^='menuitem']:not([aria-disabled='true'])`) ?? []],
    g = async (e = `first`) => {
      D(u, !0), await V()
      let t = h()
      ;(e === `first` ? t[0] : t.at(-1))?.focus()
    },
    v = (e = !0) => {
      D(u, !1), e && T(m)?.focus()
    },
    S = (e) => {
      e.disabled || (v(), e.onselect?.())
    },
    O = (e) => e?.closest(`[role^='menuitem']`) ?? null,
    A = async (e, t) => {
      let n = h(), r = t ? n.indexOf(t) : -1
      e.onremove?.(), await V()
      let i = h(), a = i[Math.min(Math.max(r, 0), i.length - 1)]
      a ? a.focus() : v()
    },
    j = (e) => {
      ;(e.key === `ArrowDown` || e.key === `ArrowUp`) && (e.preventDefault(), g(e.key === `ArrowDown` ? `first` : `last`))
    },
    ee = (e) => {
      let n = h(), r = O(document.activeElement), i = n.indexOf(r), a = r ? t.entries[Number(r.dataset.at)] : void 0
      ;(e.key === `Delete` || e.key === `Backspace`) && a?.onremove
        ? (e.preventDefault(), A(a, r))
        : e.key === `Tab` && a?.onremove && document.activeElement === r && !e.shiftKey
        ? (e.preventDefault(), r?.querySelector(`.remove`)?.focus())
        : e.key === `Tab` && e.shiftKey && document.activeElement !== r && r
        ? (e.preventDefault(), r.focus())
        : e.key === `ArrowDown` || e.key === `ArrowUp`
        ? (e.preventDefault(), n[(i + (e.key === `ArrowDown` ? 1 : -1) + n.length) % n.length]?.focus())
        : e.key === `Home` || e.key === `End`
        ? (e.preventDefault(), (e.key === `Home` ? n[0] : n.at(-1))?.focus())
        : e.key === `Escape`
        ? (e.preventDefault(), e.stopPropagation(), v())
        : e.key === `Tab` && v(!1)
    },
    I = (e) => {
      T(u) && T(f) && !T(f).contains(e.target) && v(!1)
    }
  var R = Qe()
  F(`pointerdown`, te, I)
  var z = P(R)
  let B
  var H = P(z),
    ne = (e) => {
      var n = Ge(), r = C(n, !0)
      W(() => o(r, t.text)), b(e, n)
    },
    re = (e) => {
      We(e, { class: `glyph`, "aria-hidden": `true` })
    }
  s(H, (e) => {
    t.text ? e(ne) : e(re, -1)
  }),
    L(z),
    E(z, (e) => D(m, e), () => T(m))
  var ae = G(z, 2),
    J = (e) => {
      var r = Ze()
      let u
      _(r, 21, () => t.entries, y, (e, t, r) => {
        let a = K(() => T(t).icon)
        var c = Xe(),
          l = M(c),
          u = (e) => {
            var t = Ke()
            b(e, t)
          }
        s(l, (e) => {
          T(t).rule && r > 0 && e(u)
        })
        var d = G(l, 2),
          f = (e) => {
            var n = qe(), r = C(n, !0)
            W(() => o(r, T(t).group)), b(e, n)
          }
        s(d, (e) => {
          T(t).group && e(f)
        })
        var p = G(d, 2)
        i(p, `data-at`, r)
        var m = P(p),
          h = P(m),
          g = (e) => {
            var t = ie(`•`)
            b(e, t)
          },
          _ = (e) => {
            var t = x(), r = M(t)
            n(r, () => T(a), (e, t) => {
              t(e, { class: `glyph` })
            }), b(e, t)
          }
        s(h, (e) => {
          T(t).checked ? e(g) : T(a) && e(_, 1)
        }), L(m)
        var v = G(m, 2),
          y = P(v, !0),
          E = G(y),
          D = (e) => {
            var n = Je(), r = C(n, !0)
            W(() => o(r, T(t).why)), b(e, n)
          }
        s(E, (e) => {
          T(t).disabled && T(t).why && e(D)
        }), L(v)
        var k = G(v, 2),
          j = (e) => {
            var n = Ye(), r = P(n)
            w(r, { class: `glyph`, "aria-hidden": `true` }),
              L(n),
              W(() => {
                i(n, `aria-label`, T(t).removeLabel ?? `Remove ${T(t).label}`), i(n, `title`, T(t).removeLabel ?? `Remove ${T(t).label}`)
              }),
              U(`click`, n, (e) => (e.stopPropagation(), void A(T(t), O(e.currentTarget)))),
              b(e, n)
          }
        s(k, (e) => {
          T(t).onremove && e(j)
        }),
          L(p),
          W(() => {
            i(p, `role`, T(t).checked === void 0 ? `menuitem` : `menuitemradio`),
              i(p, `aria-checked`, T(t).checked),
              i(p, `aria-disabled`, T(t).disabled || void 0),
              i(p, `title`, T(t).disabled ? T(t).why : void 0),
              o(y, T(t).label)
          }),
          U(`click`, p, () => S(T(t))),
          U(`keydown`, p, (e) => e.target === e.currentTarget && (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), S(T(t)))),
          b(e, c)
      }),
        L(r),
        E(r, (e) => D(p, e), () => T(p)),
        W(() => {
          u = c(r, 1, `list svelte-2ahgga`, null, u, { start: l() === `start` }), i(r, `id`, `${a}-list`), i(r, `aria-label`, t.label)
        }),
        U(`keydown`, r, ee),
        b(e, r)
    }
  s(ae, (e) => {
    T(u) && e(J)
  }),
    L(R),
    E(R, (e) => D(f, e), () => T(f)),
    W(() => {
      B = c(z, 1, `trigger svelte-2ahgga`, null, B, { dots: !t.text }),
        i(z, `aria-label`, t.label),
        i(z, `aria-expanded`, T(u)),
        i(z, `aria-controls`, `${a}-list`),
        i(z, `title`, t.hint ?? t.label)
    }),
    U(`click`, z, () => T(u) ? v() : void g()),
    U(`keydown`, z, j),
    b(e, R),
    r()
}
B([`click`, `keydown`])
var et = .12, tt = (e) => Math.max(et, Math.min(.88, e)), nt = (e) => `card` in e
function rt(e) {
  return e ? nt(e) ? [e.card] : [...rt(e.a), ...rt(e.b)] : []
}
var it = (e, t) => {
    let n = e
    for (let e of t) {
      if (nt(n)) return null
      n = e === `a` ? n.a : n.b
    }
    return n
  },
  at = (e, t, n) => t === `` ? n(e) : nt(e) ? e : t[0] === `a` ? { ...e, a: at(e.a, t.slice(1), n) } : { ...e, b: at(e.b, t.slice(1), n) }
function ot(e, t, n) {
  return !e.root || !it(e.root, t) || nt(it(e.root, t)) ? e : { ...e, root: at(e.root, t, (e) => nt(e) ? e : { ...e, ratio: tt(n) }) }
}
var st = (e, t) => {
  if (nt(e)) return e.card === t ? null : e
  let n = st(e.a, t), r = st(e.b, t)
  return n ? r ? { ...e, a: n, b: r } : n : r
}
function ct(e, t) {
  return !e.root || !rt(e.root).includes(t)
    ? e
    : { root: st(e.root, t), closed: [...e.closed.filter((e) => e !== t), t], maximised: e.maximised === t ? null : e.maximised }
}
function lt(e, t) {
  let n = e.closed.filter((e) => e !== t)
  return e.root
    ? rt(e.root).includes(t) ? { ...e, closed: n } : { ...e, closed: n, root: { dir: `row`, ratio: .75, a: e.root, b: { card: t } } }
    : { ...e, root: { card: t }, closed: n }
}
function ut(e, t, n, r, i = !1) {
  if (!e.root || t === n) return e
  let a = rt(e.root)
  if (!a.includes(n) || !i && !a.includes(t)) return e
  if (r === `center`) {
    let r = (e) => nt(e) ? { card: e.card === t ? n : e.card === n ? t : e.card } : { ...e, a: r(e.a), b: r(e.b) }
    return { ...e, root: r(e.root) }
  }
  let o = i ? e.root : st(e.root, t)
  if (!o) return e
  let s = (e) => {
    if (nt(e)) {
      if (e.card !== n) return e
      let i = { card: t }, a = r === `left` || r === `right` ? `row` : `col`, o = r === `left` || r === `top`
      return { dir: a, ratio: .5, a: o ? i : e, b: o ? e : i }
    }
    return { ...e, a: s(e.a), b: s(e.b) }
  }
  return { ...e, root: s(o) }
}
function dt(e, t, n) {
  let r = rt(e.root), i = r.indexOf(t)
  return i < 0 ? null : r[n === `left` || n === `up` ? i - 1 : i + 1] ?? null
}
function ft(e, t) {
  return { ...e, maximised: e.maximised === t ? null : t }
}
function pt(e, t) {
  let n = Math.min(e, 1 - e, t, 1 - t)
  return n > .25 ? `center` : n === e ? `left` : n === 1 - e ? `right` : n === t ? `top` : `bottom`
}
function mt(e, t, n) {
  if (!t) return e
  let r = new Set(n), i = t.root
  for (let e of rt(t.root)) !r.has(e) && i && (i = st(i, e))
  let a = rt(i),
    o = t.closed.filter((e) => r.has(e) && !a.includes(e)),
    s = { root: i, closed: o, maximised: t.maximised && a.includes(t.maximised) ? t.maximised : null }
  for (let e of n) !a.includes(e) && !o.includes(e) && (s = lt(s, e))
  return s
}
function ht(e) {
  try {
    let t = globalThis.localStorage?.getItem(`naima-mosaic:${e}`)
    return t ? JSON.parse(t) : null
  } catch {
    return null
  }
}
function gt(e, t) {
  try {
    globalThis.localStorage?.setItem(`naima-mosaic:${e}`, JSON.stringify(t))
  } catch {}
}
var _t = .004
function vt(e, t = { x: 0, y: 0, w: 1, h: 1 }, n = ``) {
  if (!e || nt(e)) return []
  if (e.dir === `row`) {
    let r = t.x + e.ratio * t.w
    return [
      { path: n, dir: `row`, at: r, from: t.y, to: t.y + t.h, rect: t },
      ...vt(e.a, { ...t, w: r - t.x }, `${n}a`),
      ...vt(e.b, { ...t, x: r, w: t.x + t.w - r }, `${n}b`),
    ]
  }
  let r = t.y + e.ratio * t.h
  return [
    { path: n, dir: `col`, at: r, from: t.x, to: t.x + t.w, rect: t },
    ...vt(e.a, { ...t, h: r - t.y }, `${n}a`),
    ...vt(e.b, { ...t, y: r, h: t.y + t.h - r }, `${n}b`),
  ]
}
var yt = (e, t) => Math.abs(e - t) < _t,
  bt = (e, t) => e.dir === `row` ? { x: e.at, y: t === `start` ? e.from : e.to } : { x: t === `start` ? e.from : e.to, y: e.at }
function xt(e, t, n) {
  let r = vt(e), i = r.find((e) => e.path === t)
  if (!i) return null
  let a = bt(i, n),
    o = (e) => e.dir === `row` ? yt(e.at, a.x) && e.from - _t <= a.y && a.y <= e.to + _t : yt(e.at, a.y) && e.from - _t <= a.x && a.x <= e.to + _t,
    s = r.filter(o).map((e) => e.path)
  if (!r.some((e) => e.dir !== i.dir && o(e))) return null
  let c = r.filter((e) => e.dir === `row` && s.includes(e.path)).map((e) => e.at),
    l = r.filter((e) => e.dir === `col` && s.includes(e.path)).map((e) => e.at),
    u = r.filter((e) => (e.dir === `row` ? c : l).some((t) => yt(t, e.at))).map((e) => e.path),
    d = new Set()
  for (let e of r.filter(o)) {
    e.dir === `row`
      ? (e.from < a.y - _t && d.add(`up`), e.to > a.y + _t && d.add(`down`))
      : (e.from < a.x - _t && d.add(`left`), e.to > a.x + _t && d.add(`right`))
  }
  return { ...a, meeting: s, moves: u, cross: d.size === 4 }
}
function St(e, t, n, r = !0) {
  if (!e.root) return e
  let i = vt(e.root), a = new Set(t), o = { ...n }
  if (r) {
    for (let e of [`row`, `col`]) {
      let t = e === `row` ? `x` : `y`, n = i.filter((t) => t.dir === e && a.has(t.path)), r = i.filter((t) => t.dir === e && !a.has(t.path)), s = null
      for (let e of n) {
        for (let n of r) {
          let r = n.at - (e.at + o[t])
          Math.abs(r) < .015 && (s === null || Math.abs(r) < Math.abs(s)) && (s = r)
        }
      }
      s !== null && (o[t] += s)
    }
  }
  let s = new Map(i.map((e) => [e.path, e.at + (a.has(e.path) ? e.dir === `row` ? o.x : o.y : 0)])),
    c = (e, t, n) => {
      if (nt(e)) return e
      let r = s.get(n), i = e.dir === `row` ? tt((r - t.x) / t.w) : tt((r - t.y) / t.h)
      if (e.dir === `row`) {
        let r = t.x + i * t.w
        return { ...e, ratio: i, a: c(e.a, { ...t, w: r - t.x }, `${n}a`), b: c(e.b, { ...t, x: r, w: t.x + t.w - r }, `${n}b`) }
      }
      let a = t.y + i * t.h
      return { ...e, ratio: i, a: c(e.a, { ...t, h: a - t.y }, `${n}a`), b: c(e.b, { ...t, y: a, h: t.y + t.h - a }, `${n}b`) }
    }
  return { ...e, root: c(e.root, { x: 0, y: 0, w: 1, h: 1 }, ``) }
}
var Ct = { over: `NOTHING`, drag: `NONE` }
function wt(e, t) {
  return e.drag === `NONE`
    ? t === `enter_divider`
      ? { ...e, over: `DIVIDER` }
      : t === `enter_junction`
      ? { ...e, over: `JUNCTION` }
      : t === `leave`
      ? e.over === `NOTHING` ? null : { ...e, over: `NOTHING` }
      : t === `press`
      ? e.over === `DIVIDER` ? { ...e, drag: `ONE` } : e.over === `JUNCTION` ? { ...e, drag: `SET` } : null
      : null
    : t === `move` || t === `enter_divider` || t === `enter_junction` || t === `leave`
    ? e
    : { ...e, drag: `NONE` }
}
var Tt = f(`<span class="title svelte-14u6dwt"> </span>`),
  Et = f(
    `<section><header class="bar svelte-14u6dwt"><span class="handle svelte-14u6dwt"><!></span> <span class="own svelte-14u6dwt"><!></span> <span class="tools svelte-14u6dwt"><button class="tool svelte-14u6dwt"><!></button> <button class="tool svelte-14u6dwt" title="Close"><!></button></span></header>  <div class="body svelte-14u6dwt" role="region" tabindex="0"><!></div></section>`,
  ),
  Dt = f(`<span role="presentation" title="Drag to move every divider meeting here, and those on the same lines"><!></span>`),
  Ot = f(`<div><div class="side svelte-14u6dwt"><!></div> <div role="presentation"><!> <!></div> <div class="side svelte-14u6dwt"><!></div></div>`),
  kt = f(`<div class="lead svelte-14u6dwt"><!></div>`),
  At = f(`<div class="top svelte-14u6dwt"><!> <span class="layout svelte-14u6dwt"><!></span> <!></div> <div><!></div>`, 1)
function jt(e, t) {
  d(t, !0)
  let n = (e, n = l) => {
      var r = Et()
      let a
      var u = P(r), d = P(u), h = P(d)
      {
        let e = K(() => m(n()))
        ue(h, {
          get label() {
            return T(e)
          },
          moves: [`left`, `right`, `up`, `down`],
          canMove: (e) => dt(T(f), n(), e) !== null,
          onmove: (e) => {
            let t = dt(T(f), n(), e)
            t && p(ut(T(f), n(), t, `center`))
          },
          ontravel: (e, t, r) => X(n(), e, t, r),
          buttons: !1,
          children: (e, t) => {
            var r = Tt(), i = C(r, !0)
            W((e) => o(i, e), [() => m(n())]), b(e, r)
          },
          $$slots: { default: !0 },
        })
      }
      L(d)
      var g = G(d, 2), _ = P(g)
      v(_, () => t.tools ?? l, n), L(g)
      var y = G(g, 2), S = P(y), E = P(S)
      le(E, {
        children: (e, t) => {
          var r = x(),
            i = M(r),
            a = (e) => {
              _e(e, {})
            },
            o = (e) => {
              ge(e, {})
            }
          s(i, (e) => {
            T(f).maximised === n() ? e(a) : e(o, -1)
          }), b(e, r)
        },
        $$slots: { default: !0 },
      }), L(S)
      var D = G(S, 2), O = P(D)
      le(O, {
        children: (e, t) => {
          w(e, {})
        },
        $$slots: { default: !0 },
      }),
        L(D),
        L(y),
        L(u)
      var k = G(u, 2), A = P(k)
      v(A, () => t.card, n),
        L(k),
        L(r),
        W((e, t, o) => {
          a = c(r, 1, `card svelte-14u6dwt`, null, a, { max: T(f).maximised === n() }),
            i(r, `data-card`, n()),
            i(r, `data-drop`, T(Y)?.id === n() ? T(Y).side : void 0),
            i(r, `aria-label`, e),
            i(S, `aria-label`, T(f).maximised === n() ? `Restore` : `Maximise`),
            i(S, `title`, T(f).maximised === n() ? `Restore (Esc)` : `Maximise`),
            i(D, `aria-label`, `Close ${t ?? ``}`),
            i(k, `aria-label`, `${o ?? ``}: contents`)
        }, [() => m(n()), () => m(n()), () => m(n())]),
        U(`pointerdown`, d, (e) => ce(n(), e)),
        U(`click`, S, () => p(ft(T(f), n()))),
        U(`click`, D, () => p(ct(T(f), n()))),
        b(e, r)
    },
    a = (e, t = l, r = l) => {
      var i = x(),
        o = M(i),
        u = (e) => {
          n(e, () => t().card)
        },
        d = (e) => {
          var n = Ot()
          let i
          var o = P(n), l = P(o)
          a(l, () => t().a, () => `${r()}a`), L(o)
          var u = G(o, 2)
          let d
          var m = P(u)
          {
            let e = K(() => t().dir === `row` ? [`left`, `right`] : [`up`, `down`])
            ue(m, {
              label: `the divider`,
              slim: !0,
              buttons: !1,
              get moves() {
                return T(e)
              },
              onmove: (e) => p(ot(T(f), r(), O(r()) + (e === `left` || e === `up` ? -.04 : .04))),
              ontravel: (e, n, i) => ne(r(), t().dir, t().dir === `row` ? e : n, i),
            })
          }
          var h = G(m, 2)
          _(h, 16, () => [`start`, `end`], (e) => e, (e, t) => {
            let n = K(() => xt(T(f).root, r(), t))
            var i = x(),
              a = M(i),
              o = (e) => {
                var r = Dt()
                let i
                var a = P(r)
                {
                  let e = K(() => `the ${T(n).meeting.length} dividers meeting here and the ${T(n).moves.length - T(n).meeting.length} aligned with them`)
                  ue(a, {
                    get label() {
                      return T(e)
                    },
                    slim: !0,
                    buttons: !1,
                    moves: [`left`, `right`, `up`, `down`],
                    onmove: (e) => oe(T(n).moves, e),
                    ontravel: (e, t, r) => ie(T(n).moves, e, t, r),
                  })
                }
                L(r),
                  W(() => i = c(r, 1, `junction ${t ?? ``}`, `svelte-14u6dwt`, i, { cross: T(n).cross })),
                  F(`pointerenter`, r, () => ae(T(n).moves, !0)),
                  F(`pointerleave`, r, () => ae(T(n).moves, !1)),
                  b(e, r)
              }
            s(a, (e) => {
              T(n) && e(o)
            }), b(e, i)
          }), L(u)
          var g = G(u, 2), v = P(g)
          a(v, () => t().b, () => `${r()}b`),
            L(g),
            L(n),
            W((e) => {
              c(n, 1, `split ${t().dir ?? ``}`, `svelte-14u6dwt`),
                i = I(n, ``, i, { "--a": `${t().ratio * 100}fr`, "--b": `${(1 - t().ratio) * 100}fr` }),
                d = c(u, 1, `gutter ${t().dir ?? ``}`, `svelte-14u6dwt`, d, { lit: e })
            }, [() => T(j).has(r())]),
            F(`pointerenter`, u, () => re(r(), !0)),
            F(`pointerleave`, u, () => re(r(), !1)),
            b(e, n)
        }
      s(o, (e) => {
        ;`card` in t() ? e(u) : e(d, -1)
      }), b(e, i)
    },
    u = N(t, `notes`, 19, () => []),
    f = q(J({ root: null, closed: [], maximised: null }))
  A(() => {
    D(f, mt(t.initial, ht(t.key), t.cards.map((e) => e.id)), !0)
  })
  let p = (e) => {
      D(f, e, !0), gt(t.key, e)
    },
    m = (e) => t.cards.find((t) => t.id === e)?.title ?? e,
    h = K(() => T(f).closed.map((e) => ({ id: e, title: m(e), reopen: () => p(lt(T(f), e)) }))),
    g = K(() => T(h).length + u().length > 0 ? `Layout · ${T(h).length + u().length} closed` : `Layout`),
    y = K(
      () => [
        ...T(f).maximised ? [{ label: `Show every card (Esc)`, onselect: () => p(ft(T(f), T(f).maximised)) }] : [],
        ...[...T(h).map((e) => ({ label: e.title, onselect: e.reopen })), ...u().map((e) => ({ label: e.title, onselect: e.reopen }))].map((e, t) => ({
          ...e,
          icon: pe,
          ...t === 0 ? { group: `Closed`, rule: !!T(f).maximised } : {},
        })),
        { label: `Reset the layout`, onselect: () => p(t.initial), rule: !0 },
      ],
    ),
    S = q(void 0),
    O = (e) => {
      let t = T(f).root
      for (let n of e) {
        if (!t || `card` in t) return .5
        t = n === `a` ? t.a : t.b
      }
      return t && !(`card` in t) ? t.ratio : .5
    },
    k = q(J(Ct)),
    j = q(J(new Set())),
    ee = q(!1),
    R = (e) => {
      let t = wt(T(k), e)
      return t && D(k, t, !0), t !== null
    },
    z = null,
    B = (e) => {
      let t = T(S)?.getBoundingClientRect()
      z = { m: T(f), w: t?.width || 1, h: t?.height || 1, paths: e }, D(ee, !0)
    },
    V = (e, t) => {
      z && (R(`move`), p(St(z.m, z.paths, { x: e / z.w, y: t / z.h })))
    },
    H = (e) => {
      e === `cancel` && z && p(z.m), R(e), z = null, D(ee, !1), T(k).over === `NOTHING` && D(j, new Set(), !0)
    },
    ne = (e, t, n, r) => {
      if (!z) {
        if (T(k).over !== `DIVIDER` && R(`enter_divider`), !R(`press`)) return
        B([e])
      }
      V(t === `row` ? n : 0, t === `col` ? n : 0), r && H(`release`)
    },
    re = (e, t) => {
      T(k).drag === `NONE` && (R(t ? `enter_divider` : `leave`), D(j, t ? new Set([e]) : new Set(), !0))
    },
    ie = (e, t, n, r) => {
      if (!z) {
        if (T(k).over !== `JUNCTION` && R(`enter_junction`), !R(`press`)) return
        B(e)
      }
      V(t, n), r && H(`release`)
    },
    ae = (e, t) => {
      T(k).drag === `NONE` && (R(t ? `enter_junction` : `leave`), D(j, t ? new Set(e) : new Set(), !0))
    },
    oe = (e, t) => {
      let n = t === `left` ? -1 : +(t === `right`), r = t === `up` ? -1 : +(t === `down`)
      p(St(T(f), e, { x: n * .02, y: r * .02 }, !1))
    },
    se = null,
    Y = q(null),
    ce = (e, t) => se = { id: e, x: t.clientX, y: t.clientY },
    X = (e, t, n, r) => {
      if (!se || se.id !== e) return
      let i = se.x + t, a = se.y + n, o = document.elementsFromPoint(i, a).map((e) => e.closest(`[data-card]`)).find((t) => t && t.dataset.card !== e)
      if (o) {
        let e = o.getBoundingClientRect()
        D(Y, { id: o.dataset.card, side: pt((i - e.left) / e.width, (a - e.top) / e.height) }, !0)
      } else D(Y, null)
      r && (T(Y) && p(ut(T(f), e, T(Y).id, T(Y).side)), D(Y, null), se = null)
    },
    de = (e) => {
      e.key === `Escape` && T(f).maximised && p(ft(T(f), T(f).maximised))
    }
  var fe = At()
  F(`keydown`, te, de)
  var me = M(fe),
    he = P(me),
    Z = (e) => {
      var n = kt(), r = P(n)
      v(r, () => t.lead), L(n), b(e, n)
    }
  s(he, (e) => {
    t.lead && e(Z)
  })
  var ve = G(he, 2)
  $e(P(ve), {
    get label() {
      return T(g)
    },
    get text() {
      return T(g)
    },
    hint: `Drag a card by its title to move it, and the gap between two cards to resize them`,
    get entries() {
      return T(y)
    },
  }), L(ve)
  var ye = G(ve, 2),
    be = (e) => {
      var n = x(), r = M(n)
      v(r, () => t.trail), b(e, n)
    }
  s(ye, (e) => {
    t.trail && e(be)
  }), L(me)
  var Q = G(me, 2)
  let xe
  var Se = P(Q),
    Ce = (e) => {
      n(e, () => T(f).maximised)
    },
    we = (e) => {
      a(e, () => T(f).root, () => ``)
    }
  s(Se, (e) => {
    T(f).maximised ? e(Ce) : T(f).root && e(we, 1)
  }),
    L(Q),
    E(Q, (e) => D(S, e), () => T(S)),
    W(() => xe = c(Q, 1, `mosaic svelte-14u6dwt`, null, xe, { live: T(ee) || T(Y) !== null })),
    b(e, fe),
    r()
}
B([`pointerdown`, `click`])
var Mt = new Set([`$$slots`, `$$events`, `$$legacy`])
function Nt(e, t) {
  let n = j(t, Mt)
  jt(e, S(() => n))
}
function Pt(e) {
  if (e.length === 0) return ``
  let t = `M ${e[0][0]},${e[0][1]}`
  for (let n = 1; n + 2 < e.length; n += 3) t += ` C ${e[n][0]},${e[n][1]} ${e[n + 1][0]},${e[n + 1][1]} ${e[n + 2][0]},${e[n + 2][1]}`
  return t
}
function Ft(e) {
  let t = e[e.length - 1], n = e.length - 2
  for (; n > 0 && Math.hypot(e[n][0] - t[0], e[n][1] - t[1]) < 1e-6;) n--
  let r = e[n] ?? t
  return { x: t[0], y: t[1], angle: Math.atan2(t[1] - r[1], t[0] - r[0]) * 180 / Math.PI }
}
var It = (e, t, n, r, i) => {
  let a = 1 - i
  return [
    a * a * a * e[0] + 3 * a * a * i * t[0] + 3 * a * i * i * n[0] + i * i * i * r[0],
    a * a * a * e[1] + 3 * a * a * i * t[1] + 3 * a * i * i * n[1] + i * i * i * r[1],
  ]
}
function Lt(e, t) {
  let n = [e[0]]
  for (let r = 0; r + 1 < e.length; r++) {
    let i = e[r], a = e[r + 1]
    if (t === `horizontal`) {
      let e = Math.max(12, Math.abs(a[0] - i[0]) / 2), t = Math.sign(a[0] - i[0]) || 1
      n.push([i[0] + t * e, i[1]], [a[0] - t * e, a[1]], a)
    } else {
      let e = Math.max(12, Math.abs(a[1] - i[1]) / 2), t = Math.sign(a[1] - i[1]) || 1
      n.push([i[0], i[1] + t * e], [a[0], a[1] - t * e], a)
    }
  }
  return n
}
var Rt = (e, t) => t === `horizontal` ? [e.x + e.width / 2, e.y] : [e.x, e.y + e.height / 2],
  zt = (e, t) => t === `horizontal` ? [e.x - e.width / 2, e.y] : [e.x, e.y - e.height / 2]
function Bt(e, t, n = {}) {
  let r = n.margin ?? 20,
    i = e.nodes.map((e) => ({ ...e })),
    a = new Map(i.map((e) => [e.id, e])),
    o = new Set(n.fan ?? []),
    s = n.fanFrom ? a.get(n.fanFrom) : void 0
  if (s && o.size > 0) {
    let e = (n.fan ?? []).filter((e) => a.has(e))
    e.forEach((n, r) => {
      let i = a.get(n)
      t === `horizontal` ? (i.x = s.x + s.width / 2 + 110, i.y = s.y + (r - (e.length - 1) / 2) * 28) : (i.x = s.x + 40, i.y = s.y + s.height / 2 + 54 + r * 28)
    })
  }
  let c = new Set()
  if (s && o.size > 0) {
    let e = [...o].map((e) => a.get(e)).filter((e) => !!e)
    if (e.length > 0) {
      let r = Math.min(...e.map((e) => e.y - e.height / 2)) - 16,
        i = Math.max(...e.map((e) => e.y + e.height / 2)) + 28,
        s = Math.min(...e.map((e) => e.x - e.width / 2)) - 24,
        l = Math.max(...e.map((e) => e.x + e.width / 2 + 12 + (n.fanWidth?.(e.id) ?? 0))) + 24
      for (let e of n.avoid ?? []) {
        let n = a.get(e)
        if (!n || o.has(e)) continue
        let u = t === `horizontal` ? n.x + n.width / 2 >= s : n.x + n.width / 2 >= s && n.x - n.width / 2 <= l,
          d = n.y + n.height / 2 >= r && n.y - n.height / 2 <= i
        if (u && (d || n.y > r)) {
          let t = i - (n.y - n.height / 2) + 12
          t > 0 && (n.y += t, c.add(e))
        }
      }
    }
  }
  let l = e.edges.map((r) => {
      if (r.self && c.has(r.from)) {
        let t = a.get(r.from), n = e.nodes.find((e) => e.id === r.from), i = t.y - n.y, o = r.points.map((e) => [e[0], e[1] + i])
        return { ...r, points: o, path: Pt(o), arrow: Ft(o), label: { x: r.label.x, y: r.label.y + i } }
      }
      if (r.back || r.self) return r
      let i = a.get(r.from), s = a.get(r.to)
      if (!i || !s) return r
      let l = o.has(r.to), u = []
      if (!l && !c.has(r.from) && !c.has(r.to)) { for (let e = 3; e < r.points.length - 1; e += 3) u.push(r.points[e]) }
      let d = Rt(i, t),
        f = l && t === `vertical` ? [s.x - s.width / 2, s.y] : zt(s, t),
        p = l && t === `vertical` ? [d, [d[0], (d[1] + f[1]) / 2], [d[0], f[1]], f] : Lt([d, ...u, f], t),
        m = Math.max(0, Math.floor((p.length - 1) / 3 / 2)) * 3,
        h = p.length >= 4 ? It(p[m], p[m + 1], p[m + 2], p[m + 3], .5) : d,
        g = n.labelWidth?.(r.id) ?? 0,
        _ = t === `horizontal` ? { x: h[0], y: h[1] - 8 } : { x: h[0] - 10 - g / 2, y: h[1] + 4 }
      return { ...r, points: p, path: Pt(p), arrow: Ft(p), label: _ }
    }),
    u = 1 / 0,
    d = 1 / 0,
    f = -1 / 0,
    p = -1 / 0,
    m = (e, t) => {
      u = Math.min(u, e), d = Math.min(d, t), f = Math.max(f, e), p = Math.max(p, t)
    }
  for (let e of i) m(e.x - e.width / 2, e.y - e.height / 2), m(e.x + e.width / 2 + (o.has(e.id) ? 12 + (n.fanWidth?.(e.id) ?? 0) : 0), e.y + e.height / 2)
  for (let e of l) {
    for (let t of e.points) m(t[0], t[1])
    let t = n.labelWidth?.(e.id) ?? 0
    m(e.label.x - t / 2, e.label.y - 12), m(e.label.x + t / 2, e.label.y + 4)
  }
  if (!Number.isFinite(u)) return e
  let h = r - u, g = r - d, _ = (e) => [e[0] + h, e[1] + g]
  return {
    width: f - u + 2 * r,
    height: p - d + 2 * r,
    nodes: i.map((e) => ({ ...e, x: e.x + h, y: e.y + g })),
    edges: l.map((e) => {
      let t = e.points.map(_)
      return { ...e, points: t, path: Pt(t), arrow: Ft(t), label: { x: e.label.x + h, y: e.label.y + g } }
    }),
  }
}
var Vt = (e, t) => {
    let n = Math.hypot(e, t)
    return n > 1e-9 ? [e / n, t / n] : [1, 0]
  },
  Ht = Vt(-.6, -1),
  Ut = Vt(.6, -1)
function Wt(e, t, n = {}) {
  let r = (n.direction ?? `horizontal`) === `horizontal`,
    i = n.layerGap ?? 56,
    a = n.nodeGap ?? 28,
    o = n.margin ?? 20,
    s = e.length,
    c = (t) => e[t],
    l = (e) => t[e],
    u = e.map((e, t) => t)
  if (n.order) {
    let e = n.order
    u.sort((t, n) => e(c(t).id, c(n).id) || t - n)
  }
  let d = Array(s).fill(0)
  u.forEach((e, t) => d[e] = t)
  let f = new Map()
  e.forEach((e, t) => {
    f.has(e.id) || f.set(e.id, t)
  })
  let p = (e) => r ? c(e).width : c(e).height,
    m = (e) => r ? c(e).height : c(e).width,
    h = (e) => (r ? l(e).labelWidth : l(e).labelHeight) ?? 0,
    g = (e) => (r ? l(e).labelHeight : l(e).labelWidth) ?? 0,
    _ = []
  t.forEach((e, t) => {
    let n = f.get(e.from), r = f.get(e.to)
    n !== void 0 && r !== void 0 && _.push({ i: t, s: n, t: r })
  })
  let v = _.filter((e) => e.s === e.t), y = _.filter((e) => e.s !== e.t), b = e.map(() => [])
  y.forEach((e, t) => b[e.s].push(t))
  let x = Array(y.length).fill(!1)
  {
    let e = Array(s).fill(0)
    for (let t of u) {
      if (e[t]) continue
      e[t] = 1
      let n = [[t, 0]]
      for (; n.length;) {
        let t = n[n.length - 1], r = t[0], i = b[r]
        if (t[1] < i.length) {
          let r = i[t[1]++], a = y[r].t
          e[a] === 1 ? x[r] = !0 : e[a] || (e[a] = 1, n.push([a, 0]))
        } else e[r] = 2, n.pop()
      }
    }
  }
  let S = e.map(() => []), C = e.map(() => [])
  y.forEach((e, t) => {
    let [n, r] = x[t] ? [e.t, e.s] : [e.s, e.t]
    C[n].push(r), S[r].push(n)
  })
  let w = e.map((e) => {
      let t = n.rank?.[e.id]
      return typeof t == `number` && Number.isFinite(t) ? Math.round(t) : void 0
    }),
    T = []
  {
    let e = S.map((e) => e.length), t = u.filter((t) => e[t] === 0)
    for (let n = 0; n < t.length; n++) {
      let r = t[n]
      T.push(r)
      for (let n of C[r]) --e[n] === 0 && t.push(n)
    }
  }
  let E = Array(s).fill(0), D = (e) => E[e]
  for (let e of T) E[e] = w[e] ?? S[e].reduce((e, t) => Math.max(e, D(t) + 1), 0)
  for (let e = 0; e < 8; e++) {
    let e = !1
    for (let t of T) {
      if (w[t] !== void 0) continue
      let n = S[t].reduce((e, t) => Math.max(e, D(t) + 1), -1 / 0),
        r = C[t].reduce((e, t) => Math.min(e, D(t) - 1), 1 / 0),
        i = S[t].length - C[t].length,
        a = i > 0 ? n : i < 0 ? r : D(t)
      Number.isFinite(a) && a !== D(t) && a >= n && a <= r && (E[t] = a, e = !0)
    }
    if (!e) break
  }
  if (s) {
    let e = Math.min(...E)
    for (let t = 0; t < s; t++) E[t] = D(t) - e
  }
  let O = (e) => D(e) * 2,
    k = s ? Math.max(...E) * 2 + 1 : 0,
    A = e.map((e, t) => ({ layer: O(t), real: !0, fs: p(t), lo: m(t) / 2, hi: m(t) / 2, up: [], down: [] })),
    j = (e) => A[e],
    M = []
  for (let e of y) {
    let t = O(e.s), n = O(e.t)
    if (t === n) {
      M.push({ e, back: !1, flat: !0, chain: [e.s, e.t], labelNode: -1 })
      continue
    }
    let r = t > n,
      [i, a] = r ? [e.t, e.s] : [e.s, e.t],
      o = Math.abs(n - t),
      s = h(e.i),
      c = g(e.i),
      l = s > 0 || c > 0 ? 2 * Math.floor((o - 2) / 4) : -1,
      u = [i],
      d = -1
    for (let e = 0; e < o - 1; e++) {
      let t = { layer: O(i) + 1 + e, real: !1, fs: 0, lo: 0, hi: 0, up: [], down: [] }
      e === l && (t.fs = s, t.lo = c + 8, d = A.length), u.push(A.length), A.push(t)
    }
    u.push(a)
    for (let e = 0; e + 1 < u.length; e++) {
      let t = u[e], n = u[e + 1], r = +!j(t).real + +!j(n).real, i = r === 2 ? 8 : r === 1 ? 2 : 1
      j(t).down.push({ u: n, w: i }), j(n).up.push({ u: t, w: i })
    }
    M.push({ e, back: r, flat: !1, chain: u, labelNode: d })
  }
  let N = (e) => c(e).shape ?? `rect`,
    P = (e, t, n) => {
      let r = p(e) / 2, i = m(e) / 2, a = n[0] - t[0], o = n[1] - t[1]
      if (Math.abs(a) < 1e-9 && Math.abs(o) < 1e-9 && ([a, o] = [1, 0]), r <= 0 || i <= 0) return [t[0], t[1]]
      let s = N(e) === `circle` ? 1 / Math.sqrt((a / r) ** 2 + (o / i) ** 2) : Math.min(a ? r / Math.abs(a) : 1 / 0, o ? i / Math.abs(o) : 1 / 0)
      return [t[0] + a * s, t[1] + o * s]
    },
    ee = (e, t, n) => {
      let r = p(e),
        i = m(e),
        a = (Math.max(22, .5 * Math.min(r, i)) + 14 * t) * 1.3,
        o = .35 * (1 + t * .4) * Math.max(r, 1),
        s = P(e, n, [n[0] - o, n[1] - i]),
        c = P(e, n, [n[0] + o, n[1] - i])
      return [s, [s[0] + Ht[0] * a, s[1] + Ht[1] * a], [c[0] + Ut[0] * a, c[1] + Ut[1] * a], c]
    }
  {
    let e = Array(s).fill(0)
    for (let t of v) {
      let n = ee(t.s, e[t.s], [0, 0])
      e[t.s] = e[t.s] + 1
      let r = -Math.min(...n.map((e) => e[1])) + g(t.i) + 6
      j(t.s).lo = Math.max(j(t.s).lo, r)
    }
  }
  let F = Array.from({ length: k }, () => []),
    I = (e) => F[e],
    L = Array(A.length).fill(0),
    R = (e) => L[e],
    z = (e) => e.forEach((e, t) => L[e] = t),
    te = n.incremental ?? !1
  if (te) {
    let t = Array(A.length).fill(!1),
      n = (e) => {
        let n = j(e).layer, r = I(n), i = [...j(e).up, ...j(e).down].filter((e) => t[e.u]), a = Array(r.length + 2).fill(0)
        for (let e of i) {
          let i = R(e.u), o = j(e.u).layer
          r.forEach((r, s) => {
            for (let c of o < n ? j(r).up : j(r).down) {
              if (!t[c.u]) continue
              let n = R(c.u)
              n > i ? a[s + 1] = a[s + 1] + e.w * c.w : n < i && (a[0] += e.w * c.w, a[s + 1] = a[s + 1] - e.w * c.w)
            }
          })
        }
        let o = (e) => {
            let n = e.filter((e) => t[e.u]).map((e) => R(e.u) / Math.max(I(j(e.u).layer).length, 1))
            return n.length ? n.reduce((e, t) => e + t, 0) / n.length : void 0
          },
          s = o(i),
          c = r.length
        s !== void 0 && (c = 0,
          r.forEach((e, t) => {
            let n = o([...j(e).up, ...j(e).down])
            n !== void 0 && n <= s && (c = t + 1)
          }))
        let l = -1, u = 1 / 0, d = 0
        for (let e = 0; e <= r.length; e++) d += a[e], (d < u || d === u && Math.abs(e - c) <= Math.abs(l - c)) && (l = e, u = d)
        r.splice(l, 0, e), z(r), t[e] = !0
      },
      r = e.map(() => [])
    for (let e of M) e.flat || (r[e.e.s].push(e), r[e.e.t].push(e))
    let i = new Set()
    for (let e of u) {
      for (let a of r[e]) {
        let r = a.e.s === e ? a.e.t : a.e.s
        if (i.has(a) || !t[r]) continue
        i.add(a)
        let o = a.chain.slice(1, -1)
        for (let t of a.chain[0] === e ? o.reverse() : o) n(t)
      }
      n(e)
    }
  } else {
    let e = Array(A.length).fill(!1), t = u.slice().sort((e, t) => D(e) - D(t) || d[e] - d[t])
    for (let n of t) {
      if (e[n]) continue
      e[n] = !0, I(j(n).layer).push(n)
      let t = [[n, 0]]
      for (; t.length;) {
        let n = t[t.length - 1], r = j(n[0]).down
        if (n[1] >= r.length) {
          t.pop()
          continue
        }
        let i = r[n[1]++].u
        e[i] || (e[i] = !0, I(j(i).layer).push(i), t.push([i, 0]))
      }
    }
    F.forEach(z)
  }
  let B = (e) => {
      let t = []
      for (let n of I(e)) for (let e of j(n).down) t.push([R(n), R(e.u), e.w])
      t.sort((e, t) => e[0] - t[0] || e[1] - t[1])
      let n = I(e + 1).length, r = Array(n + 1).fill(0), i = 0, a = 0
      for (let [, e, o] of t) {
        let t = 0
        for (let n = e + 1; n > 0; n -= n & -n) t += r[n]
        i += o * (a - t)
        for (let t = e + 1; t <= n; t += t & -t) r[t] = r[t] + o
        a += o
      }
      return i
    },
    V = () => {
      let e = 0
      for (let t = 0; t + 1 < k; t++) e += B(t)
      return e
    },
    H = (e, t) => {
      let n = I(e), r = (e) => t ? j(e).up : j(e).down, i = []
      n.forEach((e, t) => {
        let n = 0, a = 0
        for (let t of r(e)) n += R(t.u) * t.w, a += t.w
        a && i.push({ v: e, b: n / a, i: t })
      }), i.sort((e, t) => e.b - t.b || e.i - t.i)
      let a = 0, o = n.map((e) => r(e).length ? i[a++].v : e)
      F[e] = o, z(o)
    },
    U = (e, t) => {
      let n = 0
      for (let r of j(e).up) for (let e of j(t).up) R(r.u) > R(e.u) && (n += r.w * e.w)
      for (let r of j(e).down) for (let e of j(t).down) R(r.u) > R(e.u) && (n += r.w * e.w)
      return n
    },
    ne = () => {
      for (let e = 0; e < 6; e++) {
        let e = !1
        for (let t of F) {
          for (let n = 0; n + 1 < t.length; n++) {
            let r = t[n], i = t[n + 1]
            U(i, r) < U(r, i) && (t[n] = i, t[n + 1] = r, L[i] = n, L[r] = n + 1, e = !0)
          }
        }
        if (!e) break
      }
    }
  if (!te) {
    let e = V(), t = F.map((e) => e.slice()), n = 0
    for (let r = 0; r < 24 && e > 0; r++) {
      if (r % 2 == 0) { for (let e = 1; e < k; e++) H(e, !0) }
      else for (let e = k - 2; e >= 0; e--) H(e, !1)
      ne()
      let i = V()
      if (i < e) e = i, t = F.map((e) => e.slice()), n = 0
      else if (++n >= 4) break
    }
    t.forEach((e, t) => F[t] = e), F.forEach(z)
  }
  let re = Array(A.length).fill(0), ie = (e) => re[e], W = (e, t) => j(e).hi + j(t).lo + (j(e).real && j(t).real ? a : a / 2)
  {
    let e = A.length, t = new Set(), n = (t, n) => t < n ? t * e + n : n * e + t
    for (let e = 1; e < k; e++) {
      let r = I(e - 1), i = I(e), a = 0, o = 0
      i.forEach((e, s) => {
        let c = j(e).real ? void 0 : j(e).up.find((e) => !j(e.u).real), l = c ? R(c.u) : r.length
        if (c || s === i.length - 1) {
          for (let e of i.slice(o, s + 1)) {
            for (let r of j(e).up) {
              let i = R(r.u)
              ;(i < a || l < i) && (j(r.u).real || j(e).real) && t.add(n(r.u, e))
            }
          }
          o = s + 1, a = l
        }
      })
    }
    let r = []
    for (let i of [!0, !1]) {
      for (let o of [!0, !1]) {
        let s = i ? F : F.slice().reverse()
        o || (s = s.map((e) => e.slice().reverse()))
        let c = Array(e).fill(0), l = Array(e).fill(0).map((e, t) => t), u = l.slice()
        for (let e of s) e.forEach((e, t) => c[e] = t)
        for (let e of s) {
          let r = -1
          for (let a of e) {
            let e = (i ? j(a).up : j(a).down).map((e) => e.u).sort((e, t) => c[e] - c[t])
            if (!e.length) continue
            let o = (e.length - 1) / 2
            for (let i = Math.floor(o); i <= Math.ceil(o); i++) {
              let o = e[i]
              u[a] === a && r < c[o] && !t.has(n(a, o)) && (u[o] = a, u[a] = l[a] = l[o], r = c[o])
            }
          }
        }
        let d = (e, t) => (o ? j(e).hi + j(t).lo : j(e).lo + j(t).hi) + (j(e).real && j(t).real ? a : a / 2), f = new Map(), p = Array(e).fill(0)
        for (let e of s) {
          for (let t = 1; t < e.length; t++) {
            let n = l[e[t - 1]], r = l[e[t]], i = f.get(n) ?? new Map()
            i.has(r) || (p[r] = p[r] + 1), i.set(r, Math.max(i.get(r) ?? 0, d(e[t - 1], e[t]))), f.set(n, i)
          }
        }
        let m = l.filter((e, t) => e === t).filter((e) => p[e] === 0)
        for (let e = 0; e < m.length; e++) for (let t of f.get(m[e])?.keys() ?? []) (p[t] = p[t] - 1) == 0 && m.push(t)
        let h = Array(e).fill(0)
        for (let e of m) for (let [t, n] of f.get(e) ?? []) h[t] = Math.max(h[t], h[e] + n)
        for (let e = m.length - 1; e >= 0; e--) {
          let t = m[e], n = 1 / 0
          for (let [e, r] of f.get(t) ?? []) n = Math.min(n, h[e] - r)
          n !== 1 / 0 && (h[t] = Math.max(h[t], n))
        }
        r.push(l.map((e) => o ? h[e] : -h[e]))
      }
    }
    let i = (e) => {
        let t = 1 / 0, n = -1 / 0
        return e.forEach((e, r) => {
          t = Math.min(t, e - j(r).lo), n = Math.max(n, e + j(r).hi)
        }),
          [t, n]
      },
      o = r.map((e) => i(e)[1] - i(e)[0]),
      s = r[o.indexOf(Math.min(...o))],
      [c, l] = i(s)
    r.forEach((t, n) => {
      let [r, a] = i(t), o = n % 2 == 0 ? c - r : l - a
      for (let n = 0; n < e; n++) t[n] = t[n] + o
    })
    for (let t = 0; t < e; t++) {
      let n = r.map((e) => e[t]).sort((e, t) => e - t)
      re[t] = e ? (n[1] + n[2]) / 2 : 0
    }
  }
  F.forEach((e) => {
    let t = e.length
    if (!t) return
    let n = Array(t).fill(0)
    for (let r = 1; r < t; r++) n[r] = n[r - 1] + W(e[r - 1], e[r])
    let r = []
    e.forEach((e, t) => {
      for (r.push({ w: 1, s: 1 * (ie(e) - n[t]), n: 1 }); r.length > 1;) {
        let e = r[r.length - 2], t = r[r.length - 1]
        if (e.s / e.w <= t.s / t.w) break
        r.pop(), e.w += t.w, e.s += t.s, e.n += t.n
      }
    })
    let i = 0
    for (let t of r) for (let r = 0; r < t.n; r++, i++) re[e[i]] = t.s / t.w + n[i]
  })
  let G = Array(A.length).fill(0)
  {
    let e = F.map((e) => e.reduce((e, t) => Math.max(e, j(t).fs), 0)), t = 0
    F.forEach((n, r) => {
      r && (t += e[r - 1] / 2 + i / 2 + e[r] / 2)
      for (let e of n) G[e] = t
    })
  }
  let K = (e) => [G[e], re[e]],
    ae = [],
    q = (e, t, n) => {
      let r = (t) => e[t],
        i = e.length,
        a = e.map((e, n) => t[n] ?? (n === 0 ? Vt(r(1)[0] - r(0)[0], r(1)[1] - r(0)[1]) : Vt(r(n)[0] - r(n - 1)[0], r(n)[1] - r(n - 1)[1]))),
        o = [r(0)]
      for (let e = 0; e + 1 < i; e++) {
        let t = r(e),
          i = r(e + 1),
          s = a[e],
          c = a[e + 1],
          l = Math.hypot(i[0] - t[0], i[1] - t[1]),
          u = n[e] ? Math.abs(i[0] - t[0]) * .5 : l * .4,
          d = n[e + 1] ? Math.abs(i[0] - t[0]) * .5 : l * .4
        o.push([t[0] + s[0] * u, t[1] + s[1] * u], [i[0] - c[0] * d, i[1] - c[1] * d], i)
      }
      return o
    },
    J = (e, t) => Math.abs(e[1]) * h(t) / 2 + Math.abs(e[0]) * g(t) / 2 + 4,
    oe = (e, t, n) => {
      let r = e[3 * t],
        i = e[3 * t + 1],
        a = e[3 * t + 2],
        o = e[3 * t + 3],
        s = 1 - n,
        c = (e) => s * s * s * r[e] + 3 * s * s * n * i[e] + 3 * s * n * n * a[e] + n * n * n * o[e],
        l = (e) => 3 * s * s * (i[e] - r[e]) + 6 * s * n * (a[e] - i[e]) + 3 * n * n * (o[e] - a[e])
      return { at: [c(0), c(1)], tan: Vt(l(0), l(1)) }
    },
    se = (e) => `${Math.min(e.e.s, e.e.t)} ${Math.max(e.e.s, e.e.t)}`,
    Y = new Map()
  for (let e of M) e.flat || Y.set(se(e), (Y.get(se(e)) ?? 0) + 1)
  let ce = new Map()
  {
    let e = new Map()
    for (let t of M) {
      if (!t.flat) continue
      let n = `${Math.min(t.e.s, t.e.t)} ${Math.max(t.e.s, t.e.t)}`
      e.set(n, [...e.get(n) ?? [], t])
    }
    for (let t of e.values()) {
      let e = Math.max(18, ...t.map((e) => g(e.e.i) + 10))
      t.forEach((t, n) => ce.set(t, n * e))
    }
  }
  for (let e of M) {
    let { s: t, t: n, i: r } = e.e, i = K(t), a = K(n)
    if (e.flat) {
      let o = Math.max(j(t).fs, j(n).fs) / 2 + 22 + (ce.get(e) ?? 0),
        s = [(i[0] + a[0]) / 2 + o, (i[1] + a[1]) / 2],
        c = P(t, i, s),
        l = P(n, a, s),
        u = Vt(l[0] - c[0], l[1] - c[1]),
        d = q([c, s, l], [null, u, null], [!1, !1, !1])
      ae.push({ i: r, pts: d, label: [s[0] + J(u, r), s[1]], back: !1, self: !1 })
      continue
    }
    let o = (e.back ? e.chain.slice().reverse() : e.chain).slice(1, -1).filter((t) => j(t).layer % 2 == 0 || t === e.labelNode || (Y.get(se(e)) ?? 0) > 1).map(
        K,
      ),
      s = P(t, i, o[0] ?? a),
      c = P(n, a, o[o.length - 1] ?? i),
      l = [s, ...o, c],
      u = l.length - 1,
      d = e.back ? -1 : 1,
      f = q(l, l.map((e, t) => t === 0 || t === u ? null : [d, 0]), l.map((e, t) => t > 0 && t < u)),
      p
    if (e.labelNode >= 0) {
      let t = K(e.labelNode)
      p = [t[0], t[1] - g(r) / 2 - 4]
    } else {
      let e = (f.length - 1) / 3, { at: t, tan: n } = e % 2 ? oe(f, (e - 1) / 2, .5) : oe(f, e / 2, 0), i = [-n[1], n[0]]
      i[1] > 0 && (i = [-i[0], -i[1]])
      let a = J(n, r)
      p = [t[0] + i[0] * a, t[1] + i[1] * a]
    }
    ae.push({ i: r, pts: f, label: p, back: e.back, self: !1 })
  }
  {
    let e = Array(s).fill(0)
    for (let t of v) {
      let n = ee(t.s, e[t.s], K(t.s))
      e[t.s] = e[t.s] + 1
      let r = oe(n, 0, .5).at
      ae.push({ i: t.i, pts: n, label: [r[0], r[1] - g(t.i) / 2 - 4], back: !1, self: !0 })
    }
  }
  ae.sort((e, t) => e.i - t.i)
  let le = (e) => r ? [e[0], e[1]] : [e[1], e[0]],
    X = 1 / 0,
    ue = 1 / 0,
    de = -1 / 0,
    fe = -1 / 0,
    pe = (e, t, n, r) => {
      X = Math.min(X, e), ue = Math.min(ue, t), de = Math.max(de, n), fe = Math.max(fe, r)
    },
    me = e.map((e, t) => {
      let n = le(K(t))
      return pe(n[0] - e.width / 2, n[1] - e.height / 2, n[0] + e.width / 2, n[1] + e.height / 2), n
    }),
    he = ae.map((e) => {
      let t = e.pts.map(le)
      for (let [e, n] of t) pe(e, n, e, n)
      let n = le(e.label), r = l(e.i).labelWidth ?? 0, i = l(e.i).labelHeight ?? 0
      return pe(n[0] - r / 2, n[1] - i / 2, n[0] + r / 2, n[1] + i / 2), { d: e, pts: t, label: n }
    })
  Number.isFinite(X) || (X =
    ue =
    de =
    fe =
      0)
  let ge = o - X, _e = o - ue, Z = (e) => Math.round(e * 100) / 100, ve = (e) => `${Z(e[0])} ${Z(e[1])}`
  return {
    nodes: e.map((e, t) => ({ ...e, x: me[t][0] + ge, y: me[t][1] + _e, layer: D(t) })),
    edges: he.map(({ d: e, pts: t, label: n }) => {
      let r = l(e.i), i = t.map(([e, t]) => [e + ge, t + _e]), a = `M ${ve(i[0])}`
      for (let e = 1; e + 2 < i.length; e += 3) a += ` C ${ve(i[e])}, ${ve(i[e + 1])}, ${ve(i[e + 2])}`
      let o = i[i.length - 1], s = i[i.length - 2]
      return {
        id: r.id,
        from: r.from,
        to: r.to,
        path: a,
        points: i,
        arrow: { x: o[0], y: o[1], angle: Math.atan2(o[1] - s[1], o[0] - s[0]) * 180 / Math.PI },
        label: { x: n[0] + ge, y: n[1] + _e },
        back: e.back,
        self: e.self,
      }
    }),
    width: de - X + 2 * o,
    height: fe - ue + 2 * o,
  }
}
var Gt = { name: `arrow-right`, size: 24, node: [[`path`, { d: `M5 12h14` }], [`path`, { d: `m12 5 7 7-7 7` }]] }
Gt.node
var Kt = new Set([`$$slots`, `$$events`, `$$legacy`])
function qt(e, t) {
  let n = j(t, Kt)
  R(
    e,
    S(() => n, {
      get icon() {
        return Gt
      },
    }),
  )
}
var Jt = { name: `arrow-down`, size: 24, node: [[`path`, { d: `M12 5v14` }], [`path`, { d: `m19 12-7 7-7-7` }]] }
Jt.node
var Yt = new Set([`$$slots`, `$$events`, `$$legacy`])
function Xt(e, t) {
  let n = j(t, Yt)
  R(
    e,
    S(() => n, {
      get icon() {
        return Jt
      },
    }),
  )
}
var Zt = { name: `arrow-left`, size: 24, node: [[`path`, { d: `m12 19-7-7 7-7` }], [`path`, { d: `M19 12H5` }]] }
Zt.node
var Qt = new Set([`$$slots`, `$$events`, `$$legacy`])
function $t(e, t) {
  let n = j(t, Qt)
  R(
    e,
    S(() => n, {
      get icon() {
        return Zt
      },
    }),
  )
}
var en = { name: `arrow-up`, size: 24, node: [[`path`, { d: `m5 12 7-7 7 7` }], [`path`, { d: `M12 19V5` }]] }
en.node
var tn = new Set([`$$slots`, `$$events`, `$$legacy`])
function nn(e, t) {
  let n = j(t, tn)
  R(
    e,
    S(() => n, {
      get icon() {
        return en
      },
    }),
  )
}
var rn = {
  name: `wand-sparkles`,
  size: 24,
  node: [
    [`path`, {
      d: `m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72`,
    }],
    [`path`, { d: `m14 7 3 3` }],
    [`path`, { d: `M5 6v4` }],
    [`path`, { d: `M19 14v4` }],
    [`path`, { d: `M10 2v2` }],
    [`path`, { d: `M7 8H3` }],
    [`path`, { d: `M21 16h-4` }],
    [`path`, { d: `M11 3H9` }],
  ],
  aliases: [`wand-2`],
}
rn.node
var an = new Set([`$$slots`, `$$events`, `$$legacy`])
function on(e, t) {
  let n = j(t, an)
  R(
    e,
    S(() => n, {
      get icon() {
        return rn
      },
    }),
  )
}
var sn = {
  name: `fold-horizontal`,
  size: 24,
  node: [
    [`path`, { d: `M2 12h6` }],
    [`path`, { d: `M22 12h-6` }],
    [`path`, { d: `M12 2v2` }],
    [`path`, { d: `M12 8v2` }],
    [`path`, { d: `M12 14v2` }],
    [`path`, { d: `M12 20v2` }],
    [`path`, { d: `m19 9-3 3 3 3` }],
    [`path`, { d: `m5 15 3-3-3-3` }],
  ],
}
sn.node
var cn = new Set([`$$slots`, `$$events`, `$$legacy`])
function ln(e, t) {
  let n = j(t, cn)
  R(
    e,
    S(() => n, {
      get icon() {
        return sn
      },
    }),
  )
}
var un = {
  name: `unfold-horizontal`,
  size: 24,
  node: [
    [`path`, { d: `M16 12h6` }],
    [`path`, { d: `M8 12H2` }],
    [`path`, { d: `M12 2v2` }],
    [`path`, { d: `M12 8v2` }],
    [`path`, { d: `M12 14v2` }],
    [`path`, { d: `M12 20v2` }],
    [`path`, { d: `m19 15 3-3-3-3` }],
    [`path`, { d: `m5 9-3 3 3 3` }],
  ],
}
un.node
var dn = new Set([`$$slots`, `$$events`, `$$legacy`])
function fn(e, t) {
  let n = j(t, dn)
  R(
    e,
    S(() => n, {
      get icon() {
        return un
      },
    }),
  )
}
var pn = {
  name: `zoom-in`,
  size: 24,
  node: [[`circle`, { cx: `11`, cy: `11`, r: `8` }], [`line`, { x1: `21`, x2: `16.65`, y1: `21`, y2: `16.65` }], [`line`, {
    x1: `11`,
    x2: `11`,
    y1: `8`,
    y2: `14`,
  }], [`line`, { x1: `8`, x2: `14`, y1: `11`, y2: `11` }]],
}
pn.node
var mn = new Set([`$$slots`, `$$events`, `$$legacy`])
function hn(e, t) {
  let n = j(t, mn)
  R(
    e,
    S(() => n, {
      get icon() {
        return pn
      },
    }),
  )
}
var gn = {
  name: `zoom-out`,
  size: 24,
  node: [[`circle`, { cx: `11`, cy: `11`, r: `8` }], [`line`, { x1: `21`, x2: `16.65`, y1: `21`, y2: `16.65` }], [`line`, {
    x1: `8`,
    x2: `14`,
    y1: `11`,
    y2: `11`,
  }]],
}
gn.node
var _n = new Set([`$$slots`, `$$events`, `$$legacy`])
function vn(e, t) {
  let n = j(t, _n)
  R(
    e,
    S(() => n, {
      get icon() {
        return gn
      },
    }),
  )
}
var yn = {
  name: `scan`,
  size: 24,
  node: [[`path`, { d: `M3 7V5a2 2 0 0 1 2-2h2` }], [`path`, { d: `M17 3h2a2 2 0 0 1 2 2v2` }], [`path`, { d: `M21 17v2a2 2 0 0 1-2 2h-2` }], [`path`, {
    d: `M7 21H5a2 2 0 0 1-2-2v-2`,
  }]],
}
yn.node
var bn = new Set([`$$slots`, `$$events`, `$$legacy`])
function xn(e, t) {
  let n = j(t, bn)
  R(
    e,
    S(() => n, {
      get icon() {
        return yn
      },
    }),
  )
}
var Sn = {
  name: `network`,
  size: 24,
  node: [
    [`rect`, { x: `16`, y: `16`, width: `6`, height: `6`, rx: `1` }],
    [`rect`, { x: `2`, y: `16`, width: `6`, height: `6`, rx: `1` }],
    [`rect`, { x: `9`, y: `2`, width: `6`, height: `6`, rx: `1` }],
    [`path`, { d: `M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3` }],
    [`path`, { d: `M12 12V8` }],
  ],
}
Sn.node
var Cn = new Set([`$$slots`, `$$events`, `$$legacy`])
function wn(e, t) {
  let n = j(t, Cn)
  R(
    e,
    S(() => n, {
      get icon() {
        return Sn
      },
    }),
  )
}
var Tn = {
  name: `orbit`,
  size: 24,
  node: [
    [`path`, { d: `M20.341 6.484A10 10 0 0 1 10.266 21.85` }],
    [`path`, { d: `M3.659 17.516A10 10 0 0 1 13.74 2.152` }],
    [`circle`, { cx: `12`, cy: `12`, r: `3` }],
    [`circle`, { cx: `19`, cy: `5`, r: `2` }],
    [`circle`, { cx: `5`, cy: `19`, r: `2` }],
  ],
}
Tn.node
var En = new Set([`$$slots`, `$$events`, `$$legacy`])
function Dn(e, t) {
  let n = j(t, En)
  R(
    e,
    S(() => n, {
      get icon() {
        return Tn
      },
    }),
  )
}
var On = {
  name: `atom`,
  size: 24,
  node: [[`circle`, { cx: `12`, cy: `12`, r: `1` }], [`path`, {
    d: `M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z`,
  }], [`path`, { d: `M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z` }]],
}
On.node
var kn = new Set([`$$slots`, `$$events`, `$$legacy`])
function An(e, t) {
  let n = j(t, kn)
  R(
    e,
    S(() => n, {
      get icon() {
        return On
      },
    }),
  )
}
var jn = {
  name: `grid-3x3`,
  size: 24,
  node: [
    [`rect`, { width: `18`, height: `18`, x: `3`, y: `3`, rx: `2` }],
    [`path`, { d: `M3 9h18` }],
    [`path`, { d: `M3 15h18` }],
    [`path`, { d: `M9 3v18` }],
    [`path`, { d: `M15 3v18` }],
  ],
  aliases: [`grid`, `grid-3-x-3`],
}
jn.node
var Mn = new Set([`$$slots`, `$$events`, `$$legacy`])
function Nn(e, t) {
  let n = j(t, Mn)
  R(
    e,
    S(() => n, {
      get icon() {
        return jn
      },
    }),
  )
}
function Pn(e, t, n = {}) {
  let r = n.gap ?? 90, i = n.margin ?? 24, a = e.nodes.map((e) => ({ ...e }))
  return a.length === 0 ? e : (t === `radial` ? Fn(a, r) : t === `grid` ? In(a, r) : Ln(a, e.edges, r), zn(a, Rn(a, e.edges), i))
}
function Fn(e, t) {
  let n = new Map()
  for (let t of e) n.set(t.layer, [...n.get(t.layer) ?? [], t])
  ;[...n.entries()].sort((e, t) => e[0] - t[0]).forEach(([, e], n) => {
    e.sort((e, t) => e.x + e.y - (t.x + t.y))
    let r = n === 0 && e.length === 1 ? 0 : (n + 1) * t
    e.forEach((t, i) => {
      let a = -Math.PI / 2 + 2 * Math.PI * i / e.length + n * .35
      t.x = r * Math.cos(a), t.y = r * Math.sin(a)
    })
  })
}
function In(e, t) {
  let n = [...e].sort((e, t) => e.layer - t.layer || e.x + e.y - (t.x + t.y)), r = Math.max(1, Math.ceil(Math.sqrt(n.length)))
  n.forEach((e, n) => {
    e.x = n % r * t * 1.4, e.y = Math.floor(n / r) * t
  })
}
function Ln(e, t, n) {
  let r = new Map(e.map((e, t) => [e.id, t])),
    i = t.filter((e) => !e.self).map((e) => [r.get(e.from), r.get(e.to)]).filter(([e, t]) => e !== void 0 && t !== void 0),
    a = n,
    o = n
  for (let t = 0; t < 300; t++) {
    let t = e.map(() => [0, 0])
    for (let n = 0; n < e.length; n++) {
      for (let r = n + 1; r < e.length; r++) {
        let i = e[n].x - e[r].x, o = e[n].y - e[r].y
        i === 0 && o === 0 && (i = .01 * (n - r), o = .01)
        let s = Math.max(1, Math.hypot(i, o)), c = a * a / s
        t[n][0] += i / s * c, t[n][1] += o / s * c, t[r][0] -= i / s * c, t[r][1] -= o / s * c
      }
    }
    for (let [n, r] of i) {
      let i = e[n].x - e[r].x, o = e[n].y - e[r].y, s = Math.max(1, Math.hypot(i, o)), c = s * s / a
      t[n][0] -= i / s * c, t[n][1] -= o / s * c, t[r][0] += i / s * c, t[r][1] += o / s * c
    }
    e.forEach((e, n) => {
      let [r, i] = t[n], a = Math.max(1e-9, Math.hypot(r, i))
      e.x += r / a * Math.min(a, o), e.y += i / a * Math.min(a, o)
    }), o = Math.max(.5, o * .97)
  }
}
function Rn(e, t) {
  let n = new Map(e.map((e) => [e.id, e]))
  return t.map((e) => {
    let t = n.get(e.from), r = n.get(e.to)
    if (!t || !r) return e
    if (e.self || t === r) {
      let n = t.height / 2, r = [[t.x - 6, t.y - n], [t.x - 26, t.y - n - 34], [t.x + 26, t.y - n - 34], [t.x + 6, t.y - n]]
      return { ...e, points: r, path: Pt(r), arrow: Ft(r), label: { x: t.x, y: t.y - n - 34 } }
    }
    let i = r.x - t.x,
      a = r.y - t.y,
      o = Math.max(1, Math.hypot(i, a)),
      s = i / o,
      c = a / o,
      l = Math.min(t.width, t.height) / 2,
      u = Math.min(r.width, r.height) / 2,
      d = [t.x + s * l, t.y + c * l],
      f = [r.x - s * u, r.y - c * u],
      p = o / 7,
      m = -c * p,
      h = s * p,
      g = [d, [d[0] + i / 3 + m, d[1] + a / 3 + h], [f[0] - i / 3 + m, f[1] - a / 3 + h], f]
    return { ...e, points: g, path: Pt(g), arrow: Ft(g), label: { x: (d[0] + f[0]) / 2 + m, y: (d[1] + f[1]) / 2 + h - 6 } }
  })
}
function zn(e, t, n) {
  let r = 1 / 0,
    i = 1 / 0,
    a = -1 / 0,
    o = -1 / 0,
    s = (e, t) => {
      r = Math.min(r, e), i = Math.min(i, t), a = Math.max(a, e), o = Math.max(o, t)
    }
  for (let t of e) s(t.x - t.width / 2, t.y - t.height / 2), s(t.x + t.width / 2, t.y + t.height / 2)
  for (let e of t) for (let t of e.points) s(t[0], t[1])
  let c = n - r, l = n - i, u = (e) => [e[0] + c, e[1] + l]
  return {
    width: a - r + 2 * n,
    height: o - i + 2 * n,
    nodes: e.map((e) => ({ ...e, x: e.x + c, y: e.y + l })),
    edges: t.map((e) => {
      let t = e.points.map(u)
      return { ...e, points: t, path: Pt(t), arrow: Ft(t), label: { x: e.label.x + c, y: e.label.y + l } }
    }),
  }
}
var Bn = (e, t, n) => e + (t - e) * n
function Vn(e, t, n) {
  let r = new Map(e.nodes.map((e) => [e.id, e])), i = new Map(e.edges.map((e) => [e.id, e]))
  return {
    width: Bn(e.width, t.width, n),
    height: Bn(e.height, t.height, n),
    nodes: t.nodes.map((e) => {
      let t = r.get(e.id)
      return t ? { ...e, x: Bn(t.x, e.x, n), y: Bn(t.y, e.y, n) } : e
    }),
    edges: t.edges.map((e) => {
      let t = i.get(e.id)
      if (!t || t.points.length !== e.points.length) return e
      let r = e.points.map((e, r) => [Bn(t.points[r][0], e[0], n), Bn(t.points[r][1], e[1], n)])
      return { ...e, points: r, path: Pt(r), arrow: Ft(r), label: { x: Bn(t.label.x, e.label.x, n), y: Bn(t.label.y, e.label.y, n) } }
    }),
  }
}
function Hn() {
  if (globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches) return 0
  let e = getComputedStyle(document.documentElement).getPropertyValue(`--motion-duration-normal`).trim(), t = parseFloat(e)
  return Number.isFinite(t) ? e.endsWith(`ms`) ? t : t * 1e3 : 0
}
var Un = f(`<button><!></button>`),
  Wn = f(`<!> <span class="gap svelte-1c86fhp"></span>`, 1),
  Gn = f(`<button class="ico word svelte-1c86fhp" aria-label="Fit" title="Fit the whole drawing in the card"><!><span>Fit</span></button>`),
  Kn = e(`<path></path>`),
  qn = e(`<text text-anchor="middle"> </text>`),
  Jn = e(`<title> </title>`),
  Yn = e(`<g><path class="line svelte-1c86fhp"></path><!><!><!></g>`),
  Xn = e(`<circle class="initial svelte-1c86fhp" r="8"></circle>`),
  Zn = e(`<rect class="shape svelte-1c86fhp" rx="12"></rect><text class="nlabel svelte-1c86fhp" y="4" text-anchor="middle"> </text>`, 1),
  Qn = e(`<circle class="halo svelte-1c86fhp" r="17"></circle><circle class="disc svelte-1c86fhp" r="11"></circle>`, 1),
  $n = e(`<tspan class="aarg svelte-1c86fhp" dx="6"> </tspan>`),
  er = e(`<circle class="maybe svelte-1c86fhp" r="6"></circle><text class="aword svelte-1c86fhp" y="4"> <!></text>`, 1),
  tr = e(`<circle class="dot svelte-1c86fhp" r="7"></circle>`),
  nr = e(`<text class="pname svelte-1c86fhp" y="4" text-anchor="start"> </text>`),
  rr = e(`<text class="pname svelte-1c86fhp" text-anchor="middle"> </text>`),
  ir = e(`<!><!>`, 1),
  ar = e(`<circle class="shape svelte-1c86fhp"></circle><text class="nlabel svelte-1c86fhp" y="4" text-anchor="middle"> </text>`, 1),
  or = e(`<tspan> </tspan>`),
  sr = e(`<text class="nsub svelte-1c86fhp" text-anchor="start"></text>`),
  cr = e(`<tspan x="0"> </tspan>`),
  lr = e(`<text class="nsub svelte-1c86fhp" text-anchor="middle"></text>`),
  ur = e(
    `<g role="button" tabindex="0"><circle class="hit svelte-1c86fhp" r="9"></circle><circle class="pinhead svelte-1c86fhp" cy="-2" r="3.6"></circle><line class="pinneedle svelte-1c86fhp" x1="0" y1="1.5" x2="0" y2="7"></line><title> </title></g>`,
  ),
  dr = e(
    `<g role="button" tabindex="0"><circle class="hit svelte-1c86fhp" r="9"></circle><path class="starshape svelte-1c86fhp" d="M0,-5 L1.5,-1.6 L5,-1.6 L2.2,0.7 L3.2,4.4 L0,2.2 L-3.2,4.4 L-2.2,0.7 L-5,-1.6 L-1.5,-1.6 Z"></path><title> </title></g>`,
  ),
  fr = e(`<g class="place svelte-1c86fhp"><g role="button" tabindex="0"><rect class="pad svelte-1c86fhp"></rect><!><!><!></g><!><!></g>`),
  pr = f(`<div><svg role="group"><!><!></svg></div>`),
  mr = f(
    `<div class="graph svelte-1c86fhp"><div class="controls svelte-1c86fhp" role="toolbar"><!> <!> <span class="gap svelte-1c86fhp"></span> <button class="ico svelte-1c86fhp" aria-label="Closer together" title="Closer together"><!></button> <button class="ico svelte-1c86fhp" aria-label="Further apart" title="Further apart"><!></button> <span class="sep svelte-1c86fhp"></span> <button class="ico svelte-1c86fhp" aria-label="Zoom out" title="Zoom out"><!></button> <span role="status"> </span> <button class="ico svelte-1c86fhp" aria-label="Zoom in" title="Zoom in"><!></button> <!></div> <div><!></div></div>`,
  )
function hr(e, a) {
  d(a, !0)
  let l = N(a, `notation`, 3, `directed-graph`),
    f = N(a, `direction`, 3, `horizontal`),
    p = N(a, `pinned`, 19, () => new Set()),
    m = N(a, `bookmarked`, 19, () => new Set()),
    h = N(a, `follow`, 3, null),
    g = N(a, `autofit`, 3, !1),
    v = N(a, `stable`, 3, !1),
    S = N(a, `grow`, 3, !1),
    w = K(() => l() === `uml-state-machine`),
    k = K(() => l() === `path`),
    A = (e) => (e.cls ?? ``).split(` `).includes(`ahead`),
    j = (e) => (e.cls ?? ``).split(` `).includes(`current`),
    ee = K(() => Math.max(0, ...a.edges.filter((e) => !(e.cls ?? ``).includes(`ahead`)).map((e) => e.label ? e.label.length * 6.6 : 0))),
    F = K(() =>
      Math.max(
        0,
        ...a.nodes.map((e) =>
          e.sub
            ? Math.max(
              ...e.sub.split(`
`).map((e) => e.length),
            ) * 6.2
            : 0
        ),
      )
    ),
    R = (e) =>
      e.kind === `initial`
        ? { width: 18, height: 18 }
        : T(w)
        ? { width: Math.max(64, 18 + e.label.length * 8), height: 36 }
        : T(k)
        ? j(e) ? { width: 26, height: 26 } : { width: 16, height: 16 }
        : { width: 34, height: 34 },
    z = q(0),
    te = q(0),
    B = q(J(re(() => a.orient ?? (f() === `vertical` ? `down` : `right`)))),
    V = q(1),
    H = K(() => T(B) === `auto` ? T(te) > T(z) * 1.15 ? `down` : `right` : T(B)),
    ne = K(() => T(H) === `down` || T(H) === `up` ? `vertical` : `horizontal`),
    ie = K(() =>
      Wt(
        a.nodes.map((e) => ({ id: e.id, ...R(e), shape: e.kind === `initial` || !T(w) ? `circle` : `rounded` })),
        a.edges.map((e) => ({
          id: e.id,
          from: e.from,
          to: e.to,
          labelWidth: e.label ? Math.min(150, e.label.length * 6.5) : 0,
          labelHeight: e.label ? 14 : 0,
        })),
        {
          direction: T(ne),
          incremental: v(),
          layerGap: T(V) *
            (T(w) ? 96 : T(k) ? T(ne) === `horizontal` ? Math.max(90, Math.min(150, T(ee) + 24)) : 64 : T(ne) === `horizontal` ? Math.max(84, T(F) + 30) : 76),
          nodeGap: T(V) * (T(w) ? 34 : T(k) ? T(ne) === `horizontal` ? 22 : 60 : T(F) > 0 ? T(ne) === `horizontal` ? 58 : T(F) + 24 : 40),
          ...a.order ? { order: a.order } : {},
          ...a.nodes.some((e) => e.rank !== void 0) ? { rank: Object.fromEntries(a.nodes.filter((e) => e.rank !== void 0).map((e) => [e.id, e.rank])) } : {},
        },
      )
    ),
    oe = (e, t, n) => {
      if (!t && !n) return e
      let r = (n) => t ? e.width - n : n, i = (t) => n ? e.height - t : t, a = ([e, t]) => [r(e), i(t)]
      return {
        ...e,
        nodes: e.nodes.map((e) => ({ ...e, x: r(e.x), y: i(e.y) })),
        edges: e.edges.map((e) => {
          let t = e.points.map(a)
          return { ...e, points: t, path: Pt(t), arrow: Ft(t), label: { x: r(e.label.x), y: i(e.label.y) } }
        }),
      }
    },
    se = (e) => {
      let t = a.edges.find((t) => t.id === e)
      return t?.label ? t.label.length * (T(k) ? 6.6 : 6) : 0
    },
    Y = (e) => {
      let t = T(me).get(e)
      return t ? (t.label.length + (t.sub?.length ?? 0)) * 6.6 + 12 : 0
    },
    ce = K(() =>
      Bt(T(ie), T(ne), {
        ...T(k)
          ? {
            fan: a.nodes.filter(A).map((e) => e.id),
            fanFrom: a.nodes.find(j)?.id ?? null,
            avoid: a.nodes.filter((e) => (e.cls ?? ``).split(` `).includes(`faded`)).map((e) => e.id),
          }
          : {},
        fanWidth: Y,
        labelWidth: se,
      })
    ),
    X = q(`layered`),
    ue = K(() => T(X) === `layered` ? oe(T(ce), T(H) === `left`, T(H) === `up`) : Pn(T(ie), T(X), { gap: 90 * T(V) })),
    fe = q({ nodes: [], edges: [], width: 0, height: 0 }),
    pe = 0
  O(() => {
    let e = T(ue), t = re(() => T(fe))
    cancelAnimationFrame(pe)
    let n = Hn()
    if (n <= 0 || t.nodes.length === 0) {
      D(fe, e)
      return
    }
    let r = performance.now(),
      i = (a) => {
        let o = Math.min(1, (a - r) / n)
        D(fe, Vn(t, e, 1 - (1 - o) * (1 - o))), o < 1 && (pe = requestAnimationFrame(i))
      }
    return pe = requestAnimationFrame(i), () => cancelAnimationFrame(pe)
  })
  let me = K(() => new Map(a.nodes.map((e) => [e.id, e]))),
    he = K(() => {
      let e = new Map(), t = new Map()
      for (let n of a.edges) {
        if (n.from !== n.to) continue
        let r = e.get(n.from) ?? 0
        t.set(n.id, r), e.set(n.from, r + 1)
      }
      return t
    }),
    ge = K(() => new Map(a.edges.map((e) => [e.id, e]))),
    _e = globalThis.matchMedia?.(`(pointer: coarse)`).matches ?? !1,
    Z = q(J(re(() => g() && !_e ? null : 1))),
    ve = q(void 0),
    ye = () => D(Z, null),
    be = (e) => D(Z, Math.max(.2, Math.min(4, (T(Z) ?? 1) * e)), !0),
    Q = K(() => T(w) ? 8 : T(k) ? 20 : Math.max(8, T(F) / 2 - 10)),
    xe = K(() => T(ue).width + 2 * T(Q)),
    Se = K(() => T(ue).height + 2 * T(Q)),
    Ce = q(void 0),
    we = null
  O(() => {
    let e = h()
    if (!e || e === we || T(Z) === null || !T(Ce)) return
    we = e
    let t = T(Ce)
    setTimeout(() => {
      let n = [...t.querySelectorAll(`g.node`)].find((t) => t.dataset.id === e), r = t.closest(`.pan`)
      if (!n || !r) return
      let i = n.getBoundingClientRect(), a = r.getBoundingClientRect()
      r.scrollTo({
        left: r.scrollLeft + i.left + i.width / 2 - a.left - a.width / 2,
        top: r.scrollTop + i.top + i.height / 2 - a.top - a.height / 2,
        behavior: `smooth`,
      })
    }, Hn())
  })
  let Te = (e, t, n) => {
    let r = n * Math.PI / 180,
      i = (n, i) => {
        let a = r + Math.PI + i * .42
        return `${e + Math.cos(a) * n},${t + Math.sin(a) * n}`
      }
    return T(w) ? `M ${i(9, -1)} L ${e},${t} L ${i(9, 1)}` : `M ${i(9, -1)} L ${e},${t} L ${i(9, 1)} Z`
  }
  var Ee = mr(),
    De = P(Ee),
    Oe = P(De),
    ke = (e) => {
      var r = Wn(), a = M(r)
      _(
        a,
        17,
        () => [[`layered`, `In layers, along the flow`, wn], [`radial`, `Around a centre`, Dn], [`force`, `As springs: linked nodes together`, An], [
          `grid`,
          `In rows`,
          Nn,
        ]],
        ([e, t, n]) => e,
        (e, t) => {
          var r = K(() => u(T(t), 3))
          let a = () => T(r)[0], o = () => T(r)[1], s = () => T(r)[2]
          var l = Un()
          let d
          var f = P(l)
          le(f, {
            children: (e, t) => {
              var r = x(), i = M(r)
              n(i, s, (e, t) => {
                t(e, {})
              }), b(e, r)
            },
            $$slots: { default: !0 },
          }),
            L(l),
            W(() => {
              d = c(l, 1, `ico svelte-1c86fhp`, null, d, { on: T(X) === a() }), i(l, `aria-label`, o()), i(l, `title`, o()), i(l, `aria-pressed`, T(X) === a())
            }),
            U(`click`, l, () => D(X, a(), !0)),
            b(e, l)
        },
      ),
        t(2),
        b(e, r)
    }
  s(Oe, (e) => {
    T(k) || e(ke)
  })
  var Ae = G(Oe, 2),
    je = (e) => {
      var t = x(), r = M(t)
      _(
        r,
        17,
        () => [[`right`, `Flow left to right`, qt], [`down`, `Flow top to bottom`, Xt], [`left`, `Flow right to left`, $t], [`up`, `Flow bottom to top`, nn], [
          `auto`,
          `Flow as the card's shape suits`,
          on,
        ]],
        ([e, t, n]) => e,
        (e, t) => {
          var r = K(() => u(T(t), 3))
          let a = () => T(r)[0], o = () => T(r)[1], s = () => T(r)[2]
          var l = Un()
          let d
          var f = P(l)
          le(f, {
            children: (e, t) => {
              var r = x(), i = M(r)
              n(i, s, (e, t) => {
                t(e, {})
              }), b(e, r)
            },
            $$slots: { default: !0 },
          }),
            L(l),
            W(() => {
              d = c(l, 1, `ico svelte-1c86fhp`, null, d, { on: T(B) === a() }), i(l, `aria-label`, o()), i(l, `title`, o()), i(l, `aria-pressed`, T(B) === a())
            }),
            U(`click`, l, () => D(B, a(), !0)),
            b(e, l)
        },
      ), b(e, t)
    }
  s(Ae, (e) => {
    T(X) === `layered` && e(je)
  })
  var Me = G(Ae, 4), $ = P(Me)
  le($, {
    children: (e, t) => {
      ln(e, {})
    },
    $$slots: { default: !0 },
  }), L(Me)
  var Ne = G(Me, 2), Pe = P(Ne)
  le(Pe, {
    children: (e, t) => {
      fn(e, {})
    },
    $$slots: { default: !0 },
  }), L(Ne)
  var Fe = G(Ne, 4), Ie = P(Fe)
  le(Ie, {
    children: (e, t) => {
      vn(e, {})
    },
    $$slots: { default: !0 },
  }), L(Fe)
  var Le = G(Fe, 2)
  let Re
  var ze = C(Le, !0), Be = G(Le, 2), Ve = P(Be)
  le(Ve, {
    children: (e, t) => {
      hn(e, {})
    },
    $$slots: { default: !0 },
  }), L(Be)
  var He = G(Be, 2),
    Ue = (e) => {
      var n = Gn(), r = P(n)
      le(r, {
        children: (e, t) => {
          xn(e, {})
        },
        $$slots: { default: !0 },
      }),
        t(),
        L(n),
        U(`click`, n, ye),
        b(e, n)
    }
  s(He, (e) => {
    T(Z) !== null && e(Ue)
  }), L(De)
  var We = G(De, 2)
  let Ge
  var Ke = P(We)
  de(Ke, {
    get label() {
      return a.label
    },
    class: `pan`,
    ignore: `.node, .mark`,
    get box() {
      return T(ve)
    },
    set box(e) {
      D(ve, e, !0)
    },
    children: (e, n) => {
      var r = pr()
      let l
      var u = P(r)
      let d, f
      var h = P(u)
      _(h, 17, () => T(fe).edges, (e) => e.id, (e, t) => {
        let n = K(() => T(ge).get(T(t).id))
        var r = Yn()
        let a
        var l = P(r),
          u = G(l),
          d = (e) => {
            var n = Kn()
            let r
            W((e) => {
              r = c(n, 0, `head svelte-1c86fhp`, null, r, { open: T(w) }), i(n, `d`, e)
            }, [() => Te(T(t).arrow.x, T(t).arrow.y, T(t).arrow.angle)]), b(e, n)
          }
        s(u, (e) => {
          ;(!T(k) || T(t).back || T(t).self) && e(d)
        })
        var f = G(u),
          p = (e) => {
            var r = qn()
            let a
            var s = C(r, !0)
            W((e) => {
              a = c(r, 0, `elabel svelte-1c86fhp`, null, a, { big: T(k) }), i(r, `x`, T(t).label.x), i(r, `y`, e), o(s, T(n).label)
            }, [() => T(t).label.y - (T(he).get(T(t).id) ?? 0) * 15]), b(e, r)
          }
        s(f, (e) => {
          T(n)?.label && e(p)
        })
        var m = G(f),
          h = (e) => {
            var t = Jn(), r = C(t, !0)
            W(() => o(r, T(n).title)), b(e, t)
          }
        s(m, (e) => {
          T(n)?.title && e(h)
        }),
          L(r),
          W(() => {
            a = c(r, 0, `edge ${T(n)?.cls ?? `` ?? ``}`, `svelte-1c86fhp`, a, { back: T(t).back }), i(l, `d`, T(t).path)
          }),
          b(e, r)
      })
      var g = G(h)
      _(g, 17, () => T(fe).nodes, (e) => e.id, (e, n) => {
        let r = K(() => T(me).get(T(n).id))
        var l = x(),
          u = M(l),
          d = (e) => {
            var l = fr()
            let u
            var d = P(l)
            let f
            var h = P(d),
              g = G(h),
              v = (e) => {
                var t = Xn()
                b(e, t)
              },
              S = (e) => {
                var t = Zn(), a = M(t), s = G(a), c = C(s, !0)
                W(() => {
                  i(a, `x`, -T(n).width / 2), i(a, `y`, -T(n).height / 2), i(a, `width`, T(n).width), i(a, `height`, T(n).height), o(c, T(r).label)
                }), b(e, t)
              },
              E = (e) => {
                var n = ir(),
                  a = M(n),
                  c = (e) => {
                    var n = Qn()
                    t(), b(e, n)
                  },
                  l = K(() => j(T(r))),
                  u = (e) => {
                    var t = er(),
                      n = G(M(t)),
                      a = P(n, !0),
                      c = G(a),
                      l = (e) => {
                        var t = $n(), n = C(t, !0)
                        W(() => o(n, T(r).sub)), b(e, t)
                      }
                    s(c, (e) => {
                      T(r).sub && e(l)
                    }),
                      L(n),
                      W(() => {
                        i(n, `x`, T(H) === `left` ? -14 : 14), i(n, `text-anchor`, T(H) === `left` ? `end` : `start`), o(a, T(r).label)
                      }),
                      b(e, t)
                  },
                  d = K(() => A(T(r))),
                  f = (e) => {
                    var t = tr()
                    b(e, t)
                  }
                s(a, (e) => {
                  T(l) ? e(c) : T(d) ? e(u, 1) : e(f, -1)
                })
                var p = G(a),
                  m = (e) => {
                    var t = x(),
                      n = M(t),
                      a = (e) => {
                        var t = nr(), n = C(t, !0)
                        W((e) => {
                          i(t, `x`, e), o(n, T(r).label)
                        }, [() => j(T(r)) ? 22 : 13]), b(e, t)
                      },
                      c = (e) => {
                        var t = rr(), n = C(t, !0)
                        W((e) => {
                          i(t, `y`, e), o(n, T(r).label)
                        }, [() => j(T(r)) ? 32 : 22]), b(e, t)
                      }
                    s(n, (e) => {
                      T(ne) === `vertical` ? e(a) : e(c, -1)
                    }), b(e, t)
                  },
                  h = K(() => !A(T(r)) && T(r).label)
                s(p, (e) => {
                  T(h) && e(m)
                }), b(e, n)
              },
              D = (e) => {
                var t = ar(), a = M(t), s = G(a), c = C(s, !0)
                W(() => {
                  i(a, `r`, T(n).width / 2), o(c, T(r).label)
                }), b(e, t)
              }
            s(g, (e) => {
              T(r).kind === `initial` ? e(v) : T(w) ? e(S, 1) : T(k) ? e(E, 2) : e(D, -1)
            })
            var O = G(g),
              N = (e) => {
                var t = x(),
                  a = M(t),
                  c = (e) => {
                    var t = sr()
                    _(
                      t,
                      21,
                      () =>
                        T(r).sub.split(`
`),
                      y,
                      (e, t, r) => {
                        var a = or()
                        i(a, `dy`, r === 0 ? 0 : 13)
                        var s = C(a, !0)
                        W(() => {
                          i(a, `x`, T(n).width / 2 + 8), o(s, T(t))
                        }), b(e, a)
                      },
                    ),
                      L(t),
                      W((e) => {
                        i(t, `x`, T(n).width / 2 + 8), i(t, `y`, e)
                      }, [() =>
                        T(r).sub.includes(`
`)
                          ? -3
                          : 4]),
                      b(e, t)
                  },
                  l = (e) => {
                    var t = lr()
                    _(
                      t,
                      21,
                      () =>
                        T(r).sub.split(`
`),
                      y,
                      (e, t, n) => {
                        var r = cr()
                        i(r, `dy`, n === 0 ? 0 : 13)
                        var a = C(r, !0)
                        W(() => o(a, T(t))), b(e, r)
                      },
                    ),
                      L(t),
                      W(() => i(t, `y`, T(n).height / 2 + 14)),
                      b(e, t)
                  }
                s(a, (e) => {
                  T(ne) === `vertical` && T(X) === `layered` ? e(c) : e(l, -1)
                }), b(e, t)
              }
            s(O, (e) => {
              T(r).sub && !T(k) && e(N)
            })
            var ee = G(O),
              F = (e) => {
                var t = Jn(), n = C(t, !0)
                W(() => o(n, T(r).title)), b(e, t)
              }
            s(ee, (e) => {
              T(r).title && e(F)
            }), L(d)
            var R = G(d),
              z = (e) => {
                var t = ur()
                let s
                var l = G(P(t), 3), u = C(l, !0)
                L(t),
                  W((e, r, a) => {
                    s = c(t, 0, `mark pin svelte-1c86fhp`, null, s, { set: e }),
                      i(t, `aria-label`, r),
                      i(t, `transform`, `translate(${T(n).width / 2 - 2}, ${-T(n).height / 2 - 6})`),
                      o(u, a)
                  }, [
                    () => p().has(T(r).id),
                    () => p().has(T(r).id) ? `unpin ${T(r).label}` : `pin ${T(r).label}, so it never fades`,
                    () => p().has(T(r).id) ? `Unpin` : `Pin: it never fades`,
                  ]),
                  U(`click`, t, () => a.onpin?.(T(r).id)),
                  U(`keydown`, t, (e) => e.key === `Enter` && a.onpin?.(T(r).id)),
                  b(e, t)
              }
            s(R, (e) => {
              a.onpin && T(r).kind !== `initial` && e(z)
            })
            var te = G(R),
              B = (e) => {
                var t = dr()
                let s
                var l = G(P(t), 2), u = C(l, !0)
                L(t),
                  W((e, r, a) => {
                    s = c(t, 0, `mark star svelte-1c86fhp`, null, s, { set: e }),
                      i(t, `aria-label`, r),
                      i(t, `transform`, `translate(${-T(n).width / 2 + 2}, ${-T(n).height / 2 - 6})`),
                      o(u, a)
                  }, [
                    () => m().has(T(r).id),
                    () => m().has(T(r).id) ? `remove the bookmark of ${T(r).label}` : `bookmark ${T(r).label}`,
                    () => m().has(T(r).id) ? `Remove the bookmark` : `Bookmark it`,
                  ]),
                  U(`click`, t, () => a.onbookmark?.(T(r).id)),
                  U(`keydown`, t, (e) => e.key === `Enter` && a.onbookmark?.(T(r).id)),
                  b(e, t)
              }
            s(te, (e) => {
              a.onbookmark && T(r).kind !== `initial` && e(B)
            }),
              L(l),
              W((e, t, a, o, s) => {
                u = I(l, ``, u, { transform: `translate(${T(n).x ?? ``}px, ${T(n).y ?? ``}px)` }),
                  i(d, `data-id`, T(r).id),
                  f = c(d, 0, `node ${T(r).cls ?? `` ?? ``}`, `svelte-1c86fhp`, f, { pinned: e }),
                  i(d, `aria-label`, T(r).title ?? T(r).label),
                  i(h, `x`, t),
                  i(h, `y`, a),
                  i(h, `width`, o),
                  i(h, `height`, s)
              }, [
                () => p().has(T(r).id),
                () => -Math.max(T(n).width, 48) / 2,
                () => -Math.max(T(n).height, 48) / 2,
                () => Math.max(T(n).width, 48),
                () => Math.max(T(n).height, 48),
              ]),
              U(`click`, d, () => a.onpick?.(T(r).id)),
              U(`keydown`, d, (e) => e.key === `Enter` && a.onpick?.(T(r).id)),
              b(e, l)
          }
        s(u, (e) => {
          T(r) && e(d)
        }), b(e, l)
      }),
        L(u),
        E(u, (e) => D(Ce, e), () => T(Ce)),
        L(r),
        W(() => {
          l = c(r, 1, `measure svelte-1c86fhp`, null, l, { fitting: T(Z) === null }),
            i(u, `viewBox`, `${-T(Q)} ${-T(Q)} ${T(xe) ?? ``} ${T(Se) ?? ``}`),
            i(u, `aria-label`, a.label),
            d = c(u, 0, `svelte-1c86fhp`, null, d, { fit: T(Z) === null }),
            f = I(u, ``, f, {
              width: T(Z) === null ? void 0 : `calc(${T(xe) * T(Z)}px * var(--text-scale, 1))`,
              height: T(Z) === null ? void 0 : `calc(${T(Se) * T(Z)}px * var(--text-scale, 1))`,
            })
        }),
        b(e, r)
    },
    $$slots: { default: !0 },
  }),
    L(We),
    L(Ee),
    W((e) => {
      i(De, `aria-label`, `${a.label ?? ``}: layout and zoom`),
        Me.disabled = T(V) <= .6,
        Ne.disabled = T(V) >= 2,
        Re = c(Le, 1, `pct svelte-1c86fhp`, null, Re, { quiet: T(Z) === null }),
        i(Le, `title`, T(Z) === null ? `The whole drawing fits the card` : `How large the drawing is drawn`),
        o(ze, e),
        Ge = c(We, 1, `window svelte-1c86fhp`, null, Ge, { grow: S() })
    }, [() => T(Z) === null ? `all in view` : `${Math.round(T(Z) * 100)}%`]),
    U(`click`, Me, () => D(V, Math.max(.6, T(V) / 1.25), !0)),
    U(`click`, Ne, () => D(V, Math.min(2, T(V) * 1.25), !0)),
    U(`click`, Fe, () => be(1 / 1.25)),
    U(`click`, Be, () => be(1.25)),
    ae(We, `clientWidth`, (e) => D(z, e)),
    ae(We, `clientHeight`, (e) => D(te, e)),
    b(e, Ee),
    r()
}
B([`click`, `keydown`])
var gr = new Set([`$$slots`, `$$events`, `$$legacy`])
function _r(e, t) {
  let n = j(t, gr)
  hr(e, S(() => n))
}
var vr = {
  name: `refresh-cw`,
  size: 24,
  node: [[`path`, { d: `M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8` }], [`path`, { d: `M21 3v5h-5` }], [`path`, {
    d: `M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,
  }], [`path`, { d: `M8 16H3v5` }]],
}
vr.node
var yr = new Set([`$$slots`, `$$events`, `$$legacy`])
function br(e, t) {
  let n = j(t, yr)
  R(
    e,
    S(() => n, {
      get icon() {
        return vr
      },
    }),
  )
}
var xr = {
  name: `hammer`,
  size: 24,
  node: [[`path`, { d: `m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9` }], [`path`, { d: `m18 15 4-4` }], [`path`, {
    d: `m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5`,
  }]],
}
xr.node
var Sr = new Set([`$$slots`, `$$events`, `$$legacy`])
function Cr(e, t) {
  let n = j(t, Sr)
  R(
    e,
    S(() => n, {
      get icon() {
        return xr
      },
    }),
  )
}
var wr = {
  name: `circle-stop`,
  size: 24,
  node: [[`circle`, { cx: `12`, cy: `12`, r: `10` }], [`rect`, { x: `9`, y: `9`, width: `6`, height: `6`, rx: `1` }]],
  aliases: [`stop-circle`],
}
wr.node
var Tr = new Set([`$$slots`, `$$events`, `$$legacy`])
function Er(e, t) {
  let n = j(t, Tr)
  R(
    e,
    S(() => n, {
      get icon() {
        return wr
      },
    }),
  )
}
var Dr = class {
    #e
    #t = 0
    #n = null
    #r = null
    broken = null
    disagreement = null
    #i
    constructor(e) {
      this.#i = e
      let t = he({})
      this.#e = t.state, this.#o(t.actions)
    }
    get view() {
      return this.#e
    }
    #a(e) {
      let t = me(this.#e, e)
      return t !== null && (this.#e = t.state, this.#o(t.actions), this.#i.changed?.(), !0)
    }
    #o(e) {
      for (let t of e) {
        if (t.type === `sync`) this.#i.post({ t: `road`, seq: ++this.#t, labels: this.#i.road() })
        else {
          let e = this.#n
          if (this.#n = null, e === null) continue
          queueMicrotask(() => {
            let t = this.#i.fire(e)
            t.ok && (this.#r = JSON.stringify(this.#i.road())),
              t.ok ||
              (this.disagreement = { label: e, why: `the app took ${e} in ${this.#i.where()}, and the model does not allow it: ${t.why ?? `refused`}` }),
              this.#a({ type: `taken`, ok: t.ok })
          })
        }
      }
    }
    open() {
      return this.#a({ type: `open` })
    }
    close() {
      return this.#a({ type: `close` })
    }
    moved() {
      let e = this.#r
      return this.#r = null, e !== null && e === JSON.stringify(this.#i.road()) ? !1 : this.#a({ type: `move` })
    }
    retry() {
      return this.broken = null, this.#a({ type: `retry` })
    }
    dismiss() {
      let e = this.#a({ type: `dismiss` })
      return e && (this.disagreement = null), e
    }
    heard(e) {
      e.t === `loaded`
        ? this.#a({ type: `loaded` })
        : e.t === `failed`
        ? (this.broken = String(e.why ?? `the app did not load`), this.#a({ type: `failed` }))
        : e.t === `synced`
        ? Number(e.seq) === this.#t && this.#a({ type: `synced` })
        : e.t === `acted`
        ? (this.#n = String(e.label), this.#a({ type: `acted` }), this.#n = null)
        : e.t === `refused` &&
          (this.disagreement = {
            label: String(e.label),
            why: `the app asked for ${String(e.label)} in ${this.#i.where()}, and the model does not allow it there`,
          },
            this.#a({ type: `refused` }))
    }
  },
  Or = f(`<p class="caption svelte-631m1g" aria-live="polite"> </p>`),
  kr = f(`<div class="odd svelte-631m1g"><!> <!></div> <!>`, 1),
  Ar = f(`<p class="caption svelte-631m1g"><!></p> <!>`, 1),
  jr = f(`<div class="odd svelte-631m1g" role="alert"><p class="caption error svelte-631m1g"> </p> <!></div>`),
  Mr = f(`<iframe sandbox="allow-scripts" class="svelte-631m1g"></iframe>`),
  Nr = f(`<!> <!> <div><!></div>`, 1),
  Pr = f(`<div class="uicard svelte-631m1g"><!></div>`)
function Fr(e, t) {
  d(t, !0)
  let n = N(t, `full`, 3, !1),
    l = K(() => t.build?.job?.kind === `build` ? t.build.job : null),
    u = q(void 0),
    f = q(0),
    p = q(0),
    h = K(() => t.open.info.file.split(`/`).at(-2) ?? ``),
    g = K(() => t.open.frames.card ? `${t.open.frames.card}#model=${encodeURIComponent(T(h))}` : null),
    _ = new Dr({
      post: (e) => T(u)?.contentWindow?.postMessage({ naima: `uicard`, ...e }, `*`),
      road: () => t.open.session.branch.entries.slice(0, t.open.session.position).map((e) => e.input),
      fire: (e) => t.fire(e),
      where: () => `step ${t.open.session.position}`,
      changed: () => m(p),
    }),
    v = K(() => (T(p), { card: _.view.card, broken: _.broken, odd: _.disagreement }))
  O(() => {
    t.position, t.branch, t.length, re(() => _.moved())
  })
  let y = (e) => {
    if (!T(u) || e.source !== T(u).contentWindow) return
    let n = e.data
    if (n?.naima !== `uicard` || typeof n.t != `string`) return
    let r = n.names
    n.t === `loaded` && r && typeof r == `object` && t.named?.(Object.fromEntries(Object.entries(r).filter((e) => typeof e[1] == `string`))), _.heard(n)
  }
  z(() => {
    addEventListener(`message`, y), _.open()
  }),
    H(() => {
      removeEventListener(`message`, y), _.close()
    })
  let x = () => {
    m(f), _.retry()
  }
  var S = Pr(),
    k = P(S),
    A = (e) => {
      var n = Ar(),
        r = M(n),
        i = P(r),
        a = (e) => {
          var t = ie(`The card's page is not built yet.`)
          b(e, t)
        },
        c = (e) => {
          var t = ie(`This part has no screen of its own, so there is no app to show for it. It is still checked on its own.`)
          b(e, t)
        }
      s(i, (e) => {
        t.open.frames.cardBuilt === !1 ? e(a) : e(c, -1)
      }), L(r)
      var u = G(r, 2),
        d = (e) => {
          var n = kr(), r = M(n), i = P(r)
          {
            let e = K(() => !t.build.can.ok)
            Y(i, {
              variant: `primary`,
              get icon() {
                return Cr
              },
              label: `Build`,
              hint: `Runs the project's build of the card's page`,
              get disabled() {
                return T(e)
              },
              get why() {
                return t.build.can.why
              },
              get onclick() {
                return t.build.start
              },
            })
          }
          var a = G(i, 2),
            c = (e) => {
              Y(e, {
                variant: `danger`,
                get icon() {
                  return Er
                },
                label: `Stop`,
                hint: `Ends the build`,
                get onclick() {
                  return t.stop
                },
              })
            }
          s(a, (e) => {
            T(l) && !T(l).outcome && t.build.busy && t.stop && e(c)
          }), L(r)
          var u = G(r, 2),
            d = (e) => {
              var t = Or(), n = C(t, !0)
              W((e) => o(n, e), [() => T(l).outcome ? T(l).says : `Building the card's page… ${T(l).lines.at(-1) ?? ``}`]), b(e, t)
            }
          s(u, (e) => {
            T(l) && e(d)
          }), b(e, n)
        }
      s(u, (e) => {
        t.open.frames.cardBuilt === !1 && t.build && e(d)
      }), b(e, n)
    },
    j = (e) => {
      var t = Nr(),
        r = M(t),
        l = (e) => {
          var t = jr(), n = P(t), r = C(n), i = G(n, 2)
          Y(i, {
            size: `sm`,
            get icon() {
              return w
            },
            label: `Dismiss`,
            hint: `the disagreement stays recorded in the path you copy`,
            onclick: () => _.dismiss(),
          }),
            L(t),
            W(() => o(r, `The app and its model disagree: ${T(v).odd.why ?? ``}.`)),
            b(e, t)
        }
      s(r, (e) => {
        T(v).odd && e(l)
      })
      var d = G(r, 2),
        p = (e) => {
          var t = jr(), n = P(t), r = C(n), i = G(n, 2)
          Y(i, {
            size: `sm`,
            get icon() {
              return br
            },
            label: `Try again`,
            hint: `loads the card's page again`,
            onclick: x,
          }),
            L(t),
            W(() => o(r, `The app did not load here: ${T(v).broken ?? ``}.`)),
            b(e, t)
        }
      s(d, (e) => {
        T(v).card === `BROKEN` && e(p)
      })
      var m = G(d, 2)
      let y
      var S = P(m)
      a(S, () => T(f), (e) => {
        var t = Mr()
        E(t, (e) => D(u, e), () => T(u)),
          W(() => {
            i(t, `title`, `the app, in the state of ${T(h)}`), i(t, `src`, T(g))
          }),
          b(e, t)
      }),
        L(m),
        W(() => y = c(m, 1, `screen svelte-631m1g`, null, y, { full: n() })),
        b(e, t)
    }
  s(k, (e) => {
    T(g) ? e(j, -1) : e(A)
  }),
    L(S),
    b(e, S),
    r()
}
var Ir = f(`<p class="caption svelte-b60ev8">The card's page is not built yet; build it from the app's card.</p>`),
  Lr = f(`<p class="caption error svelte-b60ev8" role="alert"> </p>`),
  Rr = f(`<p class="caption svelte-b60ev8"> </p>`),
  zr = f(`<!> <!> <div class="pictures svelte-b60ev8"><iframe sandbox="allow-scripts" class="svelte-b60ev8"></iframe></div>`, 1),
  Br = f(`<div class="every svelte-b60ev8"><!></div>`)
function Vr(e, t) {
  d(t, !0)
  let n = q(void 0),
    a = q(!1),
    c = q(null),
    l = K(() => t.open.info.file.split(`/`).at(-2) ?? ``),
    u = K(() => t.open.frames.card ? `${t.open.frames.card}#model=${encodeURIComponent(T(l))}&role=pictures` : null),
    f = K(() =>
      t.every.states.map((e) => ({
        key: e.key,
        name: e.last === null ? `The start` : `${t.say(e.last)} · ${e.steps} ${e.steps === 1 ? `step` : `steps`}`,
        road: e.road,
        current: e.current,
      }))
    )
  O(() => {
    T(u), D(a, !1)
  }),
    O(() => {
      let e = T(f)
      T(a) && T(n)?.contentWindow?.postMessage({ naima: `uicard`, t: `states`, states: JSON.parse(JSON.stringify(e)) }, `*`)
    })
  let p = (e) => {
    if (!T(n) || e.source !== T(n).contentWindow) return
    let r = e.data
    if (r?.naima === `uicard`) {
      if (r.t === `loaded`) {
        D(c, null),
          D(a, !0),
          r.names && typeof r.names == `object` && t.named?.(Object.fromEntries(Object.entries(r.names).filter((e) => typeof e[1] == `string`)))
      } else if (r.t === `failed`) D(c, typeof r.why == `string` ? r.why : `the page did not say why`, !0)
      else if (r.t === `pick` && Array.isArray(r.road) && r.road.every((e) => typeof e == `string`)) {
        let e = r.road
        T(f).some((t) => t.road.length === e.length && t.road.every((t, n) => t === e[n])) && t.reach(e)
      }
    }
  }
  z(() => addEventListener(`message`, p)), H(() => removeEventListener(`message`, p))
  var m = Br(),
    h = P(m),
    g = (e) => {
      var t = Ir()
      b(e, t)
    },
    _ = (e) => {
      var r = zr(),
        a = M(r),
        d = (e) => {
          var t = Lr(), n = C(t)
          W(() => o(n, `The pictures could not be drawn: ${T(c) ?? ``}.`)), b(e, t)
        }
      s(a, (e) => {
        T(c) && e(d)
      })
      var f = G(a, 2),
        p = (e) => {
          var n = Rr(), r = C(n)
          W(() => o(r, `The ${t.every.states.length ?? ``} states nearest the start are drawn; the machine has more.`)), b(e, n)
        }
      s(f, (e) => {
        t.every.more && e(p)
      })
      var m = G(f, 2), h = P(m)
      E(h, (e) => D(n, e), () => T(n)),
        L(m),
        W(() => {
          i(h, `title`, `every state of ${T(l)}, as the app shows it`), i(h, `src`, T(u))
        }),
        b(e, r)
    }
  s(h, (e) => {
    T(u) ? e(_, -1) : e(g)
  }),
    L(m),
    b(e, m),
    r()
}
var Hr = f(
  `<details class="construction svelte-uz8g85" data-part="ui-construction"><summary class="kicker svelte-uz8g85">How the app is built</summary> <p class="line svelte-uz8g85" data-part="construction-stance">The app is built from one shared set of colours, type and ready-made widgets<!>, so every screen looks like it belongs to the same app.</p> <p class="line checks svelte-uz8g85" data-part="construction-checks"><span class="dot svelte-uz8g85" aria-hidden="true"></span> </p></details>`,
)
function Ur(e, n) {
  d(n, !0)
  let { construction: a } = ce()
  O(() => {
    re(() => a.reload())
  })
  let c = K(() => a.view.data), l = K(() => T(c) ? we(T(c).checks) : null)
  var u = x(),
    f = M(u),
    p = (e) => {
      var n = Hr(),
        r = G(P(n), 2),
        a = G(P(r)),
        u = (e) => {
          var t = ie()
          W(() => o(t, `, in the ${T(c).mood ?? ``} mood`)), b(e, t)
        }
      s(a, (e) => {
        T(c).mood && e(u)
      }),
        t(),
        L(r)
      var d = G(r, 2), f = G(P(d), 1, !0)
      L(d),
        L(n),
        W(() => {
          i(d, `data-state`, T(l).state), o(f, T(l).words)
        }),
        b(e, n)
    }
  s(f, (e) => {
    T(c) && T(l) && e(p)
  }),
    b(e, u),
    r()
}
var Wr = f(`<iframe class="view svelte-hap6oi" sandbox="allow-scripts"></iframe>`)
function Gr(e, t) {
  d(t, !0)
  let n = N(t, `title`, 3, `the model's view`),
    a = q(void 0),
    o = q(!1),
    s = () => {},
    c = (e) => JSON.parse(JSON.stringify(e ?? null)),
    l = () => document.documentElement.dataset.theme ?? (matchMedia(`(prefers-color-scheme: dark)`).matches ? `dark` : `light`)
  O(() => {
    let e = T(a)
    e && (s(),
      D(o, !1),
      s = Se(e, (n) => {
        n.t === `ready`
          ? (Q(e, { t: `tokens`, vars: xe(), theme: l(), scale: u() }), Q(e, { t: `says`, says: c(t.says) }), Q(e, { t: `data`, data: c(t.data) }), D(o, !0))
          : n.t === `fire` && typeof n.label == `string`
          ? Q(e, { t: `answer`, id: n.id, result: t.fire(n.label) })
          : n.t === `can` && typeof n.label == `string` && Q(e, { t: `answer`, id: n.id, result: t.can(n.label) })
      }))
  })
  let u = () => Number.parseFloat(document.documentElement.style.getPropertyValue(`--text-scale`)) || 1
  O(() => {
    let e = T(a)
    if (!e) return
    let t = new MutationObserver(() => {
      T(o) && Q(e, { t: `tokens`, vars: xe(), theme: l(), scale: u() })
    })
    return t.observe(document.documentElement, { attributes: !0, attributeFilter: [`style`] }), () => t.disconnect()
  }),
    O(() => {
      let e = c(t.data)
      T(o) && T(a) && Q(T(a), { t: `data`, data: e })
    }),
    H(() => s())
  var f = Wr()
  E(f, (e) => D(a, e), () => T(a)),
    W(() => {
      i(f, `title`, n()), i(f, `aria-label`, n()), i(f, `src`, t.src)
    }),
    b(e, f),
    r()
}
var Kr = f(`<span class="mark svelte-jl3ew2" title="changed by the last step"></span>`),
  qr = f(`<span class="sort svelte-jl3ew2"> </span>`),
  Jr = f(`<span class="note svelte-jl3ew2"> </span>`),
  Yr = f(`<span class="quiet svelte-jl3ew2"> </span>`),
  Xr = f(`<span> </span><span> </span>`, 1),
  Zr = f(`<span class="more svelte-jl3ew2"> </span>`),
  Qr = f(`<div class="map svelte-jl3ew2"><!> <!> <span class="quiet otherwise svelte-jl3ew2"> </span></div>`),
  $r = f(`<span class="quiet svelte-jl3ew2">empty</span>`),
  ei = f(`<span class="item svelte-jl3ew2"> </span>`),
  ti = f(`<span class="items svelte-jl3ew2"></span>`),
  ni = f(`<span class="was svelte-jl3ew2"> </span>`),
  ri = f(`<span class="scalar"> </span> <!>`, 1),
  ii = f(
    `<div role="row" tabindex="0"><div class="name svelte-jl3ew2" role="rowheader"><!> <span class="id svelte-jl3ew2"> </span> <!> <!></div> <div class="value svelte-jl3ew2" role="cell"><!></div></div>`,
  ),
  ai = f(`<p class="section svelte-jl3ew2"> </p> <!>`, 1),
  oi = f(`<p class="quiet empty svelte-jl3ew2"> </p>`),
  si = f(
    `<div class="table svelte-jl3ew2"><div class="tools svelte-jl3ew2"><input class="find svelte-jl3ew2" type="search" placeholder="Find a variable or a word"/> <button class="switch svelte-jl3ew2"><span class="knob svelte-jl3ew2"></span> </button></div> <div class="rows svelte-jl3ew2" role="table"><!> <!></div></div>`,
  )
function ci(e, t) {
  d(t, !0)
  let n = q(``),
    a = q(!1),
    l = q(null),
    u = (e) => !!e && typeof e == `object` && !Array.isArray(e) && `default` in e && `at` in e,
    f = (e, t) => JSON.stringify(e) === JSON.stringify(t),
    m = (e) => typeof e == `string` ? e : Array.isArray(e) ? `[${e.map(m).join(`, `)}]` : JSON.stringify(e),
    g = (e) => e.prev !== void 0 && !f(e.prev, e.value),
    v = (e, t) => u(e.prev) && u(e.value) && !f(e.prev.at[t] ?? e.prev.default, e.value.at[t]),
    S = K(() => t.rows.filter((e) => (!T(a) || g(e)) && (!T(n) || `${e.name} ${e.note ?? ``}`.toLowerCase().includes(T(n).toLowerCase())))),
    w = K(() => {
      let e = []
      for (let t of T(S)) {
        let n = t.section || `the rest`, r = e.at(-1)
        r && r.title === n ? r.rows.push(t) : e.push({ title: n, rows: [t] })
      }
      return e
    }),
    E = K(() => t.rows.filter(g).length)
  var O = si(), k = P(O), A = P(k)
  h(A)
  var j = G(A, 2), N = G(P(j))
  L(j), L(k)
  var ee = G(k, 2), F = P(ee)
  _(F, 17, () => T(w), (e) => e.title, (e, t) => {
    var n = ai(), r = M(n), i = C(r, !0), a = G(r, 2)
    _(a, 17, () => T(t).rows, (e) => e.name, (e, t) => {
      let n = K(() => g(T(t)))
      var r = ii()
      let i
      var a = P(r),
        d = P(a),
        f = (e) => {
          var t = Kr()
          b(e, t)
        }
      s(d, (e) => {
        T(n) && e(f)
      })
      var p = G(d, 2),
        h = C(p, !0),
        S = G(p, 2),
        w = (e) => {
          var n = qr(), r = C(n, !0)
          W(() => o(r, T(t).sort)), b(e, n)
        }
      s(S, (e) => {
        T(t).sort && e(w)
      })
      var E = G(S, 2),
        O = (e) => {
          var n = Jr(), r = C(n, !0)
          W(() => o(r, T(t).note)), b(e, n)
        }
      s(E, (e) => {
        T(t).note && e(O)
      }), L(a)
      var k = G(a, 2),
        A = P(k),
        j = (e) => {
          let n = K(() => Object.keys(T(t).value.at))
          var r = x(),
            i = M(r),
            a = (e) => {
              var n = Yr(), r = C(n)
              W((e) => o(r, `${e ?? ``} everywhere`), [() => m(T(t).value.default)]), b(e, n)
            },
            u = (e) => {
              var r = Qr(), i = P(r)
              _(i, 16, () => T(l) === T(t).name ? T(n) : T(n).slice(0, 6), (e) => e, (e, n) => {
                var r = Xr(), i = M(r)
                let a
                var s = C(i, !0), l = G(i)
                let u
                var d = C(l, !0)
                W((e, t, r) => {
                  a = c(i, 1, `k svelte-jl3ew2`, null, a, { kch: e }), o(s, n), u = c(l, 1, `v svelte-jl3ew2`, null, u, { kch: t }), o(d, r)
                }, [() => v(T(t), n), () => v(T(t), n), () => m(T(t).value.at[n])]), b(e, r)
              })
              var a = G(i, 2),
                u = (e) => {
                  var t = Zr(), r = C(t)
                  W(() => o(r, `and ${T(n).length - 6} more`)), b(e, t)
                }
              s(a, (e) => {
                T(l) !== T(t).name && T(n).length > 6 && e(u)
              })
              var d = G(a, 2), f = C(d)
              L(r), W((e) => o(f, `otherwise ${e ?? ``}`), [() => m(T(t).value.default)]), b(e, r)
            }
          s(i, (e) => {
            T(n).length === 0 ? e(a) : e(u, -1)
          }), b(e, r)
        },
        N = K(() => u(T(t).value)),
        ee = (e) => {
          var n = x(),
            r = M(n),
            i = (e) => {
              var t = $r()
              b(e, t)
            },
            a = (e) => {
              var n = ti()
              _(n, 21, () => T(t).value, y, (e, t) => {
                var n = ei(), r = C(n, !0)
                W((e) => o(r, e), [() => m(T(t))]), b(e, n)
              }),
                L(n),
                b(e, n)
            }
          s(r, (e) => {
            T(t).value.length === 0 ? e(i) : e(a, -1)
          }), b(e, n)
        },
        F = K(() => Array.isArray(T(t).value)),
        I = (e) => {
          var r = ri(),
            i = M(r),
            a = C(i, !0),
            c = G(i, 2),
            l = (e) => {
              var n = ni(), r = C(n)
              W((e) => o(r, `was ${e ?? ``}`), [() => m(T(t).prev)]), b(e, n)
            }
          s(c, (e) => {
            T(n) && e(l)
          }),
            W((e) => o(a, e), [() => m(T(t).value)]),
            b(e, r)
        }
      s(A, (e) => {
        T(N) ? e(j) : T(F) ? e(ee, 1) : e(I, -1)
      }),
        L(k),
        L(r),
        W(() => {
          i = c(r, 1, `row svelte-jl3ew2`, null, i, { ch: T(n), open: T(l) === T(t).name }), o(h, T(t).name)
        }),
        U(`click`, r, () => D(l, T(l) === T(t).name ? null : T(t).name, !0)),
        U(`keydown`, r, (e) => e.key === `Enter` && D(l, T(l) === T(t).name ? null : T(t).name, !0)),
        b(e, r)
    }),
      W(() => o(i, T(t).title)),
      b(e, n)
  })
  var I = G(F, 2),
    R = (e) => {
      var t = oi(), n = C(t, !0)
      W(() => o(n, T(a) ? `The last step changed nothing.` : `No variable matches.`)), b(e, t)
    }
  s(I, (e) => {
    T(S).length === 0 && e(R)
  }),
    L(ee),
    L(O),
    W(() => {
      i(A, `aria-label`, `${t.label ?? ``}: find`),
        i(j, `aria-pressed`, T(a)),
        o(N, `changed by the last step${T(E) ? ` · ${T(E)}` : ``}`),
        i(ee, `aria-label`, t.label)
    }),
    p(A, () => T(n), (e) => D(n, e)),
    U(`click`, j, () => D(a, !T(a))),
    b(e, O),
    r()
}
B([`click`, `keydown`])
var li = new Set([`$$slots`, `$$events`, `$$legacy`])
function ui(e, t) {
  let n = j(t, li)
  ci(e, S(() => n))
}
var di = { name: `undo-2`, size: 24, node: [[`path`, { d: `M9 14 4 9l5-5` }], [`path`, { d: `M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11` }]] }
di.node
var fi = new Set([`$$slots`, `$$events`, `$$legacy`])
function pi(e, t) {
  let n = j(t, fi)
  R(
    e,
    S(() => n, {
      get icon() {
        return di
      },
    }),
  )
}
var mi = { name: `rotate-ccw`, size: 24, node: [[`path`, { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8` }], [`path`, { d: `M3 3v5h5` }]] }
mi.node
var hi = new Set([`$$slots`, `$$events`, `$$legacy`])
function gi(e, t) {
  let n = j(t, hi)
  R(
    e,
    S(() => n, {
      get icon() {
        return mi
      },
    }),
  )
}
var _i = {
  name: `copy`,
  size: 24,
  node: [[`rect`, { width: `14`, height: `14`, x: `8`, y: `8`, rx: `2`, ry: `2` }], [`path`, { d: `M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2` }]],
}
_i.node
var vi = new Set([`$$slots`, `$$events`, `$$legacy`])
function yi(e, t) {
  let n = j(t, vi)
  R(
    e,
    S(() => n, {
      get icon() {
        return _i
      },
    }),
  )
}
var bi = {
  name: `file-up`,
  size: 24,
  node: [
    [`path`, { d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z` }],
    [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5` }],
    [`path`, { d: `M12 12v6` }],
    [`path`, { d: `m15 15-3-3-3 3` }],
  ],
}
bi.node
var xi = new Set([`$$slots`, `$$events`, `$$legacy`])
function Si(e, t) {
  let n = j(t, xi)
  R(
    e,
    S(() => n, {
      get icon() {
        return bi
      },
    }),
  )
}
var Ci = {
  name: `skip-back`,
  size: 24,
  node: [[`path`, { d: `M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z` }], [`path`, { d: `M3 20V4` }]],
}
Ci.node
var wi = new Set([`$$slots`, `$$events`, `$$legacy`])
function Ti(e, t) {
  let n = j(t, wi)
  R(
    e,
    S(() => n, {
      get icon() {
        return Ci
      },
    }),
  )
}
var Ei = {
  name: `skip-forward`,
  size: 24,
  node: [[`path`, { d: `M21 4v16` }], [`path`, { d: `M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z` }]],
}
Ei.node
var Di = new Set([`$$slots`, `$$events`, `$$legacy`])
function Oi(e, t) {
  let n = j(t, Di)
  R(
    e,
    S(() => n, {
      get icon() {
        return Ei
      },
    }),
  )
}
var ki = {
  name: `dices`,
  size: 24,
  node: [
    [`rect`, { width: `12`, height: `12`, x: `2`, y: `10`, rx: `2`, ry: `2` }],
    [`path`, { d: `m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6` }],
    [`path`, { d: `M6 18h.01` }],
    [`path`, { d: `M10 14h.01` }],
    [`path`, { d: `M15 6h.01` }],
    [`path`, { d: `M18 9h.01` }],
  ],
}
ki.node
var Ai = new Set([`$$slots`, `$$events`, `$$legacy`])
function ji(e, t) {
  let n = j(t, Ai)
  R(
    e,
    S(() => n, {
      get icon() {
        return ki
      },
    }),
  )
}
var Mi = {
  name: `shield-alert`,
  size: 24,
  node: [
    [`path`, {
      d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
    }],
    [`path`, { d: `M12 8v4` }],
    [`path`, { d: `M12 16h.01` }],
  ],
}
Mi.node
var Ni = new Set([`$$slots`, `$$events`, `$$legacy`])
function Pi(e, t) {
  let n = j(t, Ni)
  R(
    e,
    S(() => n, {
      get icon() {
        return Mi
      },
    }),
  )
}
var Fi = {
  name: `shield-check`,
  size: 24,
  node: [[`path`, {
    d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
  }], [`path`, { d: `m9 12 2 2 4-4` }]],
}
Fi.node
var Ii = new Set([`$$slots`, `$$events`, `$$legacy`])
function Li(e, t) {
  let n = j(t, Ii)
  R(
    e,
    S(() => n, {
      get icon() {
        return Fi
      },
    }),
  )
}
var Ri = {
  name: `save`,
  size: 24,
  node: [[`path`, { d: `M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z` }], [`path`, {
    d: `M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`,
  }], [`path`, { d: `M7 3v4a1 1 0 0 0 1 1h7` }]],
}
Ri.node
var zi = new Set([`$$slots`, `$$events`, `$$legacy`])
function Bi(e, t) {
  let n = j(t, zi)
  R(
    e,
    S(() => n, {
      get icon() {
        return Ri
      },
    }),
  )
}
var Vi = {
  name: `rotate-ccw-clock`,
  size: 24,
  node: [[`path`, { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8` }], [`path`, { d: `M3 3v5h5` }], [`path`, { d: `M12 7v5l4 2` }]],
  aliases: [`history`],
}
Vi.node
var Hi = new Set([`$$slots`, `$$events`, `$$legacy`])
function Ui(e, t) {
  let n = j(t, Hi)
  R(
    e,
    S(() => n, {
      get icon() {
        return Vi
      },
    }),
  )
}
var Wi = {
  name: `file-text`,
  size: 24,
  node: [
    [`path`, { d: `M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z` }],
    [`path`, { d: `M14 2v5a1 1 0 0 0 1 1h5` }],
    [`path`, { d: `M10 9H8` }],
    [`path`, { d: `M16 13H8` }],
    [`path`, { d: `M16 17H8` }],
  ],
}
Wi.node
var Gi = new Set([`$$slots`, `$$events`, `$$legacy`])
function Ki(e, t) {
  let n = j(t, Gi)
  R(
    e,
    S(() => n, {
      get icon() {
        return Wi
      },
    }),
  )
}
var qi = f(`<div class="editor svelte-16tls8g" role="group"></div>`)
function Ji(e, t) {
  d(t, !0)
  let n = N(t, `readonly`, 3, !1), a, o = q(null)
  z(() => {
    let e = a.attachShadow({ mode: `open` }), r = document.createElement(`style`)
    r.textContent = `
    :host { display: block; }
    .mount { block-size: 100%; }
    .plain { margin: 0; padding: var(--space-xs) var(--space-sm); white-space: pre-wrap; overflow-wrap: anywhere;
      font-family: var(--font-family-mono); font-size: var(--font-size-sm); line-height: var(--font-line-height-normal);
      color: var(--color-text); background: var(--color-surface-sunken); }
  `
    let i = document.createElement(`pre`)
    i.className = `plain`, i.textContent = t.text, e.append(r, i)
    let s = !1,
      c = new IntersectionObserver((r) => {
        r.some((e) => e.isIntersecting) && (c.disconnect(),
          se(
            async () => {
              let { createEditor: e } = await import(`./editor-cm-PxMOJO7Z.js`)
              return { createEditor: e }
            },
            [],
            import.meta.url,
          ).then(({ createEditor: r }) => {
            if (s) return
            let a = document.createElement(`div`)
            a.className = `mount`,
              e.append(a),
              D(o, r(e, a, { label: t.label, file: t.file, text: t.text, readonly: n(), onchange: t.onchange, onsave: t.onsave })),
              i.remove()
          }))
      }, { rootMargin: `200px` })
    return c.observe(a), () => {
      s = !0, c.disconnect(), T(o)?.destroy()
    }
  }),
    O(() => {
      T(o)?.setText(t.text)
    }),
    O(() => {
      T(o)?.setFile(t.file)
    }),
    O(() => {
      T(o)?.setReadonly(n())
    })
  var s = qi()
  E(s, (e) => a = e, () => a),
    W((e) => {
      i(s, `aria-label`, t.label), i(s, `data-language`, e)
    }, [() => ke(t.file)]),
    b(e, s),
    r()
}
var Yi = new Set([`$$slots`, `$$events`, `$$legacy`])
function Xi(e, t) {
  let n = j(t, Yi)
  Ji(e, S(() => n))
}
var Zi = (e) => e.replace(/\s+/g, ``)
function Qi(e) {
  let t = e.trim()
  if (!t.startsWith(`[`) || !t.endsWith(`]`)) return null
  let n = t.slice(1, -1).trim()
  if (n === ``) return []
  let r = [], i = 0, a = 0
  for (let e = 0; e < n.length; e++) {
    let t = n[e]
    t === `(` || t === `[` || t === `{` ? i++ : t === `)` || t === `]` || t === `}` ? i-- : t === `,` && i === 0 && (r.push(n.slice(a, e).trim()), a = e + 1)
  }
  return r.push(n.slice(a).trim()), r
}
var $i = (e) => e.replace(/^([A-Za-z_][\w']*)\((-?\d+)\)$/, `$1 $2`)
function ea(e) {
  if (e.length <= 4) return null
  let t = e.map((e) => Ce(e)), n = t[0].action, r = t[0].args.length
  if (r === 0 || t.some((e) => e.action !== n || e.args.length !== r)) return null
  let i = new Map(e.map((e) => [Zi(e), e])), a = []
  for (let e = 0; e < r; e++) {
    let n = [...new Set(t.map((t) => t.args[e]))]
    if (n.length === 1) {
      a.push({ index: e, kind: `fixed`, value: n[0] })
      continue
    }
    let r = n.map(Qi)
    if (r.every((e) => e !== null)) {
      let t = [...new Set(r.flatMap((e) => e))]
      a.push({ index: e, kind: `list`, elements: t })
    } else a.push({ index: e, kind: `scalar`, values: n })
  }
  let o = (e) => {
      let t = a.map((t) => {
        if (t.kind === `fixed`) return t.value
        let n = e[t.index]
        if (t.kind === `scalar`) return typeof n == `string` ? n : t.values[0]
        let r = new Set(Array.isArray(n) ? n : [])
        return `[${t.elements.filter((e) => r.has(e)).join(`, `)}]`
      })
      return `${n}(${t.join(`, `)})`
    },
    s = t[0],
    c = {}
  for (let e of a) e.kind === `scalar` && (c[e.index] = s.args[e.index]), e.kind === `list` && (c[e.index] = Qi(s.args[e.index]) ?? [])
  return { action: n, positions: a, initial: c, label: o, match: (e) => i.get(Zi(o(e))) ?? null }
}
var ta = f(`<div class="chips svelte-1ank9mm" role="group"></div>`),
  na = f(`<div class="chips svelte-1ank9mm" role="group" aria-label="all the steps of this kind"></div>`),
  ra = f(`<div class="composer svelte-1ank9mm"><!> <div class="chips svelte-1ank9mm"><!> <!></div> <!></div>`)
function ia(e, t) {
  d(t, !0)
  let n = q(J({}))
  A(() => {
    D(n, structuredClone(t.composer.initial), !0)
  })
  let a = q(!1),
    o = K(() => t.composer.match(T(n))),
    c = (e, t) => {
      let r = new Set(T(n)[e] ?? [])
      r.has(t) ? r.delete(t) : r.add(t), D(n, { ...T(n), [e]: [...r] }, !0)
    }
  var l = ra(), u = P(l)
  _(u, 17, () => t.composer.positions, (e) => e.index, (e, t) => {
    var r = x(),
      a = M(r),
      o = (e) => {
        var r = ta()
        _(r, 20, () => T(t).elements, (e) => e, (e, r) => {
          {
            let i = K(() => $i(r)), a = K(() => (T(n)[T(t).index] ?? []).includes(r))
            Y(e, {
              size: `sm`,
              get label() {
                return T(i)
              },
              get hint() {
                return r
              },
              get pressed() {
                return T(a)
              },
              onclick: () => c(T(t).index, r),
            })
          }
        }),
          L(r),
          W(() => i(r, `aria-label`, `argument ${T(t).index + 1}: which elements`)),
          b(e, r)
      },
      l = (e) => {
        {
          let r = K(() => `argument ${T(t).index + 1}`),
            i = K(() => T(t).values.map((e) => ({ value: e, label: $i(e), hint: e }))),
            a = K(() => T(n)[T(t).index] ?? null)
          fe(e, {
            get label() {
              return T(r)
            },
            get options() {
              return T(i)
            },
            get value() {
              return T(a)
            },
            onchange: (e) => D(n, { ...T(n), [T(t).index]: e }, !0),
          })
        }
      }
    s(a, (e) => {
      T(t).kind === `list` ? e(o) : T(t).kind === `scalar` && e(l, 1)
    }), b(e, r)
  })
  var f = G(u, 2), p = P(f)
  {
    let e = K(() => T(o) ?? void 0), n = K(() => T(o) === null)
    Y(p, {
      size: `sm`,
      get icon() {
        return ye
      },
      label: `Do it`,
      get hint() {
        return T(e)
      },
      get disabled() {
        return T(n)
      },
      why: `The model does not accept this combination now`,
      onclick: () => T(o) && t.fire(T(o)),
    })
  }
  var m = G(p, 2)
  {
    let e = K(() => T(a) ? `Hide the list` : `All ${t.steps.length}`)
    Y(m, {
      size: `sm`,
      get label() {
        return T(e)
      },
      hint: `Every step of this kind`,
      get pressed() {
        return T(a)
      },
      onclick: () => D(a, !T(a)),
    })
  }
  L(f)
  var h = G(f, 2),
    g = (e) => {
      var n = na()
      _(n, 21, () => t.steps, (e) => e.label, (e, n) => {
        {
          let r = K(() => t.name(T(n)))
          Y(e, {
            get label() {
              return T(r)
            },
            get hint() {
              return T(n).label
            },
            onclick: () => t.fire(T(n).label),
          })
        }
      }),
        L(n),
        b(e, n)
    }
  s(h, (e) => {
    T(a) && e(g)
  }),
    L(l),
    b(e, l),
    r()
}
var aa = (e) => `naima-models-start-here:${e}`
function oa(e, t) {
  try {
    return e?.getItem(aa(t)) !== `closed`
  } catch {
    return !0
  }
}
function sa(e, t, n) {
  try {
    e?.setItem(aa(t), n ? `shown` : `closed`)
  } catch {}
}
function ca(e) {
  return typeof e == `string` ? e.trim() : Array.isArray(e) ? `[${e.map(ca).join(`, `)}]` : typeof e == `object` && e ? JSON.stringify(e) : String(e)
}
var la = (e) => e.replace(/^[[{]|[\]}]$/g, ``).split(`,`).map((e) => e.trim()).filter((e) => e !== ``)
function ua(e, t, n) {
  let r = /^after\s+([A-Za-z_][\w']*)\s*(?:\(.*\))?$/.exec(e)
  if (r) return n !== null && n.replace(/\(.*$/s, ``).trim() === r[1]
  let i = /^([A-Za-z_][\w']*)\s*(=|!=|has)\s*(.+)$/.exec(e)
  if (!i || !(i[1] in t)) return !1
  let a = ca(t[i[1]]), o = i[3].trim()
  return i[2] === `=` ? a === o : i[2] === `!=` ? a !== o : la(a).includes(o)
}
function da(e, t, n) {
  return t
    ? e.filter((e) => e.when.split(/\s+and\s+/).every((e) => ua(e.trim(), t, n))).map((e) =>
      e.text.replace(/\{([A-Za-z_][\w']*)\}/g, (e, n) => n in t ? ca(t[n]) : `{${n}}`)
    )
    : []
}
var fa = f(`<p class="caption svelte-fyecye">Open the app and step through it, or open one of its parts.</p>`),
  pa = f(`<p class="caption svelte-fyecye">Reading the project's models…</p>`),
  ma = f(`<p class="caption error svelte-fyecye"> </p>`),
  ha = f(
    `This project has no mCRL2 model yet: no whole specification (a <code>.mcrl2</code> file with an <code>init</code>)
          and no naima-codegen project.`,
    1,
  ),
  ga = f(`<p class="caption svelte-fyecye"><!></p>`),
  _a = f(`<p class="caption svelte-fyecye" data-part="ui-parts-why">Each part of the app is a small machine, checked on its own.</p>`),
  va = f(`<!> <div class="studies svelte-fyecye"><!></div> <!>`, 1),
  ya = f(
    `<header class="head svelte-fyecye"><h2 id="screen-h" class="title svelte-fyecye"> </h2> <!> <p class="caption svelte-fyecye">Open a model and play the world around it one step at a time. Exploring changes no file.</p></header> <!> <!>`,
    1,
  ),
  ba = f(`<label class="field svelte-fyecye"><span> </span><input type="number" min="1" max="16" class="svelte-fyecye"/></label>`),
  xa = f(`<span class="caption svelte-fyecye">This drops the path you took.</span> <!> <!>`, 1),
  Sa = f(`<!> <!>`, 1),
  Ca = f(`<div class="config panel svelte-fyecye"><!> <!></div>`),
  wa = f(`<p class="caption svelte-fyecye"> </p>`),
  Ta = f(
    `<div class="load panel svelte-fyecye"><p class="caption svelte-fyecye">Paste a path or a model checker trace, one step per line. Loading stops at the first step the model refuses.</p> <textarea rows="4" aria-label="the path to load" placeholder="ask(c1)
grant(c1)" class="svelte-fyecye"></textarea> <div class="line svelte-fyecye"><!> <!> <!></div></div>`,
  ),
  Ea = f(
    `<span class="caption svelte-fyecye"><!> <button class="link quiet svelte-fyecye" title="Change the model's parameters and start a new run">Change</button></span>`,
  ),
  Da = f(`<div class="note svelte-fyecye" role="note"><p class="caption svelte-fyecye"> </p> <!></div>`),
  Oa = f(`<button class="link quiet svelte-fyecye" aria-label="More about where to start" title="More about where to start">?</button>`),
  ka = f(
    `<div class="note svelte-fyecye" role="note"><p class="caption svelte-fyecye">Start by taking a step from the list on the right.<!></p> <!> <!></div>`,
  ),
  Aa = f(`<p class="caption svelte-fyecye" role="status"> </p>`),
  ja = f(`<p class="caption svelte-fyecye" role="note"> <button class="link svelte-fyecye"> </button></p>`),
  Ma = f(`<!> <!> <!> <!>`, 1),
  Na = f(
    `<div class="line svelte-fyecye"><h2 id="screen-h" class="title svelte-fyecye"> </h2> <span class="name svelte-fyecye" aria-hidden="true"> </span> <!></div> <!> <!> <!> <!> <!>`,
    1,
  ),
  Pa = f(`<button class="link away svelte-fyecye"> </button>`),
  Fa = f(`<span class="bar-tools svelte-fyecye"><!> <span class="where svelte-fyecye" role="status"> </span> <!> <!></span>`),
  Ia = f(`<p class="caption svelte-fyecye">The road you left stays faded in the path. Click a state to go back to it.</p>`),
  La = f(`<p class="text situation svelte-fyecye"> </p>`),
  Ra = f(`<p class="text svelte-fyecye"> </p>`),
  za = f(`<span class="text svelte-fyecye"> </span>`),
  Ba = f(`<li class="reply svelte-fyecye"><span class="phrase small svelte-fyecye"> </span><!><span class="mono svelte-fyecye"> </span></li>`),
  Va = f(`<p class="kicker svelte-fyecye">The model replied</p> <ol class="outputs svelte-fyecye"></ol>`, 1),
  Ha = f(`<p class="phrase svelte-fyecye"> </p> <!> <p class="mono svelte-fyecye"> </p> <!>`, 1),
  Ua = f(`<p class="caption svelte-fyecye">Nothing has happened yet.</p>`),
  Wa = f(`<p class="caption svelte-fyecye">This state's steps are not explored yet. <button class="link svelte-fyecye">Explore from here</button></p>`),
  Ga = f(`<p class="caption svelte-fyecye">Nothing. The model can take no step here.</p> <div class="chips svelte-fyecye"><!> <!> <!></div>`, 1),
  Ka = f(`<div class="chips svelte-fyecye" role="group"></div>`),
  qa = f(`<div><p class="phrase small svelte-fyecye"> </p> <!></div>`),
  Ja = f(`<p class="mono svelte-fyecye"> </p>`),
  Ya = f(`<p class="kicker svelte-fyecye">Declarations that cannot be used</p> <!> <!>`, 1),
  Xa = f(
    `<div class="stack svelte-fyecye"><!> <!> <!> <div class="now"><p class="kicker svelte-fyecye">What can happen now</p> <!> <div class="stack svelte-fyecye" role="group" aria-label="What can happen now"></div></div> <!></div>`,
  ),
  Za = f(`<!> <span class="caption svelte-fyecye"> </span>`, 1),
  Qa = f(`<!> <span class="caption svelte-fyecye">A step a second, up to 120.</span>`, 1),
  $a = f(`<p class="caption svelte-fyecye">None yet. Star a state in the path to keep it here.</p>`),
  eo = f(`<div class="links svelte-fyecye" data-part="bookmarks"><!></div>`),
  to = f(`<p class="caption svelte-fyecye">None yet. A random run is kept here when it stops.</p>`),
  no = f(`<div class="links svelte-fyecye" data-part="runs"><!></div>`),
  ro = f(`<p class="caption svelte-fyecye">None yet. A property that fails leaves its counterexample here.</p>`),
  io = f(`<div class="links svelte-fyecye" data-part="found"><!></div>`),
  ao = f(
    `<div class="stack paths svelte-fyecye"><div class="line svelte-fyecye"><!></div> <p class="kicker svelte-fyecye">Bookmarks</p> <!> <!> <p class="kicker svelte-fyecye">Runs</p> <!> <!> <p class="kicker svelte-fyecye">Found by checking</p> <!> <!></div>`,
  ),
  oo = f(`<div class="chips svelte-fyecye"><span class="mono svelte-fyecye"> </span> <!> <!></div> <!>`, 1),
  so = f(`<p class="caption svelte-fyecye">Choose a file in the list.</p>`),
  co = f(
    `<div class="editor-host svelte-fyecye"><div class="bench editor-card svelte-fyecye"><p class="caption intro svelte-fyecye">The study's files, its mCRL2 specification first. Change one and Save (or Ctrl-S): the tab reads the study
              again. Check, Generate and Run work on the files as saved. Files that tools write (the generated code, the
              builds, the saved paths) are not listed.</p> <nav class="files svelte-fyecye" aria-label="the study's files"></nav> <div class="edit svelte-fyecye"><!> <!></div></div></div>`,
  ),
  lo = f(
    `<p class="caption svelte-fyecye">No properties yet. Name a folder of <code>.mcf</code> files with <code>% properties</code> in the study's <code>%@ui</code> block, and the specification to check with <code>% system</code>.</p>`,
  ),
  uo = f(`<pre class="out small svelte-fyecye"> </pre>`),
  fo = f(`<li class="svelte-fyecye"><span> </span> <span class="mono svelte-fyecye"> </span> <!> <!> <!> <!></li>`),
  po = f(`<div class="chips svelte-fyecye"><!> <!></div> <ol class="props svelte-fyecye"></ol>`, 1),
  mo = f(
    `<div class="stack bench svelte-fyecye"><p class="caption svelte-fyecye">The model checker tries every order of steps. A property that fails leaves a path to replay.</p> <!> <!></div>`,
  ),
  ho = f(
    `<p class="text svelte-fyecye"> </p> <p class="kicker svelte-fyecye">What it printed</p> <pre class="out svelte-fyecye" aria-live="polite"> </pre>`,
    1,
  ),
  go = f(`<p class="caption svelte-fyecye">Nothing has run yet.</p>`),
  _o = f(`<div class="stack bench svelte-fyecye"><p class="caption svelte-fyecye"> <!></p> <div class="chips svelte-fyecye"><!> <!> <!></div> <!></div>`),
  vo = f(`<div class="app svelte-fyecye"><!> <!> <!></div>`),
  yo = f(`<section class="models svelte-fyecye"><!></section>`)
function bo(e, n) {
  d(n, !0)
  let a = N(n, `which`, 3, `models`),
    u = ce(),
    f = K(() => a() === `uiModels` ? u.uiModels : u.models),
    m = K(() => a() === `uiModels`),
    v = K(() => T(f).view),
    S = K(() => T(v).open),
    E = (e) => e.file.split(`/`).at(-2) ?? ``,
    k = K(() => T(m) && T(v).app ? T(v).studies.find((e) => E(e) === T(v).app.machine) ?? null : null),
    j = K(() => T(m) ? T(v).studies.filter((e) => e !== T(k)) : []),
    F = K(() => T(v).app ? `${T(v).app.name.charAt(0).toUpperCase()}${T(v).app.name.slice(1)}'s app` : `The app`),
    I = (e) => T(m) ? E(e) === T(v).app?.machine ? T(F) : T(v).app?.parts[E(e)]?.name ?? e.title : e.title,
    R = (e) => T(m) ? E(e) === T(v).app?.machine ? z : T(v).app?.parts[E(e)]?.says ?? e.says : e.says,
    z = `The whole app, live. Step it from screen to screen.`,
    te = K(() => T(m) && !!T(S) && !!T(v).app && E(T(S).info) === T(v).app.machine),
    B = K(() => T(m) ? T(te) ? z : T(S) ? R(T(S).info) ?? `` : `` : T(S)?.info.intro ?? ``),
    { filters: V } = u,
    H = q(J(Be)),
    re = q(J(Ve)),
    ae = K(() => T(m) ? ve(V, `ui_models`, { get: () => T(re), set: (e) => D(re, e, !0) }) : ve(V, `models`, { get: () => T(H), set: (e) => D(H, e, !0) })),
    se = K(() => ({ name: I, says: R, opening: T(v).opening, openingSays: T(v).openingSays, appId: T(k)?.id ?? null })),
    le = K(() => T(m) ? ze(T(se)) : Re(T(se))),
    ue = K(() => T(m) ? T(k) ? [T(k), ...T(j)] : T(j) : T(v).studies),
    de = (e) => {
      let t = T(v).studies.find((t) => t.id === e)
      t && Pe(t, T(v).opening) && T(f).open(e)
    },
    fe = q(J(oe)),
    pe = q(J(oe)),
    me = q(J(oe)),
    he = { key: (e) => e.key, columns: [{ id: `name`, label: `State`, value: (e) => e.name, width: `grow`, column: !0 }] },
    ge = K(() => T(v).runs.map((e, t) => ({ ...e, id: String(t), name: `Run ${e.seed} · ${e.steps} steps` }))),
    _e = {
      key: (e) => e.id,
      columns: [{ id: `name`, label: `Run`, value: (e) => e.name, width: `grow`, column: !0 }],
      second: () => `Replay it: the same seed makes the same choices`,
    },
    Q = (e) => {
      let t = T(ge).find((t) => t.id === e)
      t && T(f).replay(`seed ${t.seed}`, t.path)
    },
    xe = {
      key: (e) => e.name,
      columns: [{ id: `name`, label: `Path`, value: (e) => e.name, width: `grow`, column: !0 }],
      second: (e) => `${e.origin}: replay it`,
    },
    Se = (e) => {
      let t = T(S)?.saved.find((t) => t.name === e)
      t && T(f).replay(t.name, t.text)
    },
    we = !1
  O(() => {
    if (T(m) || we || T(v).studies.length === 0) return
    we = !0
    let e = new Set(T(v).studies.map((e) => Re(T(se)).groupings[0].group(e).key))
    D(H, { ...T(H), folded: [...e] }, !0)
  })
  let Te = q(!1),
    Ee = q(``),
    De = q(``),
    Oe = q(!1),
    Ae = q(!1),
    je = q(!1),
    Me = q(J({})),
    $ = K(() => T(v).workbench),
    Ne = () => {
      try {
        return globalThis.localStorage ?? null
      } catch {
        return null
      }
    },
    Ie = q(!0),
    Le = q(!1)
  A(() => {
    let e = T(S)?.info.id
    e && D(Ie, oa(Ne(), e), !0)
  })
  let He = q(!0)
  A(() => {
    let e = T(S)?.info.id
    e && D(He, oa(Ne(), `intro:${e}`), !0)
  })
  let Ue = (e) => {
      D(He, e, !0), T(S) && sa(Ne(), `intro:${T(S).info.id}`, e)
    },
    We = K(() => T(S) ? da(T(S).info.situations ?? [], T(v).state ?? void 0, T(v).last?.input.label ?? null) : []),
    Ge = (e) => {
      D(Ie, e, !0), T(S) && sa(Ne(), T(S).info.id, e)
    },
    Ke = (e) => {
      let t = T($)?.verdicts.get(e)
      return t
        ? {
          holds: { words: `holds`, tone: `ok` },
          violated: { words: `violated`, tone: `bad` },
          checking: { words: `checking…`, tone: `busy` },
          error: { words: `could not be checked`, tone: `bad` },
          unknown: { words: `no verdict`, tone: `` },
        }[t.verdict]
        : { words: `not checked yet`, tone: `` }
    },
    qe = (e) => e.split(`/`).pop() ?? e,
    Je = K(() => {
      let e = T($)?.job?.progress
      return e
        ? [
          e.overall?.total ? `${e.overall.done} of ${e.overall.total} ${e.overall.unit ?? ``}` : ``,
          e.stage ? `${e.stage}${e.done === void 0 ? `` : `: ${e.done}${e.total ? ` of ${e.total}` : ``} ${e.unit ?? ``}`}` : ``,
          e.note ?? ``,
        ].filter(Boolean).join(` · `)
        : ``
    }),
    Ye = { check: `Checking the properties`, generate: `Generating the code`, run: `Running the program`, build: `Building the app's card page` },
    Xe = (e) => e.phrase ?? e.action,
    Ze = (e) => e.args.length > 3 ? `${e.args.slice(0, 3).join(`, `)}, …` : e.args.join(`, `),
    Qe = (e, t = 18) => e.length > t ? `${e.slice(0, t - 1)}…` : e,
    et = (e) => e.phrase === null ? e.args.length > 0 ? Ze(e) : e.action : e.named.length ? e.named.map($i).join(`, `) : e.phrase,
    tt = (e) => {
      let t = new Map(e.map((e) => [e.label, et(e)]))
      if (new Set(t.values()).size === t.size) return t
      let n = e.map((e) => Ce(e.label).args), r = (n[0] ?? []).map((e, t) => new Set(n.map((e) => e[t])).size > 1)
      return new Map(e.map((e, t) => [e.label, n[t].filter((e, t) => r[t]).map($i).join(`, `) || et(e)]))
    },
    nt = (e) => `s${e}`,
    rt = K(() => {
      let e = T(v).explored, t = [], n = []
      for (let n of e.states) {
        let e = [n.current ? `current` : ``, n.road ? `` : `faded`].filter(Boolean).join(` `)
        t.push({ id: n.key, label: nt(n.n), cls: e, rank: n.depth, title: `${nt(n.n)}: reached in ${n.depth} steps; click to go there` })
      }
      for (let t of e.steps) {
        let e = T(S)?.session.act(t.label)
        n.push({ id: t.id, from: t.from, to: t.to, label: e ? Qe(Xe(e), 18) : t.label, cls: t.road ? `road` : `faded`, title: t.label })
      }
      let r = e.states.find((e) => e.current)
      return r && T(v).allowed.slice(0, 6).forEach((e) => {
        let i = `?${e.label}`
        t.push({
          id: i,
          label: Xe(e),
          sub: e.phrase === null ? Ze(e) : e.named.map($i).join(`, `),
          cls: `ahead`,
          rank: r.depth + 1,
          title: e.text ? `${e.text} (${e.label})` : e.label,
        }), n.push({ id: `${r.key}→${i}`, from: r.key, to: i, cls: `ahead`, title: e.text ?? e.label })
      }),
        { nodes: t, edges: n }
    }),
    it = (e, t) => {
      let n = T(v).explored.states.find((t) => t.key === e)?.road ?? !0
      return n === (T(v).explored.states.find((e) => e.key === t)?.road ?? !0) ? 0 : n ? -1 : 1
    },
    at = (e) => {
      e.startsWith(`?`) ? T(f).fire(e.slice(1)) : T(f).goToState(e)
    },
    ot = K(() => T(v).explored.states.find((e) => e.current)?.key ?? null),
    st = K(() => {
      let e = new Map()
      for (let t of T(v).allowed) e.set(Xe(t), [...e.get(Xe(t)) ?? [], t])
      return [...e.entries()].map(([e, t]) => ({ phrase: e, steps: t, names: tt(t), composer: ea(t.map((e) => e.label)) }))
    }),
    ct = K(() => ({
      state: T(v).state,
      allowed: T(v).allowed,
      memory: T(v).memory,
      current: T(v).current,
      last: T(v).last,
      position: T(v).position,
      length: T(v).length,
      real: T(v).real,
    })),
    lt = K(() => T(S)?.frames.view ? T(S).info.parts?.length ? T(S).info.parts : [{ id: `view`, title: `The model's view` }] : []),
    ut = (e) => `view:${e}`,
    dt = K(
      () => [
        { id: `machine`, title: `The path` },
        ...T(lt).map((e) => ({ id: ut(e.id), title: e.title })),
        ...T(m) ? [{ id: `ui`, title: T(te) ? `The app` : `The app, in this state` }, { id: `every`, title: `Every state` }] : [],
        { id: `happened`, title: `What happened · what can happen` },
        { id: `paths`, title: `Paths and bookmarks` },
        { id: `state`, title: `The state` },
        { id: `editor`, title: `The model's files` },
        { id: `check`, title: `Properties` },
        ...T(S)?.info.codegen || T(S)?.info.run ? [{ id: `code`, title: `Code · generate and run` }] : [],
      ],
    ),
    ft = K(() => {
      let e = [...T(lt).map((e) => ut(e.id)), ...T(m) ? [`ui`] : []],
        t = e.at(-1),
        n = e.slice(0, -1),
        r = { card: `machine` },
        i = (e) => e.length === 0 ? null : e.length === 1 ? { card: e[0] } : { dir: `row`, ratio: .38, a: { card: e[0] }, b: i(e.slice(1)) },
        a = t ? n.length ? { dir: `col`, ratio: .5, a: i(n), b: { card: t } } : { card: t } : null,
        o = { dir: `col`, ratio: .6, a: { card: `happened` }, b: { card: `paths` } },
        s = a ? { dir: `row`, ratio: .7, a, b: o } : o,
        c = [`editor`, `check`, ...T(dt).some((e) => e.id === `code`) ? [`code`] : [], `state`, ...T(m) ? [`every`] : []]
      return T(te)
        ? {
          root: {
            dir: `row`,
            ratio: .7,
            a: { card: `ui` },
            b: { dir: `col`, ratio: .5, a: r, b: { dir: `col`, ratio: .6, a: { card: `happened` }, b: { card: `paths` } } },
          },
          closed: c,
          maximised: null,
        }
        : { root: { dir: `row`, ratio: .34, a: r, b: s }, closed: c, maximised: null }
    }),
    pt = K(() =>
      `step ${T(v).position} of ${T(v).length} on this road${T(v).real > 0 ? `, ${T(v).real} recorded from a real run` : ``}; ${
        T(v).explored.states.length
      } different states seen`
    ),
    mt = K(
      () => [
        {
          label: `Undo the last step`,
          icon: pi,
          disabled: T(v).position !== T(v).length || T(v).length <= T(v).real,
          why: `Only the last step taken, from the end of the road`,
          onselect: () => T(f).undo(),
        },
        { label: `Begin again`, icon: gi, onselect: () => T(f).beginAgain() },
        {
          label: `The state seen before`,
          icon: Ti,
          rule: !0,
          disabled: !T(v).canRevisit.back,
          why: `Nothing seen before this state`,
          onselect: () => T(f).revisit(-1),
        },
        { label: `The state seen next`, icon: Oi, disabled: !T(v).canRevisit.forward, why: `Nothing seen after this state`, onselect: () => T(f).revisit(1) },
        { label: T(Oe) ? `Path copied` : `Copy the path`, icon: yi, rule: !0, onselect: () => void ht() },
        { label: `Load a path…`, icon: Si, onselect: () => (D(Te, !0), D(De, ``)) },
        ...T(v).branches.length > 1
          ? T(v).branches.map((e, t) => ({
            label: `Road ${t + 1} · ${e.entries.length} steps${e.real ? `, real` : ``}`,
            checked: T(v).shown === t,
            ...t === 0 ? { rule: !0, group: `Roads` } : {},
            onselect: () => T(f).switchTo(t),
            ...t > 0 ? { onremove: () => T(f).removeRoad(t), removeLabel: `Remove road ${t + 1}` } : {},
          }))
          : [],
      ],
    ),
    ht = async () => {
      await navigator.clipboard.writeText(T(f).pathText()), D(Oe, !0)
    },
    gt = () => {
      let e = T(f).load(T(Ee))
      D(De, e.refused ? `Loaded ${e.loaded} steps; refused at line ${e.refused.line}, ${e.refused.label}: ${e.refused.why}.` : `Loaded ${e.loaded} steps.`, !0),
        e.refused || D(Te, !1)
    },
    _t = K(() => {
      if (!T(S) || !T(v).state) return []
      let e = new Map(T(S).session.stepper.description.state.map((e) => [e.name, e.sort])),
        t = new Map((T(S).info.state_notes ?? []).map((e) => [e.name, e])),
        n = T(v).position > 0 ? T(S).session.stateAt(T(v).position - 1) : void 0
      return Object.entries(T(v).state).map(([r, i]) => ({
        name: r,
        value: i,
        ...e.get(r) ? { sort: e.get(r) } : {},
        ...n ? { prev: n[r] } : {},
        ...t.get(r)?.note ? { note: t.get(r).note } : {},
        ...t.get(r)?.section ? { section: t.get(r).section } : {},
      }))
    })
  var vt = yo(),
    yt = P(vt),
    bt = (e) => {
      var n = ya(),
        r = M(n),
        a = P(r),
        c = C(a, !0),
        l = G(a, 2),
        u = (e) => {
          var t = fa()
          b(e, t)
        }
      s(l, (e) => {
        T(m) && e(u)
      })
      var d = G(l, 2)
      L(r)
      var f = G(r, 2),
        p = (e) => {
          var t = pa()
          b(e, t)
        },
        h = (e) => {
          var t = ma(), n = C(t, !0)
          W(() => o(n, T(v).problem)), b(e, t)
        },
        g = (e) => {
          var n = ga(),
            r = P(n),
            i = (e) => {
              var t = ie(`The UI tab shows the project's app and its parts. This project has not declared any yet.`)
              b(e, t)
            },
            a = (e) => {
              var n = ha()
              t(4), b(e, n)
            }
          s(r, (e) => {
            T(m) ? e(i) : e(a, -1)
          }),
            L(n),
            b(e, n)
        },
        _ = (e) => {
          var t = va(),
            n = M(t),
            r = (e) => {
              var t = _a()
              b(e, t)
            }
          s(n, (e) => {
            T(m) && e(r)
          })
          var a = G(n, 2), c = P(a), l = () => T(ae).get(), u = (e) => T(ae).set(e)
          {
            let e = K(() => !T(m)), t = K(() => T(m) ? `The app and its parts` : `The models of the project`)
            X(c, {
              quiet: !0,
              get compact() {
                return T(e)
              },
              get items() {
                return T(ue)
              },
              get spec() {
                return T(le)
              },
              get label() {
                return T(t)
              },
              get view() {
                return l()
              },
              set view(e) {
                u(e)
              },
              onopen: de,
              mark: (e) => Fe(e, T(v).opening),
              nothing: `No model matches`,
            })
          }
          L(a)
          var d = G(a, 2),
            f = (e) => {
              var t = ma(), n = C(t, !0)
              W(() => o(n, T(v).problem)), b(e, t)
            }
          s(d, (e) => {
            T(v).problem && e(f)
          }),
            W(() => i(a, `data-part`, T(m) ? `ui-studies` : `studies`)),
            b(e, t)
        }
      s(f, (e) => {
        T(v).phase === `loading` ? e(p) : T(v).phase === `error` ? e(h, 1) : T(v).studies.length === 0 ? e(g, 2) : e(_, -1)
      })
      var y = G(f, 2),
        x = (e) => {
          Ur(e, {})
        }
      s(y, (e) => {
        T(m) && e(x)
      }),
        W(() => {
          o(c, T(m) ? `UI` : `Models`), i(d, `hidden`, T(m))
        }),
        b(e, n)
    },
    xt = (e) => {
      var n = vo(),
        r = P(n),
        a = (e) => {
          var t = Ca(), n = P(t)
          _(n, 17, () => T(v).config, (e) => e.name, (e, t) => {
            var n = ba(), r = P(n), i = C(r, !0), a = G(r)
            h(a), L(n), W(() => o(i, T(t).says)), p(a, () => T(Me)[T(t).name], (e) => T(Me)[T(t).name] = e), b(e, n)
          })
          var r = G(n, 2),
            i = (e) => {
              var t = xa(), n = G(M(t), 2)
              Y(n, {
                variant: `danger`,
                get icon() {
                  return gi
                },
                label: `Start over`,
                onclick: () => {
                  D(Ae, !1), D(je, !1), T(f).reconfigure(T(Me))
                },
              })
              var r = G(n, 2)
              Y(r, { label: `Keep the path`, onclick: () => D(je, !1) }), b(e, t)
            },
            a = (e) => {
              var t = Sa(), n = M(t)
              Y(n, {
                variant: `primary`,
                get icon() {
                  return gi
                },
                label: `Start over with these`,
                hint: `A new run from the start; copy the path first to keep it`,
                onclick: () => D(je, !0),
              })
              var r = G(n, 2)
              Y(r, { label: `Cancel`, onclick: () => D(Ae, !1) }), b(e, t)
            }
          s(r, (e) => {
            T(je) ? e(i) : e(a, -1)
          }),
            L(t),
            b(e, t)
        }
      s(r, (e) => {
        T(Ae) && e(a)
      })
      var u = G(r, 2),
        d = (e) => {
          var t = Ta(), n = G(P(t), 2)
          g(n)
          var r = G(n, 2), i = P(r)
          Y(i, {
            variant: `primary`,
            get icon() {
              return Si
            },
            label: `Load`,
            onclick: gt,
          })
          var a = G(i, 2)
          Y(a, { label: `Cancel`, onclick: () => D(Te, !1) })
          var c = G(a, 2),
            l = (e) => {
              var t = wa(), n = C(t, !0)
              W(() => o(n, T(De))), b(e, t)
            }
          s(c, (e) => {
            T(De) && e(l)
          }),
            L(r),
            L(t),
            p(n, () => T(Ee), (e) => D(Ee, e)),
            b(e, t)
        }
      s(u, (e) => {
        T(Te) && e(d)
      })
      var E = G(u, 2)
      {
        let e = (e) => {
            var n = Na(),
              r = M(n),
              a = P(r),
              c = C(a, !0),
              l = G(a, 2),
              u = C(l, !0),
              d = G(l, 2),
              p = (e) => {
                var n = Ea(), r = P(n)
                _(r, 19, () => T(v).config, (e) => e.name, (e, n, r) => {
                  t()
                  var i = ie()
                  W(() => o(i, `${T(r) ? ` · ` : ``}${T(n).value ?? ``} ${T(n).says ?? ``}`)), b(e, i)
                })
                var a = G(r, 2)
                L(n),
                  W(() => i(a, `aria-pressed`, T(Ae))),
                  U(`click`, a, () => (D(Ae, !T(Ae)), D(je, !1), D(Me, Object.fromEntries(T(v).config.map((e) => [e.name, Number(e.value)])), !0))),
                  b(e, n)
              }
            s(d, (e) => {
              T(v).config.length > 0 && e(p)
            }), L(r)
            var m = G(r, 2),
              h = (e) => {
                var t = Da(), n = P(t), r = C(n, !0), i = G(n, 2)
                Y(i, {
                  compact: !0,
                  size: `sm`,
                  get icon() {
                    return w
                  },
                  label: `Close this note`,
                  hint: `It comes back from the Layout menu, as About this model`,
                  onclick: () => Ue(!1),
                }),
                  L(t),
                  W(() => o(r, T(B))),
                  b(e, t)
              }
            s(m, (e) => {
              T(B) && T(He) && e(h)
            })
            var g = G(m, 2),
              y = (e) => {
                var t = ka(),
                  n = P(t),
                  r = G(P(n)),
                  i = (e) => {
                    var t = ie(`The path on the left draws each state you reach. To edit or check the model, open its cards from the Layout menu.`)
                    b(e, t)
                  }
                s(r, (e) => {
                  T(Le) && e(i)
                }), L(n)
                var a = G(n, 2),
                  o = (e) => {
                    var t = Oa()
                    U(`click`, t, () => D(Le, !0)), b(e, t)
                  }
                s(a, (e) => {
                  T(Le) || e(o)
                })
                var c = G(a, 2)
                Y(c, {
                  compact: !0,
                  size: `sm`,
                  get icon() {
                    return w
                  },
                  label: `Close this note`,
                  hint: `It comes back from the Layout menu`,
                  onclick: () => Ge(!1),
                }),
                  L(t),
                  b(e, t)
              }
            s(g, (e) => {
              T(Ie) && e(y)
            })
            var x = G(g, 2),
              E = (e) => {
                var t = wa(), n = C(t, !0)
                W(() => o(n, T($).reloaded)), b(e, t)
              }
            s(x, (e) => {
              T($)?.reloaded && e(E)
            })
            var O = G(x, 2),
              k = (e) => {
                var t = ma(), n = C(t, !0)
                W(() => o(n, T(v).failure)), b(e, t)
              }
            s(O, (e) => {
              T(v).failure && e(k)
            })
            var A = G(O, 2),
              j = (e) => {
                var t = Ma(),
                  n = M(t),
                  r = (e) => {
                    var t = Aa(), n = C(t, !0)
                    W(() => o(n, T(v).space.progress ?? `Exploring the model.`)), b(e, t)
                  }
                s(n, (e) => {
                  T(v).space.exploring && e(r)
                })
                var a = G(n, 2),
                  c = (e) => {
                    var t = ma(), n = C(t)
                    W(() => o(n, `The exploration failed: ${T(v).space.failure ?? ``}`)), b(e, t)
                  }
                s(a, (e) => {
                  T(v).space.failure && e(c)
                })
                var l = G(a, 2),
                  u = (e) => {
                    var t = ja(), n = P(t), r = G(n), a = C(r)
                    L(t),
                      W((e, t) => {
                        o(n, `Showing the ${e ?? ``} states nearest the start. The model has more. `),
                          r.disabled = T(v).space.exploring,
                          i(r, `title`, T(v).space.exploring ? `An exploration is running` : void 0),
                          o(a, `Explore up to ${t ?? ``}`)
                      }, [() => T(v).space.bound.toLocaleString(`en`), () => (T(v).space.bound * 2).toLocaleString(`en`)]),
                      U(`click`, r, () => T(f).exploreMore()),
                      b(e, t)
                  }
                s(l, (e) => {
                  T(v).space.truncated && e(u)
                })
                var d = G(l, 2),
                  p = (e) => {
                    var t = wa(), n = C(t)
                    W((e) => o(n, `Left out, since their arguments cannot be listed: ${e ?? ``}.`), [() => T(v).space.skipped.join(`, `)]), b(e, t)
                  }
                s(d, (e) => {
                  T(v).space.skipped.length && e(p)
                }), b(e, t)
              }
            s(A, (e) => {
              T(v).space && e(j)
            }),
              W((e, t) => {
                o(c, e), o(u, t)
              }, [() => I(T(S).info), () => I(T(S).info)]),
              b(e, n)
          },
          n = (e) => {
            var t = Pa(), n = C(t, !0)
            W(() => o(n, T(m) ? T(te) ? `Back to the app and its parts` : `Back to the parts of the app` : `All models`)),
              U(`click`, t, () => T(f).close()),
              b(e, t)
          },
          r = (e, t = l) => {
            var n = x(),
              r = M(n),
              a = (e) => {
                var t = Fa(), n = P(t)
                {
                  let e = K(() => T(v).position === 0)
                  Y(n, {
                    compact: !0,
                    size: `sm`,
                    get icon() {
                      return ee
                    },
                    label: `Back one step`,
                    hint: `Forward returns`,
                    get disabled() {
                      return T(e)
                    },
                    why: `Already at the start`,
                    onclick: () => T(f).back(),
                  })
                }
                var r = G(n, 2), a = C(r), s = G(r, 2)
                {
                  let e = K(() => T(v).position >= T(v).length)
                  Y(s, {
                    compact: !0,
                    size: `sm`,
                    get icon() {
                      return ne
                    },
                    label: `Forward one step`,
                    get disabled() {
                      return T(e)
                    },
                    why: `Already at the end of this road`,
                    onclick: () => T(f).forward(),
                  })
                }
                $e(G(s, 2), {
                  label: `More for the path`,
                  get entries() {
                    return T(mt)
                  },
                }),
                  L(t),
                  W(() => {
                    i(r, `aria-label`, T(pt)), i(r, `title`, T(pt)), o(a, `${T(v).position ?? ``} / ${T(v).length ?? ``}`)
                  }),
                  b(e, t)
              },
              c = (e) => {
                {
                  let t = K(() => [{ label: `Read the saved paths again`, icon: br, onselect: () => void T(f).reread() }])
                  $e(e, {
                    label: `More for the saved paths`,
                    get entries() {
                      return T(t)
                    },
                  })
                }
              }
            s(r, (e) => {
              t() === `machine` ? e(a) : t() === `paths` && e(c, 1)
            }), b(e, n)
          },
          a = (e, n = l) => {
            var r = x(),
              a = M(r),
              u = (e) => {
                {
                  let t = K(() => new Set(T(v).bookmarks.map((e) => e.key)))
                  _r(e, {
                    label: `the state machine explored so far`,
                    notation: `path`,
                    stable: !0,
                    get nodes() {
                      return T(rt).nodes
                    },
                    get edges() {
                      return T(rt).edges
                    },
                    order: it,
                    onpick: at,
                    get pinned() {
                      return T(v).pinned
                    },
                    onpin: (e) => T(f).pin(e),
                    get bookmarked() {
                      return T(t)
                    },
                    onbookmark: (e) => T(f).bookmark(e),
                    get follow() {
                      return T(ot)
                    },
                  })
                }
              },
              d = (e) => {
                var t = Xa(),
                  n = P(t),
                  r = (e) => {
                    var t = Ia()
                    b(e, t)
                  }
                s(n, (e) => {
                  T(v).branches.length > 1 && e(r)
                })
                var a = G(n, 2)
                _(a, 16, () => T(We), (e) => e, (e, t) => {
                  var n = La(), r = C(n, !0)
                  W(() => o(r, t)), b(e, n)
                })
                var c = G(a, 2),
                  l = (e) => {
                    var t = Ha(),
                      n = M(t),
                      r = C(n),
                      i = G(n, 2),
                      a = (e) => {
                        var t = Ra(), n = C(t, !0)
                        W(() => o(n, T(v).last.input.text)), b(e, t)
                      }
                    s(i, (e) => {
                      T(v).last.input.text && e(a)
                    })
                    var c = G(i, 2),
                      l = C(c, !0),
                      u = G(c, 2),
                      d = (e) => {
                        var t = Va(), n = G(M(t), 2)
                        _(n, 21, () => T(v).last.outputs, y, (e, t) => {
                          var n = Ba(),
                            r = P(n),
                            i = C(r, !0),
                            a = G(r),
                            c = (e) => {
                              var n = za(), r = C(n, !0)
                              W(() => o(r, T(t).text)), b(e, n)
                            }
                          s(a, (e) => {
                            T(t).text && e(c)
                          })
                          var l = G(a), u = C(l, !0)
                          L(n),
                            W((e) => {
                              o(i, e), o(u, T(t).label)
                            }, [() => Xe(T(t))]),
                            b(e, n)
                        }),
                          L(n),
                          b(e, t)
                      }
                    s(u, (e) => {
                      T(v).last.outputs.length > 0 && e(d)
                    }),
                      W((e) => {
                        o(r, `${e ?? ``}${T(v).last.real ? ` · real` : ``}`), o(l, T(v).last.input.label)
                      }, [() => Xe(T(v).last.input)]),
                      b(e, t)
                  },
                  u = (e) => {
                    var t = Ua()
                    b(e, t)
                  }
                s(c, (e) => {
                  T(v).last ? e(l) : e(u, -1)
                })
                var d = G(c, 2),
                  p = G(P(d), 2),
                  m = (e) => {
                    var t = Wa(), n = G(P(t))
                    L(t),
                      W(() => {
                        n.disabled = T(v).space.exploring,
                          i(n, `title`, T(v).space.exploring ? `An exploration is running` : `The new states join the ones shown`)
                      }),
                      U(`click`, n, () => T(f).exploreFromHere()),
                      b(e, t)
                  },
                  h = (e) => {
                    var t = Ga(), n = G(M(t), 2), r = P(n)
                    {
                      let e = K(() => T(v).position === 0)
                      Y(r, {
                        size: `sm`,
                        get icon() {
                          return ee
                        },
                        label: `Back one step`,
                        get disabled() {
                          return T(e)
                        },
                        why: `Already at the start`,
                        onclick: () => T(f).back(),
                      })
                    }
                    var i = G(r, 2)
                    Y(i, {
                      size: `sm`,
                      get icon() {
                        return gi
                      },
                      label: `Begin again`,
                      hint: `From the start, on a new road`,
                      onclick: () => T(f).beginAgain(),
                    })
                    var a = G(i, 2)
                    Y(a, {
                      size: `sm`,
                      get icon() {
                        return yi
                      },
                      label: `Copy the path`,
                      onclick: () => void ht(),
                    }),
                      L(n),
                      b(e, t)
                  }
                s(p, (e) => {
                  T(v).space?.atEdge ? e(m) : T(v).allowed.length === 0 && e(h, 1)
                })
                var g = G(p, 2)
                _(g, 21, () => T(st), (e) => e.phrase, (e, t) => {
                  var n = qa(),
                    r = P(n),
                    a = C(r, !0),
                    c = G(r, 2),
                    l = (e) => {
                      ia(e, {
                        get composer() {
                          return T(t).composer
                        },
                        get steps() {
                          return T(t).steps
                        },
                        name: (e) => T(t).names.get(e.label) ?? et(e),
                        fire: (e) => T(f).fire(e),
                      })
                    },
                    u = (e) => {
                      var n = Ka()
                      _(n, 21, () => T(t).steps, (e) => e.label, (e, n) => {
                        {
                          let r = K(() => T(t).names.get(T(n).label) ?? et(T(n))), i = K(() => T(n).text ? `${T(n).text} (${T(n).label})` : T(n).label)
                          Y(e, {
                            get label() {
                              return T(r)
                            },
                            get hint() {
                              return T(i)
                            },
                            onclick: () => T(f).fire(T(n).label),
                          })
                        }
                      }),
                        L(n),
                        W(() => i(n, `aria-label`, `${T(t).phrase}: steps`)),
                        b(e, n)
                    }
                  s(c, (e) => {
                    T(t).composer ? e(l) : e(u, -1)
                  }),
                    L(n),
                    W(() => o(a, T(t).phrase)),
                    b(e, n)
                }),
                  L(g),
                  L(d)
                var x = G(d, 2),
                  w = (e) => {
                    var t = Ya(), n = G(M(t), 2)
                    _(n, 17, () => T(S).sayProblems, (e) => e.file + e.line, (e, t) => {
                      var n = Ja(), r = C(n)
                      W(() => o(r, `${T(t).file ?? ``}:${T(t).line ?? ``} ${T(t).why ?? ``}`)), b(e, n)
                    })
                    var r = G(n, 2)
                    _(r, 16, () => T(v).diagrams.problems, (e) => e, (e, t) => {
                      var n = Ja(), r = C(n, !0)
                      W(() => o(r, t)), b(e, n)
                    }), b(e, t)
                  }
                s(x, (e) => {
                  ;(T(S).sayProblems.length > 0 || T(v).diagrams.problems.length > 0) && e(w)
                }),
                  L(t),
                  b(e, t)
              },
              p = (e) => {
                var n = ao(),
                  r = P(n),
                  i = P(r),
                  a = (e) => {
                    var t = Za(), n = M(t)
                    Y(n, {
                      variant: `danger`,
                      get icon() {
                        return Er
                      },
                      label: `Stop`,
                      onclick: () => T(f).stop(),
                    })
                    var r = G(n, 2), i = C(r)
                    W(() =>
                      o(i, `${T(v).playing.kind === `random` ? `Random run` : `Replay`} · ${T(v).playing.name ?? ``} · ${T(v).playing.steps ?? ``} steps`)
                    ), b(e, t)
                  },
                  c = (e) => {
                    var n = Qa(), r = M(n)
                    {
                      let e = K(() => T(v).allowed.length === 0)
                      Y(r, {
                        get icon() {
                          return ji
                        },
                        label: `Play a random run`,
                        hint: `Random steps from this state`,
                        get disabled() {
                          return T(e)
                        },
                        why: `Nothing can happen in this state`,
                        onclick: () => T(f).playRandom(),
                      })
                    }
                    t(2), b(e, n)
                  }
                s(i, (e) => {
                  T(v).playing ? e(a) : e(c, -1)
                }), L(r)
                var l = G(r, 4),
                  u = (e) => {
                    var t = $a()
                    b(e, t)
                  }
                s(l, (e) => {
                  T(v).bookmarks.length === 0 && e(u)
                })
                var d = G(l, 2),
                  p = (e) => {
                    var t = eo(), n = P(t)
                    X(n, {
                      quiet: !0,
                      compact: !0,
                      get items() {
                        return T(v).bookmarks
                      },
                      get spec() {
                        return he
                      },
                      label: `Bookmarks`,
                      onopen: (e) => T(f).goToBookmark(e),
                      get view() {
                        return T(fe)
                      },
                      set view(e) {
                        D(fe, e, !0)
                      },
                    }),
                      L(t),
                      b(e, t)
                  }
                s(d, (e) => {
                  T(v).bookmarks.length > 0 && e(p)
                })
                var m = G(d, 4),
                  h = (e) => {
                    var t = to()
                    b(e, t)
                  }
                s(m, (e) => {
                  T(v).runs.length === 0 && e(h)
                })
                var g = G(m, 2),
                  _ = (e) => {
                    var t = no(), n = P(t)
                    X(n, {
                      quiet: !0,
                      compact: !0,
                      get items() {
                        return T(ge)
                      },
                      get spec() {
                        return _e
                      },
                      label: `Runs kept`,
                      onopen: Q,
                      get view() {
                        return T(pe)
                      },
                      set view(e) {
                        D(pe, e, !0)
                      },
                    }),
                      L(t),
                      b(e, t)
                  }
                s(g, (e) => {
                  T(v).runs.length > 0 && e(_)
                })
                var y = G(g, 4),
                  x = (e) => {
                    var t = ro()
                    b(e, t)
                  }
                s(y, (e) => {
                  T(S).saved.length === 0 && e(x)
                })
                var w = G(y, 2),
                  E = (e) => {
                    var t = io(), n = P(t)
                    X(n, {
                      quiet: !0,
                      compact: !0,
                      get items() {
                        return T(S).saved
                      },
                      get spec() {
                        return xe
                      },
                      label: `Found by checking`,
                      onopen: Se,
                      get view() {
                        return T(me)
                      },
                      set view(e) {
                        D(me, e, !0)
                      },
                    }),
                      L(t),
                      b(e, t)
                  }
                s(w, (e) => {
                  T(S).saved.length > 0 && e(E)
                }),
                  L(n),
                  b(e, n)
              },
              m = (e) => {
                {
                  let t = K(() => T($) ? { can: T($).canStart, job: T($).job, busy: T($).busy, start: () => void T(f).startJob(`build`) } : null)
                  Fr(e, {
                    get open() {
                      return T(S)
                    },
                    get full() {
                      return T(te)
                    },
                    get position() {
                      return T(v).position
                    },
                    get branch() {
                      return T(v).shown
                    },
                    get length() {
                      return T(v).length
                    },
                    fire: (e) => T(f).fire(e),
                    named: (e) => T(f).named(e),
                    get build() {
                      return T(t)
                    },
                    stop: () => void T(f).stopJob(),
                  })
                }
              },
              h = (e) => {
                {
                  let t = K(() => T(f).everyState())
                  Vr(e, {
                    get open() {
                      return T(S)
                    },
                    get every() {
                      return T(t)
                    },
                    say: (e) => Xe(T(S).session.act(e)),
                    named: (e) => T(f).named(e),
                    reach: (e) => T(f).reach(e),
                  })
                }
              },
              g = (e) => {
                {
                  let t = K(() => T(dt).find((e) => e.id === n())?.title ?? `the model's view`),
                    r = K(() => `${be(T(S).frames.host, `view`, T(S).frames.view)}${n() === `view:view` ? `` : `&part=${encodeURIComponent(n().slice(5))}`}`)
                  Gr(e, {
                    get title() {
                      return T(t)
                    },
                    get src() {
                      return T(r)
                    },
                    get data() {
                      return T(ct)
                    },
                    get says() {
                      return T(S).session.says
                    },
                    fire: (e) => T(f).fire(e),
                    can: (e) => T(f).can(e),
                  })
                }
              },
              w = K(() => n().startsWith(`view:`) && T(S).frames.view),
              E = (e) => {
                ui(e, {
                  label: `the model's state`,
                  get rows() {
                    return T(_t)
                  },
                })
              },
              O = (e) => {
                var t = co(), n = P(t), r = G(P(n), 2)
                _(r, 20, () => T($).files, (e) => e, (e, t) => {
                  {
                    let n = K(() => ke(t)), r = K(() => t === T($).file), i = K(() => (T($).dirty || T($).saving) && t !== T($).file)
                    Y(e, {
                      size: `sm`,
                      get icon() {
                        return Ki
                      },
                      get label() {
                        return t
                      },
                      get hint() {
                        return T(n)
                      },
                      get pressed() {
                        return T(r)
                      },
                      get disabled() {
                        return T(i)
                      },
                      onclick: () => void T(f).openFile(t),
                    })
                  }
                }), L(r)
                var i = G(r, 2),
                  a = P(i),
                  c = (e) => {
                    var t = oo(), n = M(t), r = P(n), i = C(r), a = G(r, 2)
                    {
                      let e = K(() => T($).busy ? `A job is running on the files: wait for it` : `write this file; the tab reads the study again`),
                        t = K(() => !T($).dirty || T($).saving || T($).busy)
                      Y(a, {
                        size: `sm`,
                        variant: `primary`,
                        get icon() {
                          return Bi
                        },
                        label: `Save`,
                        get hint() {
                          return T(e)
                        },
                        get disabled() {
                          return T(t)
                        },
                        onclick: () => void T(f).save(),
                      })
                    }
                    var s = G(a, 2)
                    {
                      let e = K(() => !T($).dirty || T($).saving)
                      Y(s, {
                        size: `sm`,
                        get icon() {
                          return Ui
                        },
                        label: `Revert`,
                        hint: `back to the file as saved`,
                        get disabled() {
                          return T(e)
                        },
                        onclick: () => T(f).revert(),
                      })
                    }
                    L(n)
                    var c = G(n, 2)
                    {
                      let e = K(() => `the file ${T($).file}`)
                      Xi(c, {
                        get label() {
                          return T(e)
                        },
                        get file() {
                          return T($).file
                        },
                        get text() {
                          return T($).text
                        },
                        get readonly() {
                          return T($).saving
                        },
                        onchange: (e) => T(f).edit(e),
                        onsave: () => void T(f).save(),
                      })
                    }
                    W((e) => o(i, `${T($).file ?? ``} · ${e ?? ``} · ${T($).saving ? `saving…` : T($).dirty ? `changes not saved` : `saved`}`), [
                      () => ke(T($).file),
                    ]), b(e, t)
                  },
                  l = (e) => {
                    var t = so()
                    b(e, t)
                  }
                s(a, (e) => {
                  T($).file ? e(c) : e(l, -1)
                })
                var u = G(a, 2),
                  d = (e) => {
                    var t = ma(), n = C(t, !0)
                    W(() => o(n, T($).problem)), b(e, t)
                  }
                s(u, (e) => {
                  T($).problem && e(d)
                }),
                  L(i),
                  L(n),
                  L(t),
                  b(e, t)
              },
              k = (e) => {
                var t = mo(),
                  n = G(P(t), 2),
                  r = (e) => {
                    var t = lo()
                    b(e, t)
                  },
                  i = (e) => {
                    var t = po(), n = M(t), r = P(n)
                    {
                      let e = K(() => `${T($).properties.length} properties, one after the other`),
                        t = K(() => !T($).canStart.ok || !T(S).info.system),
                        n = K(() => T(S).info.system ? T($).canStart.why : `The study names no specification to check (% system)`)
                      Y(r, {
                        variant: `primary`,
                        get icon() {
                          return Li
                        },
                        label: `Check all`,
                        get hint() {
                          return T(e)
                        },
                        get disabled() {
                          return T(t)
                        },
                        get why() {
                          return T(n)
                        },
                        onclick: () => void T(f).startJob(`check`),
                      })
                    }
                    var i = G(r, 2),
                      a = (e) => {
                        Y(e, {
                          variant: `danger`,
                          get icon() {
                            return Er
                          },
                          label: `Stop`,
                          onclick: () => void T(f).stopJob(),
                        })
                      }
                    s(i, (e) => {
                      T($).busy && T($).job?.kind === `check` && e(a)
                    }), L(n)
                    var l = G(n, 2)
                    _(l, 20, () => T($).properties, (e) => e, (e, t) => {
                      let n = K(() => Ke(t)), r = K(() => T($).verdicts.get(t))
                      var i = fo(), a = P(i), l = C(a, !0), u = G(a, 2), d = C(u, !0), p = G(u, 2)
                      {
                        let e = K(() => `Check ${qe(t)}`), n = K(() => !T($).canStart.ok)
                        Y(p, {
                          size: `sm`,
                          compact: !0,
                          get icon() {
                            return Li
                          },
                          get label() {
                            return T(e)
                          },
                          hint: `Check this property alone`,
                          get disabled() {
                            return T(n)
                          },
                          get why() {
                            return T($).canStart.why
                          },
                          onclick: () => void T(f).startJob(`check`, t),
                        })
                      }
                      var m = G(p, 2)
                      {
                        let e = K(() => `Open ${qe(t)}`), n = K(() => T($).dirty || T($).saving)
                        Y(m, {
                          size: `sm`,
                          compact: !0,
                          get icon() {
                            return Ki
                          },
                          get label() {
                            return T(e)
                          },
                          hint: `Open its formula in the editor`,
                          get disabled() {
                            return T(n)
                          },
                          why: `Save or revert the open file first`,
                          onclick: () => void T(f).openFile(t),
                        })
                      }
                      var h = G(m, 2),
                        g = (e) => {
                          let t = K(() => T(S).saved.find((e) => T(r).path?.endsWith(e.name)))
                          var n = x(),
                            i = M(n),
                            a = (e) => {
                              Y(e, {
                                size: `sm`,
                                get icon() {
                                  return Pi
                                },
                                label: `Replay the counterexample`,
                                hint: `The steps that break it, one a second`,
                                onclick: () => T(f).replay(T(t).name, T(t).text),
                              })
                            }
                          s(i, (e) => {
                            T(t) && e(a)
                          }), b(e, n)
                        }
                      s(h, (e) => {
                        T(r)?.path && e(g)
                      })
                      var _ = G(h, 2),
                        v = (e) => {
                          var t = uo(), n = C(t, !0)
                          W(() => o(n, T(r).output)), b(e, t)
                        }
                      s(_, (e) => {
                        T(r)?.output && e(v)
                      }),
                        L(i),
                        W((e) => {
                          c(a, 1, `verdict ${T(n).tone ?? ``}`, `svelte-fyecye`), o(l, T(n).words), o(d, e)
                        }, [() => qe(t)]),
                        b(e, i)
                    }),
                      L(l),
                      b(e, t)
                  }
                s(n, (e) => {
                  T($).properties.length === 0 ? e(r) : e(i, -1)
                })
                var a = G(n, 2),
                  l = (e) => {
                    var t = Ra(), n = C(t, !0)
                    W(() => o(n, T($).job.outcome ? T($).job.says : `${Ye.check}… ${T(Je)}`)), b(e, t)
                  }
                s(a, (e) => {
                  T($).job?.kind === `check` && e(l)
                }),
                  L(t),
                  b(e, t)
              },
              A = (e) => {
                var t = _o(),
                  n = P(t),
                  r = P(n),
                  i = G(r),
                  a = (e) => {
                    var t = ie(`Run builds the study's program and shows what it prints.`)
                    b(e, t)
                  }
                s(i, (e) => {
                  T(S).info.run && e(a)
                }), L(n)
                var c = G(n, 2), l = P(c)
                {
                  let e = K(() => T(S).spaces ? `Generate the code` : `Generate Rust`),
                    t = K(() => T(S).info.build ? `naima-codegen, then ${T(S).info.build}` : `naima-codegen on this study`),
                    n = K(() => !T(S).info.codegen || !T($).canStart.ok),
                    r = K(() => T(S).info.codegen ? T($).canStart.why : `This study has no codegen.toml: nothing to generate`)
                  Y(l, {
                    variant: `primary`,
                    get icon() {
                      return Z
                    },
                    get label() {
                      return T(e)
                    },
                    get hint() {
                      return T(t)
                    },
                    get disabled() {
                      return T(n)
                    },
                    get why() {
                      return T(r)
                    },
                    onclick: () => void T(f).startJob(`generate`),
                  })
                }
                var u = G(l, 2),
                  d = (e) => {
                    {
                      let t = K(() => T(S).info.run ?? ``),
                        n = K(() => !T(S).info.run || !T($).canStart.ok),
                        r = K(() => T(S).info.run ? T($).canStart.why : `This study declares no program to run (% run in its %@ui block)`)
                      Y(e, {
                        get icon() {
                          return ye
                        },
                        label: `Run the program`,
                        get hint() {
                          return T(t)
                        },
                        get disabled() {
                          return T(n)
                        },
                        get why() {
                          return T(r)
                        },
                        onclick: () => void T(f).startJob(`run`),
                      })
                    }
                  }
                s(u, (e) => {
                  T(S).info.run && e(d)
                })
                var p = G(u, 2),
                  m = (e) => {
                    Y(e, {
                      variant: `danger`,
                      get icon() {
                        return Er
                      },
                      label: `Stop`,
                      hint: `Ends the job`,
                      onclick: () => void T(f).stopJob(),
                    })
                  }
                s(p, (e) => {
                  T($).busy && T($).job && T($).job.kind !== `check` && e(m)
                }), L(c)
                var h = G(c, 2),
                  g = (e) => {
                    var t = ho(), n = M(t), r = C(n, !0), i = G(n, 4), a = C(i, !0)
                    W((e) => {
                      o(r, T($).job.outcome ? T($).job.says : `${Ye[T($).job.kind]}… ${T(Je)}`), o(a, e)
                    }, [() =>
                      T($).job.lines.join(`
`) || `Nothing yet.`]), b(e, t)
                  },
                  _ = (e) => {
                    var t = go()
                    b(e, t)
                  }
                s(h, (e) => {
                  T($).job ? e(g) : e(_, -1)
                }),
                  L(t),
                  W(() => o(r, `naima-codegen writes code that behaves as the model does.${T(S).info.build ? ` The study is then built again.` : ``} `)),
                  b(e, t)
              }
            s(a, (e) => {
              n() === `machine`
                ? e(u)
                : n() === `happened`
                ? e(d, 1)
                : n() === `paths`
                ? e(p, 2)
                : n() === `ui`
                ? e(m, 3)
                : n() === `every`
                ? e(h, 4)
                : T(w)
                ? e(g, 5)
                : n() === `state` && T(v).state
                ? e(E, 6)
                : n() === `editor` && T($)
                ? e(O, 7)
                : n() === `check` && T($)
                ? e(k, 8)
                : n() === `code` && T($) && e(A, 9)
            }), b(e, r)
          },
          u = K(() => `study:${T(S).info.id}`),
          d = K(
            () => [
              ...T(Ie) ? [] : [{ title: `Start here`, says: `the note on where to start`, reopen: () => Ge(!0) }],
              ...T(B) && !T(He) ? [{ title: `About this model`, says: `what the machine is`, reopen: () => Ue(!0) }] : [],
            ],
          )
        Nt(E, {
          get key() {
            return T(u)
          },
          get cards() {
            return T(dt)
          },
          get initial() {
            return T(ft)
          },
          get notes() {
            return T(d)
          },
          lead: e,
          trail: n,
          tools: r,
          card: a,
          $$slots: { lead: !0, trail: !0, tools: !0, card: !0 },
        })
      }
      L(n), b(e, n)
    }
  s(yt, (e) => {
    T(S) ? e(xt, -1) : e(bt)
  }),
    L(vt),
    b(e, vt),
    r()
}
B([`click`])
export { bo as default, Oe as t }
