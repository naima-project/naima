import { Dt as e, Ot as t } from "./runtime-Bi5JbOE1.js"
import { fi as n } from "./core-DG5PlLrL.js"
import r from "./Roadmap-DFpADAP7.js"
function i(i, a) {
  t(a, !0)
  let { roadmap: o } = n()
  r(i, {
    get screen() {
      return o
    },
    get onopen() {
      return a.onitem
    },
  }), e()
}
export { i as default }
