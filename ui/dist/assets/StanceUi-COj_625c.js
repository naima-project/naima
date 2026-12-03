import {
  _t as l,
  at as u,
  bt as d,
  Dt as e,
  E as t,
  gt as f,
  ht as p,
  J as n,
  j as m,
  jt as h,
  K as r,
  Ot as i,
  Q as a,
  st as g,
  tt as _,
  U as o,
  ut as v,
  vt as y,
  wt as b,
  X as s,
  xt as x,
  yt as S,
  Z as c,
} from "./runtime-Bi5JbOE1.js"
import { fi as w, Lr as C, p as T } from "./core-DG5PlLrL.js"
import { t as E } from "./CalmPage-ky7HXUju.js"
import { n as D, r as O } from "./construction-3EOWolmV.js"
import { i as k, r as A } from "./formal-Bpvz6cks.js"
function j(e, t) {
  if (!e) {
    return t === `error` ? `The UI construction could not be read.` : t === `none` ? `This project declares no UI stance.` : `Reading the UI construction…`
  }
  let n = e.stance.commit ? `, pinned at ${O(e.stance.commit)}` : ``, r = e.mood ? ` in the ${e.mood} mood` : ``
  return `Built with the ${e.stance.name} stance${e.stance.version ? ` ${e.stance.version}` : ``}${n},${r}. ${D(e.checks).words}`
}
var M = (e) => e.replace(/^--color-/, ``).replace(/-/g, ` `)
function N(e) {
  let t = new Map()
  for (let n of e) {
    let r = n.replace(/^--color-/, ``).split(`-`), i = r.length > 1 && e.filter((e) => e.startsWith(`--color-${r[0]}-`)).length > 2 ? r[0] : `base`
    t.set(i, [...t.get(i) ?? [], n])
  }
  return [...t].map(([e, t]) => ({ group: e, colours: t })).sort((e, t) => e.group === `base` ? -1 : +(t.group === `base`))
}
function P(e) {
  return e?.checks.find((e) => e.name === `affordances` || e.name === `ui-affordances`) ?? null
}
function F(e) {
  if (!e) return ``
  let t = new Date(e)
  return Number.isNaN(t.getTime()) ? `` : `on ${t.toLocaleDateString(`en-GB`, { day: `numeric`, month: `short` })}`
}
var I = a(`<p class="muted svelte-tohpst">The stance's tokens name no colours here.</p>`),
  L = a(`<figure class="swatch svelte-tohpst"><span class="chip svelte-tohpst"></span><figcaption class="svelte-tohpst"> </figcaption></figure>`),
  ee = a(`<div class="swatches svelte-tohpst"></div>`),
  R = a(`<p class="muted svelte-tohpst">The checks have not run in this checkout: naima check --heavy runs them.</p>`),
  z = a(
    `<div class="design svelte-tohpst"><section aria-labelledby="mood-h" data-part="mood-board" class="svelte-tohpst"><h3 id="mood-h" class="kicker svelte-tohpst"> </h3> <!> <!></section> <section aria-labelledby="tokens-h" data-part="tokens" class="svelte-tohpst"><h3 id="tokens-h" class="kicker svelte-tohpst">Tokens</h3> <p class="svelte-tohpst"><!></p></section> <section aria-labelledby="rules-h" data-part="rules" class="svelte-tohpst"><h3 id="rules-h" class="kicker svelte-tohpst">What the look is held to</h3> <p data-part="affordance-rule" class="svelte-tohpst"><span class="strong svelte-tohpst">Every action shows how it is offered.</span> Each transition of the app declares the element that offers it and its cues at rest, on hover and on touch, or says that nothing on the page offers it. <span class="muted svelte-tohpst"> </span></p> <p data-part="clutter" class="svelte-tohpst"><span class="strong svelte-tohpst">Home stays uncluttered.</span> Its noise, the regions open beyond where the owner starts, is bounded in every state Home can reach. <span class="muted svelte-tohpst"> </span></p></section> <section aria-labelledby="widgets-h" data-part="widgets" class="svelte-tohpst"><h3 id="widgets-h" class="kicker svelte-tohpst"> </h3> <!></section> <section aria-labelledby="checks-h" data-part="checks" class="svelte-tohpst"><h3 id="checks-h" class="kicker svelte-tohpst">The stance's checks</h3> <!></section></div>`,
  )
function B(a, D) {
  i(D, !0)
  let { construction: O, specsModels: B } = w()
  g(() => {
    O.reload(), B.data.want()
  })
  let V = b(() => O.view.data),
    H = b(() => u(V) ? `shown` : O.view.phase === `FAILED` ? `error` : O.view.phase === `SHOWN` ? `none` : `idle`),
    U = b(() => j(u(V), u(H))),
    W = b(() => N(u(V)?.palette ?? [])),
    G = b(() => P(u(V))),
    K = b(() => k(A(B.data.models.view.data ?? null, B.data.properties.view.data ?? null))),
    q = b(() => u(K).filter((e) => e.property.standing === `proven`).length),
    J = {
      key: (e) => `${e.group}/${e.name}`,
      columns: [{ id: `name`, label: `Widget`, value: (e) => e.name, width: `grow`, column: !0 }, {
        id: `group`,
        label: `Set`,
        value: (e) => e.group,
        width: `fit`,
        column: !0,
      }],
      facets: [{ id: `group`, label: `Set`, values: (e) => [e.group] }],
    },
    Y = {
      key: (e) => e.name,
      columns: [{ id: `name`, label: `Check`, value: (e) => e.name, width: `grow`, column: !0 }, {
        id: `state`,
        label: `Result`,
        value: (e) => e.state,
        text: (e) => e.state === `passes` ? `passed` : `${e.problems} ${e.problems === 1 ? `problem` : `problems`}`,
        width: `fit`,
        column: !0,
      }, { id: `at`, label: `When`, value: (e) => e.at, text: (e) => F(e.at), width: `fit`, optional: !0 }],
      facets: [{ id: `state`, label: `Result`, values: (e) => [e.state === `passes` ? `passed` : `failed`], order: [`failed`, `passed`] }],
    },
    X = x(S(C)),
    Z = x(S(C))
  {
    let e = b(() => u(H) === `idle`)
    E(a, {
      name: `stance-ui`,
      title: `UI design`,
      get line() {
        return u(U)
      },
      get busy() {
        return u(e)
      },
      children: (e, i) => {
        var a = c(),
          g = f(a),
          b = (e) => {
            var i = z(),
              a = p(i),
              c = p(a),
              f = l(c),
              g = y(c, 2),
              b = (e) => {
                var t = I()
                s(e, t)
              }
            r(g, (e) => {
              u(W).length || e(b)
            })
            var x = y(g, 2)
            o(x, 17, () => u(W), (e) => e.group, (e, r) => {
              var i = ee()
              o(i, 20, () => u(r).colours, (e) => e, (e, r) => {
                var i = L(), a = p(i)
                let o
                var c = y(a), u = l(c, !0)
                h(i),
                  v((e) => {
                    t(i, `title`, r), o = m(a, ``, o, { background: `var(${r})` }), n(u, e)
                  }, [() => M(r)]),
                  s(e, i)
              }),
                h(i),
                s(e, i)
            }), h(a)
            var S = y(a, 2),
              C = y(p(S), 2),
              w = p(C),
              E = (e) => {
                var t = _()
                v((e) =>
                  n(
                    t,
                    `${u(V).tokens.total ?? ``} tokens in ${u(V).tokens.groups.length ?? ``} groups: ${
                      e ?? ``
                    }. Every colour, size and duration the app draws with is one of them.`,
                  ), [() => u(V).tokens.groups.map((e) => `${e.name} ${e.count}`).join(`, `)]), s(e, t)
              },
              D = (e) => {
                var t = _(`No tokens were found.`)
                s(e, t)
              }
            r(w, (e) => {
              u(V).tokens.total ? e(E) : e(D, -1)
            }),
              h(C),
              h(S)
            var O = y(S, 2), k = y(p(O), 2), A = y(p(k), 2), j = l(A, !0)
            h(k)
            var N = y(k, 2), P = y(p(N), 2), B = l(P, !0)
            h(N), h(O)
            var H = y(O, 2), U = p(H), Q = l(U), te = y(U, 2)
            T(te, {
              quiet: !0,
              slice: `widgets`,
              get items() {
                return u(V).widgets
              },
              get spec() {
                return J
              },
              label: `The widgets of the app`,
              nothing: `No widget matches`,
              get view() {
                return u(X)
              },
              set view(e) {
                d(X, e, !0)
              },
            }), h(H)
            var $ = y(H, 2),
              ne = y(p($), 2),
              re = (e) => {
                T(e, {
                  quiet: !0,
                  slice: `checks`,
                  get items() {
                    return u(V).checks
                  },
                  get spec() {
                    return Y
                  },
                  label: `The stance's checks, as they last ran`,
                  mark: (e) => e.state === `passes` ? `hands` : `silent`,
                  nothing: `No check matches`,
                  get view() {
                    return u(Z)
                  },
                  set view(e) {
                    d(Z, e, !0)
                  },
                })
              },
              ie = (e) => {
                var t = R()
                s(e, t)
              }
            r(ne, (e) => {
              u(V).checks.length ? e(re) : e(ie, -1)
            }),
              h($),
              h(i),
              v((e) => {
                n(
                  f,
                  `The ${u(V).mood ?? `chosen` ?? ``} mood board, in the theme this page is shown in${
                    u(V).tokens.themes.length > 1 ? ` (it has ${u(V).tokens.themes.length})` : ``
                  }`,
                ),
                  n(j, e),
                  n(B, u(K).length ? `${u(q)} of ${u(K).length} properties of its noise model proven.` : `No noise model is recorded here.`),
                  n(Q, `${u(V).widgets.length ?? ``} widgets the app is made of`)
              }, [
                () =>
                  u(G)
                    ? u(G).state === `passes`
                      ? `The affordances check passed ${F(u(G).at)}.`
                      : `The affordances check found ${u(G).problems} ${u(G).problems === 1 ? `problem` : `problems`} ${F(u(G).at)}.`
                    : `Its check has not run in this checkout.`,
              ]),
              s(e, i)
          }
        r(g, (e) => {
          u(V) && e(b)
        }), s(e, a)
      },
      $$slots: { default: !0 },
    })
  }
  e()
}
export { B as default }
