import { xn as e } from "./core-DG5PlLrL.js"
var t = (e, t) => `${e} ${t}${e === 1 ? `` : `s`}`
function n(e) {
  let n = Math.max(0, Math.floor(e / 6e4))
  if (n < 60) return `${n} min`
  let r = Math.floor(n / 60)
  return r < 48 ? n % 60 ? `${r} h ${n % 60} min` : `${r} h` : t(Math.floor(r / 24), `day`)
}
function r(t, r, i) {
  let a = new Map((r?.routes ?? []).map((e) => [e.name, e])),
    o = (t) => {
      let n = a.get(t)?.commits[0], o = n ? r?.commits[n] : void 0
      return o ? { subject: o.subject, age: e(i - o.t * 1e3) } : null
    },
    s = []
  for (let r of t?.claims ?? []) {
    if (r.stale || !r.items.length && !r.preparing) continue
    let t = r.items.map((e) => ({ ref: e.ref, title: e.title, done: !!e.done })),
      c = t.length > 0 && t.every((e) => e.done),
      l = r.preparing && !t.length ? `preparing` : c ? `finished` : r.silent ? `silent` : `working`,
      u = r.step ? Date.parse(r.step.since) : NaN,
      d = r.claimedAt ? Date.parse(r.claimedAt) : NaN,
      f = a.get(r.branch)
    s.push({
      branch: r.branch,
      state: l,
      stateWords: l === `silent`
        ? `Silent for ${r.quietFor == null ? `a while` : n(r.quietFor * 6e4)}, possibly stuck`
        : l === `finished`
        ? `Finished, waiting to land`
        : l === `preparing`
        ? `Being prepared`
        : `Working`,
      items: t,
      step: r.step?.what ?? r.note ?? null,
      stepAge: Number.isFinite(u) ? e(i - u) : null,
      worked: Number.isFinite(d) ? n(i - d) : null,
      last: o(r.branch),
      ahead: f?.commits.length ?? 0,
      base: f?.base ?? null,
      releasable: l === `silent` || l === `finished`,
    })
  }
  let c = new Set(s.map((e) => e.branch))
  for (let t of r?.workers ?? []) {
    if (c.has(t.branch) || t.status !== `working` && t.status !== `testing`) continue
    let n = a.get(t.branch)
    s.push({
      branch: t.branch,
      state: `working`,
      stateWords: `Working, with no claim posted`,
      items: t.items.map((e) => ({ ref: e.ref, title: e.title, done: !1 })),
      step: t.step?.what ?? null,
      stepAge: t.step ? e(i - Date.parse(t.step.since)) : null,
      worked: null,
      last: o(t.branch),
      ahead: t.ahead ?? n?.commits.length ?? 0,
      base: n?.base ?? null,
      releasable: !1,
    })
  }
  let l = { silent: 0, finished: 1, working: 2, preparing: 3 }
  return s.map((e, t) => ({ l: e, i: t })).sort((e, t) => l[e.l.state] - l[t.l.state] || e.i - t.i).map(({ l: e }) => e)
}
function i(e, n, r) {
  if (e) return `${e.free} of ${e.maxWorkers} worker place${e.maxWorkers === 1 ? `` : `s`} free`
  let i = n?.maxWorkers
  return i === void 0 ? `${t(r, `worker`)} at work` : `${Math.max(0, i - r)} of ${i} worker places free`
}
function a(e) {
  return [e.start ? `start now` : `queued`, ...e.priority ? [`priority ${e.priority}`] : [], `approved ${e.on}${e.meeting ? ` in ${e.meeting}` : ``}`].join(
    ` · `,
  )
}
function o(e) {
  let n = e.files.reduce((e, t) => e + (t.added ?? 0), 0), r = e.files.reduce((e, t) => e + (t.removed ?? 0), 0)
  return e.files.length ? `${t(e.files.length, `file`)}, +${n} −${r} against ${e.base ?? `its base`}` : `No change yet against ${e.base ?? `its base`}`
}
function s(e) {
  if (!e.length) return `No agent is at work.`
  let n = e.filter((e) => e.state === `silent`),
    r = e.filter((e) => e.state === `finished`).length,
    i = e.length - n.length - r,
    a = [
      i ? `${t(i, `agent`)} at work` : `No agent at work`,
      n.length === 1 ? `1 ${n[0].stateWords.replace(/^Silent/, `silent`)}` : n.length ? `${n.length} silent and possibly stuck` : ``,
      r ? `${r} finished and waiting to land` : ``,
    ].filter(Boolean)
  return `${a.length > 1 ? `${a.slice(0, -1).join(`, `)} and ${a.at(-1)}` : a[0]}.`
}
var c = (e) => `${t(e, `change`)} not landed yet`
export { a, c as t, i, o as n, r, s as o }
