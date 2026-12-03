import { _ as e, g as t, l as n } from "./runtime-Bi5JbOE1.js"
var r = { name: `chevron-down`, size: 24, node: [[`path`, { d: `m6 9 6 6 6-6` }]] }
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
