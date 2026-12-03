import { at as e, bt as t, xt as n, yt as r } from "./runtime-Bi5JbOE1.js"
import { _r as i, gr as a } from "./core-DG5PlLrL.js"
import { t as o } from "./specs-BDqXaVEG.js"
import { t as s } from "./specs.svelte-CgxfYG1g.js"
var c = [`specs-requirements`, `specs-specifications`, `verification-runs`, `test-runs`]
function l(e, t, n) {
  let r = t(), i = [], a = (t) => e(`data`, { view: t, ...r }).then((e) => e?.rows ?? [], () => (i.push(t), []))
  Promise.all(c.map((e) => a(e))).then(([e, t, r, a]) => {
    if (i.length === c.length) return void n.failed(`this Naima serves none of the views the Specs place reads`)
    n.shown({ ...o, requirements: e, specifications: t, runs: r, tests: a, missing: i })
  })
}
var u = class {
    #e = n(null)
    get spec() {
      return e(this.#e)
    }
    set spec(e) {
      t(this.#e, e)
    }
    #t = n(null)
    get against() {
      return e(this.#t)
    }
    set against(e) {
      t(this.#t, e)
    }
    #n = n(``)
    get search() {
      return e(this.#n)
    }
    set search(e) {
      t(this.#n, e)
    }
    #r = n(`all`)
    get only() {
      return e(this.#r)
    }
    set only(e) {
      t(this.#r, e)
    }
    #i = n(200)
    get shown() {
      return e(this.#i)
    }
    set shown(e) {
      t(this.#i, e)
    }
    #a = n(null)
    get picked() {
      return e(this.#a)
    }
    set picked(e) {
      t(this.#a, e)
    }
  },
  d = class {
    #e = new u()
    #t
    constructor(e) {
      this.#t = e
    }
    get view() {
      return this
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
    get spec() {
      return this.#e.spec
    }
    get against() {
      return this.#e.against
    }
    get search() {
      return this.#e.search
    }
    get only() {
      return this.#e.only
    }
    want() {
      this.#t.want()
    }
    reload() {
      this.#t.reload()
    }
    open(e) {
      this.#e.spec = this.#e.spec === e ? null : e, this.#e.against = null
    }
    compare(e) {
      this.#e.against = e
    }
    get picked() {
      return this.#e.picked
    }
    pick(e) {
      this.#e.picked = this.#e.picked === e ? null : e
    }
    get shown() {
      return this.#e.shown
    }
    find(e) {
      this.#e.search = e, this.#e.shown = 200
    }
    show(e) {
      this.#e.only = e, this.#e.shown = 200
    }
    more() {
      this.#e.shown += 200
    }
  },
  f = class {
    models
    properties
    #e = n(r({}))
    #t = new Map()
    #n
    constructor(e) {
      this.#n = e,
        this.models = new a((t) => {
          e(`data`, { view: `specs-models` }).then((e) => t.shown(e), (e) => t.failed(String(e?.message ?? e)))
        }),
        this.properties = new a((t) => {
          e(`data`, { view: `specs-properties` }).then((e) => t.shown(e), (e) => t.failed(String(e?.message ?? e)))
        })
    }
    get view() {
      return { models: this.models.view.phase, properties: this.properties.view.phase, files: Object.keys(e(this.#e)).length }
    }
    want() {
      this.models.want(), this.properties.want()
    }
    reload() {
      this.models.reload(), this.properties.reload(), t(this.#e, {}, !0), this.#t.clear()
    }
    file(t) {
      return e(this.#e)[t] ?? p
    }
    read(t) {
      let n = this.#t.get(t)
      if (n) return n
      e(this.#e)[t] = p
      let r = this.#n(`data`, { view: `specs-models`, query: { file: t } }).then(
        (n) => e(this.#e)[t] = { phase: `SHOWN`, text: n?.file?.text ?? ``, error: `` },
        (n) => e(this.#e)[t] = { phase: `FAILED`, text: ``, error: String(n?.message ?? n) },
      )
      return this.#t.set(t, r), r
    }
  },
  p = { phase: `LOADING`, text: ``, error: `` },
  m = class extends Error {
    at
    constructor(e, t) {
      super(e), this.name = `FormulaError`, this.at = t
    }
  },
  h = `=> && || == != <= >= [ ] < > ( ) . , : * + ! | = - / # { }`.split(` `)
function g(e) {
  let t = [], n = 0
  for (; n < e.length;) {
    let r = e[n]
    if (r === `%`) {
      for (
        ;
        n < e.length && e[n] !== `
`;
      ) n++
      continue
    }
    if (/\s/.test(r)) {
      n++
      continue
    }
    if (/[A-Za-z_]/.test(r)) {
      let r = n + 1
      for (; r < e.length && /[A-Za-z0-9_']/.test(e[r]);) r++
      t.push({ t: e.slice(n, r), kind: `id`, from: n, to: r }), n = r
      continue
    }
    if (/[0-9]/.test(r)) {
      let r = n + 1
      for (; r < e.length && /[0-9]/.test(e[r]);) r++
      t.push({ t: e.slice(n, r), kind: `num`, from: n, to: r }), n = r
      continue
    }
    let i = h.find((t) => e.startsWith(t, n))
    if (!i) throw new m(`unexpected character ${r}`, n)
    t.push({ t: i, kind: `sym`, from: n, to: n + i.length }), n += i.length
  }
  return t.push({ t: ``, kind: `end`, from: e.length, to: e.length }), t
}
var _ = new Set([`true`, `false`, `mu`, `nu`, `forall`, `exists`, `val`])
function v(e) {
  let t = g(e),
    n = 0,
    r = (e = 0) => t[Math.min(n + e, t.length - 1)],
    i = () => t[n++],
    a = (e, t = 0) => r(t).kind !== `end` && r(t).t === e && r(t).kind !== `num`,
    o = (e) => {
      if (!a(e)) throw new m(`expected ${e} but found ${r().t || `the end`}`, r().from)
      return i()
    },
    s = (e) => {
      throw new m(`expected ${e} but found ${r().t || `the end`}`, r().from)
    },
    c = (e) => {
      let t = r().from, n = 0, a = t
      for (; r().kind !== `end`;) {
        let t = r()
        if (n === 0 && e(t)) break
        if ((t.t === `(` || t.t === `{` || t.t === `[`) && n++, t.t === `)` || t.t === `}` || t.t === `]`) {
          if (n === 0) break
          n--
        }
        a = i().to
      }
      return a === t && s(`an expression`), { from: t, to: a }
    },
    l = (t) => e.slice(t.from, t.to),
    u = () => {
      if (!a(`(`)) return null
      i()
      let e = c((e) => e.t === `)`)
      return o(`)`), l(e)
    },
    d = () => {
      let e = c((e) => e.t === `.`)
      return o(`.`), l(e)
    },
    f = () => p(),
    p = () => {
      let e = h()
      if (a(`=>`)) {
        i()
        let t = p()
        return { k: `imp`, l: e, r: t, from: e.from, to: t.to }
      }
      return e
    },
    h = () => {
      let e = v()
      for (; a(`||`);) {
        i()
        let t = v()
        e = { k: `or`, l: e, r: t, from: e.from, to: t.to }
      }
      return e
    },
    v = () => {
      let e = y()
      for (; a(`&&`);) {
        i()
        let t = y()
        e = { k: `and`, l: e, r: t, from: e.from, to: t.to }
      }
      return e
    },
    y = () => {
      let e = r()
      if (a(`!`)) {
        i()
        let t = y()
        return { k: `not`, a: t, from: e.from, to: t.to }
      }
      if (a(`forall`) || a(`exists`)) {
        i()
        let t = d(), n = f()
        return { k: e.t, vars: t, a: n, from: e.from, to: n.to }
      }
      if (a(`true`) || a(`false`)) return i(), { k: e.t, from: e.from, to: e.to }
      if (a(`val`)) {
        i(), o(`(`)
        let t = c((e) => e.t === `)`), n = o(`)`)
        return { k: `val`, data: l(t), from: e.from, to: n.to }
      }
      if (a(`(`)) {
        i()
        let t = f(), n = o(`)`)
        return { ...t, from: e.from, to: n.to }
      }
      if (e.kind === `id` && !_.has(e.t)) {
        let r = [], o = e.to
        for (;;) {
          let e = i()
          e.kind !== `id` && s(`an action`)
          let c = u()
          if (o = c === null ? e.to : t[n - 1].to, r.push({ name: e.t, args: c }), !a(`|`)) break
          i()
        }
        return { k: `action`, actions: r, from: e.from, to: o }
      }
      return s(`an action formula`)
    },
    b = (e) => {
      let t = r(e)
      return t.kind === `id` || t.t === `(` || t.t === `!`
    },
    x = () => {
      let e = S()
      for (; a(`+`) && b(1);) {
        i()
        let t = S()
        e = { k: `alt`, l: e, r: t, from: e.from, to: t.to }
      }
      return e
    },
    S = () => {
      let e = C()
      for (; a(`.`);) {
        i()
        let t = C()
        e = { k: `seq`, l: e, r: t, from: e.from, to: t.to }
      }
      return e
    },
    C = () => {
      let e = w()
      for (;;) {
        if (a(`*`)) {
          let t = i()
          e = { k: `star`, r: e, from: e.from, to: t.to }
        } else if (a(`+`) && !b(1)) {
          let t = i()
          e = { k: `plus`, r: e, from: e.from, to: t.to }
        } else return e
      }
    },
    w = () => {
      if (a(`(`)) {
        let e = n, t = i()
        try {
          let e = x(), n = o(`)`)
          return { ...e, from: t.from, to: n.to }
        } catch {
          n = e
        }
      }
      let e = f()
      return { k: `act`, a: e, from: e.from, to: e.to }
    },
    T = () => E(),
    E = () => {
      let e = D()
      if (a(`=>`)) {
        i()
        let t = E()
        return { k: `imp`, l: e, r: t, from: e.from, to: t.to }
      }
      return e
    },
    D = () => {
      let e = O()
      for (; a(`||`);) {
        i()
        let t = O()
        e = { k: `or`, l: e, r: t, from: e.from, to: t.to }
      }
      return e
    },
    O = () => {
      let e = k()
      for (; a(`&&`);) {
        i()
        let t = k()
        e = { k: `and`, l: e, r: t, from: e.from, to: t.to }
      }
      return e
    },
    k = () => {
      let e = r()
      if (a(`!`)) {
        i()
        let t = k()
        return { k: `not`, f: t, from: e.from, to: t.to }
      }
      if (a(`[`) || a(`<`)) {
        let t = e.t === `[` ? `]` : `>`
        i()
        let n = x()
        o(t)
        let r = k()
        return { k: e.t === `[` ? `box` : `dia`, r: n, f: r, from: e.from, to: r.to }
      }
      if (a(`mu`) || a(`nu`)) {
        i()
        let t = i()
        t.kind !== `id` && s(`a fixpoint variable`)
        let n = null
        if (a(`(`)) {
          i()
          let e = c((e) => e.t === `)`)
          o(`)`), n = l(e)
        }
        o(`.`)
        let r = T()
        return { k: e.t, x: t.t, params: n, f: r, from: e.from, to: r.to }
      }
      if (a(`forall`) || a(`exists`)) {
        i()
        let t = d(), n = T()
        return { k: e.t, vars: t, f: n, from: e.from, to: n.to }
      }
      if (a(`true`) || a(`false`)) return i(), { k: e.t, from: e.from, to: e.to }
      if (a(`val`)) {
        i(), o(`(`)
        let t = c((e) => e.t === `)`), n = o(`)`)
        return { k: `val`, data: l(t), from: e.from, to: n.to }
      }
      if (a(`(`)) {
        i()
        let t = T(), n = o(`)`)
        return { ...t, from: e.from, to: n.to }
      }
      if (e.kind === `id`) {
        i()
        let r = u()
        return { k: `var`, name: e.t, args: r, from: e.from, to: r === null ? e.to : t[n - 1].to }
      }
      return s(`a formula`)
    },
    A = T()
  return r().kind !== `end` && s(`the end of the formula`), A
}
function y(e) {
  let t = e.split(/\r?\n/), n = [], r = 0
  for (; r < t.length; r++) {
    let e = t[r].trim()
    if (e.startsWith(`%`)) n.push(e.replace(/^%\s?/, ``))
    else if (e) break
  }
  return {
    comment: n.join(` `).replace(/\s+/g, ` `).trim(),
    body: t.slice(r).join(`
`).trim(),
  }
}
function b(e) {
  switch (e.k) {
    case `not`:
      return `f` in e ? [e.f] : [e.a]
    case `and`:
    case `or`:
    case `imp`:
    case `seq`:
    case `alt`:
      return [e.l, e.r]
    case `box`:
    case `dia`:
      return [e.r, e.f]
    case `mu`:
    case `nu`:
      return [e.f]
    case `forall`:
    case `exists`:
      return `f` in e ? [e.f] : [e.a]
    case `star`:
    case `plus`:
      return [e.r]
    case `act`:
      return [e.a]
    default:
      return []
  }
}
function x(e, t = null) {
  let n = e.replace(/^c_/, ``).replace(/_+$/, ``).replace(/_/g, ` `)
  return t === null ? n : `${n}(${t})`
}
var S = (e) =>
  e.split(`,`).map((e) => e.trim()).filter(Boolean).map((e) => {
    let [t, n] = e.split(`:`).map((e) => e.trim())
    return n ? `${t} of ${n}` : t
  }).join(`, `)
function C(e) {
  switch (e.k) {
    case `true`:
      return `any step`
    case `false`:
      return `no step`
    case `action`:
      return e.actions.map((e) => x(e.name, e.args)).join(` together with `)
    case `not`:
      return e.a.k === `true` ? `no step` : `any step other than ${C(e.a)}`
    case `and`:
      return `${C(e.l)} and also ${C(e.r)}`
    case `or`:
      return `${C(e.l)} or ${C(e.r)}`
    case `imp`:
      return `a step that, if it is ${C(e.l)}, is ${C(e.r)}`
    case `forall`:
      return `${C(e.a)} (whatever ${S(e.vars)})`
    case `exists`:
      return `${C(e.a)} (for some ${S(e.vars)})`
    case `val`:
      return `a step when ${e.data} holds`
  }
}
var w = (e) => e.k === `star` && e.r.k === `act` && e.r.a.k === `true`,
  T = (e) => e.k === `seq` ? [...T(e.l), ...T(e.r)] : [e],
  E = (e) => e.k === `star` && e.r.k === `act` && e.r.a.k === `not` ? C(e.r.a.a) : null
function D(e, t = !0) {
  if (w(e)) return t ? `after any sequence of steps` : `then any sequence of steps`
  let n = E(e)
  if (n !== null) return `for as long as ${n} does not happen`
  switch (e.k) {
    case `act`:
      return t ? C(e.a) : `then ${C(e.a)}`
    case `star`:
      return e.r.k === `act` ? `while only ${C(e.r.a)} happen` : `any number of times: ${D(e.r)}`
    case `plus`:
      return `one or more steps, each ${D(e.r)}`
    case `alt`:
      return `either ${D(e.l)} or ${D(e.r)}`
    case `seq`:
      return T(e).map((e, n) => D(e, t && n === 0)).join(`, `)
  }
}
function O(e) {
  let t = T(e)
  return t.length === 1 && w(t[0])
    ? `any sequence of steps`
    : t.length >= 2 && w(t[0])
    ? `any sequence of steps ending with ${t.slice(1).map((e, t) => D(e, t === 0)).join(`, `)}`
    : t.map((e, t) => D(e, t === 0)).join(`, `)
}
function k(e, t) {
  let n = e[t]
  return w(n) || E(n) !== null || n.k !== `act` ? D(n, t === 0) : t === 0 ? C(n.a) : w(e[t - 1]) ? `ending with ${C(n.a)}` : `then ${C(n.a)}`
}
function A(e) {
  if (e.k !== `mu` || e.f.k !== `and`) return null
  let [t, n] = [e.f.l, e.f.r],
    r = t.k === `box` && t.f.k === `var` && t.f.name === e.x ? t : n.k === `box` && n.f.k === `var` && n.f.name === e.x ? n : null,
    i = [t, n].find((e) => e.k === `dia` && e.r.k === `act` && e.r.a.k === `true` && e.f.k === `true`)
  if (!r || !i || r.k !== `box` || r.r.k !== `act`) return null
  let a = r.r.a
  return a.k === `not`
    ? `on every path, ${C(a.a)} eventually happens, and the machine never gets stuck before it`
    : `on every path, the steps that are ${C(a)} stop after finitely many, and the machine never gets stuck before`
}
function j(e, t) {
  if (t === `act`) return `steps that are ${C(e)}`
  if (t === `reg`) return D(e)
  let n = e
  switch (n.k) {
    case `true`:
      return `always true`
    case `false`:
      return `never true: what leads here must not happen`
    case `var`:
      return `${n.name} again, from the state reached`
    case `not`:
      return `the opposite of what follows`
    case `and`:
      return `both of these hold`
    case `or`:
      return `at least one of these holds`
    case `imp`:
      return `if the first holds, the second holds too`
    case `box`: {
      if (w(n.r)) return n.f.k === `false` ? `this can never happen` : `in every state the machine can reach`
      let e = O(n.r)
      return n.f.k === `false` ? `this can never happen: ${e}` : `${e.startsWith(`any sequence`) ? `after ` + e : e}, what follows holds`
    }
    case `dia`:
      return n.r.k === `act` && n.r.a.k === `true` && n.f.k === `true`
        ? `some step is possible: the machine is not stuck`
        : n.f.k === `true`
        ? n.r.k === `act` ? `${C(n.r.a)} can happen next` : `some path does this: ${O(n.r)}`
        : `some way of doing ${O(n.r)} leads to a state where what follows holds`
    case `mu`:
      return A(n) ?? `${n.x}: what follows must come true within finitely many steps (a least fixpoint)`
    case `nu`:
      return `${n.x}: what follows holds for ever, however long the machine runs (a greatest fixpoint)`
    case `forall`:
      return `for every ${S(n.vars)}`
    case `exists`:
      return `for some ${S(n.vars)}`
    case `val`:
      return `when ${n.data} holds`
  }
}
function M(e) {
  let t = new Map(),
    n = (e, r) => {
      if (t.set(e, r), r === `state`) {
        let t = e
        if (t.k === `box` || t.k === `dia`) {
          n(t.r, `reg`), n(t.f, `state`)
          return
        }
        for (let t of b(e)) n(t, `state`)
      } else if (r === `reg`) {
        let t = e
        if (t.k === `act`) return n(t.a, `act`)
        for (let t of b(e)) n(t, `reg`)
      } else for (let t of b(e)) n(t, `act`)
    }
  return n(e, `state`), t
}
function N(e) {
  let t = e.replace(/\s+/g, ``)
  t = t.replace(/\(+$/, ``)
  let n = (e) => t.split(e).length - 1
  for (; t.startsWith(`(`) && n(`(`) > n(`)`);) t = t.slice(1)
  for (;;) {
    let e = 0, n = t.startsWith(`(`) && t.endsWith(`)`)
    for (let r = 0; r < t.length - 1 && n; r++) e += t[r] === `(` ? 1 : t[r] === `)` ? -1 : 0, e === 0 && (n = !1)
    if (!n) return t
    t = t.slice(1, -1)
  }
}
function P(e, t = {}) {
  let n = v(e),
    r = M(n),
    i = [],
    a = new Map(Object.entries(t).map(([e, t]) => [N(e), t])),
    o = (t) => {
      let n = t
      return n.k === `box` || n.k === `dia` || n.k === `mu` || n.k === `nu` ? e.slice(n.from, n.f.from) : null
    },
    s = (t, n, c, l) => {
      let u = r.get(t)
      if (u === `reg` && t.k === `seq`) {
        let e = T(t)
        e.forEach((t, r) => s(t, n, c, k(e, r)))
        return
      }
      let d = u === `state` || u === `reg` ? u !== `reg` || t.k !== `seq` : !1, f = c
      if (d && (u !== `reg` || t.k !== `act` || c === null || i[c]?.from !== t.from || i[c]?.to !== t.to)) {
        let r = e.slice(t.from, t.to), s = u === `state` ? o(t) : null, d = a.get(N(r)) ?? (s === null ? void 0 : a.get(N(s)))
        f = i.length, i.push({ id: f, from: t.from, to: t.to, text: r, gloss: d ?? l ?? j(t, u), recorded: d !== void 0, depth: n, parent: c })
      }
      let p = t
      if (u !== `reg` || p.k !== `star` && p.k !== `plus` && p.k !== `act`) { for (let e of b(t)) s(e, f === c ? n : n + 1, f) }
    }
  return s(n, 0, null), i
}
var F = class {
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
  #n = n(null)
  get point() {
    return e(this.#n)
  }
  set point(e) {
    t(this.#n, e, !0)
  }
  #r
  #i
  #a = new Map()
  constructor(e, t, n) {
    this.data = e, this.#i = t, this.#r = n
  }
  get view() {
    return { query: this.query, open: this.open, point: this.point, rows: this.rows, property: this.property }
  }
  get rows() {
    let e = (e) => e.last ? e.last.verdict === `holds` ? 2 : 0 : 1,
      t = [...this.data.properties.view.data?.properties ?? []].sort((t, n) => e(t) - e(n)),
      n = this.query.trim().toLowerCase()
    return n
      ? t.filter((e) => [e.title, e.says ?? ``, e.ref, e.model, e.property, e.formula ?? ``, e.last?.verdict ?? ``].some((e) => e.toLowerCase().includes(n)))
      : t
  }
  get property() {
    return (this.data.properties.view.data?.properties ?? []).find((e) => e.ref === this.open) ?? null
  }
  readable(e) {
    let t = `${e.ref}\u0000${e.formula ?? ``}`, n = this.#a.get(t)
    if (n) return n
    let r
    if (e.formula === void 0) r = { comment: ``, body: ``, parts: [], error: `The formula's file could not be read.` }
    else {
      let { comment: t, body: n } = y(e.formula)
      try {
        r = { comment: t, body: n, parts: P(n, e.glosses ?? {}), error: `` }
      } catch (e) {
        r = { comment: t, body: n, parts: [], error: `The formula could not be read: ${e instanceof Error ? e.message : String(e)}` }
      }
    }
    return this.#a.set(t, r), r
  }
  search(e) {
    this.query = e
  }
  openProperty(e) {
    return (this.data.properties.view.data?.properties ?? []).some((t) => t.ref === e) ? (this.open = e, this.point = null, !0) : !1
  }
  close() {
    this.open = null, this.point = null
  }
  pointAt(e) {
    this.point = e
  }
  showModel() {
    let e = this.property
    return !e?.area || !this.#i.openModel(e.area) ? !1 : (this.#i.showPane(`drawing`), this.#r(e.area), !0)
  }
  playCounterexample() {
    let e = this.property, t = e?.last?.counterexample ? e.last : e?.failed
    if (!e || !t?.counterexample || !this.showModel()) return !1
    let n = `${e.title}: the counterexample of ${t.at.slice(0, 10)}`,
      r = (e) => {
        this.#i.playTrace(n, t.counterexample) || e > 0 && setTimeout(() => r(e - 1), 100)
      }
    return r(30), !0
  }
}
function I(e) {
  let t = e.of(`SPECS_REQUIREMENTS`, () => new a((t) => l(e.call, e.at, t)))
  for (let t of [`SPECS_SPECIFICATIONS`, `SPECS_MODELS`, `SPECS_PROPERTIES`, `SPECS_RUNS`, `STANCE_FORMAL`, `STANCE_UI`]) {
    e.groups[t] = e.groups.SPECS_REQUIREMENTS
  }
  let n = new d(t), r = i(e.groups.SPECS_REQUIREMENTS, () => new f(e.call)), o = new s(r)
  return { specs: n, specsData: t, specsModels: o, specsProperties: new F(r, o, () => void e.shell()?.go(`SPECS_MODELS`)) }
}
export { I as make }
