function e(e) {
  return "function" == typeof e
}
function t(e) {
  return e()
}
function n(e) {
  for (var t = 0; t < e.length; t++) e[t]()
}
function r() {
  var e, t
  return {
    promise: new Promise((n, r) => {
      e = n, t = r
    }),
    resolve: e,
    reject: t,
  }
}
function i(e, t) {
  if (Array.isArray(e)) return e
  if (void 0 === t || !(Symbol.iterator in e)) return Array.from(e)
  let n = []
  for (let r of e) if (n.push(r), n.length === t) break
  return n
}
function l(e) {
  console.warn("https://svelte.dev/e/hydration_mismatch")
}
function o(e) {
  Fr = e
}
function a(e) {
  if (null === e) throw l(), Ir
  return Qn = e
}
function s() {
  return a(ue(Qn))
}
function u(e) {
  if (Fr) {
    if (null !== ue(Qn)) throw l(), Ir
    Qn = e
  }
}
function f(e = 1) {
  if (Fr) {
    for (var t = e, n = Qn; t--;) n = ue(n)
    Qn = n
  }
}
function c(e = !0) {
  for (var t = 0, n = Qn;;) {
    if (8 === n.nodeType) {
      var r = n.data
      if ("]" === r) {
        if (0 === t) return n
        --t
      } else ("[" === r || "[!" === r || "[" === r[0] && !isNaN(Number(r.slice(1)))) && (t += 1)
    }
    var i = ue(n)
    e && n.remove(), n = i
  }
}
function d(e) {
  if (!e || 8 !== e.nodeType) throw l(), Ir
  return e.data
}
function h(e) {
  return e === this.v
}
function v(e, t) {
  return e == e ? e !== t || "object" == typeof e && !!e || "function" == typeof e : t == t
}
function p(e) {
  return !v(e, this.v)
}
function g(e) {
  throw Error("https://svelte.dev/e/lifecycle_outside_component")
}
function m(e, t = !1, n = !1) {
  return y(e, new Map(), "", Ur, null, n)
}
function y(e, t, n, r, i = null, l = !1) {
  if ("object" == typeof e && e) {
    var o = t.get(e)
    if (void 0 !== o) return o
    if (e instanceof Map) return new Map(e)
    if (e instanceof Set) return new Set(e)
    if (lr(e)) {
      var a = Array(e.length)
      t.set(e, a), null !== i && t.set(i, a)
      for (var s = 0; s < e.length; s += 1) {
        var u = e[s]
        s in e && (a[s] = y(u, t, n, r, null, l))
      }
      return a
    }
    if (vr(e) === dr) {
      for (var f of (a = {}, t.set(e, a), null !== i && t.set(i, a), Object.keys(e))) a[f] = y(e[f], t, n, r, null, l)
      return a
    }
    if (e instanceof Date) return e.getTime(), structuredClone(e)
    if ("function" == typeof e.toJSON && !l) return y(e.toJSON(), t, n, r, e)
  }
  if (e instanceof EventTarget) return e
  try {
    return structuredClone(e)
  } catch {
    return e
  }
}
function w(e) {
  Br = e
}
function b(e) {
  return function (e) {
    return null === e && g(),
      e.c ??= new Map(
        function (e) {
          let t = e.p
          for (; null !== t && null === t.c;) t = t.p
          return t?.c ?? null
        }(e) || void 0,
      )
  }(Br).get(e)
}
function _(e, t = !1, n) {
  Br = { p: Br, i: !1, c: null, e: null, s: e, x: null, r: wi, l: qr && !t ? { s: null, u: null, $: [] } : null }
}
function S(e) {
  var t = Br, n = t.e
  if (null !== n) { for (var r of (t.e = null, n)) xe(r) }
  return void 0 !== e && (t.x = e), t.i = !0, Br = t.p, x(e)
}
function x(e = {}) {
  return ur(e, Mr, { value: !0 }), e
}
function k() {
  return !qr || null !== Br && null === Br.l
}
function E() {
  var e = Gr
  Gr = [], n(e)
}
function $(e) {
  if (0 === Gr.length && !ni) {
    var t = Gr
    queueMicrotask(() => {
      t === Gr && E()
    })
  }
  Gr.push(e)
}
function N() {
  for (; Gr.length > 0;) E()
}
function A(e, t) {
  e.f = e.f & Kr | t
}
function O(e) {
  512 & e.f || null === e.deps ? A(e, mr) : A(e, wr)
}
function M(e, t) {
  2048 & e.f ? t.set(e, yr) : 4096 & e.f && 2048 !== t.get(e) && t.set(e, wr), A(e, mr)
}
function T(e, t) {
  if (t) {
    let t = document.body
    e.autofocus = !0,
      $(() => {
        document.activeElement === t && e.focus()
      })
  }
}
function C(e) {
  Fr && null !== se(e) && ve(e)
}
function W() {
  Jr || (Jr = !0,
    document.addEventListener("reset", (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented) { for (let t of e.target.elements) t[zr]?.() }
      })
    }, { capture: !0 }))
}
function D(e) {
  var t = mi, n = wi
  qe(null), Ue(null)
  try {
    return e()
  } finally {
    qe(t), Ue(n)
  }
}
function j(e, t, n, i) {
  function l(e) {
    if (!(16384 & f.f)) {
      c()
      try {
        i([...u, ...e])
      } catch (e) {
        me(e, f)
      }
      P()
    }
  }
  function o() {
    Promise.all(n.map((e) =>
      function (e) {
        let t = wi
        null === t && function () {
          throw Error("https://svelte.dev/e/async_derived_orphan")
        }()
        var n = void 0, i = Z(Vr), l = !mi, o = new Set()
        return function (e) {
          we(Nr | xr, e)
        }(() => {
          var a = wi, s = r()
          n = s.promise
          try {
            Promise.resolve(e()).then(s.resolve, (e) => {
              e !== Rr && s.reject(e)
            }).finally(P)
          } catch (e) {
            s.reject(e), P()
          }
          var u = Yr
          if (l) {
            if (32768 & a.f) { var f = z() }
            if (t.b?.is_rendered()) u.async_deriveds.get(a)?.reject(Zr)
            else for (let e of o.values()) e.reject(Zr)
            o.add(s), u.async_deriveds.set(a, s)
          }
          let c = (e, t = void 0) => {
            f?.(), o.delete(s), t !== Zr && (u.activate(), t ? (i.f |= Ar, X(i, t)) : (8388608 & i.f && (i.f ^= Ar), X(i, e)), u.deactivate())
          }
          s.promise.then(c, (e) => c(null, e || "unknown"))
        }),
          _e(() => {
            for (let e of o) e.reject(Zr)
          }),
          new Promise((e) => {
            !function t(r) {
              function l() {
                r === n ? e(i) : t(n)
              }
              r.then(l, l)
            }(n)
          })
      }(e)
    )).then(l).catch((e) => me(e, f)).finally(h)
  }
  let a = k() ? R : I
  var s = e.filter((e) => !e.settled), u = t.map(a)
  if (0 !== n.length || 0 !== s.length) {
    var f = wi,
      c = function () {
        var e = wi, t = mi, n = Br, r = Yr
        return function (i = !0) {
          Ue(e), qe(t), w(n), i && !(16384 & e.f) && (r?.activate(), r?.apply())
        }
      }(),
      d = 1 === s.length ? s[0].promise : s.length > 1 ? Promise.all(s.map((e) => e.promise)) : null,
      h = z()
    0 !== n.length
      ? d
        ? d.then(() => {
          16384 & f.f ? h() : (c(), o(), P())
        })
        : o()
      : d.then(() => l([])).finally(h)
  } else i(u)
}
function P(e = !0) {
  Ue(null), qe(null), w(null), e && Yr?.deactivate()
}
function z() {
  var e = wi, t = e.b, n = Yr, r = !!t?.is_rendered()
  return t?.update_pending_count(1, n), n.increment(r, e), () => {
    t?.update_pending_count(-1, n), n.decrement(r, e)
  }
}
function R(e) {
  return null !== wi && (wi.f |= xr),
    { ctx: Br, deps: null, effects: null, equals: h, f: 2050, fn: e, reactions: null, rv: 0, v: Vr, wv: 0, parent: wi, ac: null }
}
function L(e) {
  let t = R(e)
  return Be(t), t
}
function I(e) {
  let t = R(e)
  return t.equals = p, t
}
function V(e) {
  var t, n = wi, r = e.parent
  if (!gi && null !== r && e.v !== Vr && 24576 & r.f) return console.warn("https://svelte.dev/e/derived_inert"), e.v
  Ue(r)
  try {
    ;(function (e) {
      var t = e.effects
      if (null !== t) {
        e.effects = null
        for (var n = 0; n < t.length; n += 1) je(t[n])
      }
    })(e),
      t = Qe(e)
  } finally {
    Ue(n)
  }
  return t
}
function H(e) {
  var t = V(e)
  e.equals(t) || (e.wv = Ke(), Yr?.is_fork && null !== e.deps || (null === Yr ? e.v = t : (Yr.capture(e, t, !0), Xr?.capture(e, t, !0)), null !== e.deps))
    ? gi || (null === ei ? O(e) : (be() || Yr?.is_fork) && ei.set(e, t))
    : A(e, mr)
}
function F(e) {
  if (null !== e.effects) { for (let t of e.effects) t.teardown && null !== t.fn && tt(t) }
}
function q(e) {
  var t = ni, n = Xr
  Xr = null, ni = !0
  try {
    var r
    for (e && (q(), r = e());;) {
      if (N(), null === Yr) return r
      Yr.flush()
    }
  } finally {
    ni = t, Xr = n
  }
}
function U() {
  try {
    !function () {
      throw Error("https://svelte.dev/e/effect_update_depth_exceeded")
    }()
  } catch (e) {
    me(e, ti)
  }
}
function B(e) {
  var t = e.length
  if (0 !== t) {
    for (var n = 0; n < t;) {
      var r = e[n++]
      if (
        !(24576 & r.f) && Je(r) &&
        (ui = new Set(), tt(r), null === r.deps && null === r.first && null === r.nodes && null === r.teardown && null === r.ac && ze(r), ui?.size > 0)
      ) {
        ci.clear()
        for (let e of ui) {
          if (24576 & e.f) continue
          let t = [e], n = e.parent
          for (; null !== n;) ui.has(n) && (ui.delete(n), t.push(n)), n = n.parent
          for (let e = t.length - 1; e >= 0; e--) {
            let n = t[e]
            24576 & n.f || tt(n)
          }
        }
        ui.clear()
      }
    }
    ui = null
  }
}
function G(e) {
  Yr.schedule(e)
}
function K(e, t) {
  if (!(32 & e.f && 1024 & e.f)) {
    2048 & e.f ? t.d.push(e) : 4096 & e.f && t.m.push(e), A(e, mr)
    for (var n = e.first; null !== n;) K(n, t), n = n.next
  }
}
function J(e) {
  A(e, mr)
  for (var t = e.first; null !== t;) J(t), t = t.next
}
function Z(e, t) {
  return { f: 0, v: e, reactions: null, equals: h, rv: 0, wv: 0 }
}
function Q(e, t) {
  let n = Z(e)
  return Be(n), n
}
function Y(e, t, n = !1) {
  return null !== mi && (!yi || 131072 & mi.f) && k() && 4325394 & mi.f && (null === bi || !bi.has(e)) && function () {
    throw Error("https://svelte.dev/e/state_unsafe_mutation")
  }(),
    X(e, n ? re(t) : t, li)
}
function X(e, t, n = null) {
  if (!e.equals(t)) {
    gi ? ci.set(e, t) : ci.has(e) || ci.set(e, e.v)
    var r = si.ensure()
    if (r.capture(e, t), 2 & e.f) {
      let t = e
      2048 & e.f && V(t), null === ei && O(t)
    }
    e.wv = Ke(),
      hi = null,
      vi = 0,
      ne(e, yr, n),
      hi = null,
      k() && null !== wi && 1024 & wi.f && !(96 & wi.f) && (null === xi
        ? function (e) {
          xi = e
        }([e])
        : xi.push(e)),
      !r.is_fork && fi.size > 0 && !di && function () {
        di = !1
        for (let e of fi) {
          let t
          1024 & e.f && A(e, wr)
          try {
            t = Je(e)
          } catch {
            t = !0
          }
          t && tt(e)
        }
        fi.clear()
      }()
  }
  return t
}
function ee(e, t = 1) {
  var n = rt(e), r = 1 === t ? n++ : n--
  return Y(e, n), r
}
function te(e) {
  Y(e, e.v + 1)
}
function ne(e, t, n) {
  var r = e.reactions
  if (null !== r) {
    var i = k(), l = r.length
    if ((vi += l) > 1e5 && null === hi && (hi = new Set()), null !== hi) {
      if (hi.has(e)) return
      hi.add(e)
    }
    for (var o = 0; o < l; o++) {
      var a = r[o], s = a.f
      if (i || a !== wi) {
        var u = !(s & yr)
        if (u && A(a, t), 131072 & s) fi.add(a)
        else if (2 & s) {
          var f = a
          ei?.delete(f), ne(f, wr, n)
        } else if (u) {
          var c = a
          16 & s && null !== ui && ui.add(c), null === n ? G(c) : n.push(c)
        }
      }
    }
  }
}
function re(e) {
  if ("object" != typeof e || !e || Or in e || Mr in e) return e
  let t = vr(e)
  if (t !== dr && t !== hr) return e
  var n = new Map(),
    r = lr(e),
    i = Q(0),
    l = $i,
    o = (e) => {
      if ($i === l) return e()
      var t = mi, n = $i
      qe(null), Ge(l)
      var r = e()
      return qe(t), Ge(n), r
    }
  return r && n.set("length", Q(e.length)),
    new Proxy(e, {
      defineProperty(e, t, r) {
        "value" in r && !1 !== r.configurable && !1 !== r.enumerable && !1 !== r.writable || function () {
          throw Error("https://svelte.dev/e/state_descriptors_fixed")
        }()
        var i = n.get(t)
        return void 0 === i
          ? o(() => {
            var e = Q(r.value)
            return n.set(t, e), e
          })
          : Y(i, r.value, !0),
          !0
      },
      deleteProperty(e, t) {
        var r = n.get(t)
        if (void 0 === r) {
          if (t in e) {
            let e = o(() => Q(Vr))
            n.set(t, e), te(i)
          }
        } else Y(r, Vr), te(i)
        return !0
      },
      get(t, r, i) {
        if (r === Or) return e
        var l = n.get(r), a = r in t
        if (void 0 === l && (!a || fr(t, r)?.writable) && (l = o(() => Q(re(a ? t[r] : Vr))), n.set(r, l)), void 0 !== l) {
          var s = rt(l)
          return s === Vr ? void 0 : s
        }
        return Reflect.get(t, r, i)
      },
      getOwnPropertyDescriptor(e, t) {
        this.has?.(e, t)
        var r = Reflect.getOwnPropertyDescriptor(e, t), i = n.get(t)
        if (void 0 !== i) {
          var l = rt(i)
          if (l === Vr) return
          if (!r || !("value" in r)) return { enumerable: !0, configurable: !0, value: l, writable: !0 }
          r.value = l
        }
        return r
      },
      has(e, t) {
        if (t === Or) return !0
        var r = n.get(t), i = void 0 !== r && r.v !== Vr || Reflect.has(e, t)
        return !!(void 0 === r && (null === wi && null === mi || i && !fr(e, t)?.writable) ||
          (void 0 === r && (r = o(() => Q(i ? re(e[t]) : Vr)), n.set(t, r)), rt(r) !== Vr)) && i
      },
      set(e, t, l, a) {
        var s = n.get(t), u = t in e
        if (r && "length" === t) {
          for (var f = l; f < s.v; f += 1) {
            var c = n.get(f + "")
            void 0 === c ? f in e && (c = o(() => Q(Vr)), n.set(f + "", c)) : Y(c, Vr)
          }
        }
        void 0 === s ? (!u || fr(e, t)?.writable) && (Y(s = o(() => Q(void 0)), re(l)), n.set(t, s)) : (u = s.v !== Vr, Y(s, o(() => re(l))))
        var d = Reflect.getOwnPropertyDescriptor(e, t)
        if (d?.set && d.set.call(a, l), !u) {
          if (r && "string" == typeof t) {
            var h = n.get("length"), v = Number(t)
            Number.isInteger(v) && v >= h.v && Y(h, v + 1)
          }
          te(i)
        }
        return !0
      },
      ownKeys(e) {
        rt(i)
        var t = Reflect.ownKeys(e).filter((e) => {
          var t = n.get(e)
          return void 0 === t || t.v !== Vr
        })
        for (var [r, l] of n) l.v !== Vr && !(r in e) && t.push(r)
        return t
      },
      setPrototypeOf() {
        !function () {
          throw Error("https://svelte.dev/e/state_prototype_fixed")
        }()
      },
    })
}
function ie(e) {
  try {
    if ("object" == typeof e && e && Or in e) return e[Or]
  } catch {}
  return e
}
function le(e, t) {
  return Object.is(ie(e), ie(t))
}
function oe() {
  if (void 0 === Yn) {
    Yn = window, Xn = document, er = /Firefox/.test(navigator.userAgent)
    var e = Element.prototype, t = Node.prototype, n = Text.prototype
    tr = fr(t, "firstChild").get,
      nr = fr(t, "nextSibling").get,
      pr(e) && (e[Dr] = void 0, e[Wr] = null, e[jr] = void 0, e.__e = void 0),
      pr(n) && (n[Pr] = void 0)
  }
}
function ae(e = "") {
  return document.createTextNode(e)
}
function se(e) {
  return tr.call(e)
}
function ue(e) {
  return nr.call(e)
}
function fe(e, t) {
  if (!Fr) return se(e)
  var n = se(Qn)
  if (null === n) n = Qn.appendChild(ae())
  else if (t && 3 !== n.nodeType) {
    var r = ae()
    return n?.before(r), a(r), r
  }
  return t && ge(n), a(n), n
}
function ce(e, t = !1) {
  if (!Fr) {
    var n = se(e)
    return n instanceof Comment && "" === n.data ? ue(n) : n
  }
  if (t) {
    if (3 !== Qn?.nodeType) {
      var r = ae()
      return Qn?.before(r), a(r), r
    }
    ge(Qn)
  }
  return Qn
}
function de(e, t = !1) {
  if (!Fr) return se(e)
  var n = fe(e, t)
  return u(e), n
}
function he(e, t = 1, n = !1) {
  let r = Fr ? Qn : e
  for (var i; t--;) i = r, r = ue(r)
  if (!Fr) return r
  if (n) {
    if (3 !== r?.nodeType) {
      var l = ae()
      return null === r ? i?.after(l) : r.before(l), a(l), l
    }
    ge(r)
  }
  return a(r), r
}
function ve(e) {
  e.textContent = ""
}
function pe(e, t, n) {
  return null == t || "http://www.w3.org/1999/xhtml" === t
    ? n ? document.createElement(e, { is: n }) : document.createElement(e)
    : n
    ? document.createElementNS(t, e, { is: n })
    : document.createElementNS(t, e)
}
function ge(e) {
  if (e.nodeValue.length < 65536) return
  let t = e.nextSibling
  for (; null !== t && 3 === t.nodeType;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling
}
function me(e, t) {
  if (e === Ir) throw e
  if (!(null !== t && 16384 & t.f)) {
    for (; null !== t;) {
      if (128 & t.f && !(33570816 & t.f)) {
        if (!(32768 & t.f)) throw e
        try {
          return void t.b.error(e)
        } catch (t) {
          e = t
        }
      }
      t = t.parent
    }
    throw e
  }
}
function ye(e) {
  null === wi && (null === mi && function () {
    throw Error("https://svelte.dev/e/effect_orphan")
  }(),
    function () {
      throw Error("https://svelte.dev/e/effect_in_unowned_derived")
    }()),
    gi && function () {
      throw Error("https://svelte.dev/e/effect_in_teardown")
    }()
}
function we(e, t) {
  var n = wi
  null !== n && 8192 & n.f && (e |= br)
  var r = {
    ctx: Br,
    deps: null,
    nodes: null,
    f: e | yr | 512,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: n,
    b: n && n.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
  }
  Yr?.register_created_effect(r)
  var i = r
  if (4 & e) null === ii ? si.ensure().schedule(r) : ii.push(r)
  else if (null !== t) {
    try {
      tt(r)
    } catch (e) {
      throw je(r), e
    }
    null === i.deps && null === i.teardown && null === i.nodes && i.first === i.last && !(524288 & i.f) &&
      (i = i.first, 16 & e && 65536 & e && null !== i && (i.f |= Sr))
  }
  if (
    null !== i && (i.parent = n,
      null !== n && function (e, t) {
        var n = t.last
        null === n ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e)
      }(i, n),
      null !== mi && 2 & mi.f && !(64 & e))
  ) {
    var l = mi
    ;(l.effects ??= []).push(i)
  }
  return r
}
function be() {
  return null !== mi && !yi
}
function _e(e) {
  let t = we(8, null)
  return A(t, mr), t.teardown = e, t
}
function Se(e) {
  ye()
  var t = wi.f
  if (mi || !(32 & t) || null === Br || Br.i) return xe(e)
  var n = Br
  ;(n.e ??= []).push(e)
}
function xe(e) {
  return we(4 | kr, e)
}
function ke(e) {
  return ye(), we(8 | kr, e)
}
function Ee(e) {
  si.ensure()
  let t = we(64 | xr, e)
  return () => {
    je(t)
  }
}
function $e(e) {
  return we(4, e)
}
function Ne(e, t = 0) {
  return we(8 | t, e)
}
function Ae(e, t = [], n = [], r = []) {
  j(r, t, n, (t) => {
    we(8, () => {
      e(...t.map(rt))
    })
  })
}
function Oe(e, t = [], n = [], r = []) {
  j(r, t, n, (t) => {
    we(4, () => e(...t.map(rt)))
  })
}
function Me(e, t = 0) {
  return we(16 | t, e)
}
function Te(e, t = 0) {
  return we(16777216 | t, e)
}
function Ce(e) {
  return we(32 | xr, e)
}
function We(e) {
  var t = e.teardown
  if (null !== t) {
    let n = gi, r = mi
    Fe(!0), qe(null)
    try {
      t.call(null)
    } catch (t) {
      me(t, e.parent)
    } finally {
      Fe(n), qe(r)
    }
  }
}
function De(e, t = !1) {
  var n = e.first
  for (e.first = e.last = null; null !== n;) {
    let e = n.ac
    null !== e && D(() => {
      e.abort(Rr)
    })
    var r = n.next
    64 & n.f ? n.parent = null : je(n, t), n = r
  }
}
function je(e, t = !0) {
  var n = !1
  ;(t || 262144 & e.f) && null !== e.nodes && null !== e.nodes.end && (Pe(e.nodes.start, e.nodes.end), n = !0), e.f |= _r, De(e, t && !n), et(e, 0)
  var r = e.nodes && e.nodes.t
  if (null !== r) { for (let e of r) e.stop() }
  We(e), e.f ^= _r, e.f |= 16384
  var i = e.parent
  null !== i && null !== i.first && ze(e),
    e.next =
      e.prev =
      e.teardown =
      e.ctx =
      e.deps =
      e.fn =
      e.nodes =
      e.ac =
      e.b =
        null
}
function Pe(e, t) {
  for (; null !== e;) {
    var n = e === t ? null : ue(e)
    e.remove(), e = n
  }
}
function ze(e) {
  var t = e.parent, n = e.prev, r = e.next
  null !== n && (n.next = r), null !== r && (r.prev = n), null !== t && (t.first === e && (t.first = r), t.last === e && (t.last = n))
}
function Re(e, t, n = !0) {
  var r = []
  e.f |= 256, Le(e, r, !0)
  var i = () => {
      n && je(e), t && t()
    },
    l = r.length
  if (l > 0) {
    var o = () => --l || i()
    for (var a of r) a.out(o)
  } else i()
}
function Le(e, t, n) {
  if (!(8192 & e.f)) {
    e.f ^= br
    var r = e.nodes && e.nodes.t
    if (null !== r) { for (let e of r) (e.is_global || n) && t.push(e) }
    for (var i = e.first; null !== i;) {
      var l = i.next
      64 & i.f || Le(i, t, !!(65536 & i.f || 32 & i.f && 16 & e.f) && n), i = l
    }
  }
}
function Ie(e) {
  e.f &= -257, Ve(e, !0)
}
function Ve(e, t) {
  if (!(256 & e.f) && 8192 & e.f) {
    e.f ^= br, 1024 & e.f || (A(e, yr), si.ensure().schedule(e))
    for (var n = e.first; null !== n;) {
      var r = n.next
      Ve(n, !!(65536 & n.f || 32 & n.f) && t), n = r
    }
    var i = e.nodes && e.nodes.t
    if (null !== i) { for (let e of i) (e.is_global || t) && e.in() }
  }
}
function He(e, t) {
  if (e.nodes) {
    for (var n = e.nodes.start, r = e.nodes.end; null !== n;) {
      var i = n === r ? null : ue(n)
      t.append(n), n = i
    }
  }
}
function Fe(e) {
  gi = e
}
function qe(e) {
  mi = e
}
function Ue(e) {
  wi = e
}
function Be(e) {
  null !== mi && (2097152 & mi.f || 2 & mi.f) && (bi ??= new Set()).add(e)
}
function Ge(e) {
  $i = e
}
function Ke() {
  return ++ki
}
function Je(e) {
  var t = e.f
  if (2048 & t) return !0
  if (4096 & t) {
    for (var n = e.deps, r = n.length, i = 0; i < r; i++) {
      var l = n[i]
      if (Je(l) && H(l), l.wv > e.wv) return !0
    }
    512 & t && null === ei && A(e, mr)
  }
  return !1
}
function Ze(e, t, n = !0) {
  var r = e.reactions
  if (null !== r && (null === bi || !bi.has(e))) {
    for (var i = 0; i < r.length; i++) {
      var l = r[i]
      2 & l.f ? Ze(l, t, !1) : t === l && (n ? A(l, yr) : 1024 & l.f && A(l, wr), G(l))
    }
  }
}
function Qe(e) {
  var t = _i, n = Si, r = xi, i = mi, l = bi, o = Br, a = yi, s = $i, u = e.f
  _i = null,
    Si = 0,
    xi = null,
    mi = 96 & u ? null : e,
    bi = null,
    w(e.ctx),
    yi = !1,
    $i = ++Ei,
    null !== e.ac && (D(() => {
      e.ac.abort(Rr)
    }),
      e.ac = null)
  try {
    e.f |= $r
    var f = (0, e.fn)()
    e.f |= 32768
    var c = Ye(e)
    if (k() && null !== xi && !yi && null !== c && !(6146 & e.f)) { for (var d = 0; d < xi.length; d++) Ze(xi[d], e) }
    if (null !== i && i !== e) {
      if (Ei++, null !== i.deps) { for (let e = 0; e < n; e += 1) i.deps[e].rv = Ei }
      if (null !== t) { for (let e of t) e.rv = Ei }
      null !== xi && (null === r ? r = xi : r.push(...xi))
    }
    return 8388608 & e.f && (e.f ^= Ar), f
  } catch (t) {
    return Ye(e),
      function (e) {
        var t = wi
        if (null === t) return mi.f |= Ar, e
        if (!(32768 & t.f || 4 & t.f)) throw e
        me(e, t)
      }(t)
  } finally {
    e.f ^= $r, _i = t, Si = n, xi = r, mi = i, bi = l, w(o), yi = a, $i = s
  }
}
function Ye(e) {
  var t = e.deps, n = Yr?.is_fork
  if (null !== _i) {
    var r
    if (n || et(e, Si), null !== t && Si > 0) { for (t.length = Si + _i.length, r = 0; r < _i.length; r++) t[Si + r] = _i[r] }
    else e.deps = t = _i
    if (be() && 512 & e.f) { for (r = Si; r < t.length; r++) (t[r].reactions ??= []).push(e) }
  } else !n && null !== t && Si < t.length && (et(e, Si), t.length = Si)
  return t
}
function Xe(e, t) {
  let n = t.reactions
  if (null !== n) {
    var r = or.call(n, e)
    if (-1 !== r) {
      var i = n.length - 1
      0 === i ? n = t.reactions = null : (n[r] = n[i], n.pop())
    }
  }
  if (null === n && 2 & t.f && (null === _i || !ar.call(_i, t))) {
    var l = t
    512 & l.f && (l.f ^= 512),
      l.v !== Vr && O(l),
      null !== l.ac && D(() => {
        l.ac.abort(Rr), l.ac = null, A(l, yr)
      }),
      function (e) {
        if (null !== e.effects) {
          for (let t of e.effects) {
            ;(t.teardown || t.ac) && (t.teardown?.(),
              null !== t.ac && D(() => {
                t.ac.abort(Rr), t.ac = null
              }),
              null !== t.fn && (t.teardown = gr),
              et(t, 0),
              De(t))
          }
        }
      }(l),
      et(l, 0)
  }
}
function et(e, t) {
  var n = e.deps
  if (null !== n) { for (var r = t; r < n.length; r++) Xe(e, n[r]) }
}
function tt(e) {
  var t = e.f
  if (!(16384 & t)) {
    A(e, mr)
    var n = wi
    wi = e
    try {
      16777232 & t
        ? function (e) {
          for (var t = e.first; null !== t;) {
            var n = t.next
            32 & t.f || je(t), t = n
          }
        }(e)
        : De(e), We(e)
      var r = Qe(e)
      e.teardown = "function" == typeof r ? r : null, e.wv = ki
    } finally {
      wi = n
    }
  }
}
async function nt() {
  await Promise.resolve(), q()
}
function rt(e) {
  var t = !!(2 & e.f)
  if (pi?.add(e), !(null === mi || yi || null !== wi && 16384 & wi.f || null !== bi && bi.has(e))) {
    var n = mi.deps
    if (2097152 & mi.f) e.rv < Ei && (e.rv = Ei, null === _i && null !== n && n[Si] === e ? Si++ : null === _i ? _i = [e] : _i.push(e))
    else {
      mi.deps ??= [], ar.call(mi.deps, e) || mi.deps.push(e)
      var r = e.reactions
      null === r ? e.reactions = [mi] : ar.call(r, mi) || r.push(mi)
    }
  }
  if (gi && ci.has(e)) return ci.get(e)
  if (t) {
    var i = e
    if (gi) {
      var l = i.v
      return (!(1024 & i.f) && null !== i.reactions || lt(i)) && (l = V(i)), ci.set(i, l), l
    }
    var o = !(512 & i.f || yi || null === mi || !(512 & mi.f)), a = !(32768 & i.f)
    Je(i) && (o && (i.f |= 512), H(i)), o && !a && (F(i), it(i))
  }
  if (ei?.has(e)) return ei.get(e)
  if (8388608 & e.f) throw e.v
  return e.v
}
function it(e) {
  if (e.f |= 512, null !== e.deps) {
    for (let n of e.deps) {
      var t = n.reactions
      null === t ? n.reactions = [e] : ar.call(t, e) || t.push(e), 2 & n.f && !(512 & n.f) && (F(n), it(n))
    }
  }
}
function lt(e) {
  if (e.v === Vr) return !0
  if (null === e.deps) return !1
  for (let t of e.deps) if (ci.has(t) || 2 & t.f && lt(t)) return !0
  return !1
}
function ot(e) {
  var t = yi
  try {
    return yi = !0, e()
  } finally {
    yi = t
  }
}
function at(e) {
  if ("object" == typeof e && e && !(e instanceof EventTarget)) {
    if (Or in e) st(e)
    else if (!Array.isArray(e)) {
      for (let t in e) {
        let n = e[t]
        "object" == typeof n && n && Or in n && st(n)
      }
    }
  }
}
function st(e, t = new Set()) {
  if ("object" == typeof e && e && !(e instanceof EventTarget) && !t.has(e)) {
    t.add(e), e instanceof Date && e.getTime()
    for (let n in e) {
      try {
        st(e[n], t)
      } catch {}
    }
    let n = vr(e)
    if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
      let t = cr(n)
      for (let n in t) {
        let r = t[n].get
        if (r) {
          try {
            r.call(e)
          } catch {}
        }
      }
    }
  }
}
function ut(e) {
  return e.endsWith("capture") && "gotpointercapture" !== e && "lostpointercapture" !== e
}
function ft(e) {
  return Ni.includes(e)
}
function ct(e) {
  return e = e.toLowerCase(), Ai[e] ?? e
}
function dt(e) {
  return Oi.includes(e)
}
function ht(e, t, n, r = {}) {
  function i(e) {
    if (r.capture || mt.call(t, e), !e.cancelBubble) return D(() => n?.call(this, e))
  }
  return e.startsWith("pointer") || e.startsWith("touch") || "wheel" === e
    ? (i.__removed = !1,
      $(() => {
        i.__removed || t.addEventListener(e, i, r)
      }))
    : t.addEventListener(e, i, r),
    i
}
function vt(e, t, n, r, i) {
  var l = { capture: r, passive: i }, o = ht(e, t, n, l)
  ;(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && _e(() => {
    o.__removed = !0, t.removeEventListener(e, o, l)
  })
}
function pt(e, t, n) {
  ;(t[Ti] ??= {})[e] = n
}
function gt(e) {
  for (var t = 0; t < e.length; t++) Ci.add(e[t])
  for (var n of Wi) n(e)
}
function mt(e) {
  var t = this, n = t.ownerDocument, r = e.type, i = e.composedPath?.() || [], l = i[0] || e.target
  Di = e,
    ji || (ji = !0,
      setTimeout(() => {
        ji = !1, Di = null
      }))
  var o = 0, a = Di === e && e[Ti]
  if (a) {
    var s = i.indexOf(a)
    if (-1 !== s && (t === document || t === window)) return void (e[Ti] = t)
    var u = i.indexOf(t)
    if (-1 === u) return
    s <= u && (o = s)
  }
  if ((l = i[o] || e.target) !== t) {
    ur(e, "currentTarget", { configurable: !0, get: () => l || n })
    var f = mi, c = wi
    qe(null), Ue(null)
    try {
      for (var d, h = []; null !== l && l !== t;) {
        try {
          var v = l[Ti]?.[r]
          null == v || l.disabled && e.target !== l || v.call(l, e)
        } catch (e) {
          d ? h.push(e) : d = e
        }
        if (e.cancelBubble) break
        o++, l = o < i.length ? i[o] : null
      }
      if (d) {
        for (let e of h) {
          queueMicrotask(() => {
            throw e
          })
        }
        throw d
      }
    } finally {
      e[Ti] = t, delete e.currentTarget, qe(f), Ue(c)
    }
  }
}
function yt(e) {
  var t = pe("template")
  return t.innerHTML = function (e) {
    return Pi?.createHTML(e) ?? e
  }(e.replaceAll("<!>", "\x3c!----\x3e")),
    t.content
}
function wt(e, t) {
  var n = wi
  null === n.nodes && (n.nodes = { start: e, end: t, a: null, t: null })
}
function bt(e, t) {
  var n, r = !!(1 & t), i = !!(2 & t), l = !e.startsWith("<!>")
  return () => {
    if (Fr) return wt(Qn, null), Qn
    void 0 === n && (n = yt(l ? e : "<!>" + e), r || (n = se(n)))
    var t = i || er ? document.importNode(n, !0) : n.cloneNode(!0)
    return r ? wt(se(t), t.lastChild) : wt(t, t), t
  }
}
function _t(e, t) {
  return function (e, t, n = "svg") {
    var r, i = !e.startsWith("<!>"), l = !!(1 & t), o = `<${n}>${i ? e : "<!>" + e}</${n}>`
    return () => {
      if (Fr) return wt(Qn, null), Qn
      if (!r) {
        var e = se(yt(o))
        if (l) { for (r = document.createDocumentFragment(); se(e);) r.appendChild(se(e)) }
        else r = se(e)
      }
      var t = r.cloneNode(!0)
      return l ? wt(se(t), t.lastChild) : wt(t, t), t
    }
  }(e, t, "svg")
}
function St(e = "") {
  if (!Fr) {
    var t = ae(e + "")
    return wt(t, t), t
  }
  var n = Qn
  return 3 === n.nodeType ? ge(n) : (n.before(n = ae()), a(n)), wt(n, n), n
}
function xt() {
  if (Fr) return wt(Qn, null), Qn
  var e = document.createDocumentFragment(), t = document.createComment(""), n = ae()
  return e.append(t, n), wt(t, n), e
}
function kt(e, t) {
  if (Fr) {
    var n = wi
    32768 & n.f && null !== n.nodes.end || (n.nodes.end = Qn), s()
  } else null !== e && e.before(t)
}
function Et() {
  if (Fr && Qn && 8 === Qn.nodeType && Qn.textContent?.startsWith("$")) {
    let e = Qn.textContent.substring(1)
    return s(), e
  }
  return (window.__svelte ??= {}).uid ??= 1, "c" + window.__svelte.uid++
}
function $t(e) {
  Ri = e
}
function Nt(e, t) {
  var n = null == t ? "" : "object" == typeof t ? `${t}` : t
  n !== (e[Pr] ??= e.nodeValue) && (e[Pr] = n, e.nodeValue = `${n}`)
}
function At(e, t) {
  return function (e, { target: t, anchor: n, props: r = {}, events: i, context: o, intro: a = !0, transformError: s }) {
    oe()
    var u = void 0,
      f = function (e) {
        si.ensure()
        let t = we(64 | xr, e)
        return (e = {}) =>
          new Promise((n) => {
            e.outro
              ? Re(t, () => {
                je(t), n(void 0)
              })
              : (je(t), n(void 0))
          })
      }(() => {
        var f = n ?? t.appendChild(ae())
        !function (e, t, n, r) {
          new zi(e, { pending: () => {} }, n, r)
        }(f, 0, (t) => {
          if (
            _({}),
              o && (Br.c = o),
              i && (r.$$events = i),
              Fr && wt(t, null),
              Ri = a,
              u = e(t, r) || x(),
              Ri = !0,
              Fr && (wi.nodes.end = Qn, null === Qn || 8 !== Qn.nodeType || "]" !== Qn.data)
          ) throw l(), Ir
          S()
        }, s)
        var c = new Set(),
          d = (e) => {
            for (var n = 0; n < e.length; n++) {
              var r = e[n]
              if (!c.has(r)) {
                c.add(r)
                var i = dt(r)
                for (let e of [t, document]) {
                  var l = Li.get(e)
                  void 0 === l && (l = new Map(), Li.set(e, l))
                  var o = l.get(r)
                  void 0 === o ? (e.addEventListener(r, mt, { passive: i }), l.set(r, 1)) : l.set(r, o + 1)
                }
              }
            }
          }
        return d(sr(Ci)), Wi.add(d), () => {
          for (var e of c) {
            for (let n of [t, document]) {
              var r = Li.get(n), i = r.get(e)
              0 == --i ? (n.removeEventListener(e, mt), r.delete(e), 0 === r.size && Li.delete(n)) : r.set(e, i)
            }
          }
          Wi.delete(d), f !== n && f.parentNode?.removeChild(f)
        }
      })
    return Ii.set(u, f), u
  }(e, t)
}
function Ot(e, t) {
  let n = Ii.get(e)
  return n ? (Ii.delete(e), n(t)) : Promise.resolve()
}
function Mt(e, t, n = !1) {
  function r(e, t) {
    if (Fr) {
      var n = d(i)
      if (e !== parseInt(n.substring(1))) {
        var r = c()
        return a(r), l.anchor = r, o(!1), l.ensure(e, t), void o(!0)
      }
    }
    l.ensure(e, t)
  }
  var i
  Fr && (i = Qn, s())
  var l = new Vi(e)
  Me(() => {
    var e = !1
    t((t, n = 0) => {
      e = !0, r(n, t)
    }), e || r(-1, null)
  }, n ? Sr : 0)
}
function Tt(e, t, n) {
  Fr && s()
  var r = new Vi(e), i = !k()
  Me(() => {
    var e = t()
    e != e && (e = Hi), i && "object" == typeof e && e && (e = {}), r.ensure(e, n)
  })
}
function Ct(e, t) {
  return t
}
function Wt(e, t, n = !0) {
  var r
  if (e.pending.size > 0) {
    r = new Set()
    for (let t of e.pending.values()) for (let n of t) r.add(e.items.get(n).e)
  }
  for (var i = 0; i < t.length; i++) {
    var l = t[i]
    r?.has(l) ? (l.f |= Er, He(l, document.createDocumentFragment())) : je(t[i], n)
  }
}
function Dt(e, t, n, r, i, l = null) {
  function u(e) {
    if (!(16384 & w.effect.f)) {
      w.pending.delete(e)
      var n = rt(g)
      w.fallback = p,
        function (e, t, n, r, i) {
          var l, o, a, s, u, f = !!(8 & r), c = t.length, d = e.items, h = jt(e.effect.first), v = null, p = [], g = []
          if (f) { for (u = 0; u < c; u += 1) a = i(t[u], u), 33554432 & (s = d.get(a).e).f || (s.nodes?.a?.measure(), (o ??= new Set()).add(s)) }
          for (u = 0; u < c; u += 1) {
            if (a = i(t[u], u), s = d.get(a).e, null !== e.outrogroups) { for (let t of e.outrogroups) t.pending.delete(s), t.done.delete(s) }
            if (8192 & s.f && (Ie(s), f && (s.nodes?.a?.unfix(), (o ??= new Set()).delete(s))), 33554432 & s.f) {
              if (s.f ^= Er, s !== h) {
                var m = v ? v.next : h
                s === e.effect.last && (e.effect.last = s.prev),
                  s.prev && (s.prev.next = s.next),
                  s.next && (s.next.prev = s.prev),
                  Rt(e, v, s),
                  Rt(e, s, m),
                  zt(s, m, n),
                  p = [],
                  g = [],
                  h = jt((v = s).next)
                continue
              }
              zt(s, null, n)
            }
            if (s !== h) {
              if (void 0 !== l && l.has(s)) {
                if (p.length < g.length) {
                  var y, w = g[0]
                  v = w.prev
                  var b = p[0], _ = p[p.length - 1]
                  for (y = 0; y < p.length; y += 1) zt(p[y], w, n)
                  for (y = 0; y < g.length; y += 1) l.delete(g[y])
                  Rt(e, b.prev, _.next), Rt(e, v, b), Rt(e, _, w), h = w, v = _, --u, p = [], g = []
                } else l.delete(s), zt(s, h, n), Rt(e, s.prev, s.next), Rt(e, s, null === v ? e.effect.first : v.next), Rt(e, v, s), v = s
                continue
              }
              for (p = [], g = []; null !== h && h !== s;) (l ??= new Set()).add(h), g.push(h), h = jt(h.next)
              if (null === h) continue
            }
            33554432 & s.f || p.push(s), v = s, h = jt(s.next)
          }
          if (null !== e.outrogroups) {
            for (let t of e.outrogroups) 0 === t.pending.size && (Wt(e, sr(t.done)), e.outrogroups?.delete(t))
            0 === e.outrogroups.size && (e.outrogroups = null)
          }
          if (null !== h || void 0 !== l) {
            var S = []
            if (void 0 !== l) { for (s of l) 8192 & s.f || S.push(s) }
            for (; null !== h;) !(8192 & h.f) && h !== e.fallback && S.push(h), h = jt(h.next)
            var x = S.length
            if (x > 0) {
              var k = 4 & r && 0 === c ? n : null
              if (f) {
                for (u = 0; u < x; u += 1) S[u].nodes?.a?.measure()
                for (u = 0; u < x; u += 1) S[u].nodes?.a?.fix()
              }
              !function (e, t, n) {
                for (var r, i = t.length, l = t.length, o = 0; o < i; o++) {
                  let n = t[o]
                  Re(n, () => {
                    if (r) {
                      if (r.pending.delete(n), r.done.add(n), 0 === r.pending.size) {
                        var t = e.outrogroups
                        Wt(e, sr(r.done)), t.delete(r), 0 === t.size && (e.outrogroups = null)
                      }
                    } else --l
                  }, !1)
                }
                if (0 === l) {
                  var a = null !== n && 0 === e.pending.size
                  if (a) {
                    var s = n, u = s.parentNode
                    ve(u), u.append(s), e.items.clear()
                  }
                  Wt(e, t, !a)
                } else r = { pending: new Set(t), done: new Set() }, (e.outrogroups ??= new Set()).add(r)
              }(e, S, k)
            }
          }
          f && $(() => {
            if (void 0 !== o) { for (s of o) s.nodes?.a?.apply() }
          })
        }(w, n, f, t, r),
        null !== p && (0 === n.length ? 33554432 & p.f ? (p.f ^= Er, zt(p, null, f)) : Ie(p) : Re(p, () => {
          p = null
        }))
    }
  }
  var f = e, h = new Map()
  if (4 & t) {
    var v = e
    f = Fr ? a(se(v)) : v.appendChild(ae())
  }
  Fr && s()
  var p = null,
    g = I(() => {
      var e = n()
      return lr(e) ? e : null == e ? [] : sr(e)
    }),
    m = new Map(),
    y = !0,
    w = {
      effect: Me(() => {
        var e = rt(g), s = e.length
        let v = !1
        Fr && "[!" === d(f) != (0 === s) && (a(f = c()), o(!1), v = !0)
        for (var w = new Set(), b = Yr, _ = 0; _ < s; _ += 1) {
          Fr && 8 === Qn.nodeType && "]" === Qn.data && (f = Qn, v = !0, o(!1))
          var S = e[_], x = r(S, _), k = y ? null : h.get(x)
          k ? (k.v && X(k.v, S), k.i && X(k.i, _)) : (k = Pt(h, y ? f : rr ??= ae(), S, x, _, i, t, n), y || (k.e.f |= Er), h.set(x, k)), w.add(x)
        }
        0 === s && l && !p && (y ? p = Ce(() => l(f)) : (p = Ce(() => l(rr ??= ae()))).f |= Er),
          s > w.size && function () {
            throw Error("https://svelte.dev/e/each_key_duplicate")
          }(),
          Fr && s > 0 && a(c()),
          y || (m.set(b, w), u(b)),
          v && o(!0),
          rt(g)
      }),
      flags: t,
      items: h,
      pending: m,
      outrogroups: null,
      fallback: p,
    }
  y = !1, Fr && (f = Qn)
}
function jt(e) {
  for (; null !== e && !(32 & e.f);) e = e.next
  return e
}
function Pt(e, t, n, r, i, l, o, a) {
  var s = 1 & o
      ? 16 & o ? Z(n) : function (e, t = !1, n = !0) {
        let r = Z(e)
        return t || (r.equals = p), qr && n && null !== Br && null !== Br.l && (Br.l.s ??= []).push(r), r
      }(n, !1, !1)
      : null,
    u = 2 & o ? Z(i) : null
  return {
    v: s,
    i: u,
    e: Ce(() => (l(t, s ?? n, u ?? i, a), () => {
      e.delete(r)
    })),
  }
}
function zt(e, t, n) {
  if (e.nodes) {
    for (var r = e.nodes.start, i = e.nodes.end, l = !t || 33554432 & t.f ? n : t.nodes.start; null !== r;) {
      var o = ue(r)
      if (l.before(r), r === i) return
      r = o
    }
  }
}
function Rt(e, t, n) {
  null === t ? e.effect.first = n : t.next = n, null === n ? e.effect.last = t : n.prev = t
}
function Lt(e, t, n = !1, r = !1, i = !1, o = !1) {
  var u = e, f = ""
  if (n) {
    var c = e
    Fr && (u = a(se(c)))
  }
  Ae(() => {
    var e = wi
    if (f === (f = t() ?? "")) Fr && s()
    else if (n && !Fr) e.nodes = null, c.innerHTML = f, "" !== f && wt(se(c), c.lastChild)
    else if (null !== e.nodes && (Pe(e.nodes.start, e.nodes.end), e.nodes = null), "" !== f) {
      if (Fr) {
        Qn.data
        for (var o = s(), d = o; null !== o && (8 !== o.nodeType || "" !== o.data);) d = o, o = ue(o)
        if (null === o) throw l(), Ir
        wt(Qn, d), u = a(o)
      } else {
        var h = pe(r ? "svg" : i ? "math" : "template", r ? Hr : i ? "http://www.w3.org/1998/Math/MathML" : void 0)
        h.innerHTML = f
        var v = r || i ? h : h.content
        if (wt(se(v), v.lastChild), r || i) { for (; se(v);) u.before(se(v)) }
        else u.before(v)
      }
    }
  })
}
function It(e, t, ...n) {
  var r = new Vi(e)
  Me(() => {
    let e = t() ?? null
    r.ensure(e, e && ((t) => e(t, ...n)))
  }, Sr)
}
function Vt(e, t, n) {
  var r
  Fr && (r = Qn, s())
  var i = new Vi(e)
  Me(() => {
    var e = t() ?? null
    if (Fr && "[" === d(r) != (null !== e)) {
      var l = c()
      a(l), i.anchor = l, o(!1), i.ensure(e, e && ((t) => n(t, e))), o(!0)
    } else i.ensure(e, e && ((t) => n(t, e)))
  }, Sr)
}
function Ht() {
  let e = Fi.now()
  Fi.tasks.forEach((t) => {
    t.c(e) || (Fi.tasks.delete(t), t.f())
  }), 0 !== Fi.tasks.size && Fi.tick(Ht)
}
function Ft(e, t) {
  D(() => {
    e.dispatchEvent(new CustomEvent(t))
  })
}
function qt(e) {
  if ("float" === e) return "cssFloat"
  if ("offset" === e) return "cssOffset"
  if (e.startsWith("--")) return e
  let t = e.split("-")
  return 1 === t.length ? t[0] : t[0] + t.slice(1).map((e) => e[0].toUpperCase() + e.slice(1)).join("")
}
function Ut(e) {
  let t = {}, n = e.split(";")
  for (let e of n) {
    let [n, r] = e.split(":")
    if (!n || void 0 === r) break
    t[qt(n.trim())] = r.trim()
  }
  return t
}
function Bt(e) {
  Ui = e
}
function Gt(e, t, n) {
  var r, i, l, o = (Ui ?? wi).nodes, a = null
  o.a ??= {
    element: e,
    measure() {
      r = this.element.getBoundingClientRect()
    },
    apply() {
      if (l?.abort(), i = this.element.getBoundingClientRect(), r.left !== i.left || r.right !== i.right || r.top !== i.top || r.bottom !== i.bottom) {
        let e = t()(this.element, { from: r, to: i }, n?.())
        l = Jt(this.element, e, void 0, 1, () => {}, () => {
          l?.abort(), l = void 0
        })
      }
    },
    fix() {
      if (!e.getAnimations().length) {
        var { position: t, width: n, height: i } = getComputedStyle(e)
        if ("absolute" !== t && "fixed" !== t) {
          var l = e.style
          a = { position: l.position, width: l.width, height: l.height, transform: l.transform }, l.position = "absolute", l.width = n, l.height = i
          var o = e.getBoundingClientRect()
          if (r.left !== o.left || r.top !== o.top) {
            var s = `translate(${r.left - o.left}px, ${r.top - o.top}px)`
            l.transform = l.transform ? `${l.transform} ${s}` : s
          }
        }
      }
    },
    unfix() {
      if (a) {
        var t = e.style
        t.position = a.position, t.width = a.width, t.height = a.height, t.transform = a.transform
      }
    },
  }, o.a.element = e
}
function Kt(e, t, n, r) {
  function i() {
    return D(() => l ??= n()(t, r?.() ?? {}, { direction: c }))
  }
  var l,
    o,
    a,
    s = !!(1 & e),
    u = !!(2 & e),
    f = !!(4 & e),
    c = s && u ? "both" : s ? "in" : "out",
    d = t.inert,
    h = t.style.overflow,
    v = {
      is_global: f,
      in() {
        t.inert = d,
          s
            ? (u || o?.abort(),
              o = Jt(t, i(), a, 1, () => {
                Ft(t, "introstart")
              }, () => {
                Ft(t, "introend"), o?.abort(), o = l = void 0, t.style.overflow = h
              }))
            : (a?.abort(), a?.reset?.())
      },
      out(e) {
        u
          ? (t.inert = !0,
            a = Jt(t, i(), o, 0, () => {
              Ft(t, "outrostart")
            }, () => {
              Ft(t, "outroend"), e?.()
            }))
          : (e?.(), l = void 0)
      },
      stop: () => {
        o?.abort(), a?.abort()
      },
    },
    p = wi
  if ((p.nodes.t ??= []).push(v), s && Ri) {
    var g = f
    if (!g) {
      for (var m = p.parent; m && 65536 & m.f;) for (; (m = m.parent) && !(16 & m.f););
      g = !m || !!(32768 & m.f)
    }
    g && $e(() => {
      ot(() => v.in())
    })
  }
}
function Jt(t, n, r, i, l, o) {
  var a, s = 1 === i, u = !1
  if (e(n)) {
    return $(() => {
      u || (a = Jt(t, n({ direction: s ? "in" : "out" }), r, i, l, o))
    }),
      {
        abort: () => {
          u = !0, a?.abort()
        },
        deactivate: () => a?.deactivate(),
        reset: () => a?.reset(),
        t: () => a?.t() ?? 1 - i,
      }
  }
  if (r?.deactivate(), !n?.duration && !n?.delay) return l(), o(), { abort: gr, deactivate: gr, reset: gr, t: () => i }
  let { delay: f = 0, css: c, tick: d, easing: h = qi } = n
  var v, p = () => 1 - i
  return $(() => {
    if (!u) {
      var e = []
      if (s && void 0 === r && (d && d(0, 1), c)) {
        var a = Ut(c(0, 1))
        e.push(a, a)
      }
      ;(v = t.animate(e, { duration: f, fill: "forwards" })).onfinish = () => {
        v.cancel(), l()
        var e = r?.t() ?? 1 - i
        r?.abort()
        var a = i - e, s = n.duration * Math.abs(a), u = []
        if (s > 0) {
          var f = !1
          if (c) {
            for (var g = Math.ceil(s / (1e3 / 60)), m = 0; m <= g; m += 1) {
              var y = e + a * h(m / g), w = Ut(c(y, 1 - y))
              u.push(w), f ||= "hidden" === w.overflow
            }
          }
          f && (t.style.overflow = "hidden"),
            p = () => {
              var t = v.currentTime
              return e + a * h(t / s)
            },
            d && function (e) {
              let t
              0 === Fi.tasks.size && Fi.tick(Ht),
                new Promise((n) => {
                  Fi.tasks.add(t = { c: e, f: n })
                })
            }(() => {
              if ("running" !== v.playState) return !1
              var e = p()
              return d(e, 1 - e), !0
            })
        }
        ;(v = t.animate(u, { duration: s, fill: "forwards" })).onfinish = () => {
          p = () => i, d?.(i, 1 - i), o()
        }
      }
    }
  }),
    {
      abort: () => {
        u = !0, v && (v.cancel(), v.effect = null, v.onfinish = gr)
      },
      deactivate: () => {
        o = gr
      },
      reset: () => {
        0 === i && d?.(1, 0)
      },
      t: () => p(),
    }
}
function Zt(e, t, n, r, i, l) {
  let u = Fr
  Fr && s()
  var f = null
  Fr && 1 === Qn.nodeType && (f = Qn, s())
  var c = Fr ? Qn : e, d = wi, h = new Vi(c, !1)
  Me(() => {
    let e = t() || null
    var l = i ? i() : n || "svg" === e ? Hr : void 0
    if (null !== e) {
      return h.ensure(e, (t) => {
        if (e) {
          var n = Fr
          if (wt(f = Fr ? f : pe(e, l), f), r) {
            var i = null
            Fr && function (e) {
              return Mi.includes(e)
            }(e) && f.append(i = document.createComment(""))
            var s = Fr ? se(f) : f.appendChild(ae())
            Fr && (null === s ? o(!1) : a(s)), Bt(d), r(f, s), i?.remove(), Bt(null)
          }
          wi.nodes.end = f, n || t.before(f)
        }
        Fr && a(t)
      }),
        $t(!0),
        () => {
          e && $t(!1)
        }
    }
    h.ensure(null, null), $t(!0)
  }, Sr),
    _e(() => {
      $t(!0)
    }),
    u && (o(!0), a(c))
}
function Qt(e, t) {
  let n = null, r = Fr
  var i
  if (Fr) {
    n = Qn
    for (var l = se(document.head); null !== l && (8 !== l.nodeType || l.data !== e);) l = ue(l)
    if (null === l) o(!1)
    else {
      var s = ue(l)
      l.remove(), a(s)
    }
  }
  Fr || (i = document.head.appendChild(ae()))
  try {
    Me(() => {
      var e = Ce(() => t(i))
      e.f |= 262144, Fr || (null === e.nodes ? e.nodes = { start: i, end: i, a: null, t: null } : e.nodes.end = i)
    })
  } finally {
    r && (o(!0), a(n))
  }
}
function Yt(e, t, n) {
  $e(() => {
    var r = ot(() => t(e, n?.()) || {})
    if (n && r?.update) {
      var i = !1, l = {}
      Ne(() => {
        var e = n()
        at(e), i && v(l, e) && (l = e, r.update(e))
      }), i = !0
    }
    if (r?.destroy) return () => r.destroy()
  })
}
function Xt(e, t) {
  var n, r = void 0
  Te(() => {
    r !== (r = t()) && (n &&= (je(n), null),
      r && (n = Ce(() => {
        $e(() => r(e))
      })))
  })
}
function en(e) {
  var t, n, r = ""
  if ("string" == typeof e || "number" == typeof e) r += e
  else if ("object" == typeof e) {
    if (Array.isArray(e)) {
      var i = e.length
      for (t = 0; t < i; t++) e[t] && (n = en(e[t])) && (r && (r += " "), r += n)
    } else for (n in e) e[n] && (r && (r += " "), r += n)
  }
  return r
}
function tn(e) {
  return "object" == typeof e
    ? function () {
      for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = en(e)) && (r && (r += " "), r += t)
      return r
    }(e)
    : e ?? ""
}
function nn(e, t = !1) {
  var n = t ? " !important;" : ";", r = ""
  for (var i of Object.keys(e)) {
    var l = e[i]
    null != l && "" !== l && (r += " " + i + ": " + l + n)
  }
  return r
}
function rn(e) {
  return "-" !== e[0] || "-" !== e[1] ? e.toLowerCase() : e
}
function ln(e, t, n, r, i, l) {
  var o = e[Dr]
  if (Fr || o !== n || void 0 === o) {
    var a = function (e, t, n) {
      var r = null == e ? "" : "" + e
      if (t && (r = r ? r + " " + t : t), n) {
        for (var i of Object.keys(n)) {
          if (n[i]) r = r ? r + " " + i : i
          else if (r.length) {
            for (var l = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
              var a = o + l
              0 !== o && !Bi.includes(r[o - 1]) || a !== r.length && !Bi.includes(r[a]) ? o = a : r = (0 === o ? "" : r.substring(0, o)) + r.substring(a + 1)
            }
          }
        }
      }
      return "" === r ? null : r
    }(n, r, l)
    Fr && a === e.getAttribute("class") || (null == a ? e.removeAttribute("class") : t ? e.className = a : e.setAttribute("class", a)), e[Dr] = n
  } else if (l && i !== l) {
    for (var s in l) {
      var u = !!l[s]
      ;(null == i || u !== !!i[s]) && e.classList.toggle(s, u)
    }
  }
  return l
}
function on(e, t = {}, n, r) {
  for (var i in n) {
    var l = n[i]
    t[i] !== l && (null == n[i] ? e.style.removeProperty(i) : e.style.setProperty(i, l, r))
  }
}
function an(e, t, n, r) {
  var i = e[jr]
  if (Fr || i !== t) {
    var l = function (e, t) {
      if (t) {
        var n, r, i = ""
        if (Array.isArray(t) ? (n = t[0], r = t[1]) : n = t, e) {
          e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim()
          var l = !1, o = 0, a = !1, s = []
          n && s.push(...Object.keys(n).map(rn)), r && s.push(...Object.keys(r).map(rn))
          var u = 0, f = -1
          let t = e.length
          for (var c = 0; c < t; c++) {
            var d = e[c]
            if (
              a
                ? "/" === d && "*" === e[c - 1] && (a = !1)
                : l
                ? l === d && (l = !1)
                : "/" === d && "*" === e[c + 1]
                ? a = !0
                : '"' === d || "'" === d
                ? l = d
                : "(" === d
                ? o++
                : ")" === d && o--, !a && !1 === l && 0 === o
            ) {
              if (":" === d && -1 === f) f = c
              else if (";" === d || c === t - 1) {
                if (-1 !== f) {
                  var h = rn(e.substring(u, f).trim())
                  s.includes(h) || (";" !== d && c++, i += " " + e.substring(u, c).trim() + ";")
                }
                u = c + 1, f = -1
              }
            }
          }
        }
        return n && (i += nn(n)), r && (i += nn(r, !0)), "" === (i = i.trim()) ? null : i
      }
      return null == e ? null : String(e)
    }(t, r)
    Fr && l === e.getAttribute("style") || (null == l ? e.removeAttribute("style") : e.style.cssText = l), e[jr] = t
  } else r && (Array.isArray(r) ? (on(e, n?.[0], r[0]), on(e, n?.[1], r[1], "important")) : on(e, n, r))
  return r
}
function sn(e, t) {
  t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected")
}
function un(e, t) {
  var n = !("__defaultValue" in e)
  ;(n || e.__defaultValue !== t) && (e.__defaultValue = t, fn(e, !n || "__value" in e))
}
function fn(e, t) {
  var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null
  if (!r || lr(i)) {
    var l = e.selectedIndex, o = t && r ? new Set(e.selectedOptions) : null
    for (var a of e.options) {
      var s = hn(a)
      sn(a, r ? i.includes(s) : le(s, n))
    }
    if (t) {
      if (null !== o) {
        for (a of e.options) {
          var u = o.has(a)
          a.selected !== u && (a.selected = u)
        }
      } else e.selectedIndex !== l && (e.selectedIndex = l)
    }
  }
}
function cn(e, t, n = !1) {
  if (e.multiple) {
    if (null == t) return
    if (!lr(t)) return void console.warn("https://svelte.dev/e/select_multiple_invalid_value")
    for (var r of e.options) r.selected = t.includes(hn(r))
  } else {
    for (r of e.options) if (le(hn(r), t)) return void (r.selected = !0)
    n && void 0 === t || (e.selectedIndex = -1)
  }
}
function dn(e) {
  var t = new MutationObserver((t) => {
    t.every(vn) || ("__defaultValue" in e && fn(e, !1), "__value" in e && cn(e, e.__value))
  })
  t.observe(e, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["value"] }),
    _e(() => {
      t.disconnect()
    })
}
function hn(e) {
  return "__value" in e ? e.__value : e.value
}
function vn(e) {
  if (null !== e.target.closest("selectedcontent")) return !0
  if ("childList" === e.type) {
    var t = [...e.addedNodes, ...e.removedNodes]
    return t.length > 0 && t.every((e) => "SELECTEDCONTENT" === e.nodeName)
  }
  return !1
}
function pn(e) {
  if (Fr) {
    var t = !1,
      n = () => {
        if (!t) {
          if (t = !0, e.hasAttribute("value")) {
            var n = e.value
            yn(e, "value", null), e.value = n
          }
          if (e.hasAttribute("checked")) {
            var r = e.checked
            yn(e, "checked", null), e.checked = r
          }
        }
      }
    e[zr] = n, $(n), W()
  }
}
function gn(e, t) {
  var n = bn(e)
  n.value !== (n.value = t ?? void 0) && (e.value !== t || 0 === t && e.nodeName === tl) && (e.value = t ?? "")
}
function mn(e, t) {
  var n = bn(e)
  n.checked !== (n.checked = t ?? void 0) && (e.checked = t)
}
function yn(e, t, n, r) {
  var i = bn(e)
  if (!(Fr && (i[t] = e.getAttribute(t), "src" === t || "srcset" === t || "href" === t && e.nodeName === Qi))) {
    var l = i[t]
    l !== (i[t] = n) &&
      ("loading" === t && (e[Cr] = n),
        null == n
          ? e.removeAttribute(t)
          : "string" != typeof n && _n(e).has(t)
          ? e[t] = n
          : (!Fr || "number" != typeof n && "boolean" != typeof n || l !== String(n)) && e.setAttribute(t, n))
  }
}
function wn(e, t, n = [], r = [], i = [], l, a = !1, s = !1) {
  j(i, n, r, (n) => {
    var r = void 0, i = {}, u = e.nodeName === el, f = !1
    if (
      Te(() => {
        var c = t(...n.map(rt)),
          d = function (e, t, n, r, i = !1) {
            Fr && i && e.nodeName === Yi && ("defaultValue" in n || "defaultChecked" in n || pn(e))
            var l = bn(e), a = l[Ji], s = !l[Zi]
            let u = Fr && a
            u && o(!1)
            var f = t || {}, c = e.nodeName === Xi, d = e.nodeName === el
            try {
              for (var h in t) !(h in n) && h[0] + h[1] !== "$$" && (n[h] = null)
              n.class ? n.class = tn(n.class) : (r || n[Gi]) && (n.class = null), n[Ki] && (n.style ??= null)
              var v = _n(e)
              if (e.nodeName === Yi && "type" in n && ("value" in n || "__value" in n)) {
                var p = n.type
                ;(p !== f.type || void 0 === p && e.hasAttribute("type")) && (f.type = p, yn(e, "type", p))
              }
              for (let _ in n) {
                let S = n[_]
                if (c && "value" === _ && null == S) e.value = e.__value = "", f[_] = S
                else if ("class" === _) ln(e, "http://www.w3.org/1999/xhtml" === e.namespaceURI, S, r, t?.[Gi], n[Gi]), f[_] = S, f[Gi] = n[Gi]
                else if ("style" === _) an(e, S, t?.[Ki], n[Ki]), f[_] = S, f[Ki] = n[Ki]
                else {
                  var g = f[_]
                  if (S !== g || void 0 === S && e.hasAttribute(_)) {
                    f[_] = S
                    var m = _[0] + _[1]
                    if ("$$" !== m) {
                      if ("on" === m) {
                        let x = {}, k = "$$" + _, E = _.slice(2)
                        var y = ft(E)
                        if (ut(E) && (E = E.slice(0, -7), x.capture = !0), !y && g) {
                          if (null != S) continue
                          e.removeEventListener(E, f[k], x), f[k] = null
                        }
                        if (y) pt(E, e, S), gt([E])
                        else if (null != S) {
                          function $(e) {
                            f[_].call(this, e)
                          }
                          f[k] = ht(E, e, $, x)
                        }
                      } else if ("style" === _) yn(e, _, S)
                      else if ("autofocus" === _) T(e, !!S)
                      else if (a || "__value" !== _ && ("value" !== _ || null == S)) {
                        if ("selected" === _ && c) sn(e, S)
                        else {
                          var w = _
                          s || (w = ct(w))
                          var b = "defaultValue" === w || "defaultChecked" === w
                          if (d && "defaultValue" === w) continue
                          if (null != S || a || b) {
                            b || (a || "string" != typeof S) && v.has(w) ? (e[w] = S, w in l && (l[w] = Vr)) : "function" != typeof S && yn(e, w, S)
                          } else if (l[_] = null, "value" === w || "checked" === w) {
                            let N = e, A = void 0 === t
                            if ("value" === w) {
                              let O = N.defaultValue
                              N.removeAttribute(w), N.defaultValue = O, N.value = N.__value = A ? O : null
                            } else {
                              let M = N.defaultChecked
                              N.removeAttribute(w), N.defaultChecked = M, N.checked = !!A && M
                            }
                          } else e.removeAttribute(_)
                        }
                      } else e.__value = S, (null == g || e.value !== S || 0 === S && e.nodeName === tl) && (e.value = S)
                    }
                  }
                }
              }
            } finally {
              u && o(!0)
            }
            return f
          }(e, r, c, l, a, s)
        if (f && u) {
          var h = e
          "defaultValue" in c && un(h, c.defaultValue), "value" in c && cn(h, c.value)
        }
        for (let e of Object.getOwnPropertySymbols(i)) c[e] || je(i[e])
        for (let t of Object.getOwnPropertySymbols(c)) {
          var v = c[t]
          "@attach" !== t.description || r && v === r[t] || (i[t] && je(i[t]), i[t] = Ce(() => Xt(e, () => v))), d[t] = v
        }
        r = d
      }), u
    ) {
      var c = e
      $e(() => {
        var e = r
        "defaultValue" in e && un(c, e.defaultValue), cn(c, e.value, !0), dn(c)
      })
    }
    f = !0
  })
}
function bn(e) {
  return e[Wr] ??= { [Ji]: e.nodeName.includes("-"), [Zi]: "http://www.w3.org/1999/xhtml" === e.namespaceURI }
}
function _n(e) {
  var t = e.getAttribute("is") || e.nodeName, n = nl.get(t)
  if (n) return n
  nl.set(t, n = new Set())
  for (var r, i = e, l = Element.prototype; l !== i;) {
    for (var o in r = cr(i)) r[o].set && "innerHTML" !== o && "textContent" !== o && "innerText" !== o && n.add(o)
    i = vr(i)
  }
  return n
}
function Sn(e, t, n = t) {
  var r = new WeakSet()
  ;(function (e, t, n, r = n) {
    e.addEventListener(t, () => D(n))
    let i = e[zr]
    e[zr] = i
      ? () => {
        i(), r(!0)
      }
      : () => r(!0), W()
  })(e, "input", async (i) => {
    var l = i ? e.defaultValue : e.value
    if (l = xn(e) ? kn(l) : l, n(l), null !== Yr && r.add(Yr), await nt(), l !== (l = t())) {
      var o = e.selectionStart, a = e.selectionEnd, s = e.value.length
      if (e.value = l ?? "", null !== a) {
        var u = e.value.length
        o === a && a === s && u > s ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = o, e.selectionEnd = Math.min(a, u))
      }
    }
  }),
    (Fr && e.defaultValue !== e.value || null == ot(t) && e.value) && (n(xn(e) ? kn(e.value) : e.value), null !== Yr && r.add(Yr)),
    Ne(() => {
      var n = t()
      if (e === document.activeElement) {
        var i = Yr
        if (r.has(i)) return
      }
      xn(e) && n === kn(e.value) || ("date" !== e.type || n || e.value) && n !== e.value && (e.value = n ?? "")
    })
}
function xn(e) {
  var t = e.type
  return "number" === t || "range" === t
}
function kn(e) {
  return "" === e ? null : +e
}
function En(e, t, n) {
  var r = rl.observe(e, () => n(e[t]))
  $e(() => (ot(() => n(e[t])), r))
}
function $n(e, t) {
  return e === t || e?.[Or] === t
}
function Nn(e = x(), t, n, r) {
  var i = Br.r, l = wi
  return $e(() => {
    var o, a
    return Ne(() => {
      o = a,
        a = r?.() || [],
        ot(() => {
          $n(n(...a), e) || (t(e, ...a), o && $n(n(...o), e) && t(null, ...o))
        })
    }),
      () => {
        let r = l
        for (; r !== i && null !== r.parent && 33554432 & r.parent.f;) r = r.parent
        let o = r.teardown
        r.teardown = () => {
          a && $n(n(...a), e) && t(null, ...a), o?.()
        }
      }
  }),
    e
}
function An(e, t) {
  !function (e, t, n, r = !0) {
    for (var i of (r && n(), t)) e.addEventListener(i, n)
    _e(() => {
      for (var r of t) e.removeEventListener(r, n)
    })
  }(window, ["resize"], () => D(() => t(window[e])))
}
function On(e = !1) {
  let r = Br, i = r.l.u
  if (!i) return
  let l = () => at(r.s)
  if (e) {
    let e = 0,
      t = {},
      n = R(() => {
        let n = !1, i = r.s
        for (let e in i) i[e] !== t[e] && (t[e] = i[e], n = !0)
        return n && e++, e
      })
    l = () => rt(n)
  }
  i.b.length && ke(() => {
    Mn(r, l), n(i.b)
  }),
    Se(() => {
      let e = ot(() => i.m.map(t))
      return () => {
        for (let t of e) "function" == typeof t && t()
      }
    }),
    i.a.length && Se(() => {
      Mn(r, l), n(i.a)
    })
}
function Mn(e, t) {
  if (e.l.s) { for (let t of e.l.s) rt(t) }
  t()
}
function Tn(e, t, n) {
  return new Proxy({ props: e, exclude: t }, ll)
}
function Cn(...e) {
  return new Proxy({ props: e }, ol)
}
function Wn(e, t, n, r) {
  var i = !qr || !!(2 & n),
    l = !!(8 & n),
    o = !!(16 & n),
    a = r,
    s = !0,
    u = void 0,
    f = () => o && i ? (u ??= R(r), rt(u)) : (s && (s = !1, a = o ? ot(r) : r), a)
  let c
  if (l) {
    var d = Or in e || Tr in e
    c = fr(e, t)?.set ?? (d && t in e ? (n) => e[t] = n : void 0)
  }
  var h, v = !1
  l
    ? [h, v] = function (e) {
      var t = il
      try {
        return il = !1, [e(), il]
      } finally {
        il = t
      }
    }(() => e[t])
    : h = e[t],
    void 0 === h && void 0 !== r && (h = f(),
      c && (i && function () {
        throw Error("https://svelte.dev/e/props_invalid_value")
      }(),
        c(h)))
  var p = i
    ? () => {
      var n = e[t]
      return void 0 === n ? f() : (s = !0, n)
    }
    : () => {
      var n = e[t]
      return void 0 !== n && (a = void 0), void 0 === n ? a : n
    }
  if (i && !(4 & n)) return p
  if (c) {
    var g = e.$$legacy
    return function (e, t) {
      return arguments.length > 0 ? ((!i || !t || g || v) && c(t ? p() : e), e) : p()
    }
  }
  var m = !1, y = (1 & n ? R : I)(() => (m = !1, p()))
  l && rt(y)
  var w = wi
  return function (e, t) {
    if (arguments.length > 0) {
      let n = t ? rt(y) : i && l ? re(e) : e
      return Y(y, n), m = !0, void 0 !== a && (a = n), e
    }
    return gi && m || 16384 & w.f ? y.v : rt(y)
  }
}
function Dn(e) {
  null === Br && g(),
    qr && null !== Br.l
      ? function () {
        var e = Br.l
        return e.u ??= { a: [], b: [], m: [] }
      }().m.push(e)
      : Se(() => {
        let t = ot(e)
        if ("function" == typeof t) return t
      })
}
function jn(e) {
  null === Br && g(), Dn(() => () => ot(e))
}
function Pn(e) {
  let t = e - 1
  return t * t * t + 1
}
function zn(e, { from: t, to: n }, r = {}) {
  var { delay: i = 0, duration: l = (e) => 120 * Math.sqrt(e), easing: o = Pn } = r,
    a = getComputedStyle(e),
    s = "none" === a.transform ? "" : a.transform,
    [u, f] = a.transformOrigin.split(" ").map(parseFloat)
  u /= e.clientWidth, f /= e.clientHeight
  var c = function (e) {
      if ("currentCSSZoom" in e) return e.currentCSSZoom
      for (var t = e, n = 1; null !== t;) n *= +getComputedStyle(t).zoom, t = t.parentElement
      return n
    }(e),
    d = e.clientWidth / n.width / c,
    h = e.clientHeight / n.height / c,
    v = t.left + t.width * u,
    p = t.top + t.height * f,
    g = n.left + n.width * u,
    m = n.top + n.height * f,
    y = (v - g) * d,
    w = (p - m) * h,
    b = t.width / n.width,
    _ = t.height / n.height
  return {
    delay: i,
    duration: "function" == typeof l ? l(Math.sqrt(y * y + w * w)) : l,
    easing: o,
    css: (e, t) => `transform: ${s} translate(${t * y}px, ${t * w}px) scale(${e + t * b}, ${e + t * _});`,
  }
}
function Rn(e, t = !1) {
  return window.__TAURI_INTERNALS__.transformCallback(e, t)
}
async function Ln(e, t = {}, n) {
  return window.__TAURI_INTERNALS__.invoke(e, t, n)
}
async function In(e, t, n) {
  return Ln("plugin:event|listen", {
    event: e,
    target: "string" == typeof n?.target ? { kind: "AnyLabel", label: n.target } : n?.target ?? { kind: "Any" },
    handler: Rn(t),
  }).then((t) => async () =>
    async function (e, t) {
      window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e, t), await Ln("plugin:event|unlisten", { event: e, eventId: t })
    }(e, t)
  )
}
function Vn(e) {
  return null != e
}
function Hn(e, t) {
  _(t, !0)
  let n = b(ul) ?? {},
    r = Wn(t, "color", 19, () => n.color ?? "currentColor"),
    l = Wn(t, "size", 19, () => n.size ?? 24),
    o = Wn(t, "width", 19, l),
    a = Wn(t, "height", 19, l),
    s = Wn(t, "strokeWidth", 19, () => n.strokeWidth ?? 2),
    f = Wn(t, "absoluteStrokeWidth", 19, () => n.absoluteStrokeWidth ?? !1),
    c = Wn(t, "nonScalingStroke", 19, () => n.nonScalingStroke ?? !1),
    d = Wn(t, "iconNode", 19, () => []),
    h = Wn(t, "icon", 19, () => ({ node: d(), aliases: [], size: 24 })),
    v = Tn(t, fl),
    p = L(() =>
      !!t.children || ((e) => {
        for (let t in e) if (t.startsWith("aria-") || "role" === t || "title" === t) return !0
        return !1
      })(v)
    ),
    g = L(() =>
      function (e, t = {}) {
        let n = t.attributeNames ?? {},
          r = (e) => n[e] ?? e,
          i = e.size ?? e.width ?? al.width,
          l = e.size ?? e.height ?? al.height,
          o = e.aliases?.filter((e) => "string" == typeof e && "" !== e.trim()).map((e) => `lucide-${e}`) ?? [],
          a = [...e.name ? [`lucide-${e.name}`] : [], ...o],
          s = t.className?.split(" ").filter(Boolean) ?? [],
          u = !1 === t.includeDefaultClasses ? sl(...s) : sl("lucide", ...a, ...s),
          f = t.absoluteStrokeWidth
            ? Number(t.strokeWidth ?? al["stroke-width"]) * Number(e.size ?? e.width ?? al.width) / Number(t.size ?? t.width ?? al.width)
            : t.strokeWidth ?? al["stroke-width"]
        return [
          "svg",
          {
            ...Object.entries(al).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
            ..."color" in t && t.color && { [r("stroke")]: t.color },
            ..."size" in t && Vn(t.size) && { [r("width")]: t.size, [r("height")]: t.size },
            ..."width" in t && Vn(t.width) && { [r("width")]: t.width },
            ..."height" in t && Vn(t.height) && { [r("height")]: t.height },
            [r("stroke-width")]: f,
            ...u && { [r("class")]: u },
            [r("viewBox")]: `0 0 ${i} ${l}`,
            ...!1 === t.hasA11yProp ? { [r("aria-hidden")]: "true" } : {},
            ..."attributes" in t && t.attributes,
          },
          e.node.map((e) => {
            let [n, i, l] = e, o = t.nonScalingStroke ? { [r("vector-effect")]: "non-scaling-stroke", ...i } : i
            return l ? [n, o, l] : [n, o]
          }),
        ]
      }(h(), {
        color: r(),
        width: o(),
        height: a(),
        strokeWidth: s(),
        absoluteStrokeWidth: f(),
        nonScalingStroke: c(),
        className: sl("lucide-icon", n.class),
        hasA11yProp: rt(p),
        attributes: v,
      })
    ),
    m = L(() => i(rt(g), 3)),
    y = L(() => rt(m)[1]),
    w = L(() =>
      function (e, t, n = !1) {
        return void 0 === e ? n ? t() : t : e
      }(rt(m)[2], () => [], !0)
    ),
    x = L(() => ({ ...rt(y), class: [...rt(y).class.split(" "), t.class] }))
  var k = cl()
  wn(k, () => ({ ...rt(x) }))
  var E = fe(k)
  Dt(E, 17, () => rt(w), Ct, (e, t) => {
    var n = L(() => i(rt(t), 2)), r = xt()
    Zt(ce(r), () => rt(n)[0], !0, (e, t) => {
      wn(e, () => ({ ...rt(n)[1] }))
    }), kt(e, r)
  }),
    It(he(E), () => t.children ?? gr),
    u(k),
    kt(e, k),
    S()
}
function Fn(e, t) {
  let n = Tn(t, hl)
  Hn(
    e,
    Cn(() => n, {
      get icon() {
        return dl
      },
    }),
  )
}
function qn(e, t) {
  let n = Tn(t, pl)
  Hn(
    e,
    Cn(() => n, {
      get icon() {
        return vl
      },
    }),
  )
}
function Un(e, t) {
  let n = Tn(t, ml)
  Hn(
    e,
    Cn(() => n, {
      get icon() {
        return gl
      },
    }),
  )
}
function Bn(e, t) {
  let n = Tn(t, wl)
  Hn(
    e,
    Cn(() => n, {
      get icon() {
        return yl
      },
    }),
  )
}
function Gn(e, t) {
  let n = Tn(t, _l)
  Hn(
    e,
    Cn(() => n, {
      get icon() {
        return bl
      },
    }),
  )
}
function Kn(e, t) {
  let n = Tn(t, xl)
  Hn(
    e,
    Cn(() => n, {
      get icon() {
        return Sl
      },
    }),
  )
}
function Jn(e, t) {
  let n = Tn(t, El)
  Hn(
    e,
    Cn(() => n, {
      get icon() {
        return kl
      },
    }),
  )
}
function Zn(e, t) {
  let n = Tn(t, Nl)
  Hn(
    e,
    Cn(() => n, {
      get icon() {
        return $l
      },
    }),
  )
}
var Qn,
  Yn,
  Xn,
  er,
  tr,
  nr,
  rr,
  ir,
  lr = Array.isArray,
  or = Array.prototype.indexOf,
  ar = Array.prototype.includes,
  sr = Array.from,
  ur = Object.defineProperty,
  fr = Object.getOwnPropertyDescriptor,
  cr = Object.getOwnPropertyDescriptors,
  dr = Object.prototype,
  hr = Array.prototype,
  vr = Object.getPrototypeOf,
  pr = Object.isExtensible,
  gr = () => {},
  mr = 1024,
  yr = 2048,
  wr = 4096,
  br = 8192,
  _r = 1 << 25,
  Sr = 65536,
  xr = 1 << 19,
  kr = 1 << 20,
  Er = 1 << 25,
  $r = 1 << 21,
  Nr = 1 << 22,
  Ar = 1 << 23,
  Or = Symbol("$state"),
  Mr = Symbol("component"),
  Tr = Symbol("legacy props"),
  Cr = Symbol(""),
  Wr = Symbol("attributes"),
  Dr = Symbol("class"),
  jr = Symbol("style"),
  Pr = Symbol("text"),
  zr = Symbol("form reset"),
  Rr = new class extends Error {
    name = "StaleReactionError"
    message = "The reaction that called `getAbortSignal()` was re-run or destroyed"
  }(),
  Lr = !!globalThis.document?.contentType && globalThis.document.contentType.includes("xml"),
  Ir = {},
  Vr = Symbol("uninitialized"),
  Hr = "http://www.w3.org/2000/svg",
  Fr = !1,
  qr = !1,
  Ur = [],
  Br = null,
  Gr = [],
  Kr = -7169,
  Jr = !1,
  Zr = Symbol("obsolete"),
  Qr = null,
  Yr = null,
  Xr = null,
  ei = null,
  ti = null,
  ni = !1,
  ri = !1,
  ii = null,
  li = null,
  oi = 0,
  ai = 1,
  si = class e {
    id = ai++
    started = !1
    linked = !0
    prev = null
    next = null
    async_deriveds = new Map()
    current = new Map()
    previous = new Map()
    #e = new Set()
    #t = new Set()
    #n = 0
    #r = new Map()
    #i = null
    #l = []
    #o = []
    #a = new Map()
    #s = new Map()
    #u = new Set()
    is_fork = !1
    #f = !1
    constructor() {
      null === Qr ? Qr = this : (Qr.next = this, this.prev = Qr), Qr = this
    }
    #c() {
      if (this.is_fork) return !0
      for (let e of this.#r.keys()) if (!this.#d(e)) return !0
      return !1
    }
    #d(e) {
      for (var t = e; null !== t; t = t.parent) if (this.#s.has(t)) return !0
      return !1
    }
    skip_effect(e) {
      this.#s.has(e) || this.#s.set(e, { d: [], m: [] }), this.#u.delete(e)
    }
    unskip_effect(e, t = (e) => this.schedule(e)) {
      var n = this.#s.get(e)
      if (n) {
        for (var r of (this.#s.delete(e), n.d)) A(r, yr), t(r)
        for (r of n.m) A(r, wr), t(r)
      }
      this.#u.add(e)
    }
    #h() {
      var e = []
      for (let i of this.#l) {
        if (!(16384 & i.f) && 6144 & i.f) {
          for (var t = i, n = !1; null !== t.parent;) {
            var r = (t = t.parent).f
            if (96 & r) {
              if (!(1024 & r)) {
                n = !0
                break
              }
              t.f ^= mr
            }
          }
          n || e.push(t)
        }
      }
      return this.#l = [], e
    }
    #v() {
      this.started = !0
      for (let [e, t] of this.#a) A(e, t), this.schedule(e)
      this.apply()
      for (var t = ii = [], n = [], r = li = []; this.#l.length > 0;) {
        oi++ > 1e3 && (this.#p(), U())
        for (let e of this.#h()) {
          try {
            this.#g(e, t, n)
          } catch (t) {
            throw J(e), this.#c() || this.discard(), t
          }
        }
      }
      if (Yr = null, r.length > 0) {
        var i = e.ensure()
        for (let e of r) i.schedule(e)
      }
      if (ii = null, li = null, this.#c()) {
        this.#m(n), this.#m(t)
        for (let [e, t] of this.#s) K(e, t)
        return void (r.length > 0 && Yr.#v())
      }
      let l = this.#y()
      if (l) this.#m(n), this.#m(t), l.#w(this)
      else {
        this.#a.clear()
        for (let e of this.#e) e(this)
        this.#e.clear(), Xr = this, B(n), B(t), Xr = null, this.#i?.resolve()
        var o = Yr
        0 === this.#n && (0 === this.#l.length || null !== o) && this.#p(), null !== o && (ci.clear(), o.#v())
      }
    }
    #g(e, t, n) {
      e.f ^= mr
      for (var r = e.first; null !== r;) {
        var i = r.f, l = !!(96 & i)
        if (!(l && 1024 & i || 8192 & i || this.#s.has(r)) && null !== r.fn) {
          l ? r.f ^= mr : 4 & i ? t.push(r) : Je(r) && (16 & i && this.add_dirty_reaction(r, wr), tt(r))
          var o = r.first
          if (null !== o) {
            r = o
            continue
          }
        }
        for (; null !== r;) {
          var a = r.next
          if (null !== a) {
            r = a
            break
          }
          r = r.parent
        }
      }
    }
    #y() {
      for (var e = this.prev; null !== e; e = e.prev) if (!e.is_fork && this.#b(e)) return e
      return null
    }
    #b(e) {
      for (let [t, [, n]] of this.current) if (!n && e.current.has(t)) return !0
      return !1
    }
    #w(e) {
      for (let [t, n] of e.current) !this.previous.has(t) && e.previous.has(t) && this.previous.set(t, e.previous.get(t)), this.current.set(t, n)
      for (let [t, n] of e.async_deriveds) {
        let e = this.async_deriveds.get(t)
        e && n.promise.then(e.resolve).catch(e.reject)
      }
      e.async_deriveds.clear(), this.transfer_reactions(e.#a)
      let t = (e) => {
        var n = e.reactions
        if (null !== n && (!(2 & e.f) || 6144 & e.f)) {
          for (let e of n) {
            var r = e.f
            if (2 & r) t(e)
            else {
              var i = e
              4194320 & r && !this.async_deriveds.has(i) && (this.#a.delete(i), A(i, yr), this.schedule(i))
            }
          }
        }
      }
      for (let e of this.current.keys()) t(e)
      this.oncommit(() => e.discard()), e.#p(), Yr = this, this.#v()
    }
    #m(e) {
      for (var t = 0; t < e.length; t += 1) M(e[t], this.#a)
    }
    capture(e, t, n = !1) {
      e.v !== Vr && !this.previous.has(e) && this.previous.set(e, e.v), 8388608 & e.f || (this.current.set(e, [t, n]), ei?.set(e, t)), this.is_fork || (e.v = t)
    }
    activate() {
      Yr = this
    }
    deactivate() {
      Yr = null, ei = null
    }
    flush() {
      try {
        ri = !0, Yr = this, this.#v()
      } finally {
        oi = 0, ti = null, ii = null, li = null, ri = !1, Yr = null, ei = null, ci.clear()
      }
    }
    discard() {
      for (let e of this.#t) e(this)
      this.#t.clear()
      for (let e of this.async_deriveds.values()) e.reject(Zr)
      this.#p(), this.#i?.resolve()
    }
    register_created_effect(e) {
      this.#o.push(e)
    }
    increment(e, t) {
      if (this.#n += 1, e) {
        let e = this.#r.get(t) ?? 0
        this.#r.set(t, e + 1)
      }
    }
    decrement(e, t) {
      if (--this.#n, e) {
        let e = this.#r.get(t) ?? 0
        1 === e ? this.#r.delete(t) : this.#r.set(t, e - 1)
      }
      this.#f || (this.#f = !0,
        $(() => {
          this.#f = !1, this.linked && this.flush()
        }))
    }
    transfer_reactions(e) {
      for (let [t, n] of e) this.add_dirty_reaction(t, n)
      e.clear()
    }
    add_dirty_reaction(e, t) {
      ;(2048 === t || 2048 !== this.#a.get(e)) && this.#a.set(e, t)
    }
    oncommit(e) {
      this.#e.add(e)
    }
    ondiscard(e) {
      this.#t.add(e)
    }
    settled() {
      return (this.#i ??= r()).promise
    }
    static ensure() {
      if (null === Yr) {
        let t = Yr = new e()
        !ri && !ni && $(() => {
          t.started || t.flush()
        })
      }
      return Yr
    }
    apply() {
      ei = null
    }
    schedule(e) {
      ti = e, e.b?.is_pending && 16777228 & e.f && !(32768 & e.f) ? e.b.defer_effect(e) : this.#l.push(e)
    }
    #p() {
      if (this.linked) {
        var e = this.prev, t = this.next
        null === e || (e.next = t), null === t ? Qr = e : t.prev = e, this.linked = !1
      }
    }
  },
  ui = null,
  fi = new Set(),
  ci = new Map(),
  di = !1,
  hi = null,
  vi = 0,
  pi = null,
  gi = !1,
  mi = null,
  yi = !1,
  wi = null,
  bi = null,
  _i = null,
  Si = 0,
  xi = null,
  ki = 1,
  Ei = 0,
  $i = Ei,
  Ni = [
    "beforeinput",
    "click",
    "change",
    "dblclick",
    "contextmenu",
    "focusin",
    "focusout",
    "input",
    "keydown",
    "keyup",
    "mousedown",
    "mousemove",
    "mouseout",
    "mouseover",
    "mouseup",
    "pointerdown",
    "pointermove",
    "pointerout",
    "pointerover",
    "pointerup",
    "touchend",
    "touchmove",
    "touchstart",
  ],
  Ai =
    ("allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback"
      .split("."),
      {
        formnovalidate: "formNoValidate",
        ismap: "isMap",
        nomodule: "noModule",
        playsinline: "playsInline",
        readonly: "readOnly",
        defaultvalue: "defaultValue",
        defaultchecked: "defaultChecked",
        srcobject: "srcObject",
        novalidate: "noValidate",
        allowfullscreen: "allowFullscreen",
        disablepictureinpicture: "disablePictureInPicture",
        disableremoteplayback: "disableRemotePlayback",
      }),
  Oi = ["touchstart", "touchmove"],
  Mi = ["textarea", "script", "style", "title"],
  Ti = Symbol("events"),
  Ci = new Set(),
  Wi = new Set(),
  Di = null,
  ji = !1,
  Pi = globalThis?.window?.trustedTypes && globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e }),
  zi = class {
    parent
    is_pending = !1
    transform_error
    #e
    #t = Fr ? Qn : null
    #n
    #r
    #i
    #l = null
    #o = null
    #a = null
    #s = null
    #u = 0
    #f = 0
    #c = !1
    #d = new Map()
    #h = null
    #v = function (e) {
      let t, n = 0, r = Z(0)
      return () => {
        be() && (rt(r),
          Ne(() => (0 === n && (t = ot(() => e())), n += 1, () => {
            $(() => {
              --n, 0 === n && (t?.(), t = void 0, te(r))
            })
          })))
      }
    }(() => (this.#h = Z(this.#u), () => {
      this.#h = null
    }))
    constructor(e, t, n, r) {
      this.#e = e,
        this.#n = t,
        this.#r = (e) => {
          var t = wi
          t.b = this, t.f |= 128, n(e)
        },
        this.parent = wi.b,
        this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e),
        this.#i = Me(() => {
          if (Fr) {
            let e = d(this.#t)
            s()
            let t = "[!" === e
            if (e.startsWith("[?")) {
              let t = JSON.parse(e.slice(2))
              this.#y(t)
            } else t ? this.#m() : this.#g()
          } else this.#p()
        }, 589824),
        Fr && (this.#e = Qn)
    }
    #g() {
      try {
        this.#l = Ce(() => this.#r(this.#e))
      } catch (e) {
        this.error(e)
      }
    }
    #y(e) {
      let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#b(e)
      $(r),
        t && (this.#a = Ce(() => {
          t(this.#e, () => e, () => n)
        }))
    }
    #b(e) {
      var t = !1, n = !1
      let r = () => {
        this.#w() || (t ? console.warn("https://svelte.dev/e/svelte_boundary_reset_noop") : (t = !0,
          n && function () {
            throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror")
          }(),
          null !== this.#a && Re(this.#a, () => {
            this.#a = null
          }),
          this.#_(() => {
            this.#p()
          })))
      }
      return {
        reset: r,
        invoke_onerror: () => {
          if (!this.#w()) {
            try {
              n = !0, this.#n.onerror?.(e, r), n = !1
            } catch (e) {
              me(e, this.#i && this.#i.parent)
            }
          }
        },
      }
    }
    #w() {
      return !!(33570816 & this.#i.f)
    }
    #m() {
      let e = this.#n.pending
      e && (this.is_pending = !0,
        this.#o = Ce(() => e(this.#e)),
        $(() => {
          if (!this.#w()) {
            var e = this.#s = document.createDocumentFragment(), t = ae(), n = !1
            e.append(t),
              this.#l = this.#_(() => {
                try {
                  return Ce(() => this.#r(t))
                } catch (e) {
                  try {
                    this.error(e), n = !0
                  } catch (e) {
                    me(e, this.#i.parent)
                  }
                  return null
                }
              }),
              null === this.#l ? (this.#s = null, n && this.#S(Yr)) : 0 === this.#f && (this.#e.before(e),
                this.#s = null,
                Re(this.#o, () => {
                  this.#o = null
                }),
                this.#S(Yr))
          }
        }))
    }
    #p() {
      try {
        if (
          this.is_pending = this.has_pending_snippet(),
            this.#f = 0,
            this.#u = 0,
            this.#l = Ce(() => {
              this.#r(this.#e)
            }),
            this.#f > 0
        ) {
          var e = this.#s = document.createDocumentFragment()
          He(this.#l, e)
          let t = this.#n.pending
          this.#o = Ce(() => t(this.#e))
        } else this.#S(Yr)
      } catch (e) {
        this.error(e)
      }
    }
    #S(e) {
      this.is_pending = !1, e.transfer_reactions(this.#d)
    }
    defer_effect(e) {
      M(e, this.#d)
    }
    is_rendered() {
      return !this.is_pending && (!this.parent || this.parent.is_rendered())
    }
    has_pending_snippet() {
      return !!this.#n.pending
    }
    #_(e) {
      var t = wi, n = mi, r = Br
      Ue(this.#i), qe(this.#i), w(this.#i.ctx)
      try {
        return si.ensure(), e()
      } finally {
        Ue(t), qe(n), w(r)
      }
    }
    #x(e, t) {
      this.has_pending_snippet()
        ? (this.#f += e,
          0 === this.#f && (this.#S(t),
            this.#o && Re(this.#o, () => {
              this.#o = null
            }),
            this.#s &&= (this.#e.before(this.#s), null)))
        : this.parent && this.parent.#x(e, t)
    }
    update_pending_count(e, t) {
      this.#x(e, t),
        this.#u += e,
        this.#h && !this.#c && (this.#c = !0,
          $(() => {
            this.#c = !1, this.#h && X(this.#h, this.#u)
          }))
    }
    get_effect_pending() {
      return this.#v(), rt(this.#h)
    }
    error(e) {
      if (e === Ir || !this.#n.onerror && !this.#n.failed) throw e
      Yr?.is_fork
        ? (this.#l && Yr.skip_effect(this.#l),
          this.#o && Yr.skip_effect(this.#o),
          this.#a && Yr.skip_effect(this.#a),
          Yr.oncommit(() => {
            this.#w() || this.#k(e)
          }))
        : this.#k(e)
    }
    #k(e) {
      this.#l &&= (je(this.#l), null), this.#o &&= (je(this.#o), null), this.#a &&= (je(this.#a), null), Fr && (a(this.#t), f(), a(c()))
      let t = this.#n.failed,
        n = (e) => {
          if (this.#w()) return
          let { reset: n, invoke_onerror: r } = this.#b(e)
          r(),
            t && !this.#w() && (this.#a = this.#_(() => {
              try {
                return Ce(() => {
                  var r = wi
                  r.b = this, r.f |= 128, t(this.#e, () => e, () => n)
                })
              } catch (e) {
                return me(e, this.#i.parent), null
              }
            }))
        }
      $(() => {
        if (!this.#w()) {
          var t
          try {
            t = this.transform_error(e)
          } catch (e) {
            return void me(e, this.#i && this.#i.parent)
          }
          "object" == typeof t && t && "function" == typeof t.then ? t.then(n, (e) => me(e, this.#i && this.#i.parent)) : n(t)
        }
      })
    }
  },
  Ri = !0,
  Li = new Map(),
  Ii = new WeakMap(),
  Vi = class {
    anchor
    #e = new Map()
    #t = new Map()
    #n = new Map()
    #r = new Set()
    #i = !0
    constructor(e, t = !0) {
      this.anchor = e, this.#i = t
    }
    #l = (e) => {
      if (this.#e.has(e)) {
        var t = this.#e.get(e), n = this.#t.get(t)
        if (n) Ie(n), this.#r.delete(t)
        else {
          var r = this.#n.get(t)
          r && (Ie(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), r.fragment.lastChild.remove(), this.anchor.before(r.fragment), n = r.effect)
        }
        for (let [t, n] of this.#e) {
          if (this.#e.delete(t), t === e) break
          let r = this.#n.get(n)
          r && (je(r.effect), this.#n.delete(n))
        }
        for (let [e, r] of this.#t) {
          if (e === t || this.#r.has(e)) continue
          let i = () => {
            if (Array.from(this.#e.values()).includes(e)) {
              var t = document.createDocumentFragment()
              He(r, t), t.append(ae()), this.#n.set(e, { effect: r, fragment: t })
            } else je(r)
            this.#r.delete(e), this.#t.delete(e)
          }
          this.#i || !n ? (this.#r.add(e), Re(r, i, !1)) : i()
        }
      }
    }
    #o = (e) => {
      this.#e.delete(e)
      let t = Array.from(this.#e.values())
      for (let [e, n] of this.#n) t.includes(e) || (je(n.effect), this.#n.delete(e))
    }
    ensure(e, t) {
      var n = Yr
      !t || this.#t.has(e) || this.#n.has(e) || this.#t.set(e, Ce(() => t(this.anchor))), this.#e.set(n, e), Fr && (this.anchor = Qn), this.#l(n)
    }
  },
  Hi = Symbol("NaN"),
  Fi = { tick: (e) => requestAnimationFrame(e), now: () => performance.now(), tasks: new Set() },
  qi = (e) => e,
  Ui = null,
  Bi = [..." \t\n\r\f \v\ufeff"],
  Gi = Symbol("class"),
  Ki = Symbol("style"),
  Ji = Symbol("is custom element"),
  Zi = Symbol("is html"),
  Qi = Lr ? "link" : "LINK",
  Yi = Lr ? "input" : "INPUT",
  Xi = Lr ? "option" : "OPTION",
  el = Lr ? "select" : "SELECT",
  tl = Lr ? "progress" : "PROGRESS",
  nl = new Map(),
  rl = new class e {
    #e = new WeakMap()
    #t
    #n
    static entries = new WeakMap()
    constructor(e) {
      this.#n = e
    }
    observe(e, t) {
      var n = this.#e.get(e) || new Set()
      return n.add(t), this.#e.set(e, n), this.#r().observe(e, this.#n), () => {
        var n = this.#e.get(e)
        n.delete(t), 0 === n.size && (this.#e.delete(e), this.#t.unobserve(e))
      }
    }
    #r() {
      return this.#t ??= new ResizeObserver((t) => {
        for (var n of t) for (var r of (e.entries.set(n.target, n), this.#e.get(n.target) || [])) r(n)
      })
    }
  }({ box: "border-box" }),
  il = !1,
  ll = {
    get(e, t) {
      if (!e.exclude.has(t)) return e.props[t]
    },
    set: (e, t) => !1,
    getOwnPropertyDescriptor(e, t) {
      if (!e.exclude.has(t) && t in e.props) return { enumerable: !0, configurable: !0, value: e.props[t] }
    },
    has: (e, t) => !e.exclude.has(t) && t in e.props,
    ownKeys: (e) => Reflect.ownKeys(e.props).filter((t) => !e.exclude.has(t)),
  },
  ol = {
    get(t, n) {
      let r = t.props.length
      for (; r--;) {
        let i = t.props[r]
        if (e(i) && (i = i()), "object" == typeof i && i && n in i) return i[n]
      }
    },
    set(t, n, r) {
      let i = t.props.length
      for (; i--;) {
        let l = t.props[i]
        e(l) && (l = l())
        let o = fr(l, n)
        if (o && o.set) return o.set(r), !0
      }
      return !1
    },
    getOwnPropertyDescriptor(t, n) {
      let r = t.props.length
      for (; r--;) {
        let i = t.props[r]
        if (e(i) && (i = i()), "object" == typeof i && i && n in i) {
          let e = fr(i, n)
          return e && !e.configurable && (e.configurable = !0), e
        }
      }
    },
    has(t, n) {
      if (n === Or || n === Tr) return !1
      for (let r of t.props) if (e(r) && (r = r()), null != r && n in r) return !0
      return !1
    },
    ownKeys(t) {
      let n = []
      for (let r of t.props) {
        if (e(r) && (r = r()), r) {
          for (let e in r) n.includes(e) || n.push(e)
          for (let e of Object.getOwnPropertySymbols(r)) n.includes(e) || n.push(e)
        }
      }
      return n
    },
  }
typeof window < "u" && ((window.__svelte ??= {}).v ??= new Set()).add("5"),
  qr = !0,
  function (e) {
    e.WINDOW_RESIZED = "tauri://resize",
      e.WINDOW_MOVED = "tauri://move",
      e.WINDOW_CLOSE_REQUESTED = "tauri://close-requested",
      e.WINDOW_DESTROYED = "tauri://destroyed",
      e.WINDOW_FOCUS = "tauri://focus",
      e.WINDOW_BLUR = "tauri://blur",
      e.WINDOW_SCALE_FACTOR_CHANGED = "tauri://scale-change",
      e.WINDOW_THEME_CHANGED = "tauri://theme-changed",
      e.WINDOW_CREATED = "tauri://window-created",
      e.WINDOW_SUSPENDED = "tauri://suspended",
      e.WINDOW_RESUMED = "tauri://resumed",
      e.WEBVIEW_CREATED = "tauri://webview-created",
      e.DRAG_ENTER = "tauri://drag-enter",
      e.DRAG_OVER = "tauri://drag-over",
      e.DRAG_DROP = "tauri://drag-drop",
      e.DRAG_LEAVE = "tauri://drag-leave"
  }(ir ||= {})
var al = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  },
  sl = (...e) => e.filter((e, t, n) => !!e && "" !== e.trim() && n.indexOf(e) === t).join(" ").trim(),
  ul = Symbol("lucide-context"),
  fl = new Set([
    "$$slots",
    "$$events",
    "$$legacy",
    "color",
    "size",
    "width",
    "height",
    "strokeWidth",
    "absoluteStrokeWidth",
    "nonScalingStroke",
    "iconNode",
    "icon",
    "class",
    "children",
  ]),
  cl = _t("<svg><!><!></svg>"),
  dl = { name: "search", size: 24, node: [["path", { d: "m21 21-4.34-4.34" }], ["circle", { cx: "11", cy: "11", r: "8" }]] },
  hl = new Set(["$$slots", "$$events", "$$legacy"]),
  vl = { name: "chevron-right", size: 24, node: [["path", { d: "m9 18 6-6-6-6" }]] },
  pl = new Set(["$$slots", "$$events", "$$legacy"]),
  gl = {
    name: "sliders-horizontal",
    size: 24,
    node: [
      ["path", { d: "M10 5H3" }],
      ["path", { d: "M12 19H3" }],
      ["path", { d: "M14 3v4" }],
      ["path", { d: "M16 17v4" }],
      ["path", { d: "M21 12h-9" }],
      ["path", { d: "M21 19h-5" }],
      ["path", { d: "M21 5h-7" }],
      ["path", { d: "M8 10v4" }],
      ["path", { d: "M8 12H3" }],
    ],
  },
  ml = new Set(["$$slots", "$$events", "$$legacy"]),
  yl = { name: "x", size: 24, node: [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]] },
  wl = new Set(["$$slots", "$$events", "$$legacy"]),
  bl = { name: "chevron-left", size: 24, node: [["path", { d: "m15 18-6-6 6-6" }]] },
  _l = new Set(["$$slots", "$$events", "$$legacy"]),
  Sl = {
    name: "monitor",
    size: 24,
    node: [["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }], ["line", { x1: "8", x2: "16", y1: "21", y2: "21" }], ["line", {
      x1: "12",
      x2: "12",
      y1: "17",
      y2: "21",
    }]],
  },
  xl = new Set(["$$slots", "$$events", "$$legacy"]),
  kl = {
    name: "moon",
    size: 24,
    node: [["path", { d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" }]],
  },
  El = new Set(["$$slots", "$$events", "$$legacy"]),
  $l = {
    name: "sun",
    size: 24,
    node: [
      ["circle", { cx: "12", cy: "12", r: "4" }],
      ["path", { d: "M12 2v2" }],
      ["path", { d: "M12 20v2" }],
      ["path", { d: "m4.93 4.93 1.41 1.41" }],
      ["path", { d: "m17.66 17.66 1.41 1.41" }],
      ["path", { d: "M2 12h2" }],
      ["path", { d: "M20 12h2" }],
      ["path", { d: "m6.34 17.66-1.41 1.41" }],
      ["path", { d: "m19.07 4.93-1.41 1.41" }],
    ],
  },
  Nl = new Set(["$$slots", "$$events", "$$legacy"])
export {
  _ as Ot,
  _t as $,
  Ae as ut,
  An as y,
  an as j,
  At as q,
  b as Et,
  Bn as a,
  bt as Q,
  C as Tt,
  ce as gt,
  Cn as _,
  cn as A,
  Ct as W,
  de as _t,
  Dn as m,
  dn as k,
  Dt as U,
  Ee as lt,
  ee as St,
  En as x,
  Et as et,
  f as At,
  fe as ht,
  Fn as c,
  Gi as C,
  Gn as i,
  gn as O,
  gr as Mt,
  Gt as R,
  gt as nt,
  he as vt,
  Hn as l,
  i as Nt,
  In as u,
  It as V,
  Jn as n,
  jn as p,
  ke as ft,
  Kn as r,
  Kt as z,
  kt as X,
  L as wt,
  Ln as d,
  ln as M,
  Lt as H,
  m as kt,
  mn as D,
  Mt as K,
  Nn as b,
  Nt as J,
  nt as ot,
  Oe as ct,
  On as v,
  Ot as Y,
  ot as st,
  pn as T,
  pt as rt,
  Q as xt,
  q as Ct,
  qn as s,
  Qt as I,
  re as yt,
  rt as at,
  S as Dt,
  Se as dt,
  Sn as S,
  St as tt,
  Tn as g,
  tn as N,
  Tt as G,
  u as jt,
  Un as o,
  Vt as B,
  vt as it,
  Wn as h,
  wn as w,
  Xn as pt,
  Xt as P,
  xt as Z,
  Y as bt,
  Yn as mt,
  yn as E,
  Yt as F,
  Zn as t,
  zn as f,
  Zt as L,
}
