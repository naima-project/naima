import { n as e } from "./rows-CI_ZVgcN.js"
function t(e, t = .012) {
  let n = e.filter((e) => e.n > 0), r = n.reduce((e, t) => e + t.n, 0)
  if (!r) return []
  let i = n.length > 1 ? 1 - t * n.length : 1, a = 0
  return n.map((e) => {
    let o = e.n / r * i, s = { tone: e.tone, from: a, length: o }
    return a += o + (n.length > 1 ? t : 0), s
  })
}
function n(e) {
  return e === `you` ? `you` : e === `risk` ? `now` : e === `fine` ? `fine` : `quiet`
}
function r(e) {
  return e === `you` ? `you` : e === `now` ? `todo` : e === `fine` ? `check` : `quiet`
}
function i(e, t, n = `${t}s`) {
  return e === 0 ? `no ${t}` : `${e} ${e === 1 ? t : n}`
}
function a(e, t) {
  return e.map((e) => {
    let i = n(e.tone)
    return {
      ref: e.ref,
      kind: t,
      title: e.title,
      state: e.state,
      priority: e.priority,
      gate: e.gate ?? ``,
      gateTitle: e.where,
      age: e.age,
      created: e.created ?? null,
      closedOn: e.closedOn ?? null,
      open: e.open ?? !0,
      unfixed: e.unfixed ?? !0,
      holder: e.holder,
      askedBy: ``,
      tags: [],
      category: { key: e.stateKey, title: e.state, rank: e.rank },
      mark: r(i),
      actionable: i === `you` || i === `now`,
    }
  })
}
function o(e) {
  return e === null ? `` : e < 1 ? `filed today` : `filed ${i(e, `day`)} ago`
}
var s = { id: `when`, label: `When`, day: () => null, outside: !0 }
function c(t, n) {
  let r = e()
  return {
    ...r,
    columns: r.columns.filter((e) => e.id !== `who`).map((e) => e.id === `aside` ? { ...e, label: t } : e),
    facets: [],
    groupings: (r.groupings ?? []).map((e) => ({ ...e, label: n })),
  }
}
export { a as o, c as n, i as r, n as s, o as i, r as a, s as c, t }
