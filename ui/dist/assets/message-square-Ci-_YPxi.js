import { _ as e, g as t, l as n } from "./runtime-Bi5JbOE1.js"
var r = {
  name: `gavel`,
  size: 24,
  node: [[`path`, { d: `m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381` }], [`path`, { d: `m16 16 6-6` }], [`path`, { d: `m21.5 10.5-8-8` }], [`path`, {
    d: `m8 8 6-6`,
  }], [`path`, { d: `m8.5 7.5 8 8` }]],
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
  name: `message-square`,
  size: 24,
  node: [[`path`, { d: `M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z` }]],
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
