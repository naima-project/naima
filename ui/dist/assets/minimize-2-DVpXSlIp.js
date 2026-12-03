import { _ as e, g as t, l as n } from "./runtime-Bi5JbOE1.js"
var r = {
  name: `maximize-2`,
  size: 24,
  node: [[`path`, { d: `M15 3h6v6` }], [`path`, { d: `m21 3-7 7` }], [`path`, { d: `m3 21 7-7` }], [`path`, { d: `M9 21H3v-6` }]],
}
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
var o = {
  name: `minimize-2`,
  size: 24,
  node: [[`path`, { d: `m14 10 7-7` }], [`path`, { d: `M20 10h-6V4` }], [`path`, { d: `m3 21 7-7` }], [`path`, { d: `M4 14h6v6` }]],
}
o.node
var s = new Set([`$$slots`, `$$events`, `$$legacy`])
function c(r, i) {
  let a = t(i, s)
  n(
    r,
    e(() => a, {
      get icon() {
        return o
      },
    }),
  )
}
export { a as n, c as t }
