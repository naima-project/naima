import { t as e } from "./rolldown-runtime-DK3Fl9T5.js"
var t = e({
    Acceptor: () => V,
    Ambiguous: () => l,
    DecodeError: () => u,
    Filter_VALUES: () => g,
    Focus_VALUES: () => ie,
    NotQuiescent: () => o,
    Overflow: () => i,
    Reject: () => s,
    Rejected: () => c,
    Shown_VALUES: () => ae,
    StepError: () => n,
    StepLimit: () => a,
    Undefined: () => r,
    allowed: () => Q,
    decode: () => de,
    encode: () => ue,
    initial: () => Z,
    inputs: () => q,
    internals: () => oe,
    mcrl2Label: () => x,
    outputs: () => J,
    quiescent: () => Ae,
    start: () => X,
    stateBytes: () => K,
    stateKey: () => ke,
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
var h = { ALL: 0, BUGS: 2, EVERY: 0, GOALS: 4, NONE: 0, ONE: 1, OPEN_BUGS: 1, OPEN_TESTS: 2, TESTS: 3, WAITS: 1 },
  g = [`EVERY`, `WAITS`, `BUGS`, `TESTS`, `GOALS`],
  ie = [`ALL`, `ONE`],
  ae = [`NONE`, `OPEN_BUGS`, `OPEN_TESTS`],
  oe = { maps: {}, Col: re }
function _(e) {
  let t = {}
  return t.filter = `EVERY`, t.more = !1, t.focus = `ALL`, t.list = `NONE`, t.due = !1, t
}
var v = {
    bugsOf: { code: 0, label: `c_bugs_of`, fields: [], descs: [] },
    close: { code: 1, label: `c_close`, fields: [], descs: [] },
    fewer: { code: 2, label: `c_fewer`, fields: [], descs: [] },
    more: { code: 3, label: `c_more`, fields: [], descs: [] },
    only: { code: 4, label: `c_only`, fields: [`f`], descs: [[`e`, [`EVERY`, `WAITS`, `BUGS`, `TESTS`, `GOALS`]]] },
    testsOf: { code: 5, label: `c_tests_of`, fields: [], descs: [] },
    waitsAll: { code: 6, label: `c_waits_all`, fields: [], descs: [] },
    waitsOf: { code: 7, label: `c_waits_of`, fields: [], descs: [] },
  },
  y = { reveal: { code: 0, label: `c_reveal`, fields: [], descs: [] } },
  se = Object.keys(v),
  ce = Object.keys(y)
function b(e, t) {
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
  let t = [], [n, r, i] = `event` in e ? [0, e.event, v] : [1, e.action, y], a = i[r.type]
  return t.push(n), p(a.code, [`n`], t), b(r, i).forEach((e, n) => p(e, a.descs[n], t)), Uint8Array.from(t)
}
function de(e) {
  if (e.length === 0 || e[0] > 1) throw new u(`a side`)
  let t = e[0], [n, r] = m(e, 1, [`n`]), i = t === 0 ? v : y, a = (t === 0 ? se : ce)[n]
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
    case `e:bugsOf`:
      return `c_bugs_of`
    case `e:close`:
      return `c_close`
    case `e:fewer`:
      return `c_fewer`
    case `e:more`:
      return `c_more`
    case `e:only`:
      return `c_only(` + String(t.f) + `)`
    case `e:testsOf`:
      return `c_tests_of`
    case `e:waitsAll`:
      return `c_waits_all`
    case `e:waitsOf`:
      return `c_waits_of`
    case `a:reveal`:
      return `c_reveal`
  }
  throw Error(`not an entry of this model`)
}
function S(e, t) {
  let n = t[0]
  return e.due ? null : [n]
}
function C(e, t) {
  let [n] = t
  e.filter = n
}
function w(e, t) {
  return e.due ? null : []
}
function T(e, t) {
  e.focus = `ALL`, e.due = !0
}
function E(e, t) {
  return e.due ? null : []
}
function D(e, t) {
  e.more = !0
}
function O(e, t) {
  return e.due ? null : []
}
function k(e, t) {
  e.more = !1
}
function A(e, t) {
  return e.due ? null : []
}
function j(e, t) {
  e.focus = `ONE`, e.due = !0
}
function M(e, t) {
  return e.due ? null : []
}
function N(e, t) {
  e.list = `OPEN_BUGS`
}
function P(e, t) {
  return e.due ? null : []
}
function F(e, t) {
  e.list = `OPEN_TESTS`
}
function I(e, t) {
  return e.due ? null : []
}
function L(e, t) {
  e.list = `NONE`
}
function R(e, t) {
  return e.due ? [] : null
}
function z(e, t) {
  e.due = !1
}
var B = {
    "a:reveal": [[R, z]],
    "e:bugsOf": [[M, N]],
    "e:close": [[I, L]],
    "e:fewer": [[O, k]],
    "e:more": [[E, D]],
    "e:only": [[S, C]],
    "e:testsOf": [[P, F]],
    "e:waitsAll": [[w, T]],
    "e:waitsOf": [[A, j]],
  },
  V = class {
    #e
    constructor(e) {
      this.#e = _(e)
    }
    accept(e) {
      let [t, n] = `event` in e ? [`e:` + e.event.type, b(e.event, v)] : [`a:` + e.action.type, b(e.action, y)], r = []
      for (let [e, i] of B[t] ?? []) {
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
function H(e) {
  return { ...e }
}
function fe(e, t) {
  let n = t[0]
  return e.due ? null : [n]
}
function pe(e, t) {
  let [n] = t
  e.filter = n
}
function me(e, t) {
  return e.due ? null : []
}
function he(e, t) {
  e.focus = `ALL`, e.due = !0
}
function ge(e, t) {
  return e.due ? null : []
}
function _e(e, t) {
  e.more = !0
}
function ve(e, t) {
  return e.due ? null : []
}
function ye(e, t) {
  e.more = !1
}
function be(e, t) {
  return e.due ? null : []
}
function xe(e, t) {
  e.focus = `ONE`, e.due = !0
}
function Se(e, t) {
  return e.due ? null : []
}
function Ce(e, t) {
  e.list = `OPEN_BUGS`
}
function we(e, t) {
  return e.due ? null : []
}
function Te(e, t) {
  e.list = `OPEN_TESTS`
}
function Ee(e, t) {
  return e.due ? null : []
}
function De(e, t) {
  e.list = `NONE`
}
function Oe(e, t) {
  return e.due ? (t.push({ type: `reveal` }), e.due = !1, !0) : !1
}
var U = [[`only`, fe, pe], [`waitsAll`, me, he], [`more`, ge, _e], [`fewer`, ve, ye], [`waitsOf`, be, xe], [`bugsOf`, Se, Ce], [`testsOf`, we, Te], [
    `close`,
    Ee,
    De,
  ]],
  W = [Oe],
  G = {}
for (let [e, t, n] of U) (G[e] ??= []).push([t, n])
function K(e) {
  let t = e, n = []
  return p(t.filter, [`e`, [`EVERY`, `WAITS`, `BUGS`, `TESTS`, `GOALS`]], n),
    p(t.more, [`b`], n),
    p(t.focus, [`e`, [`ALL`, `ONE`]], n),
    p(t.list, [`e`, [`NONE`, `OPEN_BUGS`, `OPEN_TESTS`]], n),
    p(t.due, [`b`], n),
    Uint8Array.from(n)
}
function ke(e) {
  return [...K(e)].map((e) => e.toString(16).padStart(2, `0`)).join(``)
}
var q = [{
    summand: `c_only`,
    label: `c_only`,
    type: `only`,
    args: [{ name: `f`, sort: { kind: `enum`, sort: `Filter`, values: [`EVERY`, `WAITS`, `BUGS`, `TESTS`, `GOALS`] } }],
    next(e, t) {
      let [n, r, i] = U[0]
      if (t.type !== n) return null
      let a = H(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_waits_all`,
    label: `c_waits_all`,
    type: `waitsAll`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[1]
      if (t.type !== n) return null
      let a = H(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_more`,
    label: `c_more`,
    type: `more`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[2]
      if (t.type !== n) return null
      let a = H(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_fewer`,
    label: `c_fewer`,
    type: `fewer`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[3]
      if (t.type !== n) return null
      let a = H(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_waits_of`,
    label: `c_waits_of`,
    type: `waitsOf`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[4]
      if (t.type !== n) return null
      let a = H(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_bugs_of`,
    label: `c_bugs_of`,
    type: `bugsOf`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[5]
      if (t.type !== n) return null
      let a = H(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_tests_of`,
    label: `c_tests_of`,
    type: `testsOf`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[6]
      if (t.type !== n) return null
      let a = H(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_close`,
    label: `c_close`,
    type: `close`,
    args: [],
    next(e, t) {
      let [n, r, i] = U[7]
      if (t.type !== n) return null
      let a = H(e), o = r(a, b(t, v))
      return o === null ? null : (i(a, o), a)
    },
  }],
  J = [{
    summand: `c_reveal`,
    label: `c_reveal`,
    type: `reveal`,
    args: [],
    next(e) {
      let t = H(e), n = []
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
  let t = H(X(e)), n = []
  return Y(t, n), { state: t, actions: n }
}
function Q(e, t) {
  return (G[t.type] ?? []).some(([n]) => n(e, b(t, v)) !== null)
}
function Ae(e) {
  return J.every((t) => t.next(e) === null)
}
function $(e, t) {
  let n = H(e), r = b(t, v)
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
export { $ as a, n as t, Q as n, t as r, Z as i }
