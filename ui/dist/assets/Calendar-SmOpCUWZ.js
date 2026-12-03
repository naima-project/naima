import {
  _t as f,
  At as e,
  at as p,
  Dt as t,
  E as n,
  gt as m,
  ht as h,
  it as g,
  J as r,
  jt as _,
  K as i,
  M as a,
  mt as v,
  nt as y,
  Ot as o,
  Q as s,
  rt as b,
  U as c,
  ut as x,
  vt as S,
  W as l,
  wt as C,
  X as u,
  Z as d,
} from "./runtime-Bi5JbOE1.js"
import { fi as ne, Ft as ee, It as te, Nt as w, Pt as T, qr as re } from "./core-DG5PlLrL.js"
var ie = s(`<th scope="col" class="svelte-ywqcyc"> </th>`),
  ae = s(`<li><button type="button"><span class="mk svelte-ywqcyc" aria-hidden="true"></span><span class="lb svelte-ywqcyc"> </span></button></li>`),
  oe = s(`<td><button class="n svelte-ywqcyc" type="button" data-part="calview-day"> </button> <ul class="things svelte-ywqcyc"></ul></td>`),
  se = s(`<td class="empty svelte-ywqcyc"></td>`),
  ce = s(`<tr></tr>`),
  E = s(
    `<span class="row svelte-ywqcyc"><span class="mk svelte-ywqcyc" aria-hidden="true"></span><span class="lb svelte-ywqcyc"> </span><span class="sub svelte-ywqcyc"> </span></span>`,
  ),
  D = s(`<li><!></li>`),
  le = s(`<ul class="svelte-ywqcyc"></ul> <p class="hint svelte-ywqcyc">Drop one on a day to give it that date.</p>`, 1),
  ue = s(`<p class="hint svelte-ywqcyc">Every meeting has its day.</p>`),
  de = s(`<p class="says svelte-ywqcyc" role="status"> </p>`),
  O = s(`<li class="svelte-ywqcyc"><span aria-hidden="true"><span class="mk svelte-ywqcyc"></span></span> </li>`),
  fe = s(
    `<section class="calview svelte-ywqcyc" aria-labelledby="calview-h" data-part="calendar-view"><p class="caption svelte-ywqcyc" data-part="calview-caption">Everything with a date, on one grid. Pick a day to see the project then; take a meeting from the side and drop it on a day to schedule it.</p> <p class="head svelte-ywqcyc"><button class="quiet step svelte-ywqcyc" type="button">‹</button> <span class="period svelte-ywqcyc" id="calview-h"> </span> <button class="quiet step svelte-ywqcyc" type="button">›</button> <button class="quiet svelte-ywqcyc" type="button" data-part="calview-today">Today</button> <span class="fill svelte-ywqcyc"></span> <span class="modes" role="group" aria-label="What the grid shows"><button class="quiet mode svelte-ywqcyc" type="button">Month</button> <button class="quiet mode svelte-ywqcyc" type="button">Week</button></span></p> <div class="rule svelte-ywqcyc" aria-hidden="true"></div> <div class="body svelte-ywqcyc"><table class="grid svelte-ywqcyc" aria-labelledby="calview-h"><thead><tr></tr></thead><tbody></tbody></table> <aside class="side svelte-ywqcyc" aria-labelledby="calview-side-h" data-part="calview-side"><h3 id="calview-side-h" class="svelte-ywqcyc">To schedule</h3> <!> <!></aside></div> <ul class="legend svelte-ywqcyc" data-part="calview-legend" aria-label="The marks"></ul></section>`,
  )
function k(s, y) {
  o(y, !0)
  let { calView: k } = ne(), A = C(() => k.view), j = C(() => p(A).held !== null), M = C(() => p(A).held?.over ?? ``), N = null
  function pe(e, t) {
    return N ? (document.elementFromPoint(N.x + e, N.y + t)?.closest(`td[data-day]`))?.dataset.day ?? `` : ``
  }
  let me = (e) => (t, n, r) => {
      if (!p(j) && !r && !k.grab(e)) return
      let i = pe(t, n)
      k.over(i), r && (i ? k.drop() : k.cancel())
    },
    P = (e) => (t) => {
      if (!p(j) && !k.grab(e)) return
      let n = { left: -1, right: 1, up: -7, down: 7 }[t]
      k.over(ee(p(M) || p(A).today, n))
    },
    F = (e) => () => {
      p(j) ? k.drop() : k.grab(e)
    }
  function I(e) {
    e.key === `Escape` && p(j) && (e.preventDefault(), e.stopPropagation(), k.cancel())
  }
  var L = fe()
  g(`pointerdown`, v, (e) => N = { x: e.clientX, y: e.clientY }), g(`keydown`, v, I)
  var R = S(h(L), 2), z = h(R), B = S(z, 2), he = f(B, !0), V = S(B, 2), H = S(V, 2), U = S(H, 4), W = h(U), G = S(W, 2)
  _(U), _(R)
  var K = S(R, 4), q = h(K), J = h(q), Y = h(J)
  c(Y, 21, () => w, l, (e, t, i) => {
    var a = ie(), o = f(a, !0)
    x((e) => {
      n(a, `abbr`, T[i]), r(o, e)
    }, [() => T[i].slice(0, 3)]), u(e, a)
  }),
    _(Y),
    _(J)
  var X = S(J)
  c(X, 21, () => p(A).weeks, l, (e, t) => {
    var o = ce()
    c(o, 21, () => p(t), l, (e, t) => {
      var o = d(),
        s = m(o),
        l = (e) => {
          let i = C(() => p(A).things(p(t).day))
          var o = oe()
          let s
          var l = h(o), d = f(l, !0), m = S(l, 2)
          c(m, 21, () => p(i), (e) => e.key, (e, i) => {
            var o = ae(), s = h(o)
            let c
            var l = S(h(s)), d = f(l, !0)
            _(s),
              _(o),
              x((e) => {
                c = a(s, 1, `thing ${p(i).kind ?? ``}`, `svelte-ywqcyc`, c, { done: p(i).done, due: p(i).state === `due`, missed: p(i).state === `missed` }),
                  n(s, `data-kind`, p(i).kind),
                  n(s, `data-ref`, p(i).ref),
                  n(s, `data-state`, p(i).state),
                  n(s, `data-bring`, e),
                  n(s, `aria-label`, p(i).says),
                  n(s, `title`, p(i).says),
                  r(d, p(i).label)
              }, [
                () =>
                  p(i).kind === `meeting` ? JSON.stringify({ kind: `meeting`, id: p(i).ref, label: p(i).says, text: `${p(i).says}, on ${p(t).day}` }) : void 0,
              ]),
              b(`click`, s, () => k.pickThing(p(t).day, p(i))),
              u(e, o)
          }),
            _(m),
            _(o),
            x((e) => {
              n(o, `data-day`, p(t).day),
                s = a(o, 1, `svelte-ywqcyc`, null, s, { today: p(t).day === p(A).today, picked: p(t).day === p(A).day, over: p(t).day === p(M) }),
                n(l, `aria-label`, e),
                r(d, p(t).n)
            }, [() => te(p(t).day)]),
            b(`click`, l, () => k.pickDay(p(t).day)),
            u(e, o)
        },
        g = (e) => {
          var t = se()
          u(e, t)
        }
      i(s, (e) => {
        p(t) ? e(l) : e(g, -1)
      }), u(e, o)
    }),
      _(o),
      u(e, o)
  }),
    _(X),
    _(q)
  var Z = S(q, 2),
    Q = S(h(Z), 2),
    ge = (t) => {
      var i = le(), o = m(i)
      c(o, 21, () => p(A).waiting, (e) => e.name, (e, t) => {
        var i = D()
        let o
        var s = h(i)
        {
          let e = C(() => me(p(t).name)), n = C(() => P(p(t).name)), i = C(() => F(p(t).name))
          re(s, {
            get label() {
              return `${p(t).label ?? ``}: ${p(t).title ?? ``}`
            },
            moves: [`left`, `right`, `up`, `down`],
            buttons: !1,
            get ontravel() {
              return p(e)
            },
            get onmove() {
              return p(n)
            },
            get onpress() {
              return p(i)
            },
            children: (e, n) => {
              var i = E(), a = S(h(i)), o = f(a, !0), s = S(a), c = f(s, !0)
              _(i),
                x(() => {
                  r(o, p(t).label), r(c, p(t).title)
                }),
                u(e, i)
            },
            $$slots: { default: !0 },
          })
        }
        _(i),
          x(() => {
            o = a(i, 1, `wait svelte-ywqcyc`, null, o, { held: p(A).held?.name === p(t).name }), n(i, `data-meeting`, p(t).name)
          }),
          u(e, i)
      }),
        _(o),
        e(2),
        u(t, i)
    },
    _e = (e) => {
      var t = ue()
      u(e, t)
    }
  i(Q, (e) => {
    p(A).waiting.length ? e(ge) : e(_e, -1)
  })
  var ve = S(Q, 2),
    ye = (e) => {
      var t = de(), n = f(t, !0)
      x(() => r(n, p(A).says)), u(e, t)
    }
  i(ve, (e) => {
    p(A).says && e(ye)
  }),
    _(Z),
    _(K)
  var $ = S(K, 2)
  c($, 21, () => p(A).legend, (e) => e.kind, (e, t) => {
    var n = O(), i = h(n), o = S(i, 1, !0)
    _(n),
      x(() => {
        a(i, 1, `thing ${p(t).kind ?? ``} sw`, `svelte-ywqcyc`), r(o, p(t).says)
      }),
      u(e, n)
  }),
    _($),
    _(L),
    x(() => {
      n(L, `data-mode`, p(A).mode),
        n(z, `aria-label`, `The ${p(A).mode === `MONTH` ? `month` : `week`} before`),
        r(he, p(A).words),
        n(V, `aria-label`, `The ${p(A).mode === `MONTH` ? `month` : `week`} after`),
        n(W, `aria-pressed`, p(A).mode === `MONTH`),
        n(G, `aria-pressed`, p(A).mode === `WEEK`)
    }),
    b(`click`, z, () => k.step(-1)),
    b(`click`, V, () => k.step(1)),
    b(`click`, H, () => k.step(0)),
    b(`click`, W, () => k.showMonth()),
    b(`click`, G, () => k.showWeek()),
    u(s, L),
    t()
}
y([`click`])
function A(e) {
  k(e, {})
}
export { A as default }
