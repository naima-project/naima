import {
  _ as p,
  At as e,
  at as m,
  Dt as t,
  E as n,
  et as h,
  g,
  gt as _,
  h as v,
  ht as y,
  J as r,
  jt as b,
  K as i,
  M as a,
  nt as x,
  Ot as o,
  Q as s,
  rt as S,
  tt as C,
  U as c,
  ut as w,
  V as l,
  vt as T,
  W as u,
  wt as E,
  X as d,
  Z as f,
} from "./runtime-Bi5JbOE1.js"
import { Cr as D, fi as A, Pr as O, Tn as k, xr as j, y as M } from "./core-DG5PlLrL.js"
import { t as N } from "./Input-CbyLUdfx.js"
import { t as P } from "./Stack-DbgCN8Od.js"
import { n as F } from "./refs-DaotvPMI.js"
var I = new Set([`$$slots`, `$$events`, `$$legacy`, `label`, `value`, `message`, `invalid`]), L = s(`<!> <!> <!>`, 1)
function R(n, a) {
  let s = h()
  o(a, !0)
  let c = v(a, `value`, 15, ``), l = v(a, `invalid`, 3, !1), u = g(a, I)
  P(n, {
    gap: `xs`,
    children: (t, n) => {
      var o = L(), f = _(o)
      M(f, {
        as: `label`,
        get for() {
          return `${s}-input`
        },
        size: `sm`,
        strong: !0,
        children: (t, n) => {
          e()
          var i = C()
          w(() => r(i, a.label)), d(t, i)
        },
        $$slots: { default: !0 },
      })
      var h = T(f, 2)
      {
        let e = E(() => a.message ? `${s}-message` : void 0)
        N(
          h,
          p(
            {
              get id() {
                return `${s}-input`
              },
              get invalid() {
                return l()
              },
              get "aria-describedby"() {
                return m(e)
              },
            },
            () => u,
            {
              get value() {
                return c()
              },
              set value(e) {
                c(e)
              },
            },
          ),
        )
      }
      var g = T(h, 2),
        v = (t) => {
          {
            let n = E(() => l() ? `danger` : `muted`)
            M(t, {
              get id() {
                return `${s}-message`
              },
              size: `sm`,
              get tone() {
                return m(n)
              },
              live: `polite`,
              children: (t, n) => {
                e()
                var i = C()
                w(() => r(i, a.message)), d(t, i)
              },
              $$slots: { default: !0 },
            })
          }
        }
      i(g, (e) => {
        a.message && e(v)
      }), d(t, o)
    },
    $$slots: { default: !0 },
  }), t()
}
var z = s(`<a><!></a>`)
function B(e, r) {
  o(r, !0)
  let i = v(r, `class`, 3, ``),
    s = A(),
    { shell: c, parts: u, items: f } = s,
    p = E(() =>
      r.to.kind === `item`
        ? O({ kind: `item`, ref: r.to.ref })
        : r.to.kind === `goal`
        ? O({ kind: `screen`, screen: `ROADMAP` })
        : r.to.kind === `worker`
        ? O({ kind: `screen`, screen: `WORKERS` })
        : O({ kind: `screen`, screen: r.to.screen })
    ),
    h = (e, t = 90) => {
      let n = document.querySelector(e)
      n ? n.scrollIntoView({ block: `start`, behavior: k() }) : t > 0 && requestAnimationFrame(() => h(e, t - 1))
    },
    g = (e) => {
      if (!(e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)) {
        if (e.preventDefault(), e.stopPropagation(), r.to.kind === `item`) D(r.to.ref, r.to.among ?? []) || f.show(r.to.ref)
        else if (r.to.kind === `goal`) {
          let e = r.to.gate
          j(),
            u.load([`map`]).then(() => {
              s.readiness.view.gate !== e && s.readiness.open(e), c.go(`ROADMAP`), h(`[data-part="readiness"]`)
            }, () => {})
        } else r.to.kind === `worker` ? (j(), c.go(`WORKERS`)) : (j(), c.go(r.to.screen))
      }
    }
  var _ = z(), x = y(_)
  l(x, () => r.children),
    b(_),
    w(() => {
      a(_, 1, `go ${i() ?? ``}`, `svelte-h1jaol`), n(_, `href`, m(p)), n(_, `aria-label`, r.label), n(_, `title`, r.label), n(_, `data-go`, r.to.kind)
    }),
    S(`click`, _, g),
    d(e, _),
    t()
}
x([`click`])
function V(n, a) {
  o(a, !0)
  let s = v(a, `among`, 19, () => []), l = E(() => F(a.text))
  var p = f(), h = _(p)
  c(h, 17, () => m(l), u, (t, n) => {
    var a = f(),
      o = _(a),
      c = (t) => {
        {
          let i = E(() => ({ kind: `item`, ref: m(n).ref, among: s() }))
          B(t, {
            get to() {
              return m(i)
            },
            children: (t, i) => {
              e()
              var a = C()
              w(() => r(a, m(n).text)), d(t, a)
            },
            $$slots: { default: !0 },
          })
        }
      },
      l = (e) => {
        var t = C()
        w(() => r(t, m(n).text)), d(e, t)
      }
    i(o, (e) => {
      m(n).ref ? e(c) : e(l, -1)
    }), d(t, a)
  }),
    d(n, p),
    t()
}
export { B as n, R as r, V as t }
