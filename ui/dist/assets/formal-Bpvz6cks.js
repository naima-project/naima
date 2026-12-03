import { r as e, t } from "./data-DenJGNYz.js"
var n = (e) => e.status === `holds` ? `proven` : e.status === `violated` || e.failed || e.last?.verdict === `violated` ? `refuted` : `owed`
function r(e) {
  let t = e.replace(/^\S+\.mcrl2\s+--\s+/, ``).split(/\n\s*\n/).map((e) => e.replace(/\s*\n\s*/g, ` `).trim()).filter(Boolean),
    n = t.findIndex((e) => /^(leaves|left) out\b/i.test(e)),
    r = (e) => e.replace(/^./, (e) => e.toUpperCase())
  return n < 0
    ? {
      what: r(t.join(`

`)),
      leavesOut: ``,
    }
    : {
      what: r(
        t.filter((e, t) => t !== n).join(`

`),
      ),
      leavesOut: r(t[n].replace(/^(leaves|left) out\s*/i, ``)),
    }
}
function i(e) {
  let t = e.says?.trim() ?? ``
  return { ref: e.ref, says: t || e.title, explained: !!t, standing: n(e), glosses: Object.entries(e.glosses ?? {}).map(([e, t]) => ({ part: e, phrase: t })) }
}
var a = { refuted: 0, owed: 1, proven: 2 }
function o(n, o) {
  let s = o.filter((e) => e.area === n.path).map(i).sort((e, t) => a[e.standing] - a[t.standing]), c = { proven: 0, owed: 0, refuted: 0 }
  for (let e of s) c[e.standing]++
  let { what: l, leavesOut: u } = r(n.says),
    d = t(n),
    f = n.refinements ?? [],
    p = f.length
      ? f.map((e) => ({ relation: e.relation ?? ``, says: e.says ?? ``, hidden: e.hidden ?? [] }))
      : n.refinement?.says
      ? [{ relation: n.refinement.relation ?? ``, says: n.refinement.says, hidden: n.refinement.hidden ?? [] }]
      : []
  return {
    key: n.path,
    name: n.name,
    kind: n.kind === `codegen` ? `generated` : `hand-written`,
    what: l,
    leavesOut: u,
    size: e(d),
    states: d?.states ?? null,
    properties: s,
    counts: c,
    standing: s.length ? c.refuted ? `some refuted` : c.owed ? `some owed` : `all proven` : `no property`,
    refinements: p.filter((e) => e.says || e.relation),
  }
}
function s(e, t) {
  if (!e) return []
  let n = t?.properties ?? []
  return e.areas.map((e) => o(e, n)).sort((e, t) => e.name.localeCompare(t.name))
}
function c(e) {
  return [e.proven ? `${e.proven} proven` : ``, e.owed ? `${e.owed} owed` : ``, e.refuted ? `${e.refuted} refuted` : ``].filter(Boolean).join(`, `) || `none`
}
function l(e) {
  if (!e.length) return `No model is recorded: a property item names the model it is checked on.`
  let t = { proven: 0, owed: 0, refuted: 0 }, n = 0, r = 0, i = 0
  for (let a of e) {
    for (let e of [`proven`, `owed`, `refuted`]) t[e] += a.counts[e]
    n += a.properties.length, r += a.refinements.length, i += a.properties.filter((e) => !e.explained).length
  }
  let a = (e, t, n) => `${e} ${e === 1 ? t : n}`,
    o = t.refuted ? `${t.proven} proven, ${t.owed} owed, ${t.refuted} refuted` : t.owed ? `${t.proven} proven, ${t.owed} still owed` : `every one proven`,
    s = [r ? `${a(r, `refinement`, `refinements`)} recorded` : ``, i ? `${a(i, `property has`, `properties have`)} no sentence yet` : ``].filter(Boolean)
  return `${a(e.length, `machine`, `machines`)} and ${a(n, `property`, `properties`)}: ${o}.${
    s.length ? ` ${s.join(`; `).replace(/^./, (e) => e.toUpperCase())}.` : ``
  }`
}
function u(e) {
  return e.filter((e) => /noise/i.test(e.name) || /noise/i.test(e.key)).flatMap((e) => e.properties.map((t) => ({ machine: e, property: t })))
}
export { c as t, l as n, s as r, u as i }
