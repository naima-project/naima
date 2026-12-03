import {
  _t as l,
  at as u,
  bt as d,
  Dt as e,
  E as t,
  gt as f,
  ht as p,
  J as n,
  jt as m,
  K as r,
  M as i,
  nt as h,
  Ot as a,
  Q as o,
  rt as g,
  ut as _,
  vt as v,
  wt as y,
  X as s,
  xt as b,
  yt as x,
  Z as c,
} from "./runtime-Bi5JbOE1.js"
import { f as C, fi as w, Lr as S, p as T } from "./core-DG5PlLrL.js"
import { t as E } from "./CalmPage-ky7HXUju.js"
import { t as D } from "./Room-CElQGRrA.js"
import { t as O } from "./shown-aG8_PTkq.js"
import { t as k } from "./linked-view-DMsSTuPa.js"
import { a as A, n as ee, o as j, t as M } from "./workers-Dvw-kvNc.js"
var N = o(`<p role="status"> </p>`),
  P = o(`<p class="calm-none svelte-1m52eog">No agent is at work. The work you approve starts here, one agent an item.</p>`),
  te = o(`<p class="muted">It holds no item.</p>`),
  F = o(`<p> </p>`),
  I = o(`<div class="actions"><!></div>`),
  L = o(`<!> <p><button type="button" class="quiet"> </button></p>`, 1),
  ne = o(`<p class="muted">The patch is cut here: it is longer than the page shows.</p>`),
  re = o(`<pre class="patch"> </pre> <!>`, 1),
  R = o(`<p class="muted"> </p>`),
  ie = o(`<p class="muted">Reading the patch…</p>`),
  ae = o(`<p class="muted" data-part="diff"> </p> <!> <!>`, 1),
  oe = o(`<p class="muted">Reading its changes…</p>`),
  se = o(`<p class="muted"> </p> <!> <!> <p class="muted"> </p> <!> <h4>Its changes</h4> <!>`, 1),
  z = o(`<p class="calm-none svelte-1m52eog"> </p>`),
  B = o(`<p class="calm-none svelte-1m52eog">Nothing is waiting to start. The work you approve in a meeting is queued here.</p>`),
  V = o(
    `<!> <!> <section class="next svelte-1m52eog" aria-labelledby="queue-h"><h3 id="queue-h" class="sub svelte-1m52eog">Starts next</h3> <p class="calm-none svelte-1m52eog"> </p> <!></section>`,
    1,
  )
function H(o, h) {
  a(h, !0)
  let { workers: H, items: U, filters: W } = w(),
    G = y(() => H.view),
    K = y(() => u(G).phase === `STARTING` || u(G).phase === `RUNNING`),
    q = O(`ITEM`),
    J = y(() => u(G).lanes.find((e) => e.branch === u(G).peeked) ?? null),
    Y = b(x(S)),
    X = k(W, `workers`, { get: () => u(Y), set: (e) => d(Y, e, !0) }),
    Z = b(x(S)),
    Q = b(x(S)),
    $ = b(x(S)),
    ce = { working: `hands`, silent: `silent`, finished: `check`, preparing: `todo` },
    le = {
      key: (e) => e.branch,
      columns: [
        {
          id: `items`,
          label: `Working on`,
          value: (e) => e.items.length ? e.items.map((e) => e.title).join(`; `) : `No item`,
          width: `grow`,
          column: !0,
        },
        { id: `state`, label: `State`, value: (e) => e.stateWords, width: `fit` },
        { id: `worked`, label: `For`, value: (e) => e.worked ?? ``, width: `narrow`, column: !0 },
        { id: `branch`, label: `Branch`, value: (e) => e.branch.replace(/^worker\//, ``), width: `fit`, optional: !0 },
      ],
      facets: [{ id: `state`, label: `State`, values: (e) => [e.stateWords.replace(/ for .*$/, ``)] }],
    },
    ue = {
      key: (e) => e.id,
      columns: [{ id: `title`, label: `Item`, value: (e) => e.title, width: `grow`, column: !0 }, {
        id: `start`,
        label: `Starts`,
        value: (e) => +!e.start,
        text: (e) => e.start ? `now` : `queued`,
        width: `narrow`,
        column: !0,
      }, { id: `why`, label: `Why here`, value: (e) => A(e), width: `fit`, optional: !0 }],
    },
    de = { key: (e) => e.ref, columns: [{ id: `title`, label: `Item`, value: (e) => e.title, width: `grow` }], second: (e) => e.done ? `Done` : void 0 },
    fe = {
      key: (e) => e.path,
      columns: [{ id: `path`, label: `File`, value: (e) => e.path, width: `grow` }, {
        id: `n`,
        label: `Lines`,
        value: (e) => (e.added ?? 0) + (e.removed ?? 0),
        text: (e) => e.added === null ? `binary` : `+${e.added}${e.removed === null ? `` : ` −${e.removed}`}`,
        width: `narrow`,
        align: `end`,
        descFirst: !0,
      }],
    }
  {
    let e = y(() => u(G).ready ? j(u(G).lanes) : `Reading the workers…`), a = y(() => !u(G).ready || u(K))
    E(o, {
      name: `workers-screen`,
      title: `Workers`,
      get line() {
        return u(e)
      },
      get busy() {
        return u(a)
      },
      children: (e, a) => {
        var o = V(),
          h = f(o),
          b = (e) => {
            var t = N()
            let r
            var a = l(t, !0)
            _(() => {
              r = i(t, 1, `says svelte-1m52eog`, null, r, { failed: u(G).phase === `FAILED` }), n(a, u(G).says)
            }), s(e, t)
          }
        r(h, (e) => {
          u(G).says && e(b)
        })
        var x = v(h, 2),
          S = (e) => {
            var t = P()
            s(e, t)
          },
          w = (e) => {
            {
              let i = (e) => {
                  var t = () => X.get(), n = (e) => X.set(e)
                  {
                    let r = y(() => u(G).peeked || null)
                    T(e, {
                      quiet: !0,
                      slice: `workers`,
                      get items() {
                        return u(G).lanes
                      },
                      get spec() {
                        return le
                      },
                      label: `The agents at work, the ones that need you first`,
                      get view() {
                        return t()
                      },
                      set view(e) {
                        n(e)
                      },
                      get open() {
                        return u(r)
                      },
                      onopen: (e) => e !== u(G).peeked && H.peek(e),
                      onclose: () => u(J) && H.peek(u(J).branch),
                      mark: (e) => ce[e.state],
                      nothing: `No worker matches`,
                    })
                  }
                },
                a = (e) => {
                  var i = c(),
                    a = f(i),
                    o = (e) => {
                      var i = se(),
                        a = f(i),
                        o = l(a),
                        h = v(a, 2),
                        b = (e) => {
                          {
                            let t = y(() => q ? (e) => U.show(e) : void 0)
                            T(e, {
                              quiet: !0,
                              compact: !0,
                              slice: `its items`,
                              get items() {
                                return u(J).items
                              },
                              get spec() {
                                return de
                              },
                              label: `Its items`,
                              mark: (e) => e.done ? `check` : `todo`,
                              get onopen() {
                                return u(t)
                              },
                              nothing: `No item matches`,
                              get view() {
                                return u(Q)
                              },
                              set view(e) {
                                d(Q, e, !0)
                              },
                            })
                          }
                        },
                        x = (e) => {
                          var t = te()
                          s(e, t)
                        }
                      r(h, (e) => {
                        u(J).items.length ? e(b) : e(x, -1)
                      })
                      var S = v(h, 2),
                        w = (e) => {
                          var t = F(), r = l(t)
                          _((e, t) => n(r, `Now ${e ?? ``}${t ?? ``}${u(J).stepAge ? `, said ${u(J).stepAge}` : ``}.`), [
                            () => u(J).step.charAt(0).toLowerCase(),
                            () => u(J).step.slice(1),
                          ]), s(e, t)
                        }
                      r(S, (e) => {
                        u(J).step && e(w)
                      })
                      var E = v(S, 2),
                        D = l(E, !0),
                        O = v(E, 2),
                        k = (e) => {
                          var t = I(), n = p(t)
                          {
                            let e = y(() => !u(G).can)
                            C(n, {
                              label: `Free its items`,
                              hint: `They go back to the queue, for another agent to take`,
                              variant: `primary`,
                              get disabled() {
                                return u(e)
                              },
                              why: `A release is under way`,
                              onclick: () => H.release(u(J).branch),
                            })
                          }
                          m(t), s(e, t)
                        }
                      r(O, (e) => {
                        u(J).releasable && e(k)
                      })
                      var A = v(O, 4),
                        j = (e) => {
                          let i = y(() => u(G).diff.data)
                          var a = ae(),
                            o = f(a),
                            h = l(o),
                            b = v(o, 2),
                            x = (e) => {
                              var r = L(), a = f(r)
                              {
                                let e = y(() => u(G).patchOf && u(G).patchOf !== `*` ? u(G).patchOf : null)
                                T(a, {
                                  quiet: !0,
                                  compact: !0,
                                  slice: `its files`,
                                  get items() {
                                    return u(i).files
                                  },
                                  get spec() {
                                    return fe
                                  },
                                  label: `The files it changed`,
                                  get open() {
                                    return u(e)
                                  },
                                  column: !1,
                                  onopen: (e) => H.showPatch(e),
                                  onclose: () => u(G).patchOf && H.showPatch(u(G).patchOf),
                                  nothing: `No file matches`,
                                  get view() {
                                    return u($)
                                  },
                                  set view(e) {
                                    d($, e, !0)
                                  },
                                })
                              }
                              var o = v(a, 2), c = p(o), h = l(c, !0)
                              m(o),
                                _(() => {
                                  t(c, `aria-expanded`, u(G).patchOf === `*`), n(h, u(G).patchOf === `*` ? `Hide the patch` : `The whole patch`)
                                }),
                                g(`click`, c, () => H.showPatch(`*`)),
                                s(e, r)
                            }
                          r(b, (e) => {
                            u(i).files.length && e(x)
                          })
                          var S = v(b, 2),
                            C = (e) => {
                              var t = c(),
                                i = f(t),
                                a = (e) => {
                                  var t = re(),
                                    i = f(t),
                                    a = l(i, !0),
                                    o = v(i, 2),
                                    c = (e) => {
                                      var t = ne()
                                      s(e, t)
                                    }
                                  r(o, (e) => {
                                    u(G).patch.data.cut && e(c)
                                  }),
                                    _(() => n(a, u(G).patch.data.patch)),
                                    s(e, t)
                                },
                                o = (e) => {
                                  var t = R(), r = l(t)
                                  _(() => n(r, `The patch could not be read: ${u(G).patch.error ?? ``}`)), s(e, t)
                                },
                                d = (e) => {
                                  var t = ie()
                                  s(e, t)
                                }
                              r(i, (e) => {
                                u(G).patch.data?.patch === void 0 ? u(G).patch.error ? e(o, 1) : e(d, -1) : e(a)
                              }), s(e, t)
                            }
                          r(S, (e) => {
                            u(G).patchOf && e(C)
                          }),
                            _((e, t) => n(h, `${e ?? ``}${t ?? ``}`), [() => ee(u(i)), () => u(i).last ? ` · last ${u(i).last.hash.slice(0, 9)}` : ``]),
                            s(e, a)
                        },
                        N = (e) => {
                          var t = R(), r = l(t)
                          _(() => n(r, `Its changes could not be read: ${u(G).diff.error ?? ``}`)), s(e, t)
                        },
                        P = (e) => {
                          var t = oe()
                          s(e, t)
                        }
                      r(A, (e) => {
                        u(G).diff.data && u(G).diff.data.branch === u(J).branch ? e(j) : u(G).diff.error ? e(N, 1) : e(P, -1)
                      }),
                        _((e) => {
                          n(o, `${u(J).stateWords ?? ``} · ${u(J).branch ?? ``}`), n(D, e)
                        }, [
                          () =>
                            [
                              u(J).worked ? `Working on it for ${u(J).worked}` : ``,
                              u(J).last ? `last change ${u(J).last.age}: ${u(J).last.subject}` : `no change yet`,
                              u(J).ahead ? M(u(J).ahead) : ``,
                            ].filter(Boolean).join(` · `),
                        ]),
                        s(e, i)
                    }
                  r(a, (e) => {
                    u(J) && e(o)
                  }), s(e, i)
                },
                o = y(() => !!u(J)),
                h = y(() => u(J) ? `The worker ${u(J).branch}` : ``)
              D(e, {
                get open() {
                  return u(o)
                },
                get label() {
                  return u(h)
                },
                onclose: () => u(J) && H.peek(u(J).branch),
                part: `lanes`,
                list: i,
                detail: a,
                $$slots: { list: !0, detail: !0 },
              })
            }
          }
        r(x, (e) => {
          u(G).ready && !u(G).lanes.length ? e(S) : u(G).ready && e(w, 1)
        })
        var E = v(x, 2),
          O = v(p(E), 2),
          k = l(O, !0),
          A = v(O, 2),
          j = (e) => {
            var t = z(), r = l(t)
            _(() => n(r, `What starts next could not be read: ${u(G).queueError ?? ``}`)), s(e, t)
          },
          W = (e) => {
            var t = B()
            s(e, t)
          },
          K = (e) => {
            {
              let t = y(() =>
                q
                  ? (e) => {
                    let t = u(G).queue.find((t) => t.id === e)
                    t && U.show(t.ref)
                  }
                  : void 0
              )
              T(e, {
                quiet: !0,
                slice: `starts next`,
                get items() {
                  return u(G).queue
                },
                get spec() {
                  return ue
                },
                label: `What starts next, in the order work starts`,
                get onopen() {
                  return u(t)
                },
                mark: (e) => e.start ? `todo` : `quiet`,
                nothing: `Nothing matches`,
                get view() {
                  return u(Z)
                },
                set view(e) {
                  d(Z, e, !0)
                },
              })
            }
          }
        r(A, (e) => {
          u(G).queueError ? e(j) : u(G).queue.length ? e(K, -1) : e(W, 1)
        }),
          m(E),
          _(() => n(k, u(G).places)),
          s(e, o)
      },
      $$slots: { default: !0 },
    })
  }
  e()
}
h([`click`])
export { H as default }
