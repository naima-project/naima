import { Lt as e } from "./core-DG5PlLrL.js"
import { o as t } from "./small-ClOYY9KA.js"
function n(e) {
  return e.flatMap(
    (e) => [{ key: e.id, title: `${e.says}.`, to: e.self }, ...e.links.map((t, n) => ({ key: `${e.id}>${n}`, title: `→ ${t.name}`, to: t.ref }))],
  )
}
var r = [`Meetings`, `Goals`, `Releases`]
function i(t) {
  return [
    ...t.meetings.map((t) => ({ key: `meeting:${t.name}`, title: t.title, note: t.held ? `held` : e(t.count), mark: `quiet`, to: t.name, kind: `Meetings` })),
    ...t.goals.map((e) => ({
      key: `goal:${e.gate}:${e.kind}`,
      title: e.title,
      note: e.kind === `due` ? e.done ? `due, done` : `due` : `expected`,
      mark: e.kind === `due` && !e.done ? `silent` : `todo`,
      kind: `Goals`,
    })),
    ...(t.releases ?? []).map((e) => ({ key: `release:${e.tag}`, title: `Release ${e.tag}`, mark: `quiet`, kind: `Releases` })),
  ]
}
var a = () => ({
    ...t(`What`),
    groupings: [{ id: `kind`, label: `Kind`, group: (e) => ({ key: e.kind ?? ``, title: e.kind ?? ``, rank: r.indexOf(e.kind ?? `Meetings`) }) }],
  }),
  o = (e) => e.map((e) => ({ key: e.key, title: e.says, note: e.items.slice(0, 3).join(` · `), mark: `hands`, to: e.key }))
function s(e) {
  return e.map((e) => ({
    key: e.key,
    title: e.title,
    ...e.ask === `waiting` ? { note: `Opens it in Waiting for you` } : e.ask === `decide` ? { note: `Decide` } : {},
    mark: `silent`,
    to: e.ask,
  }))
}
var c = (e) => e.map((e) => ({ key: e.key, title: e.says, mark: e.here ? `hands` : `quiet`, to: e.key }))
export { a as r, c as t, i as n, n as o, o as i, s as a }
