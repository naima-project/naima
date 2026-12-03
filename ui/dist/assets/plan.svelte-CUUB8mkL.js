import { at as e, bt as t, xt as n } from "./runtime-Bi5JbOE1.js"
import {
  an as s,
  cn as c,
  dn as l,
  en as u,
  Fn as r,
  fn as d,
  gr as f,
  Hr as i,
  in as p,
  ln as m,
  Mn as a,
  nn as h,
  rn as g,
  sn as _,
  tn as v,
  un as y,
  Ur as o,
  yn as b,
  zr as x,
} from "./core-DG5PlLrL.js"
import { a as S, i as C, n as w, t as T } from "./goals-CP3-L1ZX.js"
import { r as E } from "./stations-B6U7phJv.js"
var D = class {
    #e
    #t
    #n
    constructor(e) {
      this.#e = n(e.gantt), this.#t = n(e.picked), this.#n = n(e.reveal)
    }
    get gantt() {
      return e(this.#e)
    }
    get picked() {
      return e(this.#t)
    }
    get reveal() {
      return e(this.#n)
    }
    __show(e) {
      t(this.#e, e.gantt), t(this.#t, e.picked), t(this.#n, e.reveal)
    }
  },
  O = class {
    view
    #e
    #t
    #n
    #r
    #i = []
    #a = !1
    constructor(e, t) {
      this.#t = t
      let r = C(e)
      this.#n = n(r.state), this.#r = n(null), this.#e = new D(r.state), this.view = this.#e, this.#s(r.actions)
    }
    get stopped() {
      return e(this.#r)
    }
    allowed(t) {
      return e(this.#r) === null && w(e(this.#n), t)
    }
    fold(e) {
      return this.#o({ type: `fold`, opens: e })
    }
    morph() {
      return this.#o({ type: `morph` })
    }
    pick(e) {
      return this.#o({ type: `pick`, same: e })
    }
    reload(e) {
      return this.#o({ type: `reload`, kept: e })
    }
    #o(n) {
      let r = null
      if (e(this.#r) === null) {
        try {
          r = S(e(this.#n), n)
        } catch (e) {
          if (!(e instanceof T)) throw e
          return t(this.#r, e), !1
        }
      }
      return r === null ? (this.#t.refused?.(n), !1) : (t(this.#n, r.state), this.#e.__show(r.state), this.#s(r.actions), !0)
    }
    #s(e) {
      if (this.#i.push(...e), !this.#a) {
        this.#a = !0
        try {
          for (let e = this.#i.shift(); e !== void 0; e = this.#i.shift()) {
            switch (e.type) {
              case `reveal`:
                this.#t.reveal()
            }
          }
        } finally {
          this.#a = !1
        }
      }
    }
  },
  k = class {
    #e = n(null)
    get open() {
      return e(this.#e)
    }
    set open(e) {
      t(this.#e, e)
    }
    #t = n(null)
    get picked() {
      return e(this.#t)
    }
    set picked(e) {
      t(this.#t, e)
    }
  },
  A = class {
    #e = new k()
    #t
    #n
    #r = ``
    #i = null
    #a = () => ({})
    constructor(e) {
      this.#t = new O({}, { reveal: () => this.#i?.reveal(this.#r) }), this.#n = new f((t) => e(t))
    }
    connect(e) {
      this.#i = e
    }
    get phase() {
      return this.#n.view.phase
    }
    get error() {
      return this.#n.view.error
    }
    get data() {
      return this.#n.view.data
    }
    get stations() {
      let e = this
      return {
        get moments() {
          let t = e.data
          return t ? E(t.gates, t.schedule) : null
        },
      }
    }
    get gantt() {
      return this.#t.view.gantt
    }
    get open() {
      let e = this.data
      if (this.#e.open) return this.#e.open
      let t = e ? s(e) : null
      return new Set(t ? [t] : [])
    }
    get picked() {
      return this.#e.picked
    }
    get now() {
      return m(this.data)
    }
    get allRows() {
      let e = this.data
      return e ? y(e, this.open, this.now) : []
    }
    get rows() {
      let e = this.allRows
      return i(e, o(e.filter((e) => !e.group).map(N), this.#a()))
    }
    get filter() {
      return { screen: `goals`, facts: this.data ? this.allRows.filter((e) => !e.group).map(N) : null, shown: this.rows.filter((e) => !e.group).length }
    }
    filtering(e) {
      this.#a = e
    }
    zoom = new b()
    burnZoom = new b()
    #o = n(600)
    get axisWidth() {
      return e(this.#o)
    }
    set axisWidth(e) {
      t(this.#o, e, !0)
    }
    get axis() {
      return u(this.rows, this.now, { width: this.axisWidth, span: this.zoom.span, commits: this.data?.schedule?.commits ?? [] })
    }
    get serving() {
      let e = this.data
      return e ? d(e) : []
    }
    get burn() {
      let e = this.data
      return e ? g(e, this.#e.picked ?? p(e), this.now) : null
    }
    get burnDrawing() {
      let e = this.burn
      return e ? h(e, { span: this.burnZoom.span, commits: this.data?.schedule?.commits ?? [] }) : null
    }
    get nowAt() {
      return _(this.rows)
    }
    get nowSays() {
      return c(this.now)
    }
    get view() {
      return this
    }
    morph() {
      return this.#t.morph()
    }
    fold(e) {
      let t = new Set(this.open), n = !t.delete(e)
      return n && t.add(e), this.#r = e, this.#e.open = t, this.#t.fold(n)
    }
    pick(e) {
      let t = this.#e.picked === e
      return this.#t.pick(t) ? (this.#e.picked = t ? null : e, !0) : !1
    }
    reload() {
      this.#n.reload()
    }
    read() {
      let e = this.#e.picked, t = e === null || this.rows.some((t) => t.id === e && t.level === 0 && !t.group)
      this.#t.reload(t), this.#t.view.picked || (this.#e.picked = null)
    }
  }
function j(e, t, n = () => {}) {
  let i = (e) => e instanceof Error ? e.message : String(e),
    a = e.at(),
    o = (t) => e.call(`data`, { view: `items`, query: { type: t }, ...a }).then((e) => e && Array.isArray(e.items) ? e : null, () => null)
  Promise.all([
    e.call(`data`, { view: `gates`, ...a }),
    e.call(`data`, { view: `schedule`, ...a }).then((e) => e, () => null),
    o(`epics`),
    o(`features`),
    e.call(`data`, { view: `lines`, ...a }).then((e) => e, () => null),
  ]).then(([e, i, a, o, s]) => {
    t.shown({
      gates: r(
        (Array.isArray(e) ? e : []).filter((e) => e && typeof e == `object`).map((e) => ({
          ...e,
          reasons: e.reasons ?? [],
          blocking: e.blocking ?? [],
          owed: e.owed ?? [],
        })),
        s,
      ),
      schedule: l(i),
      epics: a,
      features: o,
    }), n()
  }, (e) => t.failed(i(e)))
}
function M(e) {
  let t = new A((n) => j(e, n, () => t.read()))
  return t
}
function N(e) {
  return {
    key: e.id,
    kind: e.level === 0 ? { value: `goal`, label: `Goal` } : { value: e.kind ?? `step`, label: x(e.kind ?? `Step`) },
    goal: e.level === 0 ? { value: e.id, label: e.title } : e.under ? { value: e.under, label: e.under } : void 0,
    status: e.done ? { value: `done`, label: `Finished` } : e.status ? { value: e.status.id, label: x(e.status.text) } : void 0,
    text: `${e.title} ${e.says} ${e.note}`,
  }
}
var P = 864e5, F = (e) => Math.floor(Date.parse(`${e.slice(0, 10)}T00:00:00Z`) / P)
function I(e, t, n, r) {
  let i = Math.floor(r / P), a = Math.max(1e-9, e.units), o = t ? v(t, n.filter((t) => t.gate === e.gate), r) : null
  return o?.projected
    ? { perUnit: Math.max(1, Math.floor(o.projected / P) - i) / a, says: `at the pace items on it closed lately` }
    : e.due && F(e.due) > i
    ? { perUnit: (F(e.due) - i) / a, says: `spread to the due date: nothing closed lately to set a pace` }
    : { perUnit: 1, says: `a day for each unit: no pace and no due date in the future` }
}
function L(e, t, n) {
  return e.waves.map((e) => ({ wave: e, from: n + e.start * t.perUnit, to: n + (e.start + e.units) * t.perUnit }))
}
function R(e, t, n) {
  let r = new Map(L(e, t, n).map((e) => [e.wave.index, e.from])),
    i = new Set(e.nodes.filter((e) => e.kind === `meeting` && e.type === `meeting`).map((e) => e.meeting?.gate))
  return e.nodes.filter((e) => e.kind === `meeting` && (e.type === `meeting` || !e.meeting?.gate || !i.has(e.meeting.gate))).map((e) => ({
    id: e.id,
    title: e.title,
    ...e.meeting?.gate ? { gate: e.meeting.gate } : {},
    day: e.meeting?.on ? F(e.meeting.on) : r.get(e.wave) ?? n,
    waiting: !e.meeting?.on,
    wave: e.wave,
    ref: e.ref,
  }))
}
function z(e) {
  return `${
    e.meeting && e.meeting.needs.some((e) => e !== `owner`) ? `meeting with ${e.meeting.needs.join(` and `).replace(`owner`, `you`)}` : `meeting with you`
  } · ${e.meeting?.on ? V(e.meeting.on) : `waiting`}`
}
var B = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
  V = (e) => {
    let t = new Date(`${e.slice(0, 10)}T00:00:00Z`)
    return `${t.getUTCDate()} ${B[t.getUTCMonth()]}`
  }
function H(e, t = 60) {
  let n = e.split(/[:;(—]/)[0].trim() || e
  return n.length <= t ? n : `${n.slice(0, t - 1).trimEnd()}…`
}
var U = { colW: 220, colGap: 56, cardH: 58, cardGap: 10, head: 44, pad: 12 }
function W(e) {
  let t = new Map()
  for (let n of e.nodes) {
    let r = n.wave < 0 ? e.waves.length : n.wave
    t.set(r, [...t.get(r) ?? [], n])
  }
  let n = [...t.keys()].sort((e, t) => e - t), r = new Map(), i = [], a = 0
  n.forEach((e, n) => {
    let o = t.get(e)
    o.forEach((e, t) => {
      let a = { node: e, x: U.pad + n * (U.colW + U.colGap), y: U.head + t * (U.cardH + U.cardGap) }
      i.push(a), r.set(e.id, a)
    }), a = Math.max(a, o.length)
  })
  let o = e.critical.nodes, s = new Set(o.slice(1).map((e, t) => `${o[t]} ${e}`)), c = []
  for (let [t, n] of e.edges) {
    let e = r.get(t), i = r.get(n)
    if (!e || !i) continue
    let a = e.x + U.colW, o = e.y + U.cardH / 2, l = i.x, u = i.y + U.cardH / 2, d = Math.max(16, (l - a) / 2)
    c.push({ from: t, to: n, critical: s.has(`${t} ${n}`), path: `M${a},${o} C${a + d},${o} ${l - d},${u} ${l},${u}` })
  }
  let l = n.map((t, n) => ({
      wave: e.waves[t] ?? { index: t, start: 0, units: 0, checkpoint: !1, nodes: [], says: `These wait on each other in a cycle and can never start.` },
      x: U.pad + n * (U.colW + U.colGap),
      title: J(e, t),
    })
    ),
    u = l.find((e) => e.wave.checkpoint)
  return {
    width: U.pad * 2 + n.length * U.colW + Math.max(0, n.length - 1) * U.colGap,
    height: U.head + a * (U.cardH + U.cardGap) + U.pad,
    nodes: i,
    edges: c,
    waves: l,
    checkpointX: u ? u.x - U.colGap / 2 : null,
  }
}
function G(e) {
  return e.kind === `meeting`
    ? [z(e), e.meeting?.agenda ? `${e.meeting.agenda} on its agenda` : e.type === `discussions` ? `a question` : `yours to do`].join(` · `)
    : [
      e.kind === `run` ? e.run ?? `heavy run` : e.outside ? `from ${H(e.outside, 28)}` : e.type.replace(/s$/, ``),
      e.effort ? `effort ${e.effort}` : ``,
      e.critical ? `critical` : ``,
    ].filter(Boolean).join(` · `)
}
function K(e, t) {
  let n = new Map(t.nodes.map((e) => [e.id, e.title])), r = e.after.map((e) => H(n.get(e) ?? e, 40))
  return `${e.title}: ${G(e)}${e.wave >= 0 ? `, in ${e.wave === 0 ? `the first wave` : `wave ${e.wave + 1}`}` : `, stuck in a cycle`}${
    r.length ? `, after ${r.join(`, `)}` : ``
  }. Opens the item.`
}
function q(e) {
  let t = (e) => e.name ?? e.role
  switch (e.approval) {
    case `approved`:
      return { text: `Approved by ${t(e.approved)} on ${e.approved.on}.`, tone: `ok` }
    case `changed`:
      return { text: `Approved by ${t(e.approved)} on ${e.approved.on}, but the plan has changed since. It needs approving again.`, tone: `warn` }
    case `proposed`:
      return { text: `Proposed, not approved yet.`, tone: `warn` }
    default:
      return { text: `Computed from the dependencies. Nobody has proposed a note or approved it yet.`, tone: `none` }
  }
}
function J(e, t) {
  let n = e.waves[t]
  if (!n) return `Stuck`
  if (!n.checkpoint) return t === 0 ? `Now` : `Wave ${t + 1}`
  let r = t - e.waves.findIndex((e) => e.checkpoint)
  return r === 0 ? `Checkpoint` : `Checkpoint ${r + 1}`
}
var Y = class {
    #e = n(null)
    get gate() {
      return e(this.#e)
    }
    set gate(e) {
      t(this.#e, e)
    }
    #t = n(!1)
    get approving() {
      return e(this.#t)
    }
    set approving(e) {
      t(this.#t, e)
    }
    #n = n(``)
    get said() {
      return e(this.#n)
    }
    set said(e) {
      t(this.#n, e)
    }
  },
  X = class {
    #e = new Y()
    #t
    #n
    constructor(e, t = async () => ``) {
      this.#t = new f((t) => {
        let n = this.#e.gate
        n ? e(n, t) : t.failed(`no goal is open`)
      }), this.#n = t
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
      return e && e.plan.gate === this.#e.gate ? e : null
    }
    get plan() {
      return this.data?.plan ?? null
    }
    get graph() {
      let e = this.plan
      return e ? W(e) : null
    }
    get pace() {
      let e = this.data
      return e ? I(e.plan, e.gate, e.pieces, e.at) : null
    }
    get days() {
      let e = this.data, t = this.pace
      if (!e || !t) return []
      let n = Math.floor(e.at / P), r = (e) => a(new Date(Math.round(e) * P).toISOString().slice(0, 10))
      return L(e.plan, t, n).map((e) => ({ index: e.wave.index, from: r(e.from), to: r(Math.max(e.from, e.to - 1)) }))
    }
    get dateLine() {
      return a(new Date(this.data?.at ?? Date.now()).toISOString().slice(0, 10))
    }
    get approving() {
      return this.#e.approving
    }
    get said() {
      return this.#e.said
    }
    get view() {
      return this
    }
    get title() {
      let e = this.plan
      return e ? `Plan: ${H(e.title, 70)}` : `Plan`
    }
    get approval() {
      let e = this.plan
      return e ? q(e) : null
    }
    get criticalTitles() {
      let e = this.plan
      return e ? e.critical.nodes.map((t) => H(e.nodes.find((e) => e.id === t)?.title ?? t, 44)) : []
    }
    get size() {
      return U
    }
    waveName(e) {
      let t = this.plan
      return t ? J(t, e) : ``
    }
    nodeLine(e) {
      return G(e)
    }
    nodeSays(e) {
      let t = this.plan
      return t ? K(e, t) : e.title
    }
    short(e, t) {
      return H(e, t)
    }
    open(e) {
      this.#e.gate !== e && (this.#e.gate = e, this.#e.said = ``, this.#t.reload(), this.#t.want())
    }
    close() {
      this.#e.gate = null
    }
    approve() {
      let e = this.#e.gate
      e && !this.#e.approving && (this.#e.approving = !0,
        this.#e.said = ``,
        this.#n(e).then((e) => {
          this.#e.said = e, this.#e.approving = !1, this.#t.reload()
        }, (e) => {
          this.#e.said = `The approval could not be recorded: ${e instanceof Error ? e.message : String(e)}`, this.#e.approving = !1
        }))
    }
    reload() {
      this.#e.gate && (this.#t.reload(), this.#t.want())
    }
  }
function Z(e, t, n) {
  let i = (e) => e instanceof Error ? e.message : String(e), a = e.at()
  Promise.all([
    e.call(`data`, { view: `plan`, query: { gate: t }, ...a }),
    e.call(`data`, { view: `gates`, ...a }).then((e) => e, () => []),
    e.call(`data`, { view: `schedule`, ...a }).then((e) => e, () => null),
    e.call(`data`, { view: `lines`, ...a }).then((e) => e, () => null),
  ]).then(([e, i, a, o]) => {
    let s = l(a), c = r((Array.isArray(i) ? i : []).filter((e) => e?.gate === t), o)[0]
    n.shown({
      plan: e,
      gate: c ? { ...c, reasons: c.reasons ?? [], blocking: c.blocking ?? [], owed: c.owed ?? [] } : void 0,
      pieces: s?.pieces ?? [],
      at: s?.at ? Date.parse(s.at) : Date.now(),
    })
  }, (e) => n.failed(i(e)))
}
async function Q(e, t) {
  let n = await e.call(`action`, { name: `plan-approve`, args: [t] })
  for (let t = 0; t < 40; t++) {
    await new Promise((e) => setTimeout(e, 500))
    let t = await e.call(`run`, { name: n.run }).catch(() => null)
    if (t && t.state === `ended`) {
      if (t.exitCode !== 0) throw Error((t.error ?? (t.tail ?? []).join(` `).slice(-200)) || `the command failed`)
      return `Approved.`
    }
  }
  return `Approval sent; it is still running.`
}
function $(e) {
  return new X((t, n) => Z(e, t, n), (t) => Q(e, t))
}
export { $ as n, L as i, M as a, R as r, X as t }
