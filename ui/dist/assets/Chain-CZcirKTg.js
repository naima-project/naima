import {
  _t as d,
  at as f,
  Dt as e,
  dt as p,
  E as t,
  h as m,
  ht as h,
  J as n,
  jt as g,
  K as r,
  M as i,
  N as a,
  nt as _,
  Ot as o,
  Q as s,
  rt as v,
  st as y,
  U as c,
  ut as b,
  W as l,
  wt as x,
  X as u,
} from "./runtime-Bi5JbOE1.js"
import { Cr as S, fi as C } from "./core-DG5PlLrL.js"
import { t as w } from "./refs-DaotvPMI.js"
import { c as T, i as E, l as D, o as O, s as k } from "./specs-BDqXaVEG.js"
var A = (e) => e === `closed` ? `item` : e === `properties` ? `property` : e.replace(/s$/, ``),
  j = (e) => e === `owner` ? `the owner` : e === `agent` ? `an agent` : e || ``
function M(e, t) {
  let n = j(e.askedBy), r = e.askedOn ? ` on ${O(e.askedOn, t)}` : ``
  return { says: `“${e.title}” is a requirement${n ? `, asked by ${n}${r}` : r ? `, filed${r}` : ``}.`, ref: e.ref, tone: `plain` }
}
function N(e, t) {
  for (let n of e.specifications) {
    let e = n.versions.find((e) => e.ref === t)
    if (e) return { row: n, version: e.version }
  }
  return null
}
function P(e, t) {
  return t.specs.map((t) => {
    let n = N(e, t.ref)
    return { says: `It is stated in the specification ${n ? `${n.row.spec}, version ${n.version}` : t.title}.`, ref: t.ref, tone: `plain` }
  })
}
function F(e, t, n) {
  let r = e.kind === `property`
      ? `It is checked by the property “${e.title}”, on ${T(e.model ?? ``)}.`
      : e.kind === `metric`
      ? `It is measured by the metric ${e.metric}, through the test “${e.title}”.`
      : e.kind === `test`
      ? `It is checked by the test “${e.title}”.`
      : `It is checked by “${e.title}”.`,
    i = E(e, t, n),
    a = e.kind === `property` ? `The property` : e.kind === `other` ? `The check` : `The test`,
    o = i.state === `holds`
      ? { says: `${a} ${i.says}.`, ref: e.ref, tone: `fine` }
      : i.state === `stale`
      ? { says: `${i.says.charAt(0).toUpperCase()}${i.says.slice(1)}.`, ref: e.ref, tone: `stale` }
      : i.state === `fails`
      ? { says: `${a} does not hold: ${i.says}.`, ref: e.ref, tone: `broken` }
      : { says: `${a} has not passed yet: ${i.says}.`, ref: e.ref, tone: `broken` }
  return [{ says: r, ref: e.ref, tone: `plain` }, o]
}
function I(e, t, n, r, i) {
  let a = [M(t, r), ...P(e, t)], o = i ? t.checks.filter((e) => e.ref === i) : t.checks
  t.checks.length || a.push({ says: `No property or test checks this requirement yet.`, tone: `broken` })
  for (let e of o) a.push(...F(e, n, r))
  if (!i) { for (let e of t.satisfiedBy) a.push({ says: `It is delivered by the ${A(e.type)} “${e.title}”.`, ref: e.ref, tone: `plain` }) }
  return a
}
function L(e, t, n) {
  let r = k(e), i = n ? Number(n.slice(0, 4)) : void 0, a = e.requirements.find((e) => e.ref === t)
  if (a) return I(e, a, r, i)
  let o = N(e, t)
  if (o) {
    let { row: n, version: a } = o,
      s = n.versions.find((e) => e.version === a),
      c = [{
        says: `This is version ${a} of the specification ${n.spec}, ${s.status}${
          n.current && s.status !== `current` ? `; the current version is ${n.current}` : ``
        }.`,
        ref: t,
        tone: s.status === `superseded` ? `stale` : `plain`,
      }],
      l = e.requirements.filter((e) => e.specs.some((e) => n.versions.some((t) => t.ref === e.ref)))
    l.length || c.push({ says: `No requirement is linked to this specification yet.`, tone: `broken` })
    for (let e of l) {
      let t = D(e, r, i)
      c.push({
        says: `It states the requirement “${e.title}”: ${t.says}.`,
        ref: e.ref,
        tone: t.mark === `proven` ? `fine` : t.mark === `stale` ? `stale` : `broken`,
      })
    }
    for (let e of n.followedBy) {
      c.push({
        says: `The ${A(e.type)} “${e.title}” follows version ${e.version}${e.open ? `` : `, done`}${
          e.open && e.version !== a && n.current ? `; check it against ${n.current}` : ``
        }.`,
        ref: e.ref,
        tone: e.open && n.versions.find((t) => t.version === e.version)?.status === `superseded` ? `stale` : `plain`,
      })
    }
    return c
  }
  let s = e.requirements.filter((e) => e.checks.some((e) => e.ref === t))
  if (s.length) return s.flatMap((n) => I(e, n, r, i, t))
  let c = r.props.get(t), l = e.tests.find((e) => e.ref === t), u = t.startsWith(`properties/`) || !!c, d = t.startsWith(`tests/`) || !!l
  if (!u && !d) return []
  let f = c?.[0],
    p = u
      ? {
        id: f?.id ?? ``,
        ref: t,
        type: `properties`,
        title: f?.title ?? t,
        status: f?.status ?? ``,
        kind: `property`,
        passes: f?.status === `holds`,
        fails: !1,
        model: f?.model ?? ``,
      }
      : {
        id: ``,
        ref: t,
        type: `tests`,
        title: l?.title ?? t,
        status: l?.status ?? ``,
        kind: `test`,
        passes: l?.status === `passed`,
        fails: l?.status === `failed`,
      }
  return [{ says: `No requirement is linked to this ${u ? `property` : `test`} yet.`, tone: `broken` }, ...F(p, r, i)]
}
var R = /^(requirements|specs|properties|tests)\//,
  z = s(`<p class="muted svelte-1ql6vih" aria-live="polite"> </p>`),
  B = s(`<p class="muted svelte-1ql6vih">Nothing links this item to a requirement or a check.</p>`),
  V = s(`<a class="svelte-1ql6vih"> </a>`),
  H = s(`<span class="svelte-1ql6vih"> </span>`),
  U = s(`<li><!></li>`),
  W = s(`<ol class="svelte-1ql6vih"></ol>`),
  G = s(`<section class="chain svelte-1ql6vih" data-part="chain" aria-label="From what was asked to what was checked"><!></section>`)
function K(s, _) {
  o(_, !0)
  let T = m(_, `onopen`, 3, (e) => S(e)), E = C()
  p(() => void y(() => E.parts.load([`specs`]).catch(() => {})))
  let D = x(() => E.specs)
  p(() => {
    f(D) && y(() => f(D).want())
  })
  let O = new Date().toISOString().slice(0, 10), k = x(() => f(D)?.view.data ? L(f(D).view.data, _.of, O) : [])
  var A = G(),
    j = h(A),
    M = (e) => {
      var t = z(), r = d(t, !0)
      b(() => n(r, f(D)?.view.phase === `FAILED` ? `The chain cannot be read: ${f(D).view.error}` : `Reading the chain…`)), u(e, t)
    },
    N = (e) => {
      var t = B()
      u(e, t)
    },
    P = (e) => {
      var o = W()
      c(o, 21, () => f(k), l, (e, o) => {
        var s = U(),
          c = h(s),
          l = (e) => {
            var r = V(), i = d(r, !0)
            b((e) => {
              t(r, `href`, e), n(i, f(o).says)
            }, [() => w(f(o).ref)]),
              v(`click`, r, (e) => {
                e.preventDefault(), T()(f(o).ref)
              }),
              u(e, r)
          },
          p = (e) => {
            var t = H(), r = d(t, !0)
            b(() => n(r, f(o).says)), u(e, t)
          }
        r(c, (e) => {
          f(o).ref ? e(l) : e(p, -1)
        }),
          g(s),
          b(() => i(s, 1, a(f(o).tone), `svelte-1ql6vih`)),
          u(e, s)
      }),
        g(o),
        u(e, o)
    }
  r(j, (e) => {
    f(D)?.view.data ? f(k).length ? e(P, -1) : e(N, 1) : e(M)
  }),
    g(A),
    u(s, A),
    e()
}
_([`click`])
export { K as t, R as n }
