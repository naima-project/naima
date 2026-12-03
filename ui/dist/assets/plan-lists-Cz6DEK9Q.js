import { Lr as e } from "./core-DG5PlLrL.js"
function t(e, t, n) {
  return e.map((e) => {
    let r = t.find((t) => t.index === e.index)
    return {
      key: String(e.index),
      name: n(e.index),
      says: `${e.says}.`,
      days: r ? r.from === r.to ? r.from : `${r.from} to ${r.to}` : ``,
      meeting: !!e.meeting,
      checkpoint: !!e.checkpoint,
    }
  })
}
function n() {
  return {
    key: (e) => e.key,
    columns: [{ id: `name`, label: `Wave`, value: (e) => Number(e.key), text: (e) => e.name, width: `grow` }, {
      id: `days`,
      label: `Days`,
      value: (e) => Number(e.key),
      text: (e) => e.days,
      width: `fit`,
    }],
    second: (e) => e.says,
  }
}
var r = (e) => e.meeting ? `you` : e.checkpoint ? `quiet` : `todo`
;({ ...e })
var i = (e) => e.map((e, t) => ({ ...e, at: t }))
function a(e) {
  return {
    key: (e) => e.ref,
    columns: [{ id: `kind`, label: `Kind`, value: (e) => e.word, width: `fit` }, { id: `title`, label: `Item`, value: (e) => e.title, width: `grow` }],
    groupings: [{
      id: `few`,
      label: `First`,
      group: (t) => t.at < e ? { key: `first`, title: `The first ${e}`, rank: 0 } : { key: `rest`, title: `The others`, rank: 1 },
    }],
  }
}
var o = (t, n, r) => ({ ...e, group: t > n ? `few` : ``, folded: r ? [] : [`rest`] }), s = (e) => e.folded.includes(`rest`)
function c(e, t) {
  return {
    key: (e) => e.ref,
    columns: [{ id: `kind`, label: `Kind`, value: (e) => e.word, width: `fit` }, { id: `title`, label: `Item`, value: (e) => e.title, width: `grow` }, {
      id: `state`,
      label: `State`,
      value: (t) => e[t.state],
      width: `fit`,
    }, { id: `who`, label: `Who`, value: (e) => e.holder?.name ?? e.who, text: (e) => e.holder?.name ?? e.who ?? ``, width: `fit`, optional: !0 }],
    facets: [{ id: `kind`, label: `Kind`, values: (e) => [e.word] }, {
      id: `state`,
      label: `State`,
      values: (e) => [e.state],
      name: (t) => e[t] ?? t,
      order: [`todo`, `held`, `proof`],
    }],
    second: (e) => t(e) || void 0,
  }
}
var l = (e) => e.state === `held` ? `hands` : e.state === `proof` ? `check` : `todo`
export { a as n, c as o, i as t, l as a, n as l, o as r, r as s, s as i, t as c }
