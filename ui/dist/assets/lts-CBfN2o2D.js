import { t as e } from "./rolldown-runtime-DK3Fl9T5.js"
var t = e({
    Acceptor: () => z,
    Ambiguous: () => l,
    DecodeError: () => u,
    NotQuiescent: () => o,
    Outcome_VALUES: () => ae,
    Overflow: () => i,
    Phase_VALUES: () => ie,
    Reject: () => s,
    Rejected: () => c,
    StepError: () => n,
    StepLimit: () => a,
    Undefined: () => r,
    allowed: () => Se,
    decode: () => b,
    encode: () => ue,
    initial: () => Q,
    inputs: () => J,
    internals: () => oe,
    mcrl2Label: () => x,
    outputs: () => Y,
    quiescent: () => Ce,
    start: () => Z,
    stateBytes: () => q,
    stateKey: () => xe,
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
var h = { BROKE: 2, CUT: 1, FAILED: 3, NONE: 0, SHOWN: 2, WAIT: 1, WHOLE: 0 },
  ie = [`NONE`, `WAIT`, `SHOWN`, `FAILED`],
  ae = [`WHOLE`, `CUT`, `BROKE`],
  oe = { maps: {}, Col: re }
function g(e) {
  let t = {}
  return t.phase = `NONE`, t.running = !1, t.partial = !1, t.want = !1, t.load = !1, t.stop = !1, t
}
var _ = {
    close: { code: 0, label: `c_close`, fields: [], descs: [] },
    done: { code: 1, label: `c_done`, fields: [`o`], descs: [[`e`, [`WHOLE`, `CUT`, `BROKE`]]] },
    further: { code: 2, label: `c_further`, fields: [], descs: [] },
    open: { code: 3, label: `c_open`, fields: [], descs: [] },
    saved: { code: 4, label: `c_saved`, fields: [], descs: [] },
  },
  v = {
    cancel: { code: 0, label: `c_cancel`, fields: [], descs: [] },
    explore: { code: 1, label: `c_explore`, fields: [], descs: [] },
    load: { code: 2, label: `c_load`, fields: [], descs: [] },
  },
  se = Object.keys(_),
  ce = Object.keys(v)
function y(e, t) {
  return t[e.type].fields.map((t) => e[t])
}
function le(e, t, n) {
  let r = { type: e }
  return n[e].fields.forEach((e, n) => {
    r[e] = t[n]
  }),
    r
}
function ue(e) {
  let t = [], [n, r, i] = `event` in e ? [0, e.event, _] : [1, e.action, v], a = i[r.type]
  return t.push(n), p(a.code, [`n`], t), y(r, i).forEach((e, n) => p(e, a.descs[n], t)), Uint8Array.from(t)
}
function b(e) {
  if (e.length === 0 || e[0] > 1) throw new u(`a side`)
  let t = e[0], [n, r] = m(e, 1, [`n`]), i = t === 0 ? _ : v, a = (t === 0 ? se : ce)[n]
  if (a === void 0) throw new u(`a label code`)
  let o = []
  for (let t of i[a].descs) {
    let n
    ;[n, r] = m(e, r, t), o.push(n)
  }
  if (r !== e.length) throw new u(`trailing bytes`)
  let s = le(a, o, i)
  return t === 0 ? { event: s } : { action: s }
}
function x(e) {
  let t = `event` in e ? e.event : e.action
  switch (`event` in e ? `e:` + t.type : `a:` + t.type) {
    case `e:close`:
      return `c_close`
    case `e:done`:
      return `c_done(` + String(t.o) + `)`
    case `e:further`:
      return `c_further`
    case `e:open`:
      return `c_open`
    case `e:saved`:
      return `c_saved`
    case `a:cancel`:
      return `c_cancel`
    case `a:explore`:
      return `c_explore`
    case `a:load`:
      return `c_load`
  }
  throw Error(`not an entry of this model`)
}
function S(e, t) {
  return e.phase === `NONE` ? [] : null
}
function C(e, t) {
  e.phase = `WAIT`, e.want = !0
}
function w(e, t) {
  return e.phase === `NONE` ? null : []
}
function T(e, t) {
  let n = e.running
  e.phase = `NONE`, e.partial = !1, e.want = !1, e.load = !1, e.stop = n
}
function E(e, t) {
  return e.phase === `NONE` ? null : []
}
function D(e, t) {
  let n = e.running
  e.want = !0, e.load = !1, e.stop = n
}
function O(e, t) {
  return e.phase === `NONE` ? null : []
}
function k(e, t) {
  let n = e.running
  e.want = !0, e.load = !1, e.stop = n
}
function A(e, t) {
  let n = t[0]
  return !e.running || e.stop ? null : [n]
}
function j(e, t) {
  let [n] = t, r = n === `BROKE` ? `FAILED` : `SHOWN`, i = n === `CUT`, a = n !== `BROKE`
  e.phase = r, e.running = !1, e.partial = i, e.load = a
}
function M(e, t) {
  return e.stop ? [] : null
}
function N(e, t) {
  e.running = !1, e.stop = !1
}
function P(e, t) {
  return e.load ? [] : null
}
function F(e, t) {
  e.load = !1
}
function I(e, t) {
  return e.phase === `NONE` || !e.want || e.running || e.stop ? null : []
}
function L(e, t) {
  e.running = !0, e.want = !1
}
var R = {
    "a:cancel": [[M, N]],
    "a:explore": [[I, L]],
    "a:load": [[P, F]],
    "e:close": [[w, T]],
    "e:done": [[A, j]],
    "e:further": [[O, k]],
    "e:open": [[S, C]],
    "e:saved": [[E, D]],
  },
  z = class {
    #e
    constructor(e) {
      this.#e = g(e)
    }
    accept(e) {
      let [t, n] = `event` in e ? [`e:` + e.event.type, y(e.event, _)] : [`a:` + e.action.type, y(e.action, v)], r = []
      for (let [e, i] of R[t] ?? []) {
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
function B(e) {
  return { ...e }
}
function V(e, t) {
  return e.phase === `NONE` ? [] : null
}
function H(e, t) {
  e.phase = `WAIT`, e.want = !0
}
function U(e, t) {
  return e.phase === `NONE` ? null : []
}
function de(e, t) {
  let n = e.running
  e.phase = `NONE`, e.partial = !1, e.want = !1, e.load = !1, e.stop = n
}
function fe(e, t) {
  return e.phase === `NONE` ? null : []
}
function pe(e, t) {
  let n = e.running
  e.want = !0, e.load = !1, e.stop = n
}
function me(e, t) {
  return e.phase === `NONE` ? null : []
}
function he(e, t) {
  let n = e.running
  e.want = !0, e.load = !1, e.stop = n
}
function ge(e, t) {
  let n = t[0]
  return !e.running || e.stop ? null : [n]
}
function _e(e, t) {
  let [n] = t, r = n === `BROKE` ? `FAILED` : `SHOWN`, i = n === `CUT`, a = n !== `BROKE`
  e.phase = r, e.running = !1, e.partial = i, e.load = a
}
function ve(e, t) {
  return e.stop ? (t.push({ type: `cancel` }), e.running = !1, e.stop = !1, !0) : !1
}
function ye(e, t) {
  return e.load ? (t.push({ type: `load` }), e.load = !1, !0) : !1
}
function be(e, t) {
  return e.phase === `NONE` || !e.want || e.running || e.stop ? !1 : (t.push({ type: `explore` }), e.running = !0, e.want = !1, !0)
}
var W = [[`open`, V, H], [`close`, U, de], [`saved`, fe, pe], [`further`, me, he], [`done`, ge, _e]], G = [ve, ye, be], K = {}
for (let [e, t, n] of W) (K[e] ??= []).push([t, n])
function q(e) {
  let t = e, n = []
  return p(t.phase, [`e`, [`NONE`, `WAIT`, `SHOWN`, `FAILED`]], n),
    p(t.running, [`b`], n),
    p(t.partial, [`b`], n),
    p(t.want, [`b`], n),
    p(t.load, [`b`], n),
    p(t.stop, [`b`], n),
    Uint8Array.from(n)
}
function xe(e) {
  return [...q(e)].map((e) => e.toString(16).padStart(2, `0`)).join(``)
}
var J = [{
    summand: `c_open`,
    label: `c_open`,
    type: `open`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[0]
      if (t.type !== n) return null
      let a = B(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_close`,
    label: `c_close`,
    type: `close`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[1]
      if (t.type !== n) return null
      let a = B(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_saved`,
    label: `c_saved`,
    type: `saved`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[2]
      if (t.type !== n) return null
      let a = B(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_further`,
    label: `c_further`,
    type: `further`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[3]
      if (t.type !== n) return null
      let a = B(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_done`,
    label: `c_done`,
    type: `done`,
    args: [{ name: `o`, sort: { kind: `enum`, sort: `Outcome`, values: [`WHOLE`, `CUT`, `BROKE`] } }],
    next(e, t) {
      let [n, r, i] = W[4]
      if (t.type !== n) return null
      let a = B(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }],
  Y = [{
    summand: `c_cancel`,
    label: `c_cancel`,
    type: `cancel`,
    args: [],
    next(e) {
      let t = B(e), n = []
      return G[0](t, n) ? { state: t, action: n[0] } : null
    },
  }, {
    summand: `c_load`,
    label: `c_load`,
    type: `load`,
    args: [],
    next(e) {
      let t = B(e), n = []
      return G[1](t, n) ? { state: t, action: n[0] } : null
    },
  }, {
    summand: `c_explore`,
    label: `c_explore`,
    type: `explore`,
    args: [],
    next(e) {
      let t = B(e), n = []
      return G[2](t, n) ? { state: t, action: n[0] } : null
    },
  }]
function X(e, t) {
  let n = 0
  for (;;) {
    if (!G.some((n) => n(e, t))) return
    if (n += 1, n >= 2 ** 24) throw new a(`2^24 actions in one step`)
  }
}
function Z(e) {
  return g(e)
}
function Q(e) {
  let t = B(Z(e)), n = []
  return X(t, n), { state: t, actions: n }
}
function Se(e, t) {
  return (K[t.type] ?? []).some(([n]) => n(e, y(t, _)) !== null)
}
function Ce(e) {
  return Y.every((t) => t.next(e) === null)
}
function $(e, t) {
  let n = B(e), r = y(t, _)
  for (let [e, i] of K[t.type] ?? []) {
    let t = e(n, r)
    if (t !== null) {
      i(n, t)
      let e = []
      return X(n, e), { state: n, actions: e }
    }
  }
  return null
}
export { $ as r, Q as t, t as n }
