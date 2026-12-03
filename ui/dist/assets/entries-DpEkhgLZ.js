import { at as e, bt as t, xt as n } from "./runtime-Bi5JbOE1.js"
import { Br as r, ri as o, Ur as i, Vr as a } from "./core-DG5PlLrL.js"
var s = (e) => `naima-folds-${e}`,
  c = (e) => {
    try {
      let t = JSON.parse(localStorage.getItem(e) ?? `[]`)
      return Array.isArray(t) ? t.filter((e) => typeof e == `string`) : []
    } catch {
      return []
    }
  },
  l = (e, t) => {
    try {
      localStorage.setItem(e, JSON.stringify(t))
    } catch {}
  },
  u = class {
    #e
    #t
    #n = n(new Set())
    constructor(e, n = typeof localStorage < `u`) {
      this.#e = e, this.#t = n, n && t(this.#n, new Set(c(s(e))))
    }
    get turned() {
      return e(this.#n)
    }
    shows(t) {
      return t.folds === e(this.#n).has(t.key)
    }
    toggle(n) {
      let r = new Set(e(this.#n))
      r.delete(n) || r.add(n), t(this.#n, r), this.#t && l(s(this.#e), [...r])
    }
    reset() {
      t(this.#n, new Set()), this.#t && l(s(this.#e), [])
    }
  },
  d = (e) => e.split(`/`)[0] ?? ``
function f(e) {
  if (e) return e === `owner` ? { value: `owner`, label: `The owner` } : e === `agent` ? { value: `agent`, label: `An agent` } : { value: e, label: e }
}
function p(e) {
  if (e) return e === `main` || e === `master` ? { value: e, label: `The trunk` } : { value: e, label: e.replace(/^(line|worker)\//, ``) }
}
function m(e, t) {
  return e ? { value: e, label: t.get(e) ?? e } : void 0
}
function h(e, t, n, r) {
  let i = n?.type ?? d(e.ref)
  return {
    key: e.ref,
    kind: { value: i, label: o(`${i}/x`).label },
    goal: m(n?.gate, r),
    line: p(n?.line),
    who: f(n?.askedBy),
    status: { value: t.key, label: t.title.replace(/,.*$/, ``) },
    text: `${e.title} ${e.kicker} ${e.line} ${e.ref}`,
  }
}
function g(e, t, n = new Map()) {
  let r = new Map(t.map((e) => [e.ref, e]))
  return e.flatMap((e) => e.entries.map((t) => h(t, e, r.get(t.ref), n)))
}
function _(e, t, n, o, s, c = new Map()) {
  let l = n ? g(n.groups, o, c) : null, u = t ? g(t.groups, o, c) : null, d = i(u, s), f = t ? { ...t, groups: a(t.groups, d) } : null
  return { clean: f, source: { screen: e, facts: l, shown: f ? r(f.groups) : 0 } }
}
export { _ as t, u as n }
