import {
  _t as d,
  At as e,
  at as f,
  b as p,
  bt as m,
  Dt as t,
  dt as h,
  E as n,
  gt as g,
  ht as _,
  J as r,
  jt as v,
  K as i,
  nt as y,
  O as a,
  Ot as o,
  ot as b,
  Q as s,
  rt as x,
  T as c,
  U as l,
  ut as S,
  vt as C,
  wt as w,
  X as u,
  xt as T,
} from "./runtime-Bi5JbOE1.js"
import { Cn as E, fi as k, h as A, Sn as D, Tn as O, wn as j } from "./core-DG5PlLrL.js"
var M = s(`<div class="backdrop svelte-p7wk9d" role="presentation"></div>`),
  N = s(
    `<li role="option" class="svelte-p7wk9d"><span class="kind svelte-p7wk9d"> </span> <span class="title svelte-p7wk9d"> </span> <span class="hint svelte-p7wk9d"> </span></li>`,
  ),
  P = s(`<li class="none svelte-p7wk9d" role="presentation"> </li>`),
  F = s(
    `<div class="panel svelte-p7wk9d" role="dialog" aria-modal="true" aria-label="Find"><input class="query svelte-p7wk9d" type="text" role="combobox" aria-expanded="true" aria-controls="command-results" autocomplete="off" spellcheck="false" placeholder="Find a place, a screen, a goal, an item or a command"/> <ul id="command-results" class="results svelte-p7wk9d" role="listbox" aria-label="Results"></ul> <p class="foot svelte-p7wk9d">↑ ↓ to choose · Enter to open · Esc to close</p></div>`,
  ),
  I = s(`<span class="or svelte-p7wk9d">or</span>`),
  L = s(`<!><kbd class="svelte-p7wk9d"> </kbd>`, 1),
  R = s(`<dt class="svelte-p7wk9d"></dt> <dd class="svelte-p7wk9d"> </dd>`, 1),
  z = s(
    `<div class="panel keys svelte-p7wk9d" role="dialog" aria-modal="true" aria-labelledby="keys-title"><h2 id="keys-title" class="svelte-p7wk9d">Keyboard shortcuts</h2> <dl class="svelte-p7wk9d"></dl> <p class="foot svelte-p7wk9d">Esc to close</p></div>`,
  ),
  B = s(`<p class="chord svelte-p7wk9d" role="status">g … then n, p, w, h or e</p>`),
  V = s(`<!> <!> <!>`, 1)
function H(s, y) {
  o(y, !0)
  let { command: H, places: U } = k(),
    W = w(() => H.view),
    G = T(void 0),
    K = T(void 0),
    q = null,
    J = (e) => e instanceof HTMLElement && (e.isContentEditable || !!e.closest(`input, textarea, select`))
  h(() => {
    let e = (e) => {
      if (e.defaultPrevented || e.isComposing) return
      let t = E({ key: e.key, meta: e.metaKey, ctrl: e.ctrlKey, alt: e.altKey, typing: J(e.target) }, H.view.chord)
      switch (H.view.chord && t.kind !== `chord` && H.endChord(), t.kind) {
        case `command`:
          e.preventDefault(), H.openCommand() || f(G)?.select()
          return
        case `keys`:
          e.preventDefault(), H.openKeys()
          return
        case `close`:
          H.close() && e.preventDefault()
          return
        case `chord`:
          if (H.view.overlay !== `NONE`) return
          e.preventDefault(), H.startChord()
          return
        case `map`:
          e.preventDefault(), H.close(), U.show({ kind: `screen`, screen: `MAP`, name: `Map` })
          return
        case `place`:
          e.preventDefault(), H.close(), U.go(t.place)
          return
      }
    }
    return window.addEventListener(`keydown`, e, { capture: !0 }), () => window.removeEventListener(`keydown`, e, { capture: !0 })
  }),
    h(() => {
      let e = f(W).overlay
      if (e === `COMMAND`) q ??= document.activeElement instanceof HTMLElement ? document.activeElement : null, b().then(() => f(G)?.focus())
      else if (e === `NONE` && q) {
        let e = q
        q = null, e.isConnected && e.focus({ preventScroll: !0 })
      }
    }),
    h(() => {
      let e = f(W).chosen
      b().then(() => f(K)?.querySelector(`[data-index="${e}"]`)?.scrollIntoView({ block: `nearest`, behavior: O() }))
    })
  let Y = (e) => {
    e.key === `ArrowDown` || e.ctrlKey && e.key === `n`
      ? (e.preventDefault(), H.move(1))
      : e.key === `ArrowUp` || e.ctrlKey && e.key === `p`
      ? (e.preventDefault(), H.move(-1))
      : e.key === `Enter` && (e.preventDefault(), H.run())
  }
  h(() => {
    f(W).overlay !== `NONE` && A()
  })
  var X = V(),
    Z = g(X),
    Q = (e) => {
      var t = M()
      x(`click`, t, () => H.close()), u(e, t)
    }
  i(Z, (e) => {
    f(W).overlay !== `NONE` && e(Q)
  })
  var $ = C(Z, 2),
    ee = (t) => {
      var i = F(), o = _(i)
      c(o), p(o, (e) => m(G, e), () => f(G))
      var s = C(o, 2)
      l(s, 23, () => f(W).results, (e) => `${e.kind}:${e.id}`, (e, t, i) => {
        var a = N(), o = _(a), s = d(o, !0), c = C(o, 2), l = d(c, !0), p = C(c, 2), m = d(p, !0)
        v(a),
          S(() => {
            n(a, `id`, `command-result-${f(i)}`),
              n(a, `aria-selected`, f(i) === f(W).chosen),
              n(a, `data-index`, f(i)),
              r(s, j[f(t).kind]),
              r(l, f(t).title),
              r(m, f(t).hint)
          }),
          x(`mousedown`, a, (e) => e.preventDefault()),
          x(`click`, a, () => H.run(f(i))),
          u(e, a)
      }, (e) => {
        var t = P(), n = d(t)
        S(() => r(n, `Nothing found for “${f(W).query ?? ``}”.`)), u(e, t)
      }),
        v(s),
        p(s, (e) => m(K, e), () => f(K)),
        e(2),
        v(i),
        S(() => {
          n(o, `aria-activedescendant`, f(W).chosen >= 0 ? `command-result-${f(W).chosen}` : void 0), a(o, f(W).query)
        }),
        x(`input`, o, (e) => H.type(e.currentTarget.value)),
        x(`keydown`, o, Y),
        u(t, i)
    },
    te = (t) => {
      var n = z(), a = C(_(n), 2)
      l(a, 21, () => D, (e) => e.does, (e, t) => {
        var n = R(), a = g(n)
        l(a, 22, () => f(t).keys, (e) => e, (e, t, n) => {
          var a = L(),
            o = g(a),
            s = (e) => {
              var t = I()
              u(e, t)
            }
          i(o, (e) => {
            f(n) && e(s)
          })
          var c = C(o), l = d(c, !0)
          S(() => r(l, t)), u(e, a)
        }), v(a)
        var o = C(a, 2), s = d(o, !0)
        S(() => r(s, f(t).does)), u(e, n)
      }),
        v(a),
        e(2),
        v(n),
        u(t, n)
    }
  i($, (e) => {
    f(W).overlay === `COMMAND` ? e(ee) : f(W).overlay === `KEYS` && e(te, 1)
  })
  var ne = C($, 2),
    re = (e) => {
      var t = B()
      u(e, t)
    }
  i(ne, (e) => {
    f(W).chord && e(re)
  }),
    u(s, X),
    t()
}
y([`click`, `input`, `keydown`, `mousedown`])
export { H as default }
