import { on as t, pn as n, Qt as e, ti as r, un as i } from "./core-DG5PlLrL.js"
var a = 864e5,
  o = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
  s = (e) => Math.floor(Date.parse(`${e.slice(0, 10)}T00:00:00Z`) / a)
function c(e) {
  let t = new Date(e * a)
  return `${t.getUTCDate()} ${o[t.getUTCMonth()]}`
}
var l = `trunk`
function u(e) {
  let t = new Map(e.map((e) => [e.gate, new Set(e.before ?? [])])), n = new Map()
  for (let r of e) {
    let e = [...t.get(r.gate) ?? []].filter((e) => t.has(e))
    n.set(r.gate, e.filter((n) => !e.some((e) => e !== n && t.get(e)?.has(n))))
  }
  return n
}
function d(e, r, i) {
  let o = Math.floor(i / a),
    d = t(e.gates),
    f = new Set(d.map((e) => e.gate)),
    p = new Map(e.goals.map((e) => [e.gate, e])),
    m = u(d),
    h = (e) => (m.get(e) ?? []).filter((e) => f.has(e)),
    g = (e) => d.filter((t) => h(t.gate).includes(e)).map((e) => e.gate),
    _ = new Map(d.map((e) => [e.gate, e.title])),
    v = r.filter((e) => e.kind === `line` && e.gate && f.has(e.gate)),
    y = new Map(v.map((e) => [e.gate, e.name])),
    b = (t) => {
      let r = (e.schedule?.pieces ?? []).filter((e) => e.gate === t && !n(e) && e.expected?.end).map((e) => s(e.expected.end))
      return r.length ? Math.max(...r) : null
    },
    x = [],
    S = []
  for (let e of d) {
    let t = p.get(e.gate), n = !!e.finished, r = e.due ? s(e.due) : null, i = t?.ended ? s(t.ended) : null, a = n ? i ?? r : r
    if (a === null) {
      n || S.push(e)
      continue
    }
    let l = Math.min(t?.start ? s(t.start) : Math.min(o, a), a),
      u = n ? null : b(e.gate),
      d = !n && a < o,
      f = !n && u !== null && u > a ? u : d ? o : null,
      m = n ? `done` : d ? `overdue` : f === null ? `open` : `late`,
      _ = n ? `finished ${c(a)}` : d ? `overdue since ${c(a)}` : f === null ? `due ${c(a)}` : `due ${c(a)}, expected ${c(f)}`,
      v = e.steps ?? [],
      C = (t?.steps ?? []).filter((e) => e.on).map((t) => ({
        id: `${e.gate}/${t.name}`,
        kind: `checkpoint`,
        day: s(t.on),
        title: t.title,
        ref: v.find((e) => e.name === t.name)?.closedBy?.[0] ?? null,
        hollow: !1,
      })),
      w = { id: e.gate, kind: e.version ? `version` : `milestone`, day: a, title: e.version ? `Version ${e.version}` : e.title, ref: null, hollow: d }
    x.push({
      gate: e.gate,
      title: e.title,
      lane: y.get(e.gate) ?? `trunk`,
      start: l,
      end: a,
      forecast: f,
      health: m,
      says: _,
      diamonds: [...C, w],
      after: h(e.gate),
      before: g(e.gate),
    })
  }
  let C = (e, t, n) => {
      let r = x.filter((t) => t.lane === e).sort((e, t) => e.start - t.start || e.end - t.end), i = n ? [] : S.filter((t) => y.get(t.gate) === e)
      return { id: e, name: t, trunk: n, bars: r, open: r.filter((e) => e.health !== `done`).length + i.length, undated: i.map((e) => e.title) }
    },
    w = [C(l, `Main plan`, !0), ...v.map((e) => C(e.name, _.get(e.gate) ?? e.name.replace(/^.*\//, ``), !1))],
    T = new Set((e.schedule?.pieces ?? []).filter((e) => e.gate && !n(e) && e.actual.state !== `not-started`).map((e) => e.gate)),
    E = S.filter((e) => y.has(e.gate) || T.has(e.gate)),
    D = new Set(E.map((e) => e.gate)),
    O = (e) => D.has(e) || !S.some((t) => t.gate === e),
    k = S.filter((e) => !D.has(e.gate) && h(e.gate).every(O)),
    A = new Set(k.map((e) => e.gate)),
    j = S.filter((e) => !D.has(e.gate) && !A.has(e.gate)),
    M = (e) => {
      let t = h(e.gate)
      return t.length ? `after ${t.map((e) => _.get(e) ?? e).join(`, `)}` : `no date yet`
    },
    N = (e, t, n) => ({ key: e, title: t, goals: n.map((e) => ({ gate: e.gate, title: e.title, says: M(e) })) }),
    P = x.flatMap((e) => [e.end, e.forecast ?? e.end]),
    F = x.map((e) => e.start),
    I = Math.min(o - 14, ...F) - 2,
    L = Math.max(o + 14, ...P) + 5,
    R = { c0: o - 14, c1: Math.max(o + 14, ...x.filter((e) => e.health !== `done`).flatMap((e) => [e.end, e.forecast ?? e.end])) + 4 },
    z = e.checkpoints,
    B = (e) => e.length ? e.join(`, `) : `nothing`,
    V = (z?.records ?? []).map((e) => {
      let t = e.gate && f.has(e.gate) ? e.gate : null, n = s(e.on), r = e.gate ? _.get(e.gate) ?? e.gate : `every goal`
      return {
        id: e.id,
        day: n,
        state: e.passed ? `passed` : `failed`,
        gate: t,
        says: `Checkpoint of ${c(n)} for ${r}: ${e.passed ? `passed` : `failed ${B(e.failed)}`}; it ran ${B(e.ran)}`,
      }
    })
  if (z?.mode === `checkpoint`) {
    for (let e of x) {
      if (e.health === `done`) continue
      let t = e.forecast ?? e.end
      V.push({
        id: `owed ${e.gate}`,
        day: t,
        state: `owed`,
        gate: e.gate,
        says: `Checkpoint owed when ${e.title} is reached, expected ${c(t)}: it will run ${B(z.owed.names)}${
          z.owed.landings ? `, owed by ${z.owed.landings} landing${z.owed.landings === 1 ? `` : `s`}` : ``
        } and the heavy checks`,
      })
    }
  }
  return V.sort((e, t) => e.day - t.day), {
    checks: V,
    meets: (e.meetings?.meetings ?? []).flatMap((e) => {
      let t = e.state === `held` ? e.held ?? e.on : e.state === `taken` ? e.taken ?? e.on : e.on
      if (!t) return []
      let n = s(t), r = e.state === `held`
      return [{ id: e.name, day: n, held: r, says: `Meeting with you, ${c(n)}: ${e.title}, ${r ? `held` : e.state === `taken` ? `on now` : `ahead`}` }]
    }).sort((e, t) => e.day - t.day),
    today: o,
    lanes: w,
    horizons: [N(`now`, `Now`, E), N(`next`, `Next`, k), N(`later`, `Later`, j)],
    titles: _,
    extent: { from: I, to: L },
    initial: R,
  }
}
var f = { axis: 34, head: 30, label: 17, bar: 12, gap: 10, folded: 22, pad: 8 },
  p = { top: 10, row: 26, foot: 64 },
  m = { strip: 26, side: 10, near: 16 },
  h = { strip: 16, radius: 4, near: 12 },
  g = .5
function _(e) {
  let t = [], n = 0
  for (let r of e) t.push(n), n += r.meetingOnly ? g : 1
  return { offsets: t, rows: Math.max(1, n) }
}
var v = (e, t = 12) => e.length * t * .58
function y(e, t) {
  if (v(e) <= t) return e
  let n = Math.max(1, Math.floor(t / (12 * .58)) - 1)
  return n >= e.length ? e : `${e.slice(0, n).trimEnd()}…`
}
function b(e, t) {
  let n = t / Math.max(1e-9, e.c1 - e.c0), r = (t) => (t - e.c0) * n, i = e.c1 - e.c0 <= 92, s = [], l = -1 / 0
  for (let n = Math.floor(e.c0); n <= Math.ceil(e.c1); n++) {
    let e = new Date(n * a), u = e.getUTCDate() === 1, d = e.getUTCDay() === 1, f = u && e.getUTCMonth() === 0 ? `year` : u ? `month` : i && d ? `day` : null
    if (!f) continue
    let p = r(n)
    if (p < 0 || p > t) continue
    let m = f === `year` ? String(e.getUTCFullYear()) : f === `month` ? o[e.getUTCMonth()] : c(n), h = p - l > v(m) + 14 && p + v(m) + 3 <= t
    h && (l = p), s.push({ x: p, level: f, label: h ? m : null })
  }
  return { marks: s, finest: i ? `day` : `month`, named: i ? `day` : `month` }
}
function x(e, t, n, r, i = null) {
  let a = i ? p.top + Math.max(1, i.rows) * p.row + p.foot : 0, o = n / Math.max(1e-9, t.c1 - t.c0), s = (e) => (e - t.c0) * o, c = new Map(), l = [], u = []
  for (let t of e.checks) {
    let e = s(t.day)
    if (e < -m.side || e > n + m.side) continue
    let r = u.at(-1)
    r && e - r.x < m.near ? u[u.length - 1] = { ...r, members: [...r.members, t] } : u.push({ x: e, y: f.axis + (m.strip - m.side) / 2, members: [t] })
  }
  let d = [], g = f.axis + (e.checks.length ? m.strip : 0)
  for (let t of e.meets) {
    let e = s(t.day)
    if (e < -h.radius || e > n + h.radius) continue
    let r = d.at(-1)
    r && e - r.x < h.near ? d[d.length - 1] = { ...r, members: [...r.members, t] } : d.push({ x: e, y: g + h.strip / 2, members: [t] })
  }
  let _ = g + (e.meets.length ? h.strip : 0)
  for (let t of e.lanes) {
    let e = r.has(t.id), o = _ + f.head, u = []
    if (e) {
      let e = o + (f.folded - f.bar) / 2
      for (let n of t.bars) {
        let t = x(n, e, null)
        u.push(t), c.set(n.gate, t)
      }
      _ = o + f.folded + f.pad
    } else {
      let e = [], r = []
      for (let i of t.bars) {
        let t = Math.max(0, s(i.start)), a = Math.max(t + 3, s(i.forecast ?? i.end) + 8)
        if (a < 0 || t > n) continue
        let o = e.findIndex((e) => e <= t)
        o < 0 && (o = e.push(0) - 1), e[o] = a, r.push({ b: i, t: o, x0: t, x1: a })
      }
      let l = f.label * 2 + f.bar + f.gap, d = (e) => i && r.some((t) => t.t === e && t.b.gate === i.gate) ? a : 0, p = o
      for (let t = 0; t < e.length; t++) {
        let e = r.filter((e) => e.t === t), i = [-1 / 0, -1 / 0]
        t > 0 && (p += l + d(t - 1)),
          e.forEach((t, r) => {
            let a = t.b.title,
              o = Math.max(6, t.x0),
              s = v(a),
              l = e[r + 1]?.x0 ?? n,
              d = o >= i[0] + 8 ? 0 : 1,
              m = d === 0 ? Math.max(l - o - 6, s <= n - o ? Math.min(s, n - o) : n - o) : n - o,
              h = y(a, Math.min(m, n - o))
            i[d] = o + v(h)
            let g = { text: h, full: a, x: o, y: p + (d === 0 ? f.label * 2 - 4 : f.label - 4) }, _ = x(t.b, p + f.label * 2, g)
            u.push(_), c.set(t.b.gate, _)
          })
      }
      _ = (e.length ? p + l + d(e.length - 1) : o + f.folded) + f.pad
    }
    l.push({ lane: t, folded: e, y: o - f.head, height: _ - (o - f.head), bars: u })
  }
  return { width: n, height: _, lanes: l, ruler: b(t, n), today: s(e.today), at: c, x: s, checks: u, meets: d }
  function x(t, n, r) {
    let a = s(t.start),
      o = Math.max(a + 3, s(t.end)),
      c = r && i?.gate === t.gate ? n + f.bar + p.top : null,
      l = t.health === `done` ? o : Math.max(a, Math.min(o, s(e.today)))
    return {
      bar: t,
      x0: a,
      x1: o,
      xf: t.forecast === null ? o : Math.max(o, s(t.forecast)),
      xt: l,
      xd: t.health === `done` ? null : o,
      y: n,
      label: r,
      diamonds: t.diamonds.map((e) => ({ d: e, x: s(e.day) })),
      planY: c,
    }
  }
}
function S(e, t) {
  if (!t) return []
  let n = e.at.get(t)
  if (!n) return []
  let r = (e) => e.y + f.bar / 2,
    i = (e, t) => {
      let n = e.xf, i = r(e), a = Math.max(t.x0, Math.min(n, t.x1)), o = r(t), s = Math.max(12, Math.min(60, Math.abs(a - n) / 2))
      return a <= n + 1
        ? `M${n.toFixed(1)},${i.toFixed(1)} L${a.toFixed(1)},${o.toFixed(1)}`
        : `M${n.toFixed(1)},${i.toFixed(1)} C${(n + s).toFixed(1)},${i.toFixed(1)} ${(a - s).toFixed(1)},${o.toFixed(1)} ${a.toFixed(1)},${o.toFixed(1)}`
    },
    a = []
  for (let r of n.bar.after) {
    let o = e.at.get(r)
    o && a.push({ from: r, to: t, path: i(o, n), late: o.xf > n.x0 })
  }
  for (let r of n.bar.before) {
    let o = e.at.get(r)
    o && a.push({ from: t, to: r, path: i(n, o), late: n.xf > o.x0 })
  }
  return a
}
var C = (e) => e.lanes.filter((e) => e.open === 0).map((e) => e.id), w = 30 * a
function T(t, n, r) {
  let o = i({ gates: t.gates, schedule: t.schedule }, new Set(), r).filter((e) => e.level === 0 && !e.group), s = new Map()
  try {
    for (let n of e({ gates: t.gates, schedule: t.schedule }, new Date(r).toISOString().slice(0, 10))) s.set(n.gate, n.label)
  } catch {}
  let c = [], l = 0
  for (let e of o) {
    let t = E(e, r), n = s.get(e.id)
    t ? c.push(n ? { ...t, says: t.says.replace(/^(.*?): [^,]+,/, `$1: ${n},`) } : t) : e.done || l++
  }
  c.sort((e, t) => Number(e.done) - Number(t.done) || e.planTo - t.planTo)
  let u = c.filter((e) => !e.done || r - e.planTo <= w),
    d = new Set(u.map((e) => e.gate)),
    f = [
      ...u.filter((e) => e.due !== null).map((e) => ({
        id: `due:${e.gate}`,
        kind: `deadline`,
        at: e.due,
        gate: e.gate,
        says: `${e.title}: due`,
        state: `due`,
      })),
      ...n.checks.filter((e) => e.gate === null || d.has(e.gate)).map((e) => ({
        id: e.id,
        kind: `checkpoint`,
        at: e.day * a,
        gate: e.gate,
        says: e.says,
        state: e.state,
      })),
      ...n.meets.map((e) => ({ id: e.id, kind: `meeting`, at: e.day * a, gate: null, says: e.says, state: e.held ? `held` : `ahead` })),
    ],
    p = [r - 14 * a, r + 30 * a, ...u.flatMap((e) => [e.start, e.planTo]), ...f.map((e) => e.at)]
  return { bars: u, marks: f, from: Math.min(...p), to: Math.max(...p) + 3 * a, today: r, undated: l }
}
function E(e, t) {
  let n = e.due === null && e.est !== null && !e.done, r = e.done ? e.end : e.est !== null && e.due !== null ? Math.max(e.est, e.due) : e.est ?? e.due
  if (r === null || e.start === null && e.due === null && e.est === null) return null
  let i = Math.min(e.start ?? t, e.done ? r : t), a = e.done ? r : Math.min(Math.max(i, t), r)
  return {
    gate: e.id,
    title: e.title,
    start: i,
    pastTo: a,
    planTo: r,
    due: e.due,
    est: e.est,
    likely: e.est === null ? null : e.likely ?? null,
    hatched: n,
    late: !e.done && e.est !== null && e.due !== null && e.est > e.due,
    done: e.done,
    pct: e.pct,
    says: e.says,
  }
}
function D(e, t) {
  let n = (e) => r(new Date(e).toISOString().slice(0, 10), new Date(t).toISOString().slice(0, 10)),
    i = (e) => e.replace(/^(Today|Tomorrow|Yesterday)\b/, (e) => e.toLowerCase())
  if (e.done) return `Finished ${i(n(e.planTo))}`
  let o = `${e.pct}% done`, s = e.est === null ? `` : `${i(n(e.est))}${e.likely !== null && e.likely !== e.est ? ` (85 % sure by ${i(n(e.likely))})` : ``}`
  if (e.due !== null) {
    let r = e.due < t - a, c = `${r ? `Was due` : `Due`} ${i(n(e.due))}`
    return `${e.est !== null && (e.late || r) ? `${c}, expected ${s}` : c} · ${o}`
  }
  return e.est === null ? o : `Expected ${s}, no due date · ${o}`
}
export { _ as f, a as i, C as l, D as n, d, f as s, h as a, m as r, p as o, S as u, T as t, x as c }
