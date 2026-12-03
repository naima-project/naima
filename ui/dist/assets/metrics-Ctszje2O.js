import { at as e, bt as t, xt as n } from "./runtime-Bi5JbOE1.js"
import {
  A as r,
  B as i,
  Dt as a,
  F as o,
  G as s,
  gr as E,
  H as c,
  I as l,
  J as u,
  j as D,
  K as d,
  L as f,
  M as p,
  Mn as m,
  N as h,
  O as g,
  P as _,
  q as O,
  R as v,
  U as y,
  Ur as b,
  V as x,
  W as S,
  X as C,
  Y as w,
  yn as k,
  Z as T,
} from "./core-DG5PlLrL.js"
import { a as A, n as j, r as M, t as N } from "./metricsplace-pTqWgPAS.js"
import { i as P } from "./stations-B6U7phJv.js"
var F = class {
    #e
    #t
    #n
    constructor(e) {
      this.#e = n(e.place), this.#t = n(e.run), this.#n = n(e.fresh)
    }
    get place() {
      return e(this.#e)
    }
    get run() {
      return e(this.#t)
    }
    get fresh() {
      return e(this.#n)
    }
    __show(e) {
      t(this.#e, e.place), t(this.#t, e.run), t(this.#n, e.fresh)
    }
  },
  I = class {
    view
    #e
    #t
    #n
    #r
    #i = []
    #a = !1
    constructor(e, t) {
      this.#t = t
      let r = M(e)
      this.#n = n(r.state), this.#r = n(null), this.#e = new F(r.state), this.view = this.#e, this.#s(r.actions)
    }
    get stopped() {
      return e(this.#r)
    }
    allowed(t) {
      return e(this.#r) === null && j(e(this.#n), t)
    }
    back() {
      return this.#o({ type: `back` })
    }
    choose() {
      return this.#o({ type: `choose` })
    }
    close() {
      return this.#o({ type: `close` })
    }
    follow(e, t) {
      return this.#o({ type: `follow`, p: e, r: t })
    }
    open() {
      return this.#o({ type: `open` })
    }
    reset() {
      return this.#o({ type: `reset` })
    }
    #o(n) {
      let r = null
      if (e(this.#r) === null) {
        try {
          r = A(e(this.#n), n)
        } catch (e) {
          if (!(e instanceof N)) throw e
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
              case `top`:
                this.#t.top()
            }
          }
        } finally {
          this.#a = !1
        }
      }
    }
  },
  L = class {
    #e = n(``)
    get picked() {
      return e(this.#e)
    }
    set picked(e) {
      t(this.#e, e)
    }
    #t = n(`all`)
    get range() {
      return e(this.#t)
    }
    set range(e) {
      t(this.#t, e)
    }
    #n = n(-1)
    get point() {
      return e(this.#n)
    }
    set point(e) {
      t(this.#n, e)
    }
    #r = n(null)
    get opened() {
      return e(this.#r)
    }
    set opened(e) {
      t(this.#r, e)
    }
    #i = n(!1)
    get details() {
      return e(this.#i)
    }
    set details(e) {
      t(this.#i, e)
    }
  },
  R = class {
    #e = new L()
    zoom = new k()
    #t
    #n
    #r
    #i = () => ({})
    #a = null
    #o
    #s = ``
    constructor(e) {
      this.#r = e,
        this.#o = new I({}, { top: () => e.top?.() }),
        this.#t = new E(() => e.read(this.#a)),
        this.#n = new E((t) => {
          let n = this.#e.opened
          n ? e.readRun ? e.readRun(n.metric, n.commit, t) : t.failed(`no run records can be read here`) : t.shown(null)
        })
    }
    filtering(e) {
      this.#i = e
    }
    get view() {
      let e = this.#e,
        t = this.#t.view,
        n = this.#n,
        a = this.#o,
        p = () => this.#i(),
        _ = () => C(t.data, this.#r.time?.().window ?? null),
        x = () => {
          let t = _()
          return t
            ? u(t, e.range).map((n) => ({
              label: n.label,
              metrics: n.metrics.map((n) => {
                let r = c(t, n, e.range)
                return { ...n, label: v(n), now: r, since: d(r.since) }
              }),
            }))
            : []
        },
        T = () => {
          let e = _(), t = new Map((e ? l(e) : []).flatMap((e) => e.metrics.map((t) => [t.name, e.label])))
          return x().flatMap((e) =>
            e.metrics.map((n) => {
              let r = t.get(n.name)
              return {
                key: n.name,
                kind: r ? { value: r, label: r } : void 0,
                status: { value: e.label, label: e.label },
                text: `${n.label} ${n.says ?? ``} ${n.name}`,
              }
            })
          )
        }
      return {
        get phase() {
          return t.phase
        },
        get timeline() {
          return _()
        },
        get error() {
          return t.error
        },
        get picked() {
          return e.picked
        },
        get place() {
          return a.view.place
        },
        get details() {
          return e.details
        },
        get range() {
          return e.range
        },
        get point() {
          return e.point
        },
        get ranges() {
          return _() ? y(_()) : []
        },
        get cards() {
          return _() ? D(_()) : []
        },
        get chosen() {
          let t = _(), n = t?.metrics.find((t) => t.name === e.picked)
          if (!t || !n) return null
          let r = c(t, n, e.range)
          return { ...n, label: v(n), summary: O(n), now: r, since: d(r.since), explained: o(n) }
        },
        get groups() {
          let t = _()
          return t
            ? l(t).map((n) => ({
              label: n.label,
              metrics: n.metrics.map((n) => {
                let r = c(t, n, e.range)
                return { ...n, label: v(n), now: r, since: d(r.since) }
              }),
            }))
            : []
        },
        get areas() {
          let t = _()
          if (!t) return []
          let n = b(T(), p())
          return l(t).map((r) => ({
            label: r.label,
            count: r.metrics.length,
            metrics: r.metrics.filter((e) => !n || n.has(e.name)).map((n) => {
              let a = c(t, n, e.range)
              return { name: n.name, label: i(n, r.label), meaning: o(n).meaning, now: a, since: d(a.since), way: h(t, n, e.range) }
            }),
          })).filter((e) => e.metrics.length)
        },
        get trends() {
          let e = b(T(), p())
          return x().map((t) => ({ ...t, metrics: t.metrics.filter((t) => !e || e.has(t.name)) })).filter((e) => e.metrics.length)
        },
        get filter() {
          return { screen: `metrics`, facts: _() ? T() : null, shown: this.trends.reduce((e, t) => e + t.metrics.length, 0) }
        },
        get health() {
          return _() ? f(_(), e.range) : null
        },
        get dateLine() {
          let e = _()?.moment
          return e ? `As it was on ${m(e.date.slice(0, 10))}` : m(new Date().toISOString().slice(0, 10))
        },
        get age() {
          return _() ? g(_(), new Date().toISOString()) : { status: ``, text: ``, commit: ``, day: ``, old: !1 }
        },
        get gap() {
          return _() ? w(_()) : 0
        },
        get held() {
          return _() ? r(_()) : ``
        },
        get momentCommit() {
          return _()?.moment ? s(_().moment.commit) : ``
        },
        get lastCommit() {
          return _()?.lastRecord ? s(_().lastRecord.commit) : ``
        },
        get headCommit() {
          return _() ? s(_().head) : ``
        },
        get opened() {
          return a.view.run ? e.opened : null
        },
        get run() {
          let r = a.view.run ? e.opened : null
          if (!r) return null
          let i = n.view, o = t.data?.metrics.find((e) => e.name === r.metric) ?? null
          return { phase: i.phase, shown: i.data && i.data.metric === r.metric ? S(i.data, o) : null, error: i.error }
        },
      }
    }
    drawing(e, t, n) {
      return (r) => {
        let i = this.#t.view.data, a = i?.metrics.find((t) => t.name === e)
        if (!i || !a) return null
        let o = p(i, a, { width: r || (n ? 96 : 600), height: t, compact: n, range: this.#e.range, span: n ? void 0 : this.zoom.span })
        return { shape: o, nearest: (e) => x(o, e) }
      }
    }
    reload(e) {
      return this.#a = e, this.#t.reload()
    }
    retry() {
      return this.reload(this.#a)
    }
    answered(e) {
      let t = e.timeline ?? null
      return this.#t.shown(t)
        ? (this.#t.view.phase === `SHOWN` && t &&
          (this.#e.point = -1, this.#o.view.place === `ONE` && !t.metrics.some((e) => e.name === this.#e.picked) && this.#c(`ALL`, !1)),
          !0)
        : !1
    }
    #c(e, t) {
      let n = this.#o.view, r = n.place !== e || n.run !== t
      return this.#o.follow(e, t)
        ? (e === `ALL` ? (this.#e.opened = null, this.#e.details = !1) : t || (this.#e.opened = null), !t && this.#s && this.#l(), r)
        : !1
    }
    #l() {
      this.#s = ``, this.#r.live?.()
    }
    failed(e) {
      return this.#t.failed(e)
    }
    open(e) {
      return !this.view.timeline?.metrics.some((t) => t.name === e) || !this.#o.open()
        ? !1
        : (this.#e.picked = e, this.#e.point = -1, this.#e.opened = null, this.#e.details = !1, !0)
    }
    back() {
      return this.#o.back() ? (this.#e.opened = null, this.#e.details = !1, this.#s && this.#l(), !0) : !1
    }
    all() {
      return this.#o.reset() ? (this.#e.opened = null, this.#e.details = !1, this.#s && this.#l(), !0) : !1
    }
    get placeMachine() {
      return this.#o
    }
    get path() {
      let e = this.#o.view
      if (e.place === `ALL`) return ``
      let t = encodeURIComponent(this.#e.picked)
      return e.run && this.#e.opened ? `${t}/${this.#e.opened.commit}` : t
    }
    follow(e) {
      let [t = ``, n = ``] = e.split(`/`), r = ``
      try {
        r = decodeURIComponent(t)
      } catch {
        r = ``
      }
      let i = this.view.timeline
      if (!r || i && !i.metrics.some((e) => e.name === r)) return this.#c(`ALL`, !1)
      let a = this.#e.picked
      if (this.#e.picked = r, a !== r && (this.#e.point = -1), this.#e.details = !1, n && /^[0-9a-f]{7,64}$/.test(n)) {
        this.#e.opened = { metric: r, commit: n }
        let e = this.#c(`ONE`, !0)
        return this.#n.reload(), this.#s !== n && this.#r.select && (this.#s = n, this.#r.select(n)), e || !0
      }
      return this.#c(`ONE`, !1) || a !== r
    }
    reveal(e) {
      return this.#e.details !== e && (this.#e.details = e, e && this.#o.view.run && (this.#o.close(), this.#e.opened = null, this.#s && this.#l()), !0)
    }
    setRange(e) {
      return e !== this.#e.range && (this.#e.range = e, this.#e.point = -1, !0)
    }
    get stations() {
      let e = this
      return {
        get moments() {
          let t = e.#t.view
          return t.data || t.phase === `SHOWN` ? P(t.data) : null
        },
      }
    }
    pointAt(e) {
      return e !== this.#e.point && (this.#e.point = e, !0)
    }
    choose(e) {
      let t = this.#t.view.data?.metrics.find((e) => e.name === this.#e.picked)
      return !t || this.#o.view.place !== `ONE` || !t.points.some((t) => t[2] === e) || !this.#o.choose()
        ? !1
        : (this.#e.details = !1, this.#e.opened = { metric: t.name, commit: e }, this.#n.reload(), this.#s = e, this.#r.select?.(e), !0)
    }
    close() {
      return this.#o.close() ? (this.#e.opened = null, this.#s && this.#l(), !0) : !1
    }
  },
  z = class {
    #e = n(``)
    get run() {
      return e(this.#e)
    }
    set run(e) {
      t(this.#e, e)
    }
    #t = n(null)
    get status() {
      return e(this.#t)
    }
    set status(e) {
      t(this.#t, e)
    }
    #n = n(``)
    get error() {
      return e(this.#n)
    }
    set error(e) {
      t(this.#n, e)
    }
  },
  B = class {
    #e = new z()
    #t
    #n
    constructor(e) {
      this.#n = e, this.#t = new T({}, { start: () => e.start(), poll: () => e.poll(this.#e.run), reload: () => e.reload() })
    }
    get view() {
      let e = this.#e, t = this.#t
      return {
        get phase() {
          return t.view.phase
        },
        get can() {
          return t.allowed({ type: `record` })
        },
        get run() {
          return e.run
        },
        get says() {
          let n = e.status
          switch (t.view.phase) {
            case `IDLE`:
              return ``
            case `STARTING`:
              return `Starting the recording…`
            case `RUNNING`:
              return `Recording the metrics${n?.elapsedMs === void 0 ? `` : `, ${_(n.elapsedMs)} so far`}${n?.lastLog ? `: ${n.lastLog}` : `…`}`
            case `DONE`:
              return `Recorded${n?.elapsedMs === void 0 ? `` : ` in ${_(n.elapsedMs)}`}: the screen shows the new record.`
            case `FAILED`:
              return e.error
                ? `The recording could not run: ${e.error}`
                : `The recording ended without success (${n?.state ?? `failed`}${
                  typeof n?.exitCode == `number` ? `, exit ${n.exitCode}` : ``
                }); records it wrote are shown.`
          }
        },
        get tail() {
          return e.status?.tail ?? []
        },
      }
    }
    record() {
      return this.#t.allowed({ type: `record` }) ? (this.#e.run = ``, this.#e.status = null, this.#e.error = ``, this.#t.record()) : !1
    }
    started(e) {
      return !this.#t.allowed({ type: `started` }) || (this.#e.run = e, !this.#t.started()) ? !1 : (this.#n.every(() => this.tick()), !0)
    }
    refused(e) {
      return this.#t.allowed({ type: `refused` }) ? (this.#e.error = e, this.#t.refused()) : !1
    }
    tick() {
      return this.#t.allowed({ type: `tick` }) && this.#t.tick()
    }
    answered(e) {
      let t = a(e), n = t === `running` ? `going` : t
      return this.#t.allowed({ type: n })
        ? (this.#e.status = e,
          t !== `running` && this.#n.stop(),
          t === `running` ? this.#t.going() : t === `succeeded` ? this.#t.succeeded() : this.#t.failed())
        : !1
    }
    lost(e) {
      return this.#t.allowed({ type: `failed` }) ? (this.#e.error = e, this.#n.stop(), this.#t.failed()) : !1
    }
  },
  V = (e) => e instanceof Error ? e.message : String(e)
function H(e) {
  let t = e.call,
    n = e.of(`METRICS`, () => {
      let r = new R({
        read: (e) => {
          t(`data`, { view: `metrics`, ...e ? { at: e } : {} }).then((e) => n.answered(e), (e) => n.failed(V(e)))
        },
        readRun: (e, n, r) => {
          t(`data`, { view: `metric-run`, query: { metric: e, commit: n } }).then((e) => r.shown(e), (e) => r.failed(V(e)))
        },
        select: (t) => void e.shell()?.select(e.metro.ids.commit(t)),
        live: () => void e.shell()?.live(),
        top: () => globalThis.document?.querySelector(`[data-slot=screens]`)?.scrollTo?.(0, 0),
        time: e.time,
      })
      return r.filtering(() => e.filters.view.choice(`metrics`)), r
    }),
    r,
    i = new B({
      start: () => {
        t(`action`, { name: `record-metrics`, args: [] }).then((e) => i.started(e.run), (e) => i.refused(V(e)))
      },
      poll: (e) => {
        t(`run`, { name: e }).then((e) => i.answered(e), (e) => i.lost(V(e)))
      },
      reload: () => {
        e.shell()?.changed(), e.metro.reload()
      },
      every: (e) => {
        clearInterval(r), r = setInterval(e, 2e3)
      },
      stop: () => clearInterval(r),
    })
  return { metrics: n, recording: i, metricsplace: n.placeMachine }
}
export { H as make }
