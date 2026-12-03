import { t as e } from "./rolldown-runtime-DK3Fl9T5.js"
var t = e({
    Acceptor: () => Je,
    Ambiguous: () => l,
    DecodeError: () => u,
    Job_VALUES: () => re,
    NotQuiescent: () => o,
    Outcome_VALUES: () => ie,
    Overflow: () => i,
    Reject: () => s,
    Rejected: () => c,
    StepError: () => n,
    StepLimit: () => a,
    Undefined: () => r,
    allowed: () => Q,
    decode: () => ue,
    encode: () => le,
    initial: () => Z,
    inputs: () => Ut,
    internals: () => ae,
    mcrl2Label: () => de,
    outputs: () => J,
    quiescent: () => Wt,
    start: () => X,
    stateBytes: () => q,
    stateKey: () => Ht,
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
function d(e) {
  if (!Number.isSafeInteger(e)) throw new i(String(e) + ` is not an exact integer`)
  return e
}
function f(e, t) {
  return d(e + t)
}
function p(e, t) {
  return d(e - t)
}
function m(e, t, n, r) {
  if (e < t || e > n) throw new i(r + ` = ` + e + ` does not fit [` + t + `, ` + n + `]`)
  return e
}
function h(e) {
  if (e < 0) throw new r(`Int2Nat(` + e + `)`)
  return e
}
function ee(e, t) {
  return typeof e == `string` ? b[e] - b[t] : typeof e == `boolean` ? !!e - +!!t : e < t ? -1 : +(e > t)
}
function g(e, t) {
  let n = [], r = e, i = t
  for (;;) {
    if (Array.isArray(r)) n.push([r, i, 0])
    else {
      let e = ee(r, i)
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
function te(e, t) {
  return e === t || Array.isArray(e) && g(e, t) === 0
}
function _(e) {
  return typeof e == `number` ? String(e) : JSON.stringify(e)
}
var ne = class e {
  d
  m
  r
  constructor(e) {
    this.d = e, this.m = new Map(), this.r = null
  }
  get(e) {
    let t = this.m.get(_(e))
    return t === void 0 ? this.d : t[1]
  }
  set(e, t) {
    this.r !== null && m(t, this.r[0], this.r[1], this.r[2]), te(t, this.d) ? this.m.delete(_(e)) : this.m.set(_(e), [e, t])
  }
  clone() {
    let t = new e(this.d)
    return t.m = new Map(this.m), t.r = this.r, t
  }
  entries() {
    return [...this.m.values()].sort((e, t) => g(e[0], t[0]))
  }
}
function v(e, t, r) {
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
function y(e, t, n) {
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
var b = { BUILD: 4, CHECK: 1, DONE: 0, FAILED: 1, GENERATE: 2, NOJOB: 0, RUN: 3, VIOLATED: 2 },
  re = [`NOJOB`, `CHECK`, `GENERATE`, `RUN`, `BUILD`],
  ie = [`DONE`, `FAILED`, `VIOLATED`],
  ae = { maps: {}, Col: ne }
function x(e) {
  let t = {}
  return t.n = m(0, 0, 4294967295, `n`),
    t.c = m(0, 0, 4294967295, `c`),
    t.r = m(0, 0, 4294967295, `r`),
    t.b = m(1, 0, 4294967295, `b`),
    t.road = m(0, 0, 4294967295, `road`),
    t.back0 = !1,
    t.want = !0,
    t.asking = !1,
    t.stale = !1,
    t.ready = !1,
    t.dirty = !1,
    t.saving = !1,
    t.job = `NOJOB`,
    t.reload = !1,
    t.cex = !1,
    t
}
var S = {
    back: { code: 0, label: `c_back`, fields: [], descs: [] },
    build: { code: 1, label: `c_build`, fields: [], descs: [] },
    check: { code: 2, label: `c_check`, fields: [], descs: [] },
    done: { code: 3, label: `c_done`, fields: [`o`], descs: [[`e`, [`DONE`, `FAILED`, `VIOLATED`]]] },
    edit: { code: 4, label: `c_edit`, fields: [], descs: [] },
    fire: { code: 5, label: `c_fire`, fields: [], descs: [] },
    forward: { code: 6, label: `c_forward`, fields: [], descs: [] },
    generate: { code: 7, label: `c_generate`, fields: [], descs: [] },
    memory: { code: 8, label: `c_memory`, fields: [], descs: [] },
    only: { code: 9, label: `c_only`, fields: [`m`, `k`, `p`], descs: [[`n`], [`n`], [`n`]] },
    open: { code: 10, label: `c_open`, fields: [`m`, `k`, `p`], descs: [[`n`], [`n`], [`n`]] },
    real: { code: 11, label: `c_real`, fields: [], descs: [] },
    remove: { code: 12, label: `c_remove`, fields: [`i`], descs: [[`n`]] },
    removeshown: { code: 13, label: `c_removeshown`, fields: [`m`, `k`], descs: [[`n`], [`n`]] },
    revert: { code: 14, label: `c_revert`, fields: [], descs: [] },
    run: { code: 15, label: `c_run`, fields: [], descs: [] },
    save: { code: 16, label: `c_save`, fields: [], descs: [] },
    saved: { code: 17, label: `c_saved`, fields: [`ok`], descs: [[`b`]] },
    stop: { code: 18, label: `c_stop`, fields: [], descs: [] },
    switch_: { code: 19, label: `c_switch`, fields: [`i`, `m`, `k`, `p`], descs: [[`n`], [`n`], [`n`], [`n`]] },
    undo: { code: 20, label: `c_undo`, fields: [], descs: [] },
  },
  C = {
    ask: { code: 0, label: `c_ask`, fields: [], descs: [] },
    reload: { code: 1, label: `c_reload`, fields: [], descs: [] },
    replay: { code: 2, label: `c_replay`, fields: [], descs: [] },
    show: { code: 3, label: `c_show`, fields: [], descs: [] },
  },
  oe = Object.keys(S),
  se = Object.keys(C)
function w(e, t) {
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
  let t = [], [n, r, i] = `event` in e ? [0, e.event, S] : [1, e.action, C], a = i[r.type]
  return t.push(n), v(a.code, [`n`], t), w(r, i).forEach((e, n) => v(e, a.descs[n], t)), Uint8Array.from(t)
}
function ue(e) {
  if (e.length === 0 || e[0] > 1) throw new u(`a side`)
  let t = e[0], [n, r] = y(e, 1, [`n`]), i = t === 0 ? S : C, a = (t === 0 ? oe : se)[n]
  if (a === void 0) throw new u(`a label code`)
  let o = []
  for (let t of i[a].descs) {
    let n
    ;[n, r] = y(e, r, t), o.push(n)
  }
  if (r !== e.length) throw new u(`trailing bytes`)
  let s = ce(a, o, i)
  return t === 0 ? { event: s } : { action: s }
}
function de(e) {
  let t = `event` in e ? e.event : e.action
  switch (`event` in e ? `e:` + t.type : `a:` + t.type) {
    case `e:back`:
      return `c_back`
    case `e:build`:
      return `c_build`
    case `e:check`:
      return `c_check`
    case `e:done`:
      return `c_done(` + String(t.o) + `)`
    case `e:edit`:
      return `c_edit`
    case `e:fire`:
      return `c_fire`
    case `e:forward`:
      return `c_forward`
    case `e:generate`:
      return `c_generate`
    case `e:memory`:
      return `c_memory`
    case `e:only`:
      return `c_only(` + String(t.m) + `, ` + String(t.k) + `, ` + String(t.p) + `)`
    case `e:open`:
      return `c_open(` + String(t.m) + `, ` + String(t.k) + `, ` + String(t.p) + `)`
    case `e:real`:
      return `c_real`
    case `e:remove`:
      return `c_remove(` + String(t.i) + `)`
    case `e:removeshown`:
      return `c_removeshown(` + String(t.m) + `, ` + String(t.k) + `)`
    case `e:revert`:
      return `c_revert`
    case `e:run`:
      return `c_run`
    case `e:save`:
      return `c_save`
    case `e:saved`:
      return `c_saved(` + String(t.ok) + `)`
    case `e:stop`:
      return `c_stop`
    case `e:switch_`:
      return `c_switch(` + String(t.i) + `, ` + String(t.m) + `, ` + String(t.k) + `, ` + String(t.p) + `)`
    case `e:undo`:
      return `c_undo`
    case `a:ask`:
      return `c_ask`
    case `a:reload`:
      return `c_reload`
    case `a:replay`:
      return `c_replay`
    case `a:show`:
      return `c_show`
  }
  throw Error(`not an entry of this model`)
}
function fe(e, t) {
  return e.c === e.n ? [] : null
}
function T(e, t) {
  let n = f(e.n, 1), r = f(e.c, 1), i = e.asking
  e.n = m(n, 0, 4294967295, `n`), e.c = m(r, 0, 4294967295, `c`), e.want = !0, e.stale = i, e.ready = !1
}
function E(e, t) {
  return e.c < e.n ? [] : null
}
function D(e, t) {
  let n = f(e.c, 1), r = f(e.c, 1), i = Math.min(e.r, e.c), a = f(e.b, 1), o = e.b, s = e.asking
  e.n = m(n, 0, 4294967295, `n`),
    e.c = m(r, 0, 4294967295, `c`),
    e.r = m(i, 0, 4294967295, `r`),
    e.b = m(a, 0, 4294967295, `b`),
    e.road = m(o, 0, 4294967295, `road`),
    e.back0 = !1,
    e.want = !0,
    e.stale = s,
    e.ready = !1
}
function O(e, t) {
  return e.c > 0 ? [] : null
}
function k(e, t) {
  let n = h(p(e.c, 1)), r = e.asking
  e.c = m(n, 0, 4294967295, `c`), e.want = !0, e.stale = r, e.ready = !1
}
function A(e, t) {
  return e.c < e.n ? [] : null
}
function j(e, t) {
  let n = f(e.c, 1), r = e.asking
  e.c = m(n, 0, 4294967295, `c`), e.want = !0, e.stale = r, e.ready = !1
}
function M(e, t) {
  return e.c === e.n && e.n > e.r ? [] : null
}
function N(e, t) {
  let n = h(p(e.n, 1)), r = h(p(e.c, 1)), i = e.asking
  e.n = m(n, 0, 4294967295, `n`), e.c = m(r, 0, 4294967295, `c`), e.want = !0, e.stale = i, e.ready = !1
}
function P(e, t) {
  let n = t[0], r = t[1], i = t[2], a = t[3]
  return n < e.b && i <= r && a <= r ? [n, r, i, a] : null
}
function F(e, t) {
  let [n, r, i, a] = t, o = r, s = a, c = i, l = n, u = e.asking
  e.n = m(o, 0, 4294967295, `n`),
    e.c = m(s, 0, 4294967295, `c`),
    e.r = m(c, 0, 4294967295, `r`),
    e.road = m(l, 0, 4294967295, `road`),
    e.back0 = !1,
    e.want = !0,
    e.stale = u,
    e.ready = !1
}
function I(e, t) {
  let n = t[0], r = t[1], i = t[2]
  return r <= n && i <= n ? [n, r, i] : null
}
function L(e, t) {
  let [n, r, i] = t, a = n, o = i, s = r, c = f(e.b, 1), l = e.b, u = e.asking
  e.n = m(a, 0, 4294967295, `n`),
    e.c = m(o, 0, 4294967295, `c`),
    e.r = m(s, 0, 4294967295, `r`),
    e.b = m(c, 0, 4294967295, `b`),
    e.road = m(l, 0, 4294967295, `road`),
    e.back0 = !1,
    e.want = !0,
    e.stale = u,
    e.ready = !1
}
function R(e, t) {
  let n = t[0], r = t[1], i = t[2]
  return r <= n && i <= n ? [n, r, i] : null
}
function z(e, t) {
  let [n, r, i] = t, a = n, o = i, s = r, c = e.asking
  e.n = m(a, 0, 4294967295, `n`),
    e.c = m(o, 0, 4294967295, `c`),
    e.r = m(s, 0, 4294967295, `r`),
    e.b = m(1, 0, 4294967295, `b`),
    e.road = m(0, 0, 4294967295, `road`),
    e.back0 = !1,
    e.want = !0,
    e.stale = c,
    e.ready = !1
}
function B(e, t) {
  let n = t[0]
  return 0 < n && n < e.b && n !== e.road ? [n] : null
}
function V(e, t) {
  let [n] = t, r = h(p(e.b, 1)), i = n < e.road ? h(p(e.road, 1)) : e.road
  e.b = m(r, 0, 4294967295, `b`), e.road = m(i, 0, 4294967295, `road`)
}
function pe(e, t) {
  let n = t[0], r = t[1]
  return 0 < e.road && e.road < e.b && r <= n ? [n, r] : null
}
function me(e, t) {
  let [n, r] = t, i = n, a = n, o = r, s = h(p(e.b, 1)), c = e.asking
  e.n = m(i, 0, 4294967295, `n`),
    e.c = m(a, 0, 4294967295, `c`),
    e.r = m(o, 0, 4294967295, `r`),
    e.b = m(s, 0, 4294967295, `b`),
    e.road = m(0, 0, 4294967295, `road`),
    e.back0 = !0,
    e.want = !0,
    e.stale = c,
    e.ready = !1
}
function he(e, t) {
  return e.r === e.n ? [] : null
}
function ge(e, t) {
  let n = f(e.n, 1), r = e.c === e.n ? f(e.c, 1) : e.c, i = f(e.r, 1), a = e.asking
  e.n = m(n, 0, 4294967295, `n`), e.c = m(r, 0, 4294967295, `c`), e.r = m(i, 0, 4294967295, `r`), e.want = !0, e.stale = a, e.ready = !1
}
function _e(e, t) {
  return e.asking ? [] : null
}
function ve(e, t) {
  let n = e.stale, r = !e.stale
  e.want = n, e.asking = !1, e.stale = !1, e.ready = r
}
function ye(e, t) {
  return e.saving ? null : []
}
function be(e, t) {
  e.dirty = !0
}
function xe(e, t) {
  return !e.dirty || e.saving ? null : []
}
function Se(e, t) {
  e.dirty = !1
}
function Ce(e, t) {
  return !e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function we(e, t) {
  e.saving = !0
}
function Te(e, t) {
  return e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function Ee(e, t) {
  e.job = `CHECK`
}
function De(e, t) {
  return e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function Oe(e, t) {
  e.job = `GENERATE`
}
function ke(e, t) {
  return e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function Ae(e, t) {
  e.job = `RUN`
}
function je(e, t) {
  return e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function Me(e, t) {
  e.job = `BUILD`
}
function Ne(e, t) {
  return e.job === `NOJOB` ? null : []
}
function Pe(e, t) {}
function Fe(e, t) {
  let n = t[0]
  return e.saving ? [n] : null
}
function Ie(e, t) {
  let [n] = t, r = !n, i = n
  e.dirty = r, e.saving = !1, e.reload = i
}
function Le(e, t) {
  let n = t[0]
  return e.job === `NOJOB` ? null : [n]
}
function Re(e, t) {
  let [n] = t, r = (e.job === `GENERATE` || e.job === `BUILD`) && n === `DONE`, i = e.job === `CHECK` && n === `VIOLATED`
  e.job = `NOJOB`, e.reload = r, e.cex = i
}
function ze(e, t) {
  return !e.want || e.asking ? null : []
}
function Be(e, t) {
  e.want = !1, e.asking = !0
}
function Ve(e, t) {
  return e.ready ? [] : null
}
function He(e, t) {
  e.ready = !1
}
function Ue(e, t) {
  return e.reload ? [] : null
}
function We(e, t) {
  e.reload = !1
}
function Ge(e, t) {
  return e.cex ? [] : null
}
function Ke(e, t) {
  e.cex = !1
}
var qe = {
    "a:ask": [[ze, Be]],
    "a:reload": [[Ue, We]],
    "a:replay": [[Ge, Ke]],
    "a:show": [[Ve, He]],
    "e:back": [[O, k]],
    "e:build": [[je, Me]],
    "e:check": [[Te, Ee]],
    "e:done": [[Le, Re]],
    "e:edit": [[ye, be]],
    "e:fire": [[fe, T], [E, D]],
    "e:forward": [[A, j]],
    "e:generate": [[De, Oe]],
    "e:memory": [[_e, ve]],
    "e:only": [[R, z]],
    "e:open": [[I, L]],
    "e:real": [[he, ge]],
    "e:remove": [[B, V]],
    "e:removeshown": [[pe, me]],
    "e:revert": [[xe, Se]],
    "e:run": [[ke, Ae]],
    "e:save": [[Ce, we]],
    "e:saved": [[Fe, Ie]],
    "e:stop": [[Ne, Pe]],
    "e:switch_": [[P, F]],
    "e:undo": [[M, N]],
  },
  Je = class {
    #e
    constructor(e) {
      this.#e = x(e)
    }
    accept(e) {
      let [t, n] = `event` in e ? [`e:` + e.event.type, w(e.event, S)] : [`a:` + e.action.type, w(e.action, C)], r = []
      for (let [e, i] of qe[t] ?? []) {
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
function Ye(e, t) {
  return e.c === e.n ? [] : null
}
function Xe(e, t) {
  let n = f(e.n, 1), r = f(e.c, 1), i = e.asking
  e.n = m(n, 0, 4294967295, `n`), e.c = m(r, 0, 4294967295, `c`), e.want = !0, e.stale = i, e.ready = !1
}
function Ze(e, t) {
  return e.c < e.n ? [] : null
}
function Qe(e, t) {
  let n = f(e.c, 1), r = f(e.c, 1), i = Math.min(e.r, e.c), a = f(e.b, 1), o = e.b, s = e.asking
  e.n = m(n, 0, 4294967295, `n`),
    e.c = m(r, 0, 4294967295, `c`),
    e.r = m(i, 0, 4294967295, `r`),
    e.b = m(a, 0, 4294967295, `b`),
    e.road = m(o, 0, 4294967295, `road`),
    e.back0 = !1,
    e.want = !0,
    e.stale = s,
    e.ready = !1
}
function $e(e, t) {
  return e.c > 0 ? [] : null
}
function U(e, t) {
  let n = h(p(e.c, 1)), r = e.asking
  e.c = m(n, 0, 4294967295, `c`), e.want = !0, e.stale = r, e.ready = !1
}
function et(e, t) {
  return e.c < e.n ? [] : null
}
function tt(e, t) {
  let n = f(e.c, 1), r = e.asking
  e.c = m(n, 0, 4294967295, `c`), e.want = !0, e.stale = r, e.ready = !1
}
function nt(e, t) {
  return e.c === e.n && e.n > e.r ? [] : null
}
function rt(e, t) {
  let n = h(p(e.n, 1)), r = h(p(e.c, 1)), i = e.asking
  e.n = m(n, 0, 4294967295, `n`), e.c = m(r, 0, 4294967295, `c`), e.want = !0, e.stale = i, e.ready = !1
}
function it(e, t) {
  let n = t[0], r = t[1], i = t[2], a = t[3]
  return n < e.b && i <= r && a <= r ? [n, r, i, a] : null
}
function at(e, t) {
  let [n, r, i, a] = t, o = r, s = a, c = i, l = n, u = e.asking
  e.n = m(o, 0, 4294967295, `n`),
    e.c = m(s, 0, 4294967295, `c`),
    e.r = m(c, 0, 4294967295, `r`),
    e.road = m(l, 0, 4294967295, `road`),
    e.back0 = !1,
    e.want = !0,
    e.stale = u,
    e.ready = !1
}
function ot(e, t) {
  let n = t[0], r = t[1], i = t[2]
  return r <= n && i <= n ? [n, r, i] : null
}
function st(e, t) {
  let [n, r, i] = t, a = n, o = i, s = r, c = f(e.b, 1), l = e.b, u = e.asking
  e.n = m(a, 0, 4294967295, `n`),
    e.c = m(o, 0, 4294967295, `c`),
    e.r = m(s, 0, 4294967295, `r`),
    e.b = m(c, 0, 4294967295, `b`),
    e.road = m(l, 0, 4294967295, `road`),
    e.back0 = !1,
    e.want = !0,
    e.stale = u,
    e.ready = !1
}
function ct(e, t) {
  let n = t[0], r = t[1], i = t[2]
  return r <= n && i <= n ? [n, r, i] : null
}
function lt(e, t) {
  let [n, r, i] = t, a = n, o = i, s = r, c = e.asking
  e.n = m(a, 0, 4294967295, `n`),
    e.c = m(o, 0, 4294967295, `c`),
    e.r = m(s, 0, 4294967295, `r`),
    e.b = m(1, 0, 4294967295, `b`),
    e.road = m(0, 0, 4294967295, `road`),
    e.back0 = !1,
    e.want = !0,
    e.stale = c,
    e.ready = !1
}
function ut(e, t) {
  let n = t[0]
  return 0 < n && n < e.b && n !== e.road ? [n] : null
}
function dt(e, t) {
  let [n] = t, r = h(p(e.b, 1)), i = n < e.road ? h(p(e.road, 1)) : e.road
  e.b = m(r, 0, 4294967295, `b`), e.road = m(i, 0, 4294967295, `road`)
}
function ft(e, t) {
  let n = t[0], r = t[1]
  return 0 < e.road && e.road < e.b && r <= n ? [n, r] : null
}
function pt(e, t) {
  let [n, r] = t, i = n, a = n, o = r, s = h(p(e.b, 1)), c = e.asking
  e.n = m(i, 0, 4294967295, `n`),
    e.c = m(a, 0, 4294967295, `c`),
    e.r = m(o, 0, 4294967295, `r`),
    e.b = m(s, 0, 4294967295, `b`),
    e.road = m(0, 0, 4294967295, `road`),
    e.back0 = !0,
    e.want = !0,
    e.stale = c,
    e.ready = !1
}
function mt(e, t) {
  return e.r === e.n ? [] : null
}
function ht(e, t) {
  let n = f(e.n, 1), r = e.c === e.n ? f(e.c, 1) : e.c, i = f(e.r, 1), a = e.asking
  e.n = m(n, 0, 4294967295, `n`), e.c = m(r, 0, 4294967295, `c`), e.r = m(i, 0, 4294967295, `r`), e.want = !0, e.stale = a, e.ready = !1
}
function gt(e, t) {
  return e.asking ? [] : null
}
function _t(e, t) {
  let n = e.stale, r = !e.stale
  e.want = n, e.asking = !1, e.stale = !1, e.ready = r
}
function vt(e, t) {
  return e.saving ? null : []
}
function yt(e, t) {
  e.dirty = !0
}
function bt(e, t) {
  return !e.dirty || e.saving ? null : []
}
function xt(e, t) {
  e.dirty = !1
}
function St(e, t) {
  return !e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function Ct(e, t) {
  e.saving = !0
}
function wt(e, t) {
  return e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function Tt(e, t) {
  e.job = `CHECK`
}
function Et(e, t) {
  return e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function Dt(e, t) {
  e.job = `GENERATE`
}
function Ot(e, t) {
  return e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function kt(e, t) {
  e.job = `RUN`
}
function At(e, t) {
  return e.dirty || e.saving || e.job !== `NOJOB` ? null : []
}
function jt(e, t) {
  e.job = `BUILD`
}
function Mt(e, t) {
  return e.job === `NOJOB` ? null : []
}
function Nt(e, t) {}
function Pt(e, t) {
  let n = t[0]
  return e.saving ? [n] : null
}
function Ft(e, t) {
  let [n] = t, r = !n, i = n
  e.dirty = r, e.saving = !1, e.reload = i
}
function It(e, t) {
  let n = t[0]
  return e.job === `NOJOB` ? null : [n]
}
function Lt(e, t) {
  let [n] = t, r = (e.job === `GENERATE` || e.job === `BUILD`) && n === `DONE`, i = e.job === `CHECK` && n === `VIOLATED`
  e.job = `NOJOB`, e.reload = r, e.cex = i
}
function Rt(e, t) {
  return !e.want || e.asking ? !1 : (t.push({ type: `ask` }), e.want = !1, e.asking = !0, !0)
}
function zt(e, t) {
  return e.ready ? (t.push({ type: `show` }), e.ready = !1, !0) : !1
}
function Bt(e, t) {
  return e.reload ? (t.push({ type: `reload` }), e.reload = !1, !0) : !1
}
function Vt(e, t) {
  return e.cex ? (t.push({ type: `replay` }), e.cex = !1, !0) : !1
}
var W = [
    [`fire`, Ye, Xe],
    [`fire`, Ze, Qe],
    [`back`, $e, U],
    [`forward`, et, tt],
    [`undo`, nt, rt],
    [`switch_`, it, at],
    [`open`, ot, st],
    [`only`, ct, lt],
    [`remove`, ut, dt],
    [`removeshown`, ft, pt],
    [`real`, mt, ht],
    [`memory`, gt, _t],
    [`edit`, vt, yt],
    [`revert`, bt, xt],
    [`save`, St, Ct],
    [`check`, wt, Tt],
    [`generate`, Et, Dt],
    [`run`, Ot, kt],
    [`build`, At, jt],
    [`stop`, Mt, Nt],
    [`saved`, Pt, Ft],
    [`done`, It, Lt],
  ],
  G = [Rt, zt, Bt, Vt],
  K = {}
for (let [e, t, n] of W) (K[e] ??= []).push([t, n])
function q(e) {
  let t = e, n = []
  return v(t.n, [`n`], n),
    v(t.c, [`n`], n),
    v(t.r, [`n`], n),
    v(t.b, [`n`], n),
    v(t.road, [`n`], n),
    v(t.back0, [`b`], n),
    v(t.want, [`b`], n),
    v(t.asking, [`b`], n),
    v(t.stale, [`b`], n),
    v(t.ready, [`b`], n),
    v(t.dirty, [`b`], n),
    v(t.saving, [`b`], n),
    v(t.job, [`e`, [`NOJOB`, `CHECK`, `GENERATE`, `RUN`, `BUILD`]], n),
    v(t.reload, [`b`], n),
    v(t.cex, [`b`], n),
    Uint8Array.from(n)
}
function Ht(e) {
  return [...q(e)].map((e) => e.toString(16).padStart(2, `0`)).join(``)
}
var Ut = [{
    summand: `c_fire`,
    label: `c_fire`,
    type: `fire`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[0]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_fire#2`,
    label: `c_fire`,
    type: `fire`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[1]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_back`,
    label: `c_back`,
    type: `back`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[2]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_forward`,
    label: `c_forward`,
    type: `forward`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[3]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_undo`,
    label: `c_undo`,
    type: `undo`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[4]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_switch`,
    label: `c_switch`,
    type: `switch_`,
    args: [{ name: `i`, sort: { kind: `int`, sort: `Nat` } }, { name: `m`, sort: { kind: `int`, sort: `Nat` } }, {
      name: `k`,
      sort: { kind: `int`, sort: `Nat` },
    }, { name: `p`, sort: { kind: `int`, sort: `Nat` } }],
    next(e, t) {
      let [n, r, i] = W[5]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_open`,
    label: `c_open`,
    type: `open`,
    args: [{ name: `m`, sort: { kind: `int`, sort: `Nat` } }, { name: `k`, sort: { kind: `int`, sort: `Nat` } }, {
      name: `p`,
      sort: { kind: `int`, sort: `Nat` },
    }],
    next(e, t) {
      let [n, r, i] = W[6]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_only`,
    label: `c_only`,
    type: `only`,
    args: [{ name: `m`, sort: { kind: `int`, sort: `Nat` } }, { name: `k`, sort: { kind: `int`, sort: `Nat` } }, {
      name: `p`,
      sort: { kind: `int`, sort: `Nat` },
    }],
    next(e, t) {
      let [n, r, i] = W[7]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_remove`,
    label: `c_remove`,
    type: `remove`,
    args: [{ name: `i`, sort: { kind: `int`, sort: `Nat` } }],
    next(e, t) {
      let [n, r, i] = W[8]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_removeshown`,
    label: `c_removeshown`,
    type: `removeshown`,
    args: [{ name: `m`, sort: { kind: `int`, sort: `Nat` } }, { name: `k`, sort: { kind: `int`, sort: `Nat` } }],
    next(e, t) {
      let [n, r, i] = W[9]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_real`,
    label: `c_real`,
    type: `real`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[10]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_memory`,
    label: `c_memory`,
    type: `memory`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[11]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_edit`,
    label: `c_edit`,
    type: `edit`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[12]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_revert`,
    label: `c_revert`,
    type: `revert`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[13]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_save`,
    label: `c_save`,
    type: `save`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[14]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_check`,
    label: `c_check`,
    type: `check`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[15]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_generate`,
    label: `c_generate`,
    type: `generate`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[16]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_run`,
    label: `c_run`,
    type: `run`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[17]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_build`,
    label: `c_build`,
    type: `build`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[18]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_stop`,
    label: `c_stop`,
    type: `stop`,
    args: [],
    next(e, t) {
      let [n, r, i] = W[19]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_saved`,
    label: `c_saved`,
    type: `saved`,
    args: [{ name: `ok`, sort: { kind: `bool` } }],
    next(e, t) {
      let [n, r, i] = W[20]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }, {
    summand: `c_done`,
    label: `c_done`,
    type: `done`,
    args: [{ name: `o`, sort: { kind: `enum`, sort: `Outcome`, values: [`DONE`, `FAILED`, `VIOLATED`] } }],
    next(e, t) {
      let [n, r, i] = W[21]
      if (t.type !== n) return null
      let a = H(e), o = r(a, w(t, S))
      return o === null ? null : (i(a, o), a)
    },
  }],
  J = [{
    summand: `c_ask`,
    label: `c_ask`,
    type: `ask`,
    args: [],
    next(e) {
      let t = H(e), n = []
      return G[0](t, n) ? { state: t, action: n[0] } : null
    },
  }, {
    summand: `c_show`,
    label: `c_show`,
    type: `show`,
    args: [],
    next(e) {
      let t = H(e), n = []
      return G[1](t, n) ? { state: t, action: n[0] } : null
    },
  }, {
    summand: `c_reload`,
    label: `c_reload`,
    type: `reload`,
    args: [],
    next(e) {
      let t = H(e), n = []
      return G[2](t, n) ? { state: t, action: n[0] } : null
    },
  }, {
    summand: `c_replay`,
    label: `c_replay`,
    type: `replay`,
    args: [],
    next(e) {
      let t = H(e), n = []
      return G[3](t, n) ? { state: t, action: n[0] } : null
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
  return x(e)
}
function Z(e) {
  let t = H(X(e)), n = []
  return Y(t, n), { state: t, actions: n }
}
function Q(e, t) {
  return (K[t.type] ?? []).some(([n]) => n(e, w(t, S)) !== null)
}
function Wt(e) {
  return J.every((t) => t.next(e) === null)
}
function $(e, t) {
  let n = H(e), r = w(t, S)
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
export { $ as r, Q as t, t as i, Z as n }
