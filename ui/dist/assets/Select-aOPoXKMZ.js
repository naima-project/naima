import {
  _t as d,
  At as e,
  at as f,
  b as p,
  bt as m,
  Dt as t,
  E as n,
  et as h,
  F as r,
  h as g,
  ht as _,
  it as v,
  J as i,
  jt as y,
  K as a,
  M as o,
  nt as b,
  Ot as s,
  Q as c,
  rt as x,
  U as l,
  ut as S,
  vt as C,
  wt as w,
  X as u,
  xt as T,
} from "./runtime-Bi5JbOE1.js"
import { _ as E, g as D } from "./core-DG5PlLrL.js"
var O = c(`<span class="cap svelte-z9a263"> </span>`),
  k = c(`<li role="option"> </li>`),
  A = c(`<ul role="listbox" tabindex="-1"></ul>`),
  j = c(
    `<div class="select svelte-z9a263"><button type="button" class="trigger svelte-z9a263" role="combobox" aria-haspopup="listbox"><!> <span class="value"> </span> <span class="caret" aria-hidden="true">▾</span></button> <!></div>`,
  )
function M(c, b) {
  let M = h()
  s(b, !0)
  let N = g(b, `caption`, 3, !1),
    P = g(b, `disabled`, 3, !1),
    F = g(b, `align`, 3, `start`),
    I = T(!1),
    L = T(0),
    R = ``,
    z,
    B = T(void 0),
    V = T(void 0),
    H = w(() => b.options.find((e) => e.value === b.value)),
    U = () => f(B)?.querySelector(`:scope > button`)
  function W() {
    m(L, Math.max(0, b.options.findIndex((e) => e.value === b.value)), !0), m(I, !0), queueMicrotask(() => f(V)?.focus())
  }
  function G(e) {
    m(I, !1), e && U()?.focus()
  }
  function K(e) {
    let t = b.options[e]
    t && !t.disabled && (G(!0), t.value !== b.value && b.onchange(t.value))
  }
  function q(e) {
    for (let t = 1; t <= b.options.length; t++) {
      let n = (f(L) + e * t + b.options.length * t) % b.options.length
      if (!b.options[n].disabled) return m(L, n)
    }
  }
  function J(e) {
    if (e.key === `ArrowDown`) q(1)
    else if (e.key === `ArrowUp`) q(-1)
    else if (e.key === `Home`) m(L, 0)
    else if (e.key === `End`) m(L, b.options.length - 1)
    else if (e.key === `Enter` || e.key === ` `) K(f(L))
    else if (e.key === `Tab`) return G(!1)
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      R += e.key, clearTimeout(z), z = setTimeout(() => R = ``, 700)
      let t = E(b.options.map((e) => e.label), R, f(L))
      t >= 0 && m(L, t, !0)
    } else return
    e.preventDefault()
  }
  function Y(e) {
    ;(e.key === `ArrowDown` || e.key === `ArrowUp`) && (e.preventDefault(), f(I) || W())
  }
  var X = j(),
    Z = _(X),
    Q = _(Z),
    $ = (e) => {
      var t = O(), n = d(t, !0)
      S(() => i(n, b.label)), u(e, t)
    }
  a(Q, (e) => {
    N() && e($)
  })
  var ee = C(Q, 2), te = d(ee, !0)
  e(2), y(Z)
  var ne = C(Z, 2),
    re = (e) => {
      var t = A()
      let r
      l(t, 23, () => b.options, (e) => e.value, (e, t, r) => {
        var a = k()
        let s
        var c = d(a, !0)
        S(() => {
          n(a, `id`, `${M}-o${f(r) ?? ``}`),
            n(a, `aria-selected`, f(t).value === b.value),
            n(a, `aria-disabled`, f(t).disabled || void 0),
            s = o(a, 1, `svelte-z9a263`, null, s, { active: f(r) === f(L) }),
            i(c, f(t).label)
        }),
          v(`pointerenter`, a, () => m(L, f(r), !0)),
          x(`click`, a, () => K(f(r))),
          u(e, a)
      }),
        y(t),
        p(t, (e) => m(V, e), () => f(V)),
        S(() => {
          r = o(t, 1, `list svelte-z9a263`, null, r, { end: F() === `end` }),
            n(t, `id`, `${M}-list`),
            n(t, `aria-label`, b.label),
            n(t, `aria-activedescendant`, `${M}-o${f(L) ?? ``}`)
        }),
        x(`keydown`, t, J),
        u(e, t)
    }
  a(ne, (e) => {
    f(I) && e(re)
  }),
    y(X),
    p(X, (e) => m(B, e), () => f(B)),
    r(X, (e, t) => D?.(e, t), () => ({ open: f(I), close: G, trigger: U })),
    S(() => {
      n(Z, `aria-label`, b.label), n(Z, `aria-expanded`, f(I)), n(Z, `aria-controls`, `${M}-list`), Z.disabled = P(), i(te, f(H)?.label ?? ``)
    }),
    x(`click`, Z, () => f(I) ? G(!1) : W()),
    x(`keydown`, Z, Y),
    u(c, X),
    t()
}
b([`click`, `keydown`])
export { M as t }
