import { at as e, bt as t, wt as n, xt as r } from "./runtime-Bi5JbOE1.js"
import {
  $t as i,
  ai as d,
  dn as f,
  Fn as a,
  gr as p,
  ii as m,
  Mn as o,
  mn as h,
  Nn as s,
  oi as g,
  pn as _,
  si as v,
  ti as y,
  tn as b,
  un as x,
  Ur as c,
  vr as S,
  Vt as l,
  yn as C,
  Yr as u,
} from "./core-DG5PlLrL.js"
import { a as w, c as T, d as ee, f as te, i as ne, l as re, p as ie, r as ae, u as oe } from "./model-Bf9Gwk7I.js"
import { a as se, c as ce, d as le, f as ue, i as E, l as de, o as fe, r as pe, s as me, t as he, u as ge } from "./plan-chart-Te82t0yK.js"
import { i as _e, n as ve, r as ye, t as be } from "./plan.svelte-CUUB8mkL.js"
var xe = [`l1`, `l2`, `l3`, `l4`, `l5`, `l6`, `l7`],
  D = {
    left: 200,
    maxLeft: 280,
    narrowLeft: 120,
    right: 24,
    top: 28,
    lane: 37,
    stack: 31,
    column: 136,
    minDay: 12,
    narrow: 640,
    char: 6.5,
    laneChar: 7.6,
    step: 24,
    dateGap: 48,
  },
  O = (e) => Math.ceil(e.length * D.char) + 20,
  k = 864e5,
  Se = 4
function Ce(e) {
  let t = new Date(Math.floor(e / k) * k), n = (t.getUTCDay() + 6) % 7, r = t.getTime() - n * k
  return r < e ? r + 7 * k : r
}
var we = (e, t) => e === 0 ? `first` : e === t - 1 ? `last` : `then`
function A(e, t = 1180) {
  let n = Math.max(0, ...e.lanes.map((e) => e.label.length)),
    r = t < D.narrow ? D.narrowLeft : D.left,
    i = Math.min(Math.max(r, Math.ceil(n * D.laneChar) + 24), Math.max(r, D.maxLeft)),
    a = Math.max(4, Math.floor((i - 16) / D.laneChar)),
    o = Math.max(120, t - i - D.right),
    s,
    c = (e) => s(e.at),
    l,
    u = t,
    d = null
  if (e.axis === `commits`) {
    let n = e.now ?? 1 / 0,
      r = e.stops.map((e, t) => ({ s: e, i: t })).sort((e, t) => e.s.at - t.s.at || e.i - t.i).map((e) => e.s),
      a = new Map(),
      o = [],
      f = i + D.char * 2
    for (let e of r.filter((e) => e.at <= n)) {
      let t = e.kind === `fold` ? O(e.label ?? ``) : D.step
      a.set(e.id, f + t / 2), o.push({ x: f + t / 2, t: e.at }), f += t
    }
    d = f + D.step / 2, f = d + D.step
    let p = r.filter((e) => e.at > n)
    for (let e = 0; e < p.length;) {
      let t = p[e].at, n = p.filter((e) => e.at === t)
      e += n.length
      for (let e of n) a.set(e.id, f)
      o.push({ x: f, t }), f += Math.max(D.step * 2, ...n.map((e) => Math.ceil((e.label ?? ``).length * D.char) + 24))
    }
    s = () => 0
    let m = a
    c = (e) => m.get(e.id) ?? i, u = Math.max(t, Math.ceil(f + D.right)), l = []
    let h = ``, _ = -1 / 0
    for (let e of o) {
      let t = new Date(e.t).toISOString().slice(0, 10)
      t === h || e.x - _ < D.dateGap || (l.push({ x: e.x, label: g(t) }), h = t, _ = e.x)
    }
  } else if (e.axis === `date`) {
    let n = [...e.stops.map((e) => e.at), ...e.now === void 0 ? [] : [e.now]],
      r = (n.length ? Math.min(...n) : 0) - k,
      a = (n.length ? Math.max(...n) : 0) + 4 * k,
      c = Math.max(D.minDay, o / ((a - r) / k))
    s = (e) => i + (e - r) / k * c, u = Math.max(t, Math.ceil(s(a) + D.right)), l = []
    for (let e = Ce(r); e <= a; e += 7 * k) l.push({ x: s(e), label: g(new Date(e).toISOString().slice(0, 10)) })
  } else {
    let n = Math.max(1, ...e.stops.map((e) => e.at + 1)), r = Math.max(D.column, o / n)
    s = (e) => i + D.char * 2 + e * r, u = Math.max(t, Math.ceil(s(n - 1) + r)), l = Array.from({ length: n }, (e, t) => ({ x: s(t), label: we(t, n) }))
  }
  let f = e.axis === `order` ? .5 : 1
  e.axis !== `commits` && (d = e.axis === `date` && e.now !== void 0 ? s(e.now) : null)
  let p = new Map(), h = new Map()
  for (let t of e.lanes) {
    let n = []
    for (let r of e.stops.filter((e) => e.lane === t.id).sort((e, t) => e.at - t.at)) {
      let e = c(r), t = 0
      for (; n.some((n) => n.r === t && Math.abs(n.x - e) < f);) t++
      n.push({ x: e, r: t }), p.set(r.id, t)
    }
    h.set(t.id, Math.max(1, ...n.map((e) => e.r + 1)))
  }
  let _ = D.top + D.lane / 2 + 8,
    v = e.lanes.map((e) => {
      let t = _
      return _ += D.lane + (h.get(e.id) - 1) * D.stack, { ...e, label: m(e.label, a), full: e.label, y: t }
    }),
    y = new Map(v.map((e) => [e.id, e])),
    b = e.stops.filter((e) => y.has(e.lane)).map((e) => {
      let t = y.get(e.lane)
      return { ...e, x: c(e), y: t.y + p.get(e.id) * D.stack, colour: t.colour, text: e.label ?? ``, ...e.kind === `fold` ? { span: O(e.label ?? ``) } : {} }
    })
  if (e.axis !== `commits`) {
    for (let e of b) {
      e.text && e.kind !== `fold` &&
        (b.some((t) => t !== e && t.text && Math.abs(t.y - e.y) < 1 && t.x > e.x) || (u = Math.max(u, Math.ceil(e.x - Se + e.text.length * D.char + D.right))))
    }
  }
  let x = b.map((t) => {
      if (!t.text || e.axis === `commits`) return t
      let n = b.filter((e) => e !== t && e.text && Math.abs(e.y - t.y) < 1 && e.x > t.x).reduce((e, t) => Math.min(e, t.x), u - D.right + 40),
        r = Math.max(4, Math.floor((n - t.x - 6) / D.char))
      return { ...t, text: m(t.text, r) }
    }),
    S = new Map(x.map((e) => [e.id, e])),
    C = e.links.flatMap((e) => {
      let t = S.get(e.from), n = S.get(e.to)
      return !t || !n ? [] : [{ d: Te(t, n, e.kind), kind: e.kind, colour: e.colour ?? t.colour }]
    }),
    w = _ - D.lane / 2 + 8
  return { width: u, height: w + 4, left: i, ticks: l, lanes: v, stops: x, paths: C, now: d, top: D.top, bottom: w }
}
function Te(e, t, n) {
  let r = (e) => Math.round(e * 10) / 10
  if (n === `arrow`) {
    let n = Math.max(24, (t.x - e.x) / 2)
    return `M${r(e.x)} ${r(e.y)} C${r(e.x + n)} ${r(e.y)} ${r(t.x - n)} ${r(t.y)} ${r(t.x)} ${r(t.y)}`
  }
  if (Math.abs(e.y - t.y) < .5) return `M${r(e.x)} ${r(e.y)} H${r(t.x)}`
  let i = Math.abs(t.y - e.y)
  return t.x - e.x >= i ? `M${r(e.x)} ${r(e.y)} H${r(t.x - i)} L${r(t.x)} ${r(t.y)}` : `M${r(e.x)} ${r(e.y)} L${r(t.x)} ${r(t.y)}`
}
function Ee(e, t) {
  let n = new Map(e.map((e) => [e, []]))
  for (let [e, r] of t) n.has(e) && n.has(r) && n.get(r).push(e)
  let r = new Map(),
    i = new Set(),
    a = (e) => {
      let t = r.get(e)
      if (t !== void 0) return t
      if (i.has(e)) return -1
      i.add(e)
      let o = Math.max(-1, ...n.get(e).map(a)) + 1
      return i.delete(e), r.set(e, o), o
    }
  for (let t of e) a(t)
  return r
}
var j = [{ id: `lines`, label: `Lines and commits` }, { id: `goals`, label: `Goals and sub-goals` }, { id: `deps`, label: `Item dependencies` }],
  De = {
    lines: {
      lead: `Lines and commits.`,
      rest:
        `Each line and branch in its own colour along its whole length, the trunk in grey; the dotted part ahead runs to the goals. The days run along the top: a number is how many commits a day holds, a click on it shows them and a click again folds them. Click a commit to see the whole project as it was then.`,
    },
    goals: {
      lead: `Goals and sub-goals, by date.`,
      rest:
        `Each goal a line, solid for what has happened and dotted for what is planned; a finished goal ends on the day it was reached. Each sub-goal a station, filled when reached and a ring while expected; a gate's steps run on a spur under it that joins the line at the gate.`,
    },
    deps: {
      lead: `Item dependencies, by order.`,
      rest:
        `No dates here, only what waits for what: left comes before right, an arrow means the second waits for the first. Items in the same column could run in parallel. This is a partial order, so the map does not pretend to know more.`,
    },
  },
  Oe = 864e5,
  M = xe,
  N = (e) => Date.parse(`${e.slice(0, 10)}T12:00:00Z`)
function P(e, t) {
  let n = [...e].filter((e) => !e.finished || e.start).sort((e, t) => e.before.length - t.before.length), r = [], i = [], a = [], o = t
  return n.forEach((e, n) => {
    let s = M[n % M.length], c = e.version ? `Release ${e.version}` : e.title
    r.push({ id: e.gate, label: c, colour: s })
    let l = e.start ? Math.min(N(e.start), t) : t,
      u = e.ended ? N(e.ended) : e.due ? N(e.due) : l,
      d = e.finished ? Math.max(l, Math.min(u, t)) : e.due ? N(e.due) : Math.max(o, t) + 14 * Oe
    e.finished || (o = Math.max(o, d))
    let f = new Date(d).toISOString().slice(0, 10), p = `${e.gate} start`, m = `${e.gate} gate`
    if (
      i.push({ id: p, lane: e.gate, at: Math.min(l, d), kind: `reached`, says: `${c}: started ${new Date(l).toISOString().slice(0, 10)}` }),
        i.push({
          id: m,
          lane: e.gate,
          at: d,
          kind: `gate`,
          done: e.finished,
          label: e.finished ? `${e.title} · ${g(f)}` : `${e.title}${e.due ? ` · ${g(e.due)}` : `, no due date yet`}`,
          says: e.finished
            ? `Gate of ${c}: ${e.title}, finished ${g(f)}`
            : `Gate of ${c}: ${e.title}${e.due ? `, due ${g(e.due)}` : `, no due date yet`}, ${e.holds ? `holds` : `not yet`}`,
        }),
        e.finished
          ? a.push({ from: p, to: m, kind: `line` })
          : d > t
          ? l < t
            ? (i.push({ id: `${e.gate} now`, lane: e.gate, at: t, kind: `expected`, says: `${c}: now` }),
              a.push({ from: p, to: `${e.gate} now`, kind: `line` }, { from: `${e.gate} now`, to: m, kind: `future` }))
            : a.push({ from: p, to: m, kind: `future` })
          : (a.push({ from: p, to: m, kind: `line` }),
            d < t &&
            (i.push({ id: `${e.gate} now`, lane: e.gate, at: t, kind: `expected`, says: `${c}: now, past its due date` }),
              a.push({ from: m, to: `${e.gate} now`, kind: `line` }))),
        !e.steps.length
    ) return
    let h = `${e.gate} steps`
    r.push({ id: h, label: `Steps of ${c}'s gate`, sub: `a spur that joins the line at the gate`, colour: s })
    let _ = e.steps.filter((e) => e.state !== `closed` || !e.on), v = 0, y = null, b = l
    for (let n of e.steps) {
      let e = n.state === `closed` && !!n.on, r = e ? N(n.on) : d <= t ? d : t + (d - t) * ++v / (_.length + 1), o = `${h} ${n.name}`
      i.push({
        id: o,
        lane: h,
        at: Math.max(r, b),
        kind: e ? `reached` : `expected`,
        label: n.title,
        says: `Step ${n.title} of ${c}'s gate: ${e ? `closed ${g(n.on)}` : n.state}`,
      }),
        y && a.push({ from: y, to: o, kind: e ? `line` : `future` }),
        y = o,
        b = Math.max(r, b)
    }
    y && a.push({ from: y, to: m, kind: e.finished || d <= t ? `line` : `future` })
  }),
    { axis: `date`, title: `Goals and sub-goals, by date`, lanes: r, stops: i, links: a, now: t }
}
function ke(e, t) {
  let n = Ee(e.nodes.map((e) => e.id), e.edges), r = new Map(t.map((e) => [e.gate, e.version ? `Release ${e.version}` : e.title]))
  return {
    axis: `order`,
    title: `Item dependencies, by order`,
    lanes: [...new Set(e.nodes.map((e) => e.gate ?? ``))].sort((e, n) => {
      let r = t.findIndex((t) => t.gate === e), i = t.findIndex((e) => e.gate === n)
      return (r < 0 ? 1e9 : r) - (i < 0 ? 1e9 : i)
    }).map((e, t) => ({ id: e || `none`, label: e ? r.get(e) ?? e : `On no goal`, colour: M[t % M.length] })),
    stops: e.nodes.map((e) => ({
      id: e.id,
      lane: e.gate || `none`,
      at: n.get(e.id) ?? 0,
      kind: e.open ? `expected` : `reached`,
      label: e.title,
      says: `${e.ref}: ${e.title}, ${e.status}`,
    })),
    links: e.edges.map(([e, t]) => ({ from: e, to: t, kind: `arrow` })),
  }
}
function Ae(e, t) {
  let n = `${e} commit${e === 1 ? `` : `s`}`
  return t ? `${n} on ${t} line${t === 1 ? `` : `s`}` : n
}
var je = (e) => `${e} stop${e === 1 ? `` : `s`} drawn`,
  Me = [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`],
  F = (e) => {
    let t = new Date(e)
    return `${t.getDate()} ${Me[t.getMonth()].slice(0, 3)}`
  },
  Ne = (e, t) => {
    let n = e.split(/\s+/)
    return n.length > t ? `${n.slice(0, t).join(` `)}…` : e
  }
function Pe(e, t) {
  let n = []
  for (let t of e?.marks ?? []) {
    let e = t.kind === `deadline` ? t.says.replace(/: due$/, ``) : Ne(t.says, 3)
    n.push({
      id: t.id,
      kind: t.kind,
      at: t.at,
      label: t.kind === `deadline` ? `${e} · ${F(t.at)}` : e,
      says: `${t.says}, ${F(t.at)}`,
      opens: t.kind === `deadline` ? t.gate ?? void 0 : t.id,
    })
  }
  for (let e of Object.values(t?.goals ?? {})) {
    for (let t of e) {
      let e = t.due ? Date.parse(t.due) : NaN
      t.kind !== `landing` || Number.isNaN(e) ||
        n.push({
          id: `release:${t.id}`,
          kind: `release`,
          at: e,
          label: `${t.version ? `Release ${t.version}` : t.title} · ${F(e)}`,
          says: `${t.title}, ${F(e)}`,
        })
    }
  }
  return n.sort((e, t) => e.at - t.at)
}
function I(e) {
  return e === `human` || e === `owner` ? `owner` : e === `agent` || e === `agent-hands` || e === `build` ? `agent` : `unmarked`
}
var L = [`todo`, `held`, `proof`],
  R = { todo: `To do`, held: `Being worked on`, proof: `Done, proof owed` },
  Fe = { todo: `open, and no agent holds it`, held: `an agent holds it now`, proof: `fixed, waiting for the test or check that proves it` },
  Ie = {
    bugs: [`Bug`, `Bugs`],
    todos: [`To-do`, `To-dos`],
    features: [`Feature`, `Features`],
    epics: [`Epic`, `Epics`],
    requirements: [`Requirement`, `Requirements`],
    tests: [`Test`, `Tests`],
    properties: [`Property`, `Properties`],
    discussions: [`Discussion`, `Discussions`],
    decisions: [`Decision`, `Decisions`],
    specs: [`Specification`, `Specifications`],
    metrics: [`Metric`, `Metrics`],
    rules: [`Rule`, `Rules`],
  }
function z(e, t = 1) {
  let n = Ie[e]
  if (n) return t === 1 ? n[0] : n[1]
  let r = e.replace(/s$/, ``)
  return ((e) => e.charAt(0).toUpperCase() + e.slice(1))(t === 1 ? r : e)
}
var B = (e) => e.split(`/`)[0] ?? e, V = (e) => e.replace(/^(worker|agent|feat|fix)\//, ``)
function Le(e) {
  let t = new Map()
  if (!e) return t
  let n = d(e)
  for (let r of e.workers) {
    let e = {
      branch: r.branch,
      name: V(r.branch),
      colour: n.get(r.branch) ?? `l1`,
      look: v(r.branch, r.status),
      status: r.status,
      state: u[r.status] ?? r.status,
      stuck: r.status === `idle`,
    }
    for (let n of r.items) t.has(n.ref) || t.set(n.ref, e)
  }
  return t
}
function Re(e) {
  return e.holder ? e.holder.name : e.yours ? `you` : e.forAgent ? `an agent, none holds it yet` : ``
}
var ze = new Set([`fixed`, `resolved`])
function Be(e, t, n = new Map()) {
  let r = new Set(),
    i = [],
    a = (e, a) => {
      for (let o of e ?? []) {
        if (r.has(o.ref)) continue
        r.add(o.ref)
        let e = t.get(o.ref) ?? null, s = I(o.runBy) === `owner`, c = I(o.runBy) === `agent`
        i.push({
          ref: o.ref,
          title: o.title,
          kind: B(o.ref),
          word: z(B(o.ref)),
          state: e ? `held` : a ? `proof` : `todo`,
          holder: e,
          yours: s,
          forAgent: c,
          failing: !a && ze.has(n.get(o.ref)?.lifecycle ?? ``),
          priority: n.get(o.ref)?.priority ?? null,
          who: Re({ holder: e, yours: s, forAgent: c }),
        })
      }
    }
  return a(e.blocking, !1), a(e.owed, !0), i
}
var H = () => ({ todo: 0, held: 0, proof: 0 })
function Ve(e) {
  let t = new Map()
  for (let n of e) {
    let e = t.get(n.kind) ?? H()
    e[n.state]++, t.set(n.kind, e)
  }
  return [...t].map(([e, t]) => ({ kind: e, word: z(e, 2), total: t.todo + t.held + t.proof, cells: t })).sort((e, t) =>
    t.total - e.total || e.word.localeCompare(t.word)
  )
}
function U(e) {
  let t = H()
  for (let n of e) t[n.state]++
  return t
}
var W = { kind: null, state: null, holder: null }
function He(e, t) {
  return e.filter((e) =>
    (t.kind === null || e.kind === t.kind) && (t.state === null || e.state === t.state) && (t.holder === null || e.holder?.branch === t.holder)
  )
}
function Ue(e) {
  return `${e.kind ? z(e.kind, 2) : e.state || e.holder ? `Items` : `Everything left`}${e.state ? ` ${R[e.state].toLowerCase()}` : ``}${
    e.holder ? ` held by ${V(e.holder)}` : ``
  }`
}
var We = new Set([`critical`, `high`, `p0`, `p1`, `urgent`]), G = (e, t, n) => e === 1 ? t : n
function Ge(e) {
  let t = [],
    n = (e, n, r, i) => {
      i.length && t.push({ id: e, title: n, says: r(i.length), items: i, agents: [] })
    }
  n(`yours`, `In your hands`, (e) => `only you can do or prove ${G(e, `it`, `these`)}`, e.filter((e) => e.yours)),
    n(
      `failing`,
      `Fixed, but failing its proof`,
      (e) => `marked fixed, yet a test or check that proves ${G(e, `it`, `them`)} failed`,
      e.filter((e) => e.failing),
    )
  let r = e.filter((e) => e.holder)
  if (r.length) {
    let e = new Map()
    for (let t of r) {
      let n = e.get(t.holder.branch) ?? { holder: t.holder, items: [] }
      n.items.push(t), e.set(t.holder.branch, n)
    }
    let n = [...e.values()].sort((e, t) => Number(t.holder.stuck) - Number(e.holder.stuck) || e.holder.name.localeCompare(t.holder.name)),
      i = n.filter((e) => e.holder.stuck).length
    t.push({
      id: `held`,
      title: `Held by an agent`,
      says: `${n.length} ${G(n.length, `agent holds`, `agents hold`)} ${G(r.length, `it`, `them`)} now${
        i ? `; ${i} ${G(i, `is`, `are`)} idle, possibly stuck` : ``
      }`,
      items: r,
      agents: n,
    })
  }
  return n(
    `urgent`,
    `Urgent and open`,
    () => `marked high priority, and no agent holds them`,
    e.filter((e) => e.state === `todo` && e.priority !== null && We.has(e.priority.toLowerCase())),
  ),
    n(
      `agents`,
      `Ready for an agent`,
      (e) => `an agent can do or prove ${G(e, `it`, `them`)}, and none holds ${G(e, `it`, `them`)} yet`,
      e.filter((e) => e.forAgent && !e.holder),
    ),
    t
}
function K(e) {
  let t = U(e), n = { todo: (e) => `${e} to do`, held: (e) => `${e} being worked on`, proof: (e) => `${e} done but waiting for ${G(e, `its`, `their`)} proof` }
  return L.filter((e) => t[e]).map((e) => ({ state: e, n: t[e], text: n[e](t[e]) }))
}
function Ke(e) {
  if (!e.length) return `Nothing is left: every item the goal waits for is done.`
  let t = K(e).map((e) => e.text),
    n = t.length > 1 ? `${t.slice(0, -1).join(`, `)} and ${t.at(-1)}` : t[0],
    r = e.some((e) => e.holder) ? `` : e.length === 1 ? ` No agent holds it now.` : ` No agent holds any of them now.`
  return `${e.length} item${e.length === 1 ? `` : `s`} left: ${n}.${r}`
}
function qe(e, t) {
  let n = new Map(e.filter((e) => !_(e)).map((e) => [e.piece.ref, e])),
    r = new Map(),
    i = (e, t) => {
      let a = r.get(e)
      if (a) return { chain: a, cut: !1 }
      let o = n.get(e), s = [], c = !1
      if (o) {
        t.add(e)
        for (let e of o.waitsOn) {
          if (!n.has(e)) continue
          if (t.has(e)) {
            c = !0
            continue
          }
          let r = i(e, t)
          c ||= r.cut, r.chain.length > s.length && (s = r.chain)
        }
        t.delete(e)
      }
      let l = [...s, e]
      return c || r.set(e, l), { chain: l, cut: c }
    },
    a = []
  for (let e of n.values()) {
    if (e.gate !== t) continue
    let n = i(e.piece.ref, new Set()).chain
    n.length > a.length && (a = n)
  }
  return a.length < 2 ? [] : a.map((e) => ({ ref: e, title: n.get(e)?.piece.title ?? e }))
}
function Je(e, t) {
  let n = s(e), r = new Set(e.onLine ?? [])
  return Math.max(t.filter((e) => !_(e) && !r.has(e.piece.ref)).length, n.finished ? 0 : n.items - n.done)
}
var q = (e, t) => y(new Date(e).toISOString().slice(0, 10), new Date(t).toISOString().slice(0, 10))
function J(e, t, n) {
  let r = b(e, t, n),
    i = r.range,
    a = s(e).notStarted ? null : r.projected,
    o = a === null ? null : r.likely,
    c = Je(e, t),
    l = (e) => ({ range: i, expected: null, likely: null, says: ``, method: ``, why: e })
  if (!c) return l(`Nothing is left on this goal.`)
  if (!i) return l(`Nothing closed on this goal in the last 4 weeks, so there is no pace to forecast from.`)
  if (a === null) {
    return l(
      s(e).notStarted
        ? `Nothing of it is done yet, so there is no pace to forecast from.`
        : `At the pace of the last weeks it would take more than a year, so there is no date yet.`,
    )
  }
  let u = o !== null && o !== a ? `, 85 % sure by ${q(o, n)}` : ``
  return { range: i, expected: a, likely: o, says: `Expected ${q(a, n)}${u}.`, method: h(i), why: `` }
}
var Y = (e) => e.slice(0, 10), Ye = new Set([`passed`, `holds`])
function Xe(e, t, n = new Date().toISOString().slice(0, 10)) {
  if (!e || !(e.lifecycle === `fixed` || e.lifecycle === `resolved` || e.lifecycle === `closed` && e.fixedOn)) return null
  let r = (e) => y(Y(e), n), i = e.fixedOn ? `marked fixed ${r(e.fixedOn)}` : `marked fixed`, a = e.proofs.filter((e) => Ye.has(e.status))
  if (!a.length) return { kind: `claimed`, says: `${i}, with no passing test or property` }
  let o = a[0], s = null
  for (let e of a) {
    let n = [...t.get(e.ref) ?? []].reverse().find((e) => e.ok)
    n && (!s || n.at > s.run.at) && (s = { proof: e, run: n })
  }
  if (s && (t.get(s.proof.ref) ?? []).some((e) => !e.ok && e.at > s.run.at)) {
    return { kind: `claimed`, says: `${i}; its proof, ${s.proof.title}, failed after it last passed`, check: s.proof.ref }
  }
  if (!s) return { kind: `proven`, says: `proven by ${o.title} (its status is ${o.status}; no run is recorded)`, check: o.ref }
  let { proof: c, run: l } = s, u = l.commit ? l.commit.slice(0, 12) : void 0, d = ` on ${r(l.at)}`
  return e.fixedOn && Y(l.at) < Y(e.fixedOn)
    ? { kind: `stale`, says: `${c.title} passed ${r(l.at)}, before the item was marked fixed ${r(e.fixedOn)}`, check: c.ref, ...u ? { commit: u } : {} }
    : { kind: `proven`, says: `${c.title} passed${d}`, check: c.ref, ...u ? { commit: u } : {} }
}
function Ze(e) {
  let t = new Map()
  for (let n of e) t.set(n.ref, [...n.runs ?? []].sort((e, t) => e.at.localeCompare(t.at)))
  return t
}
var Qe = class {
    #e = r(null)
    get win() {
      return e(this.#e)
    }
    set win(e) {
      t(this.#e, e)
    }
    #t = r(`now`)
    get preset() {
      return e(this.#t)
    }
    set preset(e) {
      t(this.#t, e)
    }
    #n = r(new Set())
    get off() {
      return e(this.#n)
    }
    set off(e) {
      t(this.#n, e)
    }
    #r = r(new Set())
    get folded() {
      return e(this.#r)
    }
    set folded(e) {
      t(this.#r, e)
    }
    #i = r(null)
    get filter() {
      return e(this.#i)
    }
    set filter(e) {
      t(this.#i, e)
    }
    #a = r(null)
    get focus() {
      return e(this.#a)
    }
    set focus(e) {
      t(this.#a, e)
    }
    #o = r(null)
    get pointed() {
      return e(this.#o)
    }
    set pointed(e) {
      t(this.#o, e)
    }
    #s = r(null)
    get settled() {
      return e(this.#s)
    }
    set settled(e) {
      t(this.#s, e)
    }
    #c = r(``)
    get project() {
      return e(this.#c)
    }
    set project(e) {
      t(this.#c, e)
    }
    #l = r(null)
    get list() {
      return e(this.#l)
    }
    set list(e) {
      t(this.#l, e)
    }
  },
  X = `naima-project-map:`,
  $e = class {
    #e = new Qe()
    #t
    #n
    #r
    constructor(t) {
      this.#t = t
      let r = () => t.now?.() ?? t.roadmap.now,
        i = n(() => ae(t.metro.view.data, r())),
        a = n(() => ne(e(i).times, r() - w)),
        o = n(() => {
          let e = t.roadmap.data, n = t.roadmap.goalsMap?.lines ?? [], i = new Map()
          if (!e) return i
          let a = e.schedule?.pieces ?? []
          for (let t of n) {
            if (t.done) continue
            let n = e.gates.find((e) => e.gate === t.gate)
            if (!n) continue
            let o = J(n, a.filter((e) => e.gate === t.gate), r())
            o.range?.p50 != null && o.range.p95 != null && i.set(t.gate, { p50: o.range.p50, p95: o.range.p95 })
          }
          return i
        }),
        s = n(() =>
          (t.diary.view.data?.diary.entries ?? []).flatMap((e, t) => {
            if (e.kind !== `decision`) return []
            let n = Date.parse(e.at ?? `${e.date}T12:00:00Z`)
            return Number.isFinite(n) ? [{ id: `${e.date}-${t}`, at: n, text: e.text, about: e.about }] : []
          })
        ),
        c = n(() => Pe(t.roadmap.chart, t.metro.view.data))
      this.#n = {
        get routes() {
          return e(i).routes
        },
        get times() {
          return e(i).times
        },
        get first() {
          return e(i).first
        },
        get trunk() {
          return e(i).trunk
        },
      },
        this.#r = {
          get now() {
            return r()
          },
          get index() {
            return e(i)
          },
          get workers() {
            return t.metro.view.data?.workers ?? []
          },
          get goals() {
            return t.roadmap.goalsMap
          },
          get moments() {
            return e(c)
          },
          get forecasts() {
            return e(o)
          },
          get decisions() {
            return e(s)
          },
          get quiet() {
            return e(a)
          },
        }
    }
    get input() {
      return this.#r
    }
    get ready() {
      return this.#t.metro.view.data !== null
    }
    get failed() {
      return this.#t.metro.view.phase === `FAILED` ? this.#t.metro.view.error : ``
    }
    get deps() {
      return this.#t.deps()
    }
    get span() {
      let e = this.#r.now,
        t = this.#r.goals?.lines ?? [],
        n = [...this.#r.forecasts.values()].map((e) => e.p95),
        r = [this.#n.first, ...t.map((e) => e.start)],
        i = [e, ...t.map((e) => e.end), ...n, ...this.#r.moments.map((e) => e.at)],
        a = this.#n.routes.filter((e) => e.open || e.route.kind === `line`).map((e) => e.start)
      return { first: Math.min(...r), last: Math.max(...i), now: e, oldestOpen: a.length ? Math.min(...a) : null }
    }
    get win() {
      return this.#e.win ?? ee(this.#e.preset, this.span)
    }
    get preset() {
      return this.#e.win ? null : this.#e.preset
    }
    get off() {
      return this.#e.off
    }
    get folded() {
      return this.#e.folded
    }
    get filter() {
      return this.#e.filter
    }
    get focus() {
      return this.#e.focus
    }
    get pointed() {
      return this.#e.pointed
    }
    get link() {
      let e = this.#e
      return re({ win: e.settled, off: [...e.off], folded: [...e.folded], filter: e.filter })
    }
    get list() {
      return this.#e.list
    }
    get view() {
      return this
    }
    zoom(e, t) {
      if (!(e > 0) || e === 1) return !1
      let n = this.win
      return this.#e.win = ie(n, e, t ?? (n.from + n.to) / 2, this.span), !0
    }
    pan(e) {
      return e ? (this.#e.win = oe(this.win, e, this.span), !0) : !1
    }
    setPreset(e) {
      return this.#e.win === null && this.#e.preset === e ? !1 : (this.#e.preset = e, this.#e.win = null, this.settle(), !0)
    }
    fit() {
      return this.setPreset(`all`)
    }
    toggle(e) {
      let t = new Set(this.#e.off)
      return t.delete(e) || t.add(e), this.#e.off = t, this.#i(), !0
    }
    fold(e) {
      let t = new Set(this.#e.folded)
      return t.delete(e) || t.add(e), this.#e.folded = t, this.#i(), !0
    }
    setFilter(e) {
      return e?.kind === this.#e.filter?.kind && e?.value === this.#e.filter?.value ? !1 : (this.#e.filter = e, this.settle(), !0)
    }
    point(e) {
      return this.#e.pointed !== e && (this.#e.pointed = e, e !== null && this.#t.wantDeps(), !0)
    }
    showOn(e) {
      let t = this.#a(e)
      if (!t) return !1
      let n = e.startsWith(`goal:`) ? Math.max(14 * w, (t.to - t.from) * 1.3) : 10 * w
      return this.#e.win = T({ from: 0, to: n }, t.from, t.to, this.span),
        e.startsWith(`goal:`) || (this.#e.win = T(this.#e.win, t.from, t.to)),
        this.#e.focus = e,
        this.#e.off = new Set([...this.#e.off].filter((t) => !(e.startsWith(`goal:`) && t === `goals`) && !(e.startsWith(`commit:`) && t === `lines`))),
        this.settle(),
        !0
    }
    showList(e, t) {
      return this.#e.list = { title: e, entries: t }, !0
    }
    unlist() {
      return this.#e.list ? (this.#e.list = null, !0) : !1
    }
    unfocus() {
      return this.#e.focus !== null && (this.#e.focus = null, !0)
    }
    settle() {
      return this.#e.settled = this.#e.win, this.#i(), !0
    }
    follow(e) {
      if (e === this.link) return !1
      let t = te(e)
      return t.win && (this.#e.win = t.win),
        this.#e.off = new Set(t.off),
        this.#e.folded = new Set(t.folded),
        this.#e.filter = t.filter,
        this.#e.settled = this.#e.win,
        !0
    }
    project(e) {
      if (this.#e.project === e) return !1
      this.#e.project = e
      try {
        let t = this.#t.storage()?.getItem(X + e), n = t ? JSON.parse(t) : null
        n &&
          (this.#e.win = n.win && Number.isFinite(n.win.from) && Number.isFinite(n.win.to) ? n.win : null,
            this.#e.settled = this.#e.win,
            this.#e.off = new Set(n.off ?? []),
            this.#e.folded = new Set(n.folded ?? []))
      } catch {}
      return !0
    }
    want() {
      this.#t.roadmap.want(), this.#t.diary.want()
    }
    #i() {
      let e = this.#e
      if (e.project) {
        try {
          this.#t.storage()?.setItem(X + e.project, JSON.stringify({ win: e.settled, off: [...e.off], folded: [...e.folded] }))
        } catch {}
      }
    }
    #a(e) {
      let t = this.#r.goals
      if (e.startsWith(`goal:`)) {
        let n = t?.lines.find((t) => t.gate === e.slice(5))
        return n ? { from: n.start, to: Math.max(n.end, this.#r.forecasts.get(n.gate)?.p95 ?? 0) } : null
      }
      if (e.startsWith(`commit:`)) {
        let t = e.slice(7), n = this.#t.metro.view.data?.commits[t]
        return n ? { from: n.t * 1e3, to: n.t * 1e3 } : null
      }
      let n = t?.dots.find((t) => t.ref === e)
      if (n) return { from: n.at, to: n.at }
      let r = t?.lines.find((t) => t.gate === e)
      return r ? { from: r.start, to: r.end } : null
    }
  },
  et = class {
    #e = r(`lines`)
    get which() {
      return e(this.#e)
    }
    set which(e) {
      t(this.#e, e)
    }
  },
  tt = class {
    #e = new et()
    #t
    #n
    constructor(e) {
      this.#n = e, this.#t = new p((t) => e.read(t))
    }
    get view() {
      let e = this.#e, t = this.#t.view, n = this.#n
      return {
        get which() {
          return e.which
        },
        graphs: j,
        get reading() {
          return De[e.which]
        },
        get phase() {
          return e.which === `lines` ? n.metro.view.phase : t.phase
        },
        get error() {
          return e.which === `lines` ? n.metro.view.error : t.error
        },
        get ready() {
          return e.which === `lines` ? n.metro.view.data !== null : t.data !== null
        },
        get graph() {
          let r = n.now?.() ?? Date.now()
          if (e.which === `lines`) return null
          let i = t.data
          return i ? e.which === `goals` ? P(i.goals, r) : ke(i.deps, i.goals) : null
        },
        get draw() {
          let e = this.graph
          return e ? (t) => A(e, t) : null
        },
        get picked() {
          return n.moment()
        },
        get count() {
          if (e.which === `lines`) {
            let e = n.metro.view.data
            return e ? Ae(Object.keys(e.commits ?? {}).length, e.routes?.length ?? 0) : ``
          }
          let t = this.graph
          return t ? je(t.stops.length) : ``
        },
      }
    }
    get goals() {
      let e = this.#t.view, t = this.#n
      return {
        get phase() {
          return e.phase
        },
        get error() {
          return e.error
        },
        get graph() {
          let n = e.data
          return n ? P(n.goals, t.now?.() ?? Date.now()) : null
        },
        get draw() {
          let e = this.graph
          return e ? (t) => A(e, t) : null
        },
      }
    }
    get deps() {
      return this.#t.view.data?.deps ?? null
    }
    want() {
      this.#t.want()
    }
    show(e) {
      return e === this.#e.which || !j.some((t) => t.id === e) ? !1 : (this.#e.which = e, !0)
    }
    pick(e) {
      return this.#e.which !== `lines` || !this.#n.metro.view.data?.commits[e] ? !1 : (this.#n.select?.(e), !0)
    }
    reload() {
      return this.#t.reload()
    }
    retry() {
      return this.#e.which === `lines` ? this.#n.metro.reload() : this.reload()
    }
  },
  nt = (e) => e instanceof Error ? e.message : String(e)
function rt(e) {
  return new tt({
    read: (t) => void e.call(`data`, { view: `map` }).then((e) => t.shown(e), (e) => t.failed(nt(e))),
    metro: e.metro,
    moment: e.moment,
    select: e.select,
  })
}
var it = [`bugs`, `features`, `epics`, `todos`, `requirements`, `tests`],
  at = class {
    #e = r(null)
    get gate() {
      return e(this.#e)
    }
    set gate(e) {
      t(this.#e, e)
    }
    #t = r(`summary`)
    get shown() {
      return e(this.#t)
    }
    set shown(e) {
      t(this.#t, e)
    }
    #n = r(W)
    get filter() {
      return e(this.#n)
    }
    set filter(e) {
      t(this.#n, e)
    }
  },
  ot = class {
    #e = new at()
    #t
    #n
    constructor(e, t = () => null) {
      this.#n = t,
        this.#t = new p((t) => {
          let n = this.#e.gate
          n ? e(n, t) : t.failed(`no goal is open`)
        })
    }
    get view() {
      return this
    }
    get gate() {
      return this.#e.gate
    }
    get phase() {
      return this.#t.view.phase
    }
    get error() {
      return this.#t.view.error
    }
    get data() {
      let e = this.#t.view.data
      return e && e.gate?.gate === this.#e.gate ? e : null
    }
    get shown() {
      return this.#e.shown
    }
    get filter() {
      return this.#e.filter
    }
    get left() {
      let e = this.data
      return e?.gate ? Be(e.gate, Le(this.#n()), e.items) : []
    }
    get states() {
      return L.map((e) => ({ state: e, word: R[e], means: Fe[e] }))
    }
    get kinds() {
      return Ve(this.left)
    }
    get totals() {
      return U(this.left)
    }
    get parts() {
      return K(this.left)
    }
    get unheld() {
      return !this.left.some((e) => e.holder)
    }
    get says() {
      return Ke(this.left)
    }
    get attention() {
      return Ge(this.left)
    }
    get listed() {
      return He(this.left, this.#e.filter)
    }
    get listSays() {
      return Ue(this.#e.filter)
    }
    get chain() {
      let e = this.data, t = this.#e.gate
      return e && t ? qe(e.pieces, t) : []
    }
    get forecast() {
      let e = this.data
      return e?.gate ? J(e.gate, e.pieces, e.at) : null
    }
    mark(e) {
      let t = this.data
      return t ? Xe(t.items.get(e), t.runs) : null
    }
    open(e) {
      this.#e.gate = e, this.#e.shown = `summary`, this.#e.filter = W, this.#t.reload(), this.#t.want()
    }
    close() {
      this.#e.gate = null
    }
    toggle(e) {
      this.#e.gate === e ? this.close() : this.open(e)
    }
    show(e) {
      this.#e.shown = e
    }
    pick(e, t) {
      this.#e.filter = { kind: e, state: t, holder: null }, this.#e.shown = `list`
    }
    heldBy(e) {
      this.#e.filter = { kind: null, state: null, holder: e }, this.#e.shown = `list`
    }
    everything() {
      this.#e.filter = W, this.#e.shown = `list`
    }
    reload() {
      this.#e.gate && (this.#t.reload(), this.#t.want())
    }
  }
function st(e, t, n) {
  let r = (e) => e instanceof Error ? e.message : String(e),
    i = e.at(),
    o = (t) => e.call(`data`, { view: `items`, query: { type: t }, ...i }).then((e) => e?.items ?? [], () => []),
    s = (t) => e.call(`data`, { view: t, ...i }).then((e) => e?.rows ?? [], () => [])
  Promise.all([
    e.call(`data`, { view: `gates`, ...i }),
    e.call(`data`, { view: `schedule`, ...i }).then((e) => e, () => null),
    Promise.all(it.map(o)),
    s(`test-runs`),
    s(`property-runs`),
    e.call(`data`, { view: `lines`, ...i }).then((e) => e, () => null),
  ]).then(([e, r, i, o, s, c]) => {
    let l = f(r), u = a((Array.isArray(e) ? e : []).filter((e) => e?.gate === t), c)[0]
    n.shown({
      gate: u ? { ...u, reasons: u.reasons ?? [], blocking: u.blocking ?? [], owed: u.owed ?? [] } : void 0,
      pieces: (l?.pieces ?? []).filter((e) => e.gate === t),
      items: new Map(i.flat().map((e) => [e.ref, e])),
      runs: Ze([...o, ...s]),
      at: l?.at ? Date.parse(l.at) : Date.now(),
    })
  }, (e) => n.failed(r(e)))
}
function ct(e) {
  return new ot((t, n) => st(e, t, n), e.map)
}
var lt = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
  Z = (e) => Date.parse(e.length === 10 ? `${e}T12:00:00Z` : e),
  Q = (e) => {
    let t = new Date(e)
    return `${t.getUTCDate()} ${lt[t.getUTCMonth()]}`
  }
function ut(e, t, n) {
  let r = x({ gates: e.gates, schedule: e.schedule }, new Set([i]), n).filter((e) => e.level === 0 && !e.group),
    a = new Map((e.goals ?? []).map((e) => [e.gate, e])),
    o = [...e.features?.items ?? [], ...e.bugs?.items ?? []],
    s = new Set(r.map((e) => e.id)),
    c = (e) => {
      let t = e.fixedOn ?? e.closedOn, n = t ? Z(t) : NaN
      return Number.isFinite(n) ? n : null
    },
    l = [],
    u = 0
  for (let e of o) {
    if (!e.gate || !s.has(e.gate)) continue
    let t = c(e)
    if (t === null) {
      e.open && u++
      continue
    }
    let n = e.type === `bugs`
    l.push({
      id: e.ref,
      gate: e.gate,
      kind: n ? `bug` : `feature`,
      at: t,
      ref: e.ref,
      title: e.title,
      says: `${n ? `Bug` : `Feature`} ${e.lifecycle === `closed` ? `closed` : `landed`} ${Q(t)}: ${e.title}`,
    })
  }
  let d = (e) => {
      let t = l.filter((t) => t.gate === e).map((e) => e.at)
      return t.length ? Math.min(...t) : null
    },
    f = (e) => {
      let t = l.filter((t) => t.gate === e).map((e) => e.at)
      return t.length ? Math.max(...t) : null
    },
    p = [...r].sort((e, t) =>
      e.done === t.done ? (e.done ? e.end ?? 0 : e.due ?? e.est ?? 1 / 0) - (t.done ? t.end ?? 0 : t.due ?? t.est ?? 1 / 0) : e.done ? -1 : 1
    ),
    m = [],
    h = n
  p.forEach((e, t) => {
    let r = dt(ft(e, t, n, a.get(e.id), d(e.id), f(e.id), h), a.get(e.id)?.steps ?? [], n)
    e.done || (h = Math.max(h, r.end)), m.push(r)
  })
  let g = new Set(m.map((e) => e.gate)), _ = []
  for (let e of m) {
    if (e.done) _.push({ id: `fin:${e.gate}`, kind: `finish`, at: e.end, gate: e.gate, says: `${e.title}: finished ${Q(e.end)}`, state: `done` })
    else if (e.due !== null) {
      let t = e.forecastTo !== null || e.due < n
      _.push({
        id: `due:${e.gate}`,
        kind: `deadline`,
        at: e.due,
        gate: e.gate,
        says: `${e.title}: due ${Q(e.due)}${t ? e.forecastTo === null ? `, overdue` : `, forecast ${Q(e.forecastTo)}` : ``}`,
        state: t ? `late` : `due`,
      })
    }
  }
  for (let e of t.checks) {
    _.push({ id: e.id, kind: `checkpoint`, at: e.day * E + E / 2, gate: e.gate && g.has(e.gate) ? e.gate : null, says: e.says, state: e.state })
  }
  for (let e of t.meets) _.push({ id: e.id, kind: `meeting`, at: e.day * E + E / 2, gate: null, says: e.says, state: e.held ? `held` : `ahead` })
  let v = [n - 7 * E, n + 14 * E, ...m.flatMap((e) => [e.start, e.end, ...e.steps.map((e) => e.at)]), ...l.map((e) => e.at), ..._.map((e) => e.at)]
  return { lines: m, dots: l, marks: _, from: Math.min(...v) - E, to: Math.max(...v) + 2 * E, today: n, undrawn: u }
}
function dt(e, t, n) {
  let r = t.filter((e) => !(e.state === `closed` && e.on)),
    i = Math.max(n, e.pastTo),
    a = 0,
    o = t.map((t) => {
      let n = t.state === `closed` && !!t.on, o = n ? Z(t.on) : e.end <= i ? e.end : i + (e.end - i) * ++a / (r.length + 1)
      return {
        id: `${e.gate}/${t.name}`,
        title: t.title,
        at: o,
        closed: n,
        says: `${e.title}, step ${t.title}: ${n ? `reached ${Q(o)}` : t.state === `next` ? `the next step` : `ahead`}`,
      }
    })
  return { ...e, steps: o }
}
function ft(e, t, n, r, i, a, o) {
  let s = t % 7 + 1, c = [e.start, r?.start ? Z(r.start) : null, i].filter((e) => e !== null)
  if (e.done) {
    let t = Math.max(e.end ?? -1 / 0, r?.ended ? Z(r.ended) : -1 / 0, a ?? -1 / 0),
      i = Number.isFinite(t) ? t : c.length ? Math.max(...c) : n,
      o = Math.min(i, ...c.length ? [Math.min(...c)] : [i])
    return {
      gate: e.id,
      title: e.title,
      paint: s,
      done: !0,
      start: o,
      pastTo: i,
      dashedTo: null,
      forecastTo: null,
      end: i,
      due: e.due,
      label: `${e.title} · finished ${Q(i)}`,
      says: e.says,
      noDate: !1,
      steps: [],
    }
  }
  let l = c.length ? Math.min(...c) : n,
    u = Math.max(l, n),
    d = e.due !== null && e.due > u ? e.due : null,
    f = d ?? u,
    p = e.est !== null && e.est > f ? e.est : null,
    m = e.due === null && e.est === null,
    h = m ? Math.max(o, n) + 14 * E : null,
    g = p ?? d ?? h ?? u,
    _ = e.due === null ? e.est === null ? `no due date yet` : `forecast ${Q(e.est)}` : `due ${Q(e.due)}${p === null ? `` : `, forecast ${Q(p)}`}`
  return {
    gate: e.id,
    title: e.title,
    paint: s,
    done: !1,
    start: l,
    pastTo: u,
    dashedTo: d ?? h,
    forecastTo: p,
    end: g,
    due: e.due,
    label: `${e.title} · ${_}`,
    says: e.says,
    noDate: m,
    steps: [],
  }
}
var pt = class {
    #e = r(null)
    get folded() {
      return e(this.#e)
    }
    set folded(e) {
      t(this.#e, e)
    }
    #t = r(null)
    get hover() {
      return e(this.#t)
    }
    set hover(e) {
      t(this.#t, e)
    }
    #n = r(null)
    get check() {
      return e(this.#n)
    }
    set check(e) {
      t(this.#n, e)
    }
  },
  mt = 640,
  ht = class {
    #e = new pt()
    #t
    #n
    #r = () => ({})
    zoom = new C({ from: 0, to: 1, least: 10 })
    #i = r(720)
    get width() {
      return e(this.#i)
    }
    set width(e) {
      t(this.#i, e, !0)
    }
    plan
    constructor(e, t = () => [], n = new be(() => {})) {
      this.#t = new p((t) => e(t, () => this.#a())), this.#n = t, this.plan = n
    }
    #a() {
      let e = this.map
      if (!e) return
      let t = e.initial, n = Math.min(1, this.width / mt)
      this.zoom.setExtent({ from: e.extent.from, to: e.extent.to, least: 10 }, { c0: t.c0, c1: t.c0 + (t.c1 - t.c0) * n })
    }
    fit(e) {
      e !== this.width && (this.width = e, this.zoom.placed || this.#a())
    }
    get phase() {
      return this.#t.view.phase
    }
    get error() {
      return this.#t.view.error
    }
    get data() {
      return this.#t.view.data
    }
    get now() {
      let e = this.data?.schedule?.at
      return e ? Date.parse(e) : Date.now()
    }
    get dateLine() {
      return o(new Date(this.now).toISOString().slice(0, 10))
    }
    get whole() {
      let e = this.data
      return e ? le(e, this.#n(), this.now) : null
    }
    get map() {
      let e = this.whole, t = e ? c(e.lanes.flatMap((e) => e.bars.map((t) => $(t, e))), this.#r()) : null
      return !e || !t ? e : { ...e, lanes: e.lanes.map((e) => ({ ...e, bars: e.bars.filter((e) => t.has(e.gate)) })).filter((e) => e.bars.length) }
    }
    get filter() {
      let e = this.whole
      return {
        screen: `roadmap`,
        facts: e ? e.lanes.flatMap((e) => e.bars.map((t) => $(t, e))) : null,
        shown: this.map?.lanes.reduce((e, t) => e + t.bars.length, 0) ?? 0,
      }
    }
    filtering(e) {
      this.#r = e
    }
    get folded() {
      let e = this.map
      return this.#e.folded ?? new Set(e ? de(e) : [])
    }
    get drawing() {
      let e = this.map
      if (!e) return null
      let t = this.plan.gate, n = this.plan.plan, r = this.zoom.extent
      return ce(e, { c0: r.from, c1: r.to }, this.content, this.folded, t ? { gate: t, rows: n ? this.waveRows.rows : 1 } : null)
    }
    get #o() {
      let e = this.zoom.span
      return Math.max(1, this.width) / Math.max(1e-9, e.c1 - e.c0)
    }
    get content() {
      let e = this.zoom.extent
      return Math.max(this.width, Math.round((e.to - e.from) * this.#o))
    }
    get offset() {
      return Math.max(0, Math.round((this.zoom.span.c0 - this.zoom.extent.from) * this.#o))
    }
    scrolledTo(e) {
      let t = this.zoom.span, n = t.c1 - t.c0, r = this.zoom.extent.from + e / this.#o
      Math.abs(r - t.c0) * this.#o >= 1 && this.zoom.set({ c0: r, c1: r + n })
    }
    get selected() {
      return this.plan.gate
    }
    get planWaves() {
      let e = this.plan.plan, t = this.plan.pace
      return e && t ? _e(e, t, this.today) : []
    }
    get waveRows() {
      let e = this.plan.plan
      if (!e) return { offsets: [], rows: 1 }
      let t = (t) => {
        let n = e.nodes.filter((e) => e.wave === t)
        return n.length > 0 && n.every((e) => e.kind === `meeting`)
      }
      return ue(e.waves.map((e) => ({ meetingOnly: t(e.index) })))
    }
    get planMeetings() {
      let e = this.plan.plan, t = this.plan.pace
      return e && t ? ye(e, t, this.today) : []
    }
    get hover() {
      return this.#e.hover
    }
    get links() {
      let e = this.drawing
      return e ? ge(e, this.#e.hover) : []
    }
    get perPx() {
      let e = this.zoom.span
      return (e.c1 - e.c0) / Math.max(1, this.width)
    }
    dayAt(e) {
      return this.zoom.extent.from + e / this.#o
    }
    get today() {
      return Math.floor(this.now / E)
    }
    get sizes() {
      return { size: me, plan: fe, checks: pe, meets: se }
    }
    get view() {
      return this
    }
    fold(e) {
      let t = new Set(this.folded)
      t.delete(e) || t.add(e), this.#e.folded = t
    }
    get checkHover() {
      let e = this.#e.check
      return e === null ? null : this.drawing?.checks[e] ?? null
    }
    pointCheck(e) {
      this.#e.check = e
    }
    select(e) {
      if (this.plan.gate === e) return this.plan.close()
      let t = this.map?.lanes.find((t) => t.bars.some((t) => t.gate === e))
      t && this.folded.has(t.id) && this.fold(t.id), this.plan.open(e)
    }
    unselect() {
      this.plan.close()
    }
    point(e) {
      this.#e.hover = e
    }
    reload() {
      this.#t.reload(), this.plan.reload()
    }
    want() {
      this.#t.want()
    }
    #s = r(`fit`)
    get zoomed() {
      return e(this.#s)
    }
    set zoomed(e) {
      t(this.#s, e, !0)
    }
    setZoom(e) {
      this.zoomed = e
    }
    get goalsMap() {
      let e = this.data, t = this.whole
      return e && t ? ut(e, t, this.now) : null
    }
    get chart() {
      let e = this.data, t = this.whole
      return e && t ? he(e, t, this.now) : null
    }
  }
function gt(e, t, n = () => {}) {
  let r = (e) => e instanceof Error ? e.message : String(e),
    i = e.at(),
    o = (t) => e.call(`data`, { view: `items`, query: { type: t }, ...i }).then((e) => e && Array.isArray(e.items) ? e : null, () => null),
    s = e.call(`data`, { view: `map` }).then((e) => e, () => null),
    c = Promise.all([
      e.call(`data`, { view: `gates`, ...i }),
      e.call(`data`, { view: `schedule`, ...i }).then((e) => e, () => null),
      e.call(`data`, { view: `checkpoints` }).then((e) => e, () => null),
      e.call(`data`, { view: `meetings`, ...i }).then((e) => l(e), () => null),
      o(`epics`),
      o(`features`),
      o(`bugs`),
      e.call(`data`, { view: `lines`, ...i }).then((e) => e, () => null),
    ]),
    u = (e, t) => {
      let [n, r, i, o, s, c, l, u] = e
      return {
        gates: a(
          (Array.isArray(n) ? n : []).filter((e) => e && typeof e == `object`).map((e) => ({
            ...e,
            reasons: e.reasons ?? [],
            blocking: e.blocking ?? [],
            owed: e.owed ?? [],
          })),
          u,
        ),
        schedule: f(r),
        goals: Array.isArray(t?.goals) ? t.goals : [],
        checkpoints: i && Array.isArray(i.records) ? i : null,
        meetings: o,
        epics: s,
        features: c,
        bugs: l,
      }
    },
    d = !1
  s.then(() => d = !0),
    c.then(async (e) => {
      !d && t.view.data === null && (t.early(u(e, null)), n())
      let r = await s
      t.shown(u(e, r)), n()
    }, (e) => t.failed(r(e)))
}
function _t(e) {
  return new ht((t, n) => gt(e, t, n), e.routes, ve(e))
}
var vt = { done: `Finished`, open: `On plan`, late: `Expected late`, overdue: `Overdue` }
function $(e, t) {
  return {
    key: e.gate,
    goal: { value: e.gate, label: e.title },
    line: { value: t.id, label: t.trunk ? `The trunk` : t.name },
    status: { value: e.health, label: vt[e.health] },
    text: `${e.title} ${e.says} ${t.name}`,
  }
}
function yt(e) {
  let t = e.of(`MAP`, () => rt({ call: e.call, metro: e.metro, moment: e.momentHash, select: (t) => void e.shell()?.select(e.metro.ids.commit(t)) })),
    n = e.of(`ROADMAP`, () => {
      let t = _t({ call: e.call, at: e.at, routes: () => e.metro.view.data?.routes ?? [] })
      return t.filtering(() => e.filters.view.choice(`roadmap`)), t
    })
  return {
    map: t,
    roadmap: n,
    readiness: e.of(`ROADMAP`, () => ct({ call: e.call, at: e.at, map: () => e.metro.view.data }), !1),
    projectMap: new $e({ metro: e.metro, roadmap: n, diary: e.diary, deps: () => t.deps, wantDeps: () => t.want(), storage: S }),
  }
}
export { yt as make }
