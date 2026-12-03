import {
  $ as e,
  _t as m,
  At as t,
  at as h,
  Dt as n,
  E as r,
  gt as g,
  H as i,
  h as _,
  ht as v,
  J as a,
  jt as y,
  K as o,
  M as s,
  nt as b,
  Ot as c,
  Q as l,
  rt as x,
  tt as S,
  U as u,
  ut as C,
  vt as w,
  W as d,
  wt as T,
  X as f,
  Z as p,
} from "./runtime-Bi5JbOE1.js"
import { fi as D, Jr as E, y as O } from "./core-DG5PlLrL.js"
import { t as k } from "./Screen-Dnj0-_sr.js"
var A = l(`<th scope="col" class="svelte-137mr8g"> </th>`),
  j = l(`<td> </td>`),
  M = l(`<tr></tr>`),
  N = l(`<div class="scroll svelte-137mr8g"><table class="svelte-137mr8g"><thead><tr></tr></thead><tbody></tbody></table></div>`)
function P(e, r) {
  c(r, !0)
  var i = p(),
    l = g(i),
    _ = (e) => {
      O(e, {
        tone: `muted`,
        children: (e, n) => {
          t()
          var r = S(`No rows.`)
          f(e, r)
        },
        $$slots: { default: !0 },
      })
    },
    b = (e) => {
      var t = N(), n = v(t), i = v(n), o = v(i)
      u(o, 21, () => r.columns, d, (e, t) => {
        var n = A(), r = m(n, !0)
        C(() => a(r, h(t))), f(e, n)
      }),
        y(o),
        y(i)
      var c = w(i)
      u(c, 21, () => r.rows, d, (e, t) => {
        var n = M()
        u(n, 21, () => h(t), d, (e, t) => {
          var n = j()
          let r
          var i = m(n, !0)
          C(() => {
            r = s(n, 1, `svelte-137mr8g`, null, r, { num: typeof h(t) == `number` }), a(i, h(t) ?? ``)
          }), f(e, n)
        }),
          y(n),
          f(e, n)
      }),
        y(c),
        y(n),
        y(t),
        f(e, t)
    }
  o(l, (e) => {
    r.rows.length === 0 ? e(_) : e(b, -1)
  }),
    f(e, i),
    n()
}
var F = e(`<polyline></polyline>`),
  I = l(`<span> </span>`),
  L = l(
    `<figure class="svelte-1xa74og"><svg role="img" class="svelte-1xa74og"></svg> <figcaption class="svelte-1xa74og"><!> <!></figcaption></figure> <details class="svelte-1xa74og"><summary>The numbers</summary> <!></details>`,
    1,
  )
function R(e, i) {
  c(i, !0)
  let l = _(i, `unit`, 3, ``),
    b = T(() => [...new Set(i.series.flatMap((e) => e.points.map((e) => String(e.x))))]),
    x = T(() => i.series.flatMap((e) => e.points.map((e) => e.y))),
    E = T(() => Math.min(0, ...h(x))),
    D = T(() => Math.max(h(E) + 1, ...h(x))),
    k = (e) => h(b).length < 2 ? 300 : h(b).indexOf(String(e)) / (h(b).length - 1) * 600,
    A = (e) => 200 - (e - h(E)) / (h(D) - h(E)) * 200
  var j = p(),
    M = g(j),
    N = (e) => {
      O(e, {
        tone: `muted`,
        children: (e, n) => {
          t()
          var r = S(`No points to draw.`)
          f(e, r)
        },
        $$slots: { default: !0 },
      })
    },
    R = (e) => {
      var n = L(), o = g(n), c = v(o)
      r(c, `viewBox`, `-8 -8 616 216`),
        u(c, 21, () => i.series, d, (e, t, n) => {
          var i = F()
          s(i, 0, `s${n % 4}`, `svelte-1xa74og`), C((e) => r(i, `points`, e), [() => h(t).points.map((e) => `${k(e.x)},${A(e.y)}`).join(` `)]), f(e, i)
        }),
        y(c)
      var p = w(c, 2), _ = v(p)
      u(_, 17, () => i.series, d, (e, t, n) => {
        var r = I()
        s(r, 1, `key s${n % 4}`, `svelte-1xa74og`)
        var i = m(r, !0)
        C(() => a(i, h(t).name)), f(e, r)
      })
      var x = w(_, 2)
      O(x, {
        as: `span`,
        size: `sm`,
        tone: `muted`,
        children: (e, n) => {
          t()
          var r = S()
          C(() => a(r, `${h(E) ?? ``}–${h(D) ?? ``}${l() ? ` ${l()}` : ``}`)), f(e, r)
        },
        $$slots: { default: !0 },
      }),
        y(p),
        y(o)
      var j = w(o, 2), M = w(v(j), 2)
      {
        let e = T(() => [``, ...i.series.map((e) => e.name)]),
          t = T(() => h(b).map((e) => [e, ...i.series.map((t) => t.points.find((t) => String(t.x) === e)?.y ?? null)]))
        P(M, {
          get columns() {
            return h(e)
          },
          get rows() {
            return h(t)
          },
        })
      }
      y(j), C((e) => r(c, `aria-label`, e), [() => i.series.map((e) => e.name).join(`, `)]), f(e, n)
    }
  o(M, (e) => {
    h(x).length === 0 ? e(N) : e(R, -1)
  }),
    f(e, j),
    n()
}
var z = l(`<div class="md svelte-zlca8n"></div>`)
function B(e, t) {
  var n = z()
  i(n, () => t.html, !0), y(n), f(e, n)
}
var ee = l(`<iframe sandbox="allow-scripts allow-forms" referrerpolicy="no-referrer" loading="lazy"></iframe>`)
function V(e, t) {
  let n = _(t, `tall`, 3, !0)
  var i = ee()
  let a
  C(() => {
    r(i, `src`, t.src), r(i, `srcdoc`, t.html), r(i, `title`, t.title), a = s(i, 1, `svelte-h4k2bp`, null, a, { tall: n() })
  }), f(e, i)
}
var H = l(`<span class="badge svelte-m9pqdu">Chosen</span>`),
  U = l(`<figure><figcaption class="svelte-m9pqdu"><!> <!> <!></figcaption> <!></figure>`),
  W = l(`<div class="frames svelte-m9pqdu"></div>`),
  G = l(`<section class="round svelte-m9pqdu"><!> <!> <!></section>`)
function K(e, n) {
  var i = p(), c = g(i)
  u(c, 17, () => n.sections, d, (e, n) => {
    var i = G(), c = v(i)
    O(c, {
      as: `h3`,
      size: `lg`,
      strong: !0,
      children: (e, r) => {
        t()
        var i = S()
        C(() => a(i, h(n).title)), f(e, i)
      },
      $$slots: { default: !0 },
    })
    var l = w(c, 2),
      p = (e) => {
        B(e, {
          get html() {
            return h(n).textHtml
          },
        })
      }
    o(l, (e) => {
      h(n).textHtml && e(p)
    })
    var m = w(l, 2),
      g = (e) => {
        O(e, {
          tone: `muted`,
          children: (e, n) => {
            t()
            var r = S(`No page to show.`)
            f(e, r)
          },
          $$slots: { default: !0 },
        })
      },
      _ = (e) => {
        var r = W()
        u(r, 21, () => h(n).frames, d, (e, r) => {
          var i = U()
          let c
          var l = v(i), u = v(l)
          O(u, {
            as: `span`,
            strong: !0,
            children: (e, n) => {
              t()
              var i = S()
              C(() => a(i, h(r).title)), f(e, i)
            },
            $$slots: { default: !0 },
          })
          var d = w(u, 2),
            p = (e) => {
              var t = H()
              f(e, t)
            }
          o(d, (e) => {
            h(r).chosen && e(p)
          })
          var m = w(d, 2),
            g = (e) => {
              O(e, {
                as: `span`,
                size: `sm`,
                tone: `muted`,
                children: (e, n) => {
                  t()
                  var i = S()
                  C(() => a(i, h(r).note)), f(e, i)
                },
                $$slots: { default: !0 },
              })
            }
          o(m, (e) => {
            h(r).note && e(g)
          }), y(l)
          var _ = w(l, 2)
          {
            let e = T(() => `${h(n).title}: ${h(r).title}`), t = T(() => h(n).frames.length === 1)
            V(_, {
              get src() {
                return h(r).src
              },
              get title() {
                return h(e)
              },
              get tall() {
                return h(t)
              },
            })
          }
          y(i), C(() => c = s(i, 1, `svelte-m9pqdu`, null, c, { chosen: h(r).chosen })), f(e, i)
        }),
          y(r),
          f(e, r)
      }
    o(m, (e) => {
      h(n).frames.length === 0 ? e(g) : e(_, -1)
    }),
      y(i),
      C(() => r(i, `aria-label`, h(n).title)),
      f(e, i)
  }), f(e, i)
}
var q = l(`<li class="svelte-8ywvf0"><!> <!> <!></li>`), J = l(`<ul class="svelte-8ywvf0"></ul>`)
function Y(e, r) {
  c(r, !0)
  var i = p(),
    s = g(i),
    l = (e) => {
      O(e, {
        tone: `muted`,
        children: (e, n) => {
          t()
          var r = S(`Nothing to list.`)
          f(e, r)
        },
        $$slots: { default: !0 },
      })
    },
    m = (e) => {
      var n = J()
      u(n, 21, () => r.items, d, (e, n) => {
        var r = q(), i = v(r)
        O(i, {
          strong: !0,
          children: (e, r) => {
            t()
            var i = S()
            C(() => a(i, h(n).title)), f(e, i)
          },
          $$slots: { default: !0 },
        })
        var s = w(i, 2),
          c = (e) => {
            B(e, {
              get html() {
                return h(n).textHtml
              },
            })
          }
        o(s, (e) => {
          h(n).textHtml && e(c)
        })
        var l = w(s, 2),
          u = (e) => {
            V(e, {
              get src() {
                return h(n).src
              },
              get title() {
                return h(n).title
              },
              tall: !1,
            })
          }
        o(l, (e) => {
          h(n).src && e(u)
        }),
          y(r),
          f(e, r)
      }),
        y(n),
        f(e, n)
    }
  o(s, (e) => {
    r.items.length === 0 ? e(l) : e(m, -1)
  }),
    f(e, i),
    n()
}
var X = l(`<p> </p>`),
  Z = l(`<p class="muted svelte-1tua1f1"> </p>`),
  Q = l(`<p class="risk svelte-1tua1f1"> </p>`),
  te = l(`<li class="svelte-1tua1f1"><span class="dot risk svelte-1tua1f1" aria-hidden="true"></span> </li>`),
  ne = l(`<p class="sub svelte-1tua1f1">No test yet</p> <ul class="rows svelte-1tua1f1"></ul>`, 1),
  re = l(`<p class="fine svelte-1tua1f1">Every entry has a test.</p>`),
  ie = l(`<li class="svelte-1tua1f1"><span class="entry svelte-1tua1f1"> </span><span class="muted svelte-1tua1f1"> </span></li>`),
  ae = l(`<details class="svelte-1tua1f1"><summary class="svelte-1tua1f1"> </summary> <ul class="rows svelte-1tua1f1"></ul></details>`),
  oe = l(`<!> <!>`, 1),
  se = l(`<section class="card svelte-1tua1f1"><h3 class="svelte-1tua1f1"> <span class="count svelte-1tua1f1"> </span></h3> <!> <!></section>`),
  ce = l(
    `<p class="empty svelte-1tua1f1">Nothing to cover yet. A list is declared in the gates' coverage option, and each of its entries then waits for its test here.</p>`,
  ),
  le = l(
    `<section class="lead svelte-1tua1f1" aria-label="Coverage at a glance"><!> <p class="says svelte-1tua1f1"> </p> <p class="where svelte-1tua1f1"><!></p></section> <!>`,
    1,
  )
function ue(e, i) {
  c(i, !0)
  let { shell: l } = D()
  var d = le(),
    p = g(d),
    _ = v(p),
    b = (e) => {
      var t = X(), n = m(t, !0)
      C(() => {
        s(t, 1, `num ${i.view.tone ?? ``}`, `svelte-1tua1f1`), a(n, i.view.number)
      }), f(e, t)
    }
  o(_, (e) => {
    i.view.number && e(b)
  })
  var x = w(_, 2), T = m(x, !0), O = w(x, 2), k = v(O)
  E(k, {
    variant: `ghost`,
    onclick: () => l.go(`GOALS`),
    children: (e, n) => {
      t()
      var r = S(`Epics and features are under their goals, in Goals`)
      f(e, r)
    },
    $$slots: { default: !0 },
  }),
    y(O),
    y(p)
  var A = w(p, 2)
  u(A, 17, () => i.view.lists, (e) => e.name, (e, t) => {
    var n = se(), i = v(n), s = v(i, !0), c = w(s), l = m(c)
    y(i)
    var d = w(i, 2),
      p = (e) => {
        var n = Z(), r = m(n, !0)
        C(() => a(r, h(t).says)), f(e, n)
      }
    o(d, (e) => {
      h(t).says && e(p)
    })
    var _ = w(d, 2),
      b = (e) => {
        var n = Q(), r = m(n)
        C(() => a(r, `This list could not be read: ${h(t).error ?? ``}`)), f(e, n)
      },
      x = (e) => {
        var n = oe(),
          r = g(n),
          i = (e) => {
            var n = ne(), r = w(g(n), 2)
            u(r, 20, () => h(t).missing, (e) => e, (e, t) => {
              var n = te(), r = w(v(n), 1, !0)
              y(n), C(() => a(r, t)), f(e, n)
            }),
              y(r),
              f(e, n)
          },
          s = (e) => {
            var t = re()
            f(e, t)
          }
        o(r, (e) => {
          h(t).missing.length ? e(i) : h(t).total && e(s, 1)
        })
        var c = w(r, 2),
          l = (e) => {
            var n = ae(), r = v(n), i = m(r), o = w(r, 2)
            u(o, 21, () => h(t).proved, (e) => e.entry, (e, t) => {
              var n = ie(), r = v(n), i = m(r, !0), o = w(r), s = m(o, !0)
              y(n),
                C(() => {
                  a(i, h(t).entry), a(s, h(t).by)
                }),
                f(e, n)
            }),
              y(o),
              y(n),
              C(() => a(i, `Proved by a test (${h(t).proved.length ?? ``})`)),
              f(e, n)
          }
        o(c, (e) => {
          h(t).proved.length && e(l)
        }), f(e, n)
      }
    o(_, (e) => {
      h(t).error ? e(b) : e(x, -1)
    }),
      y(n),
      C(() => {
        r(n, `aria-labelledby`, `cov-${h(t).name}`), r(i, `id`, `cov-${h(t).name}`), a(s, h(t).name), a(l, `${h(t).covered ?? ``} of ${h(t).total ?? ``}`)
      }),
      f(e, n)
  }, (e) => {
    var t = ce()
    f(e, t)
  }),
    C(() => a(T, i.view.says)),
    f(e, d),
    n()
}
var de = l(
    `<article class="note svelte-1ocm198"><header class="svelte-1ocm198"><span class="meta"> <code class="svelte-1ocm198"> </code></span> <a href="#diary" class="to svelte-1ocm198">See this day in the Diary</a></header> <!></article>`,
  ),
  fe = l(`<section class="day svelte-1ocm198"><h3 class="svelte-1ocm198"> </h3> <!></section>`),
  pe = l(`<p class="empty svelte-1ocm198">No session note yet. Each working session leaves one when it ends, and it shows here the next day.</p>`)
function me(e, t) {
  c(t, !0)
  let { shell: i, diary: o } = D()
  function s(e) {
    o.reveal(e),
      i.go(`DIARY`),
      requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector(`section.day[data-day="${e}"]`)?.scrollIntoView({ block: `start` })))
  }
  var l = p(), d = g(l)
  u(d, 17, () => t.view.days, (e) => e.day, (e, t) => {
    var n = fe(), i = v(n), o = m(i, !0), c = w(i, 2)
    u(c, 17, () => h(t).notes, (e) => e.key, (e, t) => {
      var n = de(), r = v(n), i = v(r), o = v(i), c = w(o), l = m(c, !0)
      y(i)
      var u = w(i, 2)
      y(r),
        B(w(r, 2), {
          get html() {
            return h(t).html
          },
        }),
        y(n),
        C(() => {
          a(o, `${h(t).time ? `${h(t).time}, ` : ``}on `), a(l, h(t).where)
        }),
        x(`click`, u, (e) => {
          e.preventDefault(), s(h(t).date)
        }),
        f(e, n)
    }),
      y(n),
      C(() => {
        r(n, `aria-labelledby`, `notes-${h(t).day}`), r(i, `id`, `notes-${h(t).day}`), a(o, h(t).day)
      }),
      f(e, n)
  }, (e) => {
    var t = pe()
    f(e, t)
  }),
    f(e, l),
    n()
}
b([`click`])
var he = l(`<li><a class="svelte-zxssd2"> </a></li>`),
  ge = l(`<nav class="tabrow svelte-zxssd2"><ul class="svelte-zxssd2"></ul></nav>`),
  $ = l(`<!> <!>`, 1),
  _e = l(`<div class="lead svelte-zxssd2"><!></div>`),
  ve = l(`<section aria-labelledby="screen-h"><!> <!> <!> <div class="content svelte-zxssd2"><!></div></section>`)
function ye(e, i) {
  c(i, !0)
  let { shell: s, tabs: l, tab: d } = D(),
    _ = T(() => (l.view.data ?? [])[s.view.tab]),
    b = T(() => d.view.data),
    A = T(() => h(b) && `kind` in h(b) ? h(b) : null),
    j = T(() => h(b) && !(`kind` in h(b)) ? h(b) : null)
  var M = p(),
    N = g(M),
    F = (e) => {
      {
        let t = T(() => `view-${h(_).name}`), n = T(() => d.view.phase === `LOADING`)
        k(e, {
          get name() {
            return h(t)
          },
          get title() {
            return h(_).title
          },
          get date() {
            return h(A).date
          },
          get busy() {
            return h(n)
          },
          children: (e, t) => {
            var n = p(),
              r = g(n),
              i = (e) => {
                ue(e, {
                  get view() {
                    return h(A)
                  },
                })
              },
              a = (e) => {
                me(e, {
                  get view() {
                    return h(A)
                  },
                })
              }
            o(r, (e) => {
              h(A).kind === `coverage` ? e(i) : e(a, -1)
            }), f(e, n)
          },
          $$slots: { default: !0 },
        })
      }
    },
    I = (e) => {
      var n = ve(), i = v(n)
      O(i, {
        as: `h2`,
        size: `xl`,
        strong: !0,
        id: `screen-h`,
        children: (e, n) => {
          t()
          var r = S()
          C(() => a(r, h(_).title)), f(e, r)
        },
        $$slots: { default: !0 },
      })
      var c = w(i, 2)
      O(c, {
        tone: `muted`,
        children: (e, n) => {
          t()
          var r = S()
          C(() => a(r, h(_).says)), f(e, r)
        },
        $$slots: { default: !0 },
      })
      var l = w(c, 2),
        p = (e) => {
          var t = ge(), n = v(t)
          u(n, 23, () => h(_).subtabs, (e) => e.name, (e, t, n) => {
            var i = he(), o = v(i), c = m(o, !0)
            y(i),
              C(() => {
                r(o, `href`, `#${h(_).name}/${h(t).name}`),
                  r(o, `title`, h(t).says),
                  r(o, `aria-current`, h(n) === s.view.sub ? `page` : void 0),
                  a(c, h(t).title)
              }),
              x(`click`, o, (e) => {
                e.preventDefault(), s.openSub(h(n))
              }),
              f(e, i)
          }),
            y(n),
            y(t),
            C(() => r(t, `aria-label`, `${h(_).title}: subtabs`)),
            f(e, t)
        }
      o(l, (e) => {
        h(_).subtabs.length && e(p)
      })
      var b = w(l, 2),
        T = v(b),
        D = (e) => {
          O(e, {
            tone: `muted`,
            children: (e, n) => {
              t()
              var r = S()
              C(() => a(r, `Reading ${h(_).title ?? ``}…`)), f(e, r)
            },
            $$slots: { default: !0 },
          })
        },
        k = (e) => {
          var n = $(), r = g(n)
          O(r, {
            tone: `danger`,
            live: `assertive`,
            children: (e, n) => {
              t()
              var r = S()
              C(() => a(r, `${h(_).title ?? ``} could not be read: ${d.view.error ?? ``}`)), f(e, r)
            },
            $$slots: { default: !0 },
          })
          var i = w(r, 2)
          E(i, {
            onclick: () => d.reload(),
            children: (e, n) => {
              t()
              var r = S(`Try again`)
              f(e, r)
            },
            $$slots: { default: !0 },
          }), f(e, n)
        },
        A = (e) => {
          V(e, {
            get src() {
              return h(j).page
            },
            get title() {
              return h(_).title
            },
          })
        },
        M = (e) => {
          V(e, {
            get html() {
              return h(j).html
            },
            get title() {
              return h(_).title
            },
          })
        },
        N = (e) => {
          var t = $(),
            n = g(t),
            r = (e) => {
              var t = _e()
              B(v(t), {
                get html() {
                  return h(j).leadHtml
                },
              }),
                y(t),
                f(e, t)
            }
          o(n, (e) => {
            h(j).leadHtml && e(r)
          })
          var i = w(n, 2),
            a = (e) => {
              K(e, {
                get sections() {
                  return h(j).data.sections
                },
              })
            },
            s = (e) => {
              Y(e, {
                get items() {
                  return h(j).data.items
                },
              })
            },
            c = (e) => {
              P(e, {
                get columns() {
                  return h(j).data.columns
                },
                get rows() {
                  return h(j).data.rows
                },
              })
            },
            l = (e) => {
              R(e, {
                get series() {
                  return h(j).data.series
                },
                get unit() {
                  return h(j).data.unit
                },
              })
            },
            u = (e) => {
              B(e, {
                get html() {
                  return h(j).data.html
                },
              })
            }
          o(i, (e) => {
            h(j).component === `gallery`
              ? e(a)
              : h(j).component === `list`
              ? e(s, 1)
              : h(j).component === `table`
              ? e(c, 2)
              : h(j).component === `chart`
              ? e(l, 3)
              : h(j).component === `markdown` && e(u, 4)
          }), f(e, t)
        }
      o(T, (e) => {
        d.view.phase === `LOADING` && !h(j)
          ? e(D)
          : d.view.phase === `FAILED`
          ? e(k, 1)
          : h(j) && `page` in h(j)
          ? e(A, 2)
          : h(j) && `html` in h(j)
          ? e(M, 3)
          : h(j) && e(N, 4)
      }),
        y(b),
        y(n),
        C(() => r(n, `aria-busy`, d.view.phase === `LOADING`)),
        f(e, n)
    }
  o(N, (e) => {
    h(_) && h(A) ? e(F) : h(_) && e(I, 1)
  }),
    f(e, M),
    n()
}
b([`click`])
export { ye as default }
