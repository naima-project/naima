import { Rr as e } from "./core-DG5PlLrL.js"
var t = (e = `Item`) => ({ key: (e) => e.key, columns: [{ id: `title`, label: e, value: (e) => e.title, width: `grow` }], second: (e) => e.note || void 0 }),
  n = (n) => ({ ...t(`What`), groupings: [e(`when`, `Day`, (e) => e.day ?? ``, { chapters: `none`, today: n })] }),
  r = (e, t) => e.find((e) => e.key === t)?.to ?? null,
  i = (e) => e.map((e) => ({ key: e.ref, title: e.title, to: e.ref }))
function a(e) {
  return e.map((e, t) => ({ key: e.ref ?? `#${t}`, title: e.title, note: e.note, to: e.ref }))
}
var o = (e) => e.map((e, t) => ({ key: String(t), title: e.says, day: e.day })), s = (e) => e.map((e) => ({ key: e.url, title: e.title, to: e.url }))
export { a as i, i as r, n as t, o as n, r as s, s as a, t as o }
