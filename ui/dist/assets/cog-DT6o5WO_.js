import { _ as e, g as t, l as n } from "./runtime-Bi5JbOE1.js"
var r = {
  name: `cog`,
  size: 24,
  node: [
    [`path`, { d: `M11 10.27 7 3.34` }],
    [`path`, { d: `m11 13.73-4 6.93` }],
    [`path`, { d: `M12 22v-2` }],
    [`path`, { d: `M12 2v2` }],
    [`path`, { d: `M14 12h8` }],
    [`path`, { d: `m17 20.66-1-1.73` }],
    [`path`, { d: `m17 3.34-1 1.73` }],
    [`path`, { d: `M2 12h2` }],
    [`path`, { d: `m20.66 17-1.73-1` }],
    [`path`, { d: `m20.66 7-1.73 1` }],
    [`path`, { d: `m3.34 17 1.73-1` }],
    [`path`, { d: `m3.34 7 1.73 1` }],
    [`circle`, { cx: `12`, cy: `12`, r: `2` }],
    [`circle`, { cx: `12`, cy: `12`, r: `8` }],
  ],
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
export { a as t }
