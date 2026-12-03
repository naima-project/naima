import { t as e } from "./rolldown-runtime-DK3Fl9T5.js"
var t = e({
    Acceptor: () => U,
    Ambiguous: () => l,
    Card_VALUES: () => ie,
    DecodeError: () => u,
    NotQuiescent: () => o,
    Overflow: () => i,
    Reject: () => s,
    Rejected: () => c,
    StepError: () => n,
    StepLimit: () => a,
    Undefined: () => r,
    allowed: () => He,
    decode: () => ue,
    encode: () => le,
    initial: () => Q,
    inputs: () => Ve,
    internals: () => ae,
    mcrl2Label: () => de,
    outputs: () => Y,
    quiescent: () => Ue,
    start: () => Z,
    stateBytes: () => J,
    stateKey: () => Be,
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
var h = { BROKEN: 3, LOADING: 1, NONE: 0, READY: 2 }, ie = [`NONE`, `LOADING`, `READY`, `BROKEN`], ae = { maps: {}, Col: re }
function g(e) {
  let t = {}
  return t.card = `NONE`, t.behind = !1, t.sent = !1, t.again = !1, t.ask = !1, t.taking = !1, t.stale = !1, t.odd = !1, t
}
var _ = {
    acted: { code: 0, label: `c_acted`, fields: [], descs: [] },
    close: { code: 1, label: `c_close`, fields: [], descs: [] },
    dismiss: { code: 2, label: `c_dismiss`, fields: [], descs: [] },
    failed: { code: 3, label: `c_failed`, fields: [], descs: [] },
    loaded: { code: 4, label: `c_loaded`, fields: [], descs: [] },
    move: { code: 5, label: `c_move`, fields: [], descs: [] },
    open: { code: 6, label: `c_open`, fields: [], descs: [] },
    refused: { code: 7, label: `c_refused`, fields: [], descs: [] },
    retry: { code: 8, label: `c_retry`, fields: [], descs: [] },
    synced: { code: 9, label: `c_synced`, fields: [], descs: [] },
    taken: { code: 10, label: `c_taken`, fields: [`ok`], descs: [[`b`]] },
  },
  v = { sync: { code: 0, label: `c_sync`, fields: [], descs: [] }, take: { code: 1, label: `c_take`, fields: [], descs: [] } },
  oe = Object.keys(_),
  se = Object.keys(v)
function y(e, t) {
  return t[e.type].fields.map((t) => e[t])
}
function ce(e, t, n) {
  let r = { type: e }
  return n[e].fields.forEach((e, n) => {
    r[e] = t[n]
  }),
    r
}
function le(e) {
  let t = [], [n, r, i] = `event` in e ? [0, e.event, _] : [1, e.action, v], a = i[r.type]
  return t.push(n), p(a.code, [`n`], t), y(r, i).forEach((e, n) => p(e, a.descs[n], t)), Uint8Array.from(t)
}
function ue(e) {
  if (e.length === 0 || e[0] > 1) throw new u(`a side`)
  let t = e[0], [n, r] = m(e, 1, [`n`]), i = t === 0 ? _ : v, a = (t === 0 ? oe : se)[n]
  if (a === void 0) throw new u(`a label code`)
  let o = []
  for (let t of i[a].descs) {
    let n
    ;[n, r] = m(e, r, t), o.push(n)
  }
  if (r !== e.length) throw new u(`trailing bytes`)
  let s = ce(a, o, i)
  return t === 0 ? { event: s } : { action: s }
}
function de(e) {
  let t = `event` in e ? e.event : e.action
  switch (`event` in e ? `e:` + t.type : `a:` + t.type) {
    case `e:acted`:
      return `c_acted`
    case `e:close`:
      return `c_close`
    case `e:dismiss`:
      return `c_dismiss`
    case `e:failed`:
      return `c_failed`
    case `e:loaded`:
      return `c_loaded`
    case `e:move`:
      return `c_move`
    case `e:open`:
      return `c_open`
    case `e:refused`:
      return `c_refused`
    case `e:retry`:
      return `c_retry`
    case `e:synced`:
      return `c_synced`
    case `e:taken`:
      return `c_taken(` + String(t.ok) + `)`
    case `a:sync`:
      return `c_sync`
    case `a:take`:
      return `c_take`
  }
  throw Error(`not an entry of this model`)
}
function b(e, t) {
  return e.card === `NONE` ? [] : null
}
function x(e, t) {
  e.card = `LOADING`, e.behind = !0
}
function S(e, t) {
  return e.card === `NONE` ? null : []
}
function C(e, t) {
  e.card = `NONE`, e.behind = !1, e.sent = !1, e.again = !1, e.ask = !1, e.taking = !1, e.stale = !1, e.odd = !1
}
function w(e, t) {
  return e.card === `NONE` ? null : []
}
function T(e, t) {
  let n = e.sent, r = e.taking
  e.behind = !0, e.again = n, e.ask = !1, e.stale = r
}
function E(e, t) {
  return e.card === `BROKEN` ? [] : null
}
function D(e, t) {
  e.card = `LOADING`, e.behind = !0
}
function O(e, t) {
  return e.odd ? [] : null
}
function k(e, t) {
  e.odd = !1
}
function A(e, t) {
  return e.card === `LOADING` ? [] : null
}
function j(e, t) {
  e.card = `READY`
}
function M(e, t) {
  return e.card !== `LOADING` && e.card !== `READY` ? null : []
}
function N(e, t) {
  let n = e.taking
  e.card = `BROKEN`, e.behind = !0, e.sent = !1, e.again = !1, e.ask = !1, e.stale = n
}
function P(e, t) {
  return e.card === `READY` && e.sent ? [] : null
}
function F(e, t) {
  e.behind = e.again, e.sent = !1, e.again = !1
}
function I(e, t) {
  return e.card === `READY` ? [] : null
}
function L(e, t) {
  let n = e.behind || e.sent || e.taking, r = e.again || e.sent, i = !e.behind && !e.sent && !e.taking
  e.behind = n, e.again = r, e.ask = i
}
function R(e, t) {
  return e.card === `READY` ? [] : null
}
function z(e, t) {
  e.odd = !0
}
function B(e, t) {
  let n = t[0]
  return e.taking ? [n] : null
}
function V(e, t) {
  let [n] = t, r = e.stale || !n, i = e.odd || !n
  e.behind = r, e.taking = !1, e.stale = !1, e.odd = i
}
function H(e, t) {
  return e.ask ? [] : null
}
function fe(e, t) {
  e.ask = !1, e.taking = !0
}
function pe(e, t) {
  return e.card !== `READY` || !e.behind || e.sent || e.taking || e.ask ? null : []
}
function me(e, t) {
  e.sent = !0, e.again = !1
}
var he = {
    "a:sync": [[pe, me]],
    "a:take": [[H, fe]],
    "e:acted": [[I, L]],
    "e:close": [[S, C]],
    "e:dismiss": [[O, k]],
    "e:failed": [[M, N]],
    "e:loaded": [[A, j]],
    "e:move": [[w, T]],
    "e:open": [[b, x]],
    "e:refused": [[R, z]],
    "e:retry": [[E, D]],
    "e:synced": [[P, F]],
    "e:taken": [[B, V]],
  },
  U = class {
    #e
    constructor(e) {
      this.#e = g(e)
    }
    accept(e) {
      let [t, n] = `event` in e ? [`e:` + e.event.type, y(e.event, _)] : [`a:` + e.action.type, y(e.action, v)], r = []
      for (let [e, i] of he[t] ?? []) {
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
function W(e) {
  return { ...e }
}
function ge(e, t) {
  return e.card === `NONE` ? [] : null
}
function _e(e, t) {
  e.card = `LOADING`, e.behind = !0
}
function ve(e, t) {
  return e.card === `NONE` ? null : []
}
function ye(e, t) {
  e.card = `NONE`, e.behind = !1, e.sent = !1, e.again = !1, e.ask = !1, e.taking = !1, e.stale = !1, e.odd = !1
}
function be(e, t) {
  return e.card === `NONE` ? null : []
}
function xe(e, t) {
  let n = e.sent, r = e.taking
  e.behind = !0, e.again = n, e.ask = !1, e.stale = r
}
function Se(e, t) {
  return e.card === `BROKEN` ? [] : null
}
function Ce(e, t) {
  e.card = `LOADING`, e.behind = !0
}
function we(e, t) {
  return e.odd ? [] : null
}
function Te(e, t) {
  e.odd = !1
}
function Ee(e, t) {
  return e.card === `LOADING` ? [] : null
}
function De(e, t) {
  e.card = `READY`
}
function Oe(e, t) {
  return e.card !== `LOADING` && e.card !== `READY` ? null : []
}
function ke(e, t) {
  let n = e.taking
  e.card = `BROKEN`, e.behind = !0, e.sent = !1, e.again = !1, e.ask = !1, e.stale = n
}
function Ae(e, t) {
  return e.card === `READY` && e.sent ? [] : null
}
function je(e, t) {
  e.behind = e.again, e.sent = !1, e.again = !1
}
function Me(e, t) {
  return e.card === `READY` ? [] : null
}
function Ne(e, t) {
  let n = e.behind || e.sent || e.taking, r = e.again || e.sent, i = !e.behind && !e.sent && !e.taking
  e.behind = n, e.again = r, e.ask = i
}
function Pe(e, t) {
  return e.card === `READY` ? [] : null
}
function Fe(e, t) {
  e.odd = !0
}
function Ie(e, t) {
  let n = t[0]
  return e.taking ? [n] : null
}
function Le(e, t) {
  let [n] = t, r = e.stale || !n, i = e.odd || !n
  e.behind = r, e.taking = !1, e.stale = !1, e.odd = i
}
function Re(e, t) {
  return e.ask ? (t.push({ type: `take` }), e.ask = !1, e.taking = !0, !0) : !1
}
function ze(e, t) {
  return e.card !== `READY` || !e.behind || e.sent || e.taking || e.ask ? !1 : (t.push({ type: `sync` }), e.sent = !0, e.again = !1, !0)
}
var G = [
    [`open`, ge, _e],
    [`close`, ve, ye],
    [`move`, be, xe],
    [`retry`, Se, Ce],
    [`dismiss`, we, Te],
    [`loaded`, Ee, De],
    [`failed`, Oe, ke],
    [`synced`, Ae, je],
    [`acted`, Me, Ne],
    [`refused`, Pe, Fe],
    [`taken`, Ie, Le],
  ],
  K = [Re, ze],
  q = {}
for (let [e, t, n] of G) (q[e] ??= []).push([t, n])
function J(e) {
  let t = e, n = []
  return p(t.card, [`e`, [`NONE`, `LOADING`, `READY`, `BROKEN`]], n),
    p(t.behind, [`b`], n),
    p(t.sent, [`b`], n),
    p(t.again, [`b`], n),
    p(t.ask, [`b`], n),
    p(t.taking, [`b`], n),
    p(t.stale, [`b`], n),
    p(t.odd, [`b`], n),
    Uint8Array.from(n)
}
function Be(e) {
  return [...J(e)].map((e) => e.toString(16).padStart(2, `0`)).join(``)
}
var Ve = [{
    summand: `c_open`,
    label: `c_open`,
    type: `open`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[0]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_close`,
    label: `c_close`,
    type: `close`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[1]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_move`,
    label: `c_move`,
    type: `move`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[2]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_retry`,
    label: `c_retry`,
    type: `retry`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[3]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_dismiss`,
    label: `c_dismiss`,
    type: `dismiss`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[4]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_loaded`,
    label: `c_loaded`,
    type: `loaded`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[5]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_failed`,
    label: `c_failed`,
    type: `failed`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[6]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_synced`,
    label: `c_synced`,
    type: `synced`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[7]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_acted`,
    label: `c_acted`,
    type: `acted`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[8]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_refused`,
    label: `c_refused`,
    type: `refused`,
    args: [],
    next(e, t) {
      let [n, r, i] = G[9]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_taken`,
    label: `c_taken`,
    type: `taken`,
    args: [{ name: `ok`, sort: { kind: `bool` } }],
    next(e, t) {
      let [n, r, i] = G[10]
      if (t.type !== n) return null
      let a = W(e), o = r(a, y(t, _))
      return o === null ? null : (i(a, o), a)
    },
  }],
  Y = [{
    summand: `c_take`,
    label: `c_take`,
    type: `take`,
    args: [],
    next(e) {
      let t = W(e), n = []
      return K[0](t, n) ? { state: t, action: n[0] } : null
    },
  }, {
    summand: `c_sync`,
    label: `c_sync`,
    type: `sync`,
    args: [],
    next(e) {
      let t = W(e), n = []
      return K[1](t, n) ? { state: t, action: n[0] } : null
    },
  }]
function X(e, t) {
  let n = 0
  for (;;) {
    if (!K.some((n) => n(e, t))) return
    if (n += 1, n >= 2 ** 24) throw new a(`2^24 actions in one step`)
  }
}
function Z(e) {
  return g(e)
}
function Q(e) {
  let t = W(Z(e)), n = []
  return X(t, n), { state: t, actions: n }
}
function He(e, t) {
  return (q[t.type] ?? []).some(([n]) => n(e, y(t, _)) !== null)
}
function Ue(e) {
  return Y.every((t) => t.next(e) === null)
}
function $(e, t) {
  let n = W(e), r = y(t, _)
  for (let [e, i] of q[t.type] ?? []) {
    let t = e(n, r)
    if (t !== null) {
      i(n, t)
      let e = []
      return X(n, e), { state: n, actions: e }
    }
  }
  return null
}
export { $ as n, Q as t, t as r }
