import { at as e, bt as t, xt as n } from "./runtime-Bi5JbOE1.js"
import {
  ar as c,
  Bn as r,
  cr as l,
  Dn as i,
  gr as u,
  ir as d,
  lr as f,
  Mn as a,
  nr as p,
  or as m,
  Pn as o,
  rr as h,
  sr as g,
  tr as _,
  ur as v,
  Zr as s,
} from "./core-DG5PlLrL.js"
import { a as y, o as b } from "./stations-B6U7phJv.js"
import { n as x, t as S } from "./entries-DpEkhgLZ.js"
function C(e, t) {
  let n = e.runs.filter((e) => e.at.slice(0, 10) <= t)
  if (n.at(-1)?.ok !== !1) return null
  let r = n.length - 1
  for (; r > 0 && !n[r - 1].ok;) r--
  let i = r > 0 ? n[r - 1].at.slice(0, 10) : null
  return { from: n[r].at.slice(0, 10), lastOk: i, runs: n.length - r, marked: n.slice(r).every((e) => e.from === `status`) }
}
var w = (e) => e.type === `properties` ? `Property` : e.runBy === `human` || e.runBy === `owner` ? `Your test` : `Test`
function T(e, t, n, a = null, c = ``) {
  let l = n < t ? n : `9999-12-31`,
    u = { gates: [], tests: { rows: e.tests }, properties: { rows: e.properties }, waiting: e.waiting ?? null },
    d = new Map(o(u).map((e) => [e.ref, e])),
    f = h([...e.tests, ...e.properties], l).filter((e) => !a || d.has(e.ref) || s(C(e, l).from, a)),
    p = (e) => {
      let n = C(e, l), i = n.marked ? `Marked as failing` : n.runs === 1 ? `Failed its last run` : `Failed its last ${n.runs} runs`
      return {
        ref: e.ref,
        kicker: `${w(e)} · failing since ${r(n.from, t)}`,
        title: e.title,
        line: `${i}; ${n.lastOk ? `it last passed ${r(n.lastOk, t)}` : `it has never passed`}.`,
        action: d.get(e.ref)?.action ?? null,
      }
    },
    g = new Set(f.map((e) => e.ref)),
    _ = m(e, t, n).recovered.filter((e) => !g.has(e.ref)),
    v = new Map([...e.tests, ...e.properties].map((e) => [e.ref, e])),
    y = _.map((e) => {
      let n = v.get(e.ref), i = n.runs.filter((e) => e.at.slice(0, 10) <= l).at(-1).at.slice(0, 10)
      return { ref: e.ref, kicker: w(n), title: e.title, line: `Passes again since ${r(i, t)}.`, action: null, ok: i }
    }).filter((e) => !a || s(e.ok, a)).map(({ ok: e, ...t }) => t),
    b = [[`you`, `Needs you`, `you`, f.filter((e) => d.has(e.ref)).map(p)], [`now`, `Fails now`, `risk`, f.filter((e) => !d.has(e.ref)).map(p)], [
      `again`,
      `Passes again this week`,
      `fine`,
      y,
    ]].filter(([, , , e]) => e.length).map(([e, t, n, r]) => ({
      key: e,
      title: t,
      tone: n,
      entries: r,
      folds: e === `again`,
      folded: `Show the ${r.length} that pass again`,
    })),
    x = i(u, t),
    S = e.tests.length + e.properties.length > 0
  return {
    lead: x,
    groups: b,
    calm: f.length ? null : a ? `Nothing began failing in ${c}.` : S ? `Every test and property passed its last run.` : `No test or property has a result yet.`,
  }
}
var E = class {
    #e = n(!1)
    get days() {
      return e(this.#e)
    }
    set days(e) {
      t(this.#e, e)
    }
    #t = n(!1)
    get history() {
      return e(this.#t)
    }
    set history(e) {
      t(this.#t, e)
    }
  },
  D = (e) => new Date(e * 1e3).toISOString().slice(0, 10),
  O = class {
    #e = new E()
    #t
    #n
    #r
    constructor(e) {
      this.#n = e, this.#t = new u((t) => e.read(e.moment(), t)), this.#r = new x(`failed-tests`, e.keep ?? !1)
    }
    testPanel(e) {
      let t = this.view
      return v(t.clean?.groups, t.histories, e)
    }
    #i() {
      return this.#n.today?.() ?? new Date().toISOString().slice(0, 10)
    }
    #a() {
      let e = this.#n.moment(), t = e ? this.#n.commits().find((t) => t.hash === e) : void 0
      return t ? D(t.t) : this.#i()
    }
    get view() {
      let e = this.#t.view,
        t = () => this.#a(),
        n = () => this.#i(),
        r = this.#n,
        i = this.#e,
        o = () => {
          let i = r.time?.() ?? null, a = e.data
          return S(`failed_tests`, a ? T(a, n(), t(), i?.window ?? null, i?.says ?? ``) : null, a ? T(a, n(), t()) : null, [], r.choice?.() ?? {})
        }
      return {
        get phase() {
          return e.phase
        },
        get error() {
          return e.error
        },
        get matrix() {
          return e.data ? m(e.data, n(), t()) : null
        },
        get quiet() {
          let e = this.matrix
          return e !== null && g(e)
        },
        get quietLine() {
          return e.data ? l(e.data, n()) : ``
        },
        get staleLine() {
          return e.data ? f(e.data, n()) : ``
        },
        get marks() {
          let e = this.matrix
          return e ? c(e) : []
        },
        get strip() {
          let e = this.matrix
          return e ? p(e.days.map((e) => e.day), r.commits(), r.moment()) : null
        },
        get clean() {
          return o().clean
        },
        get filter() {
          return o().source
        },
        get dateLine() {
          return r.moment() ? `As it was on ${a(t())}` : a(n())
        },
        get days() {
          return i.days
        },
        get history() {
          return i.history
        },
        get histories() {
          let t = e.data
          return t ? d(t) : []
        },
      }
    }
    get stations() {
      let e = this
      return {
        get moments() {
          let t = e.#t.view.data
          return t ? b(t) : null
        },
        reveal: (t) => y(e.view.clean?.groups, (t) => e.shows(t), (t) => e.toggle(t), t.ref),
      }
    }
    shows(e) {
      return this.#r.shows(e)
    }
    toggle(e) {
      this.#r.toggle(e)
    }
    showHistory(e) {
      this.#e.history = e
    }
    showDays(e) {
      this.#e.days = e
    }
    pickDay(e) {
      if (e > this.#i()) return !1
      if (e === this.#i()) return this.#n.select(null), !0
      let t = _(this.#n.commits(), e)
      return t ? (this.#n.select(t), !0) : !1
    }
    reload() {
      return this.#t.reload()
    }
  },
  k = (e) => e instanceof Error ? e.message : String(e)
function A(e) {
  let t = (t, n, r) => e.call(`data`, { view: t, ...n ? { at: n } : {}, ...r ? { query: r } : {} }).then((e) => e, () => null)
  return new O({
    read: (e, n) => {
      Promise.all([t(`test-runs`, e), t(`property-runs`, e), t(`metrics`, e, { part: `timeline` }), t(`waiting`, e)]).then(([e, t, r, i]) => {
        if (e === null && t === null) {
          n.failed(`no plugin gives the test runs`)
          return
        }
        let a = (e) => e?.rows ?? []
        n.shown({ tests: a(e), properties: a(t), timeline: r?.timeline ?? null, waiting: i })
      }, (e) => n.failed(k(e)))
    },
    moment: e.moment,
    commits: () => Object.entries(e.metro.view.data?.commits ?? {}).map(([e, t]) => ({ hash: e, t: t.t })),
    select: e.select,
    time: () => e.time?.() ?? null,
    choice: () => e.choice?.() ?? {},
    keep: !0,
  })
}
function j(e) {
  return {
    failedTests: e.of(`FAILED_TESTS`, () =>
      A({
        call: e.call,
        metro: e.metro,
        moment: e.momentHash,
        time: e.time,
        choice: () => e.filters.view.choice(`failed_tests`),
        select: (t) => void (t ? e.shell()?.select(e.metro.ids.commit(t)) : e.shell()?.live()),
      })),
  }
}
export { j as make }
