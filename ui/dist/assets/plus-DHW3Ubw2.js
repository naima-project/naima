import { _ as e, g as t, l as n } from "./runtime-Bi5JbOE1.js"
var r = { name: `plus`, size: 24, node: [[`path`, { d: `M5 12h14` }], [`path`, { d: `M12 5v14` }]] }
r.node
var i = new Set([`$$slots`, `$$events`, `$$legacy`])
function a(a, o) {
  let s = t(o, i)
  n(
    a,
    e(() => s, {
      get icon() {
        return r
      },
    }),
  )
}
export { a as t }
