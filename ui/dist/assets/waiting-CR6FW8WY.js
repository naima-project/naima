import { t as e } from "./rolldown-runtime-DK3Fl9T5.js"
var t = e({
    Acceptor: () => R,
    Ambiguous: () => l,
    DecodeError: () => u,
    NotQuiescent: () => o,
    Overflow: () => i,
    Reject: () => s,
    Rejected: () => c,
    Shown_VALUES: () => g,
    StepError: () => n,
    StepLimit: () => a,
    Undefined: () => r,
    allowed: () => Q,
    decode: () => le,
    encode: () => ce,
    initial: () => Z,
    inputs: () => Ce,
    internals: () => ie,
    mcrl2Label: () => ue,
    outputs: () => J,
    quiescent: () => we,
    start: () => X,
    stateBytes: () => K,
    stateKey: () => q,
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
var h = { LIST: 0, OPEN: 1, REVEALED: 2, SENT: 3 }, g = [`LIST`, `OPEN`, `REVEALED`, `SENT`], ie = { maps: {}, Col: re }
function _(e) {
  let t = {}
  return t.shown = `LIST`, t.sending = !1, t.raise = !1, t
}
var v = {
    done: { code: 0, label: `c_done`, fields: [], descs: [] },
    fold: { code: 1, label: `c_fold`, fields: [], descs: [] },
    open: { code: 2, label: `c_open`, fields: [], descs: [] },
    reveal: { code: 3, label: `c_reveal`, fields: [], descs: [] },
    send: { code: 4, label: `c_send`, fields: [], descs: [] },
    settled: { code: 5, label: `c_settled`, fields: [], descs: [] },
    showSent: { code: 6, label: `c_show_sent`, fields: [], descs: [] },
  },
  y = { raise: { code: 0, label: `c_raise`, fields: [], descs: [] } },
  ae = Object.keys(v),
  oe = Object.keys(y)
function b(e, t) {
  return t[e.type].fields.map((t) => e[t])
}
function se(e, t, n) {
  let r = { type: e }
  return n[e].fields.forEach((e, n) => {
    r[e] = t[n]
  }),
    r
}
function ce(e) {
  let t = [], [n, r, i] = `event` in e ? [0, e.event, v] : [1, e.action, y], a = i[r.type]
  return t.push(n), p(a.code, [`n`], t), b(r, i).forEach((e, n) => p(e, a.descs[n], t)), Uint8Array.from(t)
}
function le(e) {
  if (e.length === 0 || e[0] > 1) throw new u(`a side`)
  let t = e[0], [n, r] = m(e, 1, [`n`]), i = t === 0 ? v : y, a = (t === 0 ? ae : oe)[n]
  if (a === void 0) throw new u(`a label code`)
  let o = []
  for (let t of i[a].descs) {
    let n
    ;[n, r] = m(e, r, t), o.push(n)
  }
  if (r !== e.length) throw new u(`trailing bytes`)
  let s = se(a, o, i)
  return t === 0 ? { event: s } : { action: s }
}
function ue(e) {
  let t = `event` in e ? e.event : e.action
  switch (`event` in e ? `e:` + t.type : `a:` + t.type) {
    case `e:done`:
      return `c_done`
    case `e:fold`:
      return `c_fold`
    case `e:open`:
      return `c_open`
    case `e:reveal`:
      return `c_reveal`
    case `e:send`:
      return `c_send`
    case `e:settled`:
      return `c_settled`
    case `e:showSent`:
      return `c_show_sent`
    case `a:raise`:
      return `c_raise`
  }
  throw Error(`not an entry of this model`)
}
function x(e, t) {
  return []
}
function S(e, t) {
  e.shown = `OPEN`
}
function C(e, t) {
  return e.shown === `OPEN` ? [] : null
}
function w(e, t) {
  e.shown = `REVEALED`
}
function T(e, t) {
  return e.shown === `LIST` ? null : []
}
function E(e, t) {
  e.shown = `LIST`
}
function D(e, t) {
  return e.shown !== `OPEN` && e.shown !== `REVEALED` || e.sending ? null : []
}
function O(e, t) {
  e.shown = `SENT`, e.sending = !0, e.raise = !0
}
function k(e, t) {
  return e.shown !== `OPEN` && e.shown !== `REVEALED` ? null : []
}
function A(e, t) {
  e.shown = `SENT`
}
function j(e, t) {
  return !e.sending || e.raise ? null : []
}
function M(e, t) {
  e.sending = !1
}
function N(e, t) {
  return e.shown === `LIST` ? null : []
}
function P(e, t) {
  e.shown = `LIST`
}
function F(e, t) {
  return e.raise ? [] : null
}
function I(e, t) {
  e.raise = !1
}
var L = {
    "a:raise": [[F, I]],
    "e:done": [[j, M]],
    "e:fold": [[T, E]],
    "e:open": [[x, S]],
    "e:reveal": [[C, w]],
    "e:send": [[D, O]],
    "e:settled": [[N, P]],
    "e:showSent": [[k, A]],
  },
  R = class {
    #e
    constructor(e) {
      this.#e = _(e)
    }
    accept(e) {
      let [t, n] = `event` in e ? [`e:` + e.event.type, b(e.event, v)] : [`a:` + e.action.type, b(e.action, y)], r = []
      for (let [e, i] of L[t] ?? []) {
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
function z(e) {
  return { ...e }
}
function B(e, t) {
  return []
}
function de(e, t) {
  e.shown = `OPEN`
}
function V(e, t) {
  return e.shown === `OPEN` ? [] : null
}
function H(e, t) {
  e.shown = `REVEALED`
}
function fe(e, t) {
  return e.shown === `LIST` ? null : []
}
function pe(e, t) {
  e.shown = `LIST`
}
function me(e, t) {
  return e.shown !== `OPEN` && e.shown !== `REVEALED` || e.sending ? null : []
}
function he(e, t) {
  e.shown = `SENT`, e.sending = !0, e.raise = !0
}
function ge(e, t) {
  return e.shown !== `OPEN` && e.shown !== `REVEALED` ? null : []
}
function _e(e, t) {
  e.shown = `SENT`
}
function ve(e, t) {
  return !e.sending || e.raise ? null : []
}
function ye(e, t) {
  e.sending = !1
}
function be(e, t) {
  return e.shown === `LIST` ? null : []
}
function xe(e, t) {
  e.shown = `LIST`
}
function Se(e, t) {
  return e.raise ? (t.push({ type: `raise` }), e.raise = !1, !0) : !1
}
var U = [[`open`, B, de], [`reveal`, V, H], [`fold`, fe, pe], [`send`, me, he], [`showSent`, ge, _e], [`done`, ve, ye], [`settled`, be, xe]], W = [Se], G = {}
for (let [e, t, n] of U) (G[e] ??= []).push([t, n])
function K(e) {
  let t = e, n = []
  return p(t.shown, [`e`, [`LIST`, `OPEN`, `REVEALED`, `SENT`]], n), p(t.sending, [`b`], n), p(t.raise, [`b`], n), Uint8Array.from(n)
}
function q(e) {
  return [...K(e)].map((e) => e.toString(16).padStart(2, `0`)).join(``)
}
var Ce = [{
    summand: `c_open`,
    label: `c_open`,
    type: `open`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[0]
      if (t.type !== n) return null
      let a = z(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_reveal`,
    label: `c_reveal`,
    type: `reveal`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[1]
      if (t.type !== n) return null
      let a = z(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_fold`,
    label: `c_fold`,
    type: `fold`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[2]
      if (t.type !== n) return null
      let a = z(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_send`,
    label: `c_send`,
    type: `send`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[3]
      if (t.type !== n) return null
      let a = z(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_show_sent`,
    label: `c_show_sent`,
    type: `showSent`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[4]
      if (t.type !== n) return null
      let a = z(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_done`,
    label: `c_done`,
    type: `done`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[5]
      if (t.type !== n) return null
      let a = z(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_settled`,
    label: `c_settled`,
    type: `settled`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[6]
      if (t.type !== n) return null
      let a = z(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }],
  J = [{
    summand: `c_raise`,
    label: `c_raise`,
    type: `raise`,
    args: [],
    next(e) {
      let t = z(e), n = []
      return W[0](t, n) ? { state: t, action: n[0] } : null
    },
  }]
function Y(e, t) {
  let n = 0
  for (;;) {
    if (!W.some((n) => n(e, t))) return
    if (n += 1, n >= 2 ** 24) throw new a(`2^24 actions in one step`)
  }
}
function X(e) {
  return _(e)
}
function Z(e) {
  let t = z(X(e)), n = []
  return Y(t, n), { state: t, actions: n }
}
function Q(e, t) {
  return (G[t.type] ?? []).some(([n]) => n(e, b(t, v)) !== null)
}
function we(e) {
  return J.every((t) => t.next(e) === null)
}
function $(e, t) {
  let n = z(e), r = b(t, v)
  for (let [e, i] of G[t.type] ?? []) {
    let t = e(n, r)
    if (t !== null) {
      i(n, t)
      let e = []
      return Y(n, e), { state: n, actions: e }
    }
  }
  return null
}
export { $ as i, n as t, Q as n, t as a, Z as r }
