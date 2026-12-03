import { t as e } from "./rolldown-runtime-DK3Fl9T5.js"
var t = e({
    Acceptor: () => F,
    Ambiguous: () => l,
    DecodeError: () => u,
    NotQuiescent: () => o,
    Overflow: () => i,
    Reject: () => s,
    Rejected: () => c,
    StepError: () => n,
    StepLimit: () => a,
    Undefined: () => r,
    allowed: () => Z,
    decode: () => ce,
    encode: () => se,
    initial: () => X,
    inputs: () => _e,
    internals: () => g,
    mcrl2Label: () => le,
    outputs: () => q,
    quiescent: () => Q,
    start: () => Y,
    stateBytes: () => K,
    stateKey: () => ge,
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
function ee(e, t, n, r) {
  if (e < t || e > n) throw new i(r + ` = ` + e + ` does not fit [` + t + `, ` + n + `]`)
  return e
}
function te(e, t) {
  return typeof e == `string` ? h[e] - h[t] : typeof e == `boolean` ? !!e - +!!t : e < t ? -1 : +(e > t)
}
function d(e, t) {
  let n = [], r = e, i = t
  for (;;) {
    if (Array.isArray(r)) n.push([r, i, 0])
    else {
      let e = te(r, i)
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
function ne(e, t) {
  return e === t || Array.isArray(e) && d(e, t) === 0
}
function f(e) {
  return typeof e == `number` ? String(e) : JSON.stringify(e)
}
var re = class e {
  d
  m
  r
  constructor(e) {
    this.d = e, this.m = new Map(), this.r = null
  }
  get(e) {
    let t = this.m.get(f(e))
    return t === void 0 ? this.d : t[1]
  }
  set(e, t) {
    this.r !== null && ee(t, this.r[0], this.r[1], this.r[2]), ne(t, this.d) ? this.m.delete(f(e)) : this.m.set(f(e), [e, t])
  }
  clone() {
    let t = new e(this.d)
    return t.m = new Map(this.m), t.r = this.r, t
  }
  entries() {
    return [...this.m.values()].sort((e, t) => d(e[0], t[0]))
  }
}
function p(e, t, r) {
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
function m(e, t, n) {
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
var h = {}, g = { maps: {}, Col: re }
function _(e) {
  let t = {}
  return t.modal = !1, t.picked = !1, t.restore = !1, t.band = !1, t.scroll = !1, t
}
var v = {
    close: { code: 0, label: `c_close`, fields: [], descs: [] },
    pick: { code: 1, label: `c_pick`, fields: [`same`], descs: [[`b`]] },
    pin: { code: 2, label: `c_pin`, fields: [], descs: [] },
    reload: { code: 3, label: `c_reload`, fields: [`pinkept`, `rowkept`], descs: [[`b`], [`b`]] },
  },
  y = {
    band: { code: 0, label: `c_band`, fields: [], descs: [] },
    restore: { code: 1, label: `c_restore`, fields: [], descs: [] },
    scroll: { code: 2, label: `c_scroll`, fields: [], descs: [] },
  },
  ie = Object.keys(v),
  ae = Object.keys(y)
function b(e, t) {
  return t[e.type].fields.map((t) => e[t])
}
function oe(e, t, n) {
  let r = { type: e }
  return n[e].fields.forEach((e, n) => {
    r[e] = t[n]
  }),
    r
}
function se(e) {
  let t = [], [n, r, i] = `event` in e ? [0, e.event, v] : [1, e.action, y], a = i[r.type]
  return t.push(n), p(a.code, [`n`], t), b(r, i).forEach((e, n) => p(e, a.descs[n], t)), Uint8Array.from(t)
}
function ce(e) {
  if (e.length === 0 || e[0] > 1) throw new u(`a side`)
  let t = e[0], [n, r] = m(e, 1, [`n`]), i = t === 0 ? v : y, a = (t === 0 ? ie : ae)[n]
  if (a === void 0) throw new u(`a label code`)
  let o = []
  for (let t of i[a].descs) {
    let n
    ;[n, r] = m(e, r, t), o.push(n)
  }
  if (r !== e.length) throw new u(`trailing bytes`)
  let s = oe(a, o, i)
  return t === 0 ? { event: s } : { action: s }
}
function le(e) {
  let t = `event` in e ? e.event : e.action
  switch (`event` in e ? `e:` + t.type : `a:` + t.type) {
    case `e:close`:
      return `c_close`
    case `e:pick`:
      return `c_pick(` + String(t.same) + `)`
    case `e:pin`:
      return `c_pin`
    case `e:reload`:
      return `c_reload(` + String(t.pinkept) + `, ` + String(t.rowkept) + `)`
    case `a:band`:
      return `c_band`
    case `a:restore`:
      return `c_restore`
    case `a:scroll`:
      return `c_scroll`
  }
  throw Error(`not an entry of this model`)
}
function ue(e, t) {
  return e.modal ? null : []
}
function x(e, t) {
  e.modal = !0
}
function S(e, t) {
  return e.modal ? [] : null
}
function C(e, t) {
  e.modal = !1, e.restore = !0
}
function w(e, t) {
  let n = t[0]
  return e.modal ? null : [n]
}
function T(e, t) {
  let [n] = t, r = !(n && e.picked), i = !(n && e.picked)
  e.picked = r, e.scroll = i
}
function E(e, t) {
  return [t[0], t[1]]
}
function D(e, t) {
  let [n, r] = t, i = e.modal && n, a = e.picked && r, o = e.modal && !n
  e.modal = i, e.picked = a, e.band = o
}
function O(e, t) {
  return e.restore ? [] : null
}
function k(e, t) {
  e.restore = !1
}
function A(e, t) {
  return e.band ? [] : null
}
function j(e, t) {
  e.band = !1
}
function M(e, t) {
  return e.scroll ? [] : null
}
function N(e, t) {
  e.scroll = !1
}
var P = { "a:band": [[A, j]], "a:restore": [[O, k]], "a:scroll": [[M, N]], "e:close": [[S, C]], "e:pick": [[w, T]], "e:pin": [[ue, x]], "e:reload": [[E, D]] },
  F = class {
    #e
    constructor(e) {
      this.#e = _(e)
    }
    accept(e) {
      let [t, n] = `event` in e ? [`e:` + e.event.type, b(e.event, v)] : [`a:` + e.action.type, b(e.action, y)], r = []
      for (let [e, i] of P[t] ?? []) {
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
function I(e) {
  return { ...e }
}
function L(e, t) {
  return e.modal ? null : []
}
function R(e, t) {
  e.modal = !0
}
function z(e, t) {
  return e.modal ? [] : null
}
function B(e, t) {
  e.modal = !1, e.restore = !0
}
function de(e, t) {
  let n = t[0]
  return e.modal ? null : [n]
}
function V(e, t) {
  let [n] = t, r = !(n && e.picked), i = !(n && e.picked)
  e.picked = r, e.scroll = i
}
function H(e, t) {
  return [t[0], t[1]]
}
function fe(e, t) {
  let [n, r] = t, i = e.modal && n, a = e.picked && r, o = e.modal && !n
  e.modal = i, e.picked = a, e.band = o
}
function pe(e, t) {
  return e.restore ? (t.push({ type: `restore` }), e.restore = !1, !0) : !1
}
function me(e, t) {
  return e.band ? (t.push({ type: `band` }), e.band = !1, !0) : !1
}
function he(e, t) {
  return e.scroll ? (t.push({ type: `scroll` }), e.scroll = !1, !0) : !1
}
var U = [[`pin`, L, R], [`close`, z, B], [`pick`, de, V], [`reload`, H, fe]], W = [pe, me, he], G = {}
for (let [e, t, n] of U) (G[e] ??= []).push([t, n])
function K(e) {
  let t = e, n = []
  return p(t.modal, [`b`], n), p(t.picked, [`b`], n), p(t.restore, [`b`], n), p(t.band, [`b`], n), p(t.scroll, [`b`], n), Uint8Array.from(n)
}
function ge(e) {
  return [...K(e)].map((e) => e.toString(16).padStart(2, `0`)).join(``)
}
var _e = [{
    summand: `c_pin`,
    label: `c_pin`,
    type: `pin`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[0]
      if (t.type !== n) return null
      let a = I(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_close`,
    label: `c_close`,
    type: `close`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[1]
      if (t.type !== n) return null
      let a = I(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_pick`,
    label: `c_pick`,
    type: `pick`,
    args: [{ name: `same`, sort: { kind: `bool` } }],
    next(e, t) {
      let [n, r, i] = U[2]
      if (t.type !== n) return null
      let a = I(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_reload`,
    label: `c_reload`,
    type: `reload`,
    args: [{ name: `pinkept`, sort: { kind: `bool` } }, { name: `rowkept`, sort: { kind: `bool` } }],
    next(e, t) {
      let [n, r, i] = U[3]
      if (t.type !== n) return null
      let a = I(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }],
  q = [{
    summand: `c_restore`,
    label: `c_restore`,
    type: `restore`,
    args: [],
    next(e) {
      let t = I(e), n = []
      return W[0](t, n) ? { state: t, action: n[0] } : null
    },
  }, {
    summand: `c_band`,
    label: `c_band`,
    type: `band`,
    args: [],
    next(e) {
      let t = I(e), n = []
      return W[1](t, n) ? { state: t, action: n[0] } : null
    },
  }, {
    summand: `c_scroll`,
    label: `c_scroll`,
    type: `scroll`,
    args: [],
    next(e) {
      let t = I(e), n = []
      return W[2](t, n) ? { state: t, action: n[0] } : null
    },
  }]
function J(e, t) {
  let n = 0
  for (;;) {
    if (!W.some((n) => n(e, t))) return
    if (n += 1, n >= 2 ** 24) throw new a(`2^24 actions in one step`)
  }
}
function Y(e) {
  return _(e)
}
function X(e) {
  let t = I(Y(e)), n = []
  return J(t, n), { state: t, actions: n }
}
function Z(e, t) {
  return (G[t.type] ?? []).some(([n]) => n(e, b(t, v)) !== null)
}
function Q(e) {
  return q.every((t) => t.next(e) === null)
}
function $(e, t) {
  let n = I(e), r = b(t, v)
  for (let [e, i] of G[t.type] ?? []) {
    let t = e(n, r)
    if (t !== null) {
      i(n, t)
      let e = []
      return J(n, e), { state: n, actions: e }
    }
  }
  return null
}
export { $ as a, n as t, t as r, X as i, Z as n }
