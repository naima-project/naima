import { at as e, bt as t, wt as n, xt as r } from "./runtime-Bi5JbOE1.js"
import {
  $n as i,
  Bn as a,
  Ct as o,
  dn as y,
  E as s,
  er as b,
  fr as x,
  Gn as c,
  gr as S,
  hr as C,
  Jn as l,
  jn as w,
  Kn as u,
  kn as T,
  Mn as d,
  Qn as f,
  qn as E,
  Tt as p,
  Wn as m,
  wt as D,
  Xn as h,
  Yn as g,
  yn as O,
  Zn as _,
  Zr as v,
} from "./core-DG5PlLrL.js"
import { a as k, i as A, n as j, t as M } from "./gantt-BQ9ndrU4.js"
import { a as N, n as P } from "./stations-B6U7phJv.js"
import { n as F, t as ee } from "./entries-DpEkhgLZ.js"
var te = class {
    #e
    #t
    #n
    #r
    #i
    constructor(e) {
      this.#e = r(e.modal), this.#t = r(e.picked), this.#n = r(e.restore), this.#r = r(e.band), this.#i = r(e.scroll)
    }
    get modal() {
      return e(this.#e)
    }
    get picked() {
      return e(this.#t)
    }
    get restore() {
      return e(this.#n)
    }
    get band() {
      return e(this.#r)
    }
    get scroll() {
      return e(this.#i)
    }
    __show(e) {
      t(this.#e, e.modal), t(this.#t, e.picked), t(this.#n, e.restore), t(this.#r, e.band), t(this.#i, e.scroll)
    }
  },
  ne = class {
    view
    #e
    #t
    #n
    #r
    #i = []
    #a = !1
    constructor(e, t) {
      this.#t = t
      let n = A(e)
      this.#n = r(n.state), this.#r = r(null), this.#e = new te(n.state), this.view = this.#e, this.#s(n.actions)
    }
    get stopped() {
      return e(this.#r)
    }
    allowed(t) {
      return e(this.#r) === null && j(e(this.#n), t)
    }
    close() {
      return this.#o({ type: `close` })
    }
    pick(e) {
      return this.#o({ type: `pick`, same: e })
    }
    pin() {
      return this.#o({ type: `pin` })
    }
    reload(e, t) {
      return this.#o({ type: `reload`, pinkept: e, rowkept: t })
    }
    #o(n) {
      let r = null
      if (e(this.#r) === null) {
        try {
          r = k(e(this.#n), n)
        } catch (e) {
          if (!(e instanceof M)) throw e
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
              case `band`:
                this.#t.band()
                break
              case `restore`:
                this.#t.restore()
                break
              case `scroll`:
                this.#t.scroll()
            }
          }
        } finally {
          this.#a = !1
        }
      }
    }
  },
  I = 864e5,
  re = 1180,
  ie = 600,
  L = 7.9,
  ae = 7.4,
  R = 20,
  oe = 17
function z(e, t, n) {
  let r = [], i = ``
  for (let n of e.split(/\s+/).filter(Boolean)) {
    let e = i ? `${i} ${n}` : n
    e.length <= t ? i = e : (i && r.push(i), i = n.length > t ? n.slice(0, t - 1) + `…` : n)
  }
  if (i && r.push(i), r.length <= n) return { lines: r, cut: r.some((e) => e.endsWith(`…`)) }
  let a = r.slice(0, n), o = a[n - 1]
  return a[n - 1] = (o.length >= t ? o.slice(0, t - 1) : o) + `…`, { lines: a, cut: !0 }
}
var se = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
  B = (e) => Date.parse(e.length === 10 ? `${e}T00:00:00Z` : e),
  V = (e) => {
    let t = new Date(B(e))
    return `${t.getUTCDate()} ${se[t.getUTCMonth()]}`
  },
  H = (e) => Math.round(e / 24),
  U = (e) => `${e} day${e === 1 ? `` : `s`}`,
  W = (e) => e === 0 ? `on plan` : e > 0 ? `${U(e)} late` : `${U(-e)} early`,
  G = (e) => Math.floor(e / I) * I,
  K = { features: [`feature`, `features`], bugs: [`bug`, `bugs`], todos: [`todo`, `todos`], tests: [`proof`, `proofs`], questions: [`question`, `questions`] },
  ce = { features: `Feature`, bugs: `Bug`, todos: `Todo`, tests: `Proof`, questions: `Question` },
  q = (e) => ce[e] ?? e.charAt(0).toUpperCase() + e.slice(1),
  le = (e) => {
    let t = new Map()
    for (let n of e) t.set(n.piece.type, (t.get(n.piece.type) ?? 0) + 1)
    return [...t].map(([e, t]) => `${t} ${(K[e] ?? [e, e])[t === 1 ? 0 : 1]}`).join(`, `)
  }
function J(e, t) {
  return {
    s: e.actual.start ? B(e.actual.start) : e.planned ? B(e.planned.start) : e.expected ? B(e.expected.start) : null,
    e: e.actual.end ? B(e.actual.end) : e.expected ? B(e.expected.end) : e.planned ? B(e.planned.end) : e.actual.start ? t : null,
  }
}
function ue(e, t, n) {
  let r = e.reached !== void 0 && B(e.reached) <= B(n),
    i = r ? e.reached : e.expected ?? e.plan,
    a = Math.round((G(B(i)) - G(B(e.plan))) / I),
    o = r ? `done` : a > 0 ? `late` : `ahead`,
    s = e.short ?? String.fromCharCode(65 + t % 26),
    c = `${e.kind === `gate` ? `Gate` : `Milestone`} ${e.title}${e.goal ? `, ${e.goal}` : ``}`,
    l = r
      ? a > 0 ? `reached ${V(i)}, ${U(a)} after the planned ${V(e.plan)}` : a < 0 ? `reached ${V(i)}, ${U(-a)} early` : `reached ${V(i)}, on time`
      : a > 0
      ? `planned ${V(e.plan)}, now expected ${V(i)}: ${U(a)} late`
      : `on time, planned ${V(e.plan)}`
  return { pin: e, text: r && !e.short ? `✓` : s, state: o, late: a, says: `${c}: ${l}.` }
}
function de(e, t) {
  let n = e.actual,
    r = e.planned,
    i = e.expected,
    a = e.drift,
    o = a?.end === void 0 ? 0 : H(a.end),
    s = o > 0 || a?.start !== void 0 && H(a.start) > 0 && !n.end ? `late` : o < 0 ? `early` : `ok`
  if (n.end) {
    let e = n.state === `closed` ? `Closed` : `Landed`
    return {
      short: o ? `${e.toLowerCase()}, ${W(o)}` : r ? `${e.toLowerCase()} on plan` : `${e.toLowerCase()} ${V(n.end)}`,
      tone: s,
      says: `${e} ${V(n.end)}${r ? `, ${o ? `${U(Math.abs(o))} ${o > 0 ? `after` : `before`} its planned end (${V(r.end)})` : `on its planned end`}` : ``}.`,
    }
  }
  if (n.start) {
    let e = n.state === `stalled` ? `; stalled now` : n.state === `paused` ? `; paused now` : ``
    return i
      ? {
        short: `${V(i.end)}, ${W(o)}`,
        tone: s,
        says: `Started ${V(n.start)}; expected to finish ${V(i.end)}${
          r ? `, ${o ? `${U(Math.abs(o))} ${o > 0 ? `after` : `before`} the plan (${V(r.end)})` : `as planned`}` : ``
        }, ${i.confidence.level} confidence${e}.`,
      }
      : { short: `no forecast yet`, tone: s, says: `Started ${V(n.start)}, no forecast yet${e}.` }
  }
  if (r) {
    let e = B(r.start) < t ? Math.round((t - B(r.start)) / I) : 0
    return e > 0
      ? {
        short: `start ${U(e)} late`,
        tone: `late`,
        says: `Planned to start ${V(r.start)}: not started, ${U(e)} late${i ? `; expected to finish ${V(i.end)}` : ``}.`,
      }
      : { short: `starts ${V(r.start)}`, tone: `ok`, says: `Planned ${V(r.start)} to ${V(r.end)}, not started yet.` }
  }
  return { short: `no date yet`, tone: `ok`, says: `Open, no date yet.` }
}
function fe(e, t) {
  let n = B(t.now),
    r = t.folded ?? new Set(),
    i = e.pieces,
    a = i.filter((e) => !t.types || t.types.includes(e.piece.type)),
    o = Math.max(ie, Math.round(t.width ?? re)),
    s = Math.min(560, Math.max(230, Math.round(o * .3))),
    c = Math.min(196, Math.max(150, Math.round(o * .17))),
    l = (e) => e.gate && (t.goals ?? []).some((t) => t.gate === e.gate) ? e.gate : ``,
    u = a.filter((e) => !r.has(l(e))),
    d = [n],
    f = [n]
  for (let e of a) {
    let { s: t, e: r } = J(e, n), i = !u.length || u.includes(e)
    t !== null && (f.push(t), i && d.push(t)),
      r !== null && f.push(r),
      e.planned?.first && (f.push(B(e.planned.first.start), B(e.planned.first.end)), i && d.push(B(e.planned.first.start)))
  }
  for (let e of t.pins ?? []) f.push(B(e.reached ?? e.expected ?? e.plan), B(e.plan))
  let p = t.from ? B(t.from) : G(Math.min(...d)) - 2 * I,
    m = t.to ? B(t.to) : G(Math.max(...f)) + 4 * I,
    h = (e.commits ?? []).map((e) => ({ id: e.commit, t: B(e.at) / 1e3 })).filter((e) => e.t * 1e3 >= p && e.t * 1e3 <= Math.min(m, n)),
    g = x(h, { from: p / 1e3, to: m / 1e3, width: o - s - c, start: s, span: t.span ?? { c0: 0, c1: 1 } }),
    _ = (e) => g.scale(Math.min(Math.max(e, p), m) / 1e3),
    v = Math.max(o, Math.round(g.end + c)),
    y = (e, t, n, r) => {
      let i = Math.max(12, Math.floor((s - 12 - t) / L)), a = n ? n.length + 1 : 0, c = z(`${n ? `${n} ` : ``}${e}`, i, r)
      return {
        lines: a ? [c.lines[0].slice(a), ...c.lines.slice(1)] : c.lines,
        full: c.cut ? z(e, Math.max(i, Math.floor((o - t - 24) / L) - a), 3).lines : null,
      }
    },
    b = (e) => _(B(e)),
    S = 52,
    C = [],
    w = []
  ;[...t.pins ?? []].sort((e, t) => B(e.reached ?? e.expected ?? e.plan) - B(t.reached ?? t.expected ?? t.plan)).forEach((e, n) => {
    let r = ue(e, n, t.now), i = r.state === `done` ? e.reached : e.expected ?? e.plan
    if (B(i) < p) return
    let a = b(i), o = 0
    for (; w[o]?.some((e) => Math.abs(e - a) < 24);) o++
    ;(w[o] ??= []).push(a), C.push({ ...r, x: a, y: S + 10 + o * 24 })
  })
  let T = C.length ? S + 10 + (w.length - 1) * 24 + 10 : S
  C.length && (S = T + 14)
  let E = t.goals ?? [],
    D = new Set(E.map((e) => e.gate)),
    O = E.map((e) => ({ gate: e.gate, title: e.title, due: e.due, done: e.done, mine: [] })),
    k = { gate: ``, title: `Not on a goal`, mine: [] }
  for (let e of a) (e.gate && D.has(e.gate) ? O.find((t) => t.gate === e.gate) : k).mine.push(e)
  k.mine.length && O.push(k)
  let A = !t.types || t.types.length !== 1,
    j = [],
    M = { piece: null, plan: null, segments: [], ended: !1, expected: null, drift: null, due: null, tag: null, count: ``, full: null, sayLines: [] }
  for (let e of O) {
    if (!e.mine.length) continue
    j.length && (S += 6)
    let t = r.has(e.gate),
      i = e.mine.map((e) => J(e, n).e).filter((e) => e !== null),
      a = e.mine.filter((e) => !e.actual.end).length,
      o = i.length ? Math.max(...i) : null,
      c = e.due && o !== null ? Math.round((G(o) - G(B(e.due))) / I) : 0,
      l = `${e.title}: ${e.mine.length - a} of the ${e.mine.length} on this chart ended${
        o !== null && a
          ? `, expected to finish ${V(new Date(o).toISOString())}${
            e.due ? `, ${c === 0 ? `on the due date` : `${U(Math.abs(c))} ${c > 0 ? `after` : `before`} due`}` : ``
          }`
          : ``
      }.` + (e.done ? ` The goal: ${e.done}.` : ``),
      u = y(e.title, 28, null, 3),
      d = z(
        l.slice(e.title.length + 2).replace(/^./, (e) =>
          e.toUpperCase()),
        Math.max(12, Math.floor((s - 40) / ae)),
        5,
      ).lines,
      f = S + 14,
      p = 14 + u.lines.length * R + oe + d.length * oe + 4
    if (
      j.push({
        ...M,
        id: `g:${e.gate}`,
        kind: `goal`,
        level: 0,
        y: S,
        h: p,
        mid: f,
        textY: f + 5,
        ...u,
        sayLines: d,
        title: e.title,
        foldable: !0,
        folded: t,
        count: `${e.mine.length} item${e.mine.length === 1 ? `` : `s`}: ${le(e.mine)}`,
        due: e.due ? b(e.due) : null,
        short: e.due ? `due ${V(e.due)}` : `no due date`,
        tone: c > 0 && a ? `late` : `ok`,
        says: l,
      }),
        S += p,
        t
    ) continue
    let m = e.mine.filter((e) => e.planned || e.actual.start || e.expected), h = e.mine.filter((e) => !m.includes(e))
    m.sort((e, t) => (J(e, n).s ?? 0) - (J(t, n).s ?? 0) || e.piece.title.localeCompare(t.piece.title))
    for (let e of m) {
      let t = A ? q(e.piece.type) : null,
        r = y(e.piece.title, 26, t, 4),
        i = 30 + (r.lines.length - 1) * R,
        a = S + i / 2,
        o = e.planned?.first ?? e.planned,
        s = o ? { x0: b(o.start), x1: Math.max(b(o.start) + 8, b(o.end)) } : null,
        c = e.actual.segments.map((e) => ({ kind: e.kind, x0: b(e.from), x1: Math.max(b(e.from) + 3, _(e.to ? B(e.to) : n)) })),
        l = !e.actual.end && e.expected && B(e.expected.end) > n
          ? { x0: e.actual.start ? _(n) : _(Math.max(n, B(e.expected.start))), x1: b(e.expected.end) }
          : null,
        u = e.actual.end ?? e.expected?.end,
        d = e.drift?.end === void 0 ? 0 : H(e.drift.end),
        f = e.planned && u && d ? { x0: Math.min(b(e.planned.end), b(u)), x1: Math.max(b(e.planned.end), b(u)), late: d > 0 } : null,
        p = de(e, n)
      j.push({
        ...M,
        id: e.piece.ref,
        kind: `piece`,
        level: 1,
        y: S,
        h: i,
        mid: a,
        title: e.piece.title,
        ...r,
        textY: a + 5 - (r.lines.length - 1) * (R / 2),
        tag: t,
        foldable: !1,
        folded: !1,
        piece: e,
        plan: s,
        segments: c,
        ended: !!e.actual.end,
        expected: l,
        drift: f,
        ...p,
      }), S += i
    }
    if (h.length) {
      let t = `u:${e.gate}`, n = r.has(t), i = `Unscheduled (${h.length})`
      if (
        j.push({
          ...M,
          id: t,
          kind: `lane`,
          level: 1,
          y: S,
          h: 30,
          mid: S + 15,
          textY: S + 20,
          lines: [i],
          title: i,
          foldable: !0,
          folded: n,
          short: `no date yet`,
          tone: `ok`,
          says: `No date yet: ${le(h)}.`,
        }),
          S += 30,
          !n
      ) {
        for (let e of h) {
          let t = A ? q(e.piece.type) : null, n = y(e.piece.title, 40, t, 4), r = 30 + (n.lines.length - 1) * R
          j.push({
            ...M,
            id: e.piece.ref,
            kind: `nodate`,
            level: 2,
            y: S,
            h: r,
            mid: S + r / 2,
            textY: S + r / 2 + 5 - (n.lines.length - 1) * (R / 2),
            ...n,
            title: e.piece.title,
            tag: t,
            foldable: !1,
            folded: !1,
            piece: e,
            short: `no date yet`,
            tone: `ok`,
            says: `Open, no date yet.`,
          }), S += r
        }
      }
    }
  }
  let N = new Map(j.filter((e) => e.kind === `piece`).map((e) => [e.id, e])), P = []
  for (let t of N.values()) {
    for (let r of t.piece.waitsOn) {
      let i = N.get(r)
      if (!i) continue
      let a = J(i.piece, n).e, o = J(t.piece, n).s
      if (a === null || o === null) continue
      let s = e.overlaps.find((e) => e.kind === `dependency` && e.piece === t.id && e.waitsOn === i.id),
        c = s !== void 0 || o < a,
        l = _(a),
        u = _(o),
        d = c ? `M${l} ${i.mid} h3 V${t.mid + (t.mid > i.mid ? -9 : 9)}` : `M${l} ${i.mid} h3 V${t.mid} H${u - 2}`
      P.push({
        from: i.id,
        to: t.id,
        path: d,
        bad: c,
        overlap: c ? { x: u, y: t.mid - 7, w: Math.max(3, l + 3 - u) } : null,
        says: s?.kind === `dependency` ? s.says : `${t.title} waits for ${i.title}${c ? `: it starts before that one ends` : ``}.`,
      })
    }
  }
  let F = null
  if (t.histogram && e.histogram.length) {
    S += 16
    let t = S + 64,
      r = e.capacity,
      i = e.histogram.filter((e) => B(e.day) >= p && B(e.day) < m),
      a = 52 / Math.max(r + 2, ...i.map((e) => e.demand)),
      o = i.map((e) => {
        let t = _(B(e.day)), n = _(B(e.day) + I)
        return {
          x: t,
          w: Math.max(.5, n - t - .4),
          ok: Math.min(e.demand, r) * a,
          over: Math.max(0, e.demand - r) * a,
          day: e,
          says: `${V(e.day)}: ${e.demand} in progress${e.overAllocated ? `, over-allocated` : ``}`,
        }
      }),
      s = i.reduce((e, t) => B(t.day) + I > n && (!e || t.demand > e.demand) ? t : e, null),
      c = !!s && s.overAllocated
    F = {
      y: S,
      h: 64,
      base: t,
      capY: t - r * a,
      bars: o,
      capacity: r,
      over: c,
      peak: c ? `up to ${s.demand} at once` : `within capacity`,
      peakDetail: c ? `on ${V(s.day)}, ${s.demand - r} over-allocated` : ``,
    }, S += 68
  }
  let ee = [null, ...new Set(i.map((e) => e.piece.type))].map((e) => ({
    type: e,
    label: e === null ? `All items` : (K[e]?.[1] ?? e).replace(/^./, (e) => e.toUpperCase()),
    n: e === null ? i.length : i.filter((t) => t.piece.type === e).length,
  }))
  return {
    width: v,
    height: S + 6,
    left: s,
    right: c,
    top: 42,
    label: t.label ?? `Gantt: planned, actual and expected, with drift and overlaps`,
    axis: g,
    axisY: 30,
    now: { x: _(n), label: V(t.now) },
    pins: C,
    bandBottom: T,
    rows: j,
    links: P,
    histogram: F,
    types: ee,
  }
}
var pe = class {
    #e = r(null)
    get opened() {
      return e(this.#e)
    }
    set opened(e) {
      t(this.#e, e)
    }
    #t = r(null)
    get picked() {
      return e(this.#t)
    }
    set picked(e) {
      t(this.#t, e)
    }
    #n = r(new Set())
    get folded() {
      return e(this.#n)
    }
    set folded(e) {
      t(this.#n, e)
    }
    #r = r(null)
    get type() {
      return e(this.#r)
    }
    set type(e) {
      t(this.#r, e)
    }
  },
  me = class {
    #e = new pe()
    zoom = new O()
    #t
    #n = null
    #r = null
    constructor(e = {}) {
      this.#e.folded = new Set(e.folded ?? []),
        this.#e.type = e.type ?? null,
        this.#t = new ne({}, {
          restore: () => this.#n !== null && this.#r?.focusPin(this.#n),
          band: () => this.#r?.focusBand(),
          scroll: () => this.#r?.scrollToPicked(),
        })
    }
    connect(e) {
      this.#r = e
    }
    get opened() {
      return this.#e.opened
    }
    get picked() {
      return this.#e.picked
    }
    get folded() {
      return this.#e.folded
    }
    get type() {
      return this.#e.type
    }
    get chartEnabled() {
      return !this.#t.view.modal
    }
    draw(e, t) {
      return fe(e, { ...t, types: t.types ?? (this.#e.type ? [this.#e.type] : null), folded: this.#e.folded, span: this.zoom.span })
    }
    openPin(e) {
      return this.#t.pin() ? (this.#e.opened = e, this.#n = e.id, !0) : !1
    }
    closePin() {
      return this.#t.close() ? (this.#e.opened = null, !0) : !1
    }
    pick(e) {
      let t = this.#e.picked === e
      return this.#t.pick(t) ? (this.#e.picked = t ? null : e, !0) : !1
    }
    reload(e, t) {
      let n = this.#e.opened, r = n === null || t.some((e) => e.id === n.id), i = this.#e.picked, a = i === null || e.pieces.some((e) => e.piece.ref === i)
      this.#t.reload(r, a) &&
        (this.#t.view.modal ? this.#e.opened = t.find((e) => e.id === n?.id) ?? null : this.#e.opened = null, this.#t.view.picked || (this.#e.picked = null))
    }
    fold(e) {
      if (!this.chartEnabled) return
      let t = new Set(this.#e.folded)
      t.delete(e) || t.add(e), this.#e.folded = t
    }
    foldAll(e) {
      if (!this.chartEnabled) return
      let t = e.every((e) => this.#e.folded.has(e))
      this.#e.folded = t ? new Set([...this.#e.folded].filter((t) => !e.includes(t))) : new Set([...this.#e.folded, ...e])
    }
    show(e) {
      this.chartEnabled && (this.#e.type = e)
    }
  },
  Y = [`feature`, `features`],
  he = [`waits for you`, `in progress`, `planned`, `requested`, `shipped`, `withdrawn`],
  ge = new Set([`active`, `stalled`, `paused`, `landed`]),
  _e = (e, t) => e.schedule?.pieces.find((e) => e.piece.ref === t) ?? null
function X(e, t, n) {
  if (!e.open) return e.status === `withdrawn` ? `withdrawn` : `shipped`
  if (n.has(e.ref)) return `waits for you`
  let r = _e(t, e.ref)
  return r && ge.has(r.actual.state) ? `in progress` : e.status === `planned` ? `planned` : `requested`
}
var ve = (e, t, n) => {
  let r = X(e, t, n)
  return r === `planned` || r === `requested`
}
function Z(e) {
  let t = c(e.waiting), n = []
  for (let r of e.items.items) {
    let e = t.get(r.ref)
    if (!e || !r.open) continue
    let i = r.proofs.find((e) => e.status !== `passed`) ?? r.proofs[0] ?? null,
      a = e.proofDue ? `${r.fixedOn ? `An agent finished it on ${h(r.fixedOn)}. ` : ``}It counts as shipped only once you have checked it yourself.` : e.why
    n.push({ ref: r.ref, title: r.title, why: a, proof: i ? { ref: i.ref, title: i.title } : null })
  }
  return n.sort((e, n) => Number(t.get(e.ref).proofDue) - Number(t.get(n.ref).proofDue))
}
function ye(e, t) {
  let n = e.items.items,
    r = c(e.waiting),
    a = b(t),
    o = u(t, -30),
    s = n.filter((e) => e.open),
    l = s.filter((e) => r.has(e.ref)),
    d = s.filter((t) => X(t, e, r) === `in progress`),
    p = n.filter((e) => !e.open && e.status !== `withdrawn` && (e.closedOn ?? ``) > o)
  return [{
    id: `open`,
    label: `Open features`,
    value: g(s.length, Y),
    note: `${s.filter((e) => e.gate).length} on a goal`,
    series: a.map((e) => n.filter((t) => f(t, e)).length),
    warn: !1,
    items: s,
  }, {
    id: `waits`,
    label: `Waits for you`,
    value: g(l.length, Y),
    note: m(l.length, r.size, `fixed, your proof is due`),
    series: a.map((e) => l.filter((t) => (t.fixedOn ?? t.created ?? ``) <= e).length),
    warn: l.length > 0,
    items: l,
  }, {
    id: `progress`,
    label: `In progress`,
    value: g(d.length, Y),
    note: `work has started`,
    series: a.map((t) =>
      (e.schedule?.pieces ?? []).filter((e) =>
        e.piece.type === `features` && e.actual.start && e.actual.start.slice(0, 10) <= t && (!e.actual.end || e.actual.end.slice(0, 10) > t)
      ).length
    ),
    warn: !1,
    items: d,
  }, {
    id: `shipped`,
    label: `Shipped this month`,
    value: g(p.length, Y),
    note: `in the last 30 days`,
    series: a.map((e) => n.filter((t) => t.closedOn === e).length),
    warn: !1,
    items: p,
  }].map((e) => ({ ...e, spark: i(e.series) }))
}
function be(e, t, n, r) {
  let i = ye(e, r).find((e) => e.id === t), a = c(e.waiting), o = i.items.filter((t) => ve(t, e, a))
  return { title: i.label, items: n === `all` ? [...i.items] : o, all: i.items.length, notStarted: o.length }
}
function xe(e, t, n) {
  let r = c(e.waiting),
    i = new Map(Z(e).map((e) => [e.ref, e])),
    a = { label: `Progress`, get: (t) => X(t, e, r), order: he, name: l },
    o = { label: `Title`, get: (e) => e.title },
    s = (e, t) =>
      t === `waits for you`
        ? i.get(e.ref)?.why ?? `Waits for you.`
        : t === `in progress`
        ? `Work has started.`
        : t === `planned`
        ? `Agreed and scheduled.`
        : t === `requested`
        ? `Asked for; no code yet.`
        : t === `shipped`
        ? `On the trunk, with its documentation.`
        : `Withdrawn.`
  return _(t, a, o, (t) => {
    let i = X(t, e, r)
    return {
      ref: t.ref,
      label: `Feature · ${i}`,
      title: t.title,
      line: s(t, i),
      warn: i === `waits for you`,
      chip: null,
      when: !t.open && t.closedOn ? `shipped ${h(t.closedOn)}` : t.created ? `requested ${E(t.created, n)}` : ``,
    }
  })
}
function Se(e, t) {
  let n = new Set(t.map((e) => e.ref))
  return {
    ...e,
    pieces: e.pieces.filter((e) => n.has(e.piece.ref)),
    overlaps: e.overlaps.filter((e) => e.kind !== `dependency` || n.has(e.piece) && n.has(e.waitsOn)),
  }
}
function Ce(e) {
  let t = (e ?? []).filter((t) => w(t, e ?? []))
  return {
    goals: t.map((e) => ({ gate: e.gate, title: e.title, ...e.due ? { due: e.due } : {}, done: T(e) })),
    pins: t.filter((e) => e.due).map((e) => ({
      id: e.gate,
      kind: `gate`,
      title: e.title,
      ...e.version ? { short: e.version } : {},
      plan: e.due,
      ...e.finished ? { reached: e.due } : { expected: e.due },
    })),
  }
}
function Q(e, t) {
  let n = _e(e, t)
  return n?.actual.end?.slice(0, 10) ?? n?.expected?.end?.slice(0, 10) ?? n?.planned?.end?.slice(0, 10) ?? null
}
function $(e, t, n = null, r = ``) {
  let i = c(e.waiting),
    o = new Map(Z(e).map((e) => [e.ref, e.why])),
    s = (t) => !n || [t.created, t.fixedOn, t.closedOn, Q(e, t.ref)].some((e) => e && v(e, n)),
    d = e.items.items.filter((e) => s(e) || e.open && i.has(e.ref)),
    f = u(t, -30),
    p = (t) => d.filter((n) => X(n, e, i) === t),
    m = (t) => [...t].sort((t, n) => (Q(e, t.ref) ?? `9999`).localeCompare(Q(e, n.ref) ?? `9999`) || t.title.localeCompare(n.title)),
    h = (e) => e.lifecycle === `fixed` || e.lifecycle === `resolved`,
    g = m(p(`in progress`).filter((e) => !h(e))),
    _ = m([...p(`in progress`), ...p(`planned`), ...p(`requested`)].filter(h)),
    y = m(p(`planned`).filter((e) => !h(e))),
    b = p(`requested`).filter((e) => !h(e)).sort((e, t) => (t.created ?? ``).localeCompare(e.created ?? ``)),
    x = p(`shipped`).filter((e) => n || (e.closedOn ?? ``) > f).sort((e, t) => (t.closedOn ?? ``).localeCompare(e.closedOn ?? ``)),
    S = d.filter((e) => e.open && i.has(e.ref)),
    C = (n) => {
      let r = Q(e, n.ref)
      return r ? (r < t ? `was due ` : `done `) + (r === t ? `today` : `${r > t ? `by ` : ``}${a(r, t)}`) : ``
    },
    w = (e, n) =>
      n === `waits for you`
        ? o.get(e.ref) ?? i.get(e.ref).why
        : h(e)
        ? `Built${e.fixedOn ? ` ${a(e.fixedOn, t)}` : ``}; its check has not passed yet.`
        : n === `in progress`
        ? `Being built now.`
        : n === `planned`
        ? `Agreed; work has not started.`
        : n === `requested`
        ? `Asked for; not agreed yet.`
        : `Finished ${e.closedOn ? a(e.closedOn, t) : ``}.`.replace(` .`, `.`),
    T = (n, r) => {
      let i = [
        n.gate ? e.gates?.find((e) => e.gate === n.gate)?.title ?? l(n.gate.replace(/-/g, ` `)) : ``,
        r === `shipped` || h(n) ? `` : r === `requested` && n.created ? `asked ${a(n.created, t)}` : C(n),
      ]
      return l(i.filter(Boolean).join(` · `))
    },
    E = (t) => {
      let n = X(t, e, i)
      return {
        ref: t.ref,
        kicker: T(t, n),
        title: t.title,
        line: w(t, n),
        action: i.has(t.ref) ? i.get(t.ref).action : null,
        proof: i.get(t.ref)?.proof ?? null,
      }
    },
    D = [
      [`you`, `Needs you`, `you`, S],
      [`building`, `Being built`, `plain`, g],
      [`landing`, `Built and waiting to land`, `plain`, _],
      [`next`, `Up next`, `plain`, y],
      [`asked`, `Asked for`, `plain`, b],
      [`finished`, n ? `Finished, ${r}` : `Finished in the last 30 days`, `fine`, x],
    ].filter(([, , , e]) => e.length).map(([e, t, n, r]) => ({
      key: e,
      title: t,
      tone: n,
      entries: r.map(E),
      folds: e === `finished`,
      folded: `Show the ${r.length} finished`,
    })),
    O = g.map((t) => Q(e, t.ref)).find((e) => !!e && e >= t),
    k = [[y.length, `up next`], [b.length, `asked for`], [x.length, `finished in the last 30 days`]].filter(([e]) => e).map(([e, t]) => `${e} ${t}`),
    A = k.length ? `${l(k.join(`, `).replace(/, ([^,]*)$/, ` and $1`))}.` : ``,
    j = `${
      g.length ? O ? `The next is expected done ${O === t ? `today` : `by ${a(O, t)}`}.` : `No end date is forecast yet.` : `Nothing is being built right now.`
    } ${A}`.trim()
  return {
    lead: { head: `In progress`, when: `this month`, tone: `plain`, number: String(g.length), unit: `being built`, status: ``, says: j, icon: `box` },
    groups: D,
    calm: d.filter((e) => e.open).length ? null : n ? `Nothing was asked for, built or due in ${r}.` : `Nothing is being built or asked for.`,
  }
}
function we(e, t) {
  if (t) return `As they were at the point picked on the map; Now, on the map, shows them as they stand today.`
  if (!e) return null
  let n = e.head && e.head !== e.trunk ? e.head.replace(/^(line|worker)\//, ``) : null
  return n ? `Counted on the line of work ${n} only: work not landed there yet is left out.` : null
}
var Te = class {
    #e = r(`open`)
    get card() {
      return e(this.#e)
    }
    set card(e) {
      t(this.#e, e)
    }
    #t = r(`all`)
    get filter() {
      return e(this.#t)
    }
    set filter(e) {
      t(this.#t, e)
    }
  },
  Ee = class {
    #e = new Te()
    #t
    #n
    #r
    gantt = new me({ folded: [`u:`] })
    constructor(e) {
      this.#n = e, this.#t = new S((t) => e.read(e.moment(), t)), this.#r = new F(`features`, e.keep ?? !1)
    }
    get card() {
      return this.#e.card
    }
    get filter() {
      return this.#e.filter
    }
    get folded() {
      return this.#r.turned
    }
    #i = n(() => {
      let e = this.#t.view.data
      return e ? be(e, this.#e.card, this.#e.filter, this.#n.today()) : null
    })
    #a = n(() => {
      let e = this.#n, t = e.time?.() ?? null, n = this.#t.view.data
      return ee(
        `features`,
        n ? $(n, e.today(), t?.window ?? null, t?.says ?? ``) : null,
        n ? $(n, e.today()) : null,
        n?.items.items ?? [],
        e.choice?.() ?? {},
        new Map((n?.gates ?? []).map((e) => [e.gate, e.title])),
      )
    })
    get view() {
      let t = this.#t.view, n = this, r = this.#n, i = () => e(n.#i), a = () => e(n.#a)
      return {
        get phase() {
          return t.phase
        },
        get error() {
          return t.error
        },
        get where() {
          return r.where?.() ?? null
        },
        get cards() {
          return t.data ? ye(t.data, r.today()) : []
        },
        get waiting() {
          return t.data ? Z(t.data) : []
        },
        get shown() {
          return i()
        },
        get groups() {
          let e = i()
          return t.data && e ? xe(t.data, e.items, r.today()) : []
        },
        get schedule() {
          let e = i()
          return t.data?.schedule && e ? Se(t.data.schedule, e.items) : null
        },
        get goals() {
          return Ce(t.data?.gates ?? null).goals
        },
        get pins() {
          return Ce(t.data?.gates ?? null).pins
        },
        get now() {
          return r.now()
        },
        get clean() {
          return a().clean
        },
        get filter() {
          return a().source
        },
        get rows() {
          let e = a().clean, i = t.data
          return !e || !i ? [] : p(e.groups, (e) => n.feature(e), { today: r.today(), gates: o(i.gates), holders: D(i.claims) })
        },
        get nothing() {
          let e = (a().clean?.groups ?? []).filter((e) => !e.entries.length).map((e) => e.title.replace(/,.*$/, ``))
          return e.length ? `Nothing in ${e.length > 1 ? `${e.slice(0, -1).join(`, `)} or ${e.at(-1)}` : e[0]}.` : ``
        },
        get dateLine() {
          return r.moment() ? `As it was on ${d(r.today())}` : d(r.today())
        },
        get openSchedule() {
          return t.data?.schedule ? Se(t.data.schedule, t.data.items.items.filter((e) => e.open)) : null
        },
      }
    }
    get stations() {
      let e = this
      return {
        get moments() {
          let t = e.#t.view.data
          return t ? P(t.items.items, t.schedule) : null
        },
        reveal: (t) => N(e.view.clean?.groups, (t) => e.shows(t), (t) => e.toggle(t), t.ref),
      }
    }
    feature(e) {
      return this.#t.view.data?.items.items.find((t) => t.ref === e) ?? null
    }
    pick(e) {
      this.#e.card = e
    }
    show(e) {
      this.#e.filter = e
    }
    shows(e) {
      return this.#r.shows(e)
    }
    toggle(e) {
      this.fold(e)
    }
    fold(e) {
      this.#r.toggle(e)
    }
    reload() {
      return this.#t.reload()
    }
  },
  De = (e) => e instanceof Error ? e.message : String(e)
function Oe(e) {
  let t = (t, n) => e.call(`data`, { view: t, ...n }).then((e) => e, () => null)
  return new Ee({
    read: (n, r) => {
      let i = n ? { at: n } : {}
      C(r, `items`, { items: null, gates: null, schedule: null, tests: void 0, claims: void 0, waiting: void 0 }, {
        items: e.call(`data`, { view: `items`, query: { type: `features` }, ...i }),
        gates: t(`gates`, i).then((e) => e),
        schedule: t(`schedule`, i).then((e) => y(e)),
        tests: t(`test-runs`, i).then((e) => e),
        waiting: t(`waiting`, i).then((e) => e),
        claims: t(`claims`, {}).then((e) => e),
      }).then((e) => {
        r.shown(e)
      }, (e) => r.failed(De(e)))
    },
    moment: e.moment,
    today: () => s(e.metro, e.moment()),
    now: () => {
      let t = e.moment(), n = t ? e.metro.view.data?.commits?.[t] : void 0
      return new Date(n ? n.t * 1e3 : Date.now()).toISOString()
    },
    where: () => we(e.metro.view.data, e.moment()),
    time: () => e.time?.() ?? null,
    choice: () => e.choice?.() ?? {},
    keep: !0,
  })
}
function ke(e) {
  return {
    features: e.of(`FEATURES`, () => Oe({ call: e.call, metro: e.metro, moment: e.momentHash, time: e.time, choice: () => e.filters.view.choice(`features`) })),
  }
}
export { ke as make }
