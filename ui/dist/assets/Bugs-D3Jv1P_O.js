import {
  _t as s,
  at as c,
  bt as l,
  Dt as e,
  gt as u,
  J as t,
  K as n,
  nt as d,
  Ot as r,
  Q as i,
  rt as f,
  ut as p,
  vt as m,
  wt as h,
  X as a,
  xt as g,
  yt as _,
  Z as o,
} from "./runtime-Bi5JbOE1.js"
import { fi as b, Lr as v, p as x, St as y } from "./core-DG5PlLrL.js"
import { t as S } from "./linked-view-DMsSTuPa.js"
import { i as C, o as w, r as T } from "./calm-jTIHzASl.js"
import { t as E } from "./Wall-ouPRVYgw.js"
import { t as D } from "./Beside-3qgyI4Zr.js"
var O = i(`<p role="alert" class="svelte-1y3aav4"> </p>`),
  k = i(`<p data-part="fixed" class="svelte-1y3aav4"> </p>`),
  A = i(`<!> <!>`, 1),
  j = i(
    `<p class="svelte-1y3aav4"><button class="go svelte-1y3aav4" type="button" data-part="its-page">Its page <span aria-hidden="true">→</span></button></p>`,
  ),
  M = i(`<p class="svelte-1y3aav4"> </p> <p class="svelte-1y3aav4"> </p> <!>`, 1)
function N(i, d) {
  r(d, !0)
  let N = h(() => d.screen.view),
    P = h(() => c(N).clean),
    F = g(null),
    I = g(_({ ...v, group: `category` })),
    { filters: L } = b(),
    R = S(L, `bugs`, { get: () => c(I), set: (e) => l(I, e, !0) }),
    z = h(() => w(c(N).rows, `bugs`)),
    B = h(() => c(z).find((e) => e.ref === c(F)) ?? null),
    V = h(() => {
      let e = new Map()
      for (let t of c(N).rows) e.set(t.stateKey, (e.get(t.stateKey) ?? 0) + 1)
      return (t) => e.get(t) ?? 0
    }),
    H = h(() => c(V)(`you`) + c(V)(`now`) + c(V)(`next`) + c(V)(`sort`) + c(V)(`later`)),
    U = h(() => c(V)(`landing`) + c(V)(`proven`)),
    W = h(() => [{ n: c(V)(`you`), tone: `you` }, { n: c(V)(`now`), tone: `now` }, { n: c(V)(`next`) + c(V)(`sort`) + c(V)(`later`), tone: `quiet` }]),
    G = h(() => {
      if (c(N).phase === `FAILED` && !c(P)) return `The bugs could not be read: ${c(N).error}`
      if (!c(P)) return `Reading the bugs…`
      if (!c(H)) return `No bug is open.`
      let e = [c(V)(`you`) ? `${c(V)(`you`)} ${c(V)(`you`) === 1 ? `needs` : `need`} you` : ``, c(V)(`now`) ? `${c(V)(`now`)} to fix now` : ``].filter(Boolean),
        t = c(H) - c(V)(`you`) - c(V)(`now`)
      return `${e.length ? e.join(`, `) : T(c(H), `open bug`)}${e.length && t ? `, ${t} next or later` : ``}.`
    }),
    K = h(() => {
      let e = c(P)?.lead.parts ?? [], t = e.find((e) => e.pick === `found`)?.text, n = e.find((e) => e.pick === `fixed`)?.text
      return t !== void 0 && n !== void 0 ? `This week ${t} found, ${n} fixed.` : ``
    }),
    q = h(() => c(U) ? `${T(c(U), `bug`)} fixed: ${c(V)(`landing`)} waiting to land, ${c(V)(`proven`)} proven.` : ``)
  {
    let e = (e) => {
        var r = A(),
          i = u(r),
          o = (e) => {
            var n = O(), r = s(n)
            p(() => t(r, `Reading again failed: ${c(N).error ?? ``}. This is what was read before.`)), a(e, n)
          }
        n(i, (e) => {
          c(N).phase === `FAILED` && c(P) && e(o)
        })
        var l = m(i, 2),
          d = (e) => {
            var n = k(), r = s(n)
            p(() => t(r, `${c(q) ?? ``}${c(q) && c(K) ? ` ` : ``}${c(K) ?? ``}`)), a(e, n)
          }
        n(l, (e) => {
          ;(c(q) || c(K)) && e(d)
        }), a(e, r)
      },
      r = h(() => c(P) ? String(c(H)) : ``),
      g = h(() => c(N).phase === `LOADING`)
    E(i, {
      name: `bugs-screen`,
      title: `Bugs`,
      get date() {
        return c(N).dateLine
      },
      get parts() {
        return c(W)
      },
      get n() {
        return c(r)
      },
      get says() {
        return c(G)
      },
      get busy() {
        return c(g)
      },
      more: e,
      children: (e, r) => {
        var i = o(),
          g = u(i),
          _ = (e) => {
            {
              let r = (e) => {
                  var t = () => R.get(), n = (e) => R.set(e)
                  {
                    let r = h(y)
                    x(e, {
                      quiet: !0,
                      get items() {
                        return c(z)
                      },
                      get spec() {
                        return c(r)
                      },
                      label: `Every bug, by where it stands`,
                      get slice() {
                        return `bugs · ${c(H) ?? ``} open`
                      },
                      get view() {
                        return t()
                      },
                      set view(e) {
                        n(e)
                      },
                      get open() {
                        return c(F)
                      },
                      onopen: (e) => l(F, e, !0),
                      onclose: () => l(F, null),
                      mark: (e) => e.mark,
                      nothing: `No bug matches`,
                    })
                  }
                },
                i = (e) => {
                  var r = o(),
                    i = u(r),
                    l = (e) => {
                      var r = M(),
                        i = u(r),
                        o = s(i),
                        l = m(i, 2),
                        h = s(l),
                        g = m(l, 2),
                        _ = (e) => {
                          var t = j(), n = s(t)
                          f(`click`, n, () => d.onopen?.(c(B).ref)), a(e, t)
                        }
                      n(g, (e) => {
                        d.onopen && e(_)
                      }),
                        p((e) => {
                          t(o, `${c(B).gateTitle ? `On ${c(B).gateTitle}` : `On no release or goal`}${e ?? ``}.`),
                            t(
                              h,
                              `${c(B).holder ? `${c(B).holder === `you` ? `It waits for you` : `Held by ${c(B).holder}`}.` : `Nobody holds it now.`}${
                                c(B).priority ? ` Priority ${c(B).priority}.` : ``
                              }`,
                            )
                        }, [() => c(B).age === null ? `` : `, ${C(c(B).age)}`]),
                        a(e, r)
                    }
                  n(i, (e) => {
                    c(B) && e(l)
                  }), a(e, r)
                },
                g = h(() => !!c(B)),
                _ = h(() => c(B) ? `A bug · ${c(B).state.toLowerCase()}` : ``),
                v = h(() => c(B)?.title ?? ``)
              D(e, {
                get open() {
                  return c(g)
                },
                get kind() {
                  return c(_)
                },
                get title() {
                  return c(v)
                },
                onclose: () => l(F, null),
                list: r,
                detail: i,
                $$slots: { list: !0, detail: !0 },
              })
            }
          }
        n(g, (e) => {
          c(P) && c(z).length && e(_)
        }), a(e, i)
      },
      $$slots: { more: !0, default: !0 },
    })
  }
  e()
}
d([`click`])
export { N as default }
