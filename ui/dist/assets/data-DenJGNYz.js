var e = (e) => e ? e.slice(0, 16).replace(`T`, ` `) : ``
function t(e) {
  if (!e || e.states === void 0) return ``
  let t = `${e.states} states${e.transitions === void 0 ? `` : `, ${e.transitions} transitions`}`, n = e.reduced
  return n?.states !== void 0 && n.states !== e.states && (t += `; ${n.states} after minimising${n.equivalence ? ` (${n.equivalence})` : ``}`), t
}
var n = (e) => [...e.sizes].sort((e, t) => (t.states ?? 0) - (e.states ?? 0))[0], r = (e) => e.split(`/`).pop() ?? e
function i(t, n, i) {
  let a = t.refinement
  if (!a) return []
  let o = (e) => t.sizes.find((t) => t.model === e),
    s = a.checks.at(-1),
    c = s?.verdict ? `${s.verdict} (${s.ref}, ${e(s.at ?? ``)})` : `no check of this refinement is recorded in the tracker`,
    l = a.relation ?? `trace inclusion, as naima-codegen's check-refinement decides it (with its non-blocking check)`,
    u = a.hidden ?? n,
    d = a.says ?? ``,
    f = !d
  d ||= u === null
    ? `this refinement is not explained yet`
    : `Every sequence of steps the refined system can take, the model's system can take too${
      u.length ? `, once the observers' own steps (${u.join(`, `)}) are hidden` : ``
    }; the refined Core only chooses among the steps the Core allows, in the order its policy gives.`
  let p = [{
    name: `The model`,
    file: a.abstract,
    what: `the environment with the Core as written (${r(a.abstract)})`,
    ...o(a.abstract) ? { size: o(a.abstract) } : {},
  }, {
    name: `The refined model`,
    file: a.refined,
    what: `the same environment with the refined Core, which follows the policy (${r(a.refined)})`,
    ...o(a.refined) ? { size: o(a.refined) } : {},
    link: {
      sentence: d,
      relation: l,
      hidden: u,
      ...a.renamed ? { renamed: a.renamed } : {},
      result: c,
      ok: s?.verdict ? s.verdict === `holds` : null,
      generated: f,
    },
  }]
  return i && p.push({
    name: `The code`,
    file: `ui/src/logic/generated/${i}/${i}.ts`,
    what: `the TypeScript machine the UI runs`,
    link: {
      sentence:
        `The code is the refined Core, generated: it takes exactly the refined Core's steps, and the build refuses it while it differs from what the model generates.`,
      relation: `generation (naima-codegen generate --check)`,
      hidden: [],
      result: `checked by the UI's build, not recorded in the tracker`,
      ok: null,
    },
  }),
    p
}
export { e as i, i as n, n as t, t as r }
