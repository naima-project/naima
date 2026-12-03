var e = RegExp(
  `(^|[^\\w/.-])((?:bugs|features|todos|requirements|properties|tests|specs|epics|decisions|discussions|rules|releases|checkpoints|waivers|audits)/[a-z0-9][a-z0-9-]*[a-z0-9])(?![\\w/-])`,
  `g`,
)
function t(t) {
  let n = [], r = 0
  for (let i of t.matchAll(e)) {
    let e = i.index + i[1].length
    e > r && n.push({ text: t.slice(r, e) }), n.push({ text: i[2], ref: i[2] }), r = e + i[2].length
  }
  return r < t.length && n.push({ text: t.slice(r) }), n
}
var n = (e) => `#item/${e}`
export { n as t, t as n }
