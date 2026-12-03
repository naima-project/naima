import {
  _t as f,
  At as e,
  at as p,
  bt as m,
  Dt as t,
  gt as h,
  h as g,
  ht as _,
  it as v,
  J as n,
  j as y,
  jt as b,
  K as r,
  M as i,
  Mt as a,
  nt as x,
  Ot as o,
  Q as s,
  rt as S,
  tt as C,
  U as c,
  ut as w,
  vt as T,
  W as l,
  wt as E,
  X as u,
  xt as D,
  yt as O,
  Z as d,
} from "./runtime-Bi5JbOE1.js"
import { Cr as k, fi as M, Lr as A, Mn as j, p as N } from "./core-DG5PlLrL.js"
import { t as P } from "./SpecsPage-DDvt0hPm.js"
import { i as F, r as I } from "./data-DenJGNYz.js"
import { i as L, r as ee, t as R } from "./aut-B3_YdnDP.js"
var z = s(`<span role="mark"><!></span>`),
  B = s(`<em class="generated">(generated)</em>`),
  V = s(`<li><button type="button"><code class="svelte-1xme89m"> </code> <span class="gloss"> <!></span></button></li>`),
  H = s(`<p class="note svelte-1xme89m">These glosses are made from the formula's structure: none is recorded on the property.</p>`),
  U = s(
    `<div class="formula svelte-1xme89m"><pre class="text svelte-1xme89m" aria-label="The formula"><!></pre> <ul class="glosses svelte-1xme89m" aria-label="Its parts explained"></ul> <!></div>`,
  )
function W(e, s) {
  o(s, !0)
  let m = (e, t = a) => {
      var o = d(), f = h(o)
      c(f, 17, t, l, (e, t) => {
        var a = d(),
          o = h(a),
          c = (e) => {
            var n = z()
            let r
            var a = _(n)
            m(a, () => p(t).kids ?? []),
              b(n),
              w((e) => r = i(n, 1, `part svelte-1xme89m`, null, r, { lit: e }), [() => x(p(t).part)]),
              v(`mouseenter`, n, (e) => (e.stopPropagation(), s.onpoint(p(t).part.id))),
              v(`mouseleave`, n, () => s.onpoint(null)),
              u(e, n)
          },
          l = (e) => {
            var r = C()
            w(() => n(r, p(t).text)), u(e, r)
          }
        r(o, (e) => {
          p(t).part ? e(c) : e(l, -1)
        }), u(e, a)
      }), u(e, o)
    },
    g = E(() => {
      let e = (t, n, r) => {
        let i = [], a = t
        for (let t of s.parts.filter((e) => e.parent === r).sort((e, t) => e.from - t.from)) {
          t.from < a || (t.from > a && i.push({ text: s.body.slice(a, t.from) }), i.push({ part: t, kids: e(t.from, t.to, t.id) }), a = t.to)
        }
        return a < n && i.push({ text: s.body.slice(a, n) }), i
      }
      return e(0, s.body.length, null)
    }),
    x = (e) => s.point === e.id
  var S = U(), D = _(S)
  m(_(D), () => p(g)), b(D)
  var O = T(D, 2)
  c(O, 21, () => s.parts, (e) => e.id, (e, t) => {
    var a = V()
    let o
    var c = _(a)
    let l
    var d = _(c),
      m = f(d, !0),
      h = T(d, 2),
      g = _(h, !0),
      S = T(g),
      C = (e) => {
        var t = B()
        u(e, t)
      },
      D = E(() => !p(t).recorded && s.parts.some((e) => e.recorded))
    r(S, (e) => {
      p(D) && e(C)
    }),
      b(h),
      b(c),
      b(a),
      w((e, r) => {
        o = y(a, ``, o, { "padding-inline-start": `${p(t).depth * .9}rem` }), l = i(c, 1, `svelte-1xme89m`, null, l, { lit: e }), n(m, r), n(g, p(t).gloss)
      }, [() => x(p(t)), () => p(t).text.length > 48 ? `${p(t).text.slice(0, 46)}…` : p(t).text]),
      v(`mouseenter`, c, () => s.onpoint(p(t).id)),
      v(`mouseleave`, c, () => s.onpoint(null)),
      v(`focus`, c, () => s.onpoint(p(t).id)),
      v(`blur`, c, () => s.onpoint(null)),
      u(e, a)
  }), b(O)
  var k = T(O, 2),
    A = (e) => {
      var t = H()
      u(e, t)
    },
    j = E(() => s.parts.length && s.parts.every((e) => !e.recorded))
  r(k, (e) => {
    p(j) && e(A)
  }),
    b(S),
    u(e, S),
    t()
}
var G = s(`<p class="muted svelte-n1dp51" role="alert"> </p>`),
  K = s(`<p class="muted svelte-n1dp51" aria-live="polite">Reading the properties…</p>`),
  q = s(`<span class="sep svelte-n1dp51" aria-hidden="true">·</span> <span class="bad svelte-n1dp51"><strong> </strong> do not hold</span>`, 1),
  J = s(`<span class="sep svelte-n1dp51" aria-hidden="true">·</span> <span><strong> </strong> never run</span>`, 1),
  Y = s(`<p class="muted svelte-n1dp51">Open a property to read its formula part by part.</p>`),
  te = s('<p class="muted small svelte-n1dp51">No `says` sentence is recorded: this is the property\'s title.</p>'),
  ne = s(`<p class="comment svelte-n1dp51"> </p>`),
  re = s(`<button type="button" class="svelte-n1dp51"> </button>`),
  ie = s(`<pre class="raw svelte-n1dp51"> </pre>`),
  ae = s(`<p class="muted svelte-n1dp51" role="alert"> </p> <!>`, 1),
  oe = s(`<p><strong> </strong> </p>`),
  se = s(`<p class="muted svelte-n1dp51">Never run.</p>`),
  ce = s(`<li> </li>`),
  le = s(`<li class="muted svelte-n1dp51">and round again</li>`),
  ue = s(`<button type="button" class="svelte-n1dp51">Play it on the model's drawing</button>`),
  de = s(`<h4 class="svelte-n1dp51">Counterexample</h4> <p class="small muted svelte-n1dp51"> </p> <ol class="trail svelte-n1dp51"><!> <!></ol> <!>`, 1),
  fe = s(`<p class="muted svelte-n1dp51">No counterexample is recorded for this run.</p>`),
  pe = s(
    `<header class="dhead svelte-n1dp51"><h3 class="svelte-n1dp51"> </h3> <button type="button" class="ghost svelte-n1dp51" aria-label="Close the property">Close</button></header> <!> <!> <div class="actions svelte-n1dp51"><button type="button" class="svelte-n1dp51">Open the item</button> <!></div> <p class="small muted svelte-n1dp51">Checked on <code class="svelte-n1dp51"> </code> <code class="svelte-n1dp51"> </code>.</p> <!> <h4 class="svelte-n1dp51">Last run</h4> <!> <!>`,
    1,
  ),
  X = s(
    `<div class="headline svelte-n1dp51" data-part="headline"><p class="answer svelte-n1dp51"><span class="first svelte-n1dp51"><strong> </strong> </span> <!> <!></p> <p class="purpose svelte-n1dp51">A property is one sentence a model of the project's behaviour must satisfy, proven by a model checker on every order of events. Those that do not hold come first; open one to read its formula part by part.</p></div> <div class="room svelte-n1dp51"><div class="wrap svelte-n1dp51"><div class="list-pane"><!></div> <div class="detail svelte-n1dp51" aria-live="polite"><!></div></div></div>`,
    1,
  ),
  Z = s(`<div class="specs-properties"><!></div>`)
function Q(a, s) {
  o(s, !0), g(s, `date`, 19, () => j(new Date().toISOString().slice(0, 10)))
  let { specsProperties: d, specsModels: v } = M(),
    y = E(() => d.data.properties.view),
    x = E(() => d.view.rows),
    C = E(() => d.view.property),
    z = E(() => p(C) ? d.readable(p(C)) : null),
    B = (e) => (d.data.models.view.data?.areas ?? []).find((t) => t.path === e)?.name ?? e ?? ``,
    V = D(O(A)),
    H = {
      key: (e) => e.ref,
      columns: [{ id: `says`, label: `Property`, value: (e) => e.says ?? e.title, width: `grow`, column: !0 }, {
        id: `verdict`,
        label: `Last result`,
        value: (e) => e.last?.verdict ?? `never run`,
        width: `narrow`,
        column: !0,
      }, { id: `model`, label: `Model`, value: (e) => B(e.area), width: `fit` }],
      facets: [{ id: `verdict`, label: `Last result`, values: (e) => [e.last?.verdict ?? `never run`] }, {
        id: `model`,
        label: `Model`,
        values: (e) => [B(e.area)],
      }],
    },
    U = E(() => {
      let e = p(C)?.last?.counterexample ? p(C).last : p(C)?.failed
      if (!e?.counterexample) return null
      try {
        return { run: e, ...R(L(e.counterexample)) }
      } catch {
        return { run: e, steps: [], loops: !1 }
      }
    }),
    Q = E(() => {
      let e = p(y).data?.properties ?? [], t = e.filter((e) => e.last?.verdict === `holds`).length, n = e.filter((e) => !e.last).length
      return { all: e.length, holds: t, never: n, not: e.length - t - n }
    })
  {
    let t = E(() => p(y).phase === `LOADING`)
    P(a, {
      at: `SPECS_PROPERTIES`,
      get busy() {
        return p(t)
      },
      children: (t, a) => {
        var o = Z(),
          s = _(o),
          g = (e) => {
            var t = G(), r = f(t)
            w(() => n(r, `The properties could not be read: ${p(y).error ?? ``}`)), u(e, t)
          },
          v = (e) => {
            var t = K()
            u(e, t)
          },
          D = (t) => {
            var a = X(), o = h(a), s = _(o), g = _(s), v = _(g), y = f(v, !0), D = T(v)
            b(g)
            var O = T(g, 2),
              A = (t) => {
                var r = q(), i = T(h(r), 2), a = _(i), o = f(a, !0)
                e(), b(i), w(() => n(o, p(Q).not)), u(t, r)
              }
            r(O, (e) => {
              p(Q).not && e(A)
            })
            var j = T(O, 2),
              M = (t) => {
                var r = J(), i = T(h(r), 2), a = _(i), o = f(a, !0)
                e(), b(i), w(() => n(o, p(Q).never)), u(t, r)
              }
            r(j, (e) => {
              p(Q).never && e(M)
            }),
              b(s),
              e(2),
              b(o)
            var P = T(o, 2), L = _(P), R = _(L), G = _(R)
            {
              let e = E(() => d.view.open || null)
              N(G, {
                quiet: !0,
                slice: `properties`,
                get items() {
                  return p(x)
                },
                get spec() {
                  return H
                },
                label: `The properties, those that do not hold first`,
                get open() {
                  return p(e)
                },
                onopen: (e) => e !== d.view.open && d.openProperty(e),
                mark: (e) => e.last ? e.last.verdict === `holds` ? `hands` : `silent` : `todo`,
                nothing: `No property matches`,
                get view() {
                  return p(V)
                },
                set view(e) {
                  m(V, e, !0)
                },
              })
            }
            b(R)
            var K = T(R, 2),
              Z = _(K),
              $ = (e) => {
                var t = Y()
                u(e, t)
              },
              me = (t) => {
                var a = pe(), o = h(a), s = _(o), m = f(s, !0), g = T(s, 2)
                b(o)
                var v = T(o, 2),
                  y = (e) => {
                    var t = te()
                    u(e, t)
                  }
                r(v, (e) => {
                  p(C).says || e(y)
                })
                var E = T(v, 2),
                  D = (e) => {
                    var t = ne(), r = f(t, !0)
                    w(() => n(r, p(z).comment)), u(e, t)
                  }
                r(E, (e) => {
                  p(z).comment && e(D)
                })
                var O = T(E, 2),
                  A = _(O),
                  j = T(A, 2),
                  M = (e) => {
                    var t = re(), r = f(t)
                    w((e) => n(r, `Its model: ${e ?? ``}`), [() => B(p(C).area)]), S(`click`, t, () => d.showModel()), u(e, t)
                  }
                r(j, (e) => {
                  p(C).area && e(M)
                }), b(O)
                var N = T(O, 2), P = T(_(N)), L = f(P, !0), R = T(P), V = T(R), H = f(V, !0)
                e(), b(N)
                var G = T(N, 2),
                  K = (e) => {
                    var t = ae(),
                      i = h(t),
                      a = f(i, !0),
                      o = T(i, 2),
                      s = (e) => {
                        var t = ie(), r = f(t, !0)
                        w(() => n(r, p(z).body)), u(e, t)
                      }
                    r(o, (e) => {
                      p(z).body && e(s)
                    }),
                      w(() => n(a, p(z).error)),
                      u(e, t)
                  },
                  q = (e) => {
                    W(e, {
                      get body() {
                        return p(z).body
                      },
                      get parts() {
                        return p(z).parts
                      },
                      get point() {
                        return d.view.point
                      },
                      onpoint: (e) => d.pointAt(e),
                    })
                  }
                r(G, (e) => {
                  p(z).error ? e(K) : e(q, -1)
                })
                var J = T(G, 4),
                  Y = (e) => {
                    var t = oe(), r = _(t)
                    let a
                    var o = f(r, !0), s = T(r)
                    b(t),
                      w((e, t, c, l) => {
                        a = i(r, 1, `svelte-n1dp51`, null, a, { ok: p(C).last.verdict === `holds`, bad: p(C).last.verdict !== `holds` }),
                          n(o, p(C).last.verdict),
                          n(
                            s,
                            ` on ${e ?? ``}${t ?? ``}${c ?? ``}${
                              p(C).last.seconds === void 0
                                ? ``
                                : `; ${p(C).last.secondsOf === `run` ? `the run took` : `exploring took`} ${p(C).last.seconds} s`
                            }.
              ${l ?? ``}
              ${p(C).runs ?? ``} ${p(C).runs === 1 ? `run` : `runs`} recorded.`,
                          )
                      }, [
                        () => F(p(C).last.at),
                        () => p(C).last.commit ? `, commit ${p(C).last.commit.slice(0, 7)}` : ``,
                        () => p(C).last.states === void 0 ? `; the size of the state space was not recorded` : `; ${I(p(C).last)}`,
                        () => p(C).last.hidden?.length ? `Hidden before deciding: ${p(C).last.hidden.join(`, `)}.` : ``,
                      ]),
                      u(e, t)
                  },
                  X = (e) => {
                    var t = se()
                    u(e, t)
                  }
                r(J, (e) => {
                  p(C).last ? e(Y) : e(X, -1)
                })
                var Z = T(J, 2),
                  Q = (e) => {
                    var t = de(), i = T(h(t), 2), a = f(i), o = T(i, 2), s = _(o)
                    c(s, 17, () => p(U).steps, l, (e, t) => {
                      var r = ce(), i = f(r, !0)
                      w((e) => n(i, e), [() => ee(p(t).label)]), u(e, r)
                    })
                    var m = T(s, 2),
                      g = (e) => {
                        var t = le()
                        u(e, t)
                      }
                    r(m, (e) => {
                      p(U).loops && e(g)
                    }), b(o)
                    var v = T(o, 2),
                      y = (e) => {
                        var t = ue()
                        S(`click`, t, () => d.playCounterexample()), u(e, t)
                      }
                    r(v, (e) => {
                      p(C).area && e(y)
                    }),
                      w((e) => n(a, `Recorded by the ${p(U).run.verdict ?? ``} run of ${e ?? ``}${p(U).run === p(C).last ? `` : `, before the last run`}.`), [
                        () => F(p(U).run.at),
                      ]),
                      u(e, t)
                  },
                  $ = (e) => {
                    var t = fe()
                    u(e, t)
                  }
                r(Z, (e) => {
                  p(U) ? e(Q) : p(C).last && p(C).last.verdict !== `holds` && e($, 1)
                }),
                  w(() => {
                    n(m, p(C).says ?? p(C).title), n(L, p(C).model), n(R, ` with ${p(C).verifier ?? ``}; the formula is `), n(H, p(C).property)
                  }),
                  S(`click`, g, () => d.close()),
                  S(`click`, A, () => k(p(C).ref, p(x).map((e) => e.ref))),
                  u(t, a)
              }
            r(Z, (e) => {
              !p(C) || !p(z) ? e($) : e(me, -1)
            }),
              b(K),
              b(L),
              b(P),
              w(() => {
                n(y, p(Q).holds), n(D, ` of ${p(Q).all ?? ``} hold`)
              }),
              u(t, a)
          }
        r(s, (e) => {
          p(y).phase === `FAILED` && !p(y).data ? e(g) : p(y).data ? e(D, -1) : e(v, 1)
        }),
          b(o),
          u(t, o)
      },
      $$slots: { default: !0 },
    })
  }
  t()
}
x([`click`])
export { Q as default }
