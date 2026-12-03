import { jn as e } from "./core-DG5PlLrL.js"
function t(e) {
  let t = new Map()
  return e.map((e) => {
    let n = (t.get(e.id) ?? 0) + 1
    return t.set(e.id, n), n === 1 ? e : { ...e, id: `${e.id}~${n}` }
  })
}
var n = (e) => e && /^\d{4}-\d{2}-\d{2}/.test(e) ? e.slice(0, 10) : null,
  r = (e) => {
    let t = e.replace(/["\\]/g, `\\$&`)
    return `[data-ref="${t}"], [data-part=list] [data-key="${t}"]`
  }
function i(e, t, n, r) {
  if (!r || !e) return
  let i = e.find((e) => e.entries.some((e) => e.ref === r))
  i && !t(i) && n(i.key)
}
function a(e) {
  let i = []
  for (let t of e) {
    let e = n(t.created)
    e && i.push({ id: `filed-${t.ref}`, day: e, title: `Filed: ${t.title}`, tone: `plain`, at: r(t.ref), ref: t.ref })
    let a = t.status === `wontfix` ? null : n(t.fixedOn) ?? (t.open ? null : n(t.closedOn))
    a && i.push({ id: `fixed-${t.ref}`, day: a, title: `Fixed: ${t.title}`, tone: `done`, at: r(t.ref), ref: t.ref })
  }
  return t(i)
}
function o(e, i) {
  let a = [], o = new Map()
  for (let e of i?.pieces ?? []) {
    let t = e.piece.type === `features` ? n(e.actual.start) : null
    t && o.set(e.piece.ref, t)
  }
  for (let t of e) {
    let e = n(t.created)
    e && a.push({ id: `asked-${t.ref}`, day: e, title: `Asked for: ${t.title}`, tone: `plain`, at: r(t.ref), ref: t.ref })
    let i = o.get(t.ref)
    i && a.push({ id: `started-${t.ref}`, day: i, title: `Started: ${t.title}`, tone: `plain`, at: r(t.ref), ref: t.ref })
    let s = !t.open && t.status !== `withdrawn` ? n(t.closedOn) : null
    s && a.push({ id: `shipped-${t.ref}`, day: s, title: `Shipped: ${t.title}`, tone: `done`, at: r(t.ref), ref: t.ref })
  }
  return t(a)
}
function s(e) {
  let i = []
  for (let t of [...e.tests, ...e.properties]) {
    let e = !1
    for (let a of [...t.runs].sort((e, t) => e.at.localeCompare(t.at))) {
      let o = n(a.at)
      o && a.ok !== !e &&
        (e = !a.ok,
          i.push({
            id: `${e ? `failing` : `passing`}-${t.ref}-${o}`,
            day: o,
            title: `${e ? `Started failing` : `Passing again`}: ${t.title}`,
            tone: e ? `bad` : `done`,
            at: r(t.ref),
            ref: t.ref,
          }))
    }
  }
  return t(i)
}
function c(e) {
  if (!e) return []
  let r = new Map()
  for (let t of e.metrics) {
    for (let [, , e, i] of t.points) {
      let t = n(i)
      t && !r.has(e) && r.set(e, { day: t, failed: 0 })
    }
    for (let [, e, i] of t.fails) {
      let t = n(i)
      if (!t) continue
      let a = r.get(e) ?? { day: t, failed: 0 }
      r.set(e, { ...a, failed: a.failed + 1 })
    }
  }
  return t(
    [...r].map(([e, t]) => ({
      id: `run-${e}`,
      day: t.day,
      title: t.failed ? `Metrics recorded; ${t.failed === 1 ? `one measurement` : `${t.failed} measurements`} failed` : `Metrics recorded`,
      tone: t.failed ? `bad` : `plain`,
      at: `[aria-labelledby=chart-h]`,
      ref: null,
    })),
  )
}
function l(r, i) {
  let a = new Map(r.filter((t) => e(t, r)).map((e) => [e.gate, e])), o = []
  for (let e of i?.pieces ?? []) {
    let t = e.gate ? a.get(e.gate) : void 0, r = t ? n(e.actual.end) : null
    t && r &&
      o.push({
        id: `step-${e.piece.ref}`,
        day: r,
        title: `Done for ${t.title}: ${e.piece.title}`,
        tone: `done`,
        at: `tr[data-goal="${t.gate.replace(/["\\]/g, `\\$&`)}"]`,
        ref: e.piece.ref,
      })
  }
  return t(o)
}
export { a as t, c as i, i as a, l as r, o as n, s as o }
