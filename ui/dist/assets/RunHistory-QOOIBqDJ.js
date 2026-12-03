import {
  $ as e,
  _t as d,
  at as f,
  Dt as t,
  E as n,
  gt as p,
  ht as m,
  J as r,
  jt as h,
  K as i,
  M as a,
  nt as g,
  Ot as o,
  Q as s,
  rt as _,
  U as c,
  ut as v,
  vt as y,
  W as l,
  wt as b,
  X as u,
} from "./runtime-Bi5JbOE1.js"
import { li as x } from "./core-DG5PlLrL.js"
var S = 864e5,
  C = (e) => (e.verdict ?? (e.ok ? `passed` : `failed`)) + (e.from === `status` ? ` (as its status says)` : ``),
  w = (e) => e >= 100 ? `${Math.round(e)} s` : `${Math.round(e * 100) / 100} s`
function T(e) {
  let t = [C(e)]
  return e.seconds !== void 0 && t.push(w(e.seconds)),
    e.states !== void 0 && t.push(`${e.states} states`),
    e.reused && t.push(`carried over from an earlier model`),
    t.push(x(Date.parse(e.at) / 1e3)),
    t.join(`, `)
}
function E(e, t) {
  let n = e.runs.filter((e) => (t.from === void 0 || x(Date.parse(e.at) / 1e3) >= t.from) && (t.to === void 0 || x(Date.parse(e.at) / 1e3) <= t.to)),
    r = Math.max(1, t.width - 36 - 8),
    i = Math.max(1, t.height - 10 - 22),
    a = n.map((e) => Math.floor(Date.parse(e.at) / S)),
    o = a.length ? Math.min(...a) : 0,
    s = Math.max(1, (a.length ? Math.max(...a) : 0) - o),
    c = n.flatMap((e) => e.seconds === void 0 ? [] : [e.seconds]),
    l = c.length ? Math.max(...c, 1e-9) : null,
    u = new Map(),
    d = n.map((n, c) => {
      let d = a[c], f = u.get(d) ?? 0
      u.set(d, f + 1)
      let p = 36 + (a.length === 1 ? r / 2 : (d - o) / s * r) + f * 5,
        m = n.seconds !== void 0 && l !== null ? 10 + i * (1 - n.seconds / l) : 10 + (n.ok ? .15 : .85) * i
      return { x: Math.min(p, t.width - 8), y: m, ok: n.ok, reused: n.reused === !0, says: T(n), ref: e.ref, record: n.record ?? null }
    }),
    f = d.filter((e, t) => n[t].seconds !== void 0),
    p = f.length > 1 ? f.map((e, t) => `${t ? `L` : `M`}${e.x.toFixed(1)} ${e.y.toFixed(1)}`).join(` `) : ``,
    m = n.length ? x(Date.parse(n[0].at) / 1e3) : ``,
    h = n.length ? x(Date.parse(n.at(-1).at) / 1e3) : ``,
    g = n.filter((e) => !e.ok).length,
    _ = n.length
      ? `${e.title}: ${n.length} run${n.length === 1 ? `` : `s`} from ${m} to ${h}, ${g} failing, the last ${C(n.at(-1))}`
      : `${e.title}: no run in these days`
  return {
    ref: e.ref,
    title: e.title,
    width: t.width,
    height: t.height,
    left: 36,
    right: 8,
    top: 10,
    bottom: t.height - 22,
    line: p,
    max: l,
    points: d,
    from: m,
    to: h,
    says: _,
  }
}
var D = e(`<text text-anchor="end" class="svelte-1vpoa0x"> </text><text text-anchor="end" class="svelte-1vpoa0x">0</text>`, 1),
  O = e(`<path class="series svelte-1vpoa0x"></path>`),
  k = e(`<circle r="4"><title> </title></circle>`),
  A = e(`<rect class="bad svelte-1vpoa0x" width="8" height="8"><title> </title></rect>`),
  j = e(`<a class="svelte-1vpoa0x"><circle class="hit svelte-1vpoa0x" r="10"></circle><!></a>`),
  M = e(`<text class="svelte-1vpoa0x"> </text><text text-anchor="end" class="svelte-1vpoa0x"> </text>`, 1),
  N = s(
    `<figure class="history svelte-1vpoa0x"><figcaption class="svelte-1vpoa0x"><a class="svelte-1vpoa0x"> </a></figcaption> <svg role="img" class="svelte-1vpoa0x"><line class="axis svelte-1vpoa0x"></line><line class="axis svelte-1vpoa0x"></line><!><!><!><!></svg></figure>`,
  )
function P(e, s) {
  o(s, !0)
  let g = b(() => E(s.row, { width: 560, height: 120, ...s.from ? { from: s.from } : {}, ...s.to ? { to: s.to } : {} })),
    x = (e) => `#item/${e}`,
    S = (e, t) => {
      s.onopen && (e.preventDefault(), s.onopen(t))
    }
  var C = N(), w = m(C), T = m(w), P = d(T, !0)
  h(w)
  var F = y(w, 2),
    I = m(F),
    L = y(I),
    R = y(L),
    z = (e) => {
      var t = D(), i = p(t), a = d(i), o = y(i)
      v((e) => {
        n(i, `x`, f(g).left - 4), n(i, `y`, f(g).top + 4), r(a, `${e ?? ``} s`), n(o, `x`, f(g).left - 4), n(o, `y`, f(g).bottom)
      }, [() => f(g).max >= 100 ? Math.round(f(g).max) : Math.round(f(g).max * 10) / 10]), u(e, t)
    }
  i(R, (e) => {
    f(g).max !== null && e(z)
  })
  var B = y(R),
    V = (e) => {
      var t = O()
      v(() => n(t, `d`, f(g).line)), u(e, t)
    }
  i(B, (e) => {
    f(g).line && e(V)
  })
  var H = y(B)
  c(H, 17, () => f(g).points, l, (e, t) => {
    var o = j(),
      s = m(o),
      c = y(s),
      l = (e) => {
        var i = k()
        let o
        var s = m(i), c = d(s, !0)
        h(i),
          v(() => {
            o = a(i, 0, `pt svelte-1vpoa0x`, null, o, { carried: f(t).reused }), n(i, `cx`, f(t).x), n(i, `cy`, f(t).y), r(c, f(t).says)
          }),
          u(e, i)
      },
      p = (e) => {
        var i = A(), a = m(i), o = d(a, !0)
        h(i),
          v(() => {
            n(i, `x`, f(t).x - 4), n(i, `y`, f(t).y - 4), r(o, f(t).says)
          }),
          u(e, i)
      }
    i(c, (e) => {
      f(t).ok ? e(l) : e(p, -1)
    }),
      h(o),
      v((e) => {
        n(o, `href`, e), n(o, `aria-label`, f(t).says), n(s, `cx`, f(t).x), n(s, `cy`, f(t).y)
      }, [() => x(f(t).ref)]),
      _(`click`, o, (e) => S(e, f(t).ref)),
      u(e, o)
  })
  var U = y(H),
    W = (e) => {
      var t = M(), i = p(t), a = d(i, !0), o = y(i), s = d(o, !0)
      v(() => {
        n(i, `x`, f(g).left), n(i, `y`, f(g).height - 6), r(a, f(g).from), n(o, `x`, f(g).width - f(g).right), n(o, `y`, f(g).height - 6), r(s, f(g).to)
      }), u(e, t)
    }
  i(U, (e) => {
    f(g).from && e(W)
  }),
    h(F),
    h(C),
    v((e) => {
      n(C, `data-ref`, s.row.ref),
        n(T, `href`, e),
        r(P, s.row.title),
        n(F, `viewBox`, `0 0 ${f(g).width ?? ``} ${f(g).height ?? ``}`),
        n(F, `aria-label`, f(g).says),
        n(I, `x1`, f(g).left),
        n(I, `x2`, f(g).width - f(g).right),
        n(I, `y1`, f(g).bottom),
        n(I, `y2`, f(g).bottom),
        n(L, `x1`, f(g).left),
        n(L, `x2`, f(g).left),
        n(L, `y1`, f(g).top),
        n(L, `y2`, f(g).bottom)
    }, [() => x(s.row.ref)]),
    _(`click`, T, (e) => S(e, s.row.ref)),
    u(e, C),
    t()
}
g([`click`])
export { P as t }
