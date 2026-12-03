import { t as e } from "./rolldown-runtime-DK3Fl9T5.js"
var t = e({
    Acceptor: () => P,
    Ambiguous: () => l,
    DecodeError: () => u,
    NotQuiescent: () => o,
    Overflow: () => i,
    Reject: () => s,
    Rejected: () => c,
    StepError: () => n,
    StepLimit: () => a,
    Undefined: () => r,
    allowed: () => Q,
    decode: () => oe,
    encode: () => ae,
    initial: () => Z,
    inputs: () => ue,
    internals: () => te,
    mcrl2Label: () => se,
    outputs: () => J,
    quiescent: () => de,
    start: () => X,
    stateBytes: () => q,
    stateKey: () => le,
    step: () => $,
  }),
  n = class extends Error {
    constructor(e) {
      super(e), this.name = new.target.name
    }
  },
  r = class extends n {},
  i = class extends n {},
  a = class extends n {},
  o = class extends n {},
  s = class extends Error {
    entry
    constructor(e) {
      super(JSON.stringify(e)), this.name = new.target.name, this.entry = e
    }
  },
  c = class extends s {},
  l = class extends s {},
  u = class extends Error {
    constructor(e) {
      super(e), this.name = `DecodeError`
    }
  }
function d(e, t, n, r) {
  if (e < t || e > n) throw new i(r + ` = ` + e + ` does not fit [` + t + `, ` + n + `]`)
  return e
}
function f(e, t) {
  return typeof e == `string` ? v[e] - v[t] : typeof e == `boolean` ? !!e - +!!t : e < t ? -1 : +(e > t)
}
function p(e, t) {
  let n = [], r = e, i = t
  for (;;) {
    if (Array.isArray(r)) n.push([r, i, 0])
    else {
      let e = f(r, i)
      if (e !== 0) return e < 0 ? -1 : 1
    }
    for (;;) {
      let e = n[n.length - 1]
      if (e === void 0) return 0
      let [t, a, o] = e
      if (o >= t.length || o >= a.length) { if (n.pop(), t.length !== a.length) return t.length < a.length ? -1 : 1 }
      else {
        e[2] = o + 1, r = t[o], i = a[o]
        break
      }
    }
  }
}
function m(e, t) {
  return e === t || Array.isArray(e) && p(e, t) === 0
}
function h(e) {
  return typeof e == `number` ? String(e) : JSON.stringify(e)
}
var ee = class e {
  d
  m
  r
  constructor(e) {
    this.d = e, this.m = new Map(), this.r = null
  }
  get(e) {
    let t = this.m.get(h(e))
    return t === void 0 ? this.d : t[1]
  }
  set(e, t) {
    this.r !== null && d(t, this.r[0], this.r[1], this.r[2]), m(t, this.d) ? this.m.delete(h(e)) : this.m.set(h(e), [e, t])
  }
  clone() {
    let t = new e(this.d)
    return t.m = new Map(this.m), t.r = this.r, t
  }
  entries() {
    return [...this.m.values()].sort((e, t) => p(e[0], t[0]))
  }
}
function g(e, t, r) {
  let i = [[e, t]]
  for (;;) {
    let e = i.pop()
    if (e === void 0) return
    let [t, a] = e, o = a[0]
    if (o === `b`) r.push(+!!t)
    else if (o === `n` || o === `i` || o === `e`) {
      if (o === `e` && (t = a[1].indexOf(t)), o === `i` && (t = t >= 0 ? t * 2 : -t * 2 - 1), t < 0) throw new n(`a negative Nat in an entry`)
      for (;;) {
        let e = t % 128
        if (t = Math.floor(t / 128), t) r.push(e + 128)
        else {
          r.push(e)
          break
        }
      }
    } else if (o === `l`) {
      for (let e = t.length - 1; e >= 0; e--) i.push([t[e], a[1]])
      i.push([t.length, [`n`]])
    } else if (o === `r`) { for (let e = t.length - 1; e >= 0; e--) i.push([t[e], a[1][e]]) }
    else {
      let e = a[1][t[0]]
      for (let n = t.length - 1; n >= 1; n--) i.push([t[n], e[n - 1]])
      i.push([t[0], [`n`]])
    }
  }
}
function _(e, t, n) {
  let r = [], i = [[`v`, n]]
  for (;;) {
    let n = i.pop()
    if (n === void 0) break
    if (n[0] === `v`) {
      let a = n[1][0]
      if (a === `b`) {
        if (t >= e.length || e[t] > 1) throw new u(`a Bool`)
        r.push(e[t] === 1), t += 1
      } else if (a === `n` || a === `i` || a === `e`) {
        let i = 0, o = 1
        for (;;) {
          if (t >= e.length || o > 2 ** 56) throw new u(`a number`)
          let n = e[t]
          if (t += 1, i += n % 128 * o, o *= 128, n < 128) break
        }
        if (a === `i` && (i = i % 2 ? -(i + 1) / 2 : i / 2), a === `e`) {
          if (i >= n[1][1].length) throw new u(`a constructor index`)
          i = n[1][1][i]
        }
        r.push(i)
      } else if (a === `l`) i.push([`list`, n[1][1]]), i.push([`v`, [`n`]])
      else if (a === `r`) {
        i.push([`tuple`, n[1][1].length, null])
        for (let e = n[1][1].length - 1; e >= 0; e--) i.push([`v`, n[1][1][e]])
      } else i.push([`union`, n[1]]), i.push([`v`, [`n`]])
    } else if (n[0] === `list`) {
      let e = r.pop()
      i.push([`tuple`, e, null])
      for (let t = 0; t < e; t++) i.push([`v`, n[1]])
    } else if (n[0] === `union`) {
      let e = r.pop()
      if (e >= n[1][1].length) throw new u(`a constructor index`)
      let t = n[1][1][e]
      i.push([`tuple`, t.length, e])
      for (let e = t.length - 1; e >= 0; e--) i.push([`v`, t[e]])
    } else {
      let e = n[1], t = r.splice(r.length - e, e)
      r.push(n[2] === null ? t : [n[2], ...t])
    }
  }
  return [r[0], t]
}
var v = {}, te = { maps: {}, Col: ee }
function y(e) {
  let t = {}
  return t.gantt = !1, t.picked = !1, t.reveal = !1, t
}
var b = {
    fold: { code: 0, label: `c_fold`, fields: [`opens`], descs: [[`b`]] },
    morph: { code: 1, label: `c_morph`, fields: [], descs: [] },
    pick: { code: 2, label: `c_pick`, fields: [`same`], descs: [[`b`]] },
    reload: { code: 3, label: `c_reload`, fields: [`kept`], descs: [[`b`]] },
  },
  x = { reveal: { code: 0, label: `c_reveal`, fields: [], descs: [] } },
  ne = Object.keys(b),
  re = Object.keys(x)
function S(e, t) {
  return t[e.type].fields.map((t) => e[t])
}
function ie(e, t, n) {
  let r = { type: e }
  return n[e].fields.forEach((e, n) => {
    r[e] = t[n]
  }),
    r
}
function ae(e) {
  let t = [], [n, r, i] = `event` in e ? [0, e.event, b] : [1, e.action, x], a = i[r.type]
  return t.push(n), g(a.code, [`n`], t), S(r, i).forEach((e, n) => g(e, a.descs[n], t)), Uint8Array.from(t)
}
function oe(e) {
  if (e.length === 0 || e[0] > 1) throw new u(`a side`)
  let t = e[0], [n, r] = _(e, 1, [`n`]), i = t === 0 ? b : x, a = (t === 0 ? ne : re)[n]
  if (a === void 0) throw new u(`a label code`)
  let o = []
  for (let t of i[a].descs) {
    let n
    ;[n, r] = _(e, r, t), o.push(n)
  }
  if (r !== e.length) throw new u(`trailing bytes`)
  let s = ie(a, o, i)
  return t === 0 ? { event: s } : { action: s }
}
function se(e) {
  let t = `event` in e ? e.event : e.action
  switch (`event` in e ? `e:` + t.type : `a:` + t.type) {
    case `e:fold`:
      return `c_fold(` + String(t.opens) + `)`
    case `e:morph`:
      return `c_morph`
    case `e:pick`:
      return `c_pick(` + String(t.same) + `)`
    case `e:reload`:
      return `c_reload(` + String(t.kept) + `)`
    case `a:reveal`:
      return `c_reveal`
  }
  throw Error(`not an entry of this model`)
}
function C(e, t) {
  return []
}
function w(e, t) {
  e.gantt = !e.gantt
}
function T(e, t) {
  return [t[0]]
}
function E(e, t) {
  let [n] = t
  e.reveal = n
}
function D(e, t) {
  return [t[0]]
}
function O(e, t) {
  let [n] = t
  e.picked = !(n && e.picked)
}
function k(e, t) {
  return [t[0]]
}
function A(e, t) {
  let [n] = t
  e.picked = e.picked && n
}
function j(e, t) {
  return e.reveal ? [] : null
}
function M(e, t) {
  e.reveal = !1
}
var N = { "a:reveal": [[j, M]], "e:fold": [[T, E]], "e:morph": [[C, w]], "e:pick": [[D, O]], "e:reload": [[k, A]] },
  P = class {
    #e
    constructor(e) {
      this.#e = y(e)
    }
    accept(e) {
      let [t, n] = `event` in e ? [`e:` + e.event.type, S(e.event, b)] : [`a:` + e.action.type, S(e.action, x)], r = []
      for (let [e, i] of N[t] ?? []) {
        let t = e(this.#e, n)
        t !== null && r.push([i, t])
      }
      if (r.length === 0) throw new c(e)
      if (r.length > 1) throw new l(e)
      let i = { ...this.#e }, [a, o] = r[0]
      a(i, o), this.#e = i
    }
    get state() {
      return this.#e
    }
  }
function F(e) {
  return { ...e }
}
function I(e, t) {
  return []
}
function L(e, t) {
  e.gantt = !e.gantt
}
function R(e, t) {
  return [t[0]]
}
function z(e, t) {
  let [n] = t
  e.reveal = n
}
function ce(e, t) {
  return [t[0]]
}
function B(e, t) {
  let [n] = t
  e.picked = !(n && e.picked)
}
function V(e, t) {
  return [t[0]]
}
function H(e, t) {
  let [n] = t
  e.picked = e.picked && n
}
function U(e, t) {
  return e.reveal ? (t.push({ type: `reveal` }), e.reveal = !1, !0) : !1
}
var W = [[`morph`, I, L], [`fold`, R, z], [`pick`, ce, B], [`reload`, V, H]], G = [U], K = {}
for (let [e, t, n] of W) (K[e] ??= []).push([t, n])
function q(e) {
  let t = e, n = []
  return g(t.gantt, [`b`], n), g(t.picked, [`b`], n), g(t.reveal, [`b`], n), Uint8Array.from(n)
}
function le(e) {
  return [...q(e)].map((e) => e.toString(16).padStart(2, `0`)).join(``)
}
var ue = [{
    summand: `c_morph`,
    label: `c_morph`,
    type: `morph`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[0]
      if (t.type !== n) return null
      let a = F(e), o = r(a, S(t, b))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_fold`,
    label: `c_fold`,
    type: `fold`,
    args: [{ name: `opens`, sort: { kind: `bool` } }],
    next(e, t) {
      let [n, r, i] = W[1]
      if (t.type !== n) return null
      let a = F(e), o = r(a, S(t, b))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_pick`,
    label: `c_pick`,
    type: `pick`,
    args: [{ name: `same`, sort: { kind: `bool` } }],
    next(e, t) {
      let [n, r, i] = W[2]
      if (t.type !== n) return null
      let a = F(e), o = r(a, S(t, b))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_reload`,
    label: `c_reload`,
    type: `reload`,
    args: [{ name: `kept`, sort: { kind: `bool` } }],
    next(e, t) {
      let [n, r, i] = W[3]
      if (t.type !== n) return null
      let a = F(e), o = r(a, S(t, b))
      return o === null ? null : (i(a, o), a)
    },
  }],
  J = [{
    summand: `c_reveal`,
    label: `c_reveal`,
    type: `reveal`,
    args: [],
    next(e) {
      let t = F(e), n = []
      return G[0](t, n) ? { state: t, action: n[0] } : null
    },
  }]
function Y(e, t) {
  let n = 0
  for (;;) {
    if (!G.some((n) => n(e, t))) return
    if (n += 1, n >= 2 ** 24) throw new a(`2^24 actions in one step`)
  }
}
function X(e) {
  return y(e)
}
function Z(e) {
  let t = F(X(e)), n = []
  return Y(t, n), { state: t, actions: n }
}
function Q(e, t) {
  return (K[t.type] ?? []).some(([n]) => n(e, S(t, b)) !== null)
}
function de(e) {
  return J.every((t) => t.next(e) === null)
}
function $(e, t) {
  let n = F(e), r = S(t, b)
  for (let [e, i] of K[t.type] ?? []) {
    let t = e(n, r)
    if (t !== null) {
      i(n, t)
      let e = []
      return Y(n, e), { state: n, actions: e }
    }
  }
  return null
}
export { $ as a, n as t, Q as n, t as r, Z as i }
