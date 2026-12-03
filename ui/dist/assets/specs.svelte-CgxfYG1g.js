const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = (m.f ||
    (m.f = [
      "./allprojects-BZfNvtns.js",
      "./rolldown-runtime-DK3Fl9T5.js",
      "./core-DG5PlLrL.js",
      "./runtime-Bi5JbOE1.js",
      "./core-CZoIp2tL.css",
      "./gantt-BQ9ndrU4.js",
      "./goals-CP3-L1ZX.js",
      "./lts-CBfN2o2D.js",
      "./metricsplace-pTqWgPAS.js",
      "./study-NuPfzi8t.js",
      "./uitab-CP0tGknQ.js",
      "./waiting-CR6FW8WY.js",
    ])),
) => i.map((i) => d[i])
import { at as e, bt as t, xt as n } from "./runtime-Bi5JbOE1.js"
import { Tr as r } from "./core-DG5PlLrL.js"
import { n as i } from "./data-DenJGNYz.js"
import { i as a, n as o, t as s } from "./aut-B3_YdnDP.js"
function c(e) {
  let t = {}
  for (let n of e.split(/\r?\n/)) {
    let e = /^\s*%\s*@([a-z][a-z0-9_]*)\s+(\d+)\s*$/.exec(n)
    e && (t[e[1]] = Number(e[2]))
  }
  return t
}
function l(e, t) {
  switch (e.kind) {
    case `bool`:
      return [!1, !0]
    case `enum`:
      return e.values
    case `id`: {
      let n = t[e.sort.toLowerCase() + `s`] ?? t[e.sort.toLowerCase()] ?? 2
      return Array.from({ length: n }, (e, t) => t)
    }
    case `int`:
      return [0, 1]
    default:
      return null
  }
}
var u = (e) => e.reduce((e, t) => e.flatMap((e) => t.map((t) => [...e, t])), [[]]), d = (e) => e.replace(/^c_/, ``).replace(/_+$/, ``)
function f(e, t = {}, n = 2e3) {
  let r = [], i = new Map(), a = [], o = [], s = {}, c = []
  for (let n of e.inputs) {
    let e = n.args.map((e) => l(e.sort, t))
    if (e.some((e) => e === null)) o.push(d(n.type))
    else {
      n.args.forEach((t, n) => {
        t.sort.kind === `id` && (s[t.sort.sort] = e[n].length)
      })
      for (let t of u(e)) {
        let e = { type: n.type }
        n.args.forEach((n, r) => e[n.name] = t[r])
        let r = d(n.type) + (t.length ? `(${t.map(String).join(`, `)})` : ``)
        c.push({ type: n.type, label: r, event: e })
      }
    }
  }
  let f = (t) => {
      let a = e.stateKey(t), o = i.get(a)
      return o === void 0 ? r.length >= n ? null : (i.set(a, r.length), r.push({ ...t }), r.length - 1) : o
    },
    p = [],
    m = e.start({})
  f(m), p.push(m)
  let h = !1
  for (let t = 0; t < p.length; t++) {
    let n = p[t],
      r = (e, n, r, i) => {
        let o = f(e)
        if (o === null) return void (h = !0)
        o === p.length && p.push(e), a.push({ from: t, to: o, label: n, name: r, kind: i })
      }
    for (let t of c) {
      let i = e.inputs.find((e) => e.type === t.type).next(n, t.event)
      i && r(i, t.label, d(t.type), `input`)
    }
    for (let t of e.outputs) {
      let e = t.next(n)
      e && r(e.state, d(t.type), d(t.type), `output`)
    }
  }
  return { states: r, initial: 0, edges: a, truncated: h, skipped: o, ids: s }
}
function p(e) {
  let t = []
  for (let [n, r] of Object.entries(e)) {
    typeof r == `boolean`
      ? r && t.push(n)
      : typeof r == `string`
      ? t.push(r.toLowerCase().replace(/_/g, ` `))
      : typeof r == `number`
      ? t.push(`${n} ${r}`)
      : t.push(`${n} ${JSON.stringify(r)}`)
  }
  return t.join(` · `) || `start`
}
function m(e) {
  let t = Object.keys(e.states[0] ?? {}), n = []
  for (let r of t) {
    let t = [],
      i = (e) => {
        let n = String(e[r]), i = t.indexOf(n)
        return i < 0 && (i = t.push(n) - 1), i
      }
    i(e.states[e.initial])
    let a = new Map()
    for (let t of e.edges) {
      let n = i(e.states[t.from]), r = i(e.states[t.to])
      if (n === r) continue
      let o = `${n}>${r}`
      ;(a.get(o) ?? a.set(o, { from: n, to: r, names: new Set() }).get(o)).names.add(t.name)
    }
    t.length < 2 ||
      n.push({ variable: r, values: t, edges: [...a.values()].map((e) => ({ from: e.from, to: e.to, names: [...e.names], label: [...e.names].join(`, `) })) })
  }
  return n
}
function h(e) {
  let t = e.states.length, n = Array.from({ length: t }, () => [])
  for (let t of e.edges) n[t.from].push({ label: t.label, to: t.to })
  let r = Array(t).fill(0), i = 1
  for (;;) {
    let e = new Map(),
      t = r.map((t, i) => {
        let a = `${t}|${[...new Set(n[i].map((e) => `${e.label}>${r[e.to]}`))].sort().join(`;`)}`
        return e.get(a) ?? e.set(a, e.size).get(a)
      }),
      a = e.size === i
    if (r = t, i = e.size, a) break
  }
  let a = new Map()
  for (let e of r) a.has(e) || a.set(e, a.size)
  r = r.map((e) => a.get(e))
  let o = Array.from({ length: i }, () => [])
  r.forEach((e, t) => o[e].push(t))
  let s = new Set(), c = []
  for (let t of e.edges) {
    let e = r[t.from], n = r[t.to], i = `${e}>${t.label}>${n}`
    s.has(i) || (s.add(i), c.push({ ...t, from: e, to: n }))
  }
  let l = o.map((t) => e.states[t[0]])
  return { lts: { ...e, states: l, initial: r[e.initial], edges: c }, of: r, blocks: o }
}
var g = (e) => ({ at: e.initial, trail: [] }), _ = (e, t) => e.edges.flatMap((e, n) => e.from === t.at ? [n] : [])
function v(e, t, n) {
  let r = e.edges[n]
  return !r || r.from !== t.at ? null : { at: r.to, trail: [...t.trail, { edge: n, from: r.from, to: r.to, label: r.label }] }
}
var y = (e, t) => t.trail.length ? { at: t.trail.at(-1).from, trail: t.trail.slice(0, -1) } : g(e)
function b(e, t) {
  return t.trail.map((t, n) => `${n + 1}. ${t.label.replace(/_/g, ` `)}: now ${p(e.states[t.to])}`)
}
function x(e, t) {
  let n = g(e), r = []
  for (let i of t) {
    let t = _(e, n), a = t.find((t) => e.edges[t].label === i.label) ?? t.find((t) => e.edges[t].name === i.name) ?? null
    a !== null && (n = v(e, n, a)), r.push({ step: i.label, edge: a })
  }
  return { walk: n, played: r }
}
function S(e) {
  let t = e.indexOf(`%`)
  return t < 0 ? { code: e, comment: `` } : { code: e.slice(0, t), comment: e.slice(t) }
}
var C = new Set([`act`, `proc`, `sort`, `map`, `eqn`, `var`, `cons`, `init`, `glob`]),
  w = (e, t) => {
    let n = []
    for (let r of e.matchAll(/[A-Za-z_][A-Za-z0-9_']*|->|[^\sA-Za-z0-9_]/g)) n.push({ t: r[0], line: t })
    return n
  }
function T(e) {
  let t = [], n = !1
  for (let r of e.split(/\r?\n/)) {
    let e = r.trim()
    if (!e.startsWith(`%`)) {
      if (!e && !t.length) continue
      break
    }
    let i = e.replace(/^%+\s?/, ``)
    ;/^GENERATED (FILE|by)/.test(i) && (n = !0), n ? /naima-codegen generate, and commit|Do not edit\.$/.test(i) && (n = !1) : t.push(i)
  }
  return t.join(`
`).trim()
}
function E(e) {
  let t = e.split(/\r?\n/),
    n = T(e) ? t.findIndex((e, t) => t > 0 && !e.trim().startsWith(`%`) && e.trim()) : 0,
    r = [],
    i = ``,
    a = null,
    o = !0,
    s = !1,
    c = ``
  for (let e = Math.max(0, n); e < t.length; e++) {
    let { code: n, comment: l } = S(t[e]), u = l.replace(/^%+\s?/, ``).trim(), d = w(n, e)
    if (!d.length && /^-{3,}/.test(u)) {
      c = u.replace(/^-+\s*/, ``), a = null
      continue
    }
    if (!d.length) {
      u && !u.startsWith(`@`) ? (a ??= { line: e, text: [] }).text.push(u) : u || (a = null)
      continue
    }
    let f = [], p = `other`
    for (let e = 0; e < d.length; e++) {
      let t = d[e].t
      if (C.has(t)) {
        ;[i, o, s] = [t, !0, !1]
        continue
      }
      if (t === `;`) {
        ;[o, s] = [!0, !1]
        continue
      }
      let n = /^[A-Za-z_]/.test(t)
      i === `act`
        ? t === `:` ? s = !0 : n && !s && (o || d[e - 1]?.t === `,`) && !f.includes(t) && (p = `act`, f.push(t))
        : i === `proc` && /^c_[A-Za-z0-9_]+$/.test(t)
        ? (p = `summand`, f.includes(t) || f.push(t))
        : (i === `proc` || i === `init`) && o && /^[A-Z]/.test(t) && [`(`, `=`].includes(d[e + 1]?.t ?? ``)
        ? (p = `proc`, f.push(t))
        : (i === `sort` || i === `map`) && o && n && (p = i, f.push(t)), t !== `,` && (o = !1)
    }
    let m = [...a?.text ?? [], ...u && !u.startsWith(`@`) ? [u] : []].join(` `).trim()
    !m && p === `summand` && c && (m = c),
      m && f.length
        ? (r.push({ kind: p, names: f, line: e, comment: m }), a = null)
        : m && !o
        ? a = { line: a?.line ?? e, text: [m] }
        : (m && r.push({ kind: `other`, names: [], line: e, comment: m }), a = null)
  }
  return r
}
function D(e) {
  let t = new Map()
  for (let n of E(e)) {
    if (n.kind !== `other`) {
      for (let e of n.names) {
        let r = e.replace(/^c_/, ``)
        t.has(r) || t.set(r, n.comment)
      }
    }
  }
  return t
}
function O(e) {
  return k(e).filter((e) => e.startsWith(`o_`))
}
function k(e) {
  let t = [], n = ``, r = !0
  for (let i of e.split(/\r?\n/)) {
    let e = w(S(i).code, 0)
    for (let i = 0; i < e.length; i++) {
      let a = e[i].t
      C.has(a)
        ? (n = a, r = !0)
        : n === `act` && (a === `;` ? r = !0 : a === `:` ? r = !1 : /^[A-Za-z_]/.test(a) && (r || e[i - 1]?.t === `,`) && !t.includes(a) && t.push(a))
    }
  }
  return t
}
var A = Object.assign({
    "../../logic/generated/allprojects/allprojects.ts": () =>
      r(() => import(`./allprojects-BZfNvtns.js`).then((e) => e.r), __vite__mapDeps([0, 1]), import.meta.url),
    "../../logic/generated/board/board.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.hn), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/calview/calview.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.kt), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/contents/contents.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.D), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/diary/diary.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.gn), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/faces/faces.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.Ut), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/follow/follow.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.ot), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/gantt/gantt.ts": () => r(() => import(`./gantt-BQ9ndrU4.js`).then((e) => e.r), __vite__mapDeps([5, 1]), import.meta.url),
    "../../logic/generated/goals/goals.ts": () => r(() => import(`./goals-CP3-L1ZX.js`).then((e) => e.r), __vite__mapDeps([6, 1]), import.meta.url),
    "../../logic/generated/itemactions/itemactions.ts": () =>
      r(() => import(`./core-DG5PlLrL.js`).then((e) => e.Ot), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/ledger/ledger.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.Mt), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/lts/lts.ts": () => r(() => import(`./lts-CBfN2o2D.js`).then((e) => e.n), __vite__mapDeps([7, 1]), import.meta.url),
    "../../logic/generated/meetingdate/meetingdate.ts": () =>
      r(() => import(`./core-DG5PlLrL.js`).then((e) => e.At), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/meetingheld/meetingheld.ts": () =>
      r(() => import(`./core-DG5PlLrL.js`).then((e) => e.Et), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/metricsplace/metricsplace.ts": () =>
      r(() => import(`./metricsplace-pTqWgPAS.js`).then((e) => e.i), __vite__mapDeps([8, 1]), import.meta.url),
    "../../logic/generated/navigation/navigation.ts": () =>
      r(() => import(`./core-DG5PlLrL.js`).then((e) => e.En), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/playhead/playhead.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.bn), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/rail/rail.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.Fr), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/reader/reader.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.yr), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/recorder/recorder.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.Q), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/river/river.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.Wt), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/shell/shell.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.Ir), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/stage/stage.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.jt), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/study/study.ts": () => r(() => import(`./study-NuPfzi8t.js`).then((e) => e.i), __vite__mapDeps([9, 1]), import.meta.url),
    "../../logic/generated/switcher/switcher.ts": () => r(() => import(`./core-DG5PlLrL.js`).then((e) => e.w), __vite__mapDeps([2, 1, 3, 4]), import.meta.url),
    "../../logic/generated/uitab/uitab.ts": () => r(() => import(`./uitab-CP0tGknQ.js`).then((e) => e.r), __vite__mapDeps([10, 1]), import.meta.url),
    "../../logic/generated/waiting/waiting.ts": () => r(() => import(`./waiting-CR6FW8WY.js`).then((e) => e.a), __vite__mapDeps([11, 1]), import.meta.url),
  }),
  j = (e) => A[`../../logic/generated/${e}/${e}.ts`] ?? null,
  M = 2e3,
  N = { phase: `NONE`, why: ``, lts: null, min: null, components: [] },
  P = class {
    data
    #e = n(``)
    get query() {
      return e(this.#e)
    }
    set query(e) {
      t(this.#e, e, !0)
    }
    #t = n(null)
    get open() {
      return e(this.#t)
    }
    set open(e) {
      t(this.#t, e, !0)
    }
    #n = n(`drawing`)
    get pane() {
      return e(this.#n)
    }
    set pane(e) {
      t(this.#n, e, !0)
    }
    #r = n(null)
    get file() {
      return e(this.#r)
    }
    set file(e) {
      t(this.#r, e, !0)
    }
    #i = n(null)
    get mode() {
      return e(this.#i)
    }
    set mode(e) {
      t(this.#i, e, !0)
    }
    #a = n(null)
    get walk() {
      return e(this.#a)
    }
    set walk(e) {
      t(this.#a, e)
    }
    #o = n(null)
    get trace() {
      return e(this.#o)
    }
    set trace(e) {
      t(this.#o, e)
    }
    #s = n({})
    constructor(e) {
      this.data = e
    }
    get view() {
      return {
        query: this.query,
        open: this.open,
        pane: this.pane,
        file: this.file,
        walk: this.walk,
        trace: this.trace,
        areas: this.areas,
        area: this.area,
        explored: this.explored,
        drawn: this.drawn,
        drawMode: this.drawMode,
        enabled: this.enabled,
        ladder: this.ladder,
        comments: this.comments,
        header: this.header,
        properties: this.properties,
      }
    }
    get areas() {
      let e = this.data.models.view.data?.areas ?? [], t = this.query.trim().toLowerCase()
      return t
        ? e.filter((e) => e.name.toLowerCase().includes(t) || e.says.toLowerCase().includes(t) || e.files.some((e) => e.path.toLowerCase().includes(t)))
        : e
    }
    get area() {
      return (this.data.models.view.data?.areas ?? []).find((e) => e.path === this.open) ?? null
    }
    get properties() {
      let e = this.open
      return e ? (this.data.properties.view.data?.properties ?? []).filter((t) => t.area === e) : []
    }
    get explored() {
      let t = this.area
      return t ? e(this.#s)[t.path] ?? { ...N, phase: `LOADING` } : N
    }
    get drawn() {
      let e = this.explored
      return e.lts ? this.drawMode === `minimised` ? e.min.lts : e.lts : null
    }
    get drawMode() {
      let e = this.explored
      return this.mode && (this.mode !== `whole` || e.lts && e.lts.states.length <= 60 && !e.lts.truncated)
        ? this.mode
        : !e.lts || e.lts.states.length <= 60 && !e.lts.truncated
        ? `whole`
        : e.min && e.min.lts.states.length <= 60 && !e.lts.truncated
        ? `minimised`
        : `components`
    }
    get enabled() {
      let e = this.drawn
      return e && this.walk ? _(e, this.walk) : []
    }
    get ladder() {
      let e = this.area
      if (!e?.refinement) return []
      let t = []
      if (e.refinement.observers) {
        let n = this.data.file(e.refinement.observers)
        t = n.phase === `SHOWN` ? O(n.text) : null
      }
      let n = e.manifest?.typescript && e.path.includes(`/ui/`) && j(e.manifest.typescript) ? e.manifest.typescript : null
      return i(e, t, n)
    }
    get comments() {
      let e = this.area
      if (!e?.main) return new Map()
      let t = this.data.file(e.main)
      return t.phase === `SHOWN` ? D(t.text) : new Map()
    }
    get header() {
      let e = this.area
      if (!e?.main) return ``
      let t = this.data.file(e.main)
      return t.phase === `SHOWN` ? T(t.text) : ``
    }
    #c(t) {
      t.main && this.data.read(t.main), t.refinement?.observers && this.data.read(t.refinement.observers), e(this.#s)[t.path] || this.#l(t)
    }
    #l(n) {
      let r = n.manifest?.typescript, i = r && n.path.includes(`/ui/`) ? j(r) : null
      if (!i) {
        let r = n.kind === `codegen`
            ? `Not drawn: this model's generated machine is not one the UI runs, and no explicit state machine of it is recorded.`
            : `Not drawn: no explicit state machine of this model is recorded; its runs kept only their sizes.`,
          i = { ...N, why: r }
        return t(this.#s, { ...e(this.#s), [n.path]: i }), i
      }
      let a = { ...N, phase: `LOADING` }
      t(this.#s, { ...e(this.#s), [n.path]: a })
      let o = n.files.find((e) => e.role === `instance`)
      return Promise.all([i(), o ? this.data.read(o.path).then((e) => e.phase === `SHOWN` ? c(e.text) : {}) : Promise.resolve({})]).then(([r, i]) => {
        let a = f(r, i, M), o = a.truncated ? null : h(a)
        t(this.#s, { ...e(this.#s), [n.path]: { phase: `SHOWN`, why: ``, lts: a, min: o, components: m(a) } }),
          this.open === n.path && !this.walk && (this.walk = g(this.drawn))
      }).catch((r) => {
        t(this.#s, { ...e(this.#s), [n.path]: { ...N, phase: `FAILED`, why: `The machine could not be loaded: ${String(r?.message ?? r)}` } })
      }),
        a
    }
    search(e) {
      this.query = e
    }
    openModel(e) {
      if (!(this.data.models.view.data?.areas ?? []).some((t) => t.path === e)) return !1
      this.open = e, this.#c(this.area), this.file = null, this.mode = null, this.trace = null
      let t = this.drawn
      return this.walk = t ? g(t) : null, !0
    }
    close() {
      this.open = null, this.walk = null, this.trace = null
    }
    showPane(e) {
      this.pane = e
    }
    showFile(e) {
      return this.area?.files.some((t) => t.path === e) ? (this.file = e, this.data.read(e), this.pane = `source`, !0) : !1
    }
    drawAs(e) {
      this.mode = e, this.trace = null
      let t = this.drawn
      this.walk = t ? g(t) : null
    }
    step(e) {
      let t = this.drawn
      if (!t || !this.walk) return !1
      let n = v(t, this.walk, e)
      return n ? (this.walk = n, !0) : !1
    }
    back() {
      let e = this.drawn
      e && this.walk && (this.walk = y(e, this.walk))
    }
    reset() {
      let e = this.drawn
      this.walk = e ? g(e) : null, this.trace = null
    }
    playTrace(e, t) {
      let n = this.drawn
      if (!n) return !1
      let r
      try {
        r = s(a(t)).steps.map((e) => ({ label: e.label, name: o(e.label) }))
      } catch {
        return !1
      }
      let { walk: i, played: c } = x(n, r)
      return this.walk = i, this.trace = { title: e, played: c }, !0
    }
    reload() {
      this.data.reload(), t(this.#s, {})
    }
  }
export { b as r, P as t, p as i, S as n }
