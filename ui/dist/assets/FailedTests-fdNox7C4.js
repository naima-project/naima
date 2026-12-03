import {
  $ as e,
  _ as m,
  _t as h,
  at as g,
  bt as _,
  Dt as t,
  E as n,
  gt as v,
  ht as y,
  J as r,
  j as b,
  jt as x,
  K as i,
  M as a,
  Mt as o,
  N as s,
  nt as S,
  Ot as c,
  Q as l,
  rt as C,
  U as u,
  ut as w,
  vt as T,
  W as d,
  wt as E,
  X as f,
  xt as D,
  yt as O,
  Z as p,
} from "./runtime-Bi5JbOE1.js"
import { Cr as k, fi as j, Lr as A, p as M } from "./core-DG5PlLrL.js"
import { t as N } from "./RunHistory-QOOIBqDJ.js"
import { t as P } from "./ZoomAxis-DM09NcEG.js"
import { t as F } from "./linked-view-DMsSTuPa.js"
import { t as I } from "./rows-CI_ZVgcN.js"
import { a as L, c as R, n as z, s as B } from "./calm-jTIHzASl.js"
import { t as V } from "./Wall-ouPRVYgw.js"
import { t as ee } from "./Beside-3qgyI4Zr.js"
var H = e(`<line y1="3" y2="14"><title> </title></line>`), U = e(`<svg class="day svelte-121ld3t" height="22" role="img"><!><!></svg>`)
function W(e, i) {
  c(i, !0)
  let o = E(() => i.axis.end + (i.axis.segments[0] ? i.axis.segments[0].x0 : 0)),
    s = E(() => ({ ...i.axis.ruler, marks: i.axis.ruler.marks.filter((e) => e.level === `commit`).map((e) => ({ ...e, label: null })) }))
  var l = U(), d = y(l)
  P(d, {
    get ruler() {
      return g(s)
    },
    y: 20,
    labelY: 22,
    toward: `up`,
  })
  var p = T(d)
  u(p, 17, () => i.commits, (e) => e.hash, (e, t) => {
    var i = H()
    let o
    var s = y(i), c = h(s, !0)
    x(i),
      w(() => {
        o = a(i, 0, `mark svelte-121ld3t`, null, o, { cur: g(t).cur }), n(i, `data-commit`, g(t).hash), n(i, `x1`, g(t).x), n(i, `x2`, g(t).x), r(c, g(t).says)
      }),
      f(e, i)
  }),
    x(l),
    w(() => {
      n(l, `width`, g(o)), n(l, `viewBox`, `0 0 ${g(o) ?? ``} 22`), n(l, `aria-label`, i.says), n(l, `data-count`, i.commits.length)
    }),
    f(e, l),
    t()
}
var G = (e, t = o) => {
    var s = J(), c = y(s), l = y(c), p = h(l, !0), m = T(l, 2), _ = h(m, !0), v = T(m, 2)
    let S
    var C = h(v, !0)
    x(c)
    var E = T(c)
    u(E, 17, () => t().cells, d, (e, t) => {
      var r = q(),
        o = y(r),
        s = y(o),
        c = (e) => {
          var n = K()
          let r
          w(() => r = b(n, ``, r, { height: `${g(t).height ?? ``}%` })), f(e, n)
        }
      i(s, (e) => {
        g(t).height && e(c)
      }),
        x(o),
        x(r),
        w(() => {
          a(o, 1, `mv ${g(t).trend ?? ``}`, `svelte-u7m6hc`), n(o, `title`, g(t).says), n(o, `aria-label`, g(t).says)
        }),
        f(e, r)
    }),
      x(s),
      w(() => {
        r(p, t().kind), r(_, t().title), S = a(v, 1, `small svelte-u7m6hc`, null, S, { "bad-t": t().falling, muted: !t().falling }), r(C, t().now)
      }),
      f(e, s)
  },
  K = l(`<b class="svelte-u7m6hc"></b>`),
  q = l(`<td class="svelte-u7m6hc"><i role="img"><!></i></td>`),
  J = l(
    `<tr><th class="name svelte-u7m6hc" scope="row"><span class="label svelte-u7m6hc"> </span> <strong class="svelte-u7m6hc"> </strong> <span> </span></th><!></tr>`,
  ),
  Y = l(`<p class="muted svelte-u7m6hc"> </p>`),
  X = l(`<p class="muted svelte-u7m6hc" data-stale=""> </p>`),
  te = l(`<section class="card svelte-u7m6hc"><p class="svelte-u7m6hc"> </p> <!></section>`),
  ne = l(`<th scope="col"><button type="button" class="svelte-u7m6hc"> </button></th>`),
  re = l(`<td class="svelte-u7m6hc"><!></td>`),
  ie = l(`<tr class="commits svelte-u7m6hc"><th class="name small muted svelte-u7m6hc" scope="row">Commits</th><!></tr>`),
  ae = l(`<td class="svelte-u7m6hc"><i role="img"></i></td>`),
  oe = l(
    `<tr><th class="name svelte-u7m6hc" scope="row"><span class="label svelte-u7m6hc"> </span><a><strong class="svelte-u7m6hc"> </strong></a> <span class="small bad-t svelte-u7m6hc"> </span></th><!></tr>`,
  ),
  se = l(`<tr><th class="name muted small svelte-u7m6hc">Nothing fails at this moment.</th></tr>`),
  ce = l(`<tr><th class="name svelte-u7m6hc" scope="row"><span class="label svelte-u7m6hc"> </span><strong class="svelte-u7m6hc"> </strong></th><!></tr>`),
  le = l(
    `<tr class="sep svelte-u7m6hc"><th class="name svelte-u7m6hc" scope="colgroup"><h3 class="svelte-u7m6hc">Recovered this week <span class="muted svelte-u7m6hc"> </span></h3></th></tr> <!>`,
    1,
  ),
  ue = l(`<tr><th class="name muted small svelte-u7m6hc">None got worse this week.</th></tr>`),
  de = l(`<td class="svelte-u7m6hc"> </td>`),
  fe = l(`<tfoot class="svelte-u7m6hc"><tr><td class="small foot svelte-u7m6hc">Failures that day</td><!></tr></tfoot>`),
  pe = l(`<span class="svelte-u7m6hc"><i></i> </span>`),
  me = l(`<span class="svelte-u7m6hc">under each day, how many commits it holds: click it to show each commit</span>`),
  he = l(`<span class="svelte-u7m6hc">bar height: the day's value</span>`),
  ge = l(
    `<!> <section class="card svelte-u7m6hc"><div class="table-box svelte-u7m6hc"><table class="mx svelte-u7m6hc"><thead class="svelte-u7m6hc"><tr><th class="name svelte-u7m6hc"><span class="vh svelte-u7m6hc">Test</span></th><!></tr><!></thead><tbody><tr class="sep svelte-u7m6hc"><th class="name svelte-u7m6hc" scope="colgroup"><h3 class="svelte-u7m6hc">Failing now <span class="muted svelte-u7m6hc"> </span></h3></th></tr><!><!><tr class="sep svelte-u7m6hc"><th class="name svelte-u7m6hc" scope="colgroup"><h3 class="svelte-u7m6hc">Metrics getting worse <span class="muted svelte-u7m6hc"> </span></h3></th></tr><!></tbody><!></table></div> <div class="key small muted svelte-u7m6hc"><!> <!> <span class="svelte-u7m6hc">a day number picks that day as the moment, like the rail</span> <!></div></section>`,
    1,
  ),
  _e = l(`<div class="failed svelte-u7m6hc"><!> <!></div>`)
function ve(e, o) {
  c(o, !0)
  let l = E(() => o.screen.view),
    p = E(() => g(l).matrix),
    m = E(() => (g(p)?.days.length ?? 0) + 1),
    _ = { ok: `passed`, bad: `failed`, none: `not run`, worse: `metric worse than the day before`, better: `better`, same: `the same` },
    b = E(() => g(l).marks),
    { items: S } = j(),
    D = (e) => `#item/${e}`,
    O = (e, t) => {
      e.preventDefault(), k(t) || S.open(t)
    }
  var A = _e(),
    M = y(A),
    N = (e) => {
      var t = Y(), n = h(t, !0)
      w(() => r(n, g(p).range)), f(e, t)
    }
  i(M, (e) => {
    g(p) && !g(l).quiet && e(N)
  })
  var P = T(M, 2),
    F = (e) => {},
    I = (e) => {
      var t = te(),
        n = y(t),
        a = h(n, !0),
        o = T(n, 2),
        s = (e) => {
          var t = X(), n = h(t, !0)
          w(() => r(n, g(l).staleLine)), f(e, t)
        }
      i(o, (e) => {
        g(l).staleLine && e(s)
      }),
        x(t),
        w(() => r(a, g(l).quietLine)),
        f(e, t)
    },
    L = (e) => {
      var t = ge(),
        c = v(t),
        S = (e) => {
          var t = X(), n = h(t, !0)
          w(() => r(n, g(l).staleLine)), f(e, t)
        }
      i(c, (e) => {
        g(l).staleLine && e(S)
      })
      var k = T(c, 2), A = y(k), j = y(A), M = y(j), N = y(M), P = T(y(N))
      u(P, 17, () => g(p).days, (e) => e.day, (e, t) => {
        var i = ne()
        let s
        var c = y(i), l = h(c, !0)
        x(i),
          w(() => {
            s = a(i, 1, `svelte-u7m6hc`, null, s, { we: g(t).weekend, cur: g(t).day === g(p).moment }),
              c.disabled = g(t).later,
              n(c, `aria-label`, g(t).says),
              n(c, `aria-pressed`, g(t).day === g(p).moment),
              r(l, g(t).n)
          }),
          C(`click`, c, () => o.screen.pickDay(g(t).day)),
          f(e, i)
      }), x(N)
      var F = T(N),
        I = (e) => {
          var t = ie(), n = T(y(t))
          u(n, 17, () => g(l).strip.days, (e) => e.day, (e, t) => {
            var n = re(),
              r = y(n),
              a = (e) => {
                W(e, {
                  get axis() {
                    return g(t).axis
                  },
                  get commits() {
                    return g(t).commits
                  },
                  get says() {
                    return g(t).says
                  },
                })
              }
            i(r, (e) => {
              g(t).axis.segments.length && e(a)
            }),
              x(n),
              f(e, n)
          }),
            x(t),
            f(e, t)
        }
      i(F, (e) => {
        g(l).strip?.n && e(I)
      }), x(M)
      var L = T(M), R = y(L), z = y(R), B = y(z), V = T(y(B)), ee = h(V, !0)
      x(B), x(z), x(R)
      var H = T(R)
      u(H, 17, () => g(p).failing, (e) => e.ref, (e, t) => {
        var i = oe(), o = y(i), c = y(o), l = h(c, !0), p = T(c), m = y(p), _ = h(m, !0)
        x(p)
        var v = T(p, 2), b = h(v, !0)
        x(o)
        var S = T(o)
        u(S, 17, () => g(t).cells, d, (e, t) => {
          var r = ae(), i = h(r)
          w(() => {
            a(i, 1, s(g(t).cell), `svelte-u7m6hc`), n(i, `title`, g(t).says), n(i, `aria-label`, g(t).says)
          }), f(e, r)
        }),
          x(i),
          w((e) => {
            r(l, g(t).kind), n(p, `href`, e), r(_, g(t).title), r(b, g(t).lastFailed)
          }, [() => D(g(t).ref)]),
          C(`click`, p, (e) => O(e, g(t).ref)),
          f(e, i)
      }, (e) => {
        var t = se(), r = h(t)
        w(() => n(r, `colspan`, g(m))), f(e, t)
      })
      var U = T(H),
        K = (e) => {
          var t = le(), i = v(t), o = y(i), c = y(o), l = T(y(c)), _ = h(l, !0)
          x(c), x(o), x(i)
          var b = T(i, 2)
          u(b, 17, () => g(p).recovered, (e) => e.ref, (e, t) => {
            var i = ce(), o = y(i), c = y(o), l = h(c, !0), p = T(c), m = h(p, !0)
            x(o)
            var _ = T(o)
            u(_, 17, () => g(t).cells, d, (e, t) => {
              var r = ae(), i = h(r)
              w(() => {
                a(i, 1, s(g(t).cell), `svelte-u7m6hc`), n(i, `title`, g(t).says), n(i, `aria-label`, g(t).says)
              }), f(e, r)
            }),
              x(i),
              w(() => {
                r(l, g(t).kind), r(m, g(t).title)
              }),
              f(e, i)
          }),
            w(() => {
              n(o, `colspan`, g(m)), r(_, g(p).recovered.length)
            }),
            f(e, t)
        }
      i(U, (e) => {
        g(p).recovered.length && e(K)
      })
      var q = T(U), J = y(q), Y = y(J), te = T(y(Y)), _e = h(te, !0)
      x(Y), x(J), x(q)
      var ve = T(q)
      u(ve, 17, () => g(p).worse, (e) => e.name, (e, t) => {
        G(e, () => g(t))
      }, (e) => {
        var t = ue(), r = h(t)
        w(() => n(r, `colspan`, g(m))), f(e, t)
      }), x(L)
      var ye = T(L),
        be = (e) => {
          var t = fe(), n = y(t), i = T(y(n))
          u(i, 17, () => g(p).perDay, d, (e, t) => {
            var n = de(), i = h(n, !0)
            w(() => r(i, g(t) || ``)), f(e, n)
          }),
            x(n),
            x(t),
            f(e, t)
        },
        xe = E(() => g(p).perDay.some((e) => e))
      i(ye, (e) => {
        g(xe) && e(be)
      }),
        x(j),
        x(A)
      var Z = T(A, 2), Q = y(Z)
      u(Q, 16, () => g(b), (e) => e, (e, t) => {
        var n = pe(), i = y(n), o = T(i, 1, !0)
        x(n),
          w(() => {
            a(i, 1, s(t === `none` ? `` : t), `svelte-u7m6hc`), r(o, _[t])
          }),
          f(e, n)
      })
      var $ = T(Q, 2),
        Se = (e) => {
          var t = me()
          f(e, t)
        }
      i($, (e) => {
        g(l).strip?.n && e(Se)
      })
      var Ce = T($, 4),
        we = (e) => {
          var t = he()
          f(e, t)
        }
      i(Ce, (e) => {
        g(p).worse.length && e(we)
      }),
        x(Z),
        x(k),
        w(() => {
          n(z, `colspan`, g(m)), r(ee, g(p).failing.length), n(J, `colspan`, g(m)), r(_e, g(p).worse.length)
        }),
        f(e, t)
    }
  i(P, (e) => {
    g(p) ? g(l).quiet ? e(I, 1) : e(L, -1) : e(F)
  }),
    x(A),
    f(e, A),
    t()
}
S([`click`])
var ye = l(`<p class="svelte-11p9mah"><button class="go svelte-11p9mah" type="button">Try again</button></p>`),
  be = l(`<p role="alert" class="svelte-11p9mah"> </p>`),
  xe = l(`<!> <!>`, 1),
  Z = l(`<p data-part="action" class="svelte-11p9mah"> </p>`),
  Q = l(`<div class="runs svelte-11p9mah"><!></div>`),
  $ = l(
    `<p data-part="since" class="svelte-11p9mah"> </p> <!> <!> <p class="svelte-11p9mah"><button class="go svelte-11p9mah" type="button" data-part="its-page">Its page <span aria-hidden="true">→</span></button></p>`,
    1,
  ),
  Se = l(`<p class="muted svelte-11p9mah">No test or property has a recorded run yet.</p>`),
  Ce = l(
    `<!> <div class="deeper svelte-11p9mah"><section aria-label="The last 14 days"><button type="button" class="more svelte-11p9mah"> </button> <!></section> <section aria-label="The history of every test and property"><button type="button" class="more svelte-11p9mah"> </button> <!></section></div>`,
    1,
  )
function we(e, a) {
  c(a, !0)
  let { items: o, time: s, filters: l } = j(),
    d = (e) => e ? { from: e.from, to: e.to } : {},
    b = E(() => a.screen.view),
    S = E(() => g(b).clean),
    k = D(null),
    P = D(O({ ...A, group: `head`, folded: [`Passes again this week`] })),
    H = F(l, `failed_tests`, { get: () => g(P), set: (e) => _(P, e, !0) }),
    U = E(() => (g(S)?.groups ?? []).flatMap((e) => e.entries.map((t) => ({ e: t, g: e })))),
    W = E(() =>
      I(
        g(U).map(({ e, g: t }, n) => ({
          key: e.ref,
          text: e.title,
          aside: e.kicker,
          mark: L(B(t.tone)),
          more: [e.line],
          ...n === 0 || g(U)[n - 1].g.key !== t.key ? { head: t.title } : {},
        })),
      )
    ),
    G = E(() => g(U).find(({ e }) => e.ref === g(k)) ?? null),
    K = E(() => g(G) ? a.screen.testPanel(g(G).e.ref) : null),
    q = (e) => g(S)?.groups.find((t) => t.key === e)?.entries.length ?? 0,
    J = E(() => q(`you`) + q(`now`)),
    Y = E(() => [{ n: q(`you`), tone: `you` }, { n: q(`now`), tone: `now` }, { n: q(`again`), tone: `fine` }]),
    X = E(() =>
      g(b).phase === `FAILED` && !g(S)
        ? `The test runs could not be read: ${g(b).error}`
        : g(S)
        ? `${g(S).lead.status ? `${g(S).lead.status} ` : ``}${g(S).lead.says}`
        : `Reading the test runs…`
    )
  {
    let t = (e) => {
        var t = xe(),
          n = v(t),
          o = (e) => {
            var t = ye(), n = h(t)
            C(`click`, n, () => a.screen.reload()), f(e, t)
          }
        i(n, (e) => {
          g(b).phase === `FAILED` && !g(S) && e(o)
        })
        var s = T(n, 2),
          c = (e) => {
            var t = be(), n = h(t)
            w(() => r(n, `Reading again failed: ${g(b).error ?? ``}. This is what was read before.`)), f(e, t)
          }
        i(s, (e) => {
          g(b).phase === `FAILED` && g(S) && e(c)
        }), f(e, t)
      },
      c = E(() => g(S) ? String(g(J)) : ``),
      l = E(() => g(b).phase === `LOADING`)
    V(e, {
      name: `failed-screen`,
      title: `Tests`,
      get date() {
        return g(b).dateLine
      },
      get parts() {
        return g(Y)
      },
      get n() {
        return g(c)
      },
      get says() {
        return g(X)
      },
      get busy() {
        return g(l)
      },
      more: t,
      children: (e, t) => {
        var c = p(),
          l = v(c),
          D = (e) => {
            var t = Ce(),
              c = v(t),
              l = (e) => {
                {
                  let t = (e) => {
                      var t = () => H.get(), n = (e) => H.set(e)
                      {
                        let r = E(() => ({ ...z(`Kind`, `Where it stands`), ranges: [R] }))
                        M(e, {
                          quiet: !0,
                          get items() {
                            return g(W)
                          },
                          get spec() {
                            return g(r)
                          },
                          label: `The tests and properties that fail, and those that pass again`,
                          get slice() {
                            return `tests · ${g(J) ?? ``} failing`
                          },
                          get view() {
                            return t()
                          },
                          set view(e) {
                            n(e)
                          },
                          get open() {
                            return g(k)
                          },
                          onopen: (e) => _(k, e, !0),
                          onclose: () => _(k, null),
                          mark: (e) => e.mark,
                          nothing: `No test matches`,
                        })
                      }
                    },
                    n = (e) => {
                      var t = p(),
                        n = v(t),
                        a = (e) => {
                          var t = $(),
                            n = v(t),
                            a = h(n, !0),
                            c = T(n, 2),
                            l = (e) => {
                              var t = Z(), n = h(t, !0)
                              w(() => r(n, g(G).e.action)), f(e, t)
                            }
                          i(c, (e) => {
                            g(G).e.action && e(l)
                          })
                          var u = T(c, 2),
                            p = (e) => {
                              var t = Q(), n = y(t)
                              {
                                let e = E(() => d(s.view.window))
                                N(
                                  n,
                                  m(
                                    {
                                      get row() {
                                        return g(K).history
                                      },
                                    },
                                    () => g(e),
                                    { onopen: (e) => o.show(e) },
                                  ),
                                )
                              }
                              x(t), f(e, t)
                            }
                          i(u, (e) => {
                            g(K)?.history && e(p)
                          })
                          var _ = T(u, 2), b = h(_)
                          w(() => r(a, g(G).e.line)), C(`click`, b, () => o.show(g(G).e.ref)), f(e, t)
                        }
                      i(n, (e) => {
                        g(G) && e(a)
                      }), f(e, t)
                    },
                    a = E(() => !!g(G)),
                    c = E(() => g(G) ? `${g(G).e.kicker} · ${g(G).g.title.toLowerCase()}` : ``),
                    l = E(() => g(G)?.e.title ?? ``)
                  ee(e, {
                    get open() {
                      return g(a)
                    },
                    get kind() {
                      return g(c)
                    },
                    get title() {
                      return g(l)
                    },
                    onclose: () => _(k, null),
                    list: t,
                    detail: n,
                    $$slots: { list: !0, detail: !0 },
                  })
                }
              }
            i(c, (e) => {
              g(W).length && e(l)
            })
            var S = T(c, 2),
              D = y(S),
              O = y(D),
              A = h(O, !0),
              j = T(O, 2),
              P = (e) => {
                ve(e, {
                  get screen() {
                    return a.screen
                  },
                })
              }
            i(j, (e) => {
              g(b).days && e(P)
            }), x(D)
            var F = T(D, 2),
              I = y(F),
              L = h(I, !0),
              B = T(I, 2),
              V = (e) => {
                var t = p(), n = v(t)
                u(n, 17, () => g(b).histories, (e) => e.ref, (e, t) => {
                  {
                    let n = E(() => d(s.view.window))
                    N(
                      e,
                      m(
                        {
                          get row() {
                            return g(t)
                          },
                        },
                        () => g(n),
                        { onopen: (e) => o.show(e) },
                      ),
                    )
                  }
                }, (e) => {
                  var t = Se()
                  f(e, t)
                }), f(e, t)
              }
            i(B, (e) => {
              g(b).history && e(V)
            }),
              x(F),
              x(S),
              w(() => {
                n(O, `aria-expanded`, g(b).days),
                  r(A, g(b).days ? `Hide the last 14 days` : `The last 14 days, day by day`),
                  n(I, `aria-expanded`, g(b).history),
                  r(L, g(b).history ? `Hide every test's runs` : `Every test and property, run by run`)
              }),
              C(`click`, O, () => a.screen.showDays(!g(b).days)),
              C(`click`, I, () => a.screen.showHistory(!g(b).history)),
              f(e, t)
          }
        i(l, (e) => {
          g(S) && e(D)
        }), f(e, c)
      },
      $$slots: { more: !0, default: !0 },
    })
  }
  t()
}
S([`click`])
export { we as default }
