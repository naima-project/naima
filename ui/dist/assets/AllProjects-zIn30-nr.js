import {
  _t as f,
  at as p,
  bt as m,
  Dt as e,
  E as t,
  gt as h,
  H as n,
  ht as g,
  J as r,
  jt as _,
  K as i,
  M as a,
  m as v,
  Mt as o,
  nt as y,
  Ot as s,
  Q as c,
  rt as b,
  U as l,
  ut as x,
  vt as S,
  wt as C,
  X as u,
  xt as w,
  yt as T,
  Z as d,
} from "./runtime-Bi5JbOE1.js"
import { fi as D, Lr as E, p as O } from "./core-DG5PlLrL.js"
import { t as k } from "./CalmPage-ky7HXUju.js"
import { t as A } from "./Room-CElQGRrA.js"
import { t as j } from "./shown-aG8_PTkq.js"
import { t as M } from "./linked-view-DMsSTuPa.js"
var N = c(`<li><button type="button"><span class="n svelte-1qbhf7f"> </span><span class="caption svelte-1qbhf7f"> </span></button></li>`),
  P = c(`<ul class="counts svelte-1qbhf7f" aria-label="Across every project" data-part="counts"></ul>`),
  F = c(`<p><button class="retry svelte-1qbhf7f" type="button">Try again</button></p>`),
  I = c(`<p class="note svelte-1qbhf7f" role="alert"> </p>`),
  L = c(`<p class="note svelte-1qbhf7f"> <button class="retry svelte-1qbhf7f" type="button">Every project</button></p>`),
  R = c(`<span class="muted"></span>`),
  z = c(`<p class="about svelte-1qbhf7f"></p>`),
  B = c(`<p class="danger svelte-1qbhf7f"> </p>`),
  V = c(`<p class="muted">Nothing waits for you here.</p>`),
  H = c(`<p class="muted">No goal ahead.</p>`),
  U = c(`<p class="muted">None.</p>`),
  ee = c(
    `<h3> <!></h3> <!> <!> <p class="muted"> </p> <h4>Waits for you</h4> <!> <h4>Goals ahead</h4> <!> <h4>Open bugs</h4> <!> <h4>Failing tests</h4> <!>`,
    1,
  ),
  te = c(`<!> <!> <!>`, 1)
function W(c, y) {
  s(y, !0)
  let W = (e, t = o, n = o, r = o, i = o) => {
      let a = C(() => Q(i()))
      var s = () => p(a).get(), c = (e) => p(a).set(e)
      {
        let a = C(() => n() && ie ? (e) => G.openItem(e) : void 0)
        O(e, {
          quiet: !0,
          compact: !0,
          get slice() {
            return i()
          },
          get items() {
            return t()
          },
          get spec() {
            return ce
          },
          get label() {
            return r()
          },
          get view() {
            return s()
          },
          set view(e) {
            c(e)
          },
          get onopen() {
            return p(a)
          },
          nothing: `Nothing matches`,
        })
      }
    },
    { allProjects: G, items: ne, filters: re } = D(),
    K = C(() => G.view),
    q = C(() => [...p(K).need, ...p(K).quiet]),
    J = C(() => p(K).focus ? p(q).find((e) => e.name === p(K).focus) ?? null : null),
    ie = j(`ITEM`),
    Y = w(T({ ...E, group: `needs` })),
    X = M(re, `all_projects`, { get: () => p(Y), set: (e) => m(Y, e, !0) }),
    Z = T({}),
    Q = (e) => ({ get: () => Z[e] ?? E, set: (t) => Z[e] = t })
  v(() => G.revealWith(() => {}))
  let $ = (e, t) => `${e} ${t}${e === 1 ? `` : `s`}`,
    ae = C(() =>
      p(K).read
        ? `${$(p(q).length, `project`)} on this machine · ${
          p(K).waiting ? `${$(p(K).waiting, `thing`)} ${p(K).waiting === 1 ? `waits` : `wait`} for you` : `nothing waits for you`
        }`
        : p(K).phase === `FAILED`
        ? `The projects could not be read: ${p(K).error}`
        : `Reading the projects Naima knows on this machine…`
    ),
    oe = {
      key: (e) => e.name,
      columns: [
        { id: `name`, label: `Project`, value: (e) => e.name, text: (e) => e.here ? `${e.name} (this one)` : e.name, width: `grow`, column: !0 },
        {
          id: `waits`,
          label: `Waits for you`,
          value: (e) => e.waits.length,
          text: (e) => `${e.waits.length} ${e.says.waits}`,
          width: `fit`,
          descFirst: !0,
        },
        { id: `bugs`, label: `Open bugs`, value: (e) => e.bugs.length, text: (e) => `${e.bugs.length} ${e.says.bugs}`, width: `fit`, descFirst: !0 },
        {
          id: `tests`,
          label: `Failing tests`,
          value: (e) => e.tests.length,
          text: (e) => `${e.tests.length} ${e.says.tests}`,
          width: `fit`,
          optional: !0,
          descFirst: !0,
        },
        {
          id: `next`,
          label: `Next goal`,
          value: (e) => e.next?.title ?? ``,
          text: (e) => e.next ? `${e.next.title}, ${e.next.pct}%` : `none ahead`,
          width: `fit`,
        },
      ],
      facets: [{
        id: `has`,
        label: `Has`,
        values: (e) => [
          ...e.waits.length ? [`Waits for you`] : [],
          ...e.bugs.length ? [`Open bugs`] : [],
          ...e.tests.length ? [`Failing tests`] : [],
          ...e.needs ? [] : [`Nothing`],
        ],
        order: [`Waits for you`, `Open bugs`, `Failing tests`, `Nothing`],
      }],
      groupings: [{
        id: `needs`,
        label: `Needs you`,
        group: (e) => e.needs ? { key: `need`, title: `Need you`, rank: 0 } : { key: `quiet`, title: `Quiet`, rank: 1 },
      }],
    },
    se = (e) => p(K).focus === e ? void 0 : G.waitsOf(e),
    ce = { key: (e) => e.ref, columns: [{ id: `title`, label: `Item`, value: (e) => e.title, width: `grow` }] },
    le = {
      key: (e) => e.title,
      columns: [{ id: `title`, label: `Goal`, value: (e) => e.title, width: `grow` }, {
        id: `pct`,
        label: `Done`,
        value: (e) => e.pct,
        text: (e) => `${e.pct}%`,
        width: `narrow`,
        align: `end`,
      }],
      second: (e) => [e.dueSays ? `due ${e.dueSays}` : ``, e.blocked ? `blocked` : ``].filter(Boolean).join(`, `) || void 0,
    }
  {
    let e = (e) => {
        var n = d(),
          o = h(n),
          s = (e) => {
            var n = P()
            l(n, 21, () => p(K).cards, (e) => e.filter, (e, n) => {
              var i = N(), o = g(i)
              let s
              var c = g(o), l = f(c, !0), d = S(c), m = f(d, !0)
              _(o),
                _(i),
                x((e, i) => {
                  s = a(o, 1, `count svelte-1qbhf7f`, null, s, { needs: p(n).filter === `WAITS` && p(n).n > 0 }),
                    t(o, `aria-pressed`, p(K).filter === p(n).filter),
                    t(o, `title`, e),
                    r(l, p(n).n),
                    r(m, i)
                }, [
                  () => p(K).filter === p(n).filter ? `Show every project again` : `Only the projects with ${p(n).label.toLowerCase()}`,
                  () => p(n).label.toLowerCase(),
                ]),
                b(`click`, o, () => G.only(p(K).filter === p(n).filter ? `EVERY` : p(n).filter)),
                u(e, i)
            }),
              _(n),
              u(e, n)
          }
        i(o, (e) => {
          p(K).read && e(s)
        }), u(e, n)
      },
      o = C(() => p(K).phase === `LOADING`)
    k(c, {
      name: `all`,
      title: `Your projects`,
      get line() {
        return p(ae)
      },
      get busy() {
        return p(o)
      },
      row: e,
      children: (e, t) => {
        var a = d(),
          o = h(a),
          s = (e) => {
            var t = F(), n = f(t)
            b(`click`, n, () => G.reload()), u(e, t)
          },
          c = (e) => {
            var t = te(),
              a = h(t),
              o = (e) => {
                var t = I(), n = f(t)
                x(() => r(n, `Reading again failed: ${p(K).error ?? ``}. This is what was read before.`)), u(e, t)
              }
            i(a, (e) => {
              p(K).phase === `FAILED` && e(o)
            })
            var s = S(a, 2),
              c = (e) => {
                var t = L(), n = g(t), i = S(n)
                _(t), x(() => r(n, `${p(K).only ?? ``}. `)), b(`click`, i, () => G.only(`EVERY`)), u(e, t)
              }
            i(s, (e) => {
              p(K).only && e(c)
            })
            var l = S(s, 2)
            {
              let e = (e) => {
                  var t = () => X.get(), n = (e) => X.set(e)
                  {
                    let r = C(() => p(K).focus || null)
                    O(e, {
                      quiet: !0,
                      slice: `projects`,
                      get items() {
                        return p(q)
                      },
                      get spec() {
                        return oe
                      },
                      label: `Your projects, those that need you first`,
                      get view() {
                        return t()
                      },
                      set view(e) {
                        n(e)
                      },
                      get open() {
                        return p(r)
                      },
                      onopen: se,
                      onclose: () => G.waitsAll(),
                      mark: (e) => e.waits.length ? `you` : e.needs ? `todo` : `quiet`,
                      nothing: `No project matches`,
                    })
                  }
                },
                t = (e) => {
                  var t = d(),
                    a = h(t),
                    o = (e) => {
                      let t = C(() => p(J))
                      var a = ee(),
                        o = h(a),
                        s = g(o, !0),
                        c = S(s),
                        l = (e) => {
                          var t = R()
                          t.textContent = ` · this project`, u(e, t)
                        }
                      i(c, (e) => {
                        p(t).here && e(l)
                      }), _(o)
                      var d = S(o, 2),
                        m = (e) => {
                          var r = z()
                          n(r, () => p(t).aboutHtml, !0), _(r), u(e, r)
                        }
                      i(d, (e) => {
                        p(t).about && e(m)
                      })
                      var v = S(d, 2),
                        y = (e) => {
                          var n = B(), i = f(n)
                          x(() => r(i, `Could not be read: ${p(t).error ?? ``}`)), u(e, n)
                        }
                      i(v, (e) => {
                        p(t).error && e(y)
                      })
                      var b = S(v, 2),
                        w = f(b),
                        T = S(b, 4),
                        E = (e) => {
                          W(e, () => p(t).waits, () => p(t).here, () => `What waits for you in ${p(t).name}`, () => `waits`)
                        },
                        D = (e) => {
                          var t = V()
                          u(e, t)
                        }
                      i(T, (e) => {
                        p(t).waits.length ? e(E) : e(D, -1)
                      })
                      var k = S(T, 4),
                        A = (e) => {
                          let n = C(() => Q(`goals`))
                          var r = () => p(n).get(), i = (e) => p(n).set(e)
                          O(e, {
                            quiet: !0,
                            compact: !0,
                            slice: `goals`,
                            get items() {
                              return p(t).goalLines
                            },
                            get spec() {
                              return le
                            },
                            get label() {
                              return `Goals ahead in ${p(t).name ?? ``}`
                            },
                            get view() {
                              return r()
                            },
                            set view(e) {
                              i(e)
                            },
                            nothing: `No goal matches`,
                          })
                        },
                        j = (e) => {
                          var t = H()
                          u(e, t)
                        }
                      i(k, (e) => {
                        p(t).goalLines.length ? e(A) : e(j, -1)
                      })
                      var M = S(k, 4),
                        N = (e) => {
                          W(e, () => p(t).bugs, () => p(t).here, () => `Open bugs in ${p(t).name}`, () => `bugs`)
                        },
                        P = (e) => {
                          var t = U()
                          u(e, t)
                        }
                      i(M, (e) => {
                        p(t).bugs.length ? e(N) : e(P, -1)
                      })
                      var F = S(M, 4),
                        I = (e) => {
                          W(e, () => p(t).tests, () => p(t).here, () => `Failing tests in ${p(t).name}`, () => `tests`)
                        },
                        L = (e) => {
                          var t = U()
                          u(e, t)
                        }
                      i(F, (e) => {
                        p(t).tests.length ? e(I) : e(L, -1)
                      }),
                        x(() => {
                          r(s, p(t).name), r(w, `Last change ${p(t).lastChange ?? `unknown` ?? ``}. ${p(t).says.oldBugs ?? ``}.`)
                        }),
                        u(e, a)
                    }
                  i(a, (e) => {
                    p(J) && e(o)
                  }), u(e, t)
                },
                a = C(() => !!p(J)),
                o = C(() => p(J) ? `The project ${p(J).name}` : ``)
              A(l, {
                get open() {
                  return p(a)
                },
                get label() {
                  return p(o)
                },
                onclose: () => G.waitsAll(),
                part: `projects`,
                list: e,
                detail: t,
                $$slots: { list: !0, detail: !0 },
              })
            }
            u(e, t)
          }
        i(o, (e) => {
          p(K).phase === `FAILED` && !p(K).read ? e(s) : p(K).read && e(c, 1)
        }), u(e, a)
      },
      $$slots: { row: !0, default: !0 },
    })
  }
  e()
}
y([`click`])
export { W as default }
