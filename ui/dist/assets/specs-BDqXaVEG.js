var e = { requirements: [], specifications: [], runs: [], tests: [], missing: [] },
  t = [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`]
function n(e, n) {
  let r = /^(\d{4})-(\d{2})-(\d{2})/.exec(e)
  if (!r) return e
  let i = Number(r[1]), a = Number(r[2])
  return `${Number(r[3])} ${t[a - 1] ?? ``}${n !== void 0 && i !== n ? ` ${i}` : ``}`
}
function r(e) {
  if (e < 60) return `${e < 10 ? e.toFixed(1) : Math.round(e)} s`
  let t = Math.floor(e / 60)
  return `${t} min ${Math.round(e - t * 60)} s`
}
var i = (e) => e.slice(0, 7)
function a(e) {
  let t = /models\/(?:ui\/)?([^/]+)\//.exec(e)
  return t ? `the ${t[1]} model` : e ? `the model ${e}` : `its model`
}
function o(e) {
  let t = new Map()
  for (let n of e) t.set(n.ref, [...t.get(n.ref) ?? [], n])
  for (let e of t.values()) e.sort((e, t) => t.at.localeCompare(e.at))
  return t
}
function s(e) {
  return new Map(e.map((e) => [e.ref, [...e.runs].sort((e, t) => e.at.localeCompare(t.at))]))
}
var c = (e) => ({ props: o(e.runs), tests: s(e.tests) })
function l(e, t) {
  let a = [e.commit ? `on commit ${i(e.commit)}` : `on ${n(e.at, t)}`]
  return e.seconds !== void 0 && a.push(r(e.seconds)), e.states !== void 0 && a.push(`${e.states} state${e.states === 1 ? `` : `s`}`), a.join(`, `)
}
function u(e, t, r) {
  if (e.kind === `property`) {
    let i = t.props.get(e.ref)?.[0]
    return i
      ? i.verdict === `holds`
        ? i.current === !1
          ? {
            state: `stale`,
            says: `the model changed after this run; the result is stale (it held ${l(i, r)})`,
            run: i,
            at: i.at,
            ...i.commit ? { commit: i.commit } : {},
          }
          : { state: `holds`, says: `holds: checked ${l(i, r)}`, run: i, at: i.at, ...i.commit ? { commit: i.commit } : {} }
        : { state: `fails`, says: `the last run, ${n(i.at, r)}, says ${i.verdict}`, run: i, at: i.at }
      : e.passes
      ? { state: `holds`, says: `${e.status} by its status; no run is recorded` }
      : { state: `unrun`, says: e.fails ? `its status says ${e.status}` : `it has never been checked` }
  }
  let a = (t.tests.get(e.ref) ?? []).at(-1)
  if (!a) {
    return e.passes
      ? { state: `holds`, says: `${e.status} by its status; no run is recorded` }
      : { state: `unrun`, says: e.fails ? `its status says ${e.status}` : `no run is recorded` }
  }
  let o = a.commit ? `on commit ${i(a.commit)}` : `on ${n(a.at, r)}`
  return a.ok
    ? { state: `holds`, says: `passed ${o}`, at: a.at, ...a.commit ? { commit: a.commit } : {} }
    : { state: `fails`, says: a.from === `status` ? `marked failed ${n(a.at, r)}` : `failed ${o}`, at: a.at }
}
var d = { proven: `Proven`, stale: `Stale`, claimed: `Claimed`, unchecked: `Not checked` }, f = { unchecked: 0, claimed: 1, stale: 2, proven: 3 }
function p(e, t, n) {
  let r = e.checks.map((e) => u(e, t, n))
  if (!r.length) return { mark: `unchecked`, says: `no property or test checks this requirement yet`, checks: r }
  let i = (e) => r.filter((t) => t.state === e).length
  return i(`holds`) && !i(`fails`)
    ? { mark: `proven`, says: `${i(`holds`)} of ${r.length} check${r.length === 1 ? `` : `s`} ${i(`holds`) === 1 ? `holds` : `hold`} now`, checks: r }
    : i(`fails`)
    ? { mark: `claimed`, says: `${i(`fails`)} check${i(`fails`) === 1 ? ` fails` : `s fail`}`, checks: r }
    : i(`stale`)
    ? { mark: `stale`, says: `its checks held on a model that has changed since`, checks: r }
    : { mark: `claimed`, says: `its checks have never passed`, checks: r }
}
function m(e) {
  let t = [...new Set(e.checks.map((e) => e.kind))]
  if (!t.length) return `Nothing`
  let n = { property: `Property`, test: `Test`, metric: `Metric`, other: `Other` }
  return t.sort().map((e) => n[e]).join(` and `)
}
function h(e) {
  let t = (t) => e.filter((e) => e === t).length
  return { total: e.length, proven: t(`proven`), stale: t(`stale`), claimed: t(`claimed`), unchecked: t(`unchecked`) }
}
function g(e, t) {
  let n = c(e), r = Number(t.slice(0, 4))
  return e.requirements.map((e) => {
    let i = p(e, n, r), a = Date.parse(t), o = Date.parse(e.created)
    return {
      ref: e.ref,
      title: e.title,
      mark: i.mark,
      says: i.says,
      kind: m(e),
      gate: e.gate ?? ``,
      age: Number.isFinite(a) && Number.isFinite(o) ? Math.max(0, Math.floor((a - o) / 864e5)) : null,
    }
  })
}
function _(e) {
  let t = new Map(),
    n = (e, n) => {
      ;(t.get(e) ?? ``) < n && t.set(e, n)
    }
  for (let t of e.runs) n(t.ref, t.at)
  for (let t of e.tests) for (let e of t.runs) e.from !== `status` && n(t.ref, e.at)
  let r = e.runs.map((e) => ({
    key: `${e.ref}#${e.file}`,
    ref: e.ref,
    title: e.title,
    kind: `property`,
    at: e.at,
    ...e.commit ? { commit: e.commit } : {},
    ...e.seconds === void 0 ? {} : { seconds: e.seconds },
    ...e.states === void 0 ? {} : { states: e.states },
    ...e.reducedStates === void 0 ? {} : { reducedStates: e.reducedStates },
    model: e.model,
    result: e.verdict,
    ok: e.verdict === `holds`,
    stale: e.verdict === `holds` && e.current === !1,
    last: t.get(e.ref) === e.at,
  }))
  for (let n of e.tests) {
    for (let e of n.runs) {
      e.from !== `status` &&
        r.push({
          key: `${n.ref}#${e.at}`,
          ref: n.ref,
          title: n.title,
          kind: `test`,
          at: e.at,
          ...e.commit ? { commit: e.commit } : {},
          result: e.ok ? `passed` : `failed`,
          ok: e.ok,
          stale: !1,
          last: t.get(n.ref) === e.at,
        })
    }
  }
  return r.sort((e, t) => t.at.localeCompare(e.at) || e.ref.localeCompare(t.ref))
}
export { _ as d, a as c, c as s, d as r, e as t, f as n, g as u, h as a, i as p, n as o, p as l, r as f, u as i }
