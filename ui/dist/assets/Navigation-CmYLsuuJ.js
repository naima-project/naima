import {
  _t as l,
  at as u,
  Dt as e,
  E as t,
  ht as d,
  J as n,
  jt as f,
  K as r,
  M as i,
  nt as p,
  Ot as a,
  Q as o,
  rt as m,
  tt as h,
  U as s,
  ut as g,
  vt as _,
  wt as v,
  X as c,
} from "./runtime-Bi5JbOE1.js"
import { fi as b, Nr as y, xn as x } from "./core-DG5PlLrL.js"
var S = o(`<li><a class="svelte-89bviy"> </a></li>`),
  C = o(`<nav class="subs tabrow svelte-89bviy" aria-label="Screens"><ul class="svelte-89bviy"></ul></nav>`),
  w = o(
    `<div class="row svelte-89bviy"><!> <p role="status" title="Drawn from what was read last time; the fresh data replaces it as it arrives"><!></p></div>`,
  ),
  T = o(
    `<div class="navigation svelte-89bviy"><nav class="places tabrow svelte-89bviy" aria-label="Places"><ul class="svelte-89bviy"></ul> <button type="button" class="find svelte-89bviy" title="Find a screen, a goal, an item or a command (⌘K or /)">Find <kbd class="svelte-89bviy">⌘K</kbd></button></nav> <!></div>`,
  )
function E(o, p) {
  a(p, !0)
  let { places: E, freshness: D, address: O, command: k, shell: A } = b(),
    j = (e) => e.kind === `screen` ? `#${e.screen.toLowerCase()}` : O.viewHash(e.view),
    M = v(() => D.view)
  var N = T(), P = d(N), F = d(P)
  s(F, 21, () => E.view.places, (e) => e.id, (e, r) => {
    var i = S(), a = d(i), o = l(a, !0)
    f(i),
      g((e) => {
        t(a, `href`, e),
          t(a, `title`, `${u(r).says} (g ${u(r).key})`),
          t(a, `data-place`, u(r).id),
          t(a, `aria-current`, E.view.place === u(r).id ? `true` : void 0),
          n(o, u(r).name)
      }, [() => `#${u(r).id.toLowerCase()}`]),
      m(`click`, a, (e) => {
        e.preventDefault(), E.go(u(r).id)
      }),
      c(e, i)
  }), f(F)
  var I = _(F, 2)
  f(P)
  var L = _(P, 2),
    R = (e) => {
      var a = w(),
        o = d(a),
        p = (e) => {
          var r = C(), i = d(r)
          s(i, 21, () => E.view.subs, (e) => e.kind === `screen` ? e.screen : `view:${e.view}`, (e, r) => {
            var i = S(), a = d(i), o = l(a, !0)
            f(i),
              g((e, i) => {
                t(a, `href`, e), t(a, `data-view`, u(r).kind === `view` ? u(r).view : void 0), t(a, `aria-current`, i), n(o, u(r).name)
              }, [() => j(u(r)), () => y(u(r), A.view.screen, E.view.viewName) ? `page` : void 0]),
              m(`click`, a, (e) => {
                e.preventDefault(), E.show(u(r))
              }),
              c(e, i)
          }),
            f(i),
            f(r),
            c(e, r)
        }
      r(o, (e) => {
        E.view.subs.length > 1 && e(p)
      })
      var v = _(o, 2)
      let b
      var T = d(v),
        D = (e) => {
          var t = h()
          g((e) => n(t, `As of ${e ?? ``}, reading fresh data…`), [() => x(u(M).now - u(M).cachedAt)]), c(e, t)
        },
        O = (e) => {
          var t = h(`Updating…`)
          c(e, t)
        },
        k = (e) => {
          var t = h(`\xA0`)
          c(e, t)
        }
      r(T, (e) => {
        u(M).cachedAt === null ? u(M).updating ? e(O, 1) : e(k, -1) : e(D)
      }),
        f(v),
        f(a),
        g(() => b = i(v, 1, `fresh svelte-89bviy`, null, b, { idle: u(M).cachedAt === null && !u(M).updating })),
        c(e, a)
    }
  r(L, (e) => {
    E.view.place && e(R)
  }),
    f(N),
    m(`click`, I, () => k.openCommand()),
    c(o, N),
    e()
}
p([`click`])
export { E as default }
