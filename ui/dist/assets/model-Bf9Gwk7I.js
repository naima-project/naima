import { vn as e } from "./core-DG5PlLrL.js"
var t = 864e5,
  n = (e) => Math.min(1, Math.max(0, e)),
  r = (e) => {
    let t = n(e)
    return t * t * (3 - 2 * t)
  }
function i(e) {
  let n = (e.to - e.from) / t
  return n >= 60 ? `far` : n <= 11.5 ? `near` : `middle`
}
function a(e) {
  let n = (e.to - e.from) / t, i = r((13 - n) / 3), a = r((n - 50) / 15)
  return { near: i, far: a, middle: Math.max(0, 1 - i - a) }
}
var o = [{ id: `now`, label: `Now` }, { id: `month`, label: `Month` }, { id: `quarter`, label: `Quarter` }, { id: `all`, label: `All` }]
function s(e, n) {
  if (e === `all`) {
    let e = Math.max(t, (n.last - n.first) * .02)
    return { from: Math.min(n.first, n.now) - e, to: Math.max(n.last, n.now + 7 * t) + e }
  }
  let r = e === `month` ? 30 * t : e === `quarter` ? 90 * t : Math.min(30 * t, Math.max(7 * t, n.oldestOpen === null ? 0 : n.now - n.oldestOpen))
  return { from: n.now - r, to: n.now + r / 2 }
}
function c(e) {
  return { least: t, most: Math.max(30 * t, (Math.max(e.last, e.now) - Math.min(e.first, e.now)) * 2) }
}
function l(e, t, n, r) {
  let { least: i, most: a } = c(r), o = Math.min(a, Math.max(i, (e.to - e.from) * t)), s = n - (n - e.from) / Math.max(1, e.to - e.from) * o
  return d({ from: s, to: s + o }, r)
}
function u(e, t, n) {
  return d({ from: e.from + t, to: e.to + t }, n)
}
function d(e, t) {
  let n = e.to - e.from, r = Math.min(t.first, t.now) - n * .8, i = Math.max(t.last, t.now) + n * .8, a = Math.min(i - n, Math.max(r, e.from))
  return { from: a, to: a + n }
}
function f(e, t, n = t, r) {
  let i = Math.max(e.to - e.from, (n - t) * 1.3), a = (t + n) / 2, o = { from: a - i / 2, to: a + i / 2 }
  return r ? d(o, r) : o
}
var p = [
    { id: `goals`, label: `Goals` },
    { id: `lines`, label: `Lines` },
    { id: `items`, label: `Items` },
    { id: `decisions`, label: `Decisions` },
    { id: `checks`, label: `Checks` },
    { id: `meetings`, label: `Meetings` },
    { id: `workers`, label: `Workers` },
  ],
  m = [{ id: `moments`, label: `Moments` }, { id: `goals`, label: `Goals` }, { id: `lines`, label: `Lines of work` }, { id: `signals`, label: `Signals` }],
  h = (e) => new Date(e).toISOString().slice(0, 10),
  g = new Set(p.map((e) => e.id)),
  _ = new Set(m.map((e) => e.id))
function v(e) {
  let t = new URLSearchParams()
  return e.win && (t.set(`from`, h(e.win.from)), t.set(`to`, h(e.win.to))),
    e.off.length && t.set(`off`, [...e.off].sort().join(`,`)),
    e.folded.length && t.set(`fold`, [...e.folded].sort().join(`,`)),
    e.filter && t.set(e.filter.kind, e.filter.value),
    t.toString()
}
function y(e) {
  let t = new URLSearchParams(e),
    n = Date.parse(`${t.get(`from`) ?? ``}T00:00:00Z`),
    r = Date.parse(`${t.get(`to`) ?? ``}T00:00:00Z`),
    i = Number.isFinite(n) && Number.isFinite(r) && r > n ? { from: n, to: r } : null,
    a = (e, n) => (t.get(e) ?? ``).split(`,`).filter((e) => n.has(e)),
    o = [`goal`, `worker`, `kind`].find((e) => t.get(e))
  return { win: i, off: a(`off`, g), folded: a(`fold`, _), filter: o ? { kind: o, value: t.get(o) } : null }
}
var b = (e) => {
    let t = new Date(e)
    return Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), 1)
  },
  x = (e) => {
    let t = new Date(e)
    return Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 1)
  }
function ee(e, n, r, i) {
  let a = new Map()
  for (let o of e) {
    let e = n === `day` ? Math.floor(o.at / t) * t : b(o.at), s = n === `day` ? e + t : x(o.at)
    if (s < i.from || e > i.to) continue
    let c = `${r(o)}|${e}`, l = a.get(c)
    l ? l.members.push(o) : a.set(c, { from: e, to: s, members: [o] })
  }
  return [...a].map(([e, t]) => ({ key: e, at: (t.from + t.to) / 2, from: t.from, to: t.to, members: t.members })).sort((e, t) => e.at - t.at)
}
function S(e, t, n) {
  let r = e.map((e) => ({ e, x: t(e) })).sort((e, t) => e.x - t.x), i = []
  for (let e of r) {
    let t = i.at(-1)
    t && e.x - t.xs.at(-1) < n ? (t.xs.push(e.x), t.members.push(e.e)) : i.push({ xs: [e.x], members: [e.e] })
  }
  return i.map((e) => ({ x: e.xs.reduce((e, t) => e + t, 0) / e.xs.length, members: e.members }))
}
function C(e, n, r = 5 * t, i = 2) {
  let a = [...e].filter((e) => e < n).sort((e, t) => e - t), o = []
  for (let e = 1; e < a.length; e++) {
    if (a[e] - a[e - 1] < r) continue
    let t = a[e - 1], n = a[e], s = o.at(-1), c = s ? a.filter((e) => e >= s.to && e <= t).length : 1 / 0
    s && c <= i && t - s.to <= 864e5 ? o[o.length - 1] = { from: s.from, to: n, commits: s.commits + c } : o.push({ from: t, to: n, commits: 0 })
  }
  let s = t / 4
  return o.map((e) => ({ from: e.from + s, to: e.to - s, days: Math.round((e.to - e.from) / t), commits: e.commits }))
}
function w(e, n = t, r = []) {
  let i = new Map(), a = []
  for (let t of r) e.some((e) => e.id === t) && (i.set(t, a.length), a.push(1 / 0))
  for (let t of [...e].filter((e) => !i.has(e.id)).sort((e, t) => e.from - t.from || e.id.localeCompare(t.id))) {
    let e = a.findIndex((e) => e + n <= t.from)
    e < 0 ? e = a.push(t.to) - 1 : a[e] = t.to, i.set(t.id, e)
  }
  return i
}
var T = { deadline: 5, release: 5, goal: 4, checkpoint: 3, line: 3, meeting: 2, item: 1 }, E = (e, t, n) => e.x0 < t.x1 + n && t.x0 < e.x1 + n
function D(e, t = [], n = 4) {
  let r = [...e].sort((e, t) => Number(!!t.pinned) - Number(!!e.pinned) || t.importance - e.importance || e.x0 - t.x0 || e.id.localeCompare(t.id)),
    i = new Map(),
    a = new Map(),
    o = [],
    s = (e, r) => (e.pinned || !t.some((t) => t.row === r && E(e, t, 0))) && !(i.get(r) ?? []).some((t) => E(e, t, n))
  for (let e of r) {
    let t = typeof e.row == `number` ? [e.row] : e.row, n = t.find((t) => s(e, t)) ?? (e.pinned ? t[0] : void 0)
    n === void 0 ? o.push(e.id) : (i.set(n, [...i.get(n) ?? [], e]), a.set(e.id, n))
  }
  return { shown: new Set(a.keys()), dropped: o, rowOf: a }
}
var O = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
  k = (e) => {
    let t = new Date(e)
    return `${t.getUTCDate()} ${O[t.getUTCMonth()]}`
  },
  te = (e) => {
    let t = new Date(e)
    return `${O[t.getUTCMonth()]} ${t.getUTCFullYear()}`
  },
  A = (e) => new Date(e).toISOString().slice(0, 10),
  ne = (e, t = 44) => e.length > t ? `${e.slice(0, t - 1).replace(/\s+\S*$/, ``)}…` : e,
  j = (e, t, n = `${t}s`) => `${e} ${e === 1 ? t : n}`,
  M = 7
function re(e) {
  if (e.kind === `trunk`) return `Trunk`
  let t = e.name.replace(/^(worker|line|sync)\//, ``)
  return e.kind === `line` ? `Line ${t}` : t
}
function N(e, t) {
  if (!e) return { routes: [], times: [], first: t, trunk: null }
  let n = (t) => {
      let n = t ? e.commits[t] : void 0
      return n ? n.t * 1e3 : null
    },
    r = 0,
    i = [],
    a = [...e.routes].sort((e, t) => e.kind === `trunk` ? -1 : t.kind === `trunk` ? 1 : e.kind === `line` ? -1 : +(t.kind === `line`))
  for (let o of a) {
    let a = o.commits.flatMap((t) => {
        let n = e.commits[t]
        return n ? [{ hash: t, at: n.t * 1e3, subject: n.subject }] : []
      }).sort((e, t) => e.at - t.at),
      s = n(o.fork),
      c = n(o.land),
      l = a[0]?.at ?? s ?? t,
      u = a.at(-1)?.at ?? l
    i.push({
      route: o,
      name: re(o),
      paint: o.kind === `trunk` ? `var(--color-text-muted)` : `var(--color-line-${r++ % M + 1})`,
      commits: a,
      start: Math.min(l, s ?? l),
      tip: u,
      land: o.kind === `trunk` ? null : c,
      open: o.kind !== `trunk` && c === null,
    })
  }
  let o = i.flatMap((e) => e.commits.map((e) => e.at)).sort((e, t) => e - t)
  return { routes: i, times: o, first: o[0] ?? t, trunk: e.trunk }
}
var P = { head: 24, axis: 22, momentRow: 15, gap: 6, folded: 24, signals: 30, minRow: 24, maxRow: 34, compactRow: 9, hit: 24 }
function ie(e, t, n) {
  let r = e.compact ? [`moments`, `goals`, `lines`] : [`moments`, `goals`, `lines`, `signals`],
    i = (t) => e.folded.has(t) && !e.compact,
    a = e.compact ? P.momentRow + 4 : P.momentRow * 2 + 8,
    o = P.axis + r.reduce((t, n) => t + (i(n) ? Math.max(P.folded, e.rowMin ?? 0) : n === `moments` ? a : n === `signals` ? P.signals : ae(e)) + P.gap, 0),
    s = (i(`goals`) ? 0 : t) + (i(`lines`) ? 0 : n),
    c = Math.max(0, e.height - o),
    l = e.compact
      ? Math.max(e.rowMin ?? 0, I(e) ? 3 : P.compactRow, Math.min(P.minRow, c / Math.max(1, s)))
      : Math.max(e.rowMin ?? P.minRow, Math.min(Math.max(P.maxRow, e.rowMin ?? 0), c / Math.max(1, s))),
    u = P.axis
  return {
    boxes: r.map((r) => {
      let o = i(r) ? Math.max(P.folded, e.rowMin ?? 0) : r === `moments` ? a : r === `signals` ? P.signals : ae(e) + (r === `goals` ? t : n) * l,
        s = { id: r, label: L[r], y: u, h: Math.max(o, e.compact ? 0 : Math.max(P.folded, e.rowMin ?? 0)), folded: i(r) }
      return u += s.h + P.gap, s
    }),
    rowH: l,
    height: u,
  }
}
var F = (e) => 100 + Math.round(e),
  I = (e) => e.compact && e.height < 200,
  ae = (e) => I(e) ? 0 : e.compact ? P.head : Math.max(P.head, e.rowMin ?? 0),
  L = { moments: `Moments`, goals: `Goals`, lines: `Lines of work`, signals: `Signals` }
function oe(e) {
  let { from: n, to: r } = e.range,
    i = e.width / Math.max(1, (r - n) / t),
    a = [{ days: 1 }, { days: 2 }, { days: 7 }, { days: 14 }, { days: 30, month: 1 }, { days: 91, month: 3 }, { days: 182, month: 6 }],
    o = a.find((e) => e.days * i >= 64) ?? a.at(-1),
    s = []
  if (o.month) {
    let t = new Date(n), i = Date.UTC(t.getUTCFullYear(), t.getUTCMonth() - t.getUTCMonth() % o.month, 1)
    for (; i <= r;) {
      if (i >= n) {
        let t = new Date(i).getUTCMonth()
        s.push({ x: e.x(i), label: t === 0 ? String(new Date(i).getUTCFullYear()) : O[t], major: t === 0 })
      }
      let t = new Date(i)
      i = Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + o.month, 1)
    }
    return s
  }
  let c = Math.ceil(n / t) * t
  if (o.days >= 7) { for (; new Date(c).getUTCDay() !== 1;) c += t }
  for (; c <= r; c += o.days * t) {
    let t = new Date(c).getUTCDate() <= o.days
    s.push({ x: e.x(c), label: t ? `${k(c)}` : String(new Date(c).getUTCDate()), major: t })
  }
  return s
}
var R = (e, t = 12) => e.length * t * .56 + 6
function z(e, t) {
  return e ? e.kind === `goal` ? t.gate !== e.value : e.kind === `worker` ? t.route !== e.value : t.kind !== e.value : !1
}
function B(n, r) {
  let { now: o, index: s, goals: c } = n,
    l = r.win,
    u = l.to - l.from,
    d = i(l),
    f = a(l),
    p = (e) => e === `all` || f[e] > .001,
    m = (e) => !r.off.has(e),
    h = n.quiet.filter((e) => e.to > l.from && e.from < l.to && e.to - e.from < u * .6),
    g = e(l, r.width, h.map((e) => ({ ...e })), 0),
    _ = (e) => g.x(e),
    v = (e, t = 0) => e >= l.from - t && e <= l.to + t,
    y = m(`goals`) ? [...c?.lines ?? []].sort((e, t) => Number(e.done) - Number(t.done)) : [],
    b = m(`lines`) ? s.routes : [],
    x = w(b.map((e) => ({ id: e.route.name, from: e.start, to: e.land ?? (e.open ? Math.max(o, e.tip) : e.tip) })), t / 2, s.trunk ? [s.trunk] : []),
    C = b.length ? Math.max(...x.values()) + 1 : 0,
    E = y.length,
    O = ie(r, E, C),
    M = (e) => O.boxes.find((t) => t.id === e),
    N = O.rowH,
    I = ae(r),
    L = [],
    B = [],
    H = [],
    U = [],
    W = [],
    le = [],
    G = { moments: [], goals: [], lines: [], signals: [] },
    K = (e) => r.focus === e,
    q = r.compact ? 2.5 : Math.min(5, Math.max(3, N * .22)),
    J = r.compact ? 2 : Math.min(5, Math.max(2, N * .18)),
    Y = M(`moments`),
    ue = []
  for (let e of n.moments) {
    let t = e.kind === `deadline` || e.kind === `release`
    if (!t && d === `far` || e.kind === `meeting` && !m(`meetings`) || e.kind === `checkpoint` && !m(`checks`) || !v(e.at)) continue
    let n = _(e.at), i = t ? `all` : `middle`
    if (ue.push({ id: e.id, x: n, kind: e.kind, future: e.at > o, level: i }), !Y || Y.folded) continue
    let a = e.at <= o, s = `moment:${e.id}`
    H.push({
      id: s,
      lane: `moments`,
      level: i,
      shape: e.kind === `meeting` ? `dot` : e.kind === `checkpoint` ? `square` : `diamond`,
      x: n,
      y: Y.y + Y.h - 5,
      r: 4,
      paint: e.kind === `meeting` || e.at > o ? `var(--color-accent)` : `var(--color-text-muted)`,
      says: `${e.says}${a ? `. Click to see the project as it was then` : e.opens ? `. Click to open it` : ``}`,
      opens: a ? { kind: `playhead`, at: e.at } : e.opens ? { kind: `item`, ref: e.opens } : null,
      dim: z(r.filter, { gate: e.opens ?? null, kind: `moment` }) && r.filter?.kind === `goal`,
      hot: K(s),
      label: e.label,
    })
    let c = R(e.label, 11), l = Math.max(0, Math.min(r.width - c, n - c / 2))
    W.push({ id: s, row: r.compact ? [0] : [0, 1], x0: l, x1: l + c, importance: T[e.kind] })
  }
  let X = M(`goals`)
  if (X && !X.folded) {
    y.forEach((e, i) => {
      let a = X.y + I + i * N + N / 2,
        o = `var(--color-line-${e.paint})`,
        s = z(r.filter, { gate: e.gate, kind: `goal` }) && r.filter?.kind !== `kind`,
        c = K(`goal:${e.gate}`)
      G.goals.push({
        id: `goal:${e.gate}`,
        y: X.y + I + i * N,
        h: N,
        name: e.title,
        paint: o,
        opens: { kind: `item`, ref: e.gate },
        says: e.says,
        done: e.done,
        dim: s,
      })
      let f = Math.max(e.end, n.forecasts.get(e.gate)?.p95 ?? 0)
      if (f < l.from - u || e.start > l.to + u) return
      e.pastTo > e.start &&
      L.push({
        id: `g:${e.gate}:past`,
        lane: `goals`,
        d: `M${_(e.start)} ${a}H${_(e.pastTo)}`,
        paint: o,
        width: J,
        style: `solid`,
        dim: s,
        hot: c,
        fade: e.done ? .7 : 1,
      }),
        e.dashedTo !== null && e.dashedTo > e.pastTo &&
        L.push({
          id: `g:${e.gate}:plan`,
          lane: `goals`,
          d: `M${_(e.pastTo)} ${a}H${_(e.dashedTo)}`,
          paint: o,
          width: Math.max(1.5, J - 1),
          style: `dash`,
          dim: s,
          hot: c,
          fade: e.noDate ? .55 : 1,
        })
      let p = n.forecasts.get(e.gate)
      if (!e.done && p) {
        let n = _(p.p50), r = _(Math.max(p.p95, p.p50 + t / 2)), i = Math.max(3, Math.min(N * .42, 12))
        B.push({
          id: `fc:${e.gate}`,
          d: `M${n} ${a - 1}L${r} ${a - i}L${r} ${a + i}L${n} ${a + 1}Z`,
          paint: o,
          dim: s,
          says: `${e.title}: done with even odds by ${k(p.p50)}, with 95 % by ${k(p.p95)}`,
        })
      } else {e.forecastTo !== null &&
          L.push({
            id: `g:${e.gate}:fc`,
            lane: `goals`,
            d: `M${_(Math.max(e.pastTo, e.dashedTo ?? e.pastTo))} ${a}H${_(e.forecastTo)}`,
            paint: o,
            width: J,
            style: `dots`,
            dim: s,
          })}
      if (
        H.push({
          id: `goal:${e.gate}`,
          lane: `goals`,
          level: `all`,
          shape: `dot`,
          x: _(Math.max(e.start, l.from)),
          y: a,
          r: r.compact ? 2 : 3.5,
          paint: o,
          says: `${e.says}. Click to open the goal`,
          opens: { kind: `item`, ref: e.gate },
          dim: s,
          hot: c,
        }), !r.compact
      ) {
        let t = e.label,
          n = R(t),
          o = _(Math.min(f, l.to)),
          c = _(e.start),
          u = o + 10 + n <= r.width && f <= l.to && f >= l.from ? o + 10 : c - 10 - n >= 0 && e.start >= l.from ? c - 10 - n : null,
          d = `glabel:${e.gate}`
        u !== null &&
          (U.push({ id: d, x: u, y: a + 4, text: t, anchor: `start`, kind: `goal`, level: `all`, dim: s }),
            W.push({ id: d, row: F(X.y + I + i * N + N / 2), x0: u, x1: u + n, importance: e.done ? T.goal - 1 : T.goal }))
      }
      if (!r.compact && d !== `far` && m(`goals`)) {
        for (let t of e.steps) {
          v(t.at) &&
            H.push({
              id: `step:${t.id}`,
              lane: `goals`,
              level: `middle`,
              shape: `station`,
              x: _(t.at),
              y: a,
              r: 3.5,
              paint: o,
              says: t.says,
              opens: { kind: `day`, day: A(t.at) },
              dim: s,
              hot: !1,
              state: t.closed ? `closed` : `open`,
            })
        }
      }
    })
    let e = new Map(y.map((e, t) => [e.gate, t]))
    for (let t of c?.marks ?? []) {
      if (t.gate === null || !e.has(t.gate) || !v(t.at) || t.kind === `meeting` || t.kind === `checkpoint` && (d === `far` || !m(`checks`))) continue
      let n = e.get(t.gate), i = y[n], a = X.y + I + n * N + N / 2, s = t.kind === `deadline` || t.kind === `finish`
      H.push({
        id: `mark:${t.id}`,
        lane: `goals`,
        level: s || t.kind === `milestone` ? `all` : `middle`,
        shape: t.kind === `checkpoint` ? `square` : `diamond`,
        x: _(t.at),
        y: a,
        r: s ? r.compact ? 3 : 5.5 : 4,
        paint: t.state === `late` || t.state === `failed` ? `var(--color-danger)` : `var(--color-line-${i.paint})`,
        says: t.says,
        opens: t.at <= o ? { kind: `day`, day: A(t.at) } : { kind: `item`, ref: t.gate },
        dim: z(r.filter, { gate: t.gate, kind: `goal` }) && r.filter?.kind === `goal`,
        hot: !1,
        state: t.kind === `finish` ? `filled` : t.state,
      })
    }
    if (m(`items`) && c) {
      let t = c.dots.filter((t) => e.has(t.gate) && v(t.at, 26784e5)),
        n = (e) => z(r.filter, { gate: e.gate, kind: e.kind }),
        i = (e, t) => ({
          kind: `list`,
          title: e,
          entries: t.map((e) => ({ label: e.title, sub: `${e.kind === `bug` ? `Bug` : `Feature`}, ${k(e.at)}`, opens: { kind: `item`, ref: e.ref } })),
        }),
        a = (t, r, a, o, s) => {
          let c = e.get(a.members[0].gate),
            u = y[c],
            d = a.members.length,
            f = o === `both` ? j(d, `feature or bug`, `features and bugs`) : j(d, o),
            p = _(Math.min(Math.max(a.at, l.from), l.to)),
            m = d === 1 ? a.members[0] : null
          H.push({
            id: t,
            lane: `goals`,
            level: r,
            shape: m ? m.kind === `bug` ? `ring` : `dot` : o === `bug` ? `ring` : `bubble`,
            x: o === `bug` && r === `middle` ? p + Math.min(9, N * .4) : p,
            y: X.y + I + c * N + N / 2,
            r: m ? q : Math.min(N * .48, 6 + Math.sqrt(d) * 1.6),
            paint: `var(--color-line-${u.paint})`,
            count: m ? void 0 : d,
            says: m ? m.says : `${f} landed on ${u.title} ${s}. Click to list them`,
            opens: m ? { kind: `item`, ref: m.ref } : i(`${f} on ${u.title}, ${s}`, a.members),
            dim: a.members.every(n),
            hot: a.members.some((e) => K(e.ref)),
            refs: a.members.map((e) => e.ref),
          })
        }
      if (p(`far`)) { for (let e of ee(t, `month`, (e) => e.gate, l)) a(`im:${e.key}`, `far`, e, `both`, `in ${te(e.from)}`) }
      if (p(`middle`)) { for (let e of se(ee(t, `day`, (e) => `${e.gate}|${e.kind}`, l), _, 20)) a(`id:${e.key}`, `middle`, e, e.members[0].kind, V(e)) }
      if (p(`near`)) {
        for (let [a, o] of e) {
          let e = y[o], s = t.filter((e) => e.gate === a && v(e.at))
          for (let t of S(s, (e) => _(e.at), 12)) {
            let s = t.members.length === 1 ? t.members[0] : null, c = `in:${a}:${t.members[0].ref}`
            if (
              H.push({
                id: c,
                lane: `goals`,
                level: `near`,
                shape: s ? s.kind === `bug` ? `ring` : `dot` : `bubble`,
                x: t.x,
                y: X.y + I + o * N + N / 2,
                r: s ? q : Math.min(N * .48, 6 + Math.sqrt(t.members.length) * 1.6),
                paint: `var(--color-line-${e.paint})`,
                count: s ? void 0 : t.members.length,
                says: s ? s.says : `${j(t.members.length, `feature or bug`, `features and bugs`)} landed on ${e.title} close together. Click to list them`,
                opens: s ? { kind: `item`, ref: s.ref } : i(`On ${e.title}`, t.members),
                dim: t.members.every(n),
                hot: t.members.some((e) => K(e.ref)),
                refs: t.members.map((e) => e.ref),
                label: s ? s.title : void 0,
              }), s && !r.compact
            ) {
              let e = ne(s.title), r = R(e, 11), i = `in:${a}:${s.ref}`
              U.push({ id: i, x: t.x + 8, y: X.y + I + o * N + N / 2 + (N >= 20 ? -4 : 4), text: e, anchor: `start`, kind: `item`, level: `near`, dim: n(s) }),
                W.push({ id: i, row: F(X.y + I + o * N + N / 2), x0: t.x + 8, x1: t.x + 8 + r, importance: T.item })
            }
          }
        }
      }
    }
  } else if (X) {
    for (let e of y) {
      G.goals.push({ id: `goal:${e.gate}`, y: X.y, h: 0, name: e.title, paint: `var(--color-line-${e.paint})`, opens: null, says: e.says, dim: !1 })
    }
  }
  let Z = M(`lines`)
  if (Z && !Z.folded) {
    let e = (e) => Z.y + I + e * N + N / 2
    for (let i of b) {
      let a = e(x.get(i.route.name) ?? 0),
        s = z(r.filter, { route: i.route.name, gate: i.route.gate ?? null, kind: `commit` }) && r.filter?.kind !== `goal`,
        c = i.route.kind === `trunk`,
        f = `rlabel:${i.route.name}`,
        m = e(x.get(i.route.base ?? ``) ?? 0),
        h = G.lines.find((e) => e.y === a - N / 2),
        g = ce(i, n.workers)
      if (
        h ? Object.assign(h, { name: `${h.name} · ${i.name}`, says: `${h.says}; ${g}` }) : G.lines.push({
          id: `route:${i.route.name}`,
          y: a - N / 2,
          h: N,
          name: i.name,
          paint: i.paint,
          opens: { kind: `commit`, hash: i.route.tip },
          says: g,
          dim: s,
        }), (i.land ?? i.tip) < l.from - u && !i.open && !c || i.start > l.to + u
      ) continue
      let b = d === `far` ? Math.max(1.5, J - 1.5) : J
      if (c) {
        L.push({
          id: `r:${i.route.name}`,
          lane: `lines`,
          d: `M${_(i.start)} ${a}H${_(Math.min(o, Math.max(i.tip, o)))}`,
          paint: i.paint,
          width: b + 1,
          style: `solid`,
          dim: s,
        })
      } else {
        let e = _(i.start), t = _(i.tip), n = Math.min(14, Math.max(4, (t - e) / 3))
        if (
          L.push({
            id: `r:${i.route.name}`,
            lane: `lines`,
            d: `M${e} ${m}C${e + n} ${m} ${e} ${a} ${e + n} ${a}H${Math.max(e + n, t)}`,
            paint: i.paint,
            width: b,
            style: `solid`,
            dim: s,
          }), i.land !== null
        ) {
          let r = _(i.land)
          L.push({
            id: `r:${i.route.name}:land`,
            lane: `lines`,
            d: `M${Math.max(e + n, t)} ${a}C${r} ${a} ${r - n} ${m} ${r} ${m}`,
            paint: i.paint,
            width: b,
            style: `solid`,
            dim: s,
          })
        } else {i.open && o > i.tip &&
            L.push({
              id: `r:${i.route.name}:open`,
              lane: `lines`,
              d: `M${t} ${a}H${_(o)}`,
              paint: i.paint,
              width: Math.max(1.5, b - 1),
              style: `dash`,
              dim: s,
            })}
      }
      let C = i.route.gate ? y.find((e) => e.gate === i.route.gate) : null, w = !!C && !C.done && C.end > o && (i.open || c)
      if (
        w && C &&
        L.push({
          id: `r:${i.route.name}:ahead`,
          lane: `lines`,
          d: `M${_(o)} ${a}H${_(C.end)}`,
          paint: i.paint,
          width: Math.max(1.5, b - 1),
          style: `dash`,
          dim: s,
        }), !r.compact
      ) {
        let e = R(i.name),
          t = _(Math.max(i.start, l.from)),
          n = _(Math.min(i.land ?? Math.max(i.tip, i.open ? o : i.tip), l.to)),
          u = !c && i.start >= l.from && t - 8 - e >= 0 ? t - 8 - e : !w && n + 8 + e <= r.width && (i.land ?? i.tip) <= l.to ? n + 8 : null
        u !== null &&
          (U.push({ id: f, x: u, y: a + 4, text: i.name, anchor: `start`, kind: `line`, level: `all`, dim: s }),
            W.push({ id: f, row: F(a), x0: u, x1: u + e, importance: c ? T.goal : T.line }))
      }
      let E = (e, t) => ({
          kind: `list`,
          title: e,
          entries: [...t].reverse().map((e) => ({
            label: e.subject,
            sub: `${k(e.at)} ${new Date(e.at).toISOString().slice(11, 16)}`,
            opens: { kind: `commit`, hash: e.hash },
          })),
        }),
        D = i.commits.filter((e) => v(e.at, t))
      if (D.length && !r.compact) {
        if (p(`middle`)) {
          for (let e of se(ee(D.map((e) => ({ ...e })), `day`, () => i.route.name, l), _, 20)) {
            let t = e.members.length
            H.push({
              id: `cd:${e.key}`,
              lane: `lines`,
              level: `middle`,
              shape: t === 1 ? `dot` : `bubble`,
              x: _(Math.min(Math.max(e.at, l.from), l.to)),
              y: a,
              r: t === 1 ? q : Math.min(N * .48, 5 + Math.sqrt(t) * 1.4),
              paint: i.paint,
              count: t === 1 ? void 0 : t,
              says: `${j(t, `commit`)} on ${i.name} ${V(e)}. Click to list them`,
              opens: E(`${j(t, `commit`)} on ${i.name} ${V(e)}`, e.members),
              dim: s,
              hot: e.members.some((e) => K(`commit:${e.hash}`)),
            })
          }
        }
        if (p(`near`)) {
          for (let e of S(D.filter((e) => v(e.at)), (e) => _(e.at), 10)) {
            let t = e.members.length === 1 ? e.members[0] : null, n = `c:${e.members[0].hash}`
            if (
              H.push({
                id: n,
                lane: `lines`,
                level: `near`,
                shape: t ? `dot` : `bubble`,
                x: e.x,
                y: a,
                r: t ? Math.max(2.5, q - .5) : Math.min(N * .48, 5 + Math.sqrt(e.members.length) * 1.4),
                paint: i.paint,
                count: t ? void 0 : e.members.length,
                says: t
                  ? `${t.subject} (${i.name}, ${k(t.at)} ${new Date(t.at).toISOString().slice(11, 16)}). Click to see the project at this commit`
                  : `${j(e.members.length, `commit`)} on ${i.name} close together. Click to list them`,
                opens: t ? { kind: `commit`, hash: t.hash } : E(`${j(e.members.length, `commit`)} on ${i.name}`, e.members),
                dim: s,
                hot: e.members.some((e) => K(`commit:${e.hash}`)),
                label: t?.subject,
              }), t
            ) {
              let r = ne(t.subject), i = R(r, 11)
              U.push({ id: n, x: e.x + 8, y: N >= 20 ? a - 4 : a + 4, text: r, anchor: `start`, kind: `commit`, level: `near`, dim: s }),
                W.push({ id: n, row: F(a), x0: e.x + 8, x1: e.x + 8 + i, importance: T.item })
            }
          }
        }
      }
    }
  } else if (Z) {
    for (let e of b) {
      G.lines.push({ id: `route:${e.route.name}`, y: Z.y, h: 0, name: e.name, paint: e.paint, opens: null, says: e.name, dim: !1 })
    }
  }
  let Q = M(`signals`)
  if (Q && !Q.folded) {
    let e = []
    if (m(`decisions`)) {
      for (let t of n.decisions) {
        v(t.at) && e.push({ id: `dec:${t.id}`, at: t.at, kind: `decision`, says: `Decision, ${k(t.at)}: ${t.text}`, opens: { kind: `day`, day: A(t.at) } })
      }
    }
    if (m(`checks`)) {
      for (let t of c?.marks ?? []) {
        t.kind === `checkpoint` && t.state === `failed` && v(t.at) &&
          e.push({ id: `chk:${t.id}`, at: t.at, kind: `failed`, says: `Failed check: ${t.says}`, opens: { kind: `day`, day: A(t.at) } })
      }
    }
    if (m(`workers`)) {
      for (let t of n.workers) {
        if (t.quietFor === void 0 || t.quietFor < 30 || t.status === `done-waiting-to-land`) continue
        let n = o - t.quietFor * 6e4
        if (!v(n)) continue
        let r = t.quietFor >= 120 ? j(Math.round(t.quietFor / 60), `hour`) : j(t.quietFor, `minute`)
        e.push({
          id: `stall:${t.branch}`,
          at: n,
          kind: `stalled`,
          says: `${re({ name: t.branch, kind: `worker` })} has been silent for ${r}${t.items[0] ? `, on ${t.items[0].title}` : ``}`,
          opens: t.items[0] ? { kind: `item`, ref: t.items[0].ref } : { kind: `day`, day: A(n) },
          route: t.branch,
        })
      }
    }
    let t = Q.y + Q.h / 2,
      i = { decision: `diamond`, failed: `square`, stalled: `triangle` },
      a = { decision: `var(--color-accent)`, failed: `var(--color-danger)`, stalled: `var(--color-warning)` }
    for (let n of S(e, (e) => _(e.at), 14)) {
      let e = n.members.length === 1 ? n.members[0] : null,
        o = r.filter
          ? n.members.every((e) => r.filter.kind === `kind` ? e.kind !== r.filter.value : r.filter.kind !== `worker` || e.route !== r.filter.value)
          : !1
      H.push({
        id: e ? e.id : `sig:${n.members[0].id}`,
        lane: `signals`,
        level: `all`,
        shape: e ? i[e.kind] : `bubble`,
        x: n.x,
        y: t,
        r: e ? 5 : Math.min(11, 6 + Math.sqrt(n.members.length) * 1.5),
        paint: e ? a[e.kind] : n.members.some((e) => e.kind === `failed`) ? `var(--color-danger)` : `var(--color-accent)`,
        count: e ? void 0 : n.members.length,
        says: e
          ? e.says
          : `${j(n.members.length, `signal`)}: ${
            [...new Set(n.members.map((e) => e.kind === `decision` ? `decisions` : e.kind === `failed` ? `failed checks` : `silent workers`))].join(`, `)
          }. Click to list them`,
        opens: e ? e.opens : { kind: `list`, title: `Signals`, entries: n.members.map((e) => ({ label: e.says, sub: k(e.at), opens: e.opens })) },
        dim: o,
        hot: !1,
      })
    }
  }
  for (let e of H) (e.lane === `goals` || e.lane === `lines`) && le.push({ row: F(e.y), x0: e.x - e.r - 3, x1: e.x + e.r + 3 })
  let $ = D(W, le, 6), de = U.filter((e) => $.shown.has(e.id)), fe = []
  for (let e of H) {
    if (e.lane !== `moments` || !$.shown.has(e.id)) continue
    let t = $.rowOf.get(e.id) ?? 0, n = R(e.label ?? ``, 11), i = Math.max(0, Math.min(r.width - n, e.x - n / 2))
    fe.push({ id: e.id, x: i + 3, y: (Y?.y ?? 0) + 11 + t * P.momentRow, text: e.label ?? ``, anchor: `start`, kind: `moment`, level: e.level, dim: e.dim })
  }
  let pe = new Set($.dropped)
  return {
    lanes: O.boxes.map((e) => ({
      ...e,
      rows: [...G[e.id]].sort((e, t) => e.y - t.y),
      holds: e.id === `goals`
        ? j(E, `goal`)
        : e.id === `lines`
        ? j(b.length, `line`)
        : e.id === `moments`
        ? j(n.moments.length, `moment`)
        : `Decisions, failed checks, silent workers`,
    })),
    strokes: L,
    bands: B,
    marks: [...H].sort((e, t) => e.y - t.y || e.x - t.x),
    labels: [...fe, ...de],
    moments: ue,
    breaks: g.gaps.map((e) => ({ x: g.x(e.from), says: `${j(e.days, `quiet day`)}, ${j(e.commits, `commit`)}: drawn short` })),
    ticks: oe(g),
    today: v(o) ? _(o) : null,
    height: O.height,
    level: d,
    weights: f,
    scale: g,
    unlabelled: pe,
  }
}
var V = (e) => e.to - e.from > 1296e5 ? `between ${k(e.from)} and ${k(e.to - t)}` : `on ${k(e.from)}`
function se(e, t, n) {
  let r = new Map()
  for (let t of e) {
    let e = t.key.slice(0, t.key.lastIndexOf(`|`))
    r.set(e, [...r.get(e) ?? [], t])
  }
  let i = []
  for (let e of r.values()) {
    for (let r of S(e, (e) => t(e.at), n)) {
      let e = r.members[0], t = r.members.at(-1)
      i.push(r.members.length === 1 ? e : { key: e.key, at: (e.from + t.to) / 2, from: e.from, to: t.to, members: r.members.flatMap((e) => e.members) })
    }
  }
  return i
}
function ce(e, t) {
  if (e.route.kind === `trunk`) return `The trunk: ${j(e.commits.length, `commit`)} drawn`
  let n = t.find((t) => t.branch === e.route.name),
    r = e.land === null ? n ? `open, its worker ${n.status === `done-waiting-to-land` ? `done and waiting to land` : n.status}` : `open` : `landed ${k(e.land)}`
  return `${e.name}: ${j(e.commits.length, `commit`)} since ${k(e.start)}, ${r}`
}
export { B as n, C as i, f as c, k as t, l as p, N as r, o as s, p as o, s as d, t as a, u, v as l, y as f }
