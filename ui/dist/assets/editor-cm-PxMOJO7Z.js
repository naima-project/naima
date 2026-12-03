import { t as e } from "./Models-Bp8Ru4CL.js"
var t = [], n = []
;(() => {
  let e =
    `lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,1n,9,16,o,,x,1i,3,,i,,7,a,2,t,3,1k,,,7,2,2,2,3,9,,a,2,q,,2,3,1k,,,5,4,2,2,3,3,,u,2,3,,b,3,1k,,,8,,3,,3,k,2,m,6,,3,1k,,,7,2,2,2,3,7,3,a,2,u,,1n,5,3,3,,4,9,,14,5,1j,,,7,,3,,4,7,2,b,2,t,3,1k,,,7,,3,,4,7,2,b,2,f,,c,4,1j,2,,7,,3,,4,9,,a,2,t,3,1y,,4,6,,,,8,i,2,1p,,,8,c,8,2q,,,a,b,7,21,2,r,,,,,,4,2,1d,k,,2,5,b,,10,9,,2u,b,,6,n,4,4,3,g,4,d,,,3,6,,f,,jj,3,qa,4,s,3,t,2,u,2,1s,w,9,,19,3,,,39,2,y,,3a,c,4,c,63,5,1l,a,,,,,2,o,2,,1c,1a,2,c,k,5,1b,h,12,9,c,3,u,d,1k,e,1c,k,48,3,,l,4,,6,,2,3,5i,1s,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,n,5,4,,2b,2,1e,i,q,i,d,,12,8,p,d,18,4,1b,e,10,,1v,e,c,,8,2,1a,,1f,,,3,2,2,5,2,,,15,5,5,2,6k,8,,2,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,1t,5,8t,2,25,6,1y,b,1d,4,3e,3,1h,f,15,,2,2,a,4,19,b,7,,1p,3,10,e,g,2,18,,c,3,1c,e,8,4,,2,2k,c,6,,2,,4d,c,l,4,1j,2,,7,2,2,2,3,9,,a,2,2,7,3,5,1v,9,,,2,,,4,,5,,,e,2,2a,i,n,,29,k,6j,7,2,9,r,2,2a,h,2y,d,2t,3,2,a,74,f,6t,6,,2,2,4,,,,2,3x,7,2,7,3,,s,a,14,7,,4,8,,9,b,1a,g,5i,8,5j,8,,8,2a,m,,e,3e,6,3,,,2,,7,,,1u,5,,2,,5,9n,4,9,2,,,1c,7,3,5,n,,44l,,6,f,8ug,i,1xc,5,1n,7,t4,,,1j,7,4,29,,b,2,f57,2,3mp,1a,2,n,f2,5,3,6,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,2s,,4g,7,af,,1p,4,e4,4,72,2,6r,,2,,7,2,5,,d6,7,31,7,240,5`
      .split(`,`).map((e) => e ? parseInt(e, 36) : 1)
  for (let r = 0, i = 0; r < e.length; r++) (r % 2 ? n : t).push(i += e[r])
})()
function r(e) {
  if (e < 768) return !1
  for (let r = 0, i = t.length;;) {
    let a = r + i >> 1
    if (e < t[a]) i = a
    else if (e >= n[a]) r = a + 1
    else return !0
    if (r == i) return !1
  }
}
function i(e) {
  return e >= 127462 && e <= 127487
}
var a = 8205
function o(e, t, n = !0, r = !0) {
  return (n ? s : c)(e, t, r)
}
function s(e, t, n) {
  if (t == e.length) return t
  t && u(e.charCodeAt(t)) && d(e.charCodeAt(t - 1)) && t--
  let o = l(e, t)
  for (t += f(o); t < e.length;) {
    let s = l(e, t)
    if (o == a || s == a || n && r(s)) t += f(s), o = s
    else if (i(s)) {
      let n = 0, r = t - 2
      for (; r >= 0 && i(l(e, r));) n++, r -= 2
      if (n % 2 == 0) break
      t += 2
    } else break
  }
  return t
}
function c(e, t, n) {
  for (; t > 1;) {
    let r = s(e, t - 2, n)
    if (r < t) return r
    t--
  }
  return 0
}
function l(e, t) {
  let n = e.charCodeAt(t)
  if (!d(n) || t + 1 == e.length) return n
  let r = e.charCodeAt(t + 1)
  return u(r) ? (n - 55296 << 10) + (r - 56320) + 65536 : n
}
function u(e) {
  return e >= 56320 && e < 57344
}
function d(e) {
  return e >= 55296 && e < 56320
}
function f(e) {
  return e < 65536 ? 1 : 2
}
var p = class e {
    lineAt(e) {
      if (e < 0 || e > this.length) throw RangeError(`Invalid position ${e} in document of length ${this.length}`)
      return this.lineInner(e, !1, 1, 0)
    }
    line(e) {
      if (e < 1 || e > this.lines) throw RangeError(`Invalid line number ${e} in ${this.lines}-line document`)
      return this.lineInner(e, !0, 1, 0)
    }
    replace(e, t, n) {
      ;[e, t] = y(this, e, t)
      let r = []
      return this.decompose(0, e, r, 2),
        n.length && n.decompose(0, n.length, r, 3),
        this.decompose(t, this.length, r, 1),
        h.from(r, this.length - (t - e) + n.length)
    }
    append(e) {
      return this.replace(this.length, this.length, e)
    }
    slice(e, t = this.length) {
      ;[e, t] = y(this, e, t)
      let n = []
      return this.decompose(e, t, n, 0), h.from(n, t - e)
    }
    eq(e) {
      if (e == this) return !0
      if (e.length != this.length || e.lines != this.lines) return !1
      let t = this.scanIdentical(e, 1), n = this.length - this.scanIdentical(e, -1), r = new ee(this), i = new ee(e)
      for (let e = t, a = t;;) {
        if (r.next(e), i.next(e), e = 0, r.lineBreak != i.lineBreak || r.done != i.done || r.value != i.value) return !1
        if (a += r.value.length, r.done || a >= n) return !0
      }
    }
    iter(e = 1) {
      return new ee(this, e)
    }
    iterRange(e, t = this.length) {
      return new te(this, e, t)
    }
    iterLines(e, t) {
      let n
      if (e == null) n = this.iter()
      else {
        t ??= this.lines + 1
        let r = this.line(e).from
        n = this.iterRange(r, Math.max(r, t == this.lines + 1 ? this.length : t <= 1 ? 0 : this.line(t - 1).to))
      }
      return new ne(n)
    }
    toString() {
      return this.sliceString(0)
    }
    toJSON() {
      let e = []
      return this.flatten(e), e
    }
    constructor() {}
    static of(t) {
      if (t.length == 0) throw RangeError(`A document must have at least one line`)
      return t.length == 1 && !t[0] ? e.empty : t.length <= 32 ? new m(t) : h.from(m.split(t, []))
    }
  },
  m = class e extends p {
    constructor(e, t = g(e)) {
      super(), this.text = e, this.length = t
    }
    get lines() {
      return this.text.length
    }
    get children() {
      return null
    }
    lineInner(e, t, n, r) {
      for (let i = 0;; i++) {
        let a = this.text[i], o = r + a.length
        if ((t ? n : o) >= e) return new re(r, o, n, a)
        r = o + 1, n++
      }
    }
    decompose(t, n, r, i) {
      let a = t <= 0 && n >= this.length ? this : new e(v(this.text, t, n), Math.min(n, this.length) - Math.max(0, t))
      if (i & 1) {
        let t = r.pop(), n = _(a.text, t.text.slice(), 0, a.length)
        if (n.length <= 32) r.push(new e(n, t.length + a.length))
        else {
          let t = n.length >> 1
          r.push(new e(n.slice(0, t)), new e(n.slice(t)))
        }
      } else r.push(a)
    }
    replace(t, n, r) {
      if (!(r instanceof e)) return super.replace(t, n, r)
      ;[t, n] = y(this, t, n)
      let i = _(this.text, _(r.text, v(this.text, 0, t)), n), a = this.length + r.length - (n - t)
      return i.length <= 32 ? new e(i, a) : h.from(e.split(i, []), a)
    }
    sliceString(
      e,
      t = this.length,
      n = `
`,
    ) {
      ;[e, t] = y(this, e, t)
      let r = ``
      for (let i = 0, a = 0; i <= t && a < this.text.length; a++) {
        let o = this.text[a], s = i + o.length
        i > e && a && (r += n), e < s && t > i && (r += o.slice(Math.max(0, e - i), t - i)), i = s + 1
      }
      return r
    }
    flatten(e) {
      for (let t of this.text) e.push(t)
    }
    scanIdentical() {
      return 0
    }
    static split(t, n) {
      let r = [], i = -1
      for (let a of t) r.push(a), i += a.length + 1, r.length == 32 && (n.push(new e(r, i)), r = [], i = -1)
      return i > -1 && n.push(new e(r, i)), n
    }
  },
  h = class e extends p {
    constructor(e, t) {
      super(), this.children = e, this.length = t, this.lines = 0
      for (let t of e) this.lines += t.lines
    }
    lineInner(e, t, n, r) {
      for (let i = 0;; i++) {
        let a = this.children[i], o = r + a.length, s = n + a.lines - 1
        if ((t ? s : o) >= e) return a.lineInner(e, t, n, r)
        r = o + 1, n = s + 1
      }
    }
    decompose(e, t, n, r) {
      for (let i = 0, a = 0; a <= t && i < this.children.length; i++) {
        let o = this.children[i], s = a + o.length
        if (e <= s && t >= a) {
          let i = r & (a <= e | (s >= t ? 2 : 0))
          a >= e && s <= t && !i ? n.push(o) : o.decompose(e - a, t - a, n, i)
        }
        a = s + 1
      }
    }
    replace(t, n, r) {
      if ([t, n] = y(this, t, n), r.lines < this.lines) {
        for (let i = 0, a = 0; i < this.children.length; i++) {
          let o = this.children[i], s = a + o.length
          if (t >= a && n <= s) {
            let c = o.replace(t - a, n - a, r), l = this.lines - o.lines + c.lines
            if (c.lines < l >> 4 && c.lines > l >> 6) {
              let a = this.children.slice()
              return a[i] = c, new e(a, this.length - (n - t) + r.length)
            }
            return super.replace(a, s, c)
          }
          a = s + 1
        }
      }
      return super.replace(t, n, r)
    }
    sliceString(
      e,
      t = this.length,
      n = `
`,
    ) {
      ;[e, t] = y(this, e, t)
      let r = ``
      for (let i = 0, a = 0; i < this.children.length && a <= t; i++) {
        let o = this.children[i], s = a + o.length
        a > e && i && (r += n), e < s && t > a && (r += o.sliceString(e - a, t - a, n)), a = s + 1
      }
      return r
    }
    flatten(e) {
      for (let t of this.children) t.flatten(e)
    }
    scanIdentical(t, n) {
      if (!(t instanceof e)) return 0
      let r = 0, [i, a, o, s] = n > 0 ? [0, 0, this.children.length, t.children.length] : [this.children.length - 1, t.children.length - 1, -1, -1]
      for (;; i += n, a += n) {
        if (i == o || a == s) return r
        let e = this.children[i], c = t.children[a]
        if (e != c) return r + e.scanIdentical(c, n)
        r += e.length + 1
      }
    }
    static from(t, n = t.reduce((e, t) => e + t.length + 1, -1)) {
      let r = 0
      for (let e of t) r += e.lines
      if (r < 32) {
        let e = []
        for (let n of t) n.flatten(e)
        return new m(e, n)
      }
      let i = Math.max(32, r >> 5), a = i << 1, o = i >> 1, s = [], c = 0, l = -1, u = []
      function d(t) {
        let n
        if (t.lines > a && t instanceof e) { for (let e of t.children) d(e) }
        else {t.lines > o && (c > o || !c)
            ? (f(), s.push(t))
            : t instanceof m && c && (n = u[u.length - 1]) instanceof m && t.lines + n.lines <= 32
            ? (c += t.lines, l += t.length + 1, u[u.length - 1] = new m(n.text.concat(t.text), n.length + 1 + t.length))
            : (c + t.lines > i && f(), c += t.lines, l += t.length + 1, u.push(t))}
      }
      function f() {
        c != 0 && (s.push(u.length == 1 ? u[0] : e.from(u, l)), l = -1, c = u.length = 0)
      }
      for (let e of t) d(e)
      return f(), s.length == 1 ? s[0] : new e(s, n)
    }
  }
p.empty = new m([``], 0)
function g(e) {
  let t = -1
  for (let n of e) t += n.length + 1
  return t
}
function _(e, t, n = 0, r = 1e9) {
  for (let i = 0, a = 0, o = !0; a < e.length && i <= r; a++) {
    let s = e[a], c = i + s.length
    c >= n && (c > r && (s = s.slice(0, r - i)), i < n && (s = s.slice(n - i)), o ? (t[t.length - 1] += s, o = !1) : t.push(s)), i = c + 1
  }
  return t
}
function v(e, t, n) {
  return _(e, [``], t, n)
}
var ee = class {
    constructor(e, t = 1) {
      this.dir = t,
        this.done = !1,
        this.lineBreak = !1,
        this.value = ``,
        this.nodes = [e],
        this.offsets = [t > 0 ? 1 : (e instanceof m ? e.text.length : e.children.length) << 1]
    }
    nextInner(e, t) {
      for (this.done = this.lineBreak = !1;;) {
        let n = this.nodes.length - 1, r = this.nodes[n], i = this.offsets[n], a = i >> 1, o = r instanceof m ? r.text.length : r.children.length
        if (a == (t > 0 ? o : 0)) {
          if (n == 0) return this.done = !0, this.value = ``, this
          t > 0 && this.offsets[n - 1]++, this.nodes.pop(), this.offsets.pop()
        } else if ((i & 1) == (t > 0 ? 0 : 1)) {
          if (this.offsets[n] += t, e == 0) {
            return this.lineBreak = !0,
              this.value = `
`,
              this
          }
          e--
        } else if (r instanceof m) {
          let i = r.text[a + (t < 0 ? -1 : 0)]
          if (this.offsets[n] += t, i.length > Math.max(0, e)) return this.value = e == 0 ? i : t > 0 ? i.slice(e) : i.slice(0, i.length - e), this
          e -= i.length
        } else {
          let i = r.children[a + (t < 0 ? -1 : 0)]
          e > i.length
            ? (e -= i.length, this.offsets[n] += t)
            : (t < 0 && this.offsets[n]--, this.nodes.push(i), this.offsets.push(t > 0 ? 1 : (i instanceof m ? i.text.length : i.children.length) << 1))
        }
      }
    }
    next(e = 0) {
      return e < 0 && (this.nextInner(-e, -this.dir), e = this.value.length), this.nextInner(e, this.dir)
    }
  },
  te = class {
    constructor(e, t, n) {
      this.value = ``,
        this.done = !1,
        this.cursor = new ee(e, t > n ? -1 : 1),
        this.pos = t > n ? e.length : 0,
        this.from = Math.min(t, n),
        this.to = Math.max(t, n)
    }
    nextInner(e, t) {
      if (t < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = ``, this.done = !0, this
      e += Math.max(0, t < 0 ? this.pos - this.to : this.from - this.pos)
      let n = t < 0 ? this.pos - this.from : this.to - this.pos
      e > n && (e = n), n -= e
      let { value: r } = this.cursor.next(e)
      return this.pos += (r.length + e) * t, this.value = r.length <= n ? r : t < 0 ? r.slice(r.length - n) : r.slice(0, n), this.done = !this.value, this
    }
    next(e = 0) {
      return e < 0 ? e = Math.max(e, this.from - this.pos) : e > 0 && (e = Math.min(e, this.to - this.pos)), this.nextInner(e, this.cursor.dir)
    }
    get lineBreak() {
      return this.cursor.lineBreak && this.value != ``
    }
  },
  ne = class {
    constructor(e) {
      this.inner = e, this.afterBreak = !0, this.value = ``, this.done = !1
    }
    next(e = 0) {
      let { done: t, lineBreak: n, value: r } = this.inner.next(e)
      return t && this.afterBreak
        ? (this.value = ``, this.afterBreak = !1)
        : t
        ? (this.done = !0, this.value = ``)
        : n
        ? this.afterBreak ? this.value = `` : (this.afterBreak = !0, this.next())
        : (this.value = r, this.afterBreak = !1),
        this
    }
    get lineBreak() {
      return !1
    }
  }
typeof Symbol < `u` && (p.prototype[Symbol.iterator] = function () {
  return this.iter()
},
  ee.prototype[Symbol.iterator] = te.prototype[Symbol.iterator] = ne.prototype[Symbol.iterator] = function () {
    return this
  })
var re = class {
  constructor(e, t, n, r) {
    this.from = e, this.to = t, this.number = n, this.text = r
  }
  get length() {
    return this.to - this.from
  }
}
function y(e, t, n) {
  return t = Math.max(0, Math.min(e.length, t)), [t, Math.max(t, Math.min(e.length, n))]
}
function b(e, t, n = !0, r = !0) {
  return o(e, t, n, r)
}
function x(e) {
  return e >= 56320 && e < 57344
}
function ie(e) {
  return e >= 55296 && e < 56320
}
function ae(e, t) {
  let n = e.charCodeAt(t)
  if (!ie(n) || t + 1 == e.length) return n
  let r = e.charCodeAt(t + 1)
  return x(r) ? (n - 55296 << 10) + (r - 56320) + 65536 : n
}
function oe(e) {
  return e <= 65535 ? String.fromCharCode(e) : (e -= 65536, String.fromCharCode((e >> 10) + 55296, (e & 1023) + 56320))
}
function se(e) {
  return e < 65536 ? 1 : 2
}
var ce = /\r\n?|\n/,
  S = (function (e) {
    return e[e.Simple = 0] = `Simple`, e[e.TrackDel = 1] = `TrackDel`, e[e.TrackBefore = 2] = `TrackBefore`, e[e.TrackAfter = 3] = `TrackAfter`, e
  })(S ||= {}),
  le = class e {
    constructor(e) {
      this.sections = e
    }
    get length() {
      let e = 0
      for (let t = 0; t < this.sections.length; t += 2) e += this.sections[t]
      return e
    }
    get newLength() {
      let e = 0
      for (let t = 0; t < this.sections.length; t += 2) {
        let n = this.sections[t + 1]
        e += n < 0 ? this.sections[t] : n
      }
      return e
    }
    get empty() {
      return this.sections.length == 0 || this.sections.length == 2 && this.sections[1] < 0
    }
    iterGaps(e) {
      for (let t = 0, n = 0, r = 0; t < this.sections.length;) {
        let i = this.sections[t++], a = this.sections[t++]
        a < 0 ? (e(n, r, i), r += i) : r += a, n += i
      }
    }
    iterChangedRanges(e, t = !1) {
      E(this, e, t)
    }
    get invertedDesc() {
      let t = []
      for (let e = 0; e < this.sections.length;) {
        let n = this.sections[e++], r = this.sections[e++]
        r < 0 ? t.push(n, r) : t.push(r, n)
      }
      return new e(t)
    }
    composeDesc(e) {
      return this.empty ? e : e.empty ? this : O(this, e)
    }
    mapDesc(e, t = !1) {
      return e.empty ? this : D(this, e, t)
    }
    mapPos(e, t = -1, n = S.Simple) {
      let r = 0, i = 0
      for (let a = 0; a < this.sections.length;) {
        let o = this.sections[a++], s = this.sections[a++], c = r + o
        if (s < 0) {
          if (c > e) return i + (e - r)
          i += o
        } else {
          if (n != S.Simple && c >= e && (n == S.TrackDel && r < e && c > e || n == S.TrackBefore && r < e || n == S.TrackAfter && c > e)) return null
          if (c > e || c == e && t < 0 && !o) return e == r || t < 0 ? i : i + s
          i += s
        }
        r = c
      }
      if (e > r) throw RangeError(`Position ${e} is out of range for changeset of length ${r}`)
      return i
    }
    touchesRange(e, t = e) {
      for (let n = 0, r = 0; n < this.sections.length && r <= t;) {
        let i = this.sections[n++], a = this.sections[n++], o = r + i
        if (a >= 0 && r <= t && o >= e) return r < e && o > t ? `cover` : !0
        r = o
      }
      return !1
    }
    toString() {
      let e = ``
      for (let t = 0; t < this.sections.length;) {
        let n = this.sections[t++], r = this.sections[t++]
        e += (e ? ` ` : ``) + n + (r >= 0 ? `:` + r : ``)
      }
      return e
    }
    toJSON() {
      return this.sections
    }
    static fromJSON(t) {
      if (!Array.isArray(t) || t.length % 2 || t.some((e) => typeof e != `number`)) throw RangeError(`Invalid JSON representation of ChangeDesc`)
      return new e(t)
    }
    static create(t) {
      return new e(t)
    }
  },
  C = class e extends le {
    constructor(e, t) {
      super(e), this.inserted = t
    }
    apply(e) {
      if (this.length != e.length) throw RangeError(`Applying change set to a document with the wrong length`)
      return E(this, (t, n, r, i, a) => e = e.replace(r, r + (n - t), a), !1), e
    }
    mapDesc(e, t = !1) {
      return D(this, e, t, !0)
    }
    invert(t) {
      let n = this.sections.slice(), r = []
      for (let e = 0, i = 0; e < n.length; e += 2) {
        let a = n[e], o = n[e + 1]
        if (o >= 0) {
          n[e] = o, n[e + 1] = a
          let s = e >> 1
          for (; r.length < s;) r.push(p.empty)
          r.push(a ? t.slice(i, i + a) : p.empty)
        }
        i += a
      }
      return new e(n, r)
    }
    compose(e) {
      return this.empty ? e : e.empty ? this : O(this, e, !0)
    }
    map(e, t = !1) {
      return e.empty ? this : D(this, e, t, !0)
    }
    iterChanges(e, t = !1) {
      E(this, e, t)
    }
    get desc() {
      return le.create(this.sections)
    }
    filter(t) {
      let n = [], r = [], i = [], a = new k(this)
      done: for (let e = 0, o = 0;;) {
        let s = e == t.length ? 1e9 : t[e++]
        for (; o < s || o == s && a.len == 0;) {
          if (a.done) break done
          let e = Math.min(a.len, s - o)
          w(i, e, -1)
          let t = a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0
          w(n, e, t), t > 0 && T(r, n, a.text), a.forward(e), o += e
        }
        let c = t[e++]
        for (; o < c;) {
          if (a.done) break done
          let e = Math.min(a.len, c - o)
          w(n, e, -1), w(i, e, a.ins == -1 ? -1 : a.off == 0 ? a.ins : 0), a.forward(e), o += e
        }
      }
      return { changes: new e(n, r), filtered: le.create(i) }
    }
    toJSON() {
      let e = []
      for (let t = 0; t < this.sections.length; t += 2) {
        let n = this.sections[t], r = this.sections[t + 1]
        r < 0 ? e.push(n) : r == 0 ? e.push([n]) : e.push([n].concat(this.inserted[t >> 1].toJSON()))
      }
      return e
    }
    static of(t, n, r) {
      let i = [], a = [], o = 0, s = null
      function c(t = !1) {
        if (!t && !i.length) return
        o < n && w(i, n - o, -1)
        let r = new e(i, a)
        s = s ? s.compose(r.map(s)) : r, i = [], a = [], o = 0
      }
      function l(t) {
        if (Array.isArray(t)) { for (let e of t) l(e) }
        else if (t instanceof e) {
          if (t.length != n) throw RangeError(`Mismatched change set length (got ${t.length}, expected ${n})`)
          c(), s = s ? s.compose(t.map(s)) : t
        } else {
          let { from: e, to: s = e, insert: l } = t
          if (e > s || e < 0 || s > n) throw RangeError(`Invalid change range ${e} to ${s} (in doc of length ${n})`)
          let u = l ? typeof l == `string` ? p.of(l.split(r || ce)) : l : p.empty, d = u.length
          if (e == s && d == 0) return
          e < o && c(), e > o && w(i, e - o, -1), w(i, s - e, d), T(a, i, u), o = s
        }
      }
      return l(t), c(!s), s
    }
    static empty(t) {
      return new e(t ? [t, -1] : [], [])
    }
    static fromJSON(t) {
      if (!Array.isArray(t)) throw RangeError(`Invalid JSON representation of ChangeSet`)
      let n = [], r = []
      for (let e = 0; e < t.length; e++) {
        let i = t[e]
        if (typeof i == `number`) n.push(i, -1)
        else if (!Array.isArray(i) || typeof i[0] != `number` || i.some((e, t) => t && typeof e != `string`)) {
          throw RangeError(`Invalid JSON representation of ChangeSet`)
        } else if (i.length == 1) n.push(i[0], 0)
        else {
          for (; r.length < e;) r.push(p.empty)
          r[e] = p.of(i.slice(1)), n.push(i[0], r[e].length)
        }
      }
      return new e(n, r)
    }
    static createSet(t, n) {
      return new e(t, n)
    }
  }
function w(e, t, n, r = !1) {
  if (t == 0 && n <= 0) return
  let i = e.length - 2
  i >= 0 && n <= 0 && n == e[i + 1] ? e[i] += t : i >= 0 && t == 0 && e[i] == 0 ? e[i + 1] += n : r ? (e[i] += t, e[i + 1] += n) : e.push(t, n)
}
function T(e, t, n) {
  if (n.length == 0) return
  let r = t.length - 2 >> 1
  if (r < e.length) e[e.length - 1] = e[e.length - 1].append(n)
  else {
    for (; e.length < r;) e.push(p.empty)
    e.push(n)
  }
}
function E(e, t, n) {
  let r = e.inserted
  for (let i = 0, a = 0, o = 0; o < e.sections.length;) {
    let s = e.sections[o++], c = e.sections[o++]
    if (c < 0) i += s, a += s
    else {
      let l = i, u = a, d = p.empty
      for (; l += s, u += c, c && r && (d = d.append(r[o - 2 >> 1])), !(n || o == e.sections.length || e.sections[o + 1] < 0);) {
        s = e.sections[o++], c = e.sections[o++]
      }
      t(i, l, a, u, d), i = l, a = u
    }
  }
}
function D(e, t, n, r = !1) {
  let i = [], a = r ? [] : null, o = new k(e), s = new k(t)
  for (let e = -1;;) {
    if (o.done && s.len || s.done && o.len) throw Error(`Mismatched change set lengths`)
    else if (o.ins == -1 && s.ins == -1) {
      let e = Math.min(o.len, s.len)
      w(i, e, -1), o.forward(e), s.forward(e)
    } else if (s.ins >= 0 && (o.ins < 0 || e == o.i || o.off == 0 && (s.len < o.len || s.len == o.len && !n))) {
      let t = s.len
      for (w(i, s.ins, -1); t;) {
        let n = Math.min(o.len, t)
        o.ins >= 0 && e < o.i && o.len <= n && (w(i, 0, o.ins), a && T(a, i, o.text), e = o.i), o.forward(n), t -= n
      }
      s.next()
    } else if (o.ins >= 0) {
      let t = 0, n = o.len
      for (; n;) {
        if (s.ins == -1) {
          let e = Math.min(n, s.len)
          t += e, n -= e, s.forward(e)
        } else if (s.ins == 0 && s.len < n) n -= s.len, s.next()
        else break
      }
      w(i, t, e < o.i ? o.ins : 0), a && e < o.i && T(a, i, o.text), e = o.i, o.forward(o.len - n)
    } else if (o.done && s.done) return a ? C.createSet(i, a) : le.create(i)
    else throw Error(`Mismatched change set lengths`)
  }
}
function O(e, t, n = !1) {
  let r = [], i = n ? [] : null, a = new k(e), o = new k(t)
  for (let e = !1;;) {
    if (a.done && o.done) return i ? C.createSet(r, i) : le.create(r)
    else if (a.ins == 0) w(r, a.len, 0, e), a.next()
    else if (o.len == 0 && !o.done) w(r, 0, o.ins, e), i && T(i, r, o.text), o.next()
    else if (a.done || o.done) throw Error(`Mismatched change set lengths`)
    else {
      let t = Math.min(a.len2, o.len), n = r.length
      if (a.ins == -1) {
        let n = o.ins == -1 ? -1 : o.off ? 0 : o.ins
        w(r, t, n, e), i && n && T(i, r, o.text)
      } else {o.ins == -1
          ? (w(r, a.off ? 0 : a.len, t, e), i && T(i, r, a.textBit(t)))
          : (w(r, a.off ? 0 : a.len, o.off ? 0 : o.ins, e), i && !o.off && T(i, r, o.text))}
      e = (a.ins > t || o.ins >= 0 && o.len > t) && (e || r.length > n), a.forward2(t), o.forward(t)
    }
  }
}
var k = class {
    constructor(e) {
      this.set = e, this.i = 0, this.next()
    }
    next() {
      let { sections: e } = this.set
      this.i < e.length ? (this.len = e[this.i++], this.ins = e[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
    }
    get done() {
      return this.ins == -2
    }
    get len2() {
      return this.ins < 0 ? this.len : this.ins
    }
    get text() {
      let { inserted: e } = this.set, t = this.i - 2 >> 1
      return t >= e.length ? p.empty : e[t]
    }
    textBit(e) {
      let { inserted: t } = this.set, n = this.i - 2 >> 1
      return n >= t.length && !e ? p.empty : t[n].slice(this.off, e == null ? void 0 : this.off + e)
    }
    forward(e) {
      e == this.len ? this.next() : (this.len -= e, this.off += e)
    }
    forward2(e) {
      this.ins == -1 ? this.forward(e) : e == this.ins ? this.next() : (this.ins -= e, this.off += e)
    }
  },
  ue = class e {
    constructor(e, t, n, r) {
      this.from = e, this.to = t, this.flags = n, this.goalColumn = r
    }
    get anchor() {
      return this.flags & 32 ? this.to : this.from
    }
    get head() {
      return this.flags & 32 ? this.from : this.to
    }
    get empty() {
      return this.from == this.to
    }
    get assoc() {
      return this.flags & 8 ? -1 : this.flags & 16 ? 1 : 0
    }
    get undirectional() {
      return (this.flags & 64) > 0
    }
    get bidiLevel() {
      let e = this.flags & 7
      return e == 7 ? null : e
    }
    map(t, n = -1) {
      let r, i
      return this.empty ? r = i = t.mapPos(this.from, n) : (r = t.mapPos(this.from, 1), i = t.mapPos(this.to, -1)),
        r == this.from && i == this.to ? this : new e(r, i, this.flags, this.goalColumn)
    }
    extend(e, t = e, n = 0) {
      if (e <= this.anchor && t >= this.anchor) return A.range(e, t, void 0, void 0, n)
      let r = Math.abs(e - this.anchor) > Math.abs(t - this.anchor) ? e : t
      return A.range(this.anchor, r, void 0, void 0, n)
    }
    eq(e, t = !1) {
      return this.anchor == e.anchor && this.head == e.head && this.goalColumn == e.goalColumn && (!t || !this.empty || this.assoc == e.assoc)
    }
    toJSON() {
      return { anchor: this.anchor, head: this.head }
    }
    static fromJSON(e) {
      if (!e || typeof e.anchor != `number` || typeof e.head != `number`) throw RangeError(`Invalid JSON representation for SelectionRange`)
      return A.range(e.anchor, e.head)
    }
    static create(t, n, r, i) {
      return new e(t, n, r, i)
    }
  },
  A = class e {
    constructor(e, t) {
      this.ranges = e, this.mainIndex = t
    }
    map(t, n = -1) {
      return t.empty ? this : e.create(this.ranges.map((e) => e.map(t, n)), this.mainIndex)
    }
    eq(e, t = !1) {
      if (this.ranges.length != e.ranges.length || this.mainIndex != e.mainIndex) return !1
      for (let n = 0; n < this.ranges.length; n++) if (!this.ranges[n].eq(e.ranges[n], t)) return !1
      return !0
    }
    get main() {
      return this.ranges[this.mainIndex]
    }
    asSingle() {
      return this.ranges.length == 1 ? this : new e([this.main], 0)
    }
    addRange(t, n = !0) {
      return e.create([t].concat(this.ranges), n ? 0 : this.mainIndex + 1)
    }
    replaceRange(t, n = this.mainIndex) {
      let r = this.ranges.slice()
      return r[n] = t, e.create(r, this.mainIndex)
    }
    toJSON() {
      return { ranges: this.ranges.map((e) => e.toJSON()), main: this.mainIndex }
    }
    static fromJSON(t) {
      if (!t || !Array.isArray(t.ranges) || typeof t.main != `number` || t.main >= t.ranges.length) {
        throw RangeError(`Invalid JSON representation for EditorSelection`)
      }
      return new e(t.ranges.map((e) => ue.fromJSON(e)), t.main)
    }
    static single(t, n = t) {
      return new e([e.range(t, n)], 0)
    }
    static create(t, n = 0) {
      if (t.length == 0) throw RangeError(`A selection needs at least one range`)
      for (let r = 0, i = 0; i < t.length; i++) {
        let a = t[i]
        if (a.empty ? a.from <= r : a.from < r) return e.normalized(t.slice(), n)
        r = a.to
      }
      return new e(t, n)
    }
    static cursor(e, t = 0, n, r) {
      return ue.create(e, e, (t == 0 ? 0 : t < 0 ? 8 : 16) | (n == null ? 7 : Math.min(6, n)), r)
    }
    static range(e, t, n, r, i) {
      let a = r == null ? 7 : Math.min(6, r)
      return !i && e != t && (i = t < e ? 1 : -1), i && (a |= i < 0 ? 8 : 16), t < e ? ue.create(t, e, a | 32, n) : ue.create(e, t, a, n)
    }
    static undirectionalRange(e, t) {
      return ue.create(e, t, 64, void 0)
    }
    static normalized(t, n = 0) {
      let r = t[n]
      t.sort((e, t) => e.from - t.from), n = t.indexOf(r)
      for (let r = 1; r < t.length; r++) {
        let i = t[r], a = t[r - 1]
        if (i.empty ? i.from <= a.to : i.from < a.to) {
          let o = a.from, s = Math.max(i.to, a.to)
          r <= n && n--, t.splice(--r, 2, i.anchor > i.head ? e.range(s, o) : e.range(o, s))
        }
      }
      return new e(t, n)
    }
  }
function de(e, t) {
  for (let n of e.ranges) if (n.to > t) throw RangeError(`Selection points outside of document`)
}
var fe = 0,
  j = class e {
    constructor(e, t, n, r, i) {
      this.combine = e,
        this.compareInput = t,
        this.compare = n,
        this.isStatic = r,
        this.id = fe++,
        this.default = e([]),
        this.extensions = typeof i == `function` ? i(this) : i
    }
    get reader() {
      return this
    }
    static define(t = {}) {
      return new e(t.combine || ((e) => e), t.compareInput || ((e, t) => e === t), t.compare || (t.combine ? (e, t) => e === t : pe), !!t.static, t.enables)
    }
    of(e) {
      return new me([], this, 0, e)
    }
    compute(e, t) {
      if (this.isStatic) throw Error(`Can't compute a static facet`)
      return new me(e, this, 1, t)
    }
    computeN(e, t) {
      if (this.isStatic) throw Error(`Can't compute a static facet`)
      return new me(e, this, 2, t)
    }
    from(e, t) {
      return t ||= (e) => e, this.compute([e], (n) => t(n.field(e)))
    }
  }
function pe(e, t) {
  return e == t || e.length == t.length && e.every((e, n) => e === t[n])
}
var me = class {
  constructor(e, t, n, r) {
    this.dependencies = e, this.facet = t, this.type = n, this.value = r, this.id = fe++
  }
  dynamicSlot(e) {
    let t = this.value, n = this.facet.compareInput, r = this.id, i = e[r] >> 1, a = this.type == 2, o = !1, s = !1, c = []
    for (let t of this.dependencies) t == `doc` ? o = !0 : t == `selection` ? s = !0 : (e[t.id] ?? 1) & 1 || c.push(e[t.id])
    return {
      create(e) {
        return e.values[i] = t(e), 1
      },
      update(e, r) {
        if (o && r.docChanged || s && (r.docChanged || r.selection) || ge(e, c)) {
          let r = t(e)
          if (a ? !he(r, e.values[i], n) : !n(r, e.values[i])) return e.values[i] = r, 1
        }
        return 0
      },
      reconfigure: (e, o) => {
        let s, c = o.config.address[r]
        if (c != null) {
          let r = Oe(o, c)
          if (
            this.dependencies.every((t) => t instanceof j ? o.facet(t) === e.facet(t) : t instanceof ye ? o.field(t, !1) == e.field(t, !1) : !0) ||
            (a ? he(s = t(e), r, n) : n(s = t(e), r))
          ) return e.values[i] = r, 0
        } else s = t(e)
        return e.values[i] = s, 1
      },
    }
  }
  get extension() {
    return this
  }
}
function he(e, t, n) {
  if (e.length != t.length) return !1
  for (let r = 0; r < e.length; r++) if (!n(e[r], t[r])) return !1
  return !0
}
function ge(e, t) {
  let n = !1
  for (let r of t) M(e, r) & 1 && (n = !0)
  return n
}
function _e(e, t, n) {
  let r = n.map((t) => e[t.id]), i = n.map((e) => e.type), a = r.filter((e) => !(e & 1)), o = e[t.id] >> 1
  function s(e) {
    let n = []
    for (let t = 0; t < r.length; t++) {
      let a = Oe(e, r[t])
      if (i[t] == 2) { for (let e of a) n.push(e) }
      else n.push(a)
    }
    return t.combine(n)
  }
  return {
    create(e) {
      for (let t of r) M(e, t)
      return e.values[o] = s(e), 1
    },
    update(e, n) {
      if (!ge(e, a)) return 0
      let r = s(e)
      return t.compare(r, e.values[o]) ? 0 : (e.values[o] = r, 1)
    },
    reconfigure(e, i) {
      let a = ge(e, r), c = i.config.facets[t.id], l = i.facet(t)
      if (c && !a && pe(n, c)) return e.values[o] = l, 0
      let u = s(e)
      return t.compare(u, l) ? (e.values[o] = l, 0) : (e.values[o] = u, 1)
    },
  }
}
var ve = j.define({ static: !0 }),
  ye = class e {
    constructor(e, t, n, r, i) {
      this.id = e, this.createF = t, this.updateF = n, this.compareF = r, this.spec = i, this.provides = void 0
    }
    static define(t) {
      let n = new e(fe++, t.create, t.update, t.compare || ((e, t) => e === t), t)
      return t.provide && (n.provides = t.provide(n)), n
    }
    create(e) {
      return (e.facet(ve).find((e) => e.field == this)?.create || this.createF)(e)
    }
    slot(e) {
      let t = e[this.id] >> 1
      return {
        create: (e) => (e.values[t] = this.create(e), 1),
        update: (e, n) => {
          let r = e.values[t], i = this.updateF(r, n)
          return this.compareF(r, i) ? 0 : (e.values[t] = i, 1)
        },
        reconfigure: (e, n) => {
          let r = e.facet(ve), i = n.facet(ve), a
          return (a = r.find((e) => e.field == this)) && a != i.find((e) => e.field == this)
            ? (e.values[t] = a.create(e), 1)
            : n.config.address[this.id] == null
            ? (e.values[t] = this.create(e), 1)
            : (e.values[t] = n.field(this), 0)
        },
      }
    }
    init(e) {
      return [this, ve.of({ field: this, create: e })]
    }
    get extension() {
      return this
    }
  },
  be = { lowest: 4, low: 3, default: 2, high: 1, highest: 0 }
function xe(e) {
  return (t) => new Ce(t, e)
}
var Se = { highest: xe(be.highest), high: xe(be.high), default: xe(be.default), low: xe(be.low), lowest: xe(be.lowest) },
  Ce = class {
    constructor(e, t) {
      this.inner = e, this.prec = t
    }
    get extension() {
      return this
    }
  },
  we = class e {
    of(e) {
      return new Te(this, e)
    }
    reconfigure(t) {
      return e.reconfigure.of({ compartment: this, extension: t })
    }
    get(e) {
      return e.config.compartments.get(this)
    }
  },
  Te = class {
    constructor(e, t) {
      this.compartment = e, this.inner = t
    }
    get extension() {
      return this
    }
  },
  Ee = class e {
    constructor(e, t, n, r, i, a) {
      for (
        this.base = e, this.compartments = t, this.dynamicSlots = n, this.address = r, this.staticValues = i, this.facets = a, this.statusTemplate = [];
        this.statusTemplate.length < n.length;
      ) this.statusTemplate.push(0)
    }
    staticFacet(e) {
      let t = this.address[e.id]
      return t == null ? e.default : this.staticValues[t >> 1]
    }
    static resolve(t, n, r) {
      let i = [], a = Object.create(null), o = new Map()
      for (let e of De(t, n, o)) e instanceof ye ? i.push(e) : (a[e.facet.id] || (a[e.facet.id] = [])).push(e)
      let s = Object.create(null), c = [], l = []
      for (let e of i) s[e.id] = l.length << 1, l.push((t) => e.slot(t))
      let u = r?.config.facets
      for (let e in a) {
        let t = a[e], n = t[0].facet, i = u && u[e] || []
        if (t.every((e) => e.type == 0)) {
          if (s[n.id] = c.length << 1 | 1, pe(i, t)) c.push(r.facet(n))
          else {
            let e = n.combine(t.map((e) => e.value))
            c.push(r && n.compare(e, r.facet(n)) ? r.facet(n) : e)
          }
        } else {
          for (let e of t) e.type == 0 ? (s[e.id] = c.length << 1 | 1, c.push(e.value)) : (s[e.id] = l.length << 1, l.push((t) => e.dynamicSlot(t)))
          s[n.id] = l.length << 1, l.push((e) => _e(e, n, t))
        }
      }
      let d = l.map((e) => e(s))
      return new e(t, o, d, s, c, a)
    }
  }
function De(e, t, n) {
  let r = [[], [], [], [], []], i = new Map()
  function a(e, o) {
    let s = i.get(e)
    if (s != null) {
      if (s <= o) return
      let t = r[s].indexOf(e)
      t > -1 && r[s].splice(t, 1), e instanceof Te && n.delete(e.compartment)
    }
    if (i.set(e, o), Array.isArray(e)) { for (let t of e) a(t, o) }
    else if (e instanceof Te) {
      if (n.has(e.compartment)) throw RangeError(`Duplicate use of compartment in extensions`)
      let r = t.get(e.compartment) || e.inner
      n.set(e.compartment, r), a(r, o)
    } else if (e instanceof Ce) a(e.inner, e.prec)
    else if (e instanceof ye) r[o].push(e), e.provides && a(e.provides, o)
    else if (e instanceof me) r[o].push(e), e.facet.extensions && a(e.facet.extensions, be.default)
    else {
      let t = e.extension
      if (!t) throw Error(`Unrecognized extension value in extension set (${e}).`)
      if (t == e) {
        throw Error(
          `Unrecognized extension value in extension set (${e}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`,
        )
      }
      a(t, o)
    }
  }
  return a(e, be.default), r.reduce((e, t) => e.concat(t))
}
function M(e, t) {
  if (t & 1) return 2
  let n = t >> 1, r = e.status[n]
  if (r == 4) throw Error(`Cyclic dependency between fields and/or facets`)
  if (r & 2) return r
  e.status[n] = 4
  let i = e.computeSlot(e, e.config.dynamicSlots[n])
  return e.status[n] = 2 | i
}
function Oe(e, t) {
  return t & 1 ? e.config.staticValues[t >> 1] : e.values[t >> 1]
}
var ke = j.define(),
  Ae = j.define({ combine: (e) => e.some((e) => e), static: !0 }),
  je = j.define({ combine: (e) => e.length ? e[0] : void 0, static: !0 }),
  Me = j.define(),
  Ne = j.define(),
  N = j.define(),
  Pe = j.define({ combine: (e) => e.length ? e[0] : !1 }),
  Fe = class {
    constructor(e, t) {
      this.type = e, this.value = t
    }
    static define() {
      return new Ie()
    }
  },
  Ie = class {
    of(e) {
      return new Fe(this, e)
    }
  },
  Le = class {
    constructor(e) {
      this.map = e
    }
    of(e) {
      return new P(this, e)
    }
  },
  P = class e {
    constructor(e, t) {
      this.type = e, this.value = t
    }
    map(t) {
      let n = this.type.map(this.value, t)
      return n === void 0 ? void 0 : n == this.value ? this : new e(this.type, n)
    }
    is(e) {
      return this.type == e
    }
    static define(e = {}) {
      return new Le(e.map || ((e) => e))
    }
    static mapEffects(e, t) {
      if (!e.length) return e
      let n = []
      for (let r of e) {
        let e = r.map(t)
        e && n.push(e)
      }
      return n
    }
  }
P.reconfigure = P.define(), P.appendConfig = P.define()
var F = class e {
  constructor(t, n, r, i, a, o) {
    this.startState = t,
      this.changes = n,
      this.selection = r,
      this.effects = i,
      this.annotations = a,
      this.scrollIntoView = o,
      this._doc = null,
      this._state = null,
      r && de(r, n.newLength),
      a.some((t) => t.type == e.time) || (this.annotations = a.concat(e.time.of(Date.now())))
  }
  static create(t, n, r, i, a, o) {
    return new e(t, n, r, i, a, o)
  }
  get newDoc() {
    return this._doc ||= this.changes.apply(this.startState.doc)
  }
  get newSelection() {
    return this.selection || this.startState.selection.map(this.changes)
  }
  get state() {
    return this._state || this.startState.applyTransaction(this), this._state
  }
  annotation(e) {
    for (let t of this.annotations) if (t.type == e) return t.value
  }
  get docChanged() {
    return !this.changes.empty
  }
  get reconfigured() {
    return this.startState.config != this.state.config
  }
  isUserEvent(t) {
    let n = this.annotation(e.userEvent)
    return !!(n && (n == t || n.length > t.length && n.slice(0, t.length) == t && n[t.length] == `.`))
  }
}
F.time = Fe.define(), F.userEvent = Fe.define(), F.addToHistory = Fe.define(), F.remote = Fe.define()
function Re(e, t) {
  let n = []
  for (let r = 0, i = 0;;) {
    let a, o
    if (r < e.length && (i == t.length || t[i] >= e[r])) a = e[r++], o = e[r++]
    else if (i < t.length) a = t[i++], o = t[i++]
    else return n
    !n.length || n[n.length - 1] < a ? n.push(a, o) : n[n.length - 1] < o && (n[n.length - 1] = o)
  }
}
function ze(e, t, n) {
  let r, i, a
  return n
    ? (r = t.changes, i = C.empty(t.changes.length), a = e.changes.compose(t.changes))
    : (r = t.changes.map(e.changes), i = e.changes.mapDesc(t.changes, !0), a = e.changes.compose(r)),
    {
      changes: a,
      selection: t.selection ? t.selection.map(i) : e.selection?.map(r),
      effects: P.mapEffects(e.effects, r).concat(P.mapEffects(t.effects, i)),
      annotations: e.annotations.length ? e.annotations.concat(t.annotations) : t.annotations,
      scrollIntoView: e.scrollIntoView || t.scrollIntoView,
    }
}
function Be(e, t, n) {
  let r = t.selection, i = Ge(t.annotations)
  return t.userEvent && (i = i.concat(F.userEvent.of(t.userEvent))), {
    changes: t.changes instanceof C ? t.changes : C.of(t.changes || [], n, e.facet(je)),
    selection: r && (r instanceof A ? r : A.single(r.anchor, r.head)),
    effects: Ge(t.effects),
    annotations: i,
    scrollIntoView: !!t.scrollIntoView,
  }
}
function Ve(e, t, n) {
  let r = Be(e, t.length ? t[0] : {}, e.doc.length)
  t.length && t[0].filter === !1 && (n = !1)
  for (let i = 1; i < t.length; i++) {
    t[i].filter === !1 && (n = !1)
    let a = !!t[i].sequential
    r = ze(r, Be(e, t[i], a ? r.changes.newLength : e.doc.length), a)
  }
  let i = F.create(e, r.changes, r.selection, r.effects, r.annotations, r.scrollIntoView)
  return Ue(n ? He(i) : i)
}
function He(e) {
  let t = e.startState, n = !0
  for (let r of t.facet(Me)) {
    let t = r(e)
    if (t === !1) {
      n = !1
      break
    }
    Array.isArray(t) && (n = n === !0 ? t : Re(n, t))
  }
  if (n !== !0) {
    let r, i
    if (n === !1) i = e.changes.invertedDesc, r = C.empty(t.doc.length)
    else {
      let t = e.changes.filter(n)
      r = t.changes, i = t.filtered.mapDesc(t.changes).invertedDesc
    }
    e = F.create(t, r, e.selection && e.selection.map(i), P.mapEffects(e.effects, i), e.annotations, e.scrollIntoView)
  }
  let r = t.facet(Ne)
  for (let n = r.length - 1; n >= 0; n--) {
    let i = r[n](e)
    e = i instanceof F ? i : Array.isArray(i) && i.length == 1 && i[0] instanceof F ? i[0] : Ve(t, Ge(i), !1)
  }
  return e
}
function Ue(e) {
  let t = e.startState, n = t.facet(N), r = e
  for (let i = n.length - 1; i >= 0; i--) {
    let a = n[i](e)
    a && Object.keys(a).length && (r = ze(r, Be(t, a, e.changes.newLength), !0))
  }
  return r == e ? e : F.create(t, e.changes, e.selection, r.effects, r.annotations, r.scrollIntoView)
}
var We = []
function Ge(e) {
  return e == null ? We : Array.isArray(e) ? e : [e]
}
var I = (function (e) {
    return e[e.Word = 0] = `Word`, e[e.Space = 1] = `Space`, e[e.Other = 2] = `Other`, e
  })(I ||= {}),
  Ke = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/,
  qe
try {
  qe = RegExp(`[\\p{Alphabetic}\\p{Number}_]`, `u`)
} catch {}
function Je(e) {
  if (qe) return qe.test(e)
  for (let t = 0; t < e.length; t++) {
    let n = e[t]
    if (/\w/.test(n) || n > `` && (n.toUpperCase() != n.toLowerCase() || Ke.test(n))) return !0
  }
  return !1
}
function Ye(e) {
  return (t) => {
    if (!/\S/.test(t)) return I.Space
    if (Je(t)) return I.Word
    for (let n = 0; n < e.length; n++) if (t.indexOf(e[n]) > -1) return I.Word
    return I.Other
  }
}
var L = class e {
  constructor(e, t, n, r, i, a) {
    this.config = e, this.doc = t, this.selection = n, this.values = r, this.status = e.statusTemplate.slice(), this.computeSlot = i, a && (a._state = this)
    for (let e = 0; e < this.config.dynamicSlots.length; e++) M(this, e << 1)
    this.computeSlot = null
  }
  field(e, t = !0) {
    let n = this.config.address[e.id]
    if (n == null) { if (t) throw RangeError(`Field is not present in this state`) }
    else return M(this, n), Oe(this, n)
  }
  update(...e) {
    return Ve(this, e, !0)
  }
  applyTransaction(t) {
    let n = this.config, { base: r, compartments: i } = n
    for (let e of t.effects) {
      e.is(we.reconfigure)
        ? (n &&= (i = new Map(), n.compartments.forEach((e, t) => i.set(t, e)), null), i.set(e.value.compartment, e.value.extension))
        : e.is(P.reconfigure)
        ? (n = null, r = e.value)
        : e.is(P.appendConfig) && (n = null, r = Ge(r).concat(e.value))
    }
    let a
    n
      ? a = t.startState.values.slice()
      : (n = Ee.resolve(r, i, this), a = new e(n, this.doc, this.selection, n.dynamicSlots.map(() => null), (e, t) => t.reconfigure(e, this), null).values)
    let o = t.startState.facet(Ae) ? t.newSelection : t.newSelection.asSingle()
    new e(n, t.newDoc, o, a, (e, n) => n.update(e, t), t)
  }
  replaceSelection(e) {
    return typeof e == `string` && (e = this.toText(e)),
      this.changeByRange((t) => ({ changes: { from: t.from, to: t.to, insert: e }, range: A.cursor(t.from + e.length, -1) }))
  }
  changeByRange(e) {
    let t = this.selection, n = e(t.ranges[0]), r = this.changes(n.changes), i = [n.range], a = Ge(n.effects)
    for (let n = 1; n < t.ranges.length; n++) {
      let o = e(t.ranges[n]), s = this.changes(o.changes), c = s.map(r)
      for (let e = 0; e < n; e++) i[e] = i[e].map(c)
      let l = r.mapDesc(s, !0)
      i.push(o.range.map(l)), r = r.compose(c), a = P.mapEffects(a, c).concat(P.mapEffects(Ge(o.effects), l))
    }
    return { changes: r, selection: A.create(i, t.mainIndex), effects: a }
  }
  changes(t = []) {
    return t instanceof C ? t : C.of(t, this.doc.length, this.facet(e.lineSeparator))
  }
  toText(t) {
    return p.of(t.split(this.facet(e.lineSeparator) || ce))
  }
  sliceDoc(e = 0, t = this.doc.length) {
    return this.doc.sliceString(e, t, this.lineBreak)
  }
  facet(e) {
    let t = this.config.address[e.id]
    return t == null ? e.default : (M(this, t), Oe(this, t))
  }
  toJSON(e) {
    let t = { doc: this.sliceDoc(), selection: this.selection.toJSON() }
    if (e) {
      for (let n in e) {
        let r = e[n]
        r instanceof ye && this.config.address[r.id] != null && (t[n] = r.spec.toJSON(this.field(e[n]), this))
      }
    }
    return t
  }
  static fromJSON(t, n = {}, r) {
    if (!t || typeof t.doc != `string`) throw RangeError(`Invalid JSON representation for EditorState`)
    let i = []
    if (r) {
      for (let e in r) {
        if (Object.prototype.hasOwnProperty.call(t, e)) {
          let n = r[e], a = t[e]
          i.push(n.init((e) => n.spec.fromJSON(a, e)))
        }
      }
    }
    return e.create({ doc: t.doc, selection: A.fromJSON(t.selection), extensions: n.extensions ? i.concat([n.extensions]) : i })
  }
  static create(t = {}) {
    let n = Ee.resolve(t.extensions || [], new Map()),
      r = t.doc instanceof p ? t.doc : p.of((t.doc || ``).split(n.staticFacet(e.lineSeparator) || ce)),
      i = t.selection ? t.selection instanceof A ? t.selection : A.single(t.selection.anchor, t.selection.head) : A.single(0)
    return de(i, r.length), n.staticFacet(Ae) || (i = i.asSingle()), new e(n, r, i, n.dynamicSlots.map(() => null), (e, t) => t.create(e), null)
  }
  get tabSize() {
    return this.facet(e.tabSize)
  }
  get lineBreak() {
    return this.facet(e.lineSeparator) || `
`
  }
  get readOnly() {
    return this.facet(Pe)
  }
  phrase(t, ...n) {
    for (let n of this.facet(e.phrases)) {
      if (Object.prototype.hasOwnProperty.call(n, t)) {
        t = n[t]
        break
      }
    }
    return n.length && (t = t.replace(/\$(\$|\d*)/g, (e, t) => {
      if (t == `$`) return `$`
      let r = +(t || 1)
      return !r || r > n.length ? e : n[r - 1]
    })),
      t
  }
  languageDataAt(e, t, n = -1) {
    let r = []
    for (let i of this.facet(ke)) for (let a of i(this, t, n)) Object.prototype.hasOwnProperty.call(a, e) && r.push(a[e])
    return r
  }
  charCategorizer(e) {
    let t = this.languageDataAt(`wordChars`, e)
    return Ye(t.length ? t[0] : ``)
  }
  wordAt(e) {
    let { text: t, from: n, length: r } = this.doc.lineAt(e), i = this.charCategorizer(e), a = e - n, o = e - n
    for (; a > 0;) {
      let e = b(t, a, !1)
      if (i(t.slice(e, a)) != I.Word) break
      a = e
    }
    for (; o < r;) {
      let e = b(t, o)
      if (i(t.slice(o, e)) != I.Word) break
      o = e
    }
    return a == o ? null : A.range(a + n, o + n)
  }
}
L.allowMultipleSelections = Ae,
  L.tabSize = j.define({ combine: (e) => e.length ? e[0] : 4 }),
  L.lineSeparator = je,
  L.readOnly = Pe,
  L.phrases = j.define({
    compare(e, t) {
      let n = Object.keys(e), r = Object.keys(t)
      return n.length == r.length && n.every((n) => e[n] == t[n])
    },
  }),
  L.languageData = ke,
  L.changeFilter = Me,
  L.transactionFilter = Ne,
  L.transactionExtender = N,
  we.reconfigure = P.define()
function Xe(e, t, n = {}) {
  let r = {}
  for (let t of e) {
    for (let e of Object.keys(t)) {
      let i = t[e], a = r[e]
      if (a === void 0) r[e] = i
      else if (a !== i && i !== void 0) {
        if (Object.hasOwnProperty.call(n, e)) r[e] = n[e](a, i)
        else throw Error(`Config merge conflict for field ` + e)
      }
    }
  }
  for (let e in t) r[e] === void 0 && (r[e] = t[e])
  return r
}
var Ze = class {
  eq(e) {
    return this == e
  }
  range(e, t = e) {
    return $e.create(e, t, this)
  }
}
Ze.prototype.startSide = Ze.prototype.endSide = 0, Ze.prototype.point = !1, Ze.prototype.mapMode = S.TrackDel
function Qe(e, t) {
  return e == t || e.constructor == t.constructor && e.eq(t)
}
var $e = class e {
  constructor(e, t, n) {
    this.from = e, this.to = t, this.value = n
  }
  static create(t, n, r) {
    return new e(t, n, r)
  }
}
function et(e, t) {
  return e.from - t.from || e.value.startSide - t.value.startSide
}
var tt = class e {
    constructor(e, t, n, r) {
      this.from = e, this.to = t, this.value = n, this.maxPoint = r
    }
    get length() {
      return nt(this.to)
    }
    findIndex(e, t, n, r = 0) {
      let i = n ? this.to : this.from
      for (let a = r, o = i.length;;) {
        if (a == o) return a
        let r = a + o >> 1, s = i[r] - e || (n ? this.value[r].endSide : this.value[r].startSide) - t
        if (r == a) return s >= 0 ? a : o
        s >= 0 ? o = r : a = r + 1
      }
    }
    between(e, t, n, r) {
      for (let i = this.findIndex(t, -1e9, !0), a = this.findIndex(n, 1e9, !1, i); i < a; i++) {
        if (r(this.from[i] + e, this.to[i] + e, this.value[i]) === !1) return !1
      }
    }
    map(t, n, r, i, a) {
      let o = [], s = [], c = [], l = -1, u = -1
      iter: for (let e = 0; e < this.value.length; e++) {
        let d = this.value[e], f = this.from[e] + t, p = this.to[e] + t, m, h
        if (f == p) {
          let e = n.mapPos(f, d.startSide, d.mapMode)
          if (e == null || (m = h = e, d.startSide != d.endSide && (h = n.mapPos(f, d.endSide), h < m))) continue
        } else if (m = n.mapPos(f, d.startSide), h = n.mapPos(p, d.endSide), m > h || m == h && d.startSide > 0 && d.endSide <= 0) continue
        if (!((h - m || d.endSide - d.startSide) < 0)) {
          if (l < 0 && (l = m), d.point && (u = Math.max(u, h - m)), (m - r || d.startSide - i) >= 0) {
            o.push(d), s.push(m - l), c.push(h - l), r = h, i = d.endSide
          } else {
            if (m == h) {
              for (let e = o.length; e > 0; e--) {
                if ((m - (c[e - 1] + l) || d.startSide - o[e - 1].endSide) >= 0) {
                  o.splice(e, 0, d), s.splice(e, 0, m - l), c.splice(e, 0, h - l)
                  continue iter
                }
                if ((m - (s[e - 1] + l) || d.endSide - o[e - 1].startSide) > 0) {
                  break
                }
              }
            }
            a(m, h, d)
          }
        }
      }
      return { mapped: o.length ? new e(s, c, o, u) : null, pos: l }
    }
  },
  R = class e {
    constructor(e, t, n, r) {
      this.chunkPos = e, this.chunk = t, this.nextLayer = n, this.maxPoint = r
    }
    static create(t, n, r, i) {
      return new e(t, n, r, i)
    }
    get length() {
      let e = this.chunk.length - 1
      return e < 0 ? 0 : Math.max(this.chunkEnd(e), this.nextLayer.length)
    }
    get size() {
      if (this.isEmpty) return 0
      let e = this.nextLayer.size
      for (let t of this.chunk) e += t.value.length
      return e
    }
    chunkEnd(e) {
      return this.chunkPos[e] + this.chunk[e].length
    }
    update(t) {
      let { add: n = [], sort: r = !1, filterFrom: i = 0, filterTo: a = this.length } = t, o = t.filter
      if (n.length == 0 && !o) return this
      if (r && (n = n.slice().sort(et)), this.isEmpty) return n.length ? e.of(n) : this
      let s = new ot(this, null, -1).goto(0), c = 0, l = [], u = new it()
      for (; s.value || c < n.length;) {
        if (c < n.length && (s.from - n[c].from || s.startSide - n[c].value.startSide) >= 0) {
          let e = n[c++]
          u.addInner(e.from, e.to, e.value, !1) || l.push(e)
        } else {s.rangeIndex == 1 && s.chunkIndex < this.chunk.length && (c == n.length || this.chunkEnd(s.chunkIndex) < n[c].from) &&
              (!o || i > this.chunkEnd(s.chunkIndex) || a < this.chunkPos[s.chunkIndex]) && u.addChunk(this.chunkPos[s.chunkIndex], this.chunk[s.chunkIndex])
            ? s.nextChunk()
            : ((!o || i > s.to || a < s.from || o(s.from, s.to, s.value)) &&
              (u.addInner(s.from, s.to, s.value, !1) || l.push($e.create(s.from, s.to, s.value))),
              s.next())}
      }
      return u.finishInner(this.nextLayer.isEmpty && !l.length ? e.empty : this.nextLayer.update({ add: l, filter: o, filterFrom: i, filterTo: a }))
    }
    map(t) {
      if (t.empty || this.isEmpty) return this
      let n = [],
        r = [],
        i = -1,
        a,
        o = (e, t, n) => {
          a ||= new it(), a.addRange(e, t, n, !1)
        }
      for (let e = 0; e < this.chunk.length; e++) {
        let a = this.chunkPos[e], s = this.chunk[e], c = t.touchesRange(a, a + s.length)
        if (c === !1) i = Math.max(i, s.maxPoint), n.push(s), r.push(t.mapPos(a))
        else if (c === !0) {
          let [e, c] = n.length ? [nt(r) + nt(n).length, nt(nt(n).value).endSide] : [-1, -1], { mapped: l, pos: u } = s.map(a, t, e, c, o)
          l && (i = Math.max(i, l.maxPoint), n.push(l), r.push(u))
        }
      }
      let s = this.nextLayer.map(t)
      return a && (s = a.finishInner(s)), n.length == 0 ? s : new e(r, n, s || e.empty, i)
    }
    between(e, t, n) {
      if (!this.isEmpty) {
        for (let r = 0; r < this.chunk.length; r++) {
          let i = this.chunkPos[r], a = this.chunk[r]
          if (t >= i && e <= i + a.length && a.between(i, e - i, t - i, n) === !1) return
        }
        this.nextLayer.between(e, t, n)
      }
    }
    iter(e = 0) {
      return st.from([this]).goto(e)
    }
    get isEmpty() {
      return this.nextLayer == this
    }
    static iter(e, t = 0) {
      return st.from(e).goto(t)
    }
    static compare(e, t, n, r, i = -1) {
      let a = e.filter((e) => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i),
        o = t.filter((e) => e.maxPoint > 0 || !e.isEmpty && e.maxPoint >= i),
        s = at(a, o, n),
        c = new lt(a, s, i),
        l = new lt(o, s, i)
      n.iterGaps((e, t, n) => ut(c, e, l, t, n, r)), n.empty && n.length == 0 && ut(c, 0, l, 0, 0, r)
    }
    static eq(e, t, n = 0, r) {
      r ??= 1e9 - 1
      let i = e.filter((e) => !e.isEmpty && t.indexOf(e) < 0), a = t.filter((t) => !t.isEmpty && e.indexOf(t) < 0)
      if (i.length != a.length) return !1
      if (!i.length) return !0
      let o = at(i, a), s = new lt(i, o, 0).goto(n), c = new lt(a, o, 0).goto(n)
      for (;;) {
        if (s.to != c.to || !dt(s.active, c.active) || s.point && (!c.point || !Qe(s.point, c.point))) return !1
        if (s.to > r) return !0
        s.next(), c.next()
      }
    }
    static spans(e, t, n, r, i = -1) {
      let a = new lt(e, null, i).goto(t), o = t, s = a.openStart
      for (;;) {
        let e = Math.min(a.to, n)
        if (a.point) {
          let n = a.activeForPoint(a.to), i = a.pointFrom < t ? n.length + 1 : a.point.startSide < 0 ? n.length : Math.min(n.length, s)
          r.point(o, e, a.point, n, i, a.pointRank), s = Math.min(a.openEnd(e), n.length)
        } else e > o && (r.span(o, e, a.active, s), s = a.openEnd(e))
        if (a.to > n) return s + (a.point && a.to > n ? 1 : 0)
        o = a.to, a.next()
      }
    }
    static of(e, t = !1) {
      let n = new it()
      for (let r of e instanceof $e ? [e] : t ? rt(e) : e) n.add(r.from, r.to, r.value)
      return n.finish()
    }
    static join(t) {
      if (!t.length) return e.empty
      let n = nt(t)
      for (let r = t.length - 2; r >= 0; r--) {
        for (let i = t[r]; i != e.empty; i = i.nextLayer) n = new e(i.chunkPos, i.chunk, n, Math.max(i.maxPoint, n.maxPoint))
      }
      return n
    }
  }
R.empty = new R([], [], null, -1)
function nt(e) {
  return e[e.length - 1]
}
function rt(e) {
  if (e.length > 1) {
    for (let t = e[0], n = 1; n < e.length; n++) {
      let r = e[n]
      if (et(t, r) > 0) return e.slice().sort(et)
      t = r
    }
  }
  return e
}
R.empty.nextLayer = R.empty
var it = class e {
  finishChunk(e) {
    this.chunks.push(new tt(this.from, this.to, this.value, this.maxPoint)),
      this.chunkPos.push(this.chunkStart),
      this.chunkStart = -1,
      this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint),
      this.maxPoint = -1,
      e && (this.from = [], this.to = [], this.value = [])
  }
  constructor() {
    this.chunks = [],
      this.chunkPos = [],
      this.chunkStart = -1,
      this.last = null,
      this.lastFrom = -1e9,
      this.lastTo = -1e9,
      this.from = [],
      this.to = [],
      this.value = [],
      this.maxPoint = -1,
      this.setMaxPoint = -1,
      this.nextLayer = null
  }
  add(e, t, n) {
    this.addRange(e, t, n, !0)
  }
  addRange(t, n, r, i) {
    this.addInner(t, n, r, i) || (this.nextLayer ||= new e()).addRange(t, n, r, i)
  }
  addInner(e, t, n, r) {
    let i = e - this.lastTo || n.startSide - this.last.endSide
    if (r && i <= 0 && (e - this.lastFrom || n.startSide - this.last.startSide) < 0) {
      throw Error("Ranges must be added sorted by `from` position and `startSide`")
    }
    return i < 0
      ? !1
      : (this.from.length == 250 && this.finishChunk(!0),
        this.chunkStart < 0 && (this.chunkStart = e),
        this.from.push(e - this.chunkStart),
        this.to.push(t - this.chunkStart),
        this.last = n,
        this.lastFrom = e,
        this.lastTo = t,
        this.value.push(n),
        n.point && (this.maxPoint = Math.max(this.maxPoint, t - e)),
        !0)
  }
  addChunk(e, t) {
    if ((e - this.lastTo || t.value[0].startSide - this.last.endSide) < 0) return !1
    this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, t.maxPoint), this.chunks.push(t), this.chunkPos.push(e)
    let n = t.value.length - 1
    return this.last = t.value[n], this.lastFrom = t.from[n] + e, this.lastTo = t.to[n] + e, !0
  }
  finish() {
    return this.finishInner(R.empty)
  }
  finishInner(e) {
    if (this.from.length && this.finishChunk(!1), this.chunks.length == 0) return e
    let t = R.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(e) : e, this.setMaxPoint)
    return this.from = null, t
  }
}
function at(e, t, n) {
  let r = new Map()
  for (let t of e) for (let e = 0; e < t.chunk.length; e++) t.chunk[e].maxPoint <= 0 && r.set(t.chunk[e], t.chunkPos[e])
  let i = new Set()
  for (let e of t) {
    for (let t = 0; t < e.chunk.length; t++) {
      let a = r.get(e.chunk[t])
      a != null && (n ? n.mapPos(a) : a) == e.chunkPos[t] && !n?.touchesRange(a, a + e.chunk[t].length) && i.add(e.chunk[t])
    }
  }
  return i
}
var ot = class {
    constructor(e, t, n, r = 0) {
      this.layer = e, this.skip = t, this.minPoint = n, this.rank = r
    }
    get startSide() {
      return this.value ? this.value.startSide : 0
    }
    get endSide() {
      return this.value ? this.value.endSide : 0
    }
    goto(e, t = -1e9) {
      return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(e, t, !1), this
    }
    gotoInner(e, t, n) {
      for (; this.chunkIndex < this.layer.chunk.length;) {
        let t = this.layer.chunk[this.chunkIndex]
        if (!(this.skip && this.skip.has(t) || this.layer.chunkEnd(this.chunkIndex) < e || t.maxPoint < this.minPoint)) break
        this.chunkIndex++, n = !1
      }
      if (this.chunkIndex < this.layer.chunk.length) {
        let r = this.layer.chunk[this.chunkIndex].findIndex(e - this.layer.chunkPos[this.chunkIndex], t, !0)
        ;(!n || this.rangeIndex < r) && this.setRangeIndex(r)
      }
      this.next()
    }
    forward(e, t) {
      ;(this.to - e || this.endSide - t) < 0 && this.gotoInner(e, t, !0)
    }
    next() {
      for (;;) {
        if (this.chunkIndex == this.layer.chunk.length) {
          this.from = this.to = 1e9, this.value = null
          break
        } else {
          let e = this.layer.chunkPos[this.chunkIndex], t = this.layer.chunk[this.chunkIndex], n = e + t.from[this.rangeIndex]
          if (
            this.from = n,
              this.to = e + t.to[this.rangeIndex],
              this.value = t.value[this.rangeIndex],
              this.setRangeIndex(this.rangeIndex + 1),
              this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint
          ) break
        }
      }
    }
    setRangeIndex(e) {
      if (e == this.layer.chunk[this.chunkIndex].value.length) {
        if (this.chunkIndex++, this.skip) {
          for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++
        }
        this.rangeIndex = 0
      } else this.rangeIndex = e
    }
    nextChunk() {
      this.chunkIndex++, this.rangeIndex = 0, this.next()
    }
    compare(e) {
      return this.from - e.from || this.startSide - e.startSide || this.rank - e.rank || this.to - e.to || this.endSide - e.endSide
    }
  },
  st = class e {
    constructor(e) {
      this.heap = e
    }
    static from(t, n = null, r = -1) {
      let i = []
      for (let e = 0; e < t.length; e++) for (let a = t[e]; !a.isEmpty; a = a.nextLayer) a.maxPoint >= r && i.push(new ot(a, n, r, e))
      return i.length == 1 ? i[0] : new e(i)
    }
    get startSide() {
      return this.value ? this.value.startSide : 0
    }
    goto(e, t = -1e9) {
      for (let n of this.heap) n.goto(e, t)
      for (let e = this.heap.length >> 1; e >= 0; e--) ct(this.heap, e)
      return this.next(), this
    }
    forward(e, t) {
      for (let n of this.heap) n.forward(e, t)
      for (let e = this.heap.length >> 1; e >= 0; e--) ct(this.heap, e)
      ;(this.to - e || this.value.endSide - t) < 0 && this.next()
    }
    next() {
      if (this.heap.length == 0) this.from = this.to = 1e9, this.value = null, this.rank = -1
      else {
        let e = this.heap[0]
        this.from = e.from, this.to = e.to, this.value = e.value, this.rank = e.rank, e.value && e.next(), ct(this.heap, 0)
      }
    }
  }
function ct(e, t) {
  for (let n = e[t];;) {
    let r = (t << 1) + 1
    if (r >= e.length) break
    let i = e[r]
    if (r + 1 < e.length && i.compare(e[r + 1]) >= 0 && (i = e[r + 1], r++), n.compare(i) < 0) break
    e[r] = n, e[t] = i, t = r
  }
}
var lt = class {
  constructor(e, t, n) {
    this.minPoint = n,
      this.active = [],
      this.activeTo = [],
      this.activeRank = [],
      this.minActive = -1,
      this.point = null,
      this.pointFrom = 0,
      this.pointRank = 0,
      this.to = -1e9,
      this.endSide = 0,
      this.openStart = -1,
      this.cursor = st.from(e, t, n)
  }
  goto(e, t = -1e9) {
    return this.cursor.goto(e, t),
      this.active.length = this.activeTo.length = this.activeRank.length = 0,
      this.minActive = -1,
      this.to = e,
      this.endSide = t,
      this.openStart = -1,
      this.next(),
      this
  }
  forward(e, t) {
    for (; this.minActive > -1 && (this.activeTo[this.minActive] - e || this.active[this.minActive].endSide - t) < 0;) this.removeActive(this.minActive)
    this.cursor.forward(e, t)
  }
  removeActive(e) {
    ft(this.active, e), ft(this.activeTo, e), ft(this.activeRank, e), this.minActive = mt(this.active, this.activeTo)
  }
  addActive(e) {
    let t = 0, { value: n, to: r, rank: i } = this.cursor
    for (; t < this.activeRank.length && (i - this.activeRank[t] || r - this.activeTo[t]) > 0;) t++
    pt(this.active, t, n), pt(this.activeTo, t, r), pt(this.activeRank, t, i), e && pt(e, t, this.cursor.from), this.minActive = mt(this.active, this.activeTo)
  }
  next() {
    let e = this.to, t = this.point
    this.point = null
    let n = this.openStart < 0 ? [] : null
    for (;;) {
      let r = this.minActive
      if (r > -1 && (this.activeTo[r] - this.cursor.from || this.active[r].endSide - this.cursor.startSide) < 0) {
        if (this.activeTo[r] > e) {
          this.to = this.activeTo[r], this.endSide = this.active[r].endSide
          break
        }
        this.removeActive(r), n && ft(n, r)
      } else if (!this.cursor.value) {
        this.to = this.endSide = 1e9
        break
      } else if (this.cursor.from > e) {
        this.to = this.cursor.from, this.endSide = this.cursor.startSide
        break
      } else {
        let e = this.cursor.value
        if (!e.point) this.addActive(n), this.cursor.next()
        else if (t && this.cursor.to == this.to && this.cursor.from < this.cursor.to) this.cursor.next()
        else {
          this.point = e,
            this.pointFrom = this.cursor.from,
            this.pointRank = this.cursor.rank,
            this.to = this.cursor.to,
            this.endSide = e.endSide,
            this.cursor.next(),
            this.forward(this.to, this.endSide)
          break
        }
      }
    }
    if (n) {
      this.openStart = 0
      for (let t = n.length - 1; t >= 0 && n[t] < e; t--) this.openStart++
    }
  }
  activeForPoint(e) {
    if (!this.active.length) return this.active
    let t = []
    for (let n = this.active.length - 1; n >= 0 && !(this.activeRank[n] < this.pointRank); n--) {
      ;(this.activeTo[n] > e || this.activeTo[n] == e && this.active[n].endSide >= this.point.endSide) && t.push(this.active[n])
    }
    return t.reverse()
  }
  openEnd(e) {
    let t = 0
    for (let n = this.activeTo.length - 1; n >= 0 && this.activeTo[n] > e; n--) t++
    return t
  }
}
function ut(e, t, n, r, i, a) {
  e.goto(t), n.goto(r)
  let o = r + i, s = r, c = r - t, l = !!a.boundChange
  for (let t = !1;;) {
    let r = e.to + c - n.to, i = r || e.endSide - n.endSide, u = i < 0 ? e.to + c : n.to, d = Math.min(u, o)
    if (
      e.point || n.point
        ? (e.point && n.point && Qe(e.point, n.point) && dt(e.activeForPoint(e.to), n.activeForPoint(n.to)) || a.comparePoint(s, d, e.point, n.point), t = !1)
        : (t &&= (a.boundChange(s), !1),
          d > s && !dt(e.active, n.active) && a.compareRange(s, d, e.active, n.active),
          l && d < o && (r || e.openEnd(u) != n.openEnd(u)) && (t = !0)), u > o
    ) break
    s = u, i <= 0 && e.next(), i >= 0 && n.next()
  }
}
function dt(e, t) {
  if (e.length != t.length) return !1
  for (let n = 0; n < e.length; n++) if (e[n] != t[n] && !Qe(e[n], t[n])) return !1
  return !0
}
function ft(e, t) {
  for (let n = t, r = e.length - 1; n < r; n++) e[n] = e[n + 1]
  e.pop()
}
function pt(e, t, n) {
  for (let n = e.length - 1; n >= t; n--) e[n + 1] = e[n]
  e[t] = n
}
function mt(e, t) {
  let n = -1, r = 1e9
  for (let i = 0; i < t.length; i++) (t[i] - r || e[i].endSide - e[n].endSide) < 0 && (n = i, r = t[i])
  return n
}
function ht(e, t, n = e.length) {
  let r = 0
  for (let i = 0; i < n && i < e.length;) e.charCodeAt(i) == 9 ? (r += t - r % t, i++) : (r++, i = b(e, i))
  return r
}
function gt(e, t, n, r) {
  for (let r = 0, i = 0;;) {
    if (i >= t) return r
    if (r == e.length) break
    i += e.charCodeAt(r) == 9 ? n - i % n : 1, r = b(e, r)
  }
  return r === !0 ? -1 : e.length
}
var _t = `ͼ`,
  vt = typeof Symbol > `u` ? `__ͼ` : Symbol.for(_t),
  yt = typeof Symbol > `u` ? `__styleSet` + Math.floor(Math.random() * 1e8) : Symbol(`styleSet`),
  bt = typeof globalThis < `u` ? globalThis : typeof window < `u` ? window : {},
  xt = class {
    constructor(e, t) {
      this.rules = []
      let { finish: n } = t || {}
      function r(e, t, i, a) {
        let o = [], s = /^@(\w+)\b/.exec(e[0]), c = s && s[1] == `keyframes`
        if (s && t == null) return i.push(e[0] + `;`)
        for (let n in t) {
          let a = t[n]
          if (/&/.test(n)) r(n.split(/,\s*/).map((t) => e.map((e) => t.replace(/&/, e))).reduce((e, t) => e.concat(t)), a, i)
          else if (a && typeof a == `object`) {
            if (!s) throw RangeError(`The value of a property (` + n + `) should be a primitive value.`)
            r(St(n), a, o, c)
          } else a != null && (/^--/.test(n) || (n = n.replace(/_.*/, ``).replace(/[A-Z]/g, (e) => `-` + e.toLowerCase())), o.push(n + `: ` + a + `;`))
        }
        ;(o.length || c) && i.push((n && !s && !a ? e.map(n) : e).join(`, `) + ` {` + o.join(` `) + `}`)
      }
      for (let t in e) r(St(t), e[t], this.rules)
    }
    getRules() {
      return this.rules.join(`
`)
    }
    static newName() {
      let e = bt[vt] || 1
      return bt[vt] = e + 1, _t + e.toString(36)
    }
    static mount(e, t, n) {
      let r = e[yt], i = n && n.nonce
      r ? i && r.setNonce(i) : r = new wt(e, i), r.mount(Array.isArray(t) ? t : [t], e)
    }
  }
function St(e) {
  if (/^@/.test(e)) return [e]
  let t = [], n = 0, r = null, i = 0, a = 0
  for (let o = 0; o < e.length; o++) {
    let s = e[o]
    s == `\\`
      ? o++
      : s == `"` || s == `'`
      ? s == r ? r = !1 : r ||= s
      : (s == `[` || s == `(`) && !r
      ? n++
      : (s == `]` || s == `)`) && !r
      ? n--
      : s == `,` && !n && !r && (t.push(e.slice(a, i)), a = o + 1), /\S/.test(s) ? i = o + 1 : o == a && a++
  }
  return t.push(e.slice(a, i)), t
}
for (
  var Ct = new Map(),
    wt = class {
      constructor(e, t) {
        let n = e.ownerDocument || e, r = n.defaultView
        if (!e.head && e.adoptedStyleSheets && r.CSSStyleSheet) {
          let t = Ct.get(n)
          if (t) return e[yt] = t
          this.sheet = new r.CSSStyleSheet(), Ct.set(n, this)
        } else this.styleTag = n.createElement(`style`), t && this.styleTag.setAttribute(`nonce`, t)
        this.modules = [], e[yt] = this
      }
      mount(e, t) {
        let n = this.sheet, r = 0, i = 0, a = !1
        for (let t = 0; t < e.length; t++) {
          let o = e[t], s = this.modules.indexOf(o)
          if (s < i && s > -1 && (this.modules.splice(s, 1), a = !0, i--, s = -1), s == -1) {
            if (this.modules.splice(i++, 0, o), a = !0, n) { for (let e = 0; e < o.rules.length; e++) n.insertRule(o.rules[e], r++) }
          } else {
            for (; i < s;) {
              r += this.modules[i++].rules.length
            }
            r += o.rules.length, i++
          }
        }
        if (n) t.adoptedStyleSheets.indexOf(this.sheet) < 0 && (t.adoptedStyleSheets = [this.sheet, ...t.adoptedStyleSheets])
        else {
          if (a) {
            let e = ``
            for (let t = 0; t < this.modules.length; t++) {
              e += this.modules[t].getRules() + `
`
            }
            this.styleTag.textContent = e
          }
          let e = t.head || t
          this.styleTag.parentNode != e && e.insertBefore(this.styleTag, e.firstChild)
        }
      }
      setNonce(e) {
        this.styleTag && this.styleTag.getAttribute(`nonce`) != e && this.styleTag.setAttribute(`nonce`, e)
      }
    },
    Tt = {
      8: `Backspace`,
      9: `Tab`,
      10: `Enter`,
      12: `NumLock`,
      13: `Enter`,
      16: `Shift`,
      17: `Control`,
      18: `Alt`,
      20: `CapsLock`,
      27: `Escape`,
      32: ` `,
      33: `PageUp`,
      34: `PageDown`,
      35: `End`,
      36: `Home`,
      37: `ArrowLeft`,
      38: `ArrowUp`,
      39: `ArrowRight`,
      40: `ArrowDown`,
      44: `PrintScreen`,
      45: `Insert`,
      46: `Delete`,
      59: `;`,
      61: `=`,
      91: `Meta`,
      92: `Meta`,
      106: `*`,
      107: `+`,
      108: `,`,
      109: `-`,
      110: `.`,
      111: `/`,
      144: `NumLock`,
      145: `ScrollLock`,
      160: `Shift`,
      161: `Shift`,
      162: `Control`,
      163: `Control`,
      164: `Alt`,
      165: `Alt`,
      173: `-`,
      186: `;`,
      187: `=`,
      188: `,`,
      189: `-`,
      190: `.`,
      191: `/`,
      192: "`",
      219: `[`,
      220: `\\`,
      221: `]`,
      222: `'`,
    },
    Et = {
      48: `)`,
      49: `!`,
      50: `@`,
      51: `#`,
      52: `$`,
      53: `%`,
      54: `^`,
      55: `&`,
      56: `*`,
      57: `(`,
      59: `:`,
      61: `+`,
      173: `_`,
      186: `:`,
      187: `+`,
      188: `<`,
      189: `_`,
      190: `>`,
      191: `?`,
      192: `~`,
      219: `{`,
      220: `|`,
      221: `}`,
      222: `"`,
    },
    Dt = typeof navigator < `u` && /Mac/.test(navigator.platform),
    Ot = typeof navigator < `u` && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent),
    kt = 0;
  kt < 10;
  kt++
) Tt[48 + kt] = Tt[96 + kt] = String(kt)
for (var kt = 1; kt <= 24; kt++) Tt[kt + 111] = `F` + kt
for (var kt = 65; kt <= 90; kt++) Tt[kt] = String.fromCharCode(kt + 32), Et[kt] = String.fromCharCode(kt)
for (var At in Tt) Et.hasOwnProperty(At) || (Et[At] = Tt[At])
function jt(e) {
  var t = !(Dt && e.metaKey && e.shiftKey && !e.ctrlKey && !e.altKey || Ot && e.shiftKey && e.key && e.key.length == 1 || e.key == `Unidentified`) && e.key ||
    (e.shiftKey ? Et : Tt)[e.keyCode] || e.key || `Unidentified`
  return t == `Esc` && (t = `Escape`),
    t == `Del` && (t = `Delete`),
    t == `Left` && (t = `ArrowLeft`),
    t == `Up` && (t = `ArrowUp`),
    t == `Right` && (t = `ArrowRight`),
    t == `Down` && (t = `ArrowDown`),
    t
}
function z() {
  var e = arguments[0]
  typeof e == `string` && (e = document.createElement(e))
  var t = 1, n = arguments[1]
  if (n && typeof n == `object` && n.nodeType == null && !Array.isArray(n)) {
    for (var r in n) {
      if (Object.prototype.hasOwnProperty.call(n, r)) {
        var i = n[r]
        typeof i == `string` ? e.setAttribute(r, i) : i != null && (e[r] = i)
      }
    }
    t++
  }
  for (; t < arguments.length; t++) Mt(e, arguments[t])
  return e
}
function Mt(e, t) {
  if (typeof t == `string`) e.appendChild(document.createTextNode(t))
  else if (t != null) {
    if (t.nodeType != null) e.appendChild(t)
    else if (Array.isArray(t)) { for (var n = 0; n < t.length; n++) Mt(e, t[n]) }
    else throw RangeError(`Unsupported child node: ` + t)
  }
}
var Nt = typeof navigator < `u` ? navigator : { userAgent: ``, vendor: ``, platform: `` },
  Pt = typeof document < `u` ? document : { documentElement: { style: {} } },
  Ft = /Edge\/(\d+)/.exec(Nt.userAgent),
  It = /MSIE \d/.test(Nt.userAgent),
  Lt = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Nt.userAgent),
  Rt = !!(It || Lt || Ft),
  zt = !Rt && /gecko\/(\d+)/i.test(Nt.userAgent),
  Bt = !Rt && /Chrome\/(\d+)/.exec(Nt.userAgent),
  Vt = `webkitFontSmoothing` in Pt.documentElement.style,
  Ht = !Rt && /Apple Computer/.test(Nt.vendor),
  Ut = Ht && (/Mobile\/\w+/.test(Nt.userAgent) || Nt.maxTouchPoints > 2),
  B = {
    mac: Ut || /Mac/.test(Nt.platform),
    windows: /Win/.test(Nt.platform),
    linux: /Linux|X11/.test(Nt.platform),
    ie: Rt,
    ie_version: It ? Pt.documentMode || 6 : Lt ? +Lt[1] : Ft ? +Ft[1] : 0,
    gecko: zt,
    gecko_version: zt ? +(/Firefox\/(\d+)/.exec(Nt.userAgent) || [0, 0])[1] : 0,
    chrome: !!Bt,
    chrome_version: Bt ? +Bt[1] : 0,
    ios: Ut,
    android: /Android\b/.test(Nt.userAgent),
    webkit: Vt,
    webkit_version: Vt ? +(/\bAppleWebKit\/(\d+)/.exec(Nt.userAgent) || [0, 0])[1] : 0,
    safari: Ht,
    safari_version: Ht ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(Nt.userAgent) || [0, 0])[1] : 0,
    tabSize: Pt.documentElement.style.tabSize == null ? `-moz-tab-size` : `tab-size`,
  }
function Wt(e, t) {
  for (let n in e) n == `class` && t.class ? t.class += ` ` + e.class : n == `style` && t.style ? t.style += `;` + e.style : t[n] = e[n]
  return t
}
var Gt = Object.create(null)
function Kt(e, t, n) {
  if (e == t) return !0
  e ||= Gt, t ||= Gt
  let r = Object.keys(e), i = Object.keys(t)
  if (r.length - 0 != i.length - 0) return !1
  for (let a of r) if (a != n && (i.indexOf(a) == -1 || e[a] !== t[a])) return !1
  return !0
}
function qt(e, t) {
  for (let n = e.attributes.length - 1; n >= 0; n--) {
    let r = e.attributes[n].name
    t[r] ?? e.removeAttribute(r)
  }
  for (let n in t) {
    let r = t[n]
    n == `style` ? e.style.cssText = r : e.getAttribute(n) != r && e.setAttribute(n, r)
  }
}
function Jt(e, t, n) {
  let r = !1
  if (t) { for (let i in t) n && i in n || (r = !0, i == `style` ? e.style.cssText = `` : e.removeAttribute(i)) }
  if (n) { for (let i in n) t && t[i] == n[i] || (r = !0, i == `style` ? e.style.cssText = n[i] : e.setAttribute(i, n[i])) }
  return r
}
function Yt(e) {
  let t = Object.create(null)
  for (let n = 0; n < e.attributes.length; n++) {
    let r = e.attributes[n]
    t[r.name] = r.value
  }
  return t
}
var Xt = class {
    eq(e) {
      return !1
    }
    updateDOM(e, t, n) {
      return !1
    }
    compare(e) {
      return this == e || this.constructor == e.constructor && this.eq(e)
    }
    get estimatedHeight() {
      return -1
    }
    get lineBreaks() {
      return 0
    }
    ignoreEvent(e) {
      return !0
    }
    coordsAt(e, t, n) {
      return null
    }
    get isHidden() {
      return !1
    }
    get editable() {
      return !1
    }
    destroy(e) {}
  },
  Zt = (function (e) {
    return e[e.Text = 0] = `Text`, e[e.WidgetBefore = 1] = `WidgetBefore`, e[e.WidgetAfter = 2] = `WidgetAfter`, e[e.WidgetRange = 3] = `WidgetRange`, e
  })(Zt ||= {}),
  V = class extends Ze {
    constructor(e, t, n, r) {
      super(), this.startSide = e, this.endSide = t, this.widget = n, this.spec = r
    }
    get heightRelevant() {
      return !1
    }
    static mark(e) {
      return new Qt(e)
    }
    static widget(e) {
      let t = Math.max(-1e4, Math.min(1e4, e.side || 0)), n = !!e.block
      return t += n && !e.inlineOrder ? t > 0 ? 3e8 : -4e8 : t > 0 ? 1e8 : -1e8, new en(e, t, t, n, e.widget || null, !1)
    }
    static replace(e) {
      let t = !!e.block, n, r
      if (e.isBlockGap) n = -5e8, r = 4e8
      else {
        let { start: i, end: a } = tn(e, t)
        n = (i ? t ? -3e8 : -1 : 5e8) - 1, r = (a ? t ? 2e8 : 1 : -6e8) + 1
      }
      return new en(e, n, r, t, e.widget || null, !0)
    }
    static line(e) {
      return new $t(e)
    }
    static set(e, t = !1) {
      return R.of(e, t)
    }
    hasHeight() {
      return this.widget ? this.widget.estimatedHeight > -1 : !1
    }
  }
V.none = R.empty
var Qt = class e extends V {
  constructor(e) {
    let { start: t, end: n } = tn(e)
    super(t ? -1 : 5e8, n ? 1 : -6e8, null, e),
      this.tagName = e.tagName || `span`,
      this.attrs = e.class && e.attributes ? Wt(e.attributes, { class: e.class }) : e.class ? { class: e.class } : e.attributes || Gt
  }
  eq(t) {
    return this == t || t instanceof e && this.tagName == t.tagName && Kt(this.attrs, t.attrs)
  }
  range(e, t = e) {
    if (e >= t) throw RangeError(`Mark decorations may not be empty`)
    return super.range(e, t)
  }
}
Qt.prototype.point = !1
var $t = class e extends V {
  constructor(e) {
    super(-2e8, -2e8, null, e)
  }
  eq(t) {
    return t instanceof e && this.spec.class == t.spec.class && Kt(this.spec.attributes, t.spec.attributes)
  }
  range(e, t = e) {
    if (t != e) throw RangeError(`Line decoration ranges must be zero-length`)
    return super.range(e, t)
  }
}
$t.prototype.mapMode = S.TrackBefore, $t.prototype.point = !0
var en = class e extends V {
  constructor(e, t, n, r, i, a) {
    super(t, n, i, e), this.block = r, this.isReplace = a, this.mapMode = r ? t <= 0 ? S.TrackBefore : S.TrackAfter : S.TrackDel
  }
  get type() {
    return this.startSide == this.endSide ? this.startSide <= 0 ? Zt.WidgetBefore : Zt.WidgetAfter : Zt.WidgetRange
  }
  get heightRelevant() {
    return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
  }
  eq(t) {
    return t instanceof e && nn(this.widget, t.widget) && this.block == t.block && this.startSide == t.startSide && this.endSide == t.endSide
  }
  range(e, t = e) {
    if (this.isReplace && (e > t || e == t && this.startSide > 0 && this.endSide <= 0)) throw RangeError(`Invalid range for replacement decoration`)
    if (!this.isReplace && t != e) throw RangeError(`Widget decorations can only have zero-length ranges`)
    return super.range(e, t)
  }
}
en.prototype.point = !0
function tn(e, t = !1) {
  let { inclusiveStart: n, inclusiveEnd: r } = e
  return n ??= e.inclusive, r ??= e.inclusive, { start: n ?? t, end: r ?? t }
}
function nn(e, t) {
  return e == t || !!(e && t && e.compare(t))
}
function rn(e, t, n, r = 0) {
  let i = n.length - 1
  i >= 0 && n[i] + r >= e ? n[i] = Math.max(n[i], t) : n.push(e, t)
}
var an = class e extends Ze {
  constructor(e, t, n) {
    super(), this.tagName = e, this.attributes = t, this.rank = n
  }
  eq(t) {
    return t == this || t instanceof e && this.tagName == t.tagName && Kt(this.attributes, t.attributes)
  }
  static create(t) {
    return new e(t.tagName, t.attributes || Gt, t.rank == null ? 50 : Math.max(0, Math.min(t.rank, 100)))
  }
  static set(e, t = !1) {
    return R.of(e, t)
  }
}
an.prototype.startSide = an.prototype.endSide = -1
var H = (e) => e.nodeType == 1, on = (e) => e.nodeType == 3
function sn(e) {
  let t
  return t = e.nodeType == 11 ? e.getSelection ? e : e.ownerDocument : e, t.getSelection()
}
function cn(e, t) {
  return t ? e == t || e.contains(t.nodeType == 1 ? t : t.parentNode) : !1
}
function ln(e, t) {
  if (!t.anchorNode) return !1
  try {
    return cn(e, t.anchorNode)
  } catch {
    return !1
  }
}
function un(e) {
  return on(e) ? Dn(e, 0, e.nodeValue.length).getClientRects() : H(e) ? e.getClientRects() : []
}
function dn(e, t, n, r) {
  return n ? mn(e, t, n, r, -1) || mn(e, t, n, r, 1) : !1
}
function fn(e) {
  for (var t = 0;; t++) if (e = e.previousSibling, !e) return t
}
function pn(e) {
  return H(e) && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(e.nodeName)
}
function mn(e, t, n, r, i) {
  for (;;) {
    if (e == n && t == r) return !0
    if (t == (i < 0 ? 0 : hn(e))) {
      if (e.nodeName == `DIV`) return !1
      let n = e.parentNode
      if (!n || !H(n)) return !1
      t = fn(e) + (i < 0 ? 0 : 1), e = n
    } else if (H(e)) {
      if (e = e.childNodes[t + (i < 0 ? -1 : 0)], H(e) && (e.nodeName == `IMG` || e.nodeName == `BR` || e.contentEditable == `false`)) return !1
      t = i < 0 ? hn(e) : 0
    } else return !1
  }
}
function hn(e) {
  return on(e) ? e.nodeValue.length : e.childNodes.length
}
function gn(e, t) {
  let { left: n, right: r } = e
  if (n == r) return e
  let i = t ? n : r
  return { left: i, right: i, top: e.top, bottom: e.bottom }
}
function _n(e) {
  let t = e.visualViewport
  return t ? { left: 0, right: t.width, top: 0, bottom: t.height } : { left: 0, right: e.innerWidth, top: 0, bottom: e.innerHeight }
}
function vn(e, t) {
  let n = t.width / e.offsetWidth, r = t.height / e.offsetHeight
  return (n > .995 && n < 1.005 || !isFinite(n) || Math.abs(t.width - e.offsetWidth) < 1) && (n = 1),
    (r > .995 && r < 1.005 || !isFinite(r) || Math.abs(t.height - e.offsetHeight) < 1) && (r = 1),
    { scaleX: n, scaleY: r }
}
function yn(e, t, n, r, i, a, o, s) {
  let c = e.ownerDocument, l = c.defaultView || window
  for (let u = e, d = !1; u && !d;) {
    if (H(u)) {
      let e, f = u == c.body, p = 1, m = 1, h = !0, g = !0
      if (f) e = _n(l)
      else {
        let t = getComputedStyle(u)
        if (
          /^(fixed|sticky)$/.test(t.position) && (d = !0),
            (u.scrollHeight <= u.clientHeight || !/auto|scroll/.test(t.overflowY)) && (g = !1),
            (u.scrollWidth <= u.clientWidth || !/auto|scroll/.test(t.overflowX)) && (h = !1),
            !h && !g
        ) {
          u = u.assignedSlot || u.parentNode
          continue
        }
        let n = u.getBoundingClientRect()
        ;({ scaleX: p, scaleY: m } = vn(u, n)), e = { left: n.left, right: n.left + u.clientWidth * p, top: n.top, bottom: n.top + u.clientHeight * m }
      }
      let _ = 0, v = 0
      if (g) {
        if (i == `nearest`) {
          t.top < e.top + o
            ? (v = t.top - (e.top + o), n > 0 && t.bottom > e.bottom + v && (v = t.bottom - e.bottom + o))
            : t.bottom > e.bottom - o && (v = t.bottom - e.bottom + o, n < 0 && t.top - v < e.top && (v = t.top - (e.top + o)))
        } else {
          let r = t.bottom - t.top, a = e.bottom - e.top
          v = (i == `center` && r <= a ? t.top + r / 2 - a / 2 : i == `start` || i == `center` && n < 0 ? t.top - o : t.bottom - a + o) - e.top
        }
      }
      if (
        h &&
        (r == `nearest`
          ? t.left < e.left + a
            ? (_ = t.left - (e.left + a), n > 0 && t.right > e.right + _ && (_ = t.right - e.right + a))
            : t.right > e.right - a && (_ = t.right - e.right + a, n < 0 && t.left < e.left + _ && (_ = t.left - (e.left + a)))
          : _ = (r == `center` ? t.left + (t.right - t.left) / 2 - (e.right - e.left) / 2 : r == `start` == s ? t.left - a : t.right - (e.right - e.left) + a) -
            e.left), _ || v
      ) {
        if (f) l.scrollBy(_, v)
        else {
          let e = 0, n = 0
          if (v) {
            let e = u.scrollTop
            u.scrollTop += v / m, n = (u.scrollTop - e) * m
          }
          if (_) {
            let t = u.scrollLeft
            u.scrollLeft += _ / p, e = (u.scrollLeft - t) * p
          }
          t = { left: t.left - e, top: t.top - n, right: t.right - e, bottom: t.bottom - n },
            e && Math.abs(e - _) < 1 && (r = `nearest`),
            n && Math.abs(n - v) < 1 && (i = `nearest`)
        }
      }
      if (f) break
      ;(t.top < e.top || t.bottom > e.bottom || t.left < e.left || t.right > e.right) &&
        (t = { left: Math.max(t.left, e.left), right: Math.min(t.right, e.right), top: Math.max(t.top, e.top), bottom: Math.min(t.bottom, e.bottom) }),
        u = u.assignedSlot || u.parentNode
    } else if (u.nodeType == 11) u = u.host
    else break
  }
}
function bn(e, t = !0) {
  let n = e.ownerDocument, r = null, i = null
  for (let a = e.parentNode; a && !(a == n.body || (!t || r) && i);) {
    if (H(a)) {
      !i && a.scrollHeight > a.clientHeight && /scroll|auto/.test(getComputedStyle(a).overflowY) && (i = a),
        t && !r && a.scrollWidth > a.clientWidth && /scroll|auto/.test(getComputedStyle(a).overflowX) && (r = a),
        a = a.assignedSlot || a.parentNode
    } else if (a.nodeType == 11) a = a.host
    else break
  }
  return { x: r, y: i }
}
var xn = class {
  constructor() {
    this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
  }
  eq(e) {
    return this.anchorNode == e.anchorNode && this.anchorOffset == e.anchorOffset && this.focusNode == e.focusNode && this.focusOffset == e.focusOffset
  }
  setRange(e) {
    let { anchorNode: t, focusNode: n } = e
    this.set(t, Math.min(e.anchorOffset, t ? hn(t) : 0), n, Math.min(e.focusOffset, n ? hn(n) : 0))
  }
  set(e, t, n, r) {
    this.anchorNode = e, this.anchorOffset = t, this.focusNode = n, this.focusOffset = r
  }
}
function Sn(e) {
  let t = []
  for (let n = e; n; n = n.nodeType == 11 ? n.host : n.parentNode) H(n) && t.push({ node: n, left: n.scrollLeft, top: n.scrollTop })
  return t
}
function Cn(e, t = !0) {
  for (let { node: n, left: r, top: i } of e) t && n.scrollTop != i && (n.scrollTop = i), n.scrollLeft != r && (n.scrollLeft = r)
}
var wn = null
B.safari && B.safari_version >= 26 && (wn = !1)
function Tn(e) {
  if (e.setActive) return e.setActive()
  if (wn) return e.focus(wn)
  let t = Sn(e)
  e.focus(
    wn == null
      ? {
        get preventScroll() {
          return wn = { preventScroll: !0 }, !0
        },
      }
      : void 0,
  ), wn || (wn = !1, Cn(t))
}
var En
function Dn(e, t, n = t) {
  let r = En ||= document.createRange()
  return r.setEnd(e, n), r.setStart(e, t), r
}
function On(e, t, n, r) {
  let i = { key: t, code: t, keyCode: n, which: n, cancelable: !0 }
  r && ({ altKey: i.altKey, ctrlKey: i.ctrlKey, shiftKey: i.shiftKey, metaKey: i.metaKey } = r)
  let a = new KeyboardEvent(`keydown`, i)
  a.synthetic = !0, e.dispatchEvent(a)
  let o = new KeyboardEvent(`keyup`, i)
  return o.synthetic = !0, e.dispatchEvent(o), a.defaultPrevented || o.defaultPrevented
}
function kn(e) {
  for (; e;) {
    if (e && (e.nodeType == 9 || e.nodeType == 11 && e.host)) return e
    e = e.assignedSlot || e.parentNode
  }
  return null
}
function An(e, t) {
  let n = t.focusNode, r = t.focusOffset
  if (!n || t.anchorNode != n || t.anchorOffset != r) return !1
  for (r = Math.min(r, hn(n));;) {
    if (r) {
      if (!H(n)) return !1
      let e = n.childNodes[r - 1]
      e.contentEditable == `false` ? r-- : (n = e, r = hn(n))
    } else if (n == e) return !0
    else r = fn(n), n = n.parentNode
  }
}
function jn(e) {
  return e instanceof Window
    ? e.pageYOffset > Math.max(0, e.document.documentElement.scrollHeight - e.innerHeight - 4)
    : e.scrollTop > Math.max(1, e.scrollHeight - e.clientHeight - 4)
}
function Mn(e, t) {
  for (let n = e, r = t;;) {
    if (on(n) && r > 0) return { node: n, offset: r }
    else if (H(n) && r > 0) {
      if (n.contentEditable == `false`) return null
      n = n.childNodes[r - 1], r = hn(n)
    } else if (n.parentNode && !pn(n)) r = fn(n), n = n.parentNode
    else return null
  }
}
function Nn(e, t) {
  for (let n = e, r = t;;) {
    if (on(n) && r < n.nodeValue.length) return { node: n, offset: r }
    else if (H(n) && r < n.childNodes.length) {
      if (n.contentEditable == `false`) return null
      n = n.childNodes[r], r = 0
    } else if (n.parentNode && !pn(n)) r = fn(n) + 1, n = n.parentNode
    else return null
  }
}
var Pn = class e {
    constructor(e, t, n = !0) {
      this.node = e, this.offset = t, this.precise = n
    }
    static before(t, n) {
      return new e(t.parentNode, fn(t), n)
    }
    static after(t, n) {
      return new e(t.parentNode, fn(t) + 1, n)
    }
  },
  U = (function (e) {
    return e[e.LTR = 0] = `LTR`, e[e.RTL = 1] = `RTL`, e
  })(U ||= {}),
  Fn = U.LTR,
  In = U.RTL
function Ln(e) {
  let t = []
  for (let n = 0; n < e.length; n++) t.push(1 << e[n])
  return t
}
var Rn = Ln(
    `88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008`,
  ),
  zn = Ln(
    `4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333`,
  ),
  Bn = Object.create(null),
  Vn = []
for (let e of [`()`, `[]`, `{}`]) {
  let t = e.charCodeAt(0), n = e.charCodeAt(1)
  Bn[t] = n, Bn[n] = -t
}
function Hn(e) {
  return e <= 247
    ? Rn[e]
    : 1424 <= e && e <= 1524
    ? 2
    : 1536 <= e && e <= 1785
    ? zn[e - 1536]
    : 1774 <= e && e <= 2220
    ? 4
    : 8192 <= e && e <= 8204
    ? 256
    : 64336 <= e && e <= 65023
    ? 4
    : 1
}
var Un = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/,
  Wn = class {
    get dir() {
      return this.level % 2 ? In : Fn
    }
    constructor(e, t, n) {
      this.from = e, this.to = t, this.level = n
    }
    side(e, t) {
      return this.dir == t == e ? this.to : this.from
    }
    forward(e, t) {
      return e == (this.dir == t)
    }
    static find(e, t, n, r) {
      let i = -1
      for (let a = 0; a < e.length; a++) {
        let o = e[a]
        if (o.from <= t && o.to >= t) {
          if (o.level == n) return a
          ;(i < 0 || (r == 0 ? e[i].level > o.level : r < 0 ? o.from < t : o.to > t)) && (i = a)
        }
      }
      if (i < 0) throw RangeError(`Index out of range`)
      return i
    }
  }
function Gn(e, t) {
  if (e.length != t.length) return !1
  for (let n = 0; n < e.length; n++) {
    let r = e[n], i = t[n]
    if (r.from != i.from || r.to != i.to || r.direction != i.direction || !Gn(r.inner, i.inner)) return !1
  }
  return !0
}
var W = []
function Kn(e, t, n, r, i) {
  for (let a = 0; a <= r.length; a++) {
    let o = a ? r[a - 1].to : t, s = a < r.length ? r[a].from : n, c = a ? 256 : i
    for (let t = o, n = c, r = c; t < s; t++) {
      let i = Hn(e.charCodeAt(t))
      i == 512 ? i = n : i == 8 && r == 4 && (i = 16), W[t] = i == 4 ? 2 : i, i & 7 && (r = i), n = i
    }
    for (let e = o, t = c, r = c; e < s; e++) {
      let i = W[e]
      if (i == 128) e < s - 1 && t == W[e + 1] && t & 24 ? i = W[e] = t : W[e] = 256
      else if (i == 64) {
        let i = e + 1
        for (; i < s && W[i] == 64;) i++
        let a = e && t == 8 || i < n && W[i] == 8 ? r == 1 ? 1 : 8 : 256
        for (let t = e; t < i; t++) W[t] = a
        e = i - 1
      } else i == 8 && r == 1 && (W[e] = 1)
      t = i, i & 7 && (r = i)
    }
  }
}
function qn(e, t, n, r, i) {
  let a = i == 1 ? 2 : 1
  for (let o = 0, s = 0, c = 0; o <= r.length; o++) {
    let l = o ? r[o - 1].to : t, u = o < r.length ? r[o].from : n
    for (let t = l, n, r, o; t < u; t++) {
      if (r = Bn[n = e.charCodeAt(t)]) {
        if (r < 0) {
          for (let e = s - 3; e >= 0; e -= 3) {
            if (Vn[e + 1] == -r) {
              let n = Vn[e + 2], r = n & 2 ? i : n & 4 ? n & 1 ? a : i : 0
              r && (W[t] = W[Vn[e]] = r), s = e
              break
            }
          }
        } else if (Vn.length == 189) break
        else Vn[s++] = t, Vn[s++] = n, Vn[s++] = c
      } else if ((o = W[t]) == 2 || o == 1) {
        let e = o == i
        c = +!e
        for (let t = s - 3; t >= 0; t -= 3) {
          let n = Vn[t + 2]
          if (n & 2) break
          if (e) Vn[t + 2] |= 2
          else {
            if (n & 4) break
            Vn[t + 2] |= 4
          }
        }
      }
    }
  }
}
function Jn(e, t, n, r) {
  for (let i = 0, a = r; i <= n.length; i++) {
    let o = i ? n[i - 1].to : e, s = i < n.length ? n[i].from : t
    for (let c = o; c < s;) {
      let o = W[c]
      if (o == 256) {
        let o = c + 1
        for (;;) {
          if (o == s) {
            if (i == n.length) break
            o = n[i++].to, s = i < n.length ? n[i].from : t
          } else if (W[o] == 256) o++
          else break
        }
        let l = a == 1, u = l == ((o < t ? W[o] : r) == 1) ? l ? 1 : 2 : r
        for (let t = o, r = i, a = r ? n[r - 1].to : e; t > c;) t == a && (t = n[--r].from, a = r ? n[r - 1].to : e), W[--t] = u
        c = o
      } else a = o, c++
    }
  }
}
function Yn(e, t, n, r, i, a, o) {
  let s = r % 2 ? 2 : 1
  if (r % 2 == i % 2) {
    for (let c = t, l = 0; c < n;) {
      let t = !0, u = !1
      if (l == a.length || c < a[l].from) {
        let e = W[c]
        e != s && (t = !1, u = e == 16)
      }
      let d = !t && s == 1 ? [] : null, f = t ? r : r + 1, p = c
      run: for (;;) {
        if (l < a.length && p == a[l].from) {
          if (u) break run
          let m = a[l]
          if (!t) {
            for (let e = m.to, t = l + 1;;) {
              if (e == n) break run
              if (t < a.length && a[t].from == e) e = a[t++].to
              else if (W[e] == s) break run
              else break
            }
          }
          l++,
            d
              ? d.push(m)
              : (m.from > c && o.push(new Wn(c, m.from, f)), Xn(e, m.direction == Fn == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.to),
            p = m.to
        } else if (p == n || (t ? W[p] != s : W[p] == s)) break
        else p++
      }
      d ? Yn(e, c, p, r + 1, i, d, o) : c < p && o.push(new Wn(c, p, f)), c = p
    }
  } else {for (let c = n, l = a.length; c > t;) {
      let n = !0, u = !1
      if (!l || c > a[l - 1].to) {
        let e = W[c - 1]
        e != s && (n = !1, u = e == 16)
      }
      let d = !n && s == 1 ? [] : null, f = n ? r : r + 1, p = c
      run: for (;;) {
        if (l && p == a[l - 1].to) {
          if (u) break run
          let m = a[--l]
          if (!n) {
            for (let e = m.from, n = l;;) {
              if (e == t) break run
              if (n && a[n - 1].to == e) e = a[--n].from
              else if (W[e - 1] == s) break run
              else break
            }
          }
          d ? d.push(m) : (m.to < c && o.push(new Wn(m.to, c, f)), Xn(e, m.direction == Fn == !(f % 2) ? r : r + 1, i, m.inner, m.from, m.to, o), c = m.from),
            p = m.from
        } else if (p == t || (n ? W[p - 1] != s : W[p - 1] == s)) break
        else p--
      }
      d ? Yn(e, p, c, r + 1, i, d, o) : p < c && o.push(new Wn(p, c, f)), c = p
    }}
}
function Xn(e, t, n, r, i, a, o) {
  let s = t % 2 ? 2 : 1
  Kn(e, i, a, r, s), qn(e, i, a, r, s), Jn(i, a, r, s), Yn(e, i, a, t, n, r, o)
}
function Zn(e, t, n) {
  if (!e) return [new Wn(0, 0, +(t == In))]
  if (t == Fn && !n.length && !Un.test(e)) return Qn(e.length)
  if (n.length) { for (; e.length > W.length;) W[W.length] = 256 }
  let r = [], i = t == Fn ? 0 : 1
  return Xn(e, i, i, n, 0, e.length, r), r
}
function Qn(e) {
  return [new Wn(0, e, 0)]
}
var $n = ``
function er(e, t, n, r, i) {
  if (!e.length) return null
  let a = r.head - e.from, o
  if (r.head == e.from && r.assoc < 0) {
    if (!i) return null
    a = t[o = 0].side(!1, n)
  } else if (r.head == e.to && r.assoc > 0) {
    if (i) return null
    a = t[o = t.length - 1].side(!0, n)
  } else o = Wn.find(t, a, r.bidiLevel ?? -1, r.assoc)
  let s = t[o], c = s.side(i, n)
  if (a == c) {
    let e = o += i ? 1 : -1
    if (e < 0 || e >= t.length) return null
    s = t[o = e], a = s.side(!i, n), c = s.side(i, n)
  }
  let l = b(e.text, a, s.forward(i, n))
  ;(l < s.from || l > s.to) && (l = c), $n = e.text.slice(Math.min(a, l), Math.max(a, l))
  let u = o == (i ? t.length - 1 : 0) ? null : t[o + (i ? 1 : -1)]
  if (l == c) {
    if (!u) return i ? A.cursor(e.to, 1) : A.cursor(e.from, -1)
    if (u.level + +!i < s.level) return A.cursor(u.side(!i, n) + e.from, u.forward(i, n) ? 1 : -1, u.level)
  }
  return A.cursor(l + e.from, s.forward(i, n) ? -1 : 1, s.level)
}
function tr(e, t, n) {
  for (let r = t; r < n; r++) {
    let t = Hn(e.charCodeAt(r))
    if (t == 1) return Fn
    if (t == 2 || t == 4) return In
  }
}
var nr = j.define(),
  rr = j.define(),
  ir = j.define(),
  ar = j.define(),
  or = j.define(),
  sr = j.define(),
  cr = j.define(),
  lr = j.define(),
  ur = j.define(),
  dr = j.define({ combine: (e) => e.some((e) => e) }),
  fr = j.define({ combine: (e) => e.some((e) => e) }),
  pr = j.define(),
  mr = class e {
    constructor(e, t, n, r, i, a = !1) {
      this.range = e, this.y = t, this.x = n, this.yMargin = r, this.xMargin = i, this.isSnapshot = a
    }
    map(t) {
      return t.empty ? this : new e(this.range.map(t), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
    }
    clip(t) {
      return this.range.to <= t.doc.length ? this : new e(A.cursor(t.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
    }
  },
  hr = P.define({ map: (e, t) => e.map(t) }),
  gr = P.define()
function _r(e, t, n) {
  let r = e.facet(ar)
  r.length ? r[0](t) : window.onerror && window.onerror(String(t), n, void 0, void 0, t) || (n ? console.error(n + `:`, t) : console.error(t))
}
var vr = j.define({ combine: (e) => !e.length || e[0] }),
  yr = 0,
  br = j.define({
    combine(e) {
      return e.filter((t, n) => {
        for (let r = 0; r < n; r++) if (e[r].plugin == t.plugin) return !1
        return !0
      })
    },
  }),
  xr = class e {
    constructor(e, t, n, r, i) {
      this.id = e,
        this.create = t,
        this.domEventHandlers = n,
        this.domEventObservers = r,
        this.baseExtensions = i(this),
        this.extension = this.baseExtensions.concat(br.of({ plugin: this, arg: void 0 }))
    }
    of(e) {
      return this.baseExtensions.concat(br.of({ plugin: this, arg: e }))
    }
    static define(t, n) {
      let { eventHandlers: r, eventObservers: i, provide: a, decorations: o } = n || {}
      return new e(yr++, t, r, i, (e) => {
        let t = []
        return o && t.push(Tr.of((t) => {
          let n = t.plugin(e)
          return n ? o(n) : V.none
        })),
          a && t.push(a(e)),
          t
      })
    }
    static fromClass(t, n) {
      return e.define((e, n) => new t(e, n), n)
    }
  },
  Sr = class {
    constructor(e) {
      this.spec = e, this.mustUpdate = null, this.value = null
    }
    get plugin() {
      return this.spec && this.spec.plugin
    }
    update(e) {
      if (!this.value) {
        if (this.spec) {
          try {
            this.value = this.spec.plugin.create(e, this.spec.arg)
          } catch (t) {
            _r(e.state, t, `CodeMirror plugin crashed`), this.deactivate()
          }
        }
      } else if (this.mustUpdate) {
        let e = this.mustUpdate
        if (this.mustUpdate = null, this.value.update) {
          try {
            this.value.update(e)
          } catch (t) {
            if (_r(e.state, t, `CodeMirror plugin crashed`), this.value.destroy) {
              try {
                this.value.destroy()
              } catch {}
            }
            this.deactivate()
          }
        }
      }
      return this
    }
    destroy(e) {
      if (this.value?.destroy) {
        try {
          this.value.destroy()
        } catch (t) {
          _r(e.state, t, `CodeMirror plugin crashed`)
        }
      }
    }
    deactivate() {
      this.spec = this.value = null
    }
  },
  Cr = j.define(),
  wr = j.define(),
  Tr = j.define(),
  Er = j.define(),
  Dr = j.define(),
  Or = j.define(),
  kr = j.define()
function Ar(e, t) {
  let n = e.state.facet(kr)
  if (!n.length) return n
  let r = n.map((t) => t instanceof Function ? t(e) : t), i = []
  return R.spans(r, t.from, t.to, {
    point() {},
    span(e, n, r, a) {
      let o = e - t.from, s = n - t.from, c = i
      for (let e = r.length - 1; e >= 0; e--, a--) {
        let t = r[e].spec.bidiIsolate, n
        if (a > 0 && c.length && (n = c[c.length - 1]).to == o && n.direction == t) n.to = s, c = n.inner
        else {
          let e = { from: o, to: s, direction: t, inner: [] }
          c.push(e), c = e.inner
        }
      }
    },
  }),
    jr(t.text, i)
}
function jr(e, t) {
  for (let n of t) {
    if (n.direction == null) {
      for (let t = n.from, r = 0; t < n.to; r++) {
        let i = r < n.inner.length ? n.inner[r] : null, a = tr(e, t, i ? i.from : n.to)
        if (a) {
          n.direction = a
          break
        }
        if (!i) break
        t = i.to
      }
      n.direction ??= U.LTR
    }
    jr(e, n.inner)
  }
  return t
}
var Mr = j.define()
function Nr(e) {
  let t = 0, n = 0, r = 0, i = 0
  for (let a of e.state.facet(Mr)) {
    let o = a(e)
    o &&
      (o.left != null && (t = Math.max(t, o.left)),
        o.right != null && (n = Math.max(n, o.right)),
        o.top != null && (r = Math.max(r, o.top)),
        o.bottom != null && (i = Math.max(i, o.bottom)))
  }
  return { left: t, right: n, top: r, bottom: i }
}
var Pr = j.define(),
  Fr = class e {
    constructor(e, t, n, r) {
      this.fromA = e, this.toA = t, this.fromB = n, this.toB = r
    }
    join(t) {
      return new e(Math.min(this.fromA, t.fromA), Math.max(this.toA, t.toA), Math.min(this.fromB, t.fromB), Math.max(this.toB, t.toB))
    }
    addToSet(e) {
      let t = e.length, n = this
      for (; t > 0; t--) {
        let r = e[t - 1]
        if (!(r.fromA > n.toA)) {
          if (r.toA < n.fromA) break
          n = n.join(r), e.splice(t - 1, 1)
        }
      }
      return e.splice(t, 0, n), e
    }
    static extendWithRanges(t, n) {
      if (n.length == 0) return t
      let r = []
      for (let i = 0, a = 0, o = 0;;) {
        let s = i < t.length ? t[i].fromB : 1e9, c = a < n.length ? n[a] : 1e9, l = Math.min(s, c)
        if (l == 1e9) break
        let u = l + o, d = l, f = u
        for (;;) {
          if (a < n.length && n[a] <= d) {
            let e = n[a + 1]
            a += 2, d = Math.max(d, e)
            for (let e = i; e < t.length && t[e].fromB <= d; e++) o = t[e].toA - t[e].toB
            f = Math.max(f, e + o)
          } else if (i < t.length && t[i].fromB <= d) {
            let e = t[i++]
            d = Math.max(d, e.toB), f = Math.max(f, e.toA), o = e.toA - e.toB
          } else break
        }
        r.push(new e(u, f, l, d))
      }
      return r
    }
  },
  Ir = class e {
    constructor(e, t, n) {
      this.view = e, this.state = t, this.transactions = n, this.flags = 0, this.startState = e.state, this.changes = C.empty(this.startState.doc.length)
      for (let e of n) this.changes = this.changes.compose(e.changes)
      let r = []
      this.changes.iterChangedRanges((e, t, n, i) => r.push(new Fr(e, t, n, i))), this.changedRanges = r
    }
    static create(t, n, r) {
      return new e(t, n, r)
    }
    get viewportChanged() {
      return (this.flags & 4) > 0
    }
    get viewportMoved() {
      return (this.flags & 8) > 0
    }
    get heightChanged() {
      return (this.flags & 2) > 0
    }
    get geometryChanged() {
      return this.docChanged || (this.flags & 18) > 0
    }
    get focusChanged() {
      return (this.flags & 1) > 0
    }
    get docChanged() {
      return !this.changes.empty
    }
    get selectionSet() {
      return this.transactions.some((e) => e.selection)
    }
    get empty() {
      return this.flags == 0 && this.transactions.length == 0
    }
  },
  Lr = [],
  G = class {
    constructor(e, t, n = 0) {
      this.dom = e, this.length = t, this.flags = n, this.parent = null, e.cmTile = this
    }
    get breakAfter() {
      return this.flags & 1
    }
    get children() {
      return Lr
    }
    isWidget() {
      return !1
    }
    get isHidden() {
      return !1
    }
    isComposite() {
      return !1
    }
    isLine() {
      return !1
    }
    isText() {
      return !1
    }
    isBlock() {
      return !1
    }
    get domAttrs() {
      return null
    }
    sync(e) {
      if (this.flags |= 2, this.flags & 4) {
        this.flags &= -5
        let e = this.domAttrs
        e && qt(this.dom, e)
      }
    }
    toString() {
      return this.constructor.name + (this.children.length ? `(${this.children})` : ``) + (this.breakAfter ? `#` : ``)
    }
    destroy() {
      this.parent = null
    }
    setDOM(e) {
      this.dom = e, e.cmTile = this
    }
    get posAtStart() {
      return this.parent ? this.parent.posBefore(this) : 0
    }
    get posAtEnd() {
      return this.posAtStart + this.length
    }
    posBefore(e, t = this.posAtStart) {
      let n = t
      for (let t of this.children) {
        if (t == e) return n
        n += t.length + t.breakAfter
      }
      throw RangeError(`Invalid child in posBefore`)
    }
    posAfter(e) {
      return this.posBefore(e) + e.length
    }
    covers(e) {
      return !0
    }
    coordsIn(e, t, n) {
      return null
    }
    domPosFor(e, t) {
      let n = fn(this.dom), r = this.length ? e > 0 : t > 0
      return new Pn(this.parent.dom, n + +!!r, e == 0 || e == this.length)
    }
    markDirty(e) {
      this.flags &= -3, e && (this.flags |= 4), this.parent && this.parent.flags & 2 && this.parent.markDirty(!1)
    }
    get overrideDOMText() {
      return null
    }
    get root() {
      for (let e = this; e; e = e.parent) if (e instanceof Br) return e
      return null
    }
    static get(e) {
      return e.cmTile
    }
  },
  Rr = class extends G {
    constructor(e) {
      super(e, 0), this._children = []
    }
    isComposite() {
      return !0
    }
    get children() {
      return this._children
    }
    get lastChild() {
      return this.children.length ? this.children[this.children.length - 1] : null
    }
    append(e) {
      this.children.push(e), e.parent = this
    }
    sync(e) {
      if (this.flags & 2) return
      super.sync(e)
      let t = this.dom, n = null, r, i = e?.node == t ? e : null, a = 0
      for (let o of this.children) {
        if (o.sync(e), a += o.length + o.breakAfter, r = n ? n.nextSibling : t.firstChild, i && r != o.dom && (i.written = !0), o.dom.parentNode == t) {
          for (; r && r != o.dom;) {
            r = zr(r)
          }
        } else t.insertBefore(o.dom, r)
        n = o.dom
      }
      for (r = n ? n.nextSibling : t.firstChild, i && r && (i.written = !0); r;) r = zr(r)
      this.length = a
    }
  }
function zr(e) {
  let t = e.nextSibling
  return e.parentNode.removeChild(e), t
}
var Br = class extends Rr {
    constructor(e, t) {
      super(t), this.view = e
    }
    owns(e) {
      for (; e; e = e.parent) if (e == this) return !0
      return !1
    }
    isBlock() {
      return !0
    }
    nearest(e) {
      for (;;) {
        if (!e) return null
        let t = G.get(e)
        if (t && this.owns(t)) return t
        e = e.parentNode
      }
    }
    blockTiles(e) {
      for (let t = [], n = this, r = 0, i = 0;;) {
        if (r == n.children.length) {
          if (!t.length) return
          n = n.parent, n.breakAfter && i++, r = t.pop()
        } else {
          let a = n.children[r++]
          if (a instanceof Vr) t.push(r), n = a, r = 0
          else {
            let t = i + a.length, n = e(a, i)
            if (n !== void 0) return n
            i = t + a.breakAfter
          }
        }
      }
    }
    resolveBlock(e, t) {
      let n, r = -1, i, a = -1
      if (
        this.blockTiles((o, s) => {
          let c = s + o.length
          if (e >= s && e <= c) {
            if (o.isWidget() && t >= -1 && t <= 1) {
              if (o.flags & 32) return !0
              o.flags & 16 && (n = void 0)
            }
            ;(s < e || e == c && (t < -1 ? o.length : o.covers(1))) && (!n || !o.isWidget() && n.isWidget()) && (n = o, r = e - s),
              (c > e || e == s && (t > 1 ? o.length : o.covers(-1))) && (!i || !o.isWidget() && i.isWidget()) && (i = o, a = e - s)
          }
        }), !n && !i
      ) throw Error(`No tile at position ` + e)
      return n && t < 0 || !i ? { tile: n, offset: r } : { tile: i, offset: a }
    }
  },
  Vr = class e extends Rr {
    constructor(e, t) {
      super(e), this.wrapper = t
    }
    isBlock() {
      return !0
    }
    covers(e) {
      return this.children.length ? e < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1) : !1
    }
    get domAttrs() {
      return this.wrapper.attributes
    }
    static of(t, n) {
      let r = new e(n || document.createElement(t.tagName), t)
      return n || (r.flags |= 4), r
    }
  },
  Hr = class e extends Rr {
    constructor(e, t) {
      super(e), this.attrs = t
    }
    isLine() {
      return !0
    }
    static start(t, n, r) {
      let i = new e(n || document.createElement(`div`), t)
      return n && r || (i.flags |= 4), i
    }
    get domAttrs() {
      return this.attrs
    }
    resolveInline(e, t, n = !1) {
      let r = null, i = -1, a = null, o = -1
      function s(e, c) {
        for (let l = 0, u = 0; l < e.children.length && u <= c; l++) {
          let d = e.children[l], f = u + d.length
          f >= c &&
          (d.isComposite()
            ? s(d, c - u)
            : (!a || n && a.isHidden && (t > 0 && !(a.flags & 32) || n && Wr(a, d))) && (f > c || d.flags & 32 && t <= 1)
            ? (a = d, o = c - u)
            : (u < c || d.flags & 16 && !(n && d.isHidden) && t >= -1) && (r = d, i = c - u)), u = f
        }
      }
      s(this, e)
      let c = (t < 0 ? r : a) || r || a
      return c ? { tile: c, offset: c == r ? i : o } : null
    }
    coordsIn(e, t, n) {
      let r = this.resolveInline(e, t, !0)
      return r ? r.tile.coordsIn(Math.max(0, r.offset), t, n) : Ur(this)
    }
    domIn(e, t) {
      let n = this.resolveInline(e, t)
      if (n) {
        let { tile: e, offset: r } = n
        if (this.dom.contains(e.dom)) {
          return e.isText() ? new Pn(e.dom, Math.min(e.dom.nodeValue.length, r)) : e.domPosFor(r, e.flags & 16 ? 1 : e.flags & 32 ? -1 : t)
        }
        let i = n.tile.parent, a = !1
        for (let e of i.children) {
          if (a) return new Pn(e.dom, 0)
          e == n.tile && (a = !0)
        }
      }
      return new Pn(this.dom, 0)
    }
  }
function Ur(e) {
  let t = e.dom.lastChild
  if (!t) return e.dom.getBoundingClientRect()
  let n = un(t)
  return n[n.length - 1] || null
}
function Wr(e, t) {
  let n = e.coordsIn(0, 1), r = t.coordsIn(0, 1)
  return n && r && r.top < n.bottom
}
var Gr = class e extends Rr {
    constructor(e, t) {
      super(e), this.mark = t
    }
    get domAttrs() {
      return this.mark.attrs
    }
    static of(t, n) {
      let r = new e(n || document.createElement(t.tagName), t)
      return n || (r.flags |= 4), r
    }
  },
  Kr = class e extends G {
    constructor(e, t) {
      super(e, t.length), this.text = t
    }
    sync(e) {
      this.flags & 2 || (super.sync(e), this.dom.nodeValue != this.text && (e && e.node == this.dom && (e.written = !0), this.dom.nodeValue = this.text))
    }
    isText() {
      return !0
    }
    toString() {
      return JSON.stringify(this.text)
    }
    coordsIn(e, t, n) {
      let r = this.dom.nodeValue.length
      e > r && (e = r)
      let i = e, a = e, o = 0
      e == 0 && t < 0 || e == r && t >= 0 ? B.chrome || B.gecko || (e ? (i--, o = 1) : a < r && (a++, o = -1)) : t < 0 ? i-- : a < r && a++
      let s = Dn(this.dom, i, a).getClientRects()
      if (!s.length) return null
      let c = s[(o ? o < 0 : t >= 0) ? 0 : s.length - 1]
      return B.safari && !o && c.width == 0 && (c = Array.prototype.find.call(s, (e) => e.width) || c), n == null ? c : gn(c, (o ? o > 0 : t < 0) == n)
    }
    static of(t, n) {
      let r = new e(n || document.createTextNode(t), t)
      return n || (r.flags |= 2), r
    }
  },
  qr = class e extends G {
    constructor(e, t, n, r) {
      super(e, t, r), this.widget = n
    }
    isWidget() {
      return !0
    }
    get isHidden() {
      return this.widget.isHidden
    }
    covers(e) {
      return this.flags & 48 ? !1 : (this.flags & (e < 0 ? 64 : 128)) > 0
    }
    coordsIn(e, t) {
      return this.coordsInWidget(e, t, !1)
    }
    coordsInWidget(e, t, n) {
      let r = this.widget.coordsAt(this.dom, e, t)
      if (r) return r
      if (n) return gn(this.dom.getBoundingClientRect(), this.length ? e == 0 : t <= 0)
      {
        let t = this.dom.getClientRects(), n = null
        if (!t.length) return null
        let r = this.flags & 16 ? !0 : this.flags & 32 ? !1 : e > 0
        for (let i = r ? t.length - 1 : 0; n = t[i], !(e > 0 ? i == 0 : i == t.length - 1 || n.top < n.bottom); i += r ? -1 : 1);
        return gn(n, !r)
      }
    }
    get overrideDOMText() {
      if (!this.length) return p.empty
      let { root: e } = this
      if (!e) return p.empty
      let t = this.posAtStart
      return e.view.state.doc.slice(t, t + this.length)
    }
    destroy() {
      super.destroy(), this.widget.destroy(this.dom)
    }
    static of(t, n, r, i, a) {
      return a || (a = t.toDOM(n), t.editable || (a.contentEditable = `false`)), new e(a, r, t, i)
    }
  },
  Jr = class extends G {
    constructor(e) {
      let t = document.createElement(`img`)
      t.className = `cm-widgetBuffer`, t.setAttribute(`aria-hidden`, `true`), super(t, 0, e)
    }
    get isHidden() {
      return !0
    }
    get overrideDOMText() {
      return p.empty
    }
    coordsIn(e, t, n) {
      let r = this.dom.getBoundingClientRect()
      return n == null ? r : gn(r, t > 0 == n)
    }
  },
  Yr = class {
    constructor(e) {
      this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = e
    }
    advance(e, t, n) {
      let { tile: r, index: i, beforeBreak: a, parents: o } = this
      for (; e || t > 0;) {
        if (!r.isComposite()) {
          let t = r.length
          if (i < t && e) {
            let a = Math.min(e, t - i)
            n && n.skip(r, i, i + a), e -= a, i += a
          }
          if (i == t) a = !!r.breakAfter, { tile: r, index: i } = o.pop(), i++
          else if (!e) break
        } else if (a) {
          if (!e) break
          n && n.break(), e--, a = !1
        } else if (i == r.children.length) {
          if (!e && !o.length) break
          n && n.leave(r), a = !!r.breakAfter, { tile: r, index: i } = o.pop(), i++
        } else {
          let s = r.children[i], c = s.breakAfter
          ;(t > 0 ? s.length <= e : s.length < e) && (!n || n.skip(s, 0, s.length) !== !1 || !s.isComposite)
            ? (a = !!c, i++, e -= s.length)
            : (o.push({ tile: r, index: i }), r = s, i = 0, n && s.isComposite() && n.enter(s))
        }
      }
      return this.tile = r, this.index = i, this.beforeBreak = a, this
    }
    get root() {
      return this.parents.length ? this.parents[0].tile : this.tile
    }
  },
  Xr = class {
    constructor(e, t, n, r) {
      this.from = e, this.to = t, this.wrapper = n, this.rank = r
    }
  },
  Zr = class {
    constructor(e, t, n) {
      this.cache = e,
        this.root = t,
        this.blockWrappers = n,
        this.curLine = null,
        this.lastBlock = null,
        this.afterWidget = null,
        this.pos = 0,
        this.wrappers = [],
        this.wrapperPos = 0
    }
    addText(e, t, n, r) {
      this.flushBuffer()
      let i = this.ensureMarks(t, n), a = i.lastChild
      if (a && a.isText() && !(a.flags & 8) && a.length + e.length < 512) {
        this.cache.reused.set(a, 2)
        let t = i.children[i.children.length - 1] = new Kr(a.dom, a.text + e)
        t.parent = i
      } else i.append(r || Kr.of(e, this.cache.find(Kr)?.dom))
      this.pos += e.length, this.afterWidget = null
    }
    addComposition(e, t) {
      let n = this.curLine
      n.dom != t.line.dom && (n.setDOM(this.cache.reused.has(t.line) ? si(t.line.dom) : t.line.dom), this.cache.reused.set(t.line, 2))
      let r = n
      for (let e = t.marks.length - 1; e >= 0; e--) {
        let n = t.marks[e], i = r.lastChild
        if (i instanceof Gr && i.mark.eq(n.mark)) i.dom != n.dom && i.setDOM(si(n.dom)), r = i
        else {
          let { dom: e } = n
          this.cache.reused.get(n) && G.get(n.dom) && (e = si(n.dom))
          let t = Gr.of(n.mark, e)
          r.append(t), r = t
        }
        this.cache.reused.set(n, 2)
      }
      let i = G.get(e.text)
      i && this.cache.reused.set(i, 2)
      let a = new Kr(e.text, e.text.nodeValue)
      a.flags |= 8, this.pos = e.range.toB, r.append(a)
    }
    addInlineWidget(e, t, n) {
      let r = this.afterWidget && e.flags & 48 && (this.afterWidget.flags & 48) == (e.flags & 48)
      r || this.flushBuffer()
      let i = this.ensureMarks(t, n)
      !r && !(e.flags & 16) && i.append(this.getBuffer(1)), i.append(e), this.pos += e.length, this.afterWidget = e
    }
    addMark(e, t, n) {
      this.flushBuffer(), this.ensureMarks(t, n).append(e), this.pos += e.length, this.afterWidget = null
    }
    addBlockWidget(e) {
      this.getBlockPos().append(e), this.pos += e.length, this.lastBlock = e, this.endLine()
    }
    continueWidget(e) {
      let t = this.afterWidget || this.lastBlock
      t.length += e, this.pos += e
    }
    addLineStart(e, t) {
      e ||= ii
      let n = Hr.start(e, t || this.cache.find(Hr)?.dom, !!t)
      this.getBlockPos().append(this.lastBlock = this.curLine = n)
    }
    addLine(e) {
      this.getBlockPos().append(e), this.pos += e.length, this.lastBlock = e, this.endLine()
    }
    addBreak() {
      this.lastBlock.flags |= 1, this.endLine(), this.pos++
    }
    addLineStartIfNotCovered(e) {
      this.blockPosCovered() || this.addLineStart(e)
    }
    ensureLine(e) {
      this.curLine || this.addLineStart(e)
    }
    ensureMarks(e, t) {
      let n = this.curLine
      for (let r = e.length - 1; r >= 0; r--) {
        let i = e[r], a
        if (t > 0 && (a = n.lastChild) && a instanceof Gr && a.mark.eq(i)) n = a, t--
        else {
          let e = Gr.of(i, this.cache.find(Gr, (e) => e.mark.eq(i))?.dom)
          n.append(e), n = e, t = 0
        }
      }
      return n
    }
    endLine() {
      if (this.curLine) {
        this.flushBuffer()
        let e = this.curLine.lastChild
        ;(!e || !ni(this.curLine, !1) || e.dom.nodeName != `BR` && e.isWidget() && !(B.ios && ni(this.curLine, !0))) &&
          this.curLine.append(this.cache.findWidget(li, 0, 32) || new qr(li.toDOM(), 0, li, 32)),
          this.curLine = this.afterWidget = null
      }
    }
    updateBlockWrappers() {
      this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0)
      for (let e = this.wrappers.length - 1; e >= 0; e--) this.wrappers[e].to < this.pos && this.wrappers.splice(e, 1)
      for (let e = this.blockWrappers; e.value && e.from <= this.pos; e.next()) {
        if (e.to >= this.pos) {
          let t = e.rank * 102 + e.value.rank, n = new Xr(e.from, e.to, e.value, t), r = this.wrappers.length
          for (; r > 0 && (this.wrappers[r - 1].rank - n.rank || this.wrappers[r - 1].to - n.to) < 0;) r--
          this.wrappers.splice(r, 0, n)
        }
      }
      this.wrapperPos = this.pos
    }
    getBlockPos() {
      this.updateBlockWrappers()
      let e = this.root
      for (let t of this.wrappers) {
        let n = e.lastChild
        if (t.from < this.pos && n instanceof Vr && n.wrapper.eq(t.wrapper)) e = n
        else {
          let n = Vr.of(t.wrapper, this.cache.find(Vr, (e) => e.wrapper.eq(t.wrapper))?.dom)
          e.append(n), e = n
        }
      }
      return e
    }
    blockPosCovered() {
      let e = this.lastBlock
      return e != null && !e.breakAfter && (!e.isWidget() || (e.flags & 160) > 0)
    }
    getBuffer(e) {
      let t = 2 | (e < 0 ? 16 : 32), n = this.cache.find(Jr, void 0, 1)
      return n && (n.flags = t), n || new Jr(t)
    }
    flushBuffer() {
      this.afterWidget && !(this.afterWidget.flags & 32) && (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
    }
  },
  Qr = class {
    constructor(e) {
      this.skipCount = 0, this.text = ``, this.textOff = 0, this.cursor = e.iter()
    }
    skip(e) {
      this.textOff + e <= this.text.length ? this.textOff += e : (this.skipCount += e - (this.text.length - this.textOff), this.text = ``, this.textOff = 0)
    }
    next(e) {
      if (this.textOff == this.text.length) {
        let { value: t, lineBreak: n, done: r } = this.cursor.next(this.skipCount)
        if (this.skipCount = 0, r) throw Error(`Ran out of text content when drawing inline views`)
        this.text = t
        let i = this.textOff = Math.min(e, t.length)
        return n ? null : t.slice(0, i)
      }
      let t = Math.min(this.text.length, this.textOff + e), n = this.text.slice(this.textOff, t)
      return this.textOff = t, n
    }
  },
  $r = [qr, Hr, Kr, Gr, Jr, Vr, Br]
for (let e = 0; e < $r.length; e++) $r[e].bucket = e
var ei = class {
    constructor(e) {
      this.view = e, this.buckets = $r.map(() => []), this.index = $r.map(() => 0), this.reused = new Map()
    }
    add(e) {
      let t = e.constructor.bucket, n = this.buckets[t]
      n.length < 6 ? n.push(e) : n[this.index[t] = (this.index[t] + 1) % 6] = e
    }
    find(e, t, n = 2) {
      let r = e.bucket, i = this.buckets[r], a = this.index[r]
      for (let e = 0; e < i.length; e++) {
        let o = (e + a) % i.length, s = i[o]
        if ((!t || t(s)) && !this.reused.has(s)) return i.splice(o, 1), o < a && this.index[r]--, this.reused.set(s, n), s
      }
      return null
    }
    findWidget(e, t, n) {
      let r = this.buckets[0]
      if (r.length) {
        for (let i = 0, a = 0;; i++) {
          if (i == r.length) {
            if (a) return null
            a = 1, i = 0
          }
          let o = r[i]
          if (!this.reused.has(o) && (a == 0 ? o.widget.compare(e) : o.widget.constructor == e.constructor && e.updateDOM(o.dom, this.view, o.widget))) {
            return r.splice(i, 1),
              i < this.index[0] && this.index[0]--,
              o.widget == e && o.length == t && (o.flags & 497) == n
                ? (this.reused.set(o, 1), o)
                : (this.reused.set(o, 2), new qr(o.dom, t, e, o.flags & -498 | n))
          }
        }
      }
    }
    reuse(e) {
      return this.reused.set(e, 1), e
    }
    maybeReuse(e, t = 2) {
      if (!this.reused.has(e)) return this.reused.set(e, t), e.dom
    }
    clear() {
      for (let e = 0; e < this.buckets.length; e++) this.buckets[e].length = this.index[e] = 0
    }
  },
  ti = class {
    constructor(e, t, n, r, i) {
      this.view = e,
        this.decorations = r,
        this.disallowBlockEffectsFor = i,
        this.openWidget = !1,
        this.openMarks = 0,
        this.cache = new ei(e),
        this.text = new Qr(e.state.doc),
        this.builder = new Zr(this.cache, new Br(e, e.contentDOM), R.iter(n)),
        this.cache.reused.set(t, 2),
        this.old = new Yr(t),
        this.reuseWalker = {
          skip: (e, t, n) => {
            if (this.cache.add(e), e.isComposite()) return !1
          },
          enter: (e) => this.cache.add(e),
          leave: () => {},
          break: () => {},
        }
    }
    run(e, t) {
      let n = t && this.getCompositionContext(t.text)
      for (let r = 0, i = 0, a = 0;;) {
        let o = a < e.length ? e[a++] : null, s = o ? o.fromA : this.old.root.length
        if (s > r) {
          let e = s - r
          this.preserve(e, !a, !o), r = s, i += e
        }
        if (!o) break
        t && o.fromA <= t.range.fromA && o.toA >= t.range.toA
          ? (this.forward(o.fromA, t.range.fromA, t.range.fromA < t.range.toA ? 1 : -1),
            this.emit(i, t.range.fromB),
            this.builder.flushBuffer(),
            this.cache.clear(),
            this.builder.addComposition(t, n),
            this.text.skip(t.range.toB - t.range.fromB),
            this.forward(t.range.fromA, o.toA),
            this.emit(t.range.toB, o.toB))
          : (this.forward(o.fromA, o.toA), this.emit(i, o.toB)),
          i = o.toB,
          r = o.toA
      }
      return this.builder.curLine && this.builder.endLine(), this.builder.root
    }
    preserve(e, t, n) {
      let r = oi(this.old), i = this.openMarks
      this.old.advance(e, n ? 1 : -1, {
        skip: (e, t, n) => {
          if (e.isWidget()) {
            if (this.openWidget) this.builder.continueWidget(n - t)
            else {
              let a = n > 0 || t < e.length ? qr.of(e.widget, this.view, n - t, e.flags & 496, this.cache.maybeReuse(e)) : this.cache.reuse(e)
              a.flags & 256
                ? (a.flags &= -2, this.builder.addBlockWidget(a))
                : (this.builder.ensureLine(null), this.builder.addInlineWidget(a, r, i), i = r.length)
            }
          } else if (e.isText()) {
            this.builder.ensureLine(null),
              !t && n == e.length && !this.cache.reused.has(e)
                ? this.builder.addText(e.text, r, i, this.cache.reuse(e))
                : (this.cache.add(e), this.builder.addText(e.text.slice(t, n), r, i)),
              i = r.length
          } else if (e.isLine()) e.flags &= -2, this.cache.reused.set(e, 1), this.builder.addLine(e)
          else if (e instanceof Jr) this.cache.add(e)
          else if (e instanceof Gr) this.builder.ensureLine(null), this.builder.addMark(e, r, i), this.cache.reused.set(e, 1), i = r.length
          else return !1
          this.openWidget = !1
        },
        enter: (e) => {
          e.isLine() ? this.builder.addLineStart(e.attrs, this.cache.maybeReuse(e)) : (this.cache.add(e), e instanceof Gr && r.unshift(e.mark)),
            this.openWidget = !1
        },
        leave: (e) => {
          e.isLine() ? r.length &&= i = 0 : e instanceof Gr && (r.shift(), i = Math.min(i, r.length))
        },
        break: () => {
          this.builder.addBreak(), this.openWidget = !1
        },
      }), this.text.skip(e)
    }
    emit(e, t) {
      let n = null,
        r = this.builder,
        i = -1,
        a = R.spans(this.decorations, e, t, {
          point: (e, t, a, o, s, c) => {
            if (a instanceof en) {
              if (this.disallowBlockEffectsFor[c]) {
                if (a.block) throw RangeError(`Block decorations may not be specified via plugins`)
                if (t > this.view.state.doc.lineAt(e).to) throw RangeError(`Decorations that replace line breaks may not be specified via plugins`)
              }
              if (i = o.length, s > o.length) r.continueWidget(t - e)
              else {
                let i = a.widget || (a.block ? ci.block : ci.inline), c = ri(a), l = this.cache.findWidget(i, t - e, c) || qr.of(i, this.view, t - e, c)
                a.block ? (a.startSide > 0 && r.addLineStartIfNotCovered(n), r.addBlockWidget(l)) : (r.ensureLine(n), r.addInlineWidget(l, o, s))
              }
              n = null
            } else n = ai(n, a)
            t > e && this.text.skip(t - e)
          },
          span: (e, t, a, o) => {
            for (let i = e; i < t;) {
              let s = this.text.next(Math.min(512, t - i))
              s == null ? (r.addLineStartIfNotCovered(n), r.addBreak(), i++) : (r.ensureLine(n), r.addText(s, a, i == e ? o : a.length), i += s.length),
                n = null
            }
            i = a.length
          },
        })
      i > -1 && (this.openWidget = a > i), this.openWidget || r.addLineStartIfNotCovered(n), this.openMarks = a
    }
    forward(e, t, n = 1) {
      t - e <= 10
        ? this.old.advance(t - e, n, this.reuseWalker)
        : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(t - e - 10, -1), this.old.advance(5, n, this.reuseWalker))
    }
    getCompositionContext(e) {
      let t = [], n = null
      for (let r = e.parentNode;; r = r.parentNode) {
        let e = G.get(r)
        if (r == this.view.contentDOM) break
        e instanceof Gr ? t.push(e) : e?.isLine() ? n = e : e instanceof Vr ||
          (r.nodeName == `DIV` && !n ? n = new Hr(r, ii) : n || t.push(Gr.of(new Qt({ tagName: r.nodeName.toLowerCase(), attributes: Yt(r) }), r)))
      }
      return n ? { line: n, marks: t } : null
    }
  }
function ni(e, t) {
  let n = (e) => {
    for (let r of e.children) if ((t ? r.isText() : r.length) || n(r)) return !0
    return !1
  }
  return n(e)
}
function ri(e) {
  let t = e.isReplace ? (e.startSide < 0 ? 64 : 0) | (e.endSide > 0 ? 128 : 0) : e.startSide > 0 ? 32 : 16
  return e.block && (t |= 256), t
}
var ii = { class: `cm-line` }
function ai(e, t) {
  let n = t.spec.attributes, r = t.spec.class
  return !n && !r || (e ||= { class: `cm-line` }, n && Wt(n, e), r && (e.class += ` ` + r)), e
}
function oi(e) {
  let t = []
  for (let n = e.parents.length; n > 1; n--) {
    let r = n == e.parents.length ? e.tile : e.parents[n].tile
    r instanceof Gr && t.push(r.mark)
  }
  return t
}
function si(e) {
  let t = G.get(e)
  return t && t.setDOM(e.cloneNode()), e
}
var ci = class extends Xt {
  constructor(e) {
    super(), this.tag = e
  }
  eq(e) {
    return e.tag == this.tag
  }
  toDOM() {
    return document.createElement(this.tag)
  }
  updateDOM(e) {
    return e.nodeName.toLowerCase() == this.tag
  }
  get isHidden() {
    return !0
  }
}
ci.inline = new ci(`span`), ci.block = new ci(`div`)
var li = new class extends Xt {
    toDOM() {
      return document.createElement(`br`)
    }
    get isHidden() {
      return !0
    }
    get editable() {
      return !0
    }
  }(),
  ui = class {
    constructor(e) {
      this.view = e,
        this.decorations = [],
        this.blockWrappers = [],
        this.dynamicDecorationMap = [!1],
        this.domChanged = null,
        this.hasComposition = null,
        this.editContextFormatting = V.none,
        this.lastCompositionAfterCursor = !1,
        this.minWidth = 0,
        this.minWidthFrom = 0,
        this.minWidthTo = 0,
        this.impreciseAnchor = null,
        this.impreciseHead = null,
        this.forceSelection = !1,
        this.lastUpdate = Date.now(),
        this.updateDeco(),
        this.tile = new Br(e, e.contentDOM),
        this.updateInner([new Fr(0, 0, 0, e.state.doc.length)], null)
    }
    update(e) {
      let t = e.changedRanges
      this.minWidth > 0 && t.length &&
      (t.every(({ fromA: e, toA: t }) => t < this.minWidthFrom || e > this.minWidthTo)
        ? (this.minWidthFrom = e.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = e.changes.mapPos(this.minWidthTo, 1))
        : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(e)
      let n = -1
      this.view.inputState.composing >= 0 && !this.view.observer.editContext &&
        (this.domChanged?.newSel
          ? n = this.domChanged.newSel.head
          : !xi(e.changes, this.hasComposition) && !e.selectionSet && (n = e.state.selection.main.head))
      let r = n > -1 ? mi(this.view, e.changes, n) : null
      if (this.domChanged = null, this.hasComposition) {
        let { from: n, to: r } = this.hasComposition
        t = new Fr(n, r, e.changes.mapPos(n, -1), e.changes.mapPos(r, 1)).addToSet(t.slice())
      }
      this.hasComposition = r ? { from: r.range.fromB, to: r.range.toB } : null,
        (B.ie || B.chrome) && !r && e && e.state.doc.lines != e.startState.doc.lines && (this.forceSelection = !0)
      let i = this.decorations, a = this.blockWrappers
      this.updateDeco()
      let o = _i(i, this.decorations, e.changes)
      o.length && (t = Fr.extendWithRanges(t, o))
      let s = yi(a, this.blockWrappers, e.changes)
      return s.length && (t = Fr.extendWithRanges(t, s)),
        r && !t.some((e) => e.fromA <= r.range.fromA && e.toA >= r.range.toA) && (t = r.range.addToSet(t.slice())),
        this.tile.flags & 2 && t.length == 0 ? !1 : (this.updateInner(t, r), e.transactions.length && (this.lastUpdate = Date.now()), !0)
    }
    updateInner(e, t) {
      this.view.viewState.mustMeasureContent = !0
      let { observer: n } = this.view
      n.ignore(() => {
        if (t || e.length) {
          let n = this.tile, r = new ti(this.view, n, this.blockWrappers, this.decorations, this.dynamicDecorationMap)
          t && G.get(t.text) && r.cache.reused.set(G.get(t.text), 2), this.tile = r.run(e, t), di(n, r.cache.reused)
        }
        this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + `px`,
          this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + `px` : ``
        let r = B.chrome || B.ios ? { node: n.selectionRange.focusNode, written: !1 } : void 0
        this.tile.sync(r),
          r && (r.written || n.selectionRange.focusNode != r.node || !this.tile.dom.contains(r.node)) && (this.forceSelection = !0),
          this.tile.dom.style.height = ``
      })
      let r = []
      if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length) {
        for (let e of this.tile.children) e.isWidget() && e.widget instanceof Si && r.push(e.dom)
      }
      n.updateGaps(r)
    }
    updateEditContextFormatting(e) {
      this.editContextFormatting = this.editContextFormatting.map(e.changes)
      for (let t of e.transactions) for (let e of t.effects) e.is(gr) && (this.editContextFormatting = e.value)
    }
    updateSelection(e = !1, t = !1) {
      ;(e || !this.view.observer.selectionRange.focusNode) && this.view.observer.readSelectionRange()
      let { dom: n } = this.tile,
        r = this.view.root.activeElement,
        i = r == n,
        a = !i && !(this.view.state.facet(vr) || n.tabIndex > -1) && ln(n, this.view.observer.selectionRange) && !(r && n.contains(r))
      if (!(i || t || a)) return
      let o = this.forceSelection
      this.forceSelection = !1
      let s = this.view.state.selection.main, c, l
      if (
        s.empty
          ? l = c = this.inlineDOMNearPos(s.anchor, s.assoc || 1)
          : (l = this.inlineDOMNearPos(s.head, s.head == s.from ? 1 : -1), c = this.inlineDOMNearPos(s.anchor, s.anchor == s.from ? 1 : -1)),
          B.gecko && s.empty && !this.hasComposition && fi(c)
      ) {
        let e = document.createTextNode(``)
        this.view.observer.ignore(() => c.node.insertBefore(e, c.node.childNodes[c.offset] || null)), c = l = new Pn(e, 0), o = !0
      }
      let u = this.view.observer.selectionRange
      !o && u.focusNode &&
        (dn(c.node, c.offset, u.anchorNode, u.anchorOffset) && dn(l.node, l.offset, u.focusNode, u.focusOffset) || this.suppressWidgetCursorChange(u, s)) ||
      (this.view.observer.ignore(() => {
        B.android && B.chrome && n.contains(u.focusNode) && bi(u.focusNode, n) && (n.blur(), n.focus({ preventScroll: !0 }))
        let e = sn(this.view.root)
        if (e) {
          if (s.empty) {
            if (B.gecko) {
              let e = hi(c.node, c.offset)
              if (e && e != 3) {
                let t = (e == 1 ? Mn : Nn)(c.node, c.offset)
                t && (c = new Pn(t.node, t.offset))
              }
            }
            e.collapse(c.node, c.offset), s.bidiLevel != null && e.caretBidiLevel !== void 0 && (e.caretBidiLevel = s.bidiLevel)
          } else if (e.extend) {
            e.collapse(c.node, c.offset)
            try {
              e.extend(l.node, l.offset)
            } catch {}
          } else {
            let t = document.createRange()
            s.anchor > s.head && ([c, l] = [l, c]), t.setEnd(l.node, l.offset), t.setStart(c.node, c.offset), e.removeAllRanges(), e.addRange(t)
          }
        }
        a && this.view.root.activeElement == n && (n.blur(), r && r.focus())
      }),
        this.view.observer.setSelectionRange(c, l)),
        this.impreciseAnchor = c.precise ? null : new Pn(u.anchorNode, u.anchorOffset),
        this.impreciseHead = l.precise ? null : new Pn(u.focusNode, u.focusOffset)
    }
    suppressWidgetCursorChange(e, t) {
      return this.hasComposition && t.empty && dn(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset) &&
        this.posFromDOM(e.focusNode, e.focusOffset) == t.head
    }
    enforceCursorAssoc() {
      if (this.hasComposition) return
      let { view: e } = this, t = e.state.selection.main, n = sn(e.root), { anchorNode: r, anchorOffset: i } = e.observer.selectionRange
      if (!n || !t.empty || !t.assoc || !n.modify) return
      let a = this.lineAt(t.head, t.assoc)
      if (!a) return
      let o = a.posAtStart
      if (t.head == o || t.head == o + a.length) return
      let s = this.coordsAt(t.head, -1), c = this.coordsAt(t.head, 1)
      if (!s || !c || s.bottom > c.top) return
      let l = this.domAtPos(t.head + t.assoc, t.assoc)
      n.collapse(l.node, l.offset), n.modify(`move`, t.assoc < 0 ? `forward` : `backward`, `lineboundary`), e.observer.readSelectionRange()
      let u = e.observer.selectionRange
      e.docView.posFromDOM(u.anchorNode, u.anchorOffset) != t.from && n.collapse(r, i)
    }
    posFromDOM(e, t) {
      let n = this.tile.nearest(e)
      if (!n) return this.tile.dom.compareDocumentPosition(e) & 2 ? 0 : this.view.state.doc.length
      let r = n.posAtStart
      if (n.isComposite()) {
        let i
        if (e == n.dom) i = n.dom.childNodes[t]
        else {
          let r = hn(e) == 0 ? 0 : t == 0 ? -1 : 1
          for (;;) {
            let t = e.parentNode
            if (t == n.dom) break
            r == 0 && t.firstChild != t.lastChild && (r = e == t.firstChild ? -1 : 1), e = t
          }
          i = r < 0 ? e : e.nextSibling
        }
        if (i == n.dom.firstChild) return r
        for (; i && !G.get(i);) i = i.nextSibling
        if (!i) return r + n.length
        for (let e = 0, t = r;; e++) {
          let r = n.children[e]
          if (r.dom == i) return t
          t += r.length + r.breakAfter
        }
      } else if (n.isText()) return e == n.dom ? r + t : r + (t ? n.length : 0)
      else return r
    }
    domAtPos(e, t) {
      let { tile: n, offset: r } = this.tile.resolveBlock(e, t)
      return n.isWidget() ? n.domPosFor(r, t) : n.domIn(r, t)
    }
    inlineDOMNearPos(e, t) {
      let n, r = -1, i = !1, a, o = -1, s = !1
      return this.tile.blockTiles((t, c) => {
        if (t.isWidget()) {
          if (t.flags & 32 && c >= e) return !0
          t.flags & 16 && (i = !0)
        } else {
          let l = c + t.length
          if (c <= e && (n = t, r = e - c, i = l < e), l >= e && !a && (a = t, o = e - c, s = c > e), c > e && a) return !0
        }
      }),
        !n && !a ? this.domAtPos(e, t) : (i && a ? n = null : s && n && (a = null), n && t < 0 || !a ? n.domIn(r, t) : a.domIn(o, t))
    }
    coordsAt(e, t, n) {
      let { tile: r, offset: i } = this.tile.resolveBlock(e, t)
      return r.isWidget() ? r.widget instanceof Si ? null : r.coordsInWidget(i, t, !0) : r.coordsIn(i, t, n)
    }
    lineAt(e, t) {
      let { tile: n } = this.tile.resolveBlock(e, t)
      return n.isLine() ? n : null
    }
    coordsForChar(e) {
      let { tile: t, offset: n } = this.tile.resolveBlock(e, 1)
      if (!t.isLine()) return null
      function r(e, t) {
        if (e.isComposite()) {
          for (let n of e.children) {
            if (n.length >= t) {
              let e = r(n, t)
              if (e) return e
            }
            if (t -= n.length, t < 0) break
          }
        } else if (e.isText() && t < e.length) {
          let n = b(e.text, t)
          if (n == t) return null
          let r = Dn(e.dom, t, n).getClientRects()
          for (let e = 0; e < r.length; e++) {
            let t = r[e]
            if (e == r.length - 1 || t.top < t.bottom && t.left < t.right) return t
          }
        }
        return null
      }
      return r(t, n)
    }
    measureVisibleLineHeights(e) {
      let t = [],
        { from: n, to: r } = e,
        i = this.view.contentDOM.clientWidth,
        a = i > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
        o = -1,
        s = this.view.textDirection == U.LTR,
        c = 0,
        l = (e, u, d) => {
          for (let f = 0; f < e.children.length && !(u > r); f++) {
            let r = e.children[f], p = u + r.length, m = r.dom.getBoundingClientRect(), { height: h } = m
            if (d && !f && (c += m.top - d.top), r instanceof Vr) p > n && l(r, u, m)
            else if (u >= n && (c > 0 && t.push(-c), t.push(h + c), c = 0, a)) {
              let e = r.dom.lastChild, t = e ? un(e) : []
              if (t.length) {
                let e = t[t.length - 1], n = s ? e.right - m.left : m.right - e.left
                n > o && (o = n, this.minWidth = i, this.minWidthFrom = u, this.minWidthTo = p)
              }
            }
            d && f == e.children.length - 1 && (c += d.bottom - m.bottom), u = p + r.breakAfter
          }
        }
      return l(this.tile, 0, null), t
    }
    textDirectionAt(e) {
      let { tile: t } = this.tile.resolveBlock(e, 1)
      return getComputedStyle(t.dom).direction == `rtl` ? U.RTL : U.LTR
    }
    measureTextSize() {
      let e = this.tile.blockTiles((e) => {
        if (e.isLine() && e.children.length && e.length <= 20) {
          let t = 0, n
          for (let r of e.children) {
            if (!r.isText() || /[^ -~]/.test(r.text)) return
            let e = un(r.dom)
            if (e.length != 1) return
            t += e[0].width, n = e[0].height
          }
          if (t) return { lineHeight: e.dom.getBoundingClientRect().height, charWidth: t / e.length, textHeight: n }
        }
      })
      if (e) return e
      let t = document.createElement(`div`), n, r, i
      return t.className = `cm-line`,
        t.style.width = `99999px`,
        t.style.position = `absolute`,
        t.textContent = `abc def ghi jkl mno pqr stu`,
        this.view.observer.ignore(() => {
          this.tile.dom.appendChild(t)
          let e = un(t.firstChild)[0]
          n = t.getBoundingClientRect().height, r = e && e.width ? e.width / 27 : 7, i = e && e.height ? e.height : n, t.remove()
        }),
        { lineHeight: n, charWidth: r, textHeight: i }
    }
    computeBlockGapDeco() {
      let e = [], t = this.view.viewState
      for (let n = 0, r = 0;; r++) {
        let i = r == t.viewports.length ? null : t.viewports[r], a = i ? i.from - 1 : this.view.state.doc.length
        if (a > n) {
          let r = (t.lineBlockAt(a).bottom - t.lineBlockAt(n).top) / this.view.scaleY
          e.push(V.replace({ widget: new Si(r), block: !0, inclusive: !0, isBlockGap: !0 }).range(n, a))
        }
        if (!i) break
        n = i.to + 1
      }
      return V.set(e)
    }
    updateDeco() {
      let e = 1,
        t = this.view.state.facet(Tr).map((t) => (this.dynamicDecorationMap[e++] = typeof t == `function`) ? t(this.view) : t),
        n = !1,
        r = this.view.state.facet(Dr).map((e, t) => {
          let r = typeof e == `function`
          return r && (n = !0), r ? e(this.view) : e
        })
      for (
        r.length && (this.dynamicDecorationMap[e++] = n, t.push(R.join(r))),
          this.decorations = [this.editContextFormatting, ...t, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco];
        e < this.decorations.length;
      ) this.dynamicDecorationMap[e++] = !1
      this.blockWrappers = this.view.state.facet(Er).map((e) => typeof e == `function` ? e(this.view) : e)
    }
    scrollIntoView(e) {
      if (e.isSnapshot) {
        let t = this.view.viewState.lineBlockAt(e.range.head)
        this.view.scrollDOM.scrollTop = t.top - e.yMargin, this.view.scrollDOM.scrollLeft = e.xMargin
        return
      }
      for (let t of this.view.state.facet(pr)) {
        try {
          if (t(this.view, e.range, e)) return !0
        } catch (e) {
          _r(this.view.state, e, `scroll handler`)
        }
      }
      let { range: t } = e, n = this.coordsAt(t.head, t.assoc || (t.head > t.anchor ? -1 : 1)), r
      if (!n) return
      !t.empty && (r = this.coordsAt(t.anchor, t.anchor > t.head ? -1 : 1)) &&
        (n = { left: Math.min(n.left, r.left), top: Math.min(n.top, r.top), right: Math.max(n.right, r.right), bottom: Math.max(n.bottom, r.bottom) })
      let i = Nr(this.view),
        a = { left: n.left - i.left, top: n.top - i.top, right: n.right + i.right, bottom: n.bottom + i.bottom },
        { offsetWidth: o, offsetHeight: s } = this.view.scrollDOM
      if (
        yn(
          this.view.scrollDOM,
          a,
          t.head < t.anchor ? -1 : 1,
          e.x,
          e.y,
          Math.max(Math.min(e.xMargin, o), -o),
          Math.max(Math.min(e.yMargin, s), -s),
          this.view.textDirection == U.LTR,
        ),
          window.visualViewport && window.innerHeight - window.visualViewport.height > 1 &&
          (n.top > window.visualViewport.offsetTop + window.visualViewport.height || n.bottom < window.visualViewport.offsetTop)
      ) {
        let e = this.view.docView.lineAt(t.head, 1)
        if (e) {
          let t = Sn(e.dom)
          e.dom.scrollIntoView({ block: `nearest` }), Cn(t, !1)
        }
      }
    }
    lineHasWidget(e) {
      let t = (e) => e.isWidget() || e.children.some(t)
      return t(this.tile.resolveBlock(e, 1).tile)
    }
    destroy() {
      di(this.tile)
    }
  }
function di(e, t) {
  let n = t?.get(e)
  if (n != 1) {
    n ?? e.destroy()
    for (let n of e.children) di(n, t)
  }
}
function fi(e) {
  return H(e.node) && e.node.firstChild && (e.offset == 0 || e.node.childNodes[e.offset - 1].contentEditable == `false`) &&
    (e.offset == e.node.childNodes.length || e.node.childNodes[e.offset].contentEditable == `false`)
}
function pi(e, t) {
  let n = e.observer.selectionRange
  if (!n.focusNode) return null
  let r = Mn(n.focusNode, n.focusOffset), i = Nn(n.focusNode, n.focusOffset), a = r || i
  if (i && r && i.node != r.node) {
    let t = G.get(i.node)
    if (!t || t.isText() && t.text != i.node.nodeValue) a = i
    else if (e.docView.lastCompositionAfterCursor) {
      let e = G.get(r.node)
      !e || e.isText() && e.text != r.node.nodeValue || (a = i)
    }
  }
  if (e.docView.lastCompositionAfterCursor = a != r, !a) return null
  let o = t - a.offset
  return { from: o, to: o + a.node.nodeValue.length, node: a.node }
}
function mi(e, t, n) {
  let r = pi(e, n)
  if (!r) return null
  let { node: i, from: a, to: o } = r, s = i.nodeValue
  if (/[\n\r]/.test(s) || e.state.doc.sliceString(r.from, r.to) != s) return null
  let c = t.invertedDesc
  return { range: new Fr(c.mapPos(a), c.mapPos(o), a, o), text: i }
}
function hi(e, t) {
  return H(e)
    ? (t && e.childNodes[t - 1].contentEditable == `false` ? 1 : 0) | (t < e.childNodes.length && e.childNodes[t].contentEditable == `false` ? 2 : 0)
    : 0
}
var gi = class {
  constructor() {
    this.changes = []
  }
  compareRange(e, t) {
    rn(e, t, this.changes)
  }
  comparePoint(e, t) {
    rn(e, t, this.changes)
  }
  boundChange(e) {
    rn(e, e, this.changes)
  }
}
function _i(e, t, n) {
  let r = new gi()
  return R.compare(e, t, n, r), r.changes
}
var vi = class {
  constructor() {
    this.changes = []
  }
  compareRange(e, t) {
    rn(e, t, this.changes)
  }
  comparePoint() {}
  boundChange(e) {
    rn(e, e, this.changes)
  }
}
function yi(e, t, n) {
  let r = new vi()
  return R.compare(e, t, n, r), r.changes
}
function bi(e, t) {
  for (let n = e; n && n != t; n = n.assignedSlot || n.parentNode) if (H(n) && n.contentEditable == `false`) return !0
  return !1
}
function xi(e, t) {
  let n = !1
  return t && e.iterChangedRanges((e, r) => {
    e < t.to && r > t.from && (n = !0)
  }),
    n
}
var Si = class extends Xt {
  constructor(e) {
    super(), this.height = e
  }
  toDOM() {
    let e = document.createElement(`div`)
    return e.className = `cm-gap`, this.updateDOM(e), e
  }
  eq(e) {
    return e.height == this.height
  }
  updateDOM(e) {
    return e.style.height = this.height + `px`, !0
  }
  get editable() {
    return !0
  }
  get estimatedHeight() {
    return this.height
  }
  ignoreEvent() {
    return !1
  }
}
function Ci(e, t, n = 1) {
  let r = e.charCategorizer(t), i = e.doc.lineAt(t), a = t - i.from
  if (i.length == 0) return A.cursor(t)
  a == 0 ? n = 1 : a == i.length && (n = -1)
  let o = a, s = a
  n < 0 ? o = b(i.text, a, !1) : s = b(i.text, a)
  let c = r(i.text.slice(o, s))
  for (; o > 0;) {
    let e = b(i.text, o, !1)
    if (r(i.text.slice(e, o)) != c) break
    o = e
  }
  for (; s < i.length;) {
    let e = b(i.text, s)
    if (r(i.text.slice(s, e)) != c) break
    s = e
  }
  return A.undirectionalRange(o + i.from, s + i.from)
}
function wi(e, t, n, r, i) {
  let a = Math.round((r - t.left) * e.defaultCharacterWidth)
  if (e.lineWrapping && n.height > e.defaultLineHeight * 1.5) {
    let t = e.viewState.heightOracle.textHeight, r = Math.floor((i - n.top - (e.defaultLineHeight - t) * .5) / t)
    a += r * e.viewState.heightOracle.lineLength
  }
  let o = e.state.sliceDoc(n.from, n.to)
  return n.from + gt(o, a, e.state.tabSize)
}
function Ti(e, t, n) {
  let r = e.lineBlockAt(t)
  if (Array.isArray(r.type)) {
    let e
    for (let i of r.type) {
      if (i.from > t) break
      if (!(i.to < t)) {
        if (i.from < t && i.to > t) return i
        ;(!e || i.type == Zt.Text && (e.type != i.type || (n < 0 ? i.from < t : i.to > t))) && (e = i)
      }
    }
    return e || r
  }
  return r
}
function Ei(e, t, n, r) {
  let i = Ti(e, t.head, t.assoc || -1),
    a = !r || i.type != Zt.Text || !(e.lineWrapping || i.widgetLineBreaks) ? null : e.coordsAtPos(t.assoc < 0 && t.head > i.from ? t.head - 1 : t.head)
  if (a) {
    let t = e.dom.getBoundingClientRect(),
      r = e.textDirectionAt(i.from),
      o = e.posAndSideAtCoords({ x: n == (r == U.LTR) ? t.right - 1 : t.left + 1, y: (a.top + a.bottom) / 2 })
    if (o) return A.cursor(o.pos, o.assoc)
  }
  return A.cursor(n ? i.to : i.from, n ? 1 : -1)
}
function Di(e, t, n, r) {
  let i = e.state.doc.lineAt(t.head), a = e.bidiSpans(i), o = e.textDirectionAt(i.from)
  for (let s = t, c = null;;) {
    let t = er(i, a, o, s, n), l = $n
    if (!t) {
      if (i.number == (n ? e.state.doc.lines : 1)) return s
      l = `
`,
        i = e.state.doc.line(i.number + (n ? 1 : -1)),
        a = e.bidiSpans(i),
        t = n ? A.cursor(i.from, -1) : A.cursor(i.to, 1)
    }
    if (!c) {
      if (!r) return t
      c = r(l)
    } else if (!c(l)) return s
    s = t
  }
}
function Oi(e, t, n) {
  let r = e.state.charCategorizer(t), i = r(n)
  return (e) => {
    let t = r(e)
    return i == I.Space && (i = t), i == t
  }
}
function ki(e, t, n, r) {
  let i = t.head, a = n ? 1 : -1
  if (i == (n ? e.state.doc.length : 0)) return A.cursor(i, t.assoc)
  let o = t.goalColumn,
    s,
    c = e.contentDOM.getBoundingClientRect(),
    l = e.coordsAtPos(i, t.assoc || ((t.empty ? n : t.head == t.from) ? 1 : -1)),
    u = e.documentTop
  if (l) o ??= l.left - c.left, s = a < 0 ? l.top : l.bottom
  else {
    let t = e.viewState.lineBlockAt(i)
    o ??= Math.min(c.right - c.left, e.defaultCharacterWidth * (i - t.from)), s = (a < 0 ? t.top : t.bottom) + u
  }
  let d = c.left + o, f = e.viewState.heightOracle.textHeight >> 1, p = r ?? f
  for (let t = 0;; t += f) {
    let r = s + (p + t) * a, i = Pi(e, { x: d, y: r }, !1, a)
    if (n ? r > c.bottom : r < c.top) return A.cursor(i.pos, i.assoc)
    let l = e.coordsAtPos(i.pos, i.assoc), u = l ? (l.top + l.bottom) / 2 : 0
    if (!l || (n ? u > s : u < s)) return A.cursor(i.pos, i.assoc, void 0, o)
  }
}
function Ai(e, t, n) {
  for (;;) {
    let r = 0
    for (let i of e) {
      i.between(t - 1, t + 1, (e, i, a) => {
        if (t > e && t < i) {
          let a = r || n || (t - e < i - t ? -1 : 1)
          t = a < 0 ? e : i, r = a
        }
      })
    }
    if (!r) return t
  }
}
function ji(e, t) {
  let n = null
  for (let r = 0; r < t.ranges.length; r++) {
    let i = t.ranges[r], a = null
    if (i.empty) {
      let t = Ai(e, i.from, 0)
      t != i.from && (a = A.cursor(t, -1))
    } else {
      let t = Ai(e, i.from, -1), n = Ai(e, i.to, 1)
      ;(t != i.from || n != i.to) && (a = i.undirectional ? A.undirectionalRange(i.from, i.to) : A.range(i.from == i.anchor ? t : n, i.from == i.head ? t : n))
    }
    a && (n ||= t.ranges.slice(), n[r] = a)
  }
  return n ? A.create(n, t.mainIndex) : t
}
function Mi(e, t, n) {
  let r = Ai(e.state.facet(Or).map((t) => t(e)), n.from, t.head > n.from ? -1 : 1)
  return r == n.from ? n : A.cursor(r, r < n.from ? 1 : -1)
}
var Ni = class {
  constructor(e, t) {
    this.pos = e, this.assoc = t
  }
}
function Pi(e, t, n, r) {
  let i = e.contentDOM.getBoundingClientRect(), a = i.top + e.viewState.paddingTop, { x: o, y: s } = t, c = s - a, l
  for (;;) {
    if (c < 0) return new Ni(0, 1)
    if (c > e.viewState.docHeight) return new Ni(e.state.doc.length, -1)
    if (l = e.elementAtHeight(c), r == null) break
    if (l.type == Zt.Text) {
      if (r < 0 ? l.to < e.viewport.from : l.from > e.viewport.to) break
      let t = e.docView.coordsAt(r < 0 ? l.from : l.to, r > 0 ? -1 : 1)
      if (t && (r < 0 ? t.top <= c + a : t.bottom >= c + a)) break
    }
    let t = e.viewState.heightOracle.textHeight / 2
    c = r > 0 ? l.bottom + t : l.top - t
  }
  if (e.viewport.from >= l.to || e.viewport.to <= l.from) {
    if (n) return null
    if (l.type == Zt.Text) {
      let t = wi(e, i, l, o, s)
      return new Ni(t, t == l.from ? 1 : -1)
    }
  }
  if (l.type != Zt.Text) return c < (l.top + l.bottom) / 2 ? new Ni(l.from, 1) : new Ni(l.to, -1)
  let u = e.docView.lineAt(l.from, 2)
  return u && u.length == l.length || (u = e.docView.lineAt(l.from, -2)), new Fi(e, o, s, e.textDirectionAt(l.from)).scanTile(u, l.from)
}
var Fi = class {
    constructor(e, t, n, r) {
      this.view = e, this.x = t, this.y = n, this.baseDir = r, this.line = null, this.spans = null
    }
    bidiSpansAt(e) {
      return (!this.line || this.line.from > e || this.line.to < e) && (this.line = this.view.state.doc.lineAt(e), this.spans = this.view.bidiSpans(this.line)),
        this
    }
    baseDirAt(e, t) {
      let { line: n, spans: r } = this.bidiSpansAt(e)
      return r[Wn.find(r, e - n.from, -1, t)].level == this.baseDir
    }
    dirAt(e, t) {
      let { line: n, spans: r } = this.bidiSpansAt(e)
      return r[Wn.find(r, e - n.from, -1, t)].dir
    }
    bidiIn(e, t) {
      let { spans: n, line: r } = this.bidiSpansAt(e)
      return n.length > 1 || n.length && (n[0].level != this.baseDir || n[0].to + r.from < t)
    }
    scan(e, t, n = !1) {
      let r = 0, i = e.length - 1, a = new Set(), o = this.bidiIn(e[0], e[i]), s, c, l = -1, u = 1e9, d
      search: for (; r < i;) {
        let n = i - r, f = r + i >> 1
        adjust: if (a.has(f)) {
          for (let e = 1; e < n; e++) {
            let t = f + e
            if (t >= i && (t -= n), !a.has(t)) {
              f = t
              break adjust
            }
          }
          break search
        }
        a.add(f)
        let p = t(f), m = 0
        if (p) {
          for (let e = 0; e < p.length; e++) {
            let t = p[e]
            if (!(t.width == 0 && p.length > 1)) {
              if (t.bottom < this.y) (!s || s.bottom < t.bottom) && (s = t), m = 1
              else if (t.top > this.y) (!c || c.top > t.top) && (c = t), m = -1
              else {
                let e = t.left > this.x ? this.x - t.left : t.right < this.x ? this.x - t.right : 0, n = Math.abs(e)
                n < u && (l = f, u = n, d = t), e && (m = e < 0 == (this.baseDir == U.LTR) ? -1 : 1)
              }
            }
          }
        }
        m == -1 && (!o || this.baseDirAt(e[f], 1)) ? i = f : m == 1 && (!o || this.baseDirAt(e[f + 1], -1)) && (r = f + 1)
      }
      if (!d) {
        if (!c && !s) return { i: 0, after: !1 }
        let n = s && (!c || this.y - s.bottom < c.top - this.y) ? s : c
        return this.y = (n.top + n.bottom) / 2, this.scan(e, t, !0)
      }
      if (u && !n) {
        let { top: n, bottom: r } = d
        if (s && s.bottom > (n + n + r) / 3) return this.y = s.bottom - 1, this.scan(e, t, !0)
        if (c && c.top < (n + r + r) / 3) return this.y = c.top + 1, this.scan(e, t, !0)
      }
      let f = (o ? this.dirAt(e[l], 1) : this.baseDir) == U.LTR
      return { i: l, after: this.x > (d.left + d.right) / 2 == f }
    }
    scanText(e, t) {
      let n = []
      for (let r = 0; r < e.length; r = b(e.text, r)) n.push(t + r)
      n.push(t + e.length)
      let r = this.scan(n, (r) => {
        let i = n[r] - t, a = n[r + 1] - t
        return Dn(e.dom, i, a).getClientRects()
      })
      return r.after ? new Ni(n[r.i + 1], -1) : new Ni(n[r.i], 1)
    }
    scanTile(e, t) {
      if (!e.length) return new Ni(t, 1)
      if (e.children.length == 1) {
        let n = e.children[0]
        if (n.isText()) return this.scanText(n, t)
        if (n.isComposite()) return this.scanTile(n, t)
      }
      let n = [t]
      for (let r = 0, i = t; r < e.children.length; r++) n.push(i += e.children[r].length)
      let r = this.scan(n, (t) => {
          let n = e.children[t]
          return n.flags & 48 ? null : (H(n.dom) ? n.dom : Dn(n.dom, 0, n.length)).getClientRects()
        }),
        i = e.children[r.i],
        a = n[r.i]
      return i.isText() ? this.scanText(i, a) : i.isComposite() ? this.scanTile(i, a) : r.after ? new Ni(n[r.i + 1], -1) : new Ni(a, 1)
    }
  },
  Ii = `￿`,
  Li = class {
    constructor(e, t) {
      this.points = e, this.view = t, this.text = ``, this.lineSeparator = t.state.facet(L.lineSeparator)
    }
    append(e) {
      this.text += e
    }
    lineBreak() {
      this.text += Ii
    }
    readRange(e, t) {
      if (!e) return this
      let n = e.parentNode
      for (let r = e;;) {
        this.findPointBefore(n, r)
        let e = this.text.length
        this.readNode(r)
        let i = G.get(r), a = r.nextSibling
        if (a == t) {
          i?.breakAfter && !a && n != this.view.contentDOM && this.lineBreak()
          break
        }
        let o = G.get(a)
        ;(i && o ? i.breakAfter : (i ? i.breakAfter : pn(r)) || pn(a) && (r.nodeName != `BR` || i?.isWidget()) && this.text.length > e) && !zi(a, t) &&
          this.lineBreak(),
          r = a
      }
      return this.findPointBefore(n, t), this
    }
    readTextNode(e) {
      let t = e.nodeValue
      for (let n of this.points) n.node == e && (n.pos = this.text.length + Math.min(n.offset, t.length))
      for (let n = 0, r = this.lineSeparator ? null : /\r\n?|\n/g;;) {
        let i = -1, a = 1, o
        if (
          this.lineSeparator ? (i = t.indexOf(this.lineSeparator, n), a = this.lineSeparator.length) : (o = r.exec(t)) && (i = o.index, a = o[0].length),
            this.append(t.slice(n, i < 0 ? t.length : i)),
            i < 0
        ) break
        if (this.lineBreak(), a > 1) { for (let t of this.points) t.node == e && t.pos > this.text.length && (t.pos -= a - 1) }
        n = i + a
      }
    }
    readNode(e) {
      let t = G.get(e), n = t && t.overrideDOMText
      if (n != null) {
        this.findPointInside(e, n.length)
        for (let e = n.iter(); !e.next().done;) e.lineBreak ? this.lineBreak() : this.append(e.value)
      } else on(e) ? this.readTextNode(e) : e.nodeName == `BR` ? e.nextSibling && this.lineBreak() : H(e) && this.readRange(e.firstChild, null)
    }
    findPointBefore(e, t) {
      for (let n of this.points) n.node == e && e.childNodes[n.offset] == t && (n.pos = this.text.length)
    }
    findPointInside(e, t) {
      for (let n of this.points) (on(e) ? n.node == e : e.contains(n.node)) && (n.pos = this.text.length + (Ri(e, n.node, n.offset) ? t : 0))
    }
  }
function Ri(e, t, n) {
  for (;;) {
    if (!t || n < hn(t)) return !1
    if (t == e) return !0
    n = fn(t) + 1, t = t.parentNode
  }
}
function zi(e, t) {
  let n
  for (; e != t && e; e = e.nextSibling) {
    let t = G.get(e)
    if (!t?.isWidget()) return !1
    t && (n ||= []).push(t)
  }
  if (n) { for (let e of n) if (e.overrideDOMText?.length) return !1 }
  return !0
}
var Bi = class {
    constructor(e, t) {
      this.node = e, this.offset = t, this.pos = -1
    }
  },
  Vi = class {
    constructor(e, t, n, r) {
      this.typeOver = r, this.bounds = null, this.text = ``, this.domChanged = t > -1
      let { impreciseHead: i, impreciseAnchor: a } = e.docView, o = e.state.selection
      if (e.state.readOnly && t > -1) this.newSel = null
      else if (t > -1 && (this.bounds = Hi(e.docView.tile, t, n, 0))) {
        let t = i || a ? [] : qi(e), n = new Li(t, e)
        n.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = n.text, this.newSel = Ji(t, this.bounds.from)
      } else {
        let t = e.observer.selectionRange,
          n = i && i.node == t.focusNode && i.offset == t.focusOffset || !cn(e.contentDOM, t.focusNode)
            ? o.main.head
            : e.docView.posFromDOM(t.focusNode, t.focusOffset),
          r = a && a.node == t.anchorNode && a.offset == t.anchorOffset || !cn(e.contentDOM, t.anchorNode)
            ? o.main.anchor
            : e.docView.posFromDOM(t.anchorNode, t.anchorOffset),
          s = e.viewport
        if ((B.ios || B.chrome) && n != r && Math.min(n, r) <= o.main.from && Math.max(n, r) >= o.main.to && (s.from > 0 || s.to < e.state.doc.length)) {
          let t = Math.min(n, r), i = Math.max(n, r), a = s.from - t, o = s.to - i
          a != 0 && a != 1 && t != 0 || o != 0 && o != -1 && i != e.state.doc.length || (n = 0, r = e.state.doc.length)
        }
        if (e.inputState.composing > -1 && o.ranges.length > 1) this.newSel = o.replaceRange(A.range(r, n))
        else if (e.lineWrapping && r == n && !(o.main.empty && o.main.head == n) && e.inputState.lastTouchTime > Date.now() - 100) {
          let t = e.coordsAtPos(n, -1), r = 0
          t && (r = e.inputState.lastTouchY <= t.bottom ? -1 : 1), this.newSel = A.create([A.cursor(n, r)])
        } else this.newSel = A.single(r, n)
      }
    }
  }
function Hi(e, t, n, r) {
  if (e.isComposite()) {
    let i = -1, a = -1, o = -1, s = -1
    for (let c = 0, l = r, u = r; c < e.children.length; c++) {
      let r = e.children[c], d = l + r.length
      if (l < t && d > n) return Hi(r, t, n, l)
      if (d >= t && i == -1 && (i = c, a = l), l > n && r.dom.parentNode == e.dom) {
        o = c, s = u
        break
      }
      u = d, l = d + r.breakAfter
    }
    return {
      from: a,
      to: s < 0 ? r + e.length : s,
      startDOM: (i ? e.children[i - 1].dom.nextSibling : null) || e.dom.firstChild,
      endDOM: o < e.children.length && o >= 0 ? e.children[o].dom : null,
    }
  }
  return e.isText() ? { from: r, to: r + e.length, startDOM: e.dom, endDOM: e.dom.nextSibling } : null
}
function Ui(e, t) {
  let n, { newSel: r } = t, { state: i } = e, a = i.selection.main, o = e.inputState.lastKeyTime > Date.now() - 100 ? e.inputState.lastKeyCode : -1
  if (t.bounds) {
    let { from: e, to: r } = t.bounds, s = a.from, c = null
    ;(o === 8 || B.android && t.text.length < r - e) && (s = a.to, c = `end`)
    let l = i.doc.sliceString(e, r, Ii), u, d
    !a.empty && a.from >= e && a.to <= r && (t.typeOver || l != t.text) && l.slice(0, a.from - e) == t.text.slice(0, a.from - e) &&
      l.slice(a.to - e) == t.text.slice(u = t.text.length - (l.length - (a.to - e)))
      ? n = { from: a.from, to: a.to, insert: p.of(t.text.slice(a.from - e, u).split(Ii)) }
      : (d = Ki(l, t.text, s - e, c)) &&
        (B.chrome && o == 13 && d.toB == d.from + 2 && t.text.slice(d.from, d.toB) == `￿￿` && d.toB--,
          n = { from: e + d.from, to: e + d.toA, insert: p.of(t.text.slice(d.from, d.toB).split(Ii)) })
  } else r && (!e.hasFocus && i.facet(vr) || Yi(r, a)) && (r = null)
  if (!n && !r) return !1
  if (
    (B.mac || B.android) && n && n.from == n.to && n.from == a.head - 1 && /^\. ?$/.test(n.insert.toString()) &&
      e.contentDOM.getAttribute(`autocorrect`) == `off`
      ? (r && n.insert.length == 2 && (r = A.single(r.main.anchor - 1, r.main.head - 1)),
        n = { from: n.from, to: n.to, insert: p.of([n.insert.toString().replace(`.`, ` `)]) })
      : i.doc.lineAt(a.from).to < a.to && e.docView.lineHasWidget(a.to) && e.inputState.insertingTextAt > Date.now() - 50
      ? n = { from: a.from, to: a.to, insert: i.toText(e.inputState.insertingText) }
      : B.chrome && n && n.from == n.to && n.from == a.head && n.insert.toString() == `
 ` &&
        e.lineWrapping && (r &&= A.single(r.main.anchor - 1, r.main.head - 1), n = { from: a.from, to: a.to, insert: p.of([` `]) }), n
  ) return Wi(e, n, r, o)
  if (r && !Yi(r, a)) {
    let t = !1, n = `select`
    return e.inputState.lastSelectionTime > Date.now() - 50 &&
      (e.inputState.lastSelectionOrigin == `select` && (t = !0),
        n = e.inputState.lastSelectionOrigin,
        n == `select.pointer` && (r = ji(i.facet(Or).map((t) => t(e)), r))),
      e.dispatch({ selection: r, scrollIntoView: t, userEvent: n }),
      !0
  }
  return !1
}
function Wi(e, t, n, r = -1) {
  if (B.ios && e.inputState.flushIOSKey(t)) return !0
  let i = e.state.selection.main
  if (
    B.android &&
    (t.to == i.to && (t.from == i.from || t.from == i.from - 1 && e.state.sliceDoc(t.from, i.from) == ` `) && t.insert.length == 1 && t.insert.lines == 2 &&
        On(e.contentDOM, `Enter`, 13) ||
      (t.from == i.from - 1 && t.to == i.to && t.insert.length == 0 || r == 8 && t.insert.length < t.to - t.from && t.to > i.head) &&
        On(e.contentDOM, `Backspace`, 8) ||
      t.from == i.from && t.to == i.to + 1 && t.insert.length == 0 && On(e.contentDOM, `Delete`, 46))
  ) return !0
  let a = t.insert.toString()
  e.inputState.composing >= 0 && e.inputState.composing++
  let o, s = () => o ||= Gi(e, t, n)
  return e.state.facet(sr).some((n) => n(e, t.from, t.to, a, s)) || e.dispatch(s()), !0
}
function Gi(e, t, n) {
  let r, i = e.state, a = i.selection.main, o = -1
  if (t.from == t.to && t.from < a.from || t.from > a.to) {
    let n = t.from < a.from ? -1 : 1, r = n < 0 ? a.from : a.to, s = Ai(i.facet(Or).map((t) => t(e)), r, n)
    t.from == s && (o = s)
  }
  if (o > -1) r = { changes: t, selection: A.cursor(t.from + t.insert.length, -1) }
  else if (
    t.from >= a.from && t.to <= a.to && t.to - t.from >= (a.to - a.from) / 3 && (!n || n.main.empty && n.main.from == t.from + t.insert.length) &&
    e.inputState.composing < 0
  ) {
    let n = a.from < t.from ? i.sliceDoc(a.from, t.from) : ``, o = a.to > t.to ? i.sliceDoc(t.to, a.to) : ``
    r = i.replaceSelection(e.state.toText(n + t.insert.sliceString(0, void 0, e.state.lineBreak) + o))
  } else {
    let o = i.changes(t), s = n && n.main.to <= o.newLength ? n.main : void 0
    if (i.selection.ranges.length > 1 && (e.inputState.composing >= 0 || e.inputState.compositionPendingChange) && t.to <= a.to + 10 && t.to >= a.to - 10) {
      let c = e.state.sliceDoc(t.from, t.to), l, u = n && pi(e, n.main.head)
      if (u) {
        let e = t.insert.length - (t.to - t.from)
        l = { from: u.from, to: u.to - e }
      } else l = e.state.doc.lineAt(a.head)
      let d = a.to - t.to
      r = i.changeByRange((n) => {
        if (n.from == a.from && n.to == a.to) return { changes: o, range: s || n.map(o) }
        let r = n.to - d, u = r - c.length
        if (e.state.sliceDoc(u, r) != c || r >= l.from && u <= l.to) return { range: n }
        let f = i.changes({ from: u, to: r, insert: t.insert }), p = n.to - a.to
        return { changes: f, range: s ? A.range(Math.max(0, s.anchor + p), Math.max(0, s.head + p)) : n.map(f) }
      })
    } else r = { changes: o, selection: s && i.selection.replaceRange(s) }
  }
  let s = `input.type`
  return (e.composing || e.inputState.compositionPendingChange && e.inputState.compositionEndedAt > Date.now() - 50) &&
    (e.inputState.compositionPendingChange = !1,
      s += `.compose`,
      e.inputState.compositionFirstChange && (s += `.start`, e.inputState.compositionFirstChange = !1)),
    i.update(r, { userEvent: s, scrollIntoView: !0 })
}
function Ki(e, t, n, r) {
  let i = Math.min(e.length, t.length), a = 0
  for (; a < i && e.charCodeAt(a) == t.charCodeAt(a);) a++
  if (a == i && e.length == t.length) return null
  let o = e.length, s = t.length
  for (; o > 0 && s > 0 && e.charCodeAt(o - 1) == t.charCodeAt(s - 1);) o--, s--
  if (r == `end`) {
    let e = Math.max(0, a - Math.min(o, s))
    n -= o + e - a
  }
  if (o < a && e.length < t.length) {
    let e = n <= a && n >= o ? a - n : 0
    a -= e, s = a + (s - o), o = a
  } else if (s < a) {
    let e = n <= a && n >= s ? a - n : 0
    a -= e, o = a + (o - s), s = a
  }
  return { from: a, toA: o, toB: s }
}
function qi(e) {
  let t = []
  if (e.root.activeElement != e.contentDOM) return t
  let { anchorNode: n, anchorOffset: r, focusNode: i, focusOffset: a } = e.observer.selectionRange
  return n && (t.push(new Bi(n, r)), (i != n || a != r) && t.push(new Bi(i, a))), t
}
function Ji(e, t) {
  if (e.length == 0) return null
  let n = e[0].pos, r = e.length == 2 ? e[1].pos : n
  return n < 0 || r < 0 ? null : n == r ? A.create([A.cursor(r + t, -1)]) : A.single(n + t, r + t)
}
function Yi(e, t) {
  return t.head == e.main.head && t.anchor == e.main.anchor
}
var Xi = class {
  setSelectionOrigin(e) {
    this.lastSelectionOrigin = e, this.lastSelectionTime = Date.now()
  }
  constructor(e) {
    this.view = e,
      this.lastKeyCode = 0,
      this.lastKeyTime = 0,
      this.touchActive = !1,
      this.lastTouchTime = 0,
      this.lastTouchX = 0,
      this.lastTouchY = 0,
      this.lastFocusTime = 0,
      this.lastScrollTop = 0,
      this.lastScrollLeft = 0,
      this.lastWheelEvent = 0,
      this.pendingIOSKey = void 0,
      this.lastIOSMomentumScroll = 0,
      this.tabFocusMode = -1,
      this.lastSelectionOrigin = null,
      this.lastSelectionTime = 0,
      this.lastContextMenu = 0,
      this.scrollHandlers = [],
      this.handlers = Object.create(null),
      this.composing = -1,
      this.compositionFirstChange = null,
      this.compositionEndedAt = 0,
      this.compositionPendingKey = !1,
      this.compositionPendingChange = !1,
      this.insertingText = ``,
      this.insertingTextAt = 0,
      this.mouseSelection = null,
      this.draggedContent = null,
      this.handleEvent = this.handleEvent.bind(this),
      this.notifiedFocused = e.hasFocus,
      B.safari && e.contentDOM.addEventListener(`input`, () => null),
      B.gecko && Na(e.contentDOM.ownerDocument)
  }
  handleEvent(e) {
    ua(this.view, e) && !this.ignoreDuringComposition(e) &&
      (e.type == `keydown` && this.keydown(e) ||
        (this.view.updateState == 0 ? this.runHandlers(e.type, e) : Promise.resolve().then(() => this.runHandlers(e.type, e))))
  }
  runHandlers(e, t) {
    let n = this.handlers[e]
    if (n) {
      for (let e of n.observers) e(this.view, t)
      for (let e of n.handlers) {
        if (t.defaultPrevented) break
        if (e(this.view, t)) {
          t.preventDefault()
          break
        }
      }
    }
  }
  ensureHandlers(e) {
    let t = $i(e), n = this.handlers, r = this.view.contentDOM
    for (let e in t) {
      if (e != `scroll`) {
        let i = !t[e].handlers.length, a = n[e]
        a && i != !a.handlers.length && (r.removeEventListener(e, this.handleEvent), a = null), a || r.addEventListener(e, this.handleEvent, { passive: i })
      }
    }
    for (let e in n) e != `scroll` && !t[e] && r.removeEventListener(e, this.handleEvent)
    this.handlers = t
  }
  keydown(e) {
    if (
      this.lastKeyCode = e.keyCode,
        this.lastKeyTime = Date.now(),
        e.keyCode == 9 && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)
    ) return !0
    if (
      this.tabFocusMode > 0 && e.keyCode != 27 && na.indexOf(e.keyCode) < 0 && (this.tabFocusMode = -1),
        B.android && B.chrome && !e.synthetic && (e.keyCode == 13 || e.keyCode == 8)
    ) return this.view.observer.delayAndroidKey(e.key, e.keyCode), !0
    if (B.ios && !e.synthetic && !e.altKey && !e.metaKey && (ea.some((t) => t.keyCode == e.keyCode) && !e.ctrlKey || ta.indexOf(e.key) > -1 && e.ctrlKey)) {
      let t = { ctrlKey: e.ctrlKey, altKey: e.altKey, metaKey: e.metaKey, shiftKey: e.shiftKey }
      t.shiftKey && B.ios && !/^(off|none)$/.test(this.view.contentDOM.autocapitalize) && Zi(this.view.win) && (t.shiftKey = !1)
      let n = this.pendingIOSKey = { key: e.key, keyCode: e.keyCode, mods: t }
      return setTimeout(() => {
        this.pendingIOSKey == n && this.flushIOSKey()
      }, 50),
        !0
    }
    return e.keyCode != 229 && this.view.observer.forceFlush(), !1
  }
  flushIOSKey(e) {
    let t = this.pendingIOSKey
    return !t || this.view.observer.pendingRecords().length || t.key == `Enter` && e && e.from < e.to && /^\S+$/.test(e.insert.toString())
      ? !1
      : (this.pendingIOSKey = void 0, On(this.view.contentDOM, t.key, t.keyCode, t.mods))
  }
  ignoreDuringComposition(e) {
    return !/^key/.test(e.type) || e.synthetic
      ? !1
      : this.composing > 0
      ? !0
      : B.safari && !B.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100
      ? (this.compositionPendingKey = !1, !0)
      : !1
  }
  startMouseSelection(e) {
    this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = e
  }
  update(e) {
    this.view.observer.update(e),
      this.mouseSelection && this.mouseSelection.update(e),
      this.draggedContent && e.docChanged && (this.draggedContent = this.draggedContent.map(e.changes)),
      e.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
  }
  destroy() {
    this.mouseSelection && this.mouseSelection.destroy()
  }
}
function Zi(e) {
  return e.visualViewport ? e.visualViewport.height * e.visualViewport.scale / e.document.documentElement.clientHeight < .85 : !1
}
function Qi(e, t) {
  return (n, r) => {
    try {
      return t.call(e, r, n)
    } catch (e) {
      _r(n.state, e)
    }
  }
}
function $i(e) {
  let t = Object.create(null)
  function n(e) {
    return t[e] || (t[e] = { observers: [], handlers: [] })
  }
  for (let t of e) {
    let e = t.spec, r = e && e.plugin.domEventHandlers, i = e && e.plugin.domEventObservers
    if (r) {
      for (let e in r) {
        let i = r[e]
        i && n(e).handlers.push(Qi(t.value, i))
      }
    }
    if (i) {
      for (let e in i) {
        let r = i[e]
        r && n(e).observers.push(Qi(t.value, r))
      }
    }
  }
  for (let e in da) n(e).handlers.push(da[e])
  for (let e in fa) n(e).observers.push(fa[e])
  return t
}
var ea = [{ key: `Backspace`, keyCode: 8, inputType: `deleteContentBackward` }, { key: `Enter`, keyCode: 13, inputType: `insertParagraph` }, {
    key: `Enter`,
    keyCode: 13,
    inputType: `insertLineBreak`,
  }, { key: `Delete`, keyCode: 46, inputType: `deleteContentForward` }],
  ta = `dthko`,
  na = [16, 17, 18, 20, 91, 92, 224, 225],
  ra = 6
function ia(e) {
  return Math.max(0, e) * .7 + 8
}
function aa(e, t) {
  return Math.max(Math.abs(e.clientX - t.clientX), Math.abs(e.clientY - t.clientY))
}
var oa = class {
  constructor(e, t, n, r) {
    this.view = e,
      this.startEvent = t,
      this.style = n,
      this.mustSelect = r,
      this.scrollSpeed = { x: 0, y: 0 },
      this.scrolling = -1,
      this.lastEvent = t,
      this.scrollParents = bn(e.contentDOM),
      this.atoms = e.state.facet(Or).map((t) => t(e))
    let i = e.contentDOM.ownerDocument
    i.addEventListener(`mousemove`, this.move = this.move.bind(this)),
      i.addEventListener(`mouseup`, this.up = this.up.bind(this)),
      this.extend = t.shiftKey,
      this.multiple = e.state.facet(L.allowMultipleSelections) && sa(e, t),
      this.dragging = la(e, t) && Sa(t) == 1 ? null : !1
  }
  start(e) {
    this.dragging === !1 && this.select(e)
  }
  move(e) {
    if (e.buttons == 0) return this.destroy()
    if (this.dragging || this.dragging == null && aa(this.startEvent, e) < 10) return
    this.select(this.lastEvent = e)
    let t = 0, n = 0, r = 0, i = 0, a = this.view.win.innerWidth, o = this.view.win.innerHeight
    this.scrollParents.x && ({ left: r, right: a } = this.scrollParents.x.getBoundingClientRect()),
      this.scrollParents.y && ({ top: i, bottom: o } = this.scrollParents.y.getBoundingClientRect())
    let s = Nr(this.view)
    e.clientX - s.left <= r + ra ? t = -ia(r - e.clientX) : e.clientX + s.right >= a - ra && (t = ia(e.clientX - a)),
      e.clientY - s.top <= i + ra ? n = -ia(i - e.clientY) : e.clientY + s.bottom >= o - ra && (n = ia(e.clientY - o)),
      this.setScrollSpeed(t, n)
  }
  up(e) {
    this.dragging ?? this.select(this.lastEvent), this.dragging || e.preventDefault(), this.destroy()
  }
  destroy() {
    this.setScrollSpeed(0, 0)
    let e = this.view.contentDOM.ownerDocument
    e.removeEventListener(`mousemove`, this.move),
      e.removeEventListener(`mouseup`, this.up),
      this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
  }
  setScrollSpeed(e, t) {
    this.scrollSpeed = { x: e, y: t },
      e || t
        ? this.scrolling < 0 && (this.scrolling = setInterval(() => this.scroll(), 50))
        : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
  }
  scroll() {
    let { x: e, y: t } = this.scrollSpeed
    e && this.scrollParents.x && (this.scrollParents.x.scrollLeft += e, e = 0),
      t && this.scrollParents.y && (this.scrollParents.y.scrollTop += t, t = 0),
      (e || t) && this.view.win.scrollBy(e, t),
      this.dragging === !1 && this.select(this.lastEvent)
  }
  select(e) {
    let { view: t } = this, n = ji(this.atoms, this.style.get(e, this.extend, this.multiple))
    ;(this.mustSelect || !n.eq(t.state.selection, this.dragging === !1)) && this.view.dispatch({ selection: n, userEvent: `select.pointer` }),
      this.mustSelect = !1
  }
  update(e) {
    e.transactions.some((e) => e.isUserEvent(`input.type`)) ? this.destroy() : this.style.update(e) && setTimeout(() => this.select(this.lastEvent), 20)
  }
}
function sa(e, t) {
  let n = e.state.facet(nr)
  return n.length ? n[0](t) : B.mac ? t.metaKey : t.ctrlKey
}
function ca(e, t) {
  let n = e.state.facet(rr)
  return n.length ? n[0](t) : B.mac ? !t.altKey : !t.ctrlKey
}
function la(e, t) {
  let { main: n } = e.state.selection
  if (n.empty) return !1
  let r = sn(e.root)
  if (!r || r.rangeCount == 0) return !0
  let i = r.getRangeAt(0).getClientRects()
  for (let e = 0; e < i.length; e++) {
    let n = i[e]
    if (n.left <= t.clientX && n.right >= t.clientX && n.top <= t.clientY && n.bottom >= t.clientY) return !0
  }
  return !1
}
function ua(e, t) {
  if (!t.bubbles) return !0
  if (t.defaultPrevented) return !1
  for (let n = t.target, r; n != e.contentDOM; n = n.parentNode) {
    if (!n || n.nodeType == 11 || (r = G.get(n)) && r.isWidget() && !r.isHidden && r.widget.ignoreEvent(t)) return !1
  }
  return !0
}
var da = Object.create(null), fa = Object.create(null), pa = B.ie && B.ie_version < 15 || B.ios && B.webkit_version < 604
function ma(e) {
  let t = e.dom.parentNode
  if (!t) return
  let n = t.appendChild(document.createElement(`textarea`))
  n.style.cssText = `position: fixed; left: -10000px; top: 10px`,
    n.focus(),
    setTimeout(() => {
      e.focus(), n.remove(), ga(e, n.value)
    }, 50)
}
function ha(e, t, n) {
  for (let r of e.facet(t)) n = r(n, e)
  return n
}
function ga(e, t) {
  t = ha(e.state, lr, t)
  let { state: n } = e, r, i = 1, a = n.toText(t), o = a.lines == n.selection.ranges.length
  if (Oa != null && n.selection.ranges.every((e) => e.empty) && Oa == a.toString()) {
    let e = -1
    r = n.changeByRange((r) => {
      let s = n.doc.lineAt(r.from)
      if (s.from == e) return { range: r }
      e = s.from
      let c = n.toText((o ? a.line(i++).text : t) + n.lineBreak)
      return { changes: { from: s.from, insert: c }, range: A.cursor(r.from + c.length, -1) }
    })
  } else {r = o
      ? n.changeByRange((e) => {
        let t = a.line(i++)
        return { changes: { from: e.from, to: e.to, insert: t.text }, range: A.cursor(e.from + t.length, -1) }
      })
      : n.replaceSelection(a)}
  e.dispatch(r, { userEvent: `input.paste`, scrollIntoView: !0 })
}
fa.scroll = (e) => {
  let t = e.inputState
  t.lastScrollTop = e.scrollDOM.scrollTop, t.lastScrollLeft = e.scrollDOM.scrollLeft, B.ios && !t.touchActive && (t.lastIOSMomentumScroll = Date.now())
},
  fa.wheel = fa.mousewheel = (e) => {
    e.inputState.lastWheelEvent = Date.now()
  },
  da.keydown = (
    e,
    t,
  ) => (e.inputState.setSelectionOrigin(`select`), t.keyCode == 27 && e.inputState.tabFocusMode != 0 && (e.inputState.tabFocusMode = Date.now() + 2e3), !1),
  fa.touchstart = (e, t) => {
    let n = e.inputState, r = t.targetTouches[0]
    n.touchActive = !0, n.lastTouchTime = Date.now(), r && (n.lastTouchX = r.clientX, n.lastTouchY = r.clientY), n.setSelectionOrigin(`select.pointer`)
  },
  fa.touchmove = (e) => {
    e.inputState.setSelectionOrigin(`select.pointer`)
  },
  fa.touchend = (e, t) => {
    e.inputState.touchActive = !1
  },
  da.mousedown = (e, t) => {
    if (e.observer.flush(), e.inputState.lastTouchTime > Date.now() - 2e3) return !1
    let n = null
    for (let r of e.state.facet(ir)) if (n = r(e, t), n) break
    if (!n && t.button == 0 && (n = Ca(e, t)), n) {
      let r = !e.hasFocus
      e.inputState.startMouseSelection(new oa(e, t, n, r)),
        r && e.observer.ignore(() => {
          Tn(e.contentDOM)
          let t = e.root.activeElement
          t && !t.contains(e.contentDOM) && t.blur()
        })
      let i = e.inputState.mouseSelection
      if (i) return i.start(t), i.dragging === !1
    } else e.inputState.setSelectionOrigin(`select.pointer`)
    return !1
  }
function _a(e, t, n, r) {
  if (r == 1) return A.cursor(t, n)
  if (r == 2) return Ci(e.state, t, n)
  {
    let r = e.docView.lineAt(t, n), i = e.state.doc.lineAt(r ? r.posAtEnd : t), a = r ? r.posAtStart : i.from, o = r ? r.posAtEnd : i.to
    return o < e.state.doc.length && o == i.to && o++, A.undirectionalRange(a, o)
  }
}
var va = B.ie && B.ie_version <= 11, ya = null, ba = 0, xa = 0
function Sa(e) {
  if (!va) return e.detail
  let t = ya, n = xa
  return ya = e,
    xa = Date.now(),
    ba = !t || n > Date.now() - 400 && Math.abs(t.clientX - e.clientX) < 2 && Math.abs(t.clientY - e.clientY) < 2 ? (ba + 1) % 3 : 1
}
function Ca(e, t) {
  let n = e.posAndSideAtCoords({ x: t.clientX, y: t.clientY }, !1), r = Sa(t), i = e.state.selection
  return {
    update(e) {
      e.docChanged && (n.pos = e.changes.mapPos(n.pos), i = i.map(e.changes))
    },
    get(t, a, o) {
      let s = e.posAndSideAtCoords({ x: t.clientX, y: t.clientY }, !1), c, l = _a(e, s.pos, s.assoc, r)
      if (n.pos != s.pos && !a) {
        let t = _a(e, n.pos, n.assoc, r), i = Math.min(t.from, l.from), a = Math.max(t.to, l.to)
        l = i < l.from ? A.range(i, a, l.assoc) : A.range(a, i, l.assoc)
      }
      return a
        ? i.replaceRange(i.main.extend(l.from, l.to, l.assoc))
        : o && r == 1 && i.ranges.length > 1 && (c = wa(i, s.pos))
        ? c
        : o
        ? i.addRange(l)
        : A.create([l])
    },
  }
}
function wa(e, t) {
  for (let n = 0; n < e.ranges.length; n++) {
    let { from: r, to: i } = e.ranges[n]
    if (r <= t && i >= t) return A.create(e.ranges.slice(0, n).concat(e.ranges.slice(n + 1)), e.mainIndex == n ? 0 : e.mainIndex - +(e.mainIndex > n))
  }
  return null
}
da.dragstart = (e, t) => {
  let { selection: { main: n } } = e.state
  if (t.target.draggable) {
    let r = e.docView.tile.nearest(t.target)
    if (r && r.isWidget()) {
      let e = r.posAtStart, t = e + r.length
      ;(e >= n.to || t <= n.from) && (n = A.undirectionalRange(e, t))
    }
  }
  let { inputState: r } = e
  return r.mouseSelection && (r.mouseSelection.dragging = !0),
    r.draggedContent = n,
    t.dataTransfer && (t.dataTransfer.setData(`Text`, ha(e.state, ur, e.state.sliceDoc(n.from, n.to))), t.dataTransfer.effectAllowed = `copyMove`),
    !1
}, da.dragend = (e) => (e.inputState.draggedContent = null, !1)
function Ta(e, t, n, r) {
  if (n = ha(e.state, lr, n), !n) return
  let i = e.posAtCoords({ x: t.clientX, y: t.clientY }, !1),
    { draggedContent: a } = e.inputState,
    o = r && a && ca(e, t) ? { from: a.from, to: a.to } : null,
    s = { from: i, insert: n },
    c = e.state.changes(o ? [o, s] : s)
  e.focus(),
    e.dispatch({ changes: c, selection: { anchor: c.mapPos(i, -1), head: c.mapPos(i, 1) }, userEvent: o ? `move.drop` : `input.drop` }),
    e.inputState.draggedContent = null
}
da.drop = (e, t) => {
  if (!t.dataTransfer) return !1
  if (e.state.readOnly) return !0
  let n = t.dataTransfer.files
  if (n && n.length) {
    let r = Array(n.length),
      i = 0,
      a = () => {
        ++i == n.length && Ta(e, t, r.filter((e) => e != null).join(e.state.lineBreak), !1)
      }
    for (let e = 0; e < n.length; e++) {
      let t = new FileReader()
      t.onerror = a,
        t.onload = () => {
          ;/[\x00-\x08\x0e-\x1f]{2}/.test(t.result) || (r[e] = t.result), a()
        },
        t.readAsText(n[e])
    }
    return !0
  }
  {
    let n = t.dataTransfer.getData(`Text`)
    if (n) return Ta(e, t, n, !0), !0
  }
  return !1
},
  da.paste = (e, t) => {
    if (e.state.readOnly) return !0
    e.observer.flush()
    let n = pa ? null : t.clipboardData
    return n ? (ga(e, n.getData(`text/plain`) || n.getData(`text/uri-list`)), !0) : (ma(e), !1)
  }
function Ea(e, t) {
  let n = e.dom.parentNode
  if (!n) return
  let r = n.appendChild(document.createElement(`textarea`))
  r.style.cssText = `position: fixed; left: -10000px; top: 10px`,
    r.value = t,
    r.focus(),
    r.selectionEnd = t.length,
    r.selectionStart = 0,
    setTimeout(() => {
      r.remove(), e.focus()
    }, 50)
}
function Da(e) {
  let t = [], n = [], r = !1
  for (let r of e.selection.ranges) r.empty || (t.push(e.sliceDoc(r.from, r.to)), n.push(r))
  if (!t.length) {
    let i = -1
    for (let { from: r } of e.selection.ranges) {
      let a = e.doc.lineAt(r)
      a.number > i && (t.push(a.text), n.push({ from: a.from, to: Math.min(e.doc.length, a.to + 1) })), i = a.number
    }
    r = !0
  }
  return { text: ha(e, ur, t.join(e.lineBreak)), ranges: n, linewise: r }
}
var Oa = null
da.copy = da.cut = (e, t) => {
  if (!ln(e.contentDOM, e.observer.selectionRange)) return !1
  let { text: n, ranges: r, linewise: i } = Da(e.state)
  if (!n && !i) return !1
  Oa = i ? n : null, t.type == `cut` && !e.state.readOnly && e.dispatch({ changes: r, scrollIntoView: !0, userEvent: `delete.cut` })
  let a = pa ? null : t.clipboardData
  return a ? (a.clearData(), a.setData(`text/plain`, n), !0) : (Ea(e, n), !1)
}
var ka = Fe.define()
function Aa(e, t) {
  let n = []
  for (let r of e.facet(cr)) {
    let i = r(e, t)
    i && n.push(i)
  }
  return n.length ? e.update({ effects: n, annotations: ka.of(!0) }) : null
}
function ja(e) {
  setTimeout(() => {
    let t = e.hasFocus
    if (t != e.inputState.notifiedFocused) {
      let n = Aa(e.state, t)
      n ? e.dispatch(n) : e.update([])
    }
  }, 10)
}
fa.focus = (e) => {
  e.inputState.lastFocusTime = Date.now(),
    !e.scrollDOM.scrollTop && (e.inputState.lastScrollTop || e.inputState.lastScrollLeft) &&
    (e.scrollDOM.scrollTop = e.inputState.lastScrollTop, e.scrollDOM.scrollLeft = e.inputState.lastScrollLeft),
    ja(e)
},
  fa.blur = (e) => {
    e.observer.clearSelectionRange(), ja(e)
  },
  fa.compositionstart = fa.compositionupdate = (e, t) => {
    if (!e.observer.editContext && (e.inputState.compositionFirstChange ?? (e.inputState.compositionFirstChange = !0), e.inputState.composing < 0)) {
      let { main: t } = e.state.selection
      !t.empty && e.lineBlockAt(t.from).from != e.lineBlockAt(t.to).from && !e.state.readOnly &&
      e.dispatch({ changes: e.state.selection.ranges.filter((e) => !e.empty).map((e) => ({ from: e.from, to: e.to })), userEvent: `input` }),
        e.inputState.composing = 0
    }
  },
  fa.compositionend = (e) => {
    e.observer.editContext ||
      (e.inputState.composing = -1,
        e.inputState.compositionEndedAt = Date.now(),
        e.inputState.compositionPendingKey = !0,
        e.inputState.compositionPendingChange = e.observer.pendingRecords().length > 0,
        e.inputState.compositionFirstChange = null,
        B.chrome && B.android
          ? e.observer.flushSoon()
          : e.inputState.compositionPendingChange
          ? Promise.resolve().then(() => e.observer.flush())
          : setTimeout(() => {
            e.inputState.composing < 0 && e.docView.hasComposition && e.update([])
          }, 50))
  },
  fa.contextmenu = (e) => {
    e.inputState.lastContextMenu = Date.now()
  },
  da.beforeinput = (e, t) => {
    if (
      (t.inputType == `insertText` || t.inputType == `insertCompositionText`) &&
      (e.inputState.insertingText = t.data, e.inputState.insertingTextAt = Date.now()), t.inputType == `insertReplacementText` && e.observer.editContext
    ) {
      let n = t.dataTransfer?.getData(`text/plain`), r = t.getTargetRanges()
      if (n && r.length) {
        let t = r[0]
        return Wi(e, { from: e.posAtDOM(t.startContainer, t.startOffset), to: e.posAtDOM(t.endContainer, t.endOffset), insert: e.state.toText(n) }, null), !0
      }
    }
    let n
    if (
      B.chrome && B.android && (n = ea.find((e) => e.inputType == t.inputType)) &&
      (e.observer.delayAndroidKey(n.key, n.keyCode), n.key == `Backspace` || n.key == `Delete`)
    ) {
      let t = window.visualViewport?.height || 0
      setTimeout(() => {
        ;(window.visualViewport?.height || 0) > t + 10 && e.hasFocus && (e.contentDOM.blur(), e.focus())
      }, 100)
    }
    return B.ios && t.inputType == `deleteContentForward` && e.observer.flushSoon(),
      B.safari && t.inputType == `insertText` && e.inputState.composing >= 0 && setTimeout(() => fa.compositionend(e, t), 20),
      !1
  }
var Ma = new Set()
function Na(e) {
  Ma.has(e) || (Ma.add(e), e.addEventListener(`copy`, () => {}), e.addEventListener(`cut`, () => {}))
}
var Pa = [`pre-wrap`, `normal`, `pre-line`, `break-spaces`], Fa = !1
function Ia() {
  Fa = !1
}
var La = class {
    constructor(e) {
      this.lineWrapping = e, this.doc = p.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
    }
    heightForGap(e, t) {
      let n = this.doc.lineAt(t).number - this.doc.lineAt(e).number + 1
      return this.lineWrapping && (n += Math.max(0, Math.ceil((t - e - n * this.lineLength * .5) / this.lineLength))), this.lineHeight * n
    }
    heightForLine(e) {
      return this.lineWrapping ? (1 + Math.max(0, Math.ceil((e - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight : this.lineHeight
    }
    setDoc(e) {
      return this.doc = e, this
    }
    mustRefreshForWrapping(e) {
      return Pa.indexOf(e) > -1 != this.lineWrapping
    }
    mustRefreshForHeights(e) {
      let t = !1
      for (let n = 0; n < e.length; n++) {
        let r = e[n]
        r < 0 ? n++ : this.heightSamples[Math.floor(r * 10)] || (t = !0, this.heightSamples[Math.floor(r * 10)] = !0)
      }
      return t
    }
    refresh(e, t, n, r, i, a) {
      let o = Pa.indexOf(e) > -1, s = Math.abs(t - this.lineHeight) > .3 || this.lineWrapping != o
      if (this.lineWrapping = o, this.lineHeight = t, this.charWidth = n, this.textHeight = r, this.lineLength = i, s) {
        this.heightSamples = {}
        for (let e = 0; e < a.length; e++) {
          let t = a[e]
          t < 0 ? e++ : this.heightSamples[Math.floor(t * 10)] = !0
        }
      }
      return s
    }
  },
  Ra = class {
    constructor(e, t) {
      this.from = e, this.heights = t, this.index = 0
    }
    get more() {
      return this.index < this.heights.length
    }
  },
  za = class e {
    constructor(e, t, n, r, i) {
      this.from = e, this.length = t, this.top = n, this.height = r, this._content = i
    }
    get type() {
      return typeof this._content == `number` ? Zt.Text : Array.isArray(this._content) ? this._content : this._content.type
    }
    get to() {
      return this.from + this.length
    }
    get bottom() {
      return this.top + this.height
    }
    get widget() {
      return this._content instanceof en ? this._content.widget : null
    }
    get widgetLineBreaks() {
      return typeof this._content == `number` ? this._content : 0
    }
    join(t) {
      let n = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(t._content) ? t._content : [t])
      return new e(this.from, this.length + t.length, this.top, this.height + t.height, n)
    }
  },
  K = (function (e) {
    return e[e.ByPos = 0] = `ByPos`, e[e.ByHeight = 1] = `ByHeight`, e[e.ByPosNoHeight = 2] = `ByPosNoHeight`, e
  })(K ||= {}),
  Ba = .001,
  Va = class e {
    constructor(e, t, n = 2) {
      this.length = e, this.height = t, this.flags = n
    }
    get outdated() {
      return (this.flags & 2) > 0
    }
    set outdated(e) {
      this.flags = (e ? 2 : 0) | this.flags & -3
    }
    setHeight(e) {
      this.height != e && (Math.abs(this.height - e) > Ba && (Fa = !0), this.height = e)
    }
    replace(t, n, r) {
      return e.of(r)
    }
    decomposeLeft(e, t) {
      t.push(this)
    }
    decomposeRight(e, t) {
      t.push(this)
    }
    applyChanges(e, t, n, r) {
      let i = this, a = n.doc
      for (let o = r.length - 1; o >= 0; o--) {
        let { fromA: s, toA: c, fromB: l, toB: u } = r[o],
          d = i.lineAt(s, K.ByPosNoHeight, n.setDoc(t), 0, 0),
          f = d.to >= c ? d : i.lineAt(c, K.ByPosNoHeight, n, 0, 0)
        for (u += f.to - c, c = f.to; o > 0 && d.from <= r[o - 1].toA;) {
          s = r[o - 1].fromA, l = r[o - 1].fromB, o--, s < d.from && (d = i.lineAt(s, K.ByPosNoHeight, n, 0, 0))
        }
        l += d.from - s, s = d.from
        let p = Xa.build(n.setDoc(a), e, l, u)
        i = Ha(i, i.replace(s, c, p))
      }
      return i.updateHeight(n, 0)
    }
    static empty() {
      return new Ga(0, 0, 0)
    }
    static of(t) {
      if (t.length == 1) return t[0]
      let n = 0, r = t.length, i = 0, a = 0
      for (;;) {
        if (n == r) {
          if (i > a * 2) {
            let e = t[n - 1]
            e.break ? t.splice(--n, 1, e.left, null, e.right) : t.splice(--n, 1, e.left, e.right), r += 1 + e.break, i -= e.size
          } else if (a > i * 2) {
            let e = t[r]
            e.break ? t.splice(r, 1, e.left, null, e.right) : t.splice(r, 1, e.left, e.right), r += 2 + e.break, a -= e.size
          } else break
        } else if (i < a) {
          let e = t[n++]
          e && (i += e.size)
        } else {
          let e = t[--r]
          e && (a += e.size)
        }
      }
      let o = !1
      return t[n - 1] == null ? (o = !0, n--) : t[n] ?? (o = !0, r++), new qa(e.of(t.slice(0, n)), o, e.of(t.slice(r)))
    }
  }
function Ha(e, t) {
  return e == t ? e : (e.constructor != t.constructor && (Fa = !0), t)
}
Va.prototype.size = 1
var Ua = V.replace({}),
  Wa = class extends Va {
    constructor(e, t, n) {
      super(e, t), this.deco = n, this.spaceAbove = 0
    }
    mainBlock(e, t) {
      return new za(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
    }
    blockAt(e, t, n, r) {
      return this.spaceAbove && e < n + this.spaceAbove ? new za(r, 0, n, this.spaceAbove, Ua) : this.mainBlock(n, r)
    }
    lineAt(e, t, n, r, i) {
      let a = this.mainBlock(r, i)
      return this.spaceAbove ? this.blockAt(0, n, r, i).join(a) : a
    }
    forEachLine(e, t, n, r, i, a) {
      e <= i + this.length && t >= i && a(this.lineAt(0, K.ByPos, n, r, i))
    }
    setMeasuredHeight(e) {
      let t = e.heights[e.index++]
      t < 0 ? (this.spaceAbove = -t, t = e.heights[e.index++]) : this.spaceAbove = 0, this.setHeight(t)
    }
    updateHeight(e, t = 0, n = !1, r) {
      return r && r.from <= t && r.more && this.setMeasuredHeight(r), this.outdated = !1, this
    }
    toString() {
      return `block(${this.length})`
    }
  },
  Ga = class e extends Wa {
    constructor(e, t, n) {
      super(e, t, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = n
    }
    mainBlock(e, t) {
      return new za(t, this.length, e + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
    }
    replace(t, n, r) {
      let i = r[0]
      return r.length == 1 && (i instanceof e || i instanceof Ka && i.flags & 4) && Math.abs(this.length - i.length) < 10
        ? (i instanceof Ka ? i = new e(i.length, this.height, this.spaceAbove) : i.height = this.height, this.outdated || (i.outdated = !1), i)
        : Va.of(r)
    }
    updateHeight(e, t = 0, n = !1, r) {
      return r && r.from <= t && r.more ? this.setMeasuredHeight(r) : (n || this.outdated) &&
        (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, e.heightForLine(this.length - this.collapsed)) + this.breaks * e.lineHeight)),
        this.outdated = !1,
        this
    }
    toString() {
      return `line(${this.length}${this.collapsed ? -this.collapsed : ``}${this.widgetHeight ? `:` + this.widgetHeight : ``})`
    }
  },
  Ka = class e extends Va {
    constructor(e) {
      super(e, 0)
    }
    heightMetrics(e, t) {
      let n = e.doc.lineAt(t).number, r = e.doc.lineAt(t + this.length).number, i = r - n + 1, a, o = 0
      if (e.lineWrapping) {
        let t = Math.min(this.height, e.lineHeight * i)
        a = t / i, this.length > i + 1 && (o = (this.height - t) / (this.length - i - 1))
      } else a = this.height / i
      return { firstLine: n, lastLine: r, perLine: a, perChar: o }
    }
    blockAt(e, t, n, r) {
      let { firstLine: i, lastLine: a, perLine: o, perChar: s } = this.heightMetrics(t, r)
      if (t.lineWrapping) {
        let i = r + (e < t.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (e - n) / this.height)) * this.length)),
          a = t.doc.lineAt(i),
          c = o + a.length * s,
          l = Math.max(n, e - c / 2)
        return new za(a.from, a.length, l, c, 0)
      }
      {
        let r = Math.max(0, Math.min(a - i, Math.floor((e - n) / o))), { from: s, length: c } = t.doc.line(i + r)
        return new za(s, c, n + o * r, o, 0)
      }
    }
    lineAt(e, t, n, r, i) {
      if (t == K.ByHeight) return this.blockAt(e, n, r, i)
      if (t == K.ByPosNoHeight) {
        let { from: t, to: r } = n.doc.lineAt(e)
        return new za(t, r - t, 0, 0, 0)
      }
      let { firstLine: a, perLine: o, perChar: s } = this.heightMetrics(n, i),
        c = n.doc.lineAt(e),
        l = o + c.length * s,
        u = c.number - a,
        d = r + o * u + s * (c.from - i - u)
      return new za(c.from, c.length, Math.max(r, Math.min(d, r + this.height - l)), l, 0)
    }
    forEachLine(e, t, n, r, i, a) {
      e = Math.max(e, i), t = Math.min(t, i + this.length)
      let { firstLine: o, perLine: s, perChar: c } = this.heightMetrics(n, i)
      for (let l = e, u = r; l <= t;) {
        let t = n.doc.lineAt(l)
        if (l == e) {
          let n = t.number - o
          u += s * n + c * (e - i - n)
        }
        let r = s + c * t.length
        a(new za(t.from, t.length, u, r, 0)), u += r, l = t.to + 1
      }
    }
    replace(t, n, r) {
      let i = this.length - n
      if (i > 0) {
        let t = r[r.length - 1]
        t instanceof e ? r[r.length - 1] = new e(t.length + i) : r.push(null, new e(i - 1))
      }
      if (t > 0) {
        let n = r[0]
        n instanceof e ? r[0] = new e(t + n.length) : r.unshift(new e(t - 1), null)
      }
      return Va.of(r)
    }
    decomposeLeft(t, n) {
      n.push(new e(t - 1), null)
    }
    decomposeRight(t, n) {
      n.push(null, new e(this.length - t - 1))
    }
    updateHeight(t, n = 0, r = !1, i) {
      let a = n + this.length
      if (i && i.from <= n + this.length && i.more) {
        let r = [], o = Math.max(n, i.from), s = -1
        for (i.from > n && r.push(new e(i.from - n - 1).updateHeight(t, n)); o <= a && i.more;) {
          let e = t.doc.lineAt(o).length
          r.length && r.push(null)
          let n = i.heights[i.index++], a = 0
          n < 0 && (a = -n, n = i.heights[i.index++]), s == -1 ? s = n : Math.abs(n - s) >= Ba && (s = -2)
          let c = new Ga(e, n, a)
          c.outdated = !1, r.push(c), o += e + 1
        }
        o <= a && r.push(null, new e(a - o).updateHeight(t, o))
        let c = Va.of(r)
        return (s < 0 || Math.abs(c.height - this.height) >= Ba || Math.abs(s - this.heightMetrics(t, n).perLine) >= Ba) && (Fa = !0), Ha(this, c)
      }
      return (r || this.outdated) && (this.setHeight(t.heightForGap(n, n + this.length)), this.outdated = !1), this
    }
    toString() {
      return `gap(${this.length})`
    }
  },
  qa = class extends Va {
    constructor(e, t, n) {
      super(e.length + +!!t + n.length, e.height + n.height, +!!t | (e.outdated || n.outdated ? 2 : 0)),
        this.left = e,
        this.right = n,
        this.size = e.size + n.size
    }
    get break() {
      return this.flags & 1
    }
    blockAt(e, t, n, r) {
      let i = n + this.left.height
      return e < i ? this.left.blockAt(e, t, n, r) : this.right.blockAt(e, t, i, r + this.left.length + this.break)
    }
    lineAt(e, t, n, r, i) {
      let a = r + this.left.height,
        o = i + this.left.length + this.break,
        s = t == K.ByHeight ? e < a : e < o,
        c = s ? this.left.lineAt(e, t, n, r, i) : this.right.lineAt(e, t, n, a, o)
      if (this.break || (s ? c.to < o : c.from > o)) return c
      let l = t == K.ByPosNoHeight ? K.ByPosNoHeight : K.ByPos
      return s ? c.join(this.right.lineAt(o, l, n, a, o)) : this.left.lineAt(o, l, n, r, i).join(c)
    }
    forEachLine(e, t, n, r, i, a) {
      let o = r + this.left.height, s = i + this.left.length + this.break
      if (this.break) e < s && this.left.forEachLine(e, t, n, r, i, a), t >= s && this.right.forEachLine(e, t, n, o, s, a)
      else {
        let c = this.lineAt(s, K.ByPos, n, r, i)
        e < c.from && this.left.forEachLine(e, Math.min(t, c.from - 1), n, r, i, a),
          c.to >= e && c.from <= t && a(c),
          t > c.to && this.right.forEachLine(Math.max(e, c.to + 1), t, n, o, s, a)
      }
    }
    replace(e, t, n) {
      let r = this.left.length + this.break
      if (t < r) return this.balanced(this.left.replace(e, t, n), this.right)
      if (e > this.left.length) return this.balanced(this.left, this.right.replace(e - r, t - r, n))
      let i = []
      e > 0 && this.decomposeLeft(e, i)
      let a = i.length
      for (let e of n) i.push(e)
      if (e > 0 && Ja(i, a - 1), t < this.length) {
        let e = i.length
        this.decomposeRight(t, i), Ja(i, e)
      }
      return Va.of(i)
    }
    decomposeLeft(e, t) {
      let n = this.left.length
      if (e <= n) return this.left.decomposeLeft(e, t)
      t.push(this.left), this.break && (n++, e >= n && t.push(null)), e > n && this.right.decomposeLeft(e - n, t)
    }
    decomposeRight(e, t) {
      let n = this.left.length, r = n + this.break
      if (e >= r) return this.right.decomposeRight(e - r, t)
      e < n && this.left.decomposeRight(e, t), this.break && e < r && t.push(null), t.push(this.right)
    }
    balanced(e, t) {
      return e.size > 2 * t.size || t.size > 2 * e.size
        ? Va.of(this.break ? [e, null, t] : [e, t])
        : (this.left = Ha(this.left, e),
          this.right = Ha(this.right, t),
          this.setHeight(e.height + t.height),
          this.outdated = e.outdated || t.outdated,
          this.size = e.size + t.size,
          this.length = e.length + this.break + t.length,
          this)
    }
    updateHeight(e, t = 0, n = !1, r) {
      let { left: i, right: a } = this, o = t + i.length + this.break, s = null
      return r && r.from <= t + i.length && r.more ? s = i = i.updateHeight(e, t, n, r) : i.updateHeight(e, t, n),
        r && r.from <= o + a.length && r.more ? s = a = a.updateHeight(e, o, n, r) : a.updateHeight(e, o, n),
        s ? this.balanced(i, a) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
    }
    toString() {
      return this.left + (this.break ? ` ` : `-`) + this.right
    }
  }
function Ja(e, t) {
  let n, r
  e[t] == null && (n = e[t - 1]) instanceof Ka && (r = e[t + 1]) instanceof Ka && e.splice(t - 1, 3, new Ka(n.length + 1 + r.length))
}
var Ya = 5,
  Xa = class e {
    constructor(e, t) {
      this.pos = e, this.oracle = t, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = e
    }
    get isCovered() {
      return this.covering && this.nodes[this.nodes.length - 1] == this.covering
    }
    span(e, t) {
      if (this.lineStart > -1) {
        let e = Math.min(t, this.lineEnd), n = this.nodes[this.nodes.length - 1]
        n instanceof Ga ? n.length += e - this.pos : (e > this.pos || !this.isCovered) && this.nodes.push(new Ga(e - this.pos, -1, 0)),
          this.writtenTo = e,
          t > e && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
      }
      this.pos = t
    }
    point(e, t, n) {
      if (e < t || n.heightRelevant) {
        let r = n.widget ? n.widget.estimatedHeight : 0, i = n.widget ? n.widget.lineBreaks : 0
        r < 0 && (r = this.oracle.lineHeight)
        let a = t - e
        n.block ? this.addBlock(new Wa(a, r, n)) : (a || i || r >= Ya) && this.addLineDeco(r, i, a)
      } else t > e && this.span(e, t)
      this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
    }
    enterLine() {
      if (this.lineStart > -1) return
      let { from: e, to: t } = this.oracle.doc.lineAt(this.pos)
      this.lineStart = e,
        this.lineEnd = t,
        this.writtenTo < e &&
        ((this.writtenTo < e - 1 || this.nodes[this.nodes.length - 1] == null) && this.nodes.push(this.blankContent(this.writtenTo, e - 1)),
          this.nodes.push(null)),
        this.pos > e && this.nodes.push(new Ga(this.pos - e, -1, 0)),
        this.writtenTo = this.pos
    }
    blankContent(e, t) {
      let n = new Ka(t - e)
      return this.oracle.doc.lineAt(e).to == t && (n.flags |= 4), n
    }
    ensureLine() {
      this.enterLine()
      let e = this.nodes.length ? this.nodes[this.nodes.length - 1] : null
      if (e instanceof Ga) return e
      let t = new Ga(0, -1, 0)
      return this.nodes.push(t), t
    }
    addBlock(e) {
      this.enterLine()
      let t = e.deco
      t && t.startSide > 0 && !this.isCovered && this.ensureLine(),
        this.nodes.push(e),
        this.writtenTo = this.pos += e.length,
        t && t.endSide > 0 && (this.covering = e)
    }
    addLineDeco(e, t, n) {
      let r = this.ensureLine()
      r.length += n, r.collapsed += n, r.widgetHeight = Math.max(r.widgetHeight, e), r.breaks += t, this.writtenTo = this.pos += n
    }
    finish(e) {
      let t = this.nodes.length == 0 ? null : this.nodes[this.nodes.length - 1]
      this.lineStart > -1 && !(t instanceof Ga) && !this.isCovered
        ? this.nodes.push(new Ga(0, -1, 0))
        : (this.writtenTo < this.pos || t == null) && this.nodes.push(this.blankContent(this.writtenTo, this.pos))
      let n = e
      for (let e of this.nodes) e instanceof Ga && e.updateHeight(this.oracle, n), n += e ? e.length : 1
      return this.nodes
    }
    static build(t, n, r, i) {
      let a = new e(r, t)
      return R.spans(n, r, i, a, 0), a.finish(r)
    }
  }
function Za(e, t, n) {
  let r = new Qa()
  return R.compare(e, t, n, r, 0), r.changes
}
var Qa = class {
  constructor() {
    this.changes = []
  }
  compareRange() {}
  comparePoint(e, t, n, r) {
    ;(e < t || n && n.heightRelevant || r && r.heightRelevant) && rn(e, t, this.changes, 5)
  }
}
function $a(e, t) {
  let n = e.getBoundingClientRect(),
    r = e.ownerDocument,
    i = r.defaultView || window,
    a = Math.max(0, n.left),
    o = Math.min(i.innerWidth, n.right),
    s = Math.max(0, n.top),
    c = Math.min(i.innerHeight, n.bottom)
  for (let t = e.parentNode; t && t != r.body;) {
    if (H(t)) {
      let n = window.getComputedStyle(t)
      if ((t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth) && n.overflow != `visible`) {
        let n = t.getBoundingClientRect()
        a = Math.max(a, n.left), o = Math.min(o, n.right), s = Math.max(s, n.top), c = Math.min(t == e.parentNode ? i.innerHeight : c, n.bottom)
      }
      t = n.position == `absolute` || n.position == `fixed` ? t.offsetParent : t.parentNode
    } else if (t.nodeType == 11) t = t.host
    else break
  }
  return { left: a - n.left, right: Math.max(a, o) - n.left, top: s - (n.top + t), bottom: Math.max(s, c) - (n.top + t) }
}
function eo(e) {
  let t = e.getBoundingClientRect(), n = e.ownerDocument.defaultView || window
  return t.left < n.innerWidth && t.right > 0 && t.top < n.innerHeight && t.bottom > 0
}
function to(e, t) {
  let n = e.getBoundingClientRect()
  return { left: 0, right: n.right - n.left, top: t, bottom: n.bottom - (n.top + t) }
}
var no = class {
    constructor(e, t, n, r) {
      this.from = e, this.to = t, this.size = n, this.displaySize = r
    }
    static same(e, t) {
      if (e.length != t.length) return !1
      for (let n = 0; n < e.length; n++) {
        let r = e[n], i = t[n]
        if (r.from != i.from || r.to != i.to || r.size != i.size) return !1
      }
      return !0
    }
    draw(e, t) {
      return V.replace({ widget: new ro(this.displaySize * (t ? e.scaleY : e.scaleX), t) }).range(this.from, this.to)
    }
  },
  ro = class extends Xt {
    constructor(e, t) {
      super(), this.size = e, this.vertical = t
    }
    eq(e) {
      return e.size == this.size && e.vertical == this.vertical
    }
    toDOM() {
      let e = document.createElement(`div`)
      return this.vertical ? e.style.height = this.size + `px` : (e.style.width = this.size + `px`, e.style.height = `2px`, e.style.display = `inline-block`), e
    }
    get estimatedHeight() {
      return this.vertical ? this.size : -1
    }
  },
  io = class {
    constructor(e, t) {
      this.view = e,
        this.state = t,
        this.pixelViewport = { left: 0, right: window.innerWidth, top: 0, bottom: 0 },
        this.inView = !0,
        this.paddingTop = 0,
        this.paddingBottom = 0,
        this.contentDOMWidth = 0,
        this.contentDOMHeight = 0,
        this.editorHeight = 0,
        this.editorWidth = 0,
        this.scaleX = 1,
        this.scaleY = 1,
        this.scrollOffset = 0,
        this.scrolledToBottom = !1,
        this.scrollAnchorPos = 0,
        this.scrollAnchorHeight = -1,
        this.scaler = uo,
        this.scrollTarget = null,
        this.printing = !1,
        this.mustMeasureContent = !0,
        this.defaultTextDirection = U.LTR,
        this.visibleRanges = [],
        this.mustEnforceCursorAssoc = !1
      let n = t.facet(wr).some((e) => typeof e != `function` && e.class == `cm-lineWrapping`)
      this.heightOracle = new La(n),
        this.stateDeco = fo(t),
        this.heightMap = Va.empty().applyChanges(this.stateDeco, p.empty, this.heightOracle.setDoc(t.doc), [new Fr(0, 0, 0, t.doc.length)])
      for (let e = 0; e < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); e++);
      this.updateViewportLines(),
        this.lineGaps = this.ensureLineGaps([]),
        this.lineGapDeco = V.set(this.lineGaps.map((e) => e.draw(this, !1))),
        this.scrollParent = e.scrollDOM,
        this.computeVisibleRanges()
    }
    updateForViewport() {
      let e = [this.viewport], { main: t } = this.state.selection
      for (let n = 0; n <= 1; n++) {
        let r = n ? t.head : t.anchor
        if (!e.some(({ from: e, to: t }) => r >= e && r <= t)) {
          let { from: t, to: n } = this.lineBlockAt(r)
          e.push(new ao(t, n))
        }
      }
      return this.viewports = e.sort((e, t) => e.from - t.from), this.updateScaler()
    }
    updateScaler() {
      let e = this.scaler
      return this.scaler = this.heightMap.height <= 7e6 ? uo : po.get(this.heightOracle, this.heightMap, this.viewports), e.eq(this.scaler) ? 0 : 2
    }
    updateViewportLines() {
      this.viewportLines = [],
        this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (e) => {
          this.viewportLines.push(mo(e, this.scaler))
        })
    }
    update(e, t = null) {
      this.state = e.state
      let n = this.stateDeco
      this.stateDeco = fo(this.state)
      let r = e.changedRanges,
        i = Fr.extendWithRanges(r, Za(n, this.stateDeco, e ? e.changes : C.empty(this.state.doc.length))),
        a = this.heightMap.height,
        o = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset)
      Ia(),
        this.heightMap = this.heightMap.applyChanges(this.stateDeco, e.startState.doc, this.heightOracle.setDoc(this.state.doc), i),
        (this.heightMap.height != a || Fa) && (e.flags |= 2),
        o ? (this.scrollAnchorPos = e.changes.mapPos(o.from, -1), this.scrollAnchorHeight = o.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = a)
      let s = i.length ? this.mapViewport(this.viewport, e.changes) : this.viewport
      ;(t && (t.range.head < s.from || t.range.head > s.to) || !this.viewportIsAppropriate(s)) && (s = this.getViewport(0, t))
      let c = s.from != this.viewport.from || s.to != this.viewport.to
      this.viewport = s,
        e.flags |= this.updateForViewport(),
        (c || !e.changes.empty || e.flags & 2) && this.updateViewportLines(),
        (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) &&
        this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, e.changes))),
        e.flags |= this.computeVisibleRanges(e.changes),
        t && (this.scrollTarget = t),
        !this.mustEnforceCursorAssoc && (e.selectionSet || e.focusChanged) && e.view.lineWrapping && e.state.selection.main.empty &&
        e.state.selection.main.assoc && !e.state.facet(fr) && (this.mustEnforceCursorAssoc = !0)
    }
    measure() {
      let { view: e } = this, t = e.contentDOM, n = window.getComputedStyle(t), r = this.heightOracle, i = n.whiteSpace
      this.defaultTextDirection = n.direction == `rtl` ? U.RTL : U.LTR
      let a = this.heightOracle.mustRefreshForWrapping(i) || this.mustMeasureContent === `refresh`,
        o = t.getBoundingClientRect(),
        s = a || this.mustMeasureContent || this.contentDOMHeight != o.height
      this.contentDOMHeight = o.height, this.mustMeasureContent = !1
      let c = 0, l = 0
      if (o.width && o.height) {
        let { scaleX: e, scaleY: n } = vn(t, o)
        ;(e > .005 && Math.abs(this.scaleX - e) > .005 || n > .005 && Math.abs(this.scaleY - n) > .005) &&
          (this.scaleX = e, this.scaleY = n, c |= 16, a = s = !0)
      }
      let u = (parseInt(n.paddingTop) || 0) * this.scaleY, d = (parseInt(n.paddingBottom) || 0) * this.scaleY
      ;(this.paddingTop != u || this.paddingBottom != d) && (this.paddingTop = u, this.paddingBottom = d, c |= 18),
        this.editorWidth != e.scrollDOM.clientWidth && (r.lineWrapping && (s = !0), this.editorWidth = e.scrollDOM.clientWidth, c |= 16)
      let f = bn(this.view.contentDOM, !1).y
      f != this.scrollParent && (this.scrollParent = f, this.scrollAnchorHeight = -1, this.scrollOffset = 0)
      let m = this.getScrollOffset()
      this.scrollOffset != m && (this.scrollAnchorHeight = -1, this.scrollOffset = m), this.scrolledToBottom = jn(this.scrollParent || e.win)
      let h = (this.printing ? to : $a)(t, this.paddingTop), g = h.top - this.pixelViewport.top, _ = h.bottom - this.pixelViewport.bottom
      this.pixelViewport = h
      let v = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left
      if (v != this.inView && (this.inView = v, v && (s = !0)), !this.inView && !this.scrollTarget && !eo(e.dom)) return 0
      let ee = o.width
      if (
        (this.contentDOMWidth != ee || this.editorHeight != e.scrollDOM.clientHeight) &&
        (this.contentDOMWidth = o.width, this.editorHeight = e.scrollDOM.clientHeight, c |= 16), s
      ) {
        let t = e.docView.measureVisibleLineHeights(this.viewport)
        if (r.mustRefreshForHeights(t) && (a = !0), a || r.lineWrapping && Math.abs(ee - this.contentDOMWidth) > r.charWidth) {
          let { lineHeight: n, charWidth: o, textHeight: s } = e.docView.measureTextSize()
          a = n > 0 && r.refresh(i, n, o, s, Math.max(5, ee / o), t), a && (e.docView.minWidth = 0, c |= 16)
        }
        g > 0 && _ > 0 ? l = Math.max(g, _) : g < 0 && _ < 0 && (l = Math.min(g, _)), Ia()
        for (let n of this.viewports) {
          let i = n.from == this.viewport.from ? t : e.docView.measureVisibleLineHeights(n)
          this.heightMap = (a ? Va.empty().applyChanges(this.stateDeco, p.empty, this.heightOracle, [new Fr(0, 0, 0, e.state.doc.length)]) : this.heightMap)
            .updateHeight(r, 0, a, new Ra(n.from, i))
        }
        Fa && (c |= 2)
      }
      let te = !this.viewportIsAppropriate(this.viewport, l) ||
        this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to)
      return te && (c & 2 && (c |= this.updateScaler()), this.viewport = this.getViewport(l, this.scrollTarget), c |= this.updateForViewport()),
        (c & 2 || te) && this.updateViewportLines(),
        (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(a ? [] : this.lineGaps, e)),
        c |= this.computeVisibleRanges(),
        this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, e.docView.enforceCursorAssoc()),
        c
    }
    get visibleTop() {
      return this.scaler.fromDOM(this.pixelViewport.top)
    }
    get visibleBottom() {
      return this.scaler.fromDOM(this.pixelViewport.bottom)
    }
    getViewport(e, t) {
      let n = .5 - Math.max(-.5, Math.min(.5, e / 1e3 / 2)),
        r = this.heightMap,
        i = this.heightOracle,
        { visibleTop: a, visibleBottom: o } = this,
        s = new ao(r.lineAt(a - n * 1e3, K.ByHeight, i, 0, 0).from, r.lineAt(o + (1 - n) * 1e3, K.ByHeight, i, 0, 0).to)
      if (t) {
        let { head: e } = t.range
        if (e < s.from || e > s.to) {
          let n = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top), a = r.lineAt(e, K.ByPos, i, 0, 0), o
          o = t.y == `center` ? (a.top + a.bottom) / 2 - n / 2 : t.y == `start` || t.y == `nearest` && e < s.from ? a.top : a.bottom - n,
            s = new ao(r.lineAt(o - 500, K.ByHeight, i, 0, 0).from, r.lineAt(o + n + 500, K.ByHeight, i, 0, 0).to)
        }
      }
      return s
    }
    mapViewport(e, t) {
      let n = t.mapPos(e.from, -1), r = t.mapPos(e.to, 1)
      return new ao(this.heightMap.lineAt(n, K.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(r, K.ByPos, this.heightOracle, 0, 0).to)
    }
    viewportIsAppropriate({ from: e, to: t }, n = 0) {
      if (!this.inView) return !0
      let { top: r } = this.heightMap.lineAt(e, K.ByPos, this.heightOracle, 0, 0),
        { bottom: i } = this.heightMap.lineAt(t, K.ByPos, this.heightOracle, 0, 0),
        { visibleTop: a, visibleBottom: o } = this
      return (e == 0 || r <= a - Math.max(10, Math.min(-n, 250))) && (t == this.state.doc.length || i >= o + Math.max(10, Math.min(n, 250))) && r > a - 2e3 &&
        i < o + 2e3
    }
    mapLineGaps(e, t) {
      if (!e.length || t.empty) return e
      let n = []
      for (let r of e) t.touchesRange(r.from, r.to) || n.push(new no(t.mapPos(r.from), t.mapPos(r.to), r.size, r.displaySize))
      return n
    }
    ensureLineGaps(e, t) {
      let n = this.heightOracle.lineWrapping, r = n ? 1e4 : 2e3, i = r >> 1, a = r << 1
      if (this.defaultTextDirection != U.LTR && !n) return []
      let o = [],
        s = (r, a, c, l) => {
          if (a - r < i) return
          let u = this.state.selection.main, d = [u.from]
          u.empty || d.push(u.to)
          for (let e of d) {
            if (e > r && e < a) {
              s(r, e - 10, c, l), s(e + 10, a, c, l)
              return
            }
          }
          let f = lo(e, (e) => e.from >= c.from && e.to <= c.to && Math.abs(e.from - r) < i && Math.abs(e.to - a) < i && !d.some((t) => e.from < t && e.to > t))
          if (!f) {
            if (a < c.to && t && n && t.visibleRanges.some((e) => e.from <= a && e.to >= a)) {
              let e = t.moveToLineBoundary(A.cursor(a), !1, !0).head
              e > r && (a = e)
            }
            let e = this.gapSize(c, r, a, l)
            f = new no(r, a, e, n || e < 2e6 ? e : 2e6)
          }
          o.push(f)
        },
        c = (t) => {
          if (t.length < a || t.type != Zt.Text) return
          let i = oo(t.from, t.to, this.stateDeco)
          if (i.total < a) return
          let o = this.scrollTarget ? this.scrollTarget.range.head : null, c, l
          if (n) {
            let e = r / this.heightOracle.lineLength * this.heightOracle.lineHeight, n, a
            if (o != null) {
              let r = co(i, o), s = ((this.visibleBottom - this.visibleTop) / 2 + e) / t.height
              n = r - s, a = r + s
            } else n = (this.visibleTop - t.top - e) / t.height, a = (this.visibleBottom - t.top + e) / t.height
            c = so(i, n), l = so(i, a)
          } else {
            let n = i.total * this.heightOracle.charWidth, a = r * this.heightOracle.charWidth, s = 0
            if (n > 2e6) {
              for (let n of e) {
                n.from >= t.from && n.from < t.to && n.size != n.displaySize && n.from * this.heightOracle.charWidth + s < this.pixelViewport.left &&
                  (s = n.size - n.displaySize)
              }
            }
            let u = this.pixelViewport.left + s, d = this.pixelViewport.right + s, f, p
            if (o != null) {
              let e = co(i, o), t = ((d - u) / 2 + a) / n
              f = e - t, p = e + t
            } else f = (u - a) / n, p = (d + a) / n
            c = so(i, f), l = so(i, p)
          }
          c > t.from && s(t.from, c, t, i), l < t.to && s(l, t.to, t, i)
        }
      for (let e of this.viewportLines) Array.isArray(e.type) ? e.type.forEach(c) : c(e)
      return o
    }
    gapSize(e, t, n, r) {
      let i = co(r, n) - co(r, t)
      return this.heightOracle.lineWrapping ? e.height * i : r.total * this.heightOracle.charWidth * i
    }
    updateLineGaps(e) {
      no.same(e, this.lineGaps) || (this.lineGaps = e, this.lineGapDeco = V.set(e.map((e) => e.draw(this, this.heightOracle.lineWrapping))))
    }
    computeVisibleRanges(e) {
      let t = this.stateDeco
      this.lineGaps.length && (t = t.concat(this.lineGapDeco))
      let n = []
      R.spans(t, this.viewport.from, this.viewport.to, {
        span(e, t) {
          n.push({ from: e, to: t })
        },
        point() {},
      }, 20)
      let r = 0
      if (n.length != this.visibleRanges.length) r = 12
      else {for (let t = 0; t < n.length && !(r & 8); t++) {
          let i = this.visibleRanges[t], a = n[t]
          ;(i.from != a.from || i.to != a.to) && (r |= 4, e && e.mapPos(i.from, -1) == a.from && e.mapPos(i.to, 1) == a.to || (r |= 8))
        }}
      return this.visibleRanges = n, r
    }
    lineBlockAt(e) {
      return e >= this.viewport.from && e <= this.viewport.to && this.viewportLines.find((t) => t.from <= e && t.to >= e) ||
        mo(this.heightMap.lineAt(e, K.ByPos, this.heightOracle, 0, 0), this.scaler)
    }
    lineBlockAtHeight(e) {
      return e >= this.viewportLines[0].top && e <= this.viewportLines[this.viewportLines.length - 1].bottom &&
          this.viewportLines.find((t) => t.top <= e && t.bottom >= e) ||
        mo(this.heightMap.lineAt(this.scaler.fromDOM(e), K.ByHeight, this.heightOracle, 0, 0), this.scaler)
    }
    getScrollOffset() {
      return this.scrollParent == this.view.scrollDOM
        ? this.scrollParent.scrollTop * this.scaleY
        : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top
    }
    scrollAnchorAt(e) {
      let t = this.lineBlockAtHeight(e + 12 - this.paddingTop)
      return t.from >= this.viewport.from || this.viewportLines[0].top - e > 200 ? t : this.viewportLines[0]
    }
    elementAtHeight(e) {
      return mo(this.heightMap.blockAt(this.scaler.fromDOM(e), this.heightOracle, 0, 0), this.scaler)
    }
    get docHeight() {
      return this.scaler.toDOM(this.heightMap.height)
    }
    get contentHeight() {
      return this.docHeight + this.paddingTop + this.paddingBottom
    }
  },
  ao = class {
    constructor(e, t) {
      this.from = e, this.to = t
    }
  }
function oo(e, t, n) {
  let r = [], i = e, a = 0
  return R.spans(n, e, t, {
    span() {},
    point(e, t) {
      e > i && (r.push({ from: i, to: e }), a += e - i), i = t
    },
  }, 20),
    i < t && (r.push({ from: i, to: t }), a += t - i),
    { total: a, ranges: r }
}
function so({ total: e, ranges: t }, n) {
  if (n <= 0) return t[0].from
  if (n >= 1) return t[t.length - 1].to
  let r = Math.floor(e * n)
  for (let e = 0;; e++) {
    let { from: n, to: i } = t[e], a = i - n
    if (r <= a) return n + r
    r -= a
  }
}
function co(e, t) {
  let n = 0
  for (let { from: r, to: i } of e.ranges) {
    if (t <= i) {
      n += t - r
      break
    }
    n += i - r
  }
  return n / e.total
}
function lo(e, t) {
  for (let n of e) if (t(n)) return n
}
var uo = {
  toDOM(e) {
    return e
  },
  fromDOM(e) {
    return e
  },
  scale: 1,
  eq(e) {
    return e == this
  },
}
function fo(e) {
  let t = e.facet(Tr).filter((e) => typeof e != `function`), n = e.facet(Dr).filter((e) => typeof e != `function`)
  return n.length && t.push(R.join(n)), t
}
var po = class e {
  constructor(e, t) {
    this.scale = e, this.viewports = t
  }
  static get(t, n, r) {
    let i = 0,
      a = 0,
      o = 0,
      s = r.map(({ from: e, to: r }) => {
        let a = n.lineAt(e, K.ByPos, t, 0, 0).top, o = n.lineAt(r, K.ByPos, t, 0, 0).bottom
        return i += o - a, { from: e, to: r, top: a, bottom: o, domTop: 0, domBottom: 0 }
      })
    if (n.height - i < 10) return uo
    let c = (7e6 - i) / (n.height - i)
    for (let e of s) e.domTop = o + (e.top - a) * c, o = e.domBottom = e.domTop + (e.bottom - e.top), a = e.bottom
    return new e(c, s)
  }
  toDOM(e) {
    for (let t = 0, n = 0, r = 0;; t++) {
      let i = t < this.viewports.length ? this.viewports[t] : null
      if (!i || e < i.top) return r + (e - n) * this.scale
      if (e <= i.bottom) return i.domTop + (e - i.top)
      n = i.bottom, r = i.domBottom
    }
  }
  fromDOM(e) {
    for (let t = 0, n = 0, r = 0;; t++) {
      let i = t < this.viewports.length ? this.viewports[t] : null
      if (!i || e < i.domTop) return n + (e - r) / this.scale
      if (e <= i.domBottom) return i.top + (e - i.domTop)
      n = i.bottom, r = i.domBottom
    }
  }
  eq(t) {
    return t instanceof e && this.scale == t.scale && this.viewports.length == t.viewports.length &&
      this.viewports.every((e, n) => e.from == t.viewports[n].from && e.to == t.viewports[n].to)
  }
}
function mo(e, t) {
  if (t.scale == 1) return e
  let n = t.toDOM(e.top), r = t.toDOM(e.bottom)
  return new za(e.from, e.length, n, r - n, Array.isArray(e._content) ? e._content.map((e) => mo(e, t)) : e._content)
}
var ho = j.define({ combine: (e) => e.join(` `) }),
  go = j.define({ combine: (e) => e.indexOf(!0) > -1 }),
  _o = xt.newName(),
  vo = xt.newName(),
  yo = xt.newName(),
  bo = { "&light": `.` + vo, "&dark": `.` + yo }
function xo(e, t, n) {
  return new xt(t, {
    finish(t) {
      return /&/.test(t)
        ? t.replace(/&\w*/, (t) => {
          if (t == `&`) return e
          if (!n || !n[t]) throw RangeError(`Unsupported selector: ${t}`)
          return n[t]
        })
        : e + ` ` + t
    },
  })
}
var So = xo(`.` + _o, {
    "&": {
      position: `relative !important`,
      boxSizing: `border-box`,
      "&.cm-focused": { outline: `1px dotted #212121` },
      display: `flex !important`,
      flexDirection: `column`,
    },
    ".cm-scroller": {
      display: `flex !important`,
      alignItems: `flex-start !important`,
      fontFamily: `monospace`,
      lineHeight: 1.4,
      height: `100%`,
      overflowX: `auto`,
      position: `relative`,
      zIndex: 0,
      overflowAnchor: `none`,
    },
    ".cm-content": {
      margin: 0,
      flexGrow: 2,
      flexShrink: 0,
      display: `block`,
      whiteSpace: `pre`,
      wordWrap: `normal`,
      boxSizing: `border-box`,
      minHeight: `100%`,
      padding: `4px 0`,
      outline: `none`,
      "&[contenteditable=true]": { WebkitUserModify: `read-write-plaintext-only` },
    },
    ".cm-lineWrapping": { whiteSpace_fallback: `pre-wrap`, whiteSpace: `break-spaces`, wordBreak: `break-word`, overflowWrap: `anywhere`, flexShrink: 1 },
    "&light .cm-content": { caretColor: `black` },
    "&dark .cm-content": { caretColor: `white` },
    ".cm-line": { display: `block`, padding: `0 2px 0 6px` },
    ".cm-layer": { userSelect: `none`, position: `absolute`, left: 0, top: 0, contain: `size style`, "& > *": { position: `absolute` } },
    "&light .cm-selectionBackground": { background: `#d9d9d9` },
    "&dark .cm-selectionBackground": { background: `#222` },
    "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": { background: `#d7d4f0` },
    "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": { background: `#233` },
    ".cm-cursorLayer": { pointerEvents: `none` },
    "&.cm-focused > .cm-scroller > .cm-cursorLayer": { animation: `steps(1) cm-blink 1.2s infinite` },
    "@keyframes cm-blink": { "0%": {}, "50%": { opacity: 0 }, "100%": {} },
    "@keyframes cm-blink2": { "0%": {}, "50%": { opacity: 0 }, "100%": {} },
    ".cm-cursor, .cm-dropCursor": { borderLeft: `1.2px solid black`, marginLeft: `-0.6px`, pointerEvents: `none` },
    ".cm-cursor": { display: `none` },
    "&dark .cm-cursor": { borderLeftColor: `#ddd` },
    ".cm-selectionHandle": { backgroundColor: `currentColor`, width: `1.5px` },
    ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
      content: `""`,
      backgroundColor: `inherit`,
      borderRadius: `50%`,
      width: `8px`,
      height: `8px`,
      position: `absolute`,
      left: `-3.25px`,
    },
    ".cm-selectionHandle-start::before": { top: `-8px` },
    ".cm-selectionHandle-end::before": { bottom: `-8px` },
    ".cm-dropCursor": { position: `absolute` },
    "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": { display: `block` },
    ".cm-iso": { unicodeBidi: `isolate` },
    ".cm-announced": { position: `fixed`, top: `-10000px` },
    "@media print": { ".cm-announced": { display: `none` } },
    "&light .cm-activeLine": { backgroundColor: `#cceeff44` },
    "&dark .cm-activeLine": { backgroundColor: `#99eeff33` },
    "&light .cm-specialChar": { color: `red` },
    "&dark .cm-specialChar": { color: `#f78` },
    ".cm-gutters": { flexShrink: 0, display: `flex`, height: `100%`, boxSizing: `border-box`, zIndex: 200 },
    ".cm-gutters-before": { insetInlineStart: 0 },
    ".cm-gutters-after": { insetInlineEnd: 0 },
    "&light .cm-gutters": {
      backgroundColor: `#f5f5f5`,
      color: `#6c6c6c`,
      border: `0px solid #ddd`,
      "&.cm-gutters-before": { borderRightWidth: `1px` },
      "&.cm-gutters-after": { borderLeftWidth: `1px` },
    },
    "&dark .cm-gutters": { backgroundColor: `#333338`, color: `#ccc` },
    ".cm-gutter": { display: `flex !important`, flexDirection: `column`, flexShrink: 0, boxSizing: `border-box`, minHeight: `100%`, overflow: `hidden` },
    ".cm-gutterElement": { boxSizing: `border-box` },
    ".cm-lineNumbers .cm-gutterElement": { padding: `0 3px 0 5px`, minWidth: `20px`, textAlign: `right`, whiteSpace: `nowrap` },
    "&light .cm-activeLineGutter": { backgroundColor: `#e2f2ff` },
    "&dark .cm-activeLineGutter": { backgroundColor: `#222227` },
    ".cm-panels": { boxSizing: `border-box`, position: `sticky`, left: 0, right: 0, zIndex: 300 },
    "&light .cm-panels": { backgroundColor: `#f5f5f5`, color: `black` },
    ".cm-panels-top": { top: `0` },
    ".cm-panels-bottom": { bottom: `0` },
    "&light .cm-panels-top": { borderBottom: `1px solid #ddd` },
    "&light .cm-panels-bottom": { borderTop: `1px solid #ddd` },
    "&dark .cm-panels": { backgroundColor: `#333338`, color: `white` },
    ".cm-dialog": { padding: `2px 19px 4px 6px`, position: `relative`, "& label": { fontSize: `80%` } },
    ".cm-dialog-close": {
      position: `absolute`,
      top: `3px`,
      right: `4px`,
      backgroundColor: `inherit`,
      border: `none`,
      font: `inherit`,
      fontSize: `14px`,
      padding: `0`,
    },
    ".cm-tab": { display: `inline-block`, overflow: `hidden`, verticalAlign: `bottom` },
    ".cm-widgetBuffer": { verticalAlign: `baseline`, height: `1em`, width: 0, display: `inline` },
    ".cm-placeholder": { color: `#888`, display: `inline-block`, verticalAlign: `top`, userSelect: `none` },
    ".cm-highlightSpace": {
      background: `radial-gradient(circle at 50% 55%, #aaa 20%, transparent 0) no-repeat`,
      backgroundSize: `.4em`,
      backgroundPosition: `calc(min(50%, 0px)) center`,
    },
    ".cm-highlightTab": {
      backgroundImage:
        `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>')`,
      backgroundSize: `auto 100%`,
      backgroundPosition: `right 90%`,
      backgroundRepeat: `no-repeat`,
    },
    ".cm-trailingSpace": { backgroundColor: `#ff332255` },
    ".cm-button": { verticalAlign: `middle`, color: `inherit`, fontSize: `70%`, padding: `.2em 1em`, borderRadius: `1px` },
    "&light .cm-button": {
      backgroundImage: `linear-gradient(#eff1f5, #d9d9df)`,
      border: `1px solid #888`,
      "&:active": { backgroundImage: `linear-gradient(#b4b4b4, #d0d3d6)` },
    },
    "&dark .cm-button": {
      backgroundImage: `linear-gradient(#393939, #111)`,
      border: `1px solid #888`,
      "&:active": { backgroundImage: `linear-gradient(#111, #333)` },
    },
    ".cm-textfield": { verticalAlign: `middle`, color: `inherit`, fontSize: `70%`, border: `1px solid silver`, padding: `.2em .5em` },
    "&light .cm-textfield": { backgroundColor: `white` },
    "&dark .cm-textfield": { border: `1px solid #555`, backgroundColor: `inherit` },
  }, bo),
  Co = { childList: !0, characterData: !0, subtree: !0, attributes: !0, characterDataOldValue: !0 },
  wo = B.ie && B.ie_version <= 11,
  To = class {
    constructor(e) {
      this.view = e,
        this.active = !1,
        this.editContext = null,
        this.selectionRange = new xn(),
        this.selectionChanged = !1,
        this.delayedFlush = -1,
        this.resizeTimeout = -1,
        this.queue = [],
        this.delayedAndroidKey = null,
        this.flushingAndroidKey = -1,
        this.lastChange = 0,
        this.scrollTargets = [],
        this.intersection = null,
        this.resizeScroll = null,
        this.intersecting = !1,
        this.gapIntersection = null,
        this.gaps = [],
        this.printQuery = null,
        this.parentCheck = -1,
        this.dom = e.contentDOM,
        this.observer = new MutationObserver((t) => {
          for (let e of t) this.queue.push(e)
          ;(B.ie && B.ie_version <= 11 || B.ios && e.composing) &&
              t.some((e) => e.type == `childList` && e.removedNodes.length || e.type == `characterData` && e.oldValue.length > e.target.nodeValue.length)
            ? this.flushSoon()
            : this.flush()
        }),
        window.EditContext && B.android && e.constructor.EDIT_CONTEXT !== !1 && !(B.chrome && B.chrome_version < 126) &&
        (this.editContext = new ko(e), e.state.facet(vr) && (e.contentDOM.editContext = this.editContext.editContext)),
        wo && (this.onCharData = (e) => {
          this.queue.push({ target: e.target, type: `characterData`, oldValue: e.prevValue }), this.flushSoon()
        }),
        this.onSelectionChange = this.onSelectionChange.bind(this),
        this.onResize = this.onResize.bind(this),
        this.onPrint = this.onPrint.bind(this),
        this.onScroll = this.onScroll.bind(this),
        window.matchMedia && (this.printQuery = window.matchMedia(`print`)),
        typeof ResizeObserver == `function` && (this.resizeScroll = new ResizeObserver(() => {
          this.view.docView?.lastUpdate < Date.now() - 75 && this.onResize()
        }),
          this.resizeScroll.observe(e.scrollDOM)),
        this.addWindowListeners(this.win = e.win),
        this.start(),
        typeof IntersectionObserver == `function` && (this.intersection = new IntersectionObserver((e) => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)),
            e.length > 0 && e[e.length - 1].intersectionRatio > 0 != this.intersecting &&
            (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent(`Event`)))
        }, { threshold: [0, .001] }),
          this.intersection.observe(this.dom),
          this.gapIntersection = new IntersectionObserver((e) => {
            e.length > 0 && e[e.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent(`Event`))
          }, {})),
        this.listenForScroll(),
        this.readSelectionRange()
    }
    onScrollChanged(e) {
      this.view.inputState.runHandlers(`scroll`, e), this.intersecting && this.view.measure()
    }
    onScroll(e) {
      this.intersecting && this.flush(this.pendingRecords().length > 0),
        this.editContext && this.view.requestMeasure(this.editContext.measureReq),
        this.onScrollChanged(e)
    }
    onResize() {
      this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout(() => {
        this.resizeTimeout = -1, this.view.requestMeasure()
      }, 50))
    }
    onPrint(e) {
      ;(e.type != `change` && e.type || e.matches) && (this.view.viewState.printing = !0,
        this.view.measure(),
        setTimeout(() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }, 500))
    }
    updateGaps(e) {
      if (this.gapIntersection && (e.length != this.gaps.length || this.gaps.some((t, n) => t != e[n]))) {
        this.gapIntersection.disconnect()
        for (let t of e) this.gapIntersection.observe(t)
        this.gaps = e
      }
    }
    onSelectionChange(e) {
      let t = this.selectionChanged
      if (!this.readSelectionRange() || this.delayedAndroidKey) return
      let { view: n } = this, r = this.selectionRange
      if (n.state.facet(vr) ? n.root.activeElement != this.dom : !ln(this.dom, r)) return
      let i = r.anchorNode && n.docView.tile.nearest(r.anchorNode)
      i && i.isWidget() && i.widget.ignoreEvent(e)
        ? t || (this.selectionChanged = !1)
        : (B.ie && B.ie_version <= 11 || B.android && B.chrome) && !n.state.selection.main.empty && r.focusNode &&
            dn(r.focusNode, r.focusOffset, r.anchorNode, r.anchorOffset)
        ? this.flushSoon()
        : this.flush(!1)
    }
    readSelectionRange() {
      let { view: e } = this, t = sn(e.root)
      if (!t) return !1
      let n = B.safari && e.root.nodeType == 11 && e.root.activeElement == this.dom && Oo(this.view, t) || t
      if (!n || this.selectionRange.eq(n)) return !1
      let r = ln(this.dom, n)
      return r && !this.selectionChanged && e.inputState.lastFocusTime > Date.now() - 200 && e.inputState.lastTouchTime < Date.now() - 300 && An(this.dom, n)
        ? (this.view.inputState.lastFocusTime = 0, e.docView.updateSelection(), !1)
        : (this.selectionRange.setRange(n), r && (this.selectionChanged = !0), !0)
    }
    setSelectionRange(e, t) {
      this.selectionRange.set(e.node, e.offset, t.node, t.offset), this.selectionChanged = !1
    }
    clearSelectionRange() {
      this.selectionRange.set(null, 0, null, 0)
    }
    listenForScroll() {
      this.parentCheck = -1
      let e = 0, t = null
      for (let n = this.dom; n;) {
        if (H(n)) {
          !t && e < this.scrollTargets.length && this.scrollTargets[e] == n ? e++ : t ||= this.scrollTargets.slice(0, e),
            t && t.push(n),
            n = n.assignedSlot || n.parentNode
        } else if (n.nodeType == 11) n = n.host
        else break
      }
      if (e < this.scrollTargets.length && !t && (t = this.scrollTargets.slice(0, e)), t) {
        for (let e of this.scrollTargets) e.removeEventListener(`scroll`, this.onScroll)
        for (let e of this.scrollTargets = t) e.addEventListener(`scroll`, this.onScroll)
      }
    }
    ignore(e) {
      if (!this.active) return e()
      try {
        return this.stop(), e()
      } finally {
        this.start(), this.clear()
      }
    }
    start() {
      this.active ||= (this.observer.observe(this.dom, Co), wo && this.dom.addEventListener(`DOMCharacterDataModified`, this.onCharData), !0)
    }
    stop() {
      this.active && (this.active = !1, this.observer.disconnect(), wo && this.dom.removeEventListener(`DOMCharacterDataModified`, this.onCharData))
    }
    clear() {
      this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
    }
    delayAndroidKey(e, t) {
      if (!this.delayedAndroidKey) {
        let e = () => {
          let e = this.delayedAndroidKey
          e &&
            (this.clearDelayedAndroidKey(),
              this.view.inputState.lastKeyCode = e.keyCode,
              this.view.inputState.lastKeyTime = Date.now(),
              !this.flush() && e.force && On(this.dom, e.key, e.keyCode))
        }
        this.flushingAndroidKey = this.view.win.requestAnimationFrame(e)
      }
      this.delayedAndroidKey && e != `Enter` ||
        (this.delayedAndroidKey = { key: e, keyCode: t, force: this.lastChange < Date.now() - 50 || !!this.delayedAndroidKey?.force })
    }
    clearDelayedAndroidKey() {
      this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
    }
    flushSoon() {
      this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame(() => {
        this.delayedFlush = -1, this.flush()
      }))
    }
    forceFlush() {
      this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
    }
    pendingRecords() {
      for (let e of this.observer.takeRecords()) this.queue.push(e)
      return this.queue
    }
    processRecords() {
      let e = this.pendingRecords()
      e.length && (this.queue = [])
      let t = -1, n = -1, r = !1
      for (let i of e) {
        let e = this.readMutation(i)
        e && (e.typeOver && (r = !0), t == -1 ? { from: t, to: n } = e : (t = Math.min(e.from, t), n = Math.max(e.to, n)))
      }
      return { from: t, to: n, typeOver: r }
    }
    readChange() {
      let { from: e, to: t, typeOver: n } = this.processRecords(), r = this.selectionChanged && ln(this.dom, this.selectionRange)
      if (e < 0 && !r) return null
      e > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1
      let i = new Vi(this.view, e, t, n)
      return this.view.docView.domChanged = { newSel: i.newSel ? i.newSel.main : null }, i
    }
    flush(e = !0) {
      if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1
      e && this.readSelectionRange()
      let t = this.selectionChanged, n = this.readChange()
      if (!n) return this.view.requestMeasure(), !1
      let r = this.view.state, i = Ui(this.view, n)
      return this.view.state == r && (n.domChanged || t) && this.view.update([]), i
    }
    readMutation(e) {
      let t = this.view.docView.tile.nearest(e.target)
      if (!t || t.isWidget()) return null
      if (t.markDirty(e.type == `attributes`), e.type == `childList`) {
        let n = Eo(t, e.previousSibling || e.target.previousSibling, -1), r = Eo(t, e.nextSibling || e.target.nextSibling, 1)
        return { from: n ? t.posAfter(n) : t.posAtStart, to: r ? t.posBefore(r) : t.posAtEnd, typeOver: !1 }
      }
      return e.type == `characterData` ? { from: t.posAtStart, to: t.posAtEnd, typeOver: e.target.nodeValue == e.oldValue } : null
    }
    setWindow(e) {
      e != this.win && (this.removeWindowListeners(this.win), this.win = e, this.addWindowListeners(this.win))
    }
    addWindowListeners(e) {
      e.addEventListener(`resize`, this.onResize),
        this.printQuery
          ? this.printQuery.addEventListener ? this.printQuery.addEventListener(`change`, this.onPrint) : this.printQuery.addListener(this.onPrint)
          : e.addEventListener(`beforeprint`, this.onPrint),
        e.addEventListener(`scroll`, this.onScroll),
        e.document.addEventListener(`selectionchange`, this.onSelectionChange)
    }
    removeWindowListeners(e) {
      e.removeEventListener(`scroll`, this.onScroll),
        e.removeEventListener(`resize`, this.onResize),
        this.printQuery
          ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener(`change`, this.onPrint) : this.printQuery.removeListener(this.onPrint)
          : e.removeEventListener(`beforeprint`, this.onPrint),
        e.document.removeEventListener(`selectionchange`, this.onSelectionChange)
    }
    update(e) {
      this.editContext &&
        (this.editContext.update(e),
          e.startState.facet(vr) != e.state.facet(vr) && (e.view.contentDOM.editContext = e.state.facet(vr) ? this.editContext.editContext : null))
    }
    destroy() {
      var e, t, n
      this.stop(),
        (e = this.intersection) == null || e.disconnect(),
        (t = this.gapIntersection) == null || t.disconnect(),
        (n = this.resizeScroll) == null || n.disconnect()
      for (let e of this.scrollTargets) e.removeEventListener(`scroll`, this.onScroll)
      this.removeWindowListeners(this.win),
        clearTimeout(this.parentCheck),
        clearTimeout(this.resizeTimeout),
        this.win.cancelAnimationFrame(this.delayedFlush),
        this.win.cancelAnimationFrame(this.flushingAndroidKey),
        this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
    }
  }
function Eo(e, t, n) {
  for (; t;) {
    let r = G.get(t)
    if (r && r.parent == e) return r
    let i = t.parentNode
    t = i == e.dom ? n > 0 ? t.nextSibling : t.previousSibling : i
  }
  return null
}
function Do(e, t) {
  let n = t.startContainer, r = t.startOffset, i = t.endContainer, a = t.endOffset, o = e.docView.domAtPos(e.state.selection.main.anchor, 1)
  return dn(o.node, o.offset, i, a) && ([n, r, i, a] = [i, a, n, r]), { anchorNode: n, anchorOffset: r, focusNode: i, focusOffset: a }
}
function Oo(e, t) {
  if (t.getComposedRanges) {
    let n = t.getComposedRanges(e.root)[0]
    if (n) return Do(e, n)
  }
  let n = null
  function r(e) {
    e.preventDefault(), e.stopImmediatePropagation(), n = e.getTargetRanges()[0]
  }
  return e.contentDOM.addEventListener(`beforeinput`, r, !0),
    e.dom.ownerDocument.execCommand(`indent`),
    e.contentDOM.removeEventListener(`beforeinput`, r, !0),
    n ? Do(e, n) : null
}
var ko = class {
    constructor(e) {
      this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(e.state)
      let t = this.editContext = new window.EditContext({
        text: e.state.doc.sliceString(this.from, this.to),
        selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, e.state.selection.main.anchor))),
        selectionEnd: this.toContextPos(e.state.selection.main.head),
      })
      this.handlers.textupdate = (n) => {
        let r = e.state.selection.main, { anchor: i, head: a } = r, o = this.toEditorPos(n.updateRangeStart), s = this.toEditorPos(n.updateRangeEnd)
        e.inputState.composing >= 0 && !this.composing && (this.composing = { contextBase: n.updateRangeStart, editorBase: o, drifted: !1 })
        let c = s - o > n.text.length
        o == this.from && i < this.from ? o = i : s == this.to && i > this.to && (s = i)
        let l = Ki(e.state.sliceDoc(o, s), n.text, (c ? r.from : r.to) - o, c ? `end` : null)
        if (!l) {
          let t = A.single(this.toEditorPos(n.selectionStart), this.toEditorPos(n.selectionEnd))
          Yi(t, r) || e.dispatch({ selection: t, userEvent: `select` })
          return
        }
        let u = {
          from: l.from + o,
          to: l.toA + o,
          insert: p.of(
            n.text.slice(l.from, l.toB).split(`
`),
          ),
        }
        if (
          (B.mac || B.android) && u.from == a - 1 && /^\. ?$/.test(n.text) && e.contentDOM.getAttribute(`autocorrect`) == `off` &&
          (u = { from: o, to: s, insert: p.of([n.text.replace(`.`, ` `)]) }),
            this.pendingContextChange = u,
            !e.state.readOnly
        ) {
          let t = this.to - this.from + (u.to - u.from + u.insert.length)
          Wi(e, u, A.single(this.toEditorPos(n.selectionStart, t), this.toEditorPos(n.selectionEnd, t)))
        }
        this.pendingContextChange && (this.revertPending(e.state), this.setSelection(e.state)),
          u.from < u.to && !u.insert.length && e.inputState.composing >= 0 &&
          !/[\\p{Alphabetic}\\p{Number}_]/.test(t.text.slice(Math.max(0, n.updateRangeStart - 1), Math.min(t.text.length, n.updateRangeStart + 1))) &&
          this.handlers.compositionend(n)
      },
        this.handlers.characterboundsupdate = (n) => {
          let r = [], i = null
          for (let t = this.toEditorPos(n.rangeStart), a = this.toEditorPos(n.rangeEnd); t < a; t++) {
            let n = e.coordsForChar(t)
            i = n && new DOMRect(n.left, n.top, n.right - n.left, n.bottom - n.top) || i || new DOMRect(), r.push(i)
          }
          t.updateCharacterBounds(n.rangeStart, r)
        },
        this.handlers.textformatupdate = (t) => {
          let n = []
          for (let e of t.getTextFormats()) {
            let t = e.underlineStyle, r = e.underlineThickness
            if (!/none/i.test(t) && !/none/i.test(r)) {
              let i = this.toEditorPos(e.rangeStart), a = this.toEditorPos(e.rangeEnd)
              if (i < a) {
                let e = `text-decoration: underline ${/^[a-z]/.test(t) ? t + ` ` : t == `Dashed` ? `dashed ` : t == `Squiggle` ? `wavy ` : ``}${
                  /thin/i.test(r) ? 1 : 2
                }px`
                n.push(V.mark({ attributes: { style: e } }).range(i, a))
              }
            }
          }
          e.dispatch({ effects: gr.of(V.set(n)) })
        },
        this.handlers.compositionstart = () => {
          e.inputState.composing < 0 && (e.inputState.composing = 0, e.inputState.compositionFirstChange = !0)
        },
        this.handlers.compositionend = () => {
          if (e.inputState.composing = -1, e.inputState.compositionFirstChange = null, this.composing) {
            let { drifted: t } = this.composing
            this.composing = null, t && this.reset(e.state)
          }
        }
      for (let e in this.handlers) t.addEventListener(e, this.handlers[e])
      this.measureReq = {
        read: (e) => {
          let t = sn(e.root)
          t && t.rangeCount && this.editContext.updateSelectionBounds(t.getRangeAt(0).getBoundingClientRect())
        },
      }
    }
    applyEdits(e) {
      let t = 0, n = !1, r = this.pendingContextChange
      return e.changes.iterChanges((i, a, o, s, c) => {
        if (n) return
        let l = c.length - (a - i)
        if (r && a >= r.to) {
          if (r.from == i && r.to == a && r.insert.eq(c)) {
            r = this.pendingContextChange = null, t += l, this.to += l
            return
          }
          r = null, this.revertPending(e.state)
        }
        if (i += t, a += t, a <= this.from) this.from += l, this.to += l
        else if (i < this.to) {
          if (i < this.from || a > this.to || this.to - this.from + c.length > 3e4) {
            n = !0
            return
          }
          this.editContext.updateText(this.toContextPos(i), this.toContextPos(a), c.toString()), this.to += l
        }
        t += l
      }),
        r && !n && this.revertPending(e.state),
        !n
    }
    update(e) {
      let t = this.pendingContextChange, n = e.startState.selection.main
      this.composing &&
        (this.composing.drifted ||
          !e.changes.touchesRange(n.from, n.to) && e.transactions.some((e) => !e.isUserEvent(`input.type`) && e.changes.touchesRange(this.from, this.to)))
        ? (this.composing.drifted = !0, this.composing.editorBase = e.changes.mapPos(this.composing.editorBase))
        : !this.applyEdits(e) || !this.rangeIsValid(e.state)
        ? (this.pendingContextChange = null, this.reset(e.state))
        : (e.docChanged || e.selectionSet || t) && this.setSelection(e.state),
        (e.geometryChanged || e.docChanged || e.selectionSet) && e.view.requestMeasure(this.measureReq)
    }
    resetRange(e) {
      let { head: t } = e.selection.main
      this.from = Math.max(0, t - 1e4), this.to = Math.min(e.doc.length, t + 1e4)
    }
    reset(e) {
      this.resetRange(e), this.editContext.updateText(0, this.editContext.text.length, e.doc.sliceString(this.from, this.to)), this.setSelection(e)
    }
    revertPending(e) {
      let t = this.pendingContextChange
      this.pendingContextChange = null,
        this.editContext.updateText(this.toContextPos(t.from), this.toContextPos(t.from + t.insert.length), e.doc.sliceString(t.from, t.to))
    }
    setSelection(e) {
      let { main: t } = e.selection, n = this.toContextPos(Math.max(this.from, Math.min(this.to, t.anchor))), r = this.toContextPos(t.head)
      ;(this.editContext.selectionStart != n || this.editContext.selectionEnd != r) && this.editContext.updateSelection(n, r)
    }
    rangeIsValid(e) {
      let { head: t } = e.selection.main
      return !(this.from > 0 && t - this.from < 500 || this.to < e.doc.length && this.to - t < 500 || this.to - this.from > 3e4)
    }
    toEditorPos(e, t = this.to - this.from) {
      e = Math.min(e, t)
      let n = this.composing
      return n && n.drifted ? n.editorBase + (e - n.contextBase) : e + this.from
    }
    toContextPos(e) {
      let t = this.composing
      return t && t.drifted ? t.contextBase + (e - t.editorBase) : e - this.from
    }
    destroy() {
      for (let e in this.handlers) this.editContext.removeEventListener(e, this.handlers[e])
    }
  },
  q = class e {
    get state() {
      return this.viewState.state
    }
    get viewport() {
      return this.viewState.viewport
    }
    get visibleRanges() {
      return this.viewState.visibleRanges
    }
    get inView() {
      return this.viewState.inView
    }
    get composing() {
      return !!this.inputState && this.inputState.composing > 0
    }
    get compositionStarted() {
      return !!this.inputState && this.inputState.composing >= 0
    }
    get root() {
      return this._root
    }
    get win() {
      return this.dom.ownerDocument.defaultView || window
    }
    constructor(e = {}) {
      this.plugins = [],
        this.pluginMap = new Map(),
        this.editorAttrs = {},
        this.contentAttrs = {},
        this.bidiCache = [],
        this.destroyed = !1,
        this.updateState = 2,
        this.measureScheduled = -1,
        this.measureRequests = [],
        this.clearAnnouncement = -1,
        this.contentDOM = document.createElement(`div`),
        this.scrollDOM = document.createElement(`div`),
        this.scrollDOM.tabIndex = -1,
        this.scrollDOM.className = `cm-scroller`,
        this.scrollDOM.appendChild(this.contentDOM),
        this.announceDOM = document.createElement(`div`),
        this.announceDOM.className = `cm-announced`,
        this.announceDOM.setAttribute(`aria-live`, `polite`),
        this.dom = document.createElement(`div`),
        this.dom.appendChild(this.announceDOM),
        this.dom.appendChild(this.scrollDOM),
        e.parent && e.parent.appendChild(this.dom)
      let { dispatch: t } = e
      this.dispatchTransactions = e.dispatchTransactions || t && ((e) => e.forEach((e) => t(e, this))) || ((e) => this.update(e)),
        this.dispatch = this.dispatch.bind(this),
        this._root = e.root || kn(e.parent) || document,
        this.viewState = new io(this, e.state || L.create(e)),
        e.scrollTo && e.scrollTo.is(hr) && (this.viewState.scrollTarget = e.scrollTo.value.clip(this.viewState.state)),
        this.plugins = this.state.facet(br).map((e) => new Sr(e))
      for (let e of this.plugins) e.update(this)
      this.observer = new To(this),
        this.inputState = new Xi(this),
        this.inputState.ensureHandlers(this.plugins),
        this.docView = new ui(this),
        this.mountStyles(),
        this.updateAttrs(),
        this.updateState = 0,
        this.requestMeasure(),
        document.fonts?.ready && document.fonts.ready.then(() => {
          this.viewState.mustMeasureContent = `refresh`, this.requestMeasure()
        })
    }
    dispatch(...e) {
      let t = e.length == 1 && e[0] instanceof F ? e : e.length == 1 && Array.isArray(e[0]) ? e[0] : [this.state.update(...e)]
      this.dispatchTransactions(t, this)
    }
    update(t) {
      if (this.updateState != 0) throw Error(`Calls to EditorView.update are not allowed while an update is in progress`)
      let n = !1, r = !1, i, a = this.state
      for (let e of t) {
        if (e.startState != a) throw RangeError(`Trying to update state with a transaction that doesn't start from the previous state.`)
        a = e.state
      }
      if (this.destroyed) {
        this.viewState.state = a
        return
      }
      let o = this.hasFocus, s = 0, c = null
      t.some((e) => e.annotation(ka))
        ? (this.inputState.notifiedFocused = o, s = 1)
        : o != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = o, c = Aa(a, o), c || (s = 1))
      let l = this.observer.delayedAndroidKey, u = null
      if (
        l
          ? (this.observer.clearDelayedAndroidKey(),
            u = this.observer.readChange(),
            (u && !this.state.doc.eq(a.doc) || !this.state.selection.eq(a.selection)) && (u = null))
          : this.observer.clear(), a.facet(L.phrases) != this.state.facet(L.phrases)
      ) return this.setState(a)
      i = Ir.create(this, a, t), i.flags |= s
      let d = this.viewState.scrollTarget
      try {
        this.updateState = 2
        for (let n of t) {
          if (d &&= d.map(n.changes), n.scrollIntoView) {
            let { main: t } = n.state.selection, { x: r, y: i } = this.state.facet(e.cursorScrollMargin)
            d = new mr(t.empty ? t : A.cursor(t.head, t.head > t.anchor ? -1 : 1), `nearest`, `nearest`, i, r)
          }
          for (let e of n.effects) e.is(hr) && (d = e.value.clip(this.state))
        }
        this.viewState.update(i, d),
          this.bidiCache = Mo.update(this.bidiCache, i.changes),
          i.empty || (this.updatePlugins(i), this.inputState.update(i)),
          n = this.docView.update(i),
          this.state.facet(Pr) != this.styleModules && this.mountStyles(),
          r = this.updateAttrs(),
          this.showAnnouncements(t),
          this.docView.updateSelection(n, t.some((e) => e.isUserEvent(`select.pointer`)))
      } finally {
        this.updateState = 0
      }
      if (
        i.startState.facet(ho) != i.state.facet(ho) && (this.viewState.mustMeasureContent = !0),
          (n || r || d || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(),
          n && this.docViewUpdate(),
          !i.empty
      ) {
        for (let e of this.state.facet(or)) {
          try {
            e(i)
          } catch (e) {
            _r(this.state, e, `update listener`)
          }
        }
      }
      ;(c || u) && Promise.resolve().then(() => {
        c && this.state == c.startState && this.dispatch(c), u && !Ui(this, u) && l.force && On(this.contentDOM, l.key, l.keyCode)
      })
    }
    setState(e) {
      if (this.updateState != 0) throw Error(`Calls to EditorView.setState are not allowed while an update is in progress`)
      if (this.destroyed) {
        this.viewState.state = e
        return
      }
      this.updateState = 2
      let t = this.hasFocus
      try {
        for (let e of this.plugins) e.destroy(this)
        this.viewState = new io(this, e), this.plugins = e.facet(br).map((e) => new Sr(e)), this.pluginMap.clear()
        for (let e of this.plugins) e.update(this)
        this.docView.destroy(),
          this.docView = new ui(this),
          this.inputState.ensureHandlers(this.plugins),
          this.mountStyles(),
          this.updateAttrs(),
          this.bidiCache = []
      } finally {
        this.updateState = 0
      }
      t && this.focus(), this.requestMeasure()
    }
    updatePlugins(e) {
      let t = e.startState.facet(br), n = e.state.facet(br)
      if (t != n) {
        let r = []
        for (let i of n) {
          let n = t.indexOf(i)
          if (n < 0) r.push(new Sr(i))
          else {
            let t = this.plugins[n]
            t.mustUpdate = e, r.push(t)
          }
        }
        for (let t of this.plugins) t.mustUpdate != e && t.destroy(this)
        this.plugins = r, this.pluginMap.clear()
      } else for (let t of this.plugins) t.mustUpdate = e
      for (let e = 0; e < this.plugins.length; e++) this.plugins[e].update(this)
      t != n && this.inputState.ensureHandlers(this.plugins)
    }
    docViewUpdate() {
      for (let e of this.plugins) {
        let t = e.value
        if (t && t.docViewUpdate) {
          try {
            t.docViewUpdate(this)
          } catch (e) {
            _r(this.state, e, `doc view update listener`)
          }
        }
      }
    }
    measure(e = !0) {
      if (this.destroyed) return
      if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) {
        this.measureScheduled = -1, this.requestMeasure()
        return
      }
      this.measureScheduled = 0, e && this.observer.forceFlush()
      let t = null,
        n = this.viewState.scrollParent,
        r = this.viewState.getScrollOffset(),
        { scrollAnchorPos: i, scrollAnchorHeight: a, scaleY: o } = this.viewState
      Math.abs(r - this.viewState.scrollOffset) > 1 && (a = -1), this.viewState.scrollAnchorHeight = -1
      try {
        for (let e = 0;; e++) {
          if (a < 0) {
            if (jn(n || this.win)) i = -1, a = this.viewState.heightMap.height / this.viewState.scaleY
            else {
              let e = this.viewState.scrollAnchorAt(r)
              i = e.from, a = e.top
            }
            o = this.viewState.scaleY
          }
          this.updateState = 1
          let s = this.viewState.measure()
          if (!s && !this.measureRequests.length && this.viewState.scrollTarget == null) break
          if (e > 5) {
            console.warn(this.measureRequests.length ? `Measure loop restarted more than 5 times` : `Viewport failed to stabilize`)
            break
          }
          let c = []
          s & 4 || ([this.measureRequests, c] = [c, this.measureRequests])
          let l = c.map((e) => {
              try {
                return e.read(this)
              } catch (e) {
                return _r(this.state, e), jo
              }
            }),
            u = Ir.create(this, this.state, []),
            d = !1
          u.flags |= s,
            t ? t.flags |= s : t = u,
            this.updateState = 2,
            u.empty || (this.updatePlugins(u), this.inputState.update(u), this.updateAttrs(), d = this.docView.update(u), d && this.docViewUpdate())
          for (let e = 0; e < c.length; e++) {
            if (l[e] != jo) {
              try {
                let t = c[e]
                t.write && t.write(l[e], this)
              } catch (e) {
                _r(this.state, e)
              }
            }
          }
          if (d && this.docView.updateSelection(!0), !u.viewportChanged && this.measureRequests.length == 0) {
            if (this.viewState.editorHeight) {
              if (this.viewState.scrollTarget) {
                this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, a = -1
                continue
              }
              {
                let e = (i < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(i).top) / this.viewState.scaleY - a / o
                if (
                  (e > 1 || e < -1) && !(B.ios && this.inputState.lastIOSMomentumScroll > Date.now() - 100) &&
                  (n == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)
                ) {
                  r += e, n ? i < 0 ? n.scrollTop = n.scrollHeight : n.scrollTop += e : this.win.scrollBy(0, e), a = -1
                  continue
                }
              }
            }
            break
          }
        }
      } finally {
        this.updateState = 0, this.measureScheduled = -1
      }
      if (t && !t.empty) { for (let e of this.state.facet(or)) e(t) }
    }
    get themeClasses() {
      return _o + ` ` + (this.state.facet(go) ? yo : vo) + ` ` + this.state.facet(ho)
    }
    updateAttrs() {
      let e = No(this, Cr, { class: `cm-editor` + (this.hasFocus ? ` cm-focused ` : ` `) + this.themeClasses }),
        t = {
          spellcheck: `false`,
          autocorrect: `off`,
          autocapitalize: `off`,
          writingsuggestions: `false`,
          translate: `no`,
          contenteditable: this.state.facet(vr) ? `true` : `false`,
          class: `cm-content`,
          style: `${B.tabSize}: ${this.state.tabSize}`,
          role: `textbox`,
          "aria-multiline": `true`,
        }
      this.state.readOnly && (t[`aria-readonly`] = `true`), No(this, wr, t)
      let n = this.observer.ignore(() => {
        let n = Jt(this.contentDOM, this.contentAttrs, t), r = Jt(this.dom, this.editorAttrs, e)
        return n || r
      })
      return this.editorAttrs = e, this.contentAttrs = t, n
    }
    showAnnouncements(t) {
      let n = !0
      for (let r of t) {
        for (let t of r.effects) {
          if (t.is(e.announce)) {
            n &&= (this.announceDOM.textContent = ``,
              this.win.clearTimeout(this.clearAnnouncement),
              this.clearAnnouncement = this.win.setTimeout(() => {
                this.announceDOM.textContent = `\xA0`
              }, 200),
              !1)
            let e = this.announceDOM.appendChild(document.createElement(`div`))
            e.textContent = t.value
          }
        }
      }
    }
    mountStyles() {
      this.styleModules = this.state.facet(Pr)
      let t = this.state.facet(e.cspNonce)
      xt.mount(this.root, this.styleModules.concat(So).reverse(), t ? { nonce: t } : void 0)
    }
    readMeasured() {
      if (this.updateState == 2) throw Error(`Reading the editor layout isn't allowed during an update`)
      this.updateState == 0 && this.measureScheduled > -1 && this.measure(!1)
    }
    requestMeasure(e) {
      if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame(() => this.measure())), e) {
        if (this.measureRequests.indexOf(e) > -1) return
        if (e.key != null) {
          for (let t = 0; t < this.measureRequests.length; t++) {
            if (this.measureRequests[t].key === e.key) {
              this.measureRequests[t] = e
              return
            }
          }
        }
        this.measureRequests.push(e)
      }
    }
    plugin(e) {
      let t = this.pluginMap.get(e)
      return (t === void 0 || t && t.plugin != e) && this.pluginMap.set(e, t = this.plugins.find((t) => t.plugin == e) || null), t && t.update(this).value
    }
    get documentTop() {
      return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
    }
    get documentPadding() {
      return { top: this.viewState.paddingTop, bottom: this.viewState.paddingBottom }
    }
    get scaleX() {
      return this.viewState.scaleX
    }
    get scaleY() {
      return this.viewState.scaleY
    }
    elementAtHeight(e) {
      return this.readMeasured(), this.viewState.elementAtHeight(e)
    }
    lineBlockAtHeight(e) {
      return this.readMeasured(), this.viewState.lineBlockAtHeight(e)
    }
    get viewportLineBlocks() {
      return this.viewState.viewportLines
    }
    lineBlockAt(e) {
      return this.viewState.lineBlockAt(e)
    }
    get contentHeight() {
      return this.viewState.contentHeight
    }
    moveByChar(e, t, n) {
      return Mi(this, e, Di(this, e, t, n))
    }
    moveByGroup(e, t) {
      return Mi(this, e, Di(this, e, t, (t) => Oi(this, e.head, t)))
    }
    visualLineSide(e, t) {
      return t ? A.cursor(e.to, 1) : A.cursor(e.from, -1)
    }
    moveToLineBoundary(e, t, n = !0) {
      return Ei(this, e, t, n)
    }
    moveVertically(e, t, n) {
      return Mi(this, e, ki(this, e, t, n))
    }
    domAtPos(e, t = 1) {
      return this.docView.domAtPos(e, t)
    }
    posAtDOM(e, t = 0) {
      return this.docView.posFromDOM(e, t)
    }
    posAtCoords(e, t = !0) {
      this.readMeasured()
      let n = Pi(this, e, t)
      return n && n.pos
    }
    posAndSideAtCoords(e, t = !0) {
      return this.readMeasured(), Pi(this, e, t)
    }
    coordsAtPos(e, t = 1) {
      this.readMeasured()
      let n = this.state.doc.lineAt(e), r = this.bidiSpans(n), i = r[Wn.find(r, e - n.from, -1, t)]
      return n.length && (e == n.from && t < 0 || e == n.to && t > 0) && i.dir != this.textDirectionAt(n.from) &&
        (e == n.to ? (e = n.from + i.from, t = 1) : (e = n.from + i.to, t = -1)),
        this.docView.coordsAt(e, t, i.dir == U.RTL)
    }
    coordsForChar(e) {
      return this.readMeasured(), this.docView.coordsForChar(e)
    }
    get defaultCharacterWidth() {
      return this.viewState.heightOracle.charWidth
    }
    get defaultLineHeight() {
      return this.viewState.heightOracle.lineHeight
    }
    get textDirection() {
      return this.viewState.defaultTextDirection
    }
    textDirectionAt(e) {
      return !this.state.facet(dr) || e < this.viewport.from || e > this.viewport.to
        ? this.textDirection
        : (this.readMeasured(), this.docView.textDirectionAt(e))
    }
    get lineWrapping() {
      return this.viewState.heightOracle.lineWrapping
    }
    bidiSpans(e) {
      if (e.length > Ao) return Qn(e.length)
      let t = this.textDirectionAt(e.from), n
      for (let r of this.bidiCache) if (r.from == e.from && r.dir == t && (r.fresh || Gn(r.isolates, n = Ar(this, e)))) return r.order
      n ||= Ar(this, e)
      let r = Zn(e.text, t, n)
      return this.bidiCache.push(new Mo(e.from, e.to, t, n, !0, r)), r
    }
    get hasFocus() {
      return (this.dom.ownerDocument.hasFocus() || B.safari && this.inputState?.lastContextMenu > Date.now() - 3e4) &&
        this.root.activeElement == this.contentDOM
    }
    focus() {
      this.observer.ignore(() => {
        Tn(this.contentDOM), this.docView.updateSelection()
      })
    }
    setRoot(e) {
      this._root != e && (this._root = e, this.observer.setWindow((e.nodeType == 9 ? e : e.ownerDocument).defaultView || window), this.mountStyles())
    }
    destroy() {
      this.root.activeElement == this.contentDOM && this.contentDOM.blur()
      for (let e of this.plugins) e.destroy(this)
      this.plugins = [],
        this.inputState.destroy(),
        this.docView.destroy(),
        this.dom.remove(),
        this.observer.destroy(),
        this.win.clearTimeout(this.clearAnnouncement),
        this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled),
        this.destroyed = !0
    }
    static scrollIntoView(e, t = {}) {
      return hr.of(new mr(typeof e == `number` ? A.cursor(e) : e, t.y ?? `nearest`, t.x ?? `nearest`, t.yMargin ?? 5, t.xMargin ?? 5))
    }
    scrollSnapshot() {
      let { scrollTop: e, scrollLeft: t } = this.scrollDOM, n = this.viewState.scrollAnchorAt(e)
      return hr.of(new mr(A.cursor(n.from), `start`, `start`, n.top - e, t, !0))
    }
    setTabFocusMode(e) {
      e == null
        ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1
        : typeof e == `boolean`
        ? this.inputState.tabFocusMode = e ? 0 : -1
        : this.inputState.tabFocusMode != 0 && (this.inputState.tabFocusMode = Date.now() + e)
    }
    static domEventHandlers(e) {
      return xr.define(() => ({}), { eventHandlers: e })
    }
    static domEventObservers(e) {
      return xr.define(() => ({}), { eventObservers: e })
    }
    static theme(e, t) {
      let n = xt.newName(), r = [ho.of(n), Pr.of(xo(`.${n}`, e))]
      return t && t.dark && r.push(go.of(!0)), r
    }
    static baseTheme(e) {
      return Se.lowest(Pr.of(xo(`.` + _o, e, bo)))
    }
    static findFromDOM(e) {
      let t = e.querySelector(`.cm-content`)
      return (t && G.get(t) || G.get(e))?.root?.view || null
    }
  }
q.styleModule = Pr,
  q.inputHandler = sr,
  q.clipboardInputFilter = lr,
  q.clipboardOutputFilter = ur,
  q.scrollHandler = pr,
  q.focusChangeEffect = cr,
  q.perLineTextDirection = dr,
  q.exceptionSink = ar,
  q.updateListener = or,
  q.editable = vr,
  q.mouseSelectionStyle = ir,
  q.dragMovesSelection = rr,
  q.clickAddsSelectionRange = nr,
  q.decorations = Tr,
  q.blockWrappers = Er,
  q.outerDecorations = Dr,
  q.atomicRanges = Or,
  q.bidiIsolatedRanges = kr,
  q.cursorScrollMargin = j.define({
    combine: (e) => {
      let t = 5, n = 5
      for (let r of e) typeof r == `number` ? t = n = r : { x: t, y: n } = r
      return { x: t, y: n }
    },
  }),
  q.scrollMargins = Mr,
  q.darkTheme = go,
  q.cspNonce = j.define({ combine: (e) => e.length ? e[0] : `` }),
  q.contentAttributes = wr,
  q.editorAttributes = Cr,
  q.lineWrapping = q.contentAttributes.of({ class: `cm-lineWrapping` }),
  q.announce = P.define()
var Ao = 4096,
  jo = {},
  Mo = class e {
    constructor(e, t, n, r, i, a) {
      this.from = e, this.to = t, this.dir = n, this.isolates = r, this.fresh = i, this.order = a
    }
    static update(t, n) {
      if (n.empty && !t.some((e) => e.fresh)) return t
      let r = [], i = t.length ? t[t.length - 1].dir : U.LTR
      for (let a = Math.max(0, t.length - 10); a < t.length; a++) {
        let o = t[a]
        o.dir == i && !n.touchesRange(o.from, o.to) && r.push(new e(n.mapPos(o.from, 1), n.mapPos(o.to, -1), o.dir, o.isolates, !1, o.order))
      }
      return r
    }
  }
function No(e, t, n) {
  for (let r = e.state.facet(t), i = r.length - 1; i >= 0; i--) {
    let t = r[i], a = typeof t == `function` ? t(e) : t
    a && Wt(a, n)
  }
  return n
}
var Po = B.mac ? `mac` : B.windows ? `win` : B.linux ? `linux` : `key`
function Fo(e, t) {
  let n = e.split(/-(?!$)/), r = n[n.length - 1]
  r == `Space` && (r = ` `)
  let i, a, o, s
  for (let e = 0; e < n.length - 1; ++e) {
    let r = n[e]
    if (/^(cmd|meta|m)$/i.test(r)) s = !0
    else if (/^a(lt)?$/i.test(r)) i = !0
    else if (/^(c|ctrl|control)$/i.test(r)) a = !0
    else if (/^s(hift)?$/i.test(r)) o = !0
    else if (/^mod$/i.test(r)) t == `mac` ? s = !0 : a = !0
    else throw Error(`Unrecognized modifier name: ` + r)
  }
  return i && (r = `Alt-` + r), a && (r = `Ctrl-` + r), s && (r = `Meta-` + r), o && (r = `Shift-` + r), r
}
function Io(e, t, n) {
  return t.altKey && (e = `Alt-` + e), t.ctrlKey && (e = `Ctrl-` + e), t.metaKey && (e = `Meta-` + e), n !== !1 && t.shiftKey && (e = `Shift-` + e), e
}
var Lo = Se.default(q.domEventHandlers({
    keydown(e, t) {
      return Ko(Bo(t.state), e, t, `editor`)
    },
  })),
  Ro = j.define({ enables: Lo }),
  zo = new WeakMap()
function Bo(e) {
  let t = e.facet(Ro), n = zo.get(t)
  return n || zo.set(t, n = Wo(t.reduce((e, t) => e.concat(t), []))), n
}
function Vo(e, t, n) {
  return Ko(Bo(e.state), t, e, n)
}
var Ho = null, Uo = 4e3
function Wo(e, t = Po) {
  let n = Object.create(null),
    r = Object.create(null),
    i = (e, t) => {
      let n = r[e]
      if (n == null) r[e] = t
      else if (n != t) throw Error(`Key binding ` + e + ` is used both as a regular binding and as a multi-stroke prefix`)
    },
    a = (e, r, a, o, s) => {
      let c = n[e] || (n[e] = Object.create(null)), l = r.split(/ (?!$)/).map((e) => Fo(e, t))
      for (let t = 1; t < l.length; t++) {
        let n = l.slice(0, t).join(` `)
        i(n, !0),
          c[n] || (c[n] = {
            preventDefault: !0,
            stopPropagation: !1,
            run: [(t) => {
              let r = Ho = { view: t, prefix: n, scope: e }
              return setTimeout(() => {
                Ho == r && (Ho = null)
              }, Uo),
                !0
            }],
          })
      }
      let u = l.join(` `)
      i(u, !1)
      let d = c[u] || (c[u] = { preventDefault: !1, stopPropagation: !1, run: (c._any?.run)?.slice() || [] })
      a && d.run.push(a), o && (d.preventDefault = !0), s && (d.stopPropagation = !0)
    }
  for (let r of e) {
    let e = r.scope ? r.scope.split(` `) : [`editor`]
    if (r.any) {
      for (let t of e) {
        let e = n[t] || (n[t] = Object.create(null))
        e._any ||= { preventDefault: !1, stopPropagation: !1, run: [] }
        let { any: i } = r
        for (let t in e) e[t].run.push((e) => i(e, Go))
      }
    }
    let i = r[t] || r.key
    if (i) { for (let t of e) a(t, i, r.run, r.preventDefault, r.stopPropagation), r.shift && a(t, `Shift-` + i, r.shift, r.preventDefault, r.stopPropagation) }
  }
  return n
}
var Go = null
function Ko(e, t, n, r) {
  Go = t
  let i = jt(t), a = se(ae(i, 0)) == i.length && i != ` `, o = ``, s = !1, c = !1, l = !1
  Ho && Ho.view == n && Ho.scope == r && (o = Ho.prefix + ` `, na.indexOf(t.keyCode) < 0 && (c = !0, Ho = null))
  let u = new Set(),
    d = (e) => {
      if (e) {
        for (let t of e.run) if (!u.has(t) && (u.add(t), t(n))) return e.stopPropagation && (l = !0), !0
        e.preventDefault && (e.stopPropagation && (l = !0), c = !0)
      }
      return !1
    },
    f = e[r],
    p,
    m
  return f &&
    (d(f[o + Io(i, t, !a)])
      ? s = !0
      : a && (t.altKey || t.metaKey || t.ctrlKey) && !(B.windows && t.ctrlKey && t.altKey) && !(B.mac && t.altKey && !(t.ctrlKey || t.metaKey)) &&
          (p = Tt[t.keyCode]) && p != i
      ? (d(f[o + Io(p, t, !0)]) || t.shiftKey && (m = Et[t.keyCode]) != i && m != p && d(f[o + Io(m, t, !1)])) && (s = !0)
      : a && t.shiftKey && d(f[o + Io(i, t, !0)]) && (s = !0),
      !s && d(f._any) && (s = !0)),
    c && (s = !0),
    s && l && t.stopPropagation(),
    Go = null,
    s
}
var qo = !B.ios, Jo = B.gecko && B.gecko_version == 153 ? `#ffffff01` : `transparent`
;({ ...qo ? { "& ::selection, &::selection": { backgroundColor: `${Jo} !important` } } : {} }),
  { ...qo ? { "&::selection, & ::selection": { backgroundColor: `Highlight !important` } } : {} },
  /x/.unicode
function Yo() {
  return Zo
}
var Xo = V.line({ class: `cm-activeLine` }),
  Zo = xr.fromClass(
    class {
      constructor(e) {
        this.decorations = this.getDeco(e)
      }
      update(e) {
        ;(e.docChanged || e.selectionSet) && (this.decorations = this.getDeco(e.view))
      }
      getDeco(e) {
        let t = -1, n = []
        for (let r of e.state.selection.ranges) {
          let i = e.lineBlockAt(r.head)
          i.from > t && (n.push(Xo.range(i.from)), t = i.from)
        }
        return V.set(n)
      }
    },
    { decorations: (e) => e.decorations },
  ),
  Qo = j.define({
    combine(e) {
      let t, n
      for (let r of e) t ||= r.topContainer, n ||= r.bottomContainer
      return { topContainer: t, bottomContainer: n }
    },
  })
function $o(e, t) {
  let n = e.plugin(es), r = n ? n.specs.indexOf(t) : -1
  return r > -1 ? n.panels[r] : null
}
var es = xr.fromClass(
    class {
      constructor(e) {
        this.input = e.state.facet(rs), this.specs = this.input.filter((e) => e), this.panels = this.specs.map((t) => t(e))
        let t = e.state.facet(Qo)
        this.top = new ts(e, !0, t.topContainer),
          this.bottom = new ts(e, !1, t.bottomContainer),
          this.top.sync(this.panels.filter((e) => e.top)),
          this.bottom.sync(this.panels.filter((e) => !e.top))
        for (let e of this.panels) e.dom.classList.add(`cm-panel`), e.mount && e.mount()
      }
      update(e) {
        let t = e.state.facet(Qo)
        this.top.container != t.topContainer && (this.top.sync([]), this.top = new ts(e.view, !0, t.topContainer)),
          this.bottom.container != t.bottomContainer && (this.bottom.sync([]), this.bottom = new ts(e.view, !1, t.bottomContainer)),
          this.top.syncClasses(),
          this.bottom.syncClasses()
        let n = e.state.facet(rs)
        if (n != this.input) {
          let t = n.filter((e) => e), r = [], i = [], a = [], o = []
          for (let n of t) {
            let t = this.specs.indexOf(n), s
            t < 0 ? (s = n(e.view), o.push(s)) : (s = this.panels[t], s.update && s.update(e)), r.push(s), (s.top ? i : a).push(s)
          }
          this.specs = t, this.panels = r, this.top.sync(i), this.bottom.sync(a)
          for (let e of o) e.dom.classList.add(`cm-panel`), e.mount && e.mount()
        } else for (let t of this.panels) t.update && t.update(e)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    },
    {
      provide: (e) =>
        q.scrollMargins.of((t) => {
          let n = t.plugin(e)
          return n && { top: n.top.scrollMargin(), bottom: n.bottom.scrollMargin() }
        }),
    },
  ),
  ts = class {
    constructor(e, t, n) {
      this.view = e, this.top = t, this.container = n, this.dom = void 0, this.classes = ``, this.panels = [], this.syncClasses()
    }
    sync(e) {
      for (let t of this.panels) t.destroy && e.indexOf(t) < 0 && t.destroy()
      this.panels = e, this.syncDOM()
    }
    syncDOM() {
      if (this.panels.length == 0) {
        this.dom &&= (this.dom.remove(), void 0)
        return
      }
      if (!this.dom) {
        this.dom = document.createElement(`div`), this.dom.className = this.top ? `cm-panels cm-panels-top` : `cm-panels cm-panels-bottom`
        let e = this.container || this.view.dom
        e.insertBefore(this.dom, this.top ? e.firstChild : null)
      }
      let e = this.dom.firstChild
      for (let t of this.panels) {
        if (t.dom.parentNode == this.dom) {
          for (; e != t.dom;) e = ns(e)
          e = e.nextSibling
        } else this.dom.insertBefore(t.dom, e)
      }
      for (; e;) e = ns(e)
    }
    scrollMargin() {
      return !this.dom || this.container ? 0 : Math.max(
        0,
        this.top
          ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top)
          : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top,
      )
    }
    syncClasses() {
      if (this.container && this.classes != this.view.themeClasses) {
        for (let e of this.classes.split(` `)) e && this.container.classList.remove(e)
        for (let e of (this.classes = this.view.themeClasses).split(` `)) e && this.container.classList.add(e)
      }
    }
  }
function ns(e) {
  let t = e.nextSibling
  return e.remove(), t
}
var rs = j.define({ enables: es })
function is(e, t) {
  let n, r = new Promise((e) => n = e), i = (e) => ls(e, t, n)
  e.state.field(os, !1) ? e.dispatch({ effects: ss.of(i) }) : e.dispatch({ effects: P.appendConfig.of(os.init(() => [i])) })
  let a = cs.of(i)
  return {
    close: a,
    result: r.then((t) => ((e.win.queueMicrotask || ((t) => e.win.setTimeout(t, 10)))(() => {
      e.state.field(os).indexOf(i) > -1 && e.dispatch({ effects: a })
    }),
      t)
    ),
  }
}
function as(e, t) {
  let n = e.state.field(os, !1) || []
  for (let r of n) {
    let n = $o(e, r)
    if (n && n.dom.classList.contains(t)) return n
  }
  return null
}
var os = ye.define({
    create() {
      return []
    },
    update(e, t) {
      for (let n of t.effects) n.is(ss) ? e = [n.value].concat(e) : n.is(cs) && (e = e.filter((e) => e != n.value))
      return e
    },
    provide: (e) => rs.computeN([e], (t) => t.field(e)),
  }),
  ss = P.define(),
  cs = P.define()
function ls(e, t, n) {
  let r = t.content ? t.content(e, () => s(null)) : null
  if (!r) {
    if (r = z(`form`), t.input) {
      let e = z(`input`, t.input)
      ;/^(text|password|number|email|tel|url)$/.test(e.type) && e.classList.add(`cm-textfield`),
        e.name ||= `input`,
        r.appendChild(z(`label`, (t.label || ``) + `: `, e))
    } else r.appendChild(document.createTextNode(t.label || ``))
    r.appendChild(document.createTextNode(` `)), r.appendChild(z(`button`, { class: `cm-button`, type: `submit` }, t.submitLabel || `OK`))
  }
  let i = r.nodeName == `FORM` ? [r] : r.querySelectorAll(`form`)
  for (let e = 0; e < i.length; e++) {
    let t = i[e]
    t.addEventListener(`keydown`, (e) => {
      e.keyCode == 27 ? (e.preventDefault(), s(null)) : e.keyCode == 13 && (e.preventDefault(), s(t))
    }),
      t.addEventListener(`submit`, (e) => {
        e.preventDefault(), s(t)
      })
  }
  let a = z(`div`, r, z(`button`, { onclick: () => s(null), "aria-label": e.state.phrase(`close`), class: `cm-dialog-close`, type: `button` }, [`×`]))
  t.class && (a.className = t.class), a.classList.add(`cm-dialog`)
  let o = typeof t.focus == `string` ? r.querySelector(t.focus) : t.focus ? r.querySelector(`input`) || r.querySelector(`button`) : null
  function s(t) {
    a.contains(a.ownerDocument.activeElement) && e.focus(), n(t)
  }
  return {
    dom: a,
    top: t.top,
    mount: () => {
      o && (`select` in o ? o.select() : `focus` in o && o.focus())
    },
    destroy: () => n(null),
  }
}
var us = class extends Ze {
  compare(e) {
    return this == e || this.constructor == e.constructor && this.eq(e)
  }
  eq(e) {
    return !1
  }
  destroy(e) {}
}
us.prototype.elementClass = ``,
  us.prototype.toDOM = void 0,
  us.prototype.mapMode = S.TrackBefore,
  us.prototype.startSide = us.prototype.endSide = -1,
  us.prototype.point = !0
var ds = j.define(), fs = j.define(), ps = j.define(), ms = j.define({ combine: (e) => e.some((e) => e) })
function hs(e) {
  let t = [gs]
  return e && e.fixed === !1 && t.push(ms.of(!0)), t
}
var gs = xr.fromClass(
  class {
    constructor(e) {
      this.view = e,
        this.domAfter = null,
        this.prevViewport = e.viewport,
        this.dom = document.createElement(`div`),
        this.dom.className = `cm-gutters cm-gutters-before`,
        this.dom.setAttribute(`aria-hidden`, `true`),
        this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + `px`,
        this.gutters = e.state.facet(ps).map((t) => new bs(e, t)),
        this.fixed = !e.state.facet(ms)
      for (let e of this.gutters) e.config.side == `after` ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom)
      this.fixed && (this.dom.style.position = `sticky`), this.syncGutters(!1), e.scrollDOM.insertBefore(this.dom, e.contentDOM)
    }
    getDOMAfter() {
      return this.domAfter ||
        (this.domAfter = document.createElement(`div`),
          this.domAfter.className = `cm-gutters cm-gutters-after`,
          this.domAfter.setAttribute(`aria-hidden`, `true`),
          this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + `px`,
          this.domAfter.style.position = this.fixed ? `sticky` : ``,
          this.view.scrollDOM.appendChild(this.domAfter)),
        this.domAfter
    }
    update(e) {
      if (this.updateGutters(e)) {
        let t = this.prevViewport, n = e.view.viewport, r = Math.min(t.to, n.to) - Math.max(t.from, n.from)
        this.syncGutters(r < (n.to - n.from) * .8)
      }
      if (e.geometryChanged) {
        let e = this.view.contentHeight / this.view.scaleY + `px`
        this.dom.style.minHeight = e, this.domAfter && (this.domAfter.style.minHeight = e)
      }
      this.view.state.facet(ms) != !this.fixed &&
      (this.fixed = !this.fixed,
        this.dom.style.position = this.fixed ? `sticky` : ``,
        this.domAfter && (this.domAfter.style.position = this.fixed ? `sticky` : ``)), this.prevViewport = e.view.viewport
    }
    syncGutters(e) {
      let t = this.dom.nextSibling
      e && (this.dom.remove(), this.domAfter && this.domAfter.remove())
      let n = R.iter(this.view.state.facet(ds), this.view.viewport.from),
        r = [],
        i = this.gutters.map((e) => new ys(e, this.view.viewport, -this.view.documentPadding.top))
      for (let e of this.view.viewportLineBlocks) {
        if (r.length && (r = []), Array.isArray(e.type)) {
          let t = !0
          for (let a of e.type) {
            if (a.type == Zt.Text && t) {
              vs(n, r, a.from)
              for (let e of i) e.line(this.view, a, r)
              t = !1
            } else if (a.widget) { for (let e of i) e.widget(this.view, a) }
          }
        } else if (e.type == Zt.Text) {
          vs(n, r, e.from)
          for (let t of i) t.line(this.view, e, r)
        } else if (e.widget) { for (let t of i) t.widget(this.view, e) }
      }
      for (let e of i) e.finish()
      e && (this.view.scrollDOM.insertBefore(this.dom, t), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
    }
    updateGutters(e) {
      let t = e.startState.facet(ps),
        n = e.state.facet(ps),
        r = e.docChanged || e.heightChanged || e.viewportChanged || !R.eq(e.startState.facet(ds), e.state.facet(ds), e.view.viewport.from, e.view.viewport.to)
      if (t == n) { for (let t of this.gutters) t.update(e) && (r = !0) }
      else {
        r = !0
        let i = []
        for (let r of n) {
          let n = t.indexOf(r)
          n < 0 ? i.push(new bs(this.view, r)) : (this.gutters[n].update(e), i.push(this.gutters[n]))
        }
        for (let e of this.gutters) e.dom.remove(), i.indexOf(e) < 0 && e.destroy()
        for (let e of i) e.config.side == `after` ? this.getDOMAfter().appendChild(e.dom) : this.dom.appendChild(e.dom)
        this.gutters = i
      }
      return r
    }
    destroy() {
      for (let e of this.gutters) e.destroy()
      this.dom.remove(), this.domAfter && this.domAfter.remove()
    }
  },
  {
    provide: (e) =>
      q.scrollMargins.of((t) => {
        let n = t.plugin(e)
        if (!n || n.gutters.length == 0 || !n.fixed) return null
        let r = n.dom.offsetWidth * t.scaleX, i = n.domAfter ? n.domAfter.offsetWidth * t.scaleX : 0
        return t.textDirection == U.LTR ? { left: r, right: i } : { right: r, left: i }
      }),
  },
)
function _s(e) {
  return Array.isArray(e) ? e : [e]
}
function vs(e, t, n) {
  for (; e.value && e.from <= n;) e.from == n && t.push(e.value), e.next()
}
var ys = class {
    constructor(e, t, n) {
      this.gutter = e, this.height = n, this.i = 0, this.cursor = R.iter(e.markers, t.from)
    }
    addElement(e, t, n) {
      let { gutter: r } = this, i = (t.top - this.height) / e.scaleY, a = t.height / e.scaleY
      if (this.i == r.elements.length) {
        let t = new xs(e, a, i, n)
        r.elements.push(t), r.dom.appendChild(t.dom)
      } else r.elements[this.i].update(e, a, i, n)
      this.height = t.bottom, this.i++
    }
    line(e, t, n) {
      let r = []
      vs(this.cursor, r, t.from), n.length && (r = r.concat(n))
      let i = this.gutter.config.lineMarker(e, t, r)
      i && r.unshift(i)
      let a = this.gutter
      ;(r.length != 0 || a.config.renderEmptyElements) && this.addElement(e, t, r)
    }
    widget(e, t) {
      let n = this.gutter.config.widgetMarker(e, t.widget, t), r = n ? [n] : null
      for (let n of e.state.facet(fs)) {
        let i = n(e, t.widget, t)
        i && (r ||= []).push(i)
      }
      r && this.addElement(e, t, r)
    }
    finish() {
      let e = this.gutter
      for (; e.elements.length > this.i;) {
        let t = e.elements.pop()
        e.dom.removeChild(t.dom), t.destroy()
      }
    }
  },
  bs = class {
    constructor(e, t) {
      this.view = e,
        this.config = t,
        this.elements = [],
        this.spacer = null,
        this.dom = document.createElement(`div`),
        this.dom.className = `cm-gutter` + (this.config.class ? ` ` + this.config.class : ``)
      for (let n in t.domEventHandlers) {
        this.dom.addEventListener(n, (r) => {
          let i = r.target, a
          if (i != this.dom && this.dom.contains(i)) {
            for (; i.parentNode != this.dom;) i = i.parentNode
            let e = i.getBoundingClientRect()
            a = (e.top + e.bottom) / 2
          } else a = r.clientY
          let o = e.lineBlockAtHeight(a - e.documentTop)
          t.domEventHandlers[n](e, o, r) && r.preventDefault()
        })
      }
      this.markers = _s(t.markers(e)),
        t.initialSpacer &&
        (this.spacer = new xs(e, 0, 0, [t.initialSpacer(e)]),
          this.dom.appendChild(this.spacer.dom),
          this.spacer.dom.style.cssText += `visibility: hidden; pointer-events: none`)
    }
    update(e) {
      let t = this.markers
      if (this.markers = _s(this.config.markers(e.view)), this.spacer && this.config.updateSpacer) {
        let t = this.config.updateSpacer(this.spacer.markers[0], e)
        t != this.spacer.markers[0] && this.spacer.update(e.view, 0, 0, [t])
      }
      let n = e.view.viewport
      return !R.eq(this.markers, t, n.from, n.to) || (this.config.lineMarkerChange ? this.config.lineMarkerChange(e) : !1)
    }
    destroy() {
      for (let e of this.elements) e.destroy()
    }
  },
  xs = class {
    constructor(e, t, n, r) {
      this.height = -1,
        this.above = 0,
        this.markers = [],
        this.dom = document.createElement(`div`),
        this.dom.className = `cm-gutterElement`,
        this.update(e, t, n, r)
    }
    update(e, t, n, r) {
      this.height != t && (this.height = t, this.dom.style.height = t + `px`),
        this.above != n && (this.dom.style.marginTop = (this.above = n) ? n + `px` : ``),
        Ss(this.markers, r) || this.setMarkers(e, r)
    }
    setMarkers(e, t) {
      let n = `cm-gutterElement`, r = this.dom.firstChild
      for (let i = 0, a = 0;;) {
        let o = a, s = i < t.length ? t[i++] : null, c = !1
        if (s) {
          let e = s.elementClass
          e && (n += ` ` + e)
          for (let e = a; e < this.markers.length; e++) {
            if (this.markers[e].compare(s)) {
              o = e, c = !0
              break
            }
          }
        } else o = this.markers.length
        for (; a < o;) {
          let e = this.markers[a++]
          if (e.toDOM) {
            e.destroy(r)
            let t = r.nextSibling
            r.remove(), r = t
          }
        }
        if (!s) break
        s.toDOM && (c ? r = r.nextSibling : this.dom.insertBefore(s.toDOM(e), r)), c && a++
      }
      this.dom.className = n, this.markers = t
    }
    destroy() {
      this.setMarkers(null, [])
    }
  }
function Ss(e, t) {
  if (e.length != t.length) return !1
  for (let n = 0; n < e.length; n++) if (!e[n].compare(t[n])) return !1
  return !0
}
var Cs = j.define(),
  ws = j.define(),
  Ts = j.define({
    combine(e) {
      return Xe(e, { formatNumber: String, domEventHandlers: {} }, {
        domEventHandlers(e, t) {
          let n = Object.assign({}, e)
          for (let e in t) {
            let r = n[e], i = t[e]
            n[e] = r ? (e, t, n) => r(e, t, n) || i(e, t, n) : i
          }
          return n
        },
      })
    },
  }),
  Es = class extends us {
    constructor(e) {
      super(), this.number = e
    }
    eq(e) {
      return this.number == e.number
    }
    toDOM() {
      return document.createTextNode(this.number)
    }
  }
function Ds(e, t) {
  return e.state.facet(Ts).formatNumber(t, e.state)
}
var Os = ps.compute([Ts], (e) => ({
  class: `cm-lineNumbers`,
  renderEmptyElements: !1,
  markers(e) {
    return e.state.facet(Cs)
  },
  lineMarker(e, t, n) {
    return n.some((e) => e.toDOM) ? null : new Es(Ds(e, e.state.doc.lineAt(t.from).number))
  },
  widgetMarker: (e, t, n) => {
    for (let r of e.state.facet(ws)) {
      let i = r(e, t, n)
      if (i) return i
    }
    return null
  },
  lineMarkerChange: (e) => e.startState.facet(Ts) != e.state.facet(Ts),
  initialSpacer(e) {
    return new Es(Ds(e, As(e.state.doc.lines)))
  },
  updateSpacer(e, t) {
    let n = Ds(t.view, As(t.view.state.doc.lines))
    return n == e.number ? e : new Es(n)
  },
  domEventHandlers: e.facet(Ts).domEventHandlers,
  side: `before`,
}))
function ks(e = {}) {
  return [Ts.of(e), hs(), Os]
}
function As(e) {
  let t = 9
  for (; t < e;) t = t * 10 + 9
  return t
}
var js = new class extends us {
    constructor() {
      super(...arguments), this.elementClass = `cm-activeLineGutter`
    }
  }(),
  Ms = ds.compute([`selection`], (e) => {
    let t = [], n = -1
    for (let r of e.selection.ranges) {
      let i = e.doc.lineAt(r.head).from
      i > n && (n = i, t.push(js.range(i)))
    }
    return R.of(t)
  })
function Ns() {
  return Ms
}
var Ps = 1024,
  Fs = 0,
  Is = class {
    constructor(e, t) {
      this.from = e, this.to = t
    }
  },
  J = class {
    constructor(e = {}) {
      this.id = Fs++,
        this.perNode = !!e.perNode,
        this.deserialize = e.deserialize || (() => {
          throw Error(`This node type doesn't define a deserialize function`)
        }),
        this.combine = e.combine || null
    }
    add(e) {
      if (this.perNode) throw RangeError(`Can't add per-node props to node types`)
      return typeof e != `function` && (e = zs.match(e)), (t) => {
        let n = e(t)
        return n === void 0 ? null : [this, n]
      }
    }
  }
J.closedBy = new J({ deserialize: (e) => e.split(` `) }),
  J.openedBy = new J({ deserialize: (e) => e.split(` `) }),
  J.group = new J({ deserialize: (e) => e.split(` `) }),
  J.isolate = new J({
    deserialize: (e) => {
      if (e && e != `rtl` && e != `ltr` && e != `auto`) throw RangeError(`Invalid value for isolate: ` + e)
      return e || `auto`
    },
  }),
  J.contextHash = new J({ perNode: !0 }),
  J.lookAhead = new J({ perNode: !0 }),
  J.mounted = new J({ perNode: !0 })
var Ls = class {
    constructor(e, t, n, r = !1) {
      this.tree = e, this.overlay = t, this.parser = n, this.bracketed = r
    }
    static get(e) {
      return e && e.props && e.props[J.mounted.id]
    }
  },
  Rs = Object.create(null),
  zs = class e {
    constructor(e, t, n, r = 0) {
      this.name = e, this.props = t, this.id = n, this.flags = r
    }
    static define(t) {
      let n = t.props && t.props.length ? Object.create(null) : Rs,
        r = +!!t.top | (t.skipped ? 2 : 0) | (t.error ? 4 : 0) | (t.name == null ? 8 : 0),
        i = new e(t.name || ``, n, t.id, r)
      if (t.props) {
        for (let e of t.props) {
          if (Array.isArray(e) || (e = e(i)), e) {
            if (e[0].perNode) throw RangeError(`Can't store a per-node prop on a node type`)
            n[e[0].id] = e[1]
          }
        }
      }
      return i
    }
    prop(e) {
      return this.props[e.id]
    }
    get isTop() {
      return (this.flags & 1) > 0
    }
    get isSkipped() {
      return (this.flags & 2) > 0
    }
    get isError() {
      return (this.flags & 4) > 0
    }
    get isAnonymous() {
      return (this.flags & 8) > 0
    }
    is(e) {
      if (typeof e == `string`) {
        if (this.name == e) return !0
        let t = this.prop(J.group)
        return t ? t.indexOf(e) > -1 : !1
      }
      return this.id == e
    }
    static match(e) {
      let t = Object.create(null)
      for (let n in e) for (let r of n.split(` `)) t[r] = e[n]
      return (e) => {
        for (let n = e.prop(J.group), r = -1; r < (n ? n.length : 0); r++) {
          let i = t[r < 0 ? e.name : n[r]]
          if (i) return i
        }
      }
    }
  }
zs.none = new zs(``, Object.create(null), 0, 8)
var Bs = class e {
    constructor(e) {
      this.types = e
      for (let t = 0; t < e.length; t++) if (e[t].id != t) throw RangeError(`Node type ids should correspond to array positions when creating a node set`)
    }
    extend(...t) {
      let n = []
      for (let e of this.types) {
        let r = null
        for (let n of t) {
          let t = n(e)
          if (t) {
            r ||= Object.assign({}, e.props)
            let n = t[1], i = t[0]
            i.combine && i.id in r && (n = i.combine(r[i.id], n)), r[i.id] = n
          }
        }
        n.push(r ? new zs(e.name, r, e.id, e.flags) : e)
      }
      return new e(n)
    }
  },
  Vs = new WeakMap(),
  Hs = new WeakMap(),
  Y
;(function (e) {
  e[e.ExcludeBuffers = 1] = `ExcludeBuffers`,
    e[e.IncludeAnonymous = 2] = `IncludeAnonymous`,
    e[e.IgnoreMounts = 4] = `IgnoreMounts`,
    e[e.IgnoreOverlays = 8] = `IgnoreOverlays`,
    e[e.EnterBracketed = 16] = `EnterBracketed`
})(Y ||= {})
var X = class e {
  constructor(e, t, n, r, i) {
    if (this.type = e, this.children = t, this.positions = n, this.length = r, this.props = null, i && i.length) {
      this.props = Object.create(null)
      for (let [e, t] of i) this.props[typeof e == `number` ? e : e.id] = t
    }
  }
  toString() {
    let e = Ls.get(this)
    if (e && !e.overlay) return e.tree.toString()
    let t = ``
    for (let e of this.children) {
      let n = e.toString()
      n && (t && (t += `,`), t += n)
    }
    return this.type.name
      ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (t.length ? `(` + t + `)` : ``)
      : t
  }
  cursor(e = 0) {
    return new nc(this.topNode, e)
  }
  cursorAt(e, t = 0, n = 0) {
    let r = new nc(Vs.get(this) || this.topNode)
    return r.moveTo(e, t), Vs.set(this, r._tree), r
  }
  get topNode() {
    return new Js(this, 0, 0, null)
  }
  resolve(e, t = 0) {
    let n = Ks(Vs.get(this) || this.topNode, e, t, !1)
    return Vs.set(this, n), n
  }
  resolveInner(e, t = 0) {
    let n = Ks(Hs.get(this) || this.topNode, e, t, !0)
    return Hs.set(this, n), n
  }
  resolveStack(e, t = 0) {
    return tc(this, e, t)
  }
  iterate(e) {
    let { enter: t, leave: n, from: r = 0, to: i = this.length } = e, a = e.mode || 0, o = (a & Y.IncludeAnonymous) > 0
    for (let e = this.cursor(a | Y.IncludeAnonymous);;) {
      let a = !1
      if (e.from <= i && e.to >= r && (!o && e.type.isAnonymous || t(e) !== !1)) {
        if (e.firstChild()) continue
        a = !0
      }
      for (; a && n && (o || !e.type.isAnonymous) && n(e), !e.nextSibling();) {
        if (!e.parent()) return
        a = !0
      }
    }
  }
  prop(e) {
    return e.perNode ? this.props ? this.props[e.id] : void 0 : this.type.prop(e)
  }
  get propValues() {
    let e = []
    if (this.props) { for (let t in this.props) e.push([+t, this.props[t]]) }
    return e
  }
  balance(t = {}) {
    return this.children.length <= 8 ? this : sc(
      zs.none,
      this.children,
      this.positions,
      0,
      this.children.length,
      0,
      this.length,
      (t, n, r) => new e(this.type, t, n, r, this.propValues),
      t.makeTree || ((t, n, r) => new e(zs.none, t, n, r)),
    )
  }
  static build(e) {
    return ic(e)
  }
}
X.empty = new X(zs.none, [], [], 0)
var Us = class e {
    constructor(e, t) {
      this.buffer = e, this.index = t
    }
    get id() {
      return this.buffer[this.index - 4]
    }
    get start() {
      return this.buffer[this.index - 3]
    }
    get end() {
      return this.buffer[this.index - 2]
    }
    get size() {
      return this.buffer[this.index - 1]
    }
    get pos() {
      return this.index
    }
    next() {
      this.index -= 4
    }
    fork() {
      return new e(this.buffer, this.index)
    }
  },
  Ws = class e {
    constructor(e, t, n) {
      this.buffer = e, this.length = t, this.set = n
    }
    get type() {
      return zs.none
    }
    toString() {
      let e = []
      for (let t = 0; t < this.buffer.length;) e.push(this.childString(t)), t = this.buffer[t + 3]
      return e.join(`,`)
    }
    childString(e) {
      let t = this.buffer[e], n = this.buffer[e + 3], r = this.set.types[t], i = r.name
      if (/\W/.test(i) && !r.isError && (i = JSON.stringify(i)), e += 4, n == e) return i
      let a = []
      for (; e < n;) a.push(this.childString(e)), e = this.buffer[e + 3]
      return i + `(` + a.join(`,`) + `)`
    }
    findChild(e, t, n, r, i) {
      let { buffer: a } = this, o = -1
      for (let s = e; s != t && !(Gs(i, r, a[s + 1], a[s + 2]) && (o = s, n > 0)); s = a[s + 3]);
      return o
    }
    slice(t, n, r) {
      let i = this.buffer, a = new Uint16Array(n - t), o = 0
      for (let e = t, s = 0; e < n;) {
        a[s++] = i[e++], a[s++] = i[e++] - r
        let n = a[s++] = i[e++] - r
        a[s++] = i[e++] - t, o = Math.max(o, n)
      }
      return new e(a, o, this.set)
    }
  }
function Gs(e, t, n, r) {
  switch (e) {
    case -2:
      return n < t
    case -1:
      return r >= t && n < t
    case 0:
      return n < t && r > t
    case 1:
      return n <= t && r > t
    case 2:
      return r > t
    case 4:
      return !0
  }
}
function Ks(e, t, n, r) {
  for (; e.from == e.to || (n < 1 ? e.from >= t : e.from > t) || (n > -1 ? e.to <= t : e.to < t);) {
    let t = !r && e instanceof Js && e.index < 0 ? null : e.parent
    if (!t) return e
    e = t
  }
  let i = r ? 0 : Y.IgnoreOverlays
  if (r) { for (let r = e, a = r.parent; a; r = a, a = r.parent) r instanceof Js && r.index < 0 && a.enter(t, n, i)?.from != r.from && (e = a) }
  for (;;) {
    let r = e.enter(t, n, i)
    if (!r) return e
    e = r
  }
}
var qs = class {
    cursor(e = 0) {
      return new nc(this, e)
    }
    getChild(e, t = null, n = null) {
      let r = Ys(this, e, t, n)
      return r.length ? r[0] : null
    }
    getChildren(e, t = null, n = null) {
      return Ys(this, e, t, n)
    }
    resolve(e, t = 0) {
      return Ks(this, e, t, !1)
    }
    resolveInner(e, t = 0) {
      return Ks(this, e, t, !0)
    }
    matchContext(e) {
      return Xs(this.parent, e)
    }
    enterUnfinishedNodesBefore(e) {
      let t = this.childBefore(e), n = this
      for (; t;) {
        let e = t.lastChild
        if (!e || e.to != t.to) break
        e.type.isError && e.from == e.to ? (n = t, t = e.prevSibling) : t = e
      }
      return n
    }
    get node() {
      return this
    }
    get next() {
      return this.parent
    }
  },
  Js = class e extends qs {
    constructor(e, t, n, r) {
      super(), this._tree = e, this.from = t, this.index = n, this._parent = r
    }
    get type() {
      return this._tree.type
    }
    get name() {
      return this._tree.type.name
    }
    get to() {
      return this.from + this._tree.length
    }
    nextChild(t, n, r, i, a = 0) {
      for (let o = this;;) {
        for (let { children: s, positions: c } = o._tree, l = n > 0 ? s.length : -1; t != l; t += n) {
          let l = s[t], u = c[t] + o.from, d
          if (
            a & Y.EnterBracketed && l instanceof X && (d = Ls.get(l)) && !d.overlay && d.bracketed && r >= u && r <= u + l.length || Gs(i, r, u, u + l.length)
          ) {
            if (l instanceof Ws) {
              if (a & Y.ExcludeBuffers) continue
              let e = l.findChild(0, l.buffer.length, n, r - u, i)
              if (e > -1) return new Qs(new Zs(o, l, t, u), null, e)
            } else if (a & Y.IncludeAnonymous || !l.type.isAnonymous || rc(l)) {
              let s
              if (!(a & Y.IgnoreMounts) && (s = Ls.get(l)) && !s.overlay) return new e(s.tree, u, t, o)
              let c = new e(l, u, t, o)
              return a & Y.IncludeAnonymous || !c.type.isAnonymous ? c : c.nextChild(n < 0 ? l.children.length - 1 : 0, n, r, i, a)
            }
          }
        }
        if (
          a & Y.IncludeAnonymous || !o.type.isAnonymous || (t = o.index >= 0 ? o.index + n : n < 0 ? -1 : o._parent._tree.children.length, o = o._parent, !o)
        ) return null
      }
    }
    get firstChild() {
      return this.nextChild(0, 1, 0, 4)
    }
    get lastChild() {
      return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
    }
    childAfter(e) {
      return this.nextChild(0, 1, e, 2)
    }
    childBefore(e) {
      return this.nextChild(this._tree.children.length - 1, -1, e, -2)
    }
    prop(e) {
      return this._tree.prop(e)
    }
    enter(t, n, r = 0) {
      let i
      if (!(r & Y.IgnoreOverlays) && (i = Ls.get(this._tree)) && i.overlay) {
        let a = t - this.from, o = r & Y.EnterBracketed && i.bracketed
        for (let { from: t, to: r } of i.overlay) {
          if ((n > 0 || o ? t <= a : t < a) && (n < 0 || o ? r >= a : r > a)) return new e(i.tree, i.overlay[0].from + this.from, -1, this)
        }
      }
      return this.nextChild(0, 1, t, n, r)
    }
    nextSignificantParent() {
      let e = this
      for (; e.type.isAnonymous && e._parent;) e = e._parent
      return e
    }
    get parent() {
      return this._parent ? this._parent.nextSignificantParent() : null
    }
    get nextSibling() {
      return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
    }
    get prevSibling() {
      return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
    }
    get tree() {
      return this._tree
    }
    toTree() {
      return this._tree
    }
    toString() {
      return this._tree.toString()
    }
  }
function Ys(e, t, n, r) {
  let i = e.cursor(), a = []
  if (!i.firstChild()) return a
  if (n != null) { for (let e = !1; !e;) if (e = i.type.is(n), !i.nextSibling()) return a }
  for (;;) {
    if (r != null && i.type.is(r)) return a
    if (i.type.is(t) && a.push(i.node), !i.nextSibling()) return r == null ? a : []
  }
}
function Xs(e, t, n = t.length - 1) {
  for (let r = e; n >= 0; r = r.parent) {
    if (!r) return !1
    if (!r.type.isAnonymous) {
      if (t[n] && t[n] != r.name) return !1
      n--
    }
  }
  return !0
}
var Zs = class {
    constructor(e, t, n, r) {
      this.parent = e, this.buffer = t, this.index = n, this.start = r
    }
  },
  Qs = class e extends qs {
    get name() {
      return this.type.name
    }
    get from() {
      return this.context.start + this.context.buffer.buffer[this.index + 1]
    }
    get to() {
      return this.context.start + this.context.buffer.buffer[this.index + 2]
    }
    constructor(e, t, n) {
      super(), this.context = e, this._parent = t, this.index = n, this.type = e.buffer.set.types[e.buffer.buffer[n]]
    }
    child(t, n, r) {
      let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], t, n - this.context.start, r)
      return a < 0 ? null : new e(this.context, this, a)
    }
    get firstChild() {
      return this.child(1, 0, 4)
    }
    get lastChild() {
      return this.child(-1, 0, 4)
    }
    childAfter(e) {
      return this.child(1, e, 2)
    }
    childBefore(e) {
      return this.child(-1, e, -2)
    }
    prop(e) {
      return this.type.prop(e)
    }
    enter(t, n, r = 0) {
      if (r & Y.ExcludeBuffers) return null
      let { buffer: i } = this.context, a = i.findChild(this.index + 4, i.buffer[this.index + 3], n > 0 ? 1 : -1, t - this.context.start, n)
      return a < 0 ? null : new e(this.context, this, a)
    }
    get parent() {
      return this._parent || this.context.parent.nextSignificantParent()
    }
    externalSibling(e) {
      return this._parent ? null : this.context.parent.nextChild(this.context.index + e, e, 0, 4)
    }
    get nextSibling() {
      let { buffer: t } = this.context, n = t.buffer[this.index + 3]
      return n < (this._parent ? t.buffer[this._parent.index + 3] : t.buffer.length) ? new e(this.context, this._parent, n) : this.externalSibling(1)
    }
    get prevSibling() {
      let { buffer: t } = this.context, n = this._parent ? this._parent.index + 4 : 0
      return this.index == n ? this.externalSibling(-1) : new e(this.context, this._parent, t.findChild(n, this.index, -1, 0, 4))
    }
    get tree() {
      return null
    }
    toTree() {
      let e = [], t = [], { buffer: n } = this.context, r = this.index + 4, i = n.buffer[this.index + 3]
      if (i > r) {
        let a = n.buffer[this.index + 1]
        e.push(n.slice(r, i, a)), t.push(0)
      }
      return new X(this.type, e, t, this.to - this.from)
    }
    toString() {
      return this.context.buffer.childString(this.index)
    }
  }
function $s(e) {
  if (!e.length) return null
  let t = 0, n = e[0]
  for (let r = 1; r < e.length; r++) {
    let i = e[r]
    ;(i.from > n.from || i.to < n.to) && (n = i, t = r)
  }
  let r = n instanceof Js && n.index < 0 ? null : n.parent, i = e.slice()
  return r ? i[t] = r : i.splice(t, 1), new ec(i, n)
}
var ec = class {
  constructor(e, t) {
    this.heads = e, this.node = t
  }
  get next() {
    return $s(this.heads)
  }
}
function tc(e, t, n) {
  let r = e.resolveInner(t, n), i = null
  for (let e = r instanceof Js ? r : r.context.parent; e; e = e.parent) {
    if (e.index < 0) {
      let a = e.parent
      ;(i ||= [r]).push(a.resolve(t, n)), e = a
    } else {
      let a = Ls.get(e.tree)
      if (a && a.overlay && a.overlay[0].from <= t && a.overlay[a.overlay.length - 1].to >= t) {
        let o = new Js(a.tree, a.overlay[0].from + e.from, -1, e)
        ;(i ||= [r]).push(Ks(o, t, n, !1))
      }
    }
  }
  return i ? $s(i) : r
}
var nc = class {
  get name() {
    return this.type.name
  }
  constructor(e, t = 0) {
    if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = t & ~Y.EnterBracketed, e instanceof Js) this.yieldNode(e)
    else {
      this._tree = e.context.parent, this.buffer = e.context
      for (let t = e._parent; t; t = t._parent) this.stack.unshift(t.index)
      this.bufferNode = e, this.yieldBuf(e.index)
    }
  }
  yieldNode(e) {
    return e ? (this._tree = e, this.type = e.type, this.from = e.from, this.to = e.to, !0) : !1
  }
  yieldBuf(e, t) {
    this.index = e
    let { start: n, buffer: r } = this.buffer
    return this.type = t || r.set.types[r.buffer[e]], this.from = n + r.buffer[e + 1], this.to = n + r.buffer[e + 2], !0
  }
  yield(e) {
    return e ? e instanceof Js ? (this.buffer = null, this.yieldNode(e)) : (this.buffer = e.context, this.yieldBuf(e.index, e.type)) : !1
  }
  toString() {
    return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
  }
  enterChild(e, t, n) {
    if (!this.buffer) return this.yield(this._tree.nextChild(e < 0 ? this._tree._tree.children.length - 1 : 0, e, t, n, this.mode))
    let { buffer: r } = this.buffer, i = r.findChild(this.index + 4, r.buffer[this.index + 3], e, t - this.buffer.start, n)
    return i < 0 ? !1 : (this.stack.push(this.index), this.yieldBuf(i))
  }
  firstChild() {
    return this.enterChild(1, 0, 4)
  }
  lastChild() {
    return this.enterChild(-1, 0, 4)
  }
  childAfter(e) {
    return this.enterChild(1, e, 2)
  }
  childBefore(e) {
    return this.enterChild(-1, e, -2)
  }
  enter(e, t, n = this.mode) {
    return this.buffer ? n & Y.ExcludeBuffers ? !1 : this.enterChild(1, e, t) : this.yield(this._tree.enter(e, t, n))
  }
  parent() {
    if (!this.buffer) return this.yieldNode(this.mode & Y.IncludeAnonymous ? this._tree._parent : this._tree.parent)
    if (this.stack.length) return this.yieldBuf(this.stack.pop())
    let e = this.mode & Y.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent()
    return this.buffer = null, this.yieldNode(e)
  }
  sibling(e) {
    if (!this.buffer) {
      return this._tree._parent ? this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + e, e, 0, 4, this.mode)) : !1
    }
    let { buffer: t } = this.buffer, n = this.stack.length - 1
    if (e < 0) {
      let e = n < 0 ? 0 : this.stack[n] + 4
      if (this.index != e) return this.yieldBuf(t.findChild(e, this.index, -1, 0, 4))
    } else {
      let e = t.buffer[this.index + 3]
      if (e < (n < 0 ? t.buffer.length : t.buffer[this.stack[n] + 3])) return this.yieldBuf(e)
    }
    return n < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + e, e, 0, 4, this.mode))
  }
  nextSibling() {
    return this.sibling(1)
  }
  prevSibling() {
    return this.sibling(-1)
  }
  atLastNode(e) {
    let t, n, { buffer: r } = this
    if (r) {
      if (e > 0) { if (this.index < r.buffer.buffer.length) return !1 }
      else for (let e = 0; e < this.index; e++) if (r.buffer.buffer[e + 3] < this.index) return !1
      ;({ index: t, parent: n } = r)
    } else ({ index: t, _parent: n } = this._tree)
    for (; n; { index: t, _parent: n } = n) {
      if (t > -1) {
        for (let r = t + e, i = e < 0 ? -1 : n._tree.children.length; r != i; r += e) {
          let e = n._tree.children[r]
          if (this.mode & Y.IncludeAnonymous || e instanceof Ws || !e.type.isAnonymous || rc(e)) return !1
        }
      }
    }
    return !0
  }
  move(e, t) {
    if (t && this.enterChild(e, 0, 4)) return !0
    for (;;) {
      if (this.sibling(e)) return !0
      if (this.atLastNode(e) || !this.parent()) return !1
    }
  }
  next(e = !0) {
    return this.move(1, e)
  }
  prev(e = !0) {
    return this.move(-1, e)
  }
  moveTo(e, t = 0) {
    for (; (this.from == this.to || (t < 1 ? this.from >= e : this.from > e) || (t > -1 ? this.to <= e : this.to < e)) && this.parent(););
    for (; this.enterChild(1, e, t););
    return this
  }
  get node() {
    if (!this.buffer) return this._tree
    let e = this.bufferNode, t = null, n = 0
    if (e && e.context == this.buffer) {
      scan: for (let r = this.index, i = this.stack.length; i >= 0;) {
        for (let a = e; a; a = a._parent) {
          if (a.index == r) {
            if (r == this.index) return a
            t = a, n = i + 1
            break scan
          }
        }
        r = this.stack[--i]
      }
    }
    for (let e = n; e < this.stack.length; e++) t = new Qs(this.buffer, t, this.stack[e])
    return this.bufferNode = new Qs(this.buffer, t, this.index)
  }
  get tree() {
    return this.buffer ? null : this._tree._tree
  }
  iterate(e, t) {
    for (let n = 0;;) {
      let r = !1
      if (this.type.isAnonymous || e(this) !== !1) {
        if (this.firstChild()) {
          n++
          continue
        }
        this.type.isAnonymous || (r = !0)
      }
      for (;;) {
        if (r && t && t(this), r = this.type.isAnonymous, !n) return
        if (this.nextSibling()) break
        this.parent(), n--, r = !0
      }
    }
  }
  matchContext(e) {
    if (!this.buffer) return Xs(this.node.parent, e)
    let { buffer: t } = this.buffer, { types: n } = t.set
    for (let r = e.length - 1, i = this.stack.length - 1; r >= 0; i--) {
      if (i < 0) return Xs(this._tree, e, r)
      let a = n[t.buffer[this.stack[i]]]
      if (!a.isAnonymous) {
        if (e[r] && e[r] != a.name) return !1
        r--
      }
    }
    return !0
  }
}
function rc(e) {
  return e.children.some((e) => e instanceof Ws || !e.type.isAnonymous || rc(e))
}
function ic(e) {
  let { buffer: t, nodeSet: n, maxBufferLength: r = Ps, reused: i = [], minRepeatType: a = n.types.length } = e,
    o = Array.isArray(t) ? new Us(t, t.length) : t,
    s = n.types,
    c = 0,
    l = 0
  function u(e, t, _, v, ee, te) {
    let { id: ne, start: re, end: y, size: b } = o, x = l, ie = c
    if (b < 0) {
      if (o.next(), b == -1) {
        let t = i[ne]
        _.push(t), v.push(re - e)
        return
      }
      if (b == -3) {
        c = ne
        return
      }
      if (b == -4) {
        l = ne
        return
      }
      throw RangeError(`Unrecognized record size: ${b}`)
    }
    let ae = s[ne], oe, se, ce = re - e
    if (y - re <= r && (se = h(o.pos - t, ee))) {
      let t = new Uint16Array(se.size - se.skip), r = o.pos - se.size, i = t.length
      for (; o.pos > r;) i = g(se.start, t, i)
      oe = new Ws(t, y - se.start, n), ce = se.start - e
    } else {
      let e = o.pos - b
      o.next()
      let t = [], s = [], c = ne >= a ? ne : -1, h = 0, g = y, _ = x
      for (; o.pos > e;) {
        c >= 0 && o.id == c && o.size >= 0
          ? (o.end <= g - r && (p(t, s, re, h, o.end, g, c, _, ie), h = t.length, g = o.end, _ = l), o.next())
          : te > 2500
          ? d(re, e, t, s)
          : (c >= 0 && o.size == -1 && i[o.id].type == n.types[c] && (h < t.length && p(t, s, re, h, o.end, g, c, _, ie), h = t.length + 1, g = o.start, _ = l),
            u(re, e, t, s, c, te + 1))
      }
      if (c >= 0 && h > 0 && h < t.length && p(t, s, re, h, re, g, c, _, ie), t.reverse(), s.reverse(), c > -1 && h > 0) {
        let e = f(ae, ie)
        oe = sc(ae, t, s, 0, t.length, 0, y - re, e, e)
      } else oe = m(ae, t, s, y - re, x - y, ie)
    }
    _.push(oe), v.push(ce)
  }
  function d(e, t, i, a) {
    let s = [], c = 0, l = -1
    for (; o.pos > t;) {
      let { id: e, start: t, end: n, size: i } = o
      if (i > 4) o.next()
      else if (l > -1 && t < l) break
      else l < 0 && (l = n - r), s.push(e, t, n), c++, o.next()
    }
    if (c) {
      let t = new Uint16Array(c * 4), r = s[s.length - 2]
      for (let e = s.length - 3, n = 0; e >= 0; e -= 3) t[n++] = s[e], t[n++] = s[e + 1] - r, t[n++] = s[e + 2] - r, t[n++] = n
      i.push(new Ws(t, s[2] - r, n)), a.push(r - e)
    }
  }
  function f(e, t) {
    return (n, r, i) => {
      let a = 0, o = n.length - 1, s, c
      if (o >= 0 && (s = n[o]) instanceof X) {
        if (!o && s.type == e && s.length == i) return s
        ;(c = s.prop(J.lookAhead)) && (a = r[o] + s.length + c - i)
      }
      return m(e, n, r, i, a, t)
    }
  }
  function p(e, t, r, i, a, o, s, c, l) {
    let u = [], d = []
    for (; e.length > i;) u.push(e.pop()), d.push(t.pop() + r - a)
    e.push(m(n.types[s], u, d, o - a, c - o, l)), t.push(a - r)
  }
  function m(e, t, n, r, i, a, o) {
    if (a) {
      let e = [J.contextHash, a]
      o = o ? [e].concat(o) : [e]
    }
    if (i > 25) {
      let e = [J.lookAhead, i]
      o = o ? [e].concat(o) : [e]
    }
    return new X(e, t, n, r, o)
  }
  function h(e, t) {
    let n = o.fork(), i = 0, s = 0, c = 0, l = n.end - r, u = { size: 0, start: 0, skip: 0 }
    scan: for (let r = n.pos - e; n.pos > r;) {
      let e = n.size
      if (n.id == t && e >= 0) {
        u.size = i, u.start = s, u.skip = c, c += 4, i += 4, n.next()
        continue
      }
      let o = n.pos - e
      if (e < 0 || o < r || n.start < l) break
      let d = n.id >= a ? 4 : 0, f = n.start
      for (n.next(); n.pos > o;) {
        if (n.size < 0) {
          if (n.size == -3 || n.size == -4) d += 4
          else break scan
        } else n.id >= a && (d += 4)
        n.next()
      }
      s = f, i += e, c += d
    }
    return (t < 0 || i == e) && (u.size = i, u.start = s, u.skip = c), u.size > 4 ? u : void 0
  }
  function g(e, t, n) {
    let { id: r, start: i, end: s, size: u } = o
    if (o.next(), u >= 0 && r < a) {
      let a = n
      if (u > 4) {
        let r = o.pos - (u - 4)
        for (; o.pos > r;) n = g(e, t, n)
      }
      t[--n] = a, t[--n] = s - e, t[--n] = i - e, t[--n] = r
    } else u == -3 ? c = r : u == -4 && (l = r)
    return n
  }
  let _ = [], v = []
  for (; o.pos > 0;) u(e.start || 0, e.bufferStart || 0, _, v, -1, 0)
  let ee = e.length ?? (_.length ? v[0] + _[0].length : 0)
  return new X(s[e.topID], _.reverse(), v.reverse(), ee)
}
var ac = new WeakMap()
function oc(e, t) {
  if (!e.isAnonymous || t instanceof Ws || t.type != e) return 1
  let n = ac.get(t)
  if (n == null) {
    n = 1
    for (let r of t.children) {
      if (r.type != e || !(r instanceof X)) {
        n = 1
        break
      }
      n += oc(e, r)
    }
    ac.set(t, n)
  }
  return n
}
function sc(e, t, n, r, i, a, o, s, c) {
  let l = 0
  for (let n = r; n < i; n++) l += oc(e, t[n])
  let u = Math.ceil(l * 1.5 / 8), d = [], f = []
  function p(t, n, r, i, o) {
    for (let s = r; s < i;) {
      let r = s, l = n[s], m = oc(e, t[s])
      for (s++; s < i; s++) {
        let n = oc(e, t[s])
        if (m + n >= u) break
        m += n
      }
      if (s == r + 1) {
        if (m > u) {
          let e = t[r]
          p(e.children, e.positions, 0, e.children.length, n[r] + o)
          continue
        }
        d.push(t[r])
      } else {
        let i = n[s - 1] + t[s - 1].length - l
        d.push(sc(e, t, n, r, s, l, i, null, c))
      }
      f.push(l + o - a)
    }
  }
  return p(t, n, r, i, 0), (s || c)(d, f, o)
}
var cc = class e {
    constructor(e, t, n, r, i = !1, a = !1) {
      this.from = e, this.to = t, this.tree = n, this.offset = r, this.open = !!i | (a ? 2 : 0)
    }
    get openStart() {
      return (this.open & 1) > 0
    }
    get openEnd() {
      return (this.open & 2) > 0
    }
    static addTree(t, n = [], r = !1) {
      let i = [new e(0, t.length, t, 0, !1, r)]
      for (let e of n) e.to > t.length && i.push(e)
      return i
    }
    static applyChanges(t, n, r = 128) {
      if (!n.length) return t
      let i = [], a = 1, o = t.length ? t[0] : null
      for (let s = 0, c = 0, l = 0;; s++) {
        let u = s < n.length ? n[s] : null, d = u ? u.fromA : 1e9
        if (d - c >= r) {
          for (; o && o.from < d;) {
            let n = o
            if (c >= n.from || d <= n.to || l) {
              let t = Math.max(n.from, c) - l, r = Math.min(n.to, d) - l
              n = t >= r ? null : new e(t, r, n.tree, n.offset + l, n.openStart || s > 0, n.openEnd || !!u)
            }
            if (n && i.push(n), o.to > d) break
            o = a < t.length ? t[a++] : null
          }
        }
        if (!u) break
        c = u.toA, l = u.toA - u.toB
      }
      return i
    }
  },
  lc = class {
    startParse(e, t, n) {
      return typeof e == `string` && (e = new uc(e)),
        n = n ? n.length ? n.map((e) => new Is(e.from, e.to)) : [new Is(0, 0)] : [new Is(0, e.length)],
        this.createParse(e, t || [], n)
    }
    parse(e, t, n) {
      let r = this.startParse(e, t, n)
      for (;;) {
        let e = r.advance()
        if (e) return e
      }
    }
  },
  uc = class {
    constructor(e) {
      this.string = e
    }
    get length() {
      return this.string.length
    }
    chunk(e) {
      return this.string.slice(e)
    }
    get lineChunks() {
      return !1
    }
    read(e, t) {
      return this.string.slice(e, t)
    }
  }
new J({ perNode: !0 })
var dc = 0,
  fc = class e {
    constructor(e, t, n, r) {
      this.name = e, this.set = t, this.base = n, this.modified = r, this.id = dc++
    }
    toString() {
      let { name: e } = this
      for (let t of this.modified) t.name && (e = `${t.name}(${e})`)
      return e
    }
    static define(t, n) {
      let r = typeof t == `string` ? t : `?`
      if (t instanceof e && (n = t), n?.base) throw Error(`Can not derive from a modified tag`)
      let i = new e(r, [], null, [])
      if (i.set.push(i), n) { for (let e of n.set) i.set.push(e) }
      return i
    }
    static defineModifier(e) {
      let t = new mc(e)
      return (e) => e.modified.indexOf(t) > -1 ? e : mc.get(e.base || e, e.modified.concat(t).sort((e, t) => e.id - t.id))
    }
  },
  pc = 0,
  mc = class e {
    constructor(e) {
      this.name = e, this.instances = [], this.id = pc++
    }
    static get(t, n) {
      if (!n.length) return t
      let r = n[0].instances.find((e) => e.base == t && hc(n, e.modified))
      if (r) return r
      let i = [], a = new fc(t.name, i, t, n)
      for (let e of n) e.instances.push(a)
      let o = gc(n)
      for (let n of t.set) if (!n.modified.length) { for (let t of o) i.push(e.get(n, t)) }
      return a
    }
  }
function hc(e, t) {
  return e.length == t.length && e.every((e, n) => e == t[n])
}
function gc(e) {
  let t = [[]]
  for (let n = 0; n < e.length; n++) for (let r = 0, i = t.length; r < i; r++) t.push(t[r].concat(e[n]))
  return t.sort((e, t) => t.length - e.length)
}
function _c(e) {
  let t = Object.create(null)
  for (let n in e) {
    let r = e[n]
    Array.isArray(r) || (r = [r])
    for (let e of n.split(` `)) {
      if (e) {
        let n = [], i = 2, a = e
        for (let t = 0;;) {
          if (a == `...` && t > 0 && t + 3 == e.length) {
            i = 1
            break
          }
          let r = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(a)
          if (!r) throw RangeError(`Invalid path: ` + e)
          if (n.push(r[0] == `*` ? `` : r[0][0] == `"` ? JSON.parse(r[0]) : r[0]), t += r[0].length, t == e.length) break
          let o = e[t++]
          if (t == e.length && o == `!`) {
            i = 0
            break
          }
          if (o != `/`) throw RangeError(`Invalid path: ` + e)
          a = e.slice(t)
        }
        let o = n.length - 1, s = n[o]
        if (!s) throw RangeError(`Invalid path: ` + e)
        t[s] = new yc(r, i, o > 0 ? n.slice(0, o) : null).sort(t[s])
      }
    }
  }
  return vc.add(t)
}
var vc = new J({
    combine(e, t) {
      let n, r, i
      for (; e || t;) {
        if (!e || t && e.depth <= t.depth ? (i = t, t = t.next) : (i = e, e = e.next), n && n.mode == i.mode && !i.context && !n.context) continue
        let a = new yc(i.tags, i.mode, i.context)
        n ? n.next = a : r = a, n = a
      }
      return r
    },
  }),
  yc = class {
    constructor(e, t, n, r) {
      this.tags = e, this.mode = t, this.context = n, this.next = r
    }
    get opaque() {
      return this.mode == 0
    }
    get inherit() {
      return this.mode == 1
    }
    sort(e) {
      return !e || e.depth < this.depth ? (this.next = e, this) : (e.next = this.sort(e.next), e)
    }
    get depth() {
      return this.context ? this.context.length : 0
    }
  }
yc.empty = new yc([], 2, null)
function bc(e, t) {
  let n = Object.create(null)
  for (let t of e) {
    if (!Array.isArray(t.tag)) n[t.tag.id] = t.class
    else for (let e of t.tag) n[e.id] = t.class
  }
  let { scope: r, all: i = null } = t || {}
  return {
    style: (e) => {
      let t = i
      for (let r of e) {
        for (let e of r.set) {
          let r = n[e.id]
          if (r) {
            t = t ? t + ` ` + r : r
            break
          }
        }
      }
      return t
    },
    scope: r,
  }
}
function xc(e, t) {
  let n = null
  for (let r of e) {
    let e = r.style(t)
    e && (n = n ? n + ` ` + e : e)
  }
  return n
}
function Sc(e, t, n, r = 0, i = e.length) {
  let a = new Cc(r, Array.isArray(t) ? t : [t], n)
  a.highlightRange(e.cursor(), r, i, ``, a.highlighters), a.flush(i)
}
var Cc = class {
  constructor(e, t, n) {
    this.at = e, this.highlighters = t, this.span = n, this.class = ``
  }
  startSpan(e, t) {
    t != this.class && (this.flush(e), e > this.at && (this.at = e), this.class = t)
  }
  flush(e) {
    e > this.at && this.class && this.span(this.at, e, this.class)
  }
  highlightRange(e, t, n, r, i) {
    let { type: a, from: o, to: s } = e
    if (o >= n || s <= t) return
    a.isTop && (i = this.highlighters.filter((e) => !e.scope || e.scope(a)))
    let c = r, l = wc(e) || yc.empty, u = xc(i, l.tags)
    if (u && (c && (c += ` `), c += u, l.mode == 1 && (r += (r ? ` ` : ``) + u)), this.startSpan(Math.max(t, o), c), l.opaque) return
    let d = e.tree && e.tree.prop(J.mounted)
    if (d && d.overlay) {
      let a = e.node.enter(d.overlay[0].from + o, 1), l = this.highlighters.filter((e) => !e.scope || e.scope(d.tree.type)), u = e.firstChild()
      for (let f = 0, p = o;; f++) {
        let m = f < d.overlay.length ? d.overlay[f] : null, h = m ? m.from + o : s, g = Math.max(t, p), _ = Math.min(n, h)
        if (g < _ && u) { for (; e.from < _ && (this.highlightRange(e, g, _, r, i), this.startSpan(Math.min(_, e.to), c), !(e.to >= h || !e.nextSibling()));); }
        if (!m || h > n) break
        p = m.to + o, p > t && (this.highlightRange(a.cursor(), Math.max(t, m.from + o), Math.min(n, p), ``, l), this.startSpan(Math.min(n, p), c))
      }
      u && e.parent()
    } else if (e.firstChild()) {
      d && (r = ``)
      do if (!(e.to <= t)) {
        if (e.from >= n) break
        this.highlightRange(e, t, n, r, i), this.startSpan(Math.min(n, e.to), c)
      }
      while (e.nextSibling())
      e.parent()
    }
  }
}
function wc(e) {
  let t = e.type.prop(vc)
  for (; t && t.context && !e.matchContext(t.context);) t = t.next
  return t || null
}
var Z = fc.define,
  Tc = Z(),
  Ec = Z(),
  Dc = Z(Ec),
  Oc = Z(Ec),
  kc = Z(),
  Ac = Z(kc),
  jc = Z(kc),
  Mc = Z(),
  Nc = Z(Mc),
  Pc = Z(),
  Fc = Z(),
  Ic = Z(),
  Lc = Z(Ic),
  Rc = Z(),
  Q = {
    comment: Tc,
    lineComment: Z(Tc),
    blockComment: Z(Tc),
    docComment: Z(Tc),
    name: Ec,
    variableName: Z(Ec),
    typeName: Dc,
    tagName: Z(Dc),
    propertyName: Oc,
    attributeName: Z(Oc),
    className: Z(Ec),
    labelName: Z(Ec),
    namespace: Z(Ec),
    macroName: Z(Ec),
    literal: kc,
    string: Ac,
    docString: Z(Ac),
    character: Z(Ac),
    attributeValue: Z(Ac),
    number: jc,
    integer: Z(jc),
    float: Z(jc),
    bool: Z(kc),
    regexp: Z(kc),
    escape: Z(kc),
    color: Z(kc),
    url: Z(kc),
    keyword: Pc,
    self: Z(Pc),
    null: Z(Pc),
    atom: Z(Pc),
    unit: Z(Pc),
    modifier: Z(Pc),
    operatorKeyword: Z(Pc),
    controlKeyword: Z(Pc),
    definitionKeyword: Z(Pc),
    moduleKeyword: Z(Pc),
    operator: Fc,
    derefOperator: Z(Fc),
    arithmeticOperator: Z(Fc),
    logicOperator: Z(Fc),
    bitwiseOperator: Z(Fc),
    compareOperator: Z(Fc),
    updateOperator: Z(Fc),
    definitionOperator: Z(Fc),
    typeOperator: Z(Fc),
    controlOperator: Z(Fc),
    punctuation: Ic,
    separator: Z(Ic),
    bracket: Lc,
    angleBracket: Z(Lc),
    squareBracket: Z(Lc),
    paren: Z(Lc),
    brace: Z(Lc),
    content: Mc,
    heading: Nc,
    heading1: Z(Nc),
    heading2: Z(Nc),
    heading3: Z(Nc),
    heading4: Z(Nc),
    heading5: Z(Nc),
    heading6: Z(Nc),
    contentSeparator: Z(Mc),
    list: Z(Mc),
    quote: Z(Mc),
    emphasis: Z(Mc),
    strong: Z(Mc),
    link: Z(Mc),
    monospace: Z(Mc),
    strikethrough: Z(Mc),
    inserted: Z(),
    deleted: Z(),
    changed: Z(),
    invalid: Z(),
    meta: Rc,
    documentMeta: Z(Rc),
    annotation: Z(Rc),
    processingInstruction: Z(Rc),
    definition: fc.defineModifier(`definition`),
    constant: fc.defineModifier(`constant`),
    function: fc.defineModifier(`function`),
    standard: fc.defineModifier(`standard`),
    local: fc.defineModifier(`local`),
    special: fc.defineModifier(`special`),
  }
for (let e in Q) {
  let t = Q[e]
  t instanceof fc && (t.name = e)
}
bc([
  { tag: Q.link, class: `tok-link` },
  { tag: Q.heading, class: `tok-heading` },
  { tag: Q.emphasis, class: `tok-emphasis` },
  { tag: Q.strong, class: `tok-strong` },
  { tag: Q.keyword, class: `tok-keyword` },
  { tag: Q.atom, class: `tok-atom` },
  { tag: Q.bool, class: `tok-bool` },
  { tag: Q.url, class: `tok-url` },
  { tag: Q.labelName, class: `tok-labelName` },
  { tag: Q.inserted, class: `tok-inserted` },
  { tag: Q.deleted, class: `tok-deleted` },
  { tag: Q.literal, class: `tok-literal` },
  { tag: Q.string, class: `tok-string` },
  { tag: Q.number, class: `tok-number` },
  { tag: [Q.regexp, Q.escape, Q.special(Q.string)], class: `tok-string2` },
  { tag: Q.variableName, class: `tok-variableName` },
  { tag: Q.local(Q.variableName), class: `tok-variableName tok-local` },
  { tag: Q.definition(Q.variableName), class: `tok-variableName tok-definition` },
  { tag: Q.special(Q.variableName), class: `tok-variableName2` },
  { tag: Q.definition(Q.propertyName), class: `tok-propertyName tok-definition` },
  { tag: Q.typeName, class: `tok-typeName` },
  { tag: Q.namespace, class: `tok-namespace` },
  { tag: Q.className, class: `tok-className` },
  { tag: Q.macroName, class: `tok-macroName` },
  { tag: Q.propertyName, class: `tok-propertyName` },
  { tag: Q.operator, class: `tok-operator` },
  { tag: Q.comment, class: `tok-comment` },
  { tag: Q.meta, class: `tok-meta` },
  { tag: Q.invalid, class: `tok-invalid` },
  { tag: Q.punctuation, class: `tok-punctuation` },
])
function zc(e, t, n, r = 0, i = 0) {
  t ?? (t = e.search(/[^\s\u00a0]/), t == -1 && (t = e.length))
  let a = i
  for (let i = r; i < t; i++) e.charCodeAt(i) == 9 ? a += n - a % n : a++
  return a
}
var Bc = class {
    constructor(e, t, n, r) {
      this.string = e,
        this.tabSize = t,
        this.indentUnit = n,
        this.overrideIndent = r,
        this.pos = 0,
        this.start = 0,
        this.lastColumnPos = 0,
        this.lastColumnValue = 0
    }
    eol() {
      return this.pos >= this.string.length
    }
    sol() {
      return this.pos == 0
    }
    peek() {
      return this.string.charAt(this.pos) || void 0
    }
    next() {
      if (this.pos < this.string.length) return this.string.charAt(this.pos++)
    }
    eat(e) {
      let t = this.string.charAt(this.pos), n
      if (n = typeof e == `string` ? t == e : t && (e instanceof RegExp ? e.test(t) : e(t)), n) return ++this.pos, t
    }
    eatWhile(e) {
      let t = this.pos
      for (; this.eat(e););
      return this.pos > t
    }
    eatSpace() {
      let e = this.pos
      for (; /[\s\u00a0]/.test(this.string.charAt(this.pos));) ++this.pos
      return this.pos > e
    }
    skipToEnd() {
      this.pos = this.string.length
    }
    skipTo(e) {
      let t = this.string.indexOf(e, this.pos)
      if (t > -1) return this.pos = t, !0
    }
    backUp(e) {
      this.pos -= e
    }
    column() {
      return this.lastColumnPos < this.start &&
        (this.lastColumnValue = zc(this.string, this.start, this.tabSize, this.lastColumnPos, this.lastColumnValue), this.lastColumnPos = this.start),
        this.lastColumnValue
    }
    indentation() {
      return this.overrideIndent ?? zc(this.string, null, this.tabSize)
    }
    match(e, t, n) {
      if (typeof e == `string`) {
        let r = (e) => n ? e.toLowerCase() : e
        return r(this.string.substr(this.pos, e.length)) == r(e) ? (t !== !1 && (this.pos += e.length), !0) : null
      }
      {
        let n = this.string.slice(this.pos).match(e)
        return n && n.index > 0 ? null : (n && t !== !1 && (this.pos += n[0].length), n)
      }
    }
    current() {
      return this.string.slice(this.start, this.pos)
    }
  },
  Vc = new J()
function Hc(e) {
  return j.define({ combine: e ? (t) => t.concat(e) : void 0 })
}
var Uc = new J(),
  Wc = class {
    constructor(e, t, n = [], r = ``) {
      this.data = e,
        this.name = r,
        L.prototype.hasOwnProperty(`tree`) || Object.defineProperty(L.prototype, "tree", {
          get() {
            return qc(this)
          },
        }),
        this.parser = t,
        this.extension = [
          nl.of(this),
          L.languageData.of((e, t, n) => {
            let r = Gc(e, t, n), i = r.type.prop(Vc)
            if (!i) return []
            let a = e.facet(i), o = r.type.prop(Uc)
            if (o) {
              let i = r.resolve(t - r.from, n)
              for (let t of o) {
                if (t.test(i, e)) {
                  let n = e.facet(t.facet)
                  return t.type == `replace` ? n : n.concat(a)
                }
              }
            }
            return a
          }),
        ].concat(n)
    }
    isActiveAt(e, t, n = -1) {
      return Gc(e, t, n).type.prop(Vc) == this.data
    }
    findRegions(e) {
      let t = e.facet(nl)
      if (t?.data == this.data) return [{ from: 0, to: e.doc.length }]
      if (!t || !t.allowsNesting) return []
      let n = [],
        r = (e, t) => {
          if (e.prop(Vc) == this.data) {
            n.push({ from: t, to: t + e.length })
            return
          }
          let i = e.prop(J.mounted)
          if (i) {
            if (i.tree.prop(Vc) == this.data) {
              if (i.overlay) { for (let e of i.overlay) n.push({ from: e.from + t, to: e.to + t }) }
              else n.push({ from: t, to: t + e.length })
              return
            }
            if (i.overlay) {
              let e = n.length
              if (r(i.tree, i.overlay[0].from + t), n.length > e) return
            }
          }
          for (let n = 0; n < e.children.length; n++) {
            let i = e.children[n]
            i instanceof X && r(i, e.positions[n] + t)
          }
        }
      return r(qc(e), 0), n
    }
    get allowsNesting() {
      return !0
    }
  }
Wc.setState = P.define()
function Gc(e, t, n) {
  let r = e.facet(nl), i = qc(e).topNode
  if (!r || r.allowsNesting) { for (let e = i; e; e = e.enter(t, n, Y.ExcludeBuffers | Y.EnterBracketed)) e.type.isTop && (i = e) }
  return i
}
var Kc = class e extends Wc {
  constructor(e, t, n) {
    super(e, t, [], n), this.parser = t
  }
  static define(t) {
    let n = Hc(t.languageData)
    return new e(n, t.parser.configure({ props: [Vc.add((e) => e.isTop ? n : void 0)] }), t.name)
  }
  configure(t, n) {
    return new e(this.data, this.parser.configure(t), n || this.name)
  }
  get allowsNesting() {
    return this.parser.hasWrappers()
  }
}
function qc(e) {
  let t = e.field(Wc.state, !1)
  return t ? t.tree : X.empty
}
var Jc = class {
    constructor(e) {
      this.doc = e, this.cursorPos = 0, this.string = ``, this.cursor = e.iter()
    }
    get length() {
      return this.doc.length
    }
    syncTo(e) {
      return this.string = this.cursor.next(e - this.cursorPos).value, this.cursorPos = e + this.string.length, this.cursorPos - this.string.length
    }
    chunk(e) {
      return this.syncTo(e), this.string
    }
    get lineChunks() {
      return !0
    }
    read(e, t) {
      let n = this.cursorPos - this.string.length
      return e < n || t >= this.cursorPos ? this.doc.sliceString(e, t) : this.string.slice(e - n, t - n)
    }
  },
  Yc = null,
  Xc = class e {
    constructor(e, t, n = [], r, i, a, o, s) {
      this.parser = e,
        this.state = t,
        this.fragments = n,
        this.tree = r,
        this.treeLen = i,
        this.viewport = a,
        this.skipped = o,
        this.scheduleOn = s,
        this.parse = null,
        this.tempSkipped = []
    }
    static create(t, n, r) {
      return new e(t, n, [], X.empty, 0, r, [], null)
    }
    startParse() {
      return this.parser.startParse(new Jc(this.state.doc), this.fragments)
    }
    work(e, t) {
      return t != null && t >= this.state.doc.length && (t = void 0),
        this.tree != X.empty && this.isDone(t ?? this.state.doc.length) ? (this.takeTree(), !0) : this.withContext(() => {
          if (typeof e == `number`) {
            let t = Date.now() + e
            e = () => Date.now() > t
          }
          for (
            this.parse ||= this.startParse(),
              t != null && (this.parse.stoppedAt == null || this.parse.stoppedAt > t) && t < this.state.doc.length && this.parse.stopAt(t);;
          ) {
            let n = this.parse.advance()
            if (n) {
              if (
                this.fragments = this.withoutTempSkipped(cc.addTree(n, this.fragments, this.parse.stoppedAt != null)),
                  this.treeLen = this.parse.stoppedAt ?? this.state.doc.length,
                  this.tree = n,
                  this.parse = null,
                  this.treeLen < (t ?? this.state.doc.length)
              ) this.parse = this.startParse()
              else return !0
            }
            if (e()) return !1
          }
        })
    }
    takeTree() {
      let e, t
      this.parse && (e = this.parse.parsedPos) >= this.treeLen &&
        ((this.parse.stoppedAt == null || this.parse.stoppedAt > e) && this.parse.stopAt(e),
          this.withContext(() => {
            for (; !(t = this.parse.advance()););
          }),
          this.treeLen = e,
          this.tree = t,
          this.fragments = this.withoutTempSkipped(cc.addTree(this.tree, this.fragments, !0)),
          this.parse = null)
    }
    withContext(e) {
      let t = Yc
      Yc = this
      try {
        return e()
      } finally {
        Yc = t
      }
    }
    withoutTempSkipped(e) {
      for (let t; t = this.tempSkipped.pop();) e = Zc(e, t.from, t.to)
      return e
    }
    changes(t, n) {
      let { fragments: r, tree: i, treeLen: a, viewport: o, skipped: s } = this
      if (this.takeTree(), !t.empty) {
        let e = []
        if (
          t.iterChangedRanges((t, n, r, i) => e.push({ fromA: t, toA: n, fromB: r, toB: i })),
            r = cc.applyChanges(r, e),
            i = X.empty,
            a = 0,
            o = { from: t.mapPos(o.from, -1), to: t.mapPos(o.to, 1) },
            this.skipped.length
        ) {
          s = []
          for (let e of this.skipped) {
            let n = t.mapPos(e.from, 1), r = t.mapPos(e.to, -1)
            n < r && s.push({ from: n, to: r })
          }
        }
      }
      return new e(this.parser, n, r, i, a, o, s, this.scheduleOn)
    }
    updateViewport(e) {
      if (this.viewport.from == e.from && this.viewport.to == e.to) return !1
      this.viewport = e
      let t = this.skipped.length
      for (let t = 0; t < this.skipped.length; t++) {
        let { from: n, to: r } = this.skipped[t]
        n < e.to && r > e.from && (this.fragments = Zc(this.fragments, n, r), this.skipped.splice(t--, 1))
      }
      return this.skipped.length >= t ? !1 : (this.reset(), !0)
    }
    reset() {
      this.parse &&= (this.takeTree(), null)
    }
    skipUntilInView(e, t) {
      this.skipped.push({ from: e, to: t })
    }
    static getSkippingParser(e) {
      return new class extends lc {
        createParse(t, n, r) {
          let i = r[0].from, a = r[r.length - 1].to
          return {
            parsedPos: i,
            advance() {
              let t = Yc
              if (t) {
                for (let e of r) t.tempSkipped.push(e)
                e && (t.scheduleOn = t.scheduleOn ? Promise.all([t.scheduleOn, e]) : e)
              }
              return this.parsedPos = a, new X(zs.none, [], [], a - i)
            },
            stoppedAt: null,
            stopAt() {},
          }
        }
      }()
    }
    isDone(e) {
      e = Math.min(e, this.state.doc.length)
      let t = this.fragments
      return this.treeLen >= e && t.length && t[0].from == 0 && t[0].to >= e
    }
    static get() {
      return Yc
    }
  }
function Zc(e, t, n) {
  return cc.applyChanges(e, [{ fromA: t, toA: n, fromB: t, toB: n }])
}
var Qc = class e {
  constructor(e) {
    this.context = e, this.tree = e.tree
  }
  apply(t) {
    if (!t.docChanged && this.tree == this.context.tree) return this
    let n = this.context.changes(t.changes, t.state),
      r = this.context.treeLen == t.startState.doc.length ? void 0 : Math.max(t.changes.mapPos(this.context.treeLen), n.viewport.to)
    return n.work(20, r) || n.takeTree(), new e(n)
  }
  static init(t) {
    let n = Math.min(3e3, t.doc.length), r = Xc.create(t.facet(nl).parser, t, { from: 0, to: n })
    return r.work(20, n) || r.takeTree(), new e(r)
  }
}
Wc.state = ye.define({
  create: Qc.init,
  update(e, t) {
    for (let e of t.effects) if (e.is(Wc.setState)) return e.value
    return t.startState.facet(nl) == t.state.facet(nl) ? e.apply(t) : Qc.init(t.state)
  },
})
var $c = (e) => {
  let t = setTimeout(() => e(), 500)
  return () => clearTimeout(t)
}
typeof requestIdleCallback < `u` && ($c = (e) => {
  let t = -1,
    n = setTimeout(() => {
      t = requestIdleCallback(e, { timeout: 400 })
    }, 100)
  return () => t < 0 ? clearTimeout(n) : cancelIdleCallback(t)
})
var el = typeof navigator < `u` && navigator.scheduling?.isInputPending ? () => navigator.scheduling.isInputPending() : null,
  tl = xr.fromClass(
    class {
      constructor(e) {
        this.view = e,
          this.working = null,
          this.workScheduled = 0,
          this.chunkEnd = -1,
          this.chunkBudget = -1,
          this.work = this.work.bind(this),
          this.scheduleWork()
      }
      update(e) {
        let t = this.view.state.field(Wc.state).context
        ;(t.updateViewport(e.view.viewport) || this.view.viewport.to > t.treeLen) && this.scheduleWork(),
          (e.docChanged || e.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()),
          this.checkAsyncSchedule(t)
      }
      scheduleWork() {
        if (this.working) return
        let { state: e } = this.view, t = e.field(Wc.state)
        t.tree == t.context.tree && t.context.isDone(e.doc.length) || (this.working = $c(this.work))
      }
      work(e) {
        this.working = null
        let t = Date.now()
        if (this.chunkEnd < t && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = t + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return
        let { state: n, viewport: { to: r } } = this.view, i = n.field(Wc.state)
        if (i.tree == i.context.tree && i.context.isDone(r + 1e5)) return
        let a = Date.now() + Math.min(this.chunkBudget, 100, e && !el ? Math.max(25, e.timeRemaining() - 5) : 1e9),
          o = i.context.treeLen < r && n.doc.length > r + 1e3,
          s = i.context.work(() => el && el() || Date.now() > a, r + (o ? 0 : 1e5))
        this.chunkBudget -= Date.now() - t,
          (s || this.chunkBudget <= 0) && (i.context.takeTree(), this.view.dispatch({ effects: Wc.setState.of(new Qc(i.context)) })),
          this.chunkBudget > 0 && (!s || o) && this.scheduleWork(),
          this.checkAsyncSchedule(i.context)
      }
      checkAsyncSchedule(e) {
        e.scheduleOn &&=
          (this.workScheduled++, e.scheduleOn.then(() => this.scheduleWork()).catch((e) => _r(this.view.state, e)).then(() => this.workScheduled--), null)
      }
      destroy() {
        this.working && this.working()
      }
      isWorking() {
        return !!(this.working || this.workScheduled > 0)
      }
    },
    {
      eventHandlers: {
        focus() {
          this.scheduleWork()
        },
      },
    },
  ),
  nl = j.define({
    combine(e) {
      return e.length ? e[0] : null
    },
    enables: (e) => [
      Wc.state,
      tl,
      q.contentAttributes.compute([e], (t) => {
        let n = t.facet(e)
        return n && n.name ? { "data-language": n.name } : {}
      }),
    ],
  }),
  rl = class {
    constructor(e, t = []) {
      this.language = e, this.support = t, this.extension = [e, t]
    }
  },
  il = j.define(),
  al = j.define({
    combine: (e) => {
      if (!e.length) return `  `
      let t = e[0]
      if (!t || /\S/.test(t) || Array.from(t).some((e) => e != t[0])) throw Error(`Invalid indent unit: ` + JSON.stringify(e[0]))
      return t
    },
  })
function ol(e) {
  let t = e.facet(al)
  return t.charCodeAt(0) == 9 ? e.tabSize * t.length : t.length
}
function sl(e, t) {
  let n = ``, r = e.tabSize, i = e.facet(al)[0]
  if (i == `	`) {
    for (; t >= r;) n += `	`, t -= r
    i = ` `
  }
  for (let e = 0; e < t; e++) n += i
  return n
}
function cl(e, t) {
  e instanceof L && (e = new ll(e))
  for (let n of e.state.facet(il)) {
    let r = n(e, t)
    if (r !== void 0) return r
  }
  let n = qc(e.state)
  return n.length >= t ? dl(e, n, t) : null
}
var ll = class {
    constructor(e, t = {}) {
      this.state = e, this.options = t, this.unit = ol(e)
    }
    lineAt(e, t = 1) {
      let n = this.state.doc.lineAt(e), { simulateBreak: r, simulateDoubleBreak: i } = this.options
      return r != null && r >= n.from && r <= n.to
        ? i && r == e
          ? { text: ``, from: e }
          : (t < 0 ? r < e : r <= e)
          ? { text: n.text.slice(r - n.from), from: r }
          : { text: n.text.slice(0, r - n.from), from: n.from }
        : n
    }
    textAfterPos(e, t = 1) {
      if (this.options.simulateDoubleBreak && e == this.options.simulateBreak) return ``
      let { text: n, from: r } = this.lineAt(e, t)
      return n.slice(e - r, Math.min(n.length, e + 100 - r))
    }
    column(e, t = 1) {
      let { text: n, from: r } = this.lineAt(e, t),
        i = this.countColumn(n, e - r),
        a = this.options.overrideIndentation ? this.options.overrideIndentation(r) : -1
      return a > -1 && (i += a - this.countColumn(n, n.search(/\S|$/))), i
    }
    countColumn(e, t = e.length) {
      return ht(e, this.state.tabSize, t)
    }
    lineIndent(e, t = 1) {
      let { text: n, from: r } = this.lineAt(e, t), i = this.options.overrideIndentation
      if (i) {
        let e = i(r)
        if (e > -1) return e
      }
      return this.countColumn(n, n.search(/\S|$/))
    }
    get simulatedBreak() {
      return this.options.simulateBreak || null
    }
  },
  ul = new J()
function dl(e, t, n) {
  let r = t.resolveStack(n), i = t.resolveInner(n, -1).resolve(n, 0).enterUnfinishedNodesBefore(n)
  if (i != r.node) {
    let e = []
    for (let t = i; t && !(t.from < r.node.from || t.to > r.node.to || t.from == r.node.from && t.type == r.node.type); t = t.parent) e.push(t)
    for (let t = e.length - 1; t >= 0; t--) r = { node: e[t], next: r }
  }
  return fl(r, e, n)
}
function fl(e, t, n) {
  for (let r = e; r; r = r.next) {
    let e = ml(r.node)
    if (e) return e(gl.create(t, n, r))
  }
  return 0
}
function pl(e) {
  return e.pos == e.options.simulateBreak && e.options.simulateDoubleBreak
}
function ml(e) {
  let t = e.type.prop(ul)
  if (t) return t
  let n = e.firstChild, r
  if (n && (r = n.type.prop(J.closedBy))) {
    let t = e.lastChild, n = t && r.indexOf(t.name) > -1
    return (e) => yl(e, !0, 1, void 0, n && !pl(e) ? t.from : void 0)
  }
  return e.parent == null ? hl : null
}
function hl() {
  return 0
}
var gl = class e extends ll {
  constructor(e, t, n) {
    super(e.state, e.options), this.base = e, this.pos = t, this.context = n
  }
  get node() {
    return this.context.node
  }
  static create(t, n, r) {
    return new e(t, n, r)
  }
  get textAfter() {
    return this.textAfterPos(this.pos)
  }
  get baseIndent() {
    return this.baseIndentFor(this.node)
  }
  baseIndentFor(e) {
    let t = this.state.doc.lineAt(e.from)
    for (;;) {
      let n = e.resolve(t.from)
      for (; n.parent && n.parent.from == n.from;) n = n.parent
      if (_l(n, e)) break
      t = this.state.doc.lineAt(n.from)
    }
    return this.lineIndent(t.from)
  }
  continue() {
    return fl(this.context.next, this.base, this.pos)
  }
}
function _l(e, t) {
  for (let n = t; n; n = n.parent) if (e == n) return !0
  return !1
}
function vl(e) {
  let t = e.node, n = t.childAfter(t.from), r = t.lastChild
  if (!n) return null
  let i = e.options.simulateBreak, a = e.state.doc.lineAt(n.from), o = i == null || i <= a.from ? a.to : Math.min(a.to, i)
  for (let e = n.to;;) {
    let i = t.childAfter(e)
    if (!i || i == r) return null
    if (!i.type.isSkipped) {
      if (i.from >= o) return null
      let e = /^ */.exec(a.text.slice(n.to - a.from))[0].length
      return { from: n.from, to: n.to + e }
    }
    e = i.to
  }
}
function yl(e, t, n, r, i) {
  let a = e.textAfter, o = a.match(/^\s*/)[0].length, s = r && a.slice(o, o + r.length) == r || i == e.pos + o, c = t ? vl(e) : null
  return c ? s ? e.column(c.from) : e.column(c.to) : e.baseIndent + (s ? 0 : e.unit * n)
}
function bl({ except: e, units: t = 1 } = {}) {
  return (n) => {
    let r = e && e.test(n.textAfter)
    return n.baseIndent + (r ? 0 : t * n.unit)
  }
}
var xl = new J()
function Sl(e) {
  let t = e.firstChild, n = e.lastChild
  return t && t.to < n.from ? { from: t.to, to: n.type.isError ? e.to : n.from } : null
}
var Cl = class e {
    constructor(e, t) {
      this.specs = e
      let n
      function r(e) {
        let t = xt.newName()
        return (n ||= Object.create(null))[`.` + t] = e, t
      }
      let i = typeof t.all == `string` ? t.all : t.all ? r(t.all) : void 0, a = t.scope
      this.scope = a instanceof Wc ? (e) => e.prop(Vc) == a.data : a ? (e) => e == a : void 0,
        this.style = bc(e.map((e) => ({ tag: e.tag, class: e.class || r(Object.assign({}, e, { tag: null })) })), { all: i }).style,
        this.module = n ? new xt(n) : null,
        this.themeType = t.themeType
    }
    static define(t, n) {
      return new e(t, n || {})
    }
  },
  wl = j.define(),
  Tl = j.define({
    combine(e) {
      return e.length ? [e[0]] : null
    },
  })
function El(e) {
  let t = e.facet(wl)
  return t.length ? t : e.facet(Tl)
}
function Dl(e, t) {
  let n = [kl], r
  return e instanceof Cl && (e.module && n.push(q.styleModule.of(e.module)), r = e.themeType),
    t?.fallback ? n.push(Tl.of(e)) : r ? n.push(wl.computeN([q.darkTheme], (t) => t.facet(q.darkTheme) == (r == `dark`) ? [e] : [])) : n.push(wl.of(e)),
    n
}
var Ol = class {
    constructor(e) {
      this.markCache = Object.create(null), this.tree = qc(e.state), this.decorations = this.buildDeco(e, El(e.state)), this.decoratedTo = e.viewport.to
    }
    update(e) {
      let t = qc(e.state), n = El(e.state), r = n != El(e.startState), { viewport: i } = e.view, a = e.changes.mapPos(this.decoratedTo, 1)
      t.length < i.to && !r && t.type == this.tree.type && a >= i.to
        ? (this.decorations = this.decorations.map(e.changes), this.decoratedTo = a)
        : (t != this.tree || e.viewportChanged || r) && (this.tree = t, this.decorations = this.buildDeco(e.view, n), this.decoratedTo = i.to)
    }
    buildDeco(e, t) {
      if (!t || !this.tree.length) return V.none
      let n = new it()
      for (let { from: r, to: i } of e.visibleRanges) {
        Sc(
          this.tree,
          t,
          (e, t, r) => {
            n.add(e, t, this.markCache[r] || (this.markCache[r] = V.mark({ class: r })))
          },
          r,
          i,
        )
      }
      return n.finish()
    }
  },
  kl = Se.high(xr.fromClass(Ol, { decorations: (e) => e.decorations }))
Q.meta,
  Q.link,
  Q.heading,
  Q.emphasis,
  Q.strong,
  Q.strikethrough,
  Q.keyword,
  Q.atom,
  Q.bool,
  Q.url,
  Q.contentSeparator,
  Q.labelName,
  Q.literal,
  Q.inserted,
  Q.string,
  Q.deleted,
  Q.regexp,
  Q.escape,
  Q.string,
  Q.variableName,
  Q.variableName,
  Q.typeName,
  Q.namespace,
  Q.className,
  Q.variableName,
  Q.macroName,
  Q.propertyName,
  Q.comment,
  Q.invalid
var Al = q.baseTheme({
    "&.cm-focused .cm-matchingBracket": { backgroundColor: `#328c8252` },
    "&.cm-focused .cm-nonmatchingBracket": { backgroundColor: `#bb555544` },
  }),
  jl = 1e4,
  Ml = `()[]{}`,
  Nl = j.define({
    combine(e) {
      return Xe(e, { afterCursor: !0, brackets: Ml, maxScanDistance: jl, renderMatch: Il })
    },
  }),
  Pl = V.mark({ class: `cm-matchingBracket` }),
  Fl = V.mark({ class: `cm-nonmatchingBracket` })
function Il(e) {
  let t = [], n = e.matched ? Pl : Fl
  return t.push(n.range(e.start.from, e.start.to)), e.end && t.push(n.range(e.end.from, e.end.to)), t
}
function Ll(e) {
  let t = [], n = e.facet(Nl)
  for (let r of e.selection.ranges) {
    if (!r.empty) continue
    let i = Ul(e, r.head, -1, n) || r.head > 0 && Ul(e, r.head - 1, 1, n) ||
      n.afterCursor && (Ul(e, r.head, 1, n) || r.head < e.doc.length && Ul(e, r.head + 1, -1, n))
    i && (t = t.concat(n.renderMatch(i, e)))
  }
  return V.set(t, !0)
}
var Rl = [
  xr.fromClass(
    class {
      constructor(e) {
        this.paused = !1, this.decorations = Ll(e.state)
      }
      update(e) {
        ;(e.docChanged || e.selectionSet || this.paused) &&
          (e.view.composing ? (this.decorations = this.decorations.map(e.changes), this.paused = !0) : (this.decorations = Ll(e.state), this.paused = !1))
      }
    },
    { decorations: (e) => e.decorations },
  ),
  Al,
]
function zl(e = {}) {
  return [Nl.of(e), Rl]
}
var Bl = new J()
function Vl(e, t, n) {
  let r = e.prop(t < 0 ? J.openedBy : J.closedBy)
  if (r) return r
  if (e.name.length == 1) {
    let r = n.indexOf(e.name)
    if (r > -1 && r % 2 == +(t < 0)) return [n[r + t]]
  }
  return null
}
function Hl(e) {
  let t = e.type.prop(Bl)
  return t ? t(e.node) : e
}
function Ul(e, t, n, r = {}) {
  let i = r.maxScanDistance || jl, a = r.brackets || Ml, o = qc(e), s = o.resolveInner(t, n)
  for (let r = s; r; r = r.parent) {
    let i = Vl(r.type, n, a)
    if (i && r.from < r.to) {
      let o = Hl(r)
      if (o && (n > 0 ? t >= o.from && t < o.to : t > o.from && t <= o.to)) return Wl(e, t, n, r, o, i, a)
    }
  }
  return Gl(e, t, n, o, s.type, i, a)
}
function Wl(e, t, n, r, i, a, o) {
  let s = r.parent, c = { from: i.from, to: i.to }, l = 0, u = s?.cursor()
  if (u && (n < 0 ? u.childBefore(r.from) : u.childAfter(r.to))) {
    do if (n < 0 ? u.to <= r.from : u.from >= r.to) {
      if (l == 0 && a.indexOf(u.type.name) > -1 && u.from < u.to) {
        let e = Hl(u)
        return { start: c, end: e ? { from: e.from, to: e.to } : void 0, matched: !0 }
      }
      if (Vl(u.type, n, o)) l++
      else if (Vl(u.type, -n, o)) {
        if (l == 0) {
          let e = Hl(u)
          return { start: c, end: e && e.from < e.to ? { from: e.from, to: e.to } : void 0, matched: !1 }
        }
        l--
      }
    }
    while (n < 0 ? u.prevSibling() : u.nextSibling())
  }
  return { start: c, matched: !1 }
}
function Gl(e, t, n, r, i, a, o) {
  if (n < 0 ? !t : t == e.doc.length) return null
  let s = n < 0 ? e.sliceDoc(t - 1, t) : e.sliceDoc(t, t + 1), c = o.indexOf(s)
  if (c < 0 || c % 2 == 0 != n > 0) return null
  let l = { from: n < 0 ? t - 1 : t, to: n > 0 ? t + 1 : t }, u = e.doc.iterRange(t, n > 0 ? e.doc.length : 0), d = 0
  for (let e = 0; !u.next().done && e <= a;) {
    let a = u.value
    n < 0 && (e += a.length)
    let s = t + e * n
    for (let e = n > 0 ? 0 : a.length - 1, t = n > 0 ? a.length : -1; e != t; e += n) {
      let t = o.indexOf(a[e])
      if (!(t < 0 || r.resolveInner(s + e, 1).type != i)) {
        if (t % 2 == 0 == n > 0) d++
        else if (d == 1) return { start: l, end: { from: s + e, to: s + e + 1 }, matched: t >> 1 == c >> 1 }
        else d--
      }
    }
    n > 0 && (e += a.length)
  }
  return u.done ? { start: l, matched: !1 } : null
}
function Kl(e) {
  return {
    name: e.name || ``,
    token: e.token,
    blankLine: e.blankLine || (() => {}),
    startState: e.startState || (() => !0),
    copyState: e.copyState || ql,
    indent: e.indent || (() => null),
    languageData: e.languageData || {},
    tokenTable: e.tokenTable || tu,
    mergeTokens: e.mergeTokens !== !1,
  }
}
function ql(e) {
  if (typeof e != `object`) return e
  let t = {}
  for (let n in e) {
    let r = e[n]
    t[n] = r instanceof Array ? r.slice() : r
  }
  return t
}
var Jl = new WeakMap(),
  Yl = class e extends Wc {
    constructor(e) {
      let t = Hc(e.languageData),
        n = Kl(e),
        r,
        i = new class extends lc {
          createParse(e, t, n) {
            return new $l(r, e, t, n)
          }
        }()
      super(t, i, [], e.name),
        this.topNode = du(t, this),
        r = this,
        this.streamParser = n,
        this.stateAfter = new J({ perNode: !0 }),
        this.tokenTable = e.tokenTable ? new su(n.tokenTable) : cu
    }
    static define(t) {
      return new e(t)
    }
    getIndent(e) {
      let t, { overrideIndentation: n } = e.options
      n && (t = Jl.get(e.state), t != null && t < e.pos - 1e4 && (t = void 0))
      let r = Xl(this, e.node.tree, e.node.from, e.node.from, t ?? e.pos), i, a
      if (r ? (a = r.state, i = r.pos + 1) : (a = this.streamParser.startState(e.unit), i = e.node.from), e.pos - i > 1e4) return null
      for (; i < e.pos;) {
        let t = e.state.doc.lineAt(i), r = Math.min(e.pos, t.to)
        if (t.length) {
          let i = n ? n(t.from) : -1, o = new Bc(t.text, e.state.tabSize, e.unit, i < 0 ? void 0 : i)
          for (; o.pos < r - t.from;) eu(this.streamParser.token, o, a)
        } else this.streamParser.blankLine(a, e.unit)
        if (r == e.pos) break
        i = t.to + 1
      }
      let o = e.lineAt(e.pos)
      return n && t == null && Jl.set(e.state, o.from), this.streamParser.indent(a, /^\s*(.*)/.exec(o.text)[1], e)
    }
    get allowsNesting() {
      return !1
    }
  }
function Xl(e, t, n, r, i) {
  let a = n >= r && n + t.length <= i && t.prop(e.stateAfter)
  if (a) return { state: e.streamParser.copyState(a), pos: n + t.length }
  for (let a = t.children.length - 1; a >= 0; a--) {
    let o = t.children[a], s = n + t.positions[a], c = o instanceof X && s < i && Xl(e, o, s, r, i)
    if (c) return c
  }
  return null
}
function Zl(e, t, n, r, i) {
  if (i && n <= 0 && r >= t.length) return t
  !i && n == 0 && t.type == e.topNode && (i = !0)
  for (let a = t.children.length - 1; a >= 0; a--) {
    let o = t.positions[a], s = t.children[a], c
    if (o < r && s instanceof X) {
      if (!(c = Zl(e, s, n - o, r - o, i))) break
      return i ? new X(t.type, t.children.slice(0, a).concat(c), t.positions.slice(0, a + 1), o + c.length) : c
    }
  }
  return null
}
function Ql(e, t, n, r, i) {
  for (let i of t) {
    let t = i.from + (i.openStart ? 25 : 0), a = i.to - (i.openEnd ? 25 : 0), o = t <= n && a > n && Xl(e, i.tree, 0 - i.offset, n, a), s
    if (o && o.pos <= r && (s = Zl(e, i.tree, n + i.offset, o.pos + i.offset, !1))) return { state: o.state, tree: s }
  }
  return { state: e.streamParser.startState(i ? ol(i) : 4), tree: X.empty }
}
var $l = class {
  constructor(e, t, n, r) {
    this.lang = e,
      this.input = t,
      this.fragments = n,
      this.ranges = r,
      this.stoppedAt = null,
      this.chunks = [],
      this.chunkPos = [],
      this.chunk = [],
      this.chunkReused = void 0,
      this.rangeIndex = 0,
      this.to = r[r.length - 1].to
    let i = Xc.get(), a = r[0].from, { state: o, tree: s } = Ql(e, n, a, this.to, i?.state)
    this.state = o, this.parsedPos = this.chunkStart = a + s.length
    for (let e = 0; e < s.children.length; e++) this.chunks.push(s.children[e]), this.chunkPos.push(s.positions[e])
    i && this.parsedPos < i.viewport.from - 1e5 && r.some((e) => e.from <= i.viewport.from && e.to >= i.viewport.from) &&
    (this.state = this.lang.streamParser.startState(ol(i.state)), i.skipUntilInView(this.parsedPos, i.viewport.from), this.parsedPos = i.viewport.from),
      this.moveRangeIndex()
  }
  advance() {
    let e = Xc.get(), t = this.stoppedAt == null ? this.to : Math.min(this.to, this.stoppedAt), n = Math.min(t, this.chunkStart + 512)
    for (e && (n = Math.min(n, e.viewport.to)); this.parsedPos < n;) this.parseLine(e)
    return this.chunkStart < this.parsedPos && this.finishChunk(),
      this.parsedPos >= t ? this.finish() : e && this.parsedPos >= e.viewport.to ? (e.skipUntilInView(this.parsedPos, t), this.finish()) : null
  }
  stopAt(e) {
    this.stoppedAt = e
  }
  lineAfter(e) {
    let t = this.input.chunk(e)
    if (this.input.lineChunks) {
      t == `
` && (t = ``)
    } else {
      let e = t.indexOf(`
`)
      e > -1 && (t = t.slice(0, e))
    }
    return e + t.length <= this.to ? t : t.slice(0, this.to - e)
  }
  nextLine() {
    let e = this.parsedPos, t = this.lineAfter(e), n = e + t.length
    for (let e = this.rangeIndex;;) {
      let r = this.ranges[e].to
      if (r >= n || (t = t.slice(0, r - (n - t.length)), e++, e == this.ranges.length)) break
      let i = this.ranges[e].from, a = this.lineAfter(i)
      t += a, n = i + a.length
    }
    return { line: t, end: n }
  }
  skipGapsTo(e, t, n) {
    for (;;) {
      let r = this.ranges[this.rangeIndex].to, i = e + t
      if (n > 0 ? r > i : r >= i) break
      let a = this.ranges[++this.rangeIndex].from
      t += a - r
    }
    return t
  }
  moveRangeIndex() {
    for (; this.ranges[this.rangeIndex].to < this.parsedPos;) this.rangeIndex++
  }
  emitToken(e, t, n, r) {
    let i = 4
    if (this.ranges.length > 1) {
      r = this.skipGapsTo(t, r, 1), t += r
      let e = this.chunk.length
      r = this.skipGapsTo(n, r, -1), n += r, i += this.chunk.length - e
    }
    let a = this.chunk.length - 4
    return this.lang.streamParser.mergeTokens && i == 4 && a >= 0 && this.chunk[a] == e && this.chunk[a + 2] == t
      ? this.chunk[a + 2] = n
      : this.chunk.push(e, t, n, i),
      r
  }
  parseLine(e) {
    let { line: t, end: n } = this.nextLine(), r = 0, { streamParser: i } = this.lang, a = new Bc(t, e ? e.state.tabSize : 4, e ? ol(e.state) : 2)
    if (a.eol()) i.blankLine(this.state, a.indentUnit)
    else {for (; !a.eol();) {
        let e = eu(i.token, a, this.state)
        if (e && (r = this.emitToken(this.lang.tokenTable.resolve(e), this.parsedPos + a.start, this.parsedPos + a.pos, r)), a.start > 1e4) break
      }}
    this.parsedPos = n, this.moveRangeIndex(), this.parsedPos < this.to && this.parsedPos++
  }
  finishChunk() {
    let e = X.build({
      buffer: this.chunk,
      start: this.chunkStart,
      length: this.parsedPos - this.chunkStart,
      nodeSet: ru,
      topID: 0,
      maxBufferLength: 512,
      reused: this.chunkReused,
    })
    e = new X(e.type, e.children, e.positions, e.length, [[this.lang.stateAfter, this.lang.streamParser.copyState(this.state)]]),
      this.chunks.push(e),
      this.chunkPos.push(this.chunkStart - this.ranges[0].from),
      this.chunk = [],
      this.chunkReused = void 0,
      this.chunkStart = this.parsedPos
  }
  finish() {
    return new X(this.lang.topNode, this.chunks, this.chunkPos, this.parsedPos - this.ranges[0].from).balance()
  }
}
function eu(e, t, n) {
  t.start = t.pos
  for (let r = 0; r < 10; r++) {
    let r = e(t, n)
    if (t.pos > t.start) return r
  }
  throw Error(`Stream parser failed to advance stream.`)
}
var tu = Object.create(null), nu = [zs.none], ru = new Bs(nu), iu = [], au = Object.create(null), ou = Object.create(null)
for (
  let [e, t] of [
    [`variable`, `variableName`],
    [`variable-2`, `variableName.special`],
    [`string-2`, `string.special`],
    [`def`, `variableName.definition`],
    [`tag`, `tagName`],
    [`attribute`, `attributeName`],
    [`type`, `typeName`],
    [`builtin`, `variableName.standard`],
    [`qualifier`, `modifier`],
    [`error`, `invalid`],
    [`header`, `heading`],
    [`property`, `propertyName`],
  ]
) ou[e] = uu(tu, t)
var su = class {
    constructor(e) {
      this.extra = e, this.table = Object.assign(Object.create(null), ou)
    }
    resolve(e) {
      return e ? this.table[e] || (this.table[e] = uu(this.extra, e)) : 0
    }
  },
  cu = new su(tu)
function lu(e, t) {
  iu.indexOf(e) > -1 || (iu.push(e), console.warn(t))
}
function uu(e, t) {
  let n = []
  for (let r of t.split(` `)) {
    let t = []
    for (let n of r.split(`.`)) {
      let r = e[n] || Q[n]
      r
        ? typeof r == `function`
          ? t.length ? t = t.map(r) : lu(n, `Modifier ${n} used at start of tag`)
          : t.length
          ? lu(n, `Tag ${n} used as modifier`)
          : t = Array.isArray(r) ? r : [r]
        : lu(n, `Unknown highlighting tag ${n}`)
    }
    for (let e of t) n.push(e)
  }
  if (!n.length) return 0
  let r = t.replace(/ /g, `_`), i = r + ` ` + n.map((e) => e.id), a = au[i]
  if (a) return a.id
  let o = au[i] = zs.define({ id: nu.length, name: r, props: [_c({ [r]: n })] })
  return nu.push(o), o.id
}
function du(e, t) {
  let n = zs.define({ id: nu.length, name: `Document`, props: [Vc.add(() => e), ul.add(() => (e) => t.getIndent(e))], top: !0 })
  return nu.push(n), n
}
U.RTL, U.LTR
var fu = (e) => {
  let { state: t } = e, n = t.doc.lineAt(t.selection.main.from), r = _u(e.state, n.from)
  return r.line ? mu(e) : r.block ? gu(e) : !1
}
function pu(e, t) {
  return ({ state: n, dispatch: r }) => {
    if (n.readOnly) return !1
    let i = e(t, n)
    return i ? (r(n.update(i)), !0) : !1
  }
}
var mu = pu(Su, 0), hu = pu(xu, 0), gu = pu((e, t) => xu(e, t, bu(t)), 0)
function _u(e, t) {
  let n = e.languageDataAt(`commentTokens`, t, 1)
  return n.length ? n[0] : {}
}
var vu = 50
function yu(e, { open: t, close: n }, r, i) {
  let a = e.sliceDoc(r - vu, r), o = e.sliceDoc(i, i + vu), s = /\s*$/.exec(a)[0].length, c = /^\s*/.exec(o)[0].length, l = a.length - s
  if (a.slice(l - t.length, l) == t && o.slice(c, c + n.length) == n) return { open: { pos: r - s, margin: s && 1 }, close: { pos: i + c, margin: c && 1 } }
  let u, d
  i - r <= 100 ? u = d = e.sliceDoc(r, i) : (u = e.sliceDoc(r, r + vu), d = e.sliceDoc(i - vu, i))
  let f = /^\s*/.exec(u)[0].length, p = /\s*$/.exec(d)[0].length, m = d.length - p - n.length
  return u.slice(f, f + t.length) == t && d.slice(m, m + n.length) == n
    ? { open: { pos: r + f + t.length, margin: +!!/\s/.test(u.charAt(f + t.length)) }, close: { pos: i - p - n.length, margin: +!!/\s/.test(d.charAt(m - 1)) } }
    : null
}
function bu(e) {
  let t = []
  for (let n of e.selection.ranges) {
    let r = e.doc.lineAt(n.from), i = n.to <= r.to ? r : e.doc.lineAt(n.to)
    i.from > r.from && i.from == n.to && (i = n.to == r.to + 1 ? r : e.doc.lineAt(n.to - 1))
    let a = t.length - 1
    a >= 0 && t[a].to > r.from ? t[a].to = i.to : t.push({ from: r.from + /^\s*/.exec(r.text)[0].length, to: i.to })
  }
  return t
}
function xu(e, t, n = t.selection.ranges) {
  let r = n.map((e) => _u(t, e.from).block)
  if (!r.every((e) => e)) return null
  let i = n.map((e, n) => yu(t, r[n], e.from, e.to))
  if (e != 2 && !i.every((e) => e)) {
    return { changes: t.changes(n.map((e, t) => i[t] ? [] : [{ from: e.from, insert: r[t].open + ` ` }, { from: e.to, insert: ` ` + r[t].close }])) }
  }
  if (e != 1 && i.some((e) => e)) {
    let e = []
    for (let t = 0, n; t < i.length; t++) {
      if (n = i[t]) {
        let i = r[t], { open: a, close: o } = n
        e.push({ from: a.pos - i.open.length, to: a.pos + a.margin }, { from: o.pos - o.margin, to: o.pos + i.close.length })
      }
    }
    return { changes: e }
  }
  return null
}
function Su(e, t, n = t.selection.ranges) {
  let r = [], i = -1
  ranges: for (let { from: e, to: a } of n) {
    let n = r.length, o = 1e9, s
    for (let n = e; n <= a;) {
      let c = t.doc.lineAt(n)
      if (s == null && (s = _u(t, c.from).line, !s)) continue ranges
      if (c.from > i && (e == a || a > c.from)) {
        i = c.from
        let e = /^\s*/.exec(c.text)[0].length, t = e == c.length, n = c.text.slice(e, e + s.length) == s ? e : -1
        e < c.text.length && e < o && (o = e), r.push({ line: c, comment: n, token: s, indent: e, empty: t, single: !1 })
      }
      n = c.to + 1
    }
    if (o < 1e9) { for (let e = n; e < r.length; e++) r[e].indent < r[e].line.text.length && (r[e].indent = o) }
    r.length == n + 1 && (r[n].single = !0)
  }
  if (e != 2 && r.some((e) => e.comment < 0 && (!e.empty || e.single))) {
    let e = []
    for (let { line: t, token: n, indent: i, empty: a, single: o } of r) (o || !a) && e.push({ from: t.from + i, insert: n + ` ` })
    let n = t.changes(e)
    return { changes: n, selection: t.selection.map(n, 1) }
  }
  if (e != 1 && r.some((e) => e.comment >= 0)) {
    let e = []
    for (let { line: t, comment: n, token: i } of r) {
      if (n >= 0) {
        let r = t.from + n, a = r + i.length
        t.text[a - t.from] == ` ` && a++, e.push({ from: r, to: a })
      }
    }
    return { changes: e }
  }
  return null
}
var Cu = Fe.define(),
  wu = Fe.define(),
  Tu = j.define(),
  Eu = j.define({
    combine(e) {
      return Xe(e, { minDepth: 100, newGroupDelay: 500, joinToEvent: (e, t) => t }, {
        minDepth: Math.max,
        newGroupDelay: Math.min,
        joinToEvent: (e, t) => (n, r) => e(n, r) || t(n, r),
      })
    },
  }),
  Du = ye.define({
    create() {
      return Ku.empty
    },
    update(e, t) {
      let n = t.state.facet(Eu), r = t.annotation(Cu)
      if (r) {
        let i = Pu.fromTransaction(t, r.selection), a = r.side, o = a == 0 ? e.undone : e.done
        return o = i ? Fu(o, o.length, n.minDepth, i) : Vu(o, t.startState.selection), new Ku(a == 0 ? r.rest : o, a == 0 ? o : r.rest)
      }
      let i = t.annotation(wu)
      if ((i == `full` || i == `before`) && (e = e.isolate()), t.annotation(F.addToHistory) === !1) return t.changes.empty ? e : e.addMapping(t.changes.desc)
      let a = Pu.fromTransaction(t), o = t.annotation(F.time), s = t.annotation(F.userEvent)
      return a ? e = e.addChanges(a, o, s, n, t) : t.selection && (e = e.addSelection(t.startState.selection, o, s, n.newGroupDelay)),
        (i == `full` || i == `after`) && (e = e.isolate()),
        e
    },
    toJSON(e) {
      return { done: e.done.map((e) => e.toJSON()), undone: e.undone.map((e) => e.toJSON()) }
    },
    fromJSON(e) {
      return new Ku(e.done.map(Pu.fromJSON), e.undone.map(Pu.fromJSON))
    },
  })
function Ou(e = {}) {
  return [
    Du,
    Eu.of(e),
    q.domEventHandlers({
      beforeinput(e, t) {
        let n = e.inputType == `historyUndo` ? Au : e.inputType == `historyRedo` ? ju : null
        return n ? (e.preventDefault(), n(t)) : !1
      },
    }),
  ]
}
function ku(e, t) {
  return function ({ state: n, dispatch: r }) {
    if (!t && n.readOnly) return !1
    let i = n.field(Du, !1)
    if (!i) return !1
    let a = i.pop(e, n, t)
    return a ? (r(a), !0) : !1
  }
}
var Au = ku(0, !1),
  ju = ku(1, !1),
  Mu = ku(0, !0),
  Nu = ku(1, !0),
  Pu = class e {
    constructor(e, t, n, r, i) {
      this.changes = e, this.effects = t, this.mapped = n, this.startSelection = r, this.selectionsAfter = i
    }
    setSelAfter(t) {
      return new e(this.changes, this.effects, this.mapped, this.startSelection, t)
    }
    toJSON() {
      return {
        changes: this.changes?.toJSON(),
        mapped: this.mapped?.toJSON(),
        startSelection: this.startSelection?.toJSON(),
        selectionsAfter: this.selectionsAfter.map((e) => e.toJSON()),
      }
    }
    static fromJSON(t) {
      return new e(
        t.changes && C.fromJSON(t.changes),
        [],
        t.mapped && le.fromJSON(t.mapped),
        t.startSelection && A.fromJSON(t.startSelection),
        t.selectionsAfter.map(A.fromJSON),
      )
    }
    static fromTransaction(t, n) {
      let r = zu
      for (let e of t.startState.facet(Tu)) {
        let n = e(t)
        n.length && (r = r.concat(n))
      }
      return !r.length && t.changes.empty ? null : new e(t.changes.invert(t.startState.doc), r, void 0, n || t.startState.selection, zu)
    }
    static selection(t) {
      return new e(void 0, zu, void 0, void 0, t)
    }
  }
function Fu(e, t, n, r) {
  let i = t + 1 > n + 20 ? t - n - 1 : 0, a = e.slice(i, t)
  return a.push(r), a
}
function Iu(e, t) {
  let n = [], r = !1
  return e.iterChangedRanges((e, t) => n.push(e, t)),
    t.iterChangedRanges((e, t, i, a) => {
      for (let e = 0; e < n.length;) {
        let t = n[e++], o = n[e++]
        a >= t && i <= o && (r = !0)
      }
    }),
    r
}
function Lu(e, t) {
  return e.ranges.length == t.ranges.length && e.ranges.filter((e, n) => e.empty != t.ranges[n].empty).length === 0
}
function Ru(e, t) {
  return e.length ? t.length ? e.concat(t) : e : t
}
var zu = [], Bu = 200
function Vu(e, t) {
  if (e.length) {
    let n = e[e.length - 1], r = n.selectionsAfter.slice(Math.max(0, n.selectionsAfter.length - Bu))
    return r.length && r[r.length - 1].eq(t) ? e : (r.push(t), Fu(e, e.length - 1, 1e9, n.setSelAfter(r)))
  }
  return [Pu.selection([t])]
}
function Hu(e) {
  let t = e[e.length - 1], n = e.slice()
  return n[e.length - 1] = t.setSelAfter(t.selectionsAfter.slice(0, t.selectionsAfter.length - 1)), n
}
function Uu(e, t) {
  if (!e.length) return e
  let n = e.length, r = zu
  for (; n;) {
    let i = Wu(e[n - 1], t, r)
    if (i.changes && !i.changes.empty || i.effects.length) {
      let t = e.slice(0, n)
      return t[n - 1] = i, t
    }
    t = i.mapped, n--, r = i.selectionsAfter
  }
  return r.length ? [Pu.selection(r)] : zu
}
function Wu(e, t, n) {
  let r = Ru(e.selectionsAfter.length ? e.selectionsAfter.map((e) => e.map(t)) : zu, n)
  if (!e.changes) return Pu.selection(r)
  let i = e.changes.map(t), a = t.mapDesc(e.changes, !0), o = e.mapped ? e.mapped.composeDesc(a) : a
  return new Pu(i, P.mapEffects(e.effects, t), o, e.startSelection.map(a), r)
}
var Gu = /^(input\.type|delete)($|\.)/,
  Ku = class e {
    constructor(e, t, n = 0, r = void 0) {
      this.done = e, this.undone = t, this.prevTime = n, this.prevUserEvent = r
    }
    isolate() {
      return this.prevTime ? new e(this.done, this.undone) : this
    }
    addChanges(t, n, r, i, a) {
      let o = this.done, s = o[o.length - 1]
      return o = s && s.changes && !s.changes.empty && t.changes && (!r || Gu.test(r)) &&
          (!s.selectionsAfter.length && n - this.prevTime < i.newGroupDelay && i.joinToEvent(a, Iu(s.changes, t.changes)) || r == `input.type.compose`)
        ? Fu(
          o,
          o.length - 1,
          i.minDepth,
          new Pu(t.changes.compose(s.changes), Ru(P.mapEffects(t.effects, s.changes), s.effects), s.mapped, s.startSelection, zu),
        )
        : Fu(o, o.length, i.minDepth, t),
        new e(o, zu, n, r)
    }
    addSelection(t, n, r, i) {
      let a = this.done.length ? this.done[this.done.length - 1].selectionsAfter : zu
      return a.length > 0 && n - this.prevTime < i && r == this.prevUserEvent && r && /^select($|\.)/.test(r) && Lu(a[a.length - 1], t)
        ? this
        : new e(Vu(this.done, t), this.undone, n, r)
    }
    addMapping(t) {
      return new e(Uu(this.done, t), Uu(this.undone, t), this.prevTime, this.prevUserEvent)
    }
    pop(e, t, n) {
      let r = e == 0 ? this.done : this.undone
      if (r.length == 0) return null
      let i = r[r.length - 1], a = i.selectionsAfter[0] || (i.startSelection ? i.startSelection.map(i.changes.invertedDesc, 1) : t.selection)
      if (n && i.selectionsAfter.length) {
        return t.update({
          selection: i.selectionsAfter[i.selectionsAfter.length - 1],
          annotations: Cu.of({ side: e, rest: Hu(r), selection: a }),
          userEvent: e == 0 ? `select.undo` : `select.redo`,
          scrollIntoView: !0,
        })
      }
      if (i.changes) {
        let n = r.length == 1 ? zu : r.slice(0, r.length - 1)
        return i.mapped && (n = Uu(n, i.mapped)),
          t.update({
            changes: i.changes,
            selection: i.startSelection,
            effects: i.effects,
            annotations: Cu.of({ side: e, rest: n, selection: a }),
            filter: !1,
            userEvent: e == 0 ? `undo` : `redo`,
            scrollIntoView: !0,
          })
      }
      return null
    }
  }
Ku.empty = new Ku(zu, zu)
var qu = [
  { key: `Mod-z`, run: Au, preventDefault: !0 },
  { key: `Mod-y`, mac: `Mod-Shift-z`, run: ju, preventDefault: !0 },
  { linux: `Ctrl-Shift-z`, run: ju, preventDefault: !0 },
  { key: `Mod-u`, run: Mu, preventDefault: !0 },
  { key: `Alt-u`, mac: `Mod-Shift-u`, run: Nu, preventDefault: !0 },
]
function Ju(e, t) {
  return A.create(e.ranges.map(t), e.mainIndex)
}
function Yu(e, t) {
  return e.update({ selection: t, scrollIntoView: !0, userEvent: `select` })
}
function Xu({ state: e, dispatch: t }, n) {
  let r = Ju(e.selection, n)
  return !r.eq(e.selection, !0) && (t(Yu(e, r)), !0)
}
function Zu(e, t) {
  return A.cursor(t ? e.to : e.from)
}
function Qu(e, t) {
  return Xu(e, (n) => n.empty ? e.moveByChar(n, t) : Zu(n, t))
}
function $(e) {
  return e.textDirectionAt(e.state.selection.main.head) == U.LTR
}
var $u = (e) => Qu(e, !$(e)), ed = (e) => Qu(e, $(e))
function td(e, t) {
  return Xu(e, (n) => n.empty ? e.moveByGroup(n, t) : Zu(n, t))
}
var nd = (e) => td(e, !$(e)), rd = (e) => td(e, $(e))
typeof Intl < `u` && Intl.Segmenter
function id(e, t, n) {
  if (t.type.prop(n)) return !0
  let r = t.to - t.from
  return r && (r > 2 || /[^\s,.;:]/.test(e.sliceDoc(t.from, t.to))) || t.firstChild
}
function ad(e, t, n) {
  let r = qc(e).resolveInner(t.head), i = n ? J.closedBy : J.openedBy
  for (let a = t.head;;) {
    let t = n ? r.childAfter(a) : r.childBefore(a)
    if (!t) break
    id(e, t, i) ? r = t : a = n ? t.to : t.from
  }
  let a = r.type.prop(i), o, s
  return s = a && (o = n ? Ul(e, r.from, 1) : Ul(e, r.to, -1)) && o.matched ? n ? o.end.to : o.end.from : n ? r.to : r.from, A.cursor(s, n ? -1 : 1)
}
var od = (e) => Xu(e, (t) => ad(e.state, t, !$(e))), sd = (e) => Xu(e, (t) => ad(e.state, t, $(e)))
function cd(e, t) {
  return Xu(e, (n) => {
    if (!n.empty) return Zu(n, t)
    let r = e.moveVertically(n, t)
    return r.head == n.head ? e.moveToLineBoundary(n, t) : r
  })
}
var ld = (e) => cd(e, !1), ud = (e) => cd(e, !0)
function dd(e) {
  let t = e.scrollDOM.clientHeight < e.scrollDOM.scrollHeight - 2, n = 0, r = 0, i
  if (t) {
    for (let t of e.state.facet(q.scrollMargins)) {
      let i = t(e)
      i?.top && (n = Math.max(i?.top, n)), i?.bottom && (r = Math.max(i?.bottom, r))
    }
    i = e.scrollDOM.clientHeight - n - r
  } else i = (e.dom.ownerDocument.defaultView || window).innerHeight
  return { marginTop: n, marginBottom: r, selfScroll: t, height: Math.max(e.defaultLineHeight, i - 5) }
}
function fd(e, t) {
  let n = dd(e), { state: r } = e, i = Ju(r.selection, (r) => r.empty ? e.moveVertically(r, t, n.height) : Zu(r, t))
  if (i.eq(r.selection)) return !1
  let a
  if (n.selfScroll) {
    let t = e.coordsAtPos(r.selection.main.head), o = e.scrollDOM.getBoundingClientRect(), s = o.top + n.marginTop, c = o.bottom - n.marginBottom
    t && t.top > s && t.bottom < c && (a = q.scrollIntoView(i.main.head, { y: `start`, yMargin: t.top - s }))
  }
  return e.dispatch(Yu(r, i), { effects: a }), !0
}
var pd = (e) => fd(e, !1), md = (e) => fd(e, !0)
function hd(e, t, n) {
  let r = e.lineBlockAt(t.head), i = e.moveToLineBoundary(t, n)
  if (i.head == t.head && i.head != (n ? r.to : r.from) && (i = e.moveToLineBoundary(t, n, !1)), !n && i.head == r.from && r.length) {
    let n = /^\s*/.exec(e.state.sliceDoc(r.from, Math.min(r.from + 100, r.to)))[0].length
    n && t.head != r.from + n && (i = A.cursor(r.from + n))
  }
  return i
}
var gd = (e) => Xu(e, (t) => hd(e, t, !0)),
  _d = (e) => Xu(e, (t) => hd(e, t, !1)),
  vd = (e) => Xu(e, (t) => hd(e, t, !$(e))),
  yd = (e) => Xu(e, (t) => hd(e, t, $(e))),
  bd = (e) => Xu(e, (t) => e.moveToLineBoundary(t, !1, !1)),
  xd = (e) => Xu(e, (t) => e.moveToLineBoundary(t, !0, !1))
function Sd(e, t, n) {
  let r = !1,
    i = Ju(e.selection, (t) => {
      let i = Ul(e, t.head, -1) || Ul(e, t.head, 1) || t.head > 0 && Ul(e, t.head - 1, 1) || t.head < e.doc.length && Ul(e, t.head + 1, -1)
      if (!i || !i.end) return t
      r = !0
      let a = i.start.from == t.head ? i.end.to : i.end.from
      return n ? A.range(t.anchor, a) : A.cursor(a)
    })
  return r ? (t(Yu(e, i)), !0) : !1
}
var Cd = ({ state: e, dispatch: t }) => Sd(e, t, !1)
function wd(e, t, n) {
  let r = Ju(e.state.selection, (e) => {
    e.undirectional && e.head >= e.anchor != t && (e = A.range(e.head, e.anchor))
    let r = n(e)
    return A.range(e.anchor, r.head, r.goalColumn, r.bidiLevel || void 0, r.assoc)
  })
  return !r.eq(e.state.selection) && (e.dispatch(Yu(e.state, r)), !0)
}
function Td(e, t) {
  return wd(e, t, (n) => e.moveByChar(n, t))
}
var Ed = (e) => Td(e, !$(e)), Dd = (e) => Td(e, $(e))
function Od(e, t) {
  return wd(e, t, (n) => e.moveByGroup(n, t))
}
var kd = (e) => Od(e, !$(e)),
  Ad = (e) => Od(e, $(e)),
  jd = (e) => {
    let t = !$(e)
    return wd(e, t, (n) => ad(e.state, n, t))
  },
  Md = (e) => {
    let t = $(e)
    return wd(e, t, (n) => ad(e.state, n, t))
  }
function Nd(e, t) {
  return wd(e, t, (n) => e.moveVertically(n, t))
}
var Pd = (e) => Nd(e, !1), Fd = (e) => Nd(e, !0)
function Id(e, t) {
  return wd(e, t, (n) => e.moveVertically(n, t, dd(e).height))
}
var Ld = (e) => Id(e, !1),
  Rd = (e) => Id(e, !0),
  zd = (e) => wd(e, !0, (t) => hd(e, t, !0)),
  Bd = (e) => wd(e, !1, (t) => hd(e, t, !1)),
  Vd = (e) => {
    let t = !$(e)
    return wd(e, t, (n) => hd(e, n, t))
  },
  Hd = (e) => {
    let t = $(e)
    return wd(e, t, (n) => hd(e, n, t))
  },
  Ud = (e) => wd(e, !1, (t) => A.cursor(e.lineBlockAt(t.head).from)),
  Wd = (e) => wd(e, !0, (t) => A.cursor(e.lineBlockAt(t.head).to)),
  Gd = ({ state: e, dispatch: t }) => (t(Yu(e, { anchor: 0 })), !0),
  Kd = ({ state: e, dispatch: t }) => (t(Yu(e, { anchor: e.doc.length })), !0),
  qd = ({ state: e, dispatch: t }) => (t(Yu(e, { anchor: e.selection.main.anchor, head: 0 })), !0),
  Jd = ({ state: e, dispatch: t }) => (t(Yu(e, { anchor: e.selection.main.anchor, head: e.doc.length })), !0),
  Yd = ({ state: e, dispatch: t }) => (t(e.update({ selection: { anchor: 0, head: e.doc.length }, userEvent: `select` })), !0),
  Xd = ({ state: e, dispatch: t }) => {
    let n = gf(e).map(({ from: t, to: n }) => A.undirectionalRange(t, Math.min(n + 1, e.doc.length)))
    return t(e.update({ selection: A.create(n), userEvent: `select` })), !0
  },
  Zd = ({ state: e, dispatch: t }) => {
    let n = Ju(e.selection, (t) => {
      let n = qc(e), r = n.resolveStack(t.from, 1)
      if (t.empty) {
        let e = n.resolveStack(t.from, -1)
        e.node.from >= r.node.from && e.node.to <= r.node.to && (r = e)
      }
      for (let e = r; e; e = e.next) {
        let { node: n } = e
        if ((n.from < t.from && n.to >= t.to || n.to > t.to && n.from <= t.from) && e.next) return A.undirectionalRange(n.from, n.to)
      }
      return t
    })
    return !n.eq(e.selection) && (t(Yu(e, n)), !0)
  }
function Qd(e, t) {
  let { state: n } = e, r = n.selection, i = n.selection.ranges.slice()
  for (let r of n.selection.ranges) {
    let a = n.doc.lineAt(r.head)
    if (t ? a.to < e.state.doc.length : a.from > 0) {
      for (let n = r;;) {
        let r = e.moveVertically(n, t)
        if (r.head < a.from || r.head > a.to) {
          i.some((e) => e.head == r.head) || i.push(r)
          break
        }
        if (r.head == n.head) break
        n = r
      }
    }
  }
  return i.length != r.ranges.length && (e.dispatch(Yu(n, A.create(i, i.length - 1))), !0)
}
var $d = (e) => Qd(e, !1),
  ef = (e) => Qd(e, !0),
  tf = ({ state: e, dispatch: t }) => {
    let n = e.selection, r = null
    return n.ranges.length > 1 ? r = A.create([n.main]) : n.main.empty || (r = A.create([A.cursor(n.main.head)])), r ? (t(Yu(e, r)), !0) : !1
  }
function nf(e, t) {
  if (e.state.readOnly) return !1
  let n = `delete.selection`,
    { state: r } = e,
    i = r.changeByRange((r) => {
      let { from: i, to: a } = r
      if (i == a) {
        let o = t(r)
        o < i ? (n = `delete.backward`, o = rf(e, o, !1)) : o > i && (n = `delete.forward`, o = rf(e, o, !0)), i = Math.min(i, o), a = Math.max(a, o)
      } else i = rf(e, i, !1), a = rf(e, a, !0)
      return i == a ? { range: r } : { changes: { from: i, to: a }, range: A.cursor(i, i < r.head ? -1 : 1) }
    })
  return !i.changes.empty &&
    (e.dispatch(r.update(i, { scrollIntoView: !0, userEvent: n, effects: n == `delete.selection` ? q.announce.of(r.phrase(`Selection deleted`)) : void 0 })),
      !0)
}
function rf(e, t, n) {
  if (e instanceof q) {
    for (let r of e.state.facet(q.atomicRanges).map((t) => t(e))) {
      r.between(t, t, (e, r) => {
        e < t && r > t && (t = n ? r : e)
      })
    }
  }
  return t
}
var af = (e, t, n) =>
    nf(e, (r) => {
      let i = r.from, { state: a } = e, o = a.doc.lineAt(i), s, c
      if (n && !t && i > o.from && i < o.from + 200 && !/[^ \t]/.test(s = o.text.slice(0, i - o.from))) {
        if (s[s.length - 1] == `	`) return i - 1
        let e = ht(s, a.tabSize) % ol(a) || ol(a)
        for (let t = 0; t < e && s[s.length - 1 - t] == ` `; t++) i--
        c = i
      } else {c = b(o.text, i - o.from, t, t) + o.from,
          c == i && o.number != (t ? a.doc.lines : 1)
            ? c += t ? 1 : -1
            : !t && /[\ufe00-\ufe0f]/.test(o.text.slice(c - o.from, i - o.from)) && (c = b(o.text, c - o.from, !1, !1) + o.from)}
      return c
    }),
  of = (e) => af(e, !1, !0),
  sf = (e) => af(e, !0, !1),
  cf = (e, t) =>
    nf(e, (n) => {
      let r = n.head, { state: i } = e, a = i.doc.lineAt(r), o = i.charCategorizer(r)
      for (let e = null;;) {
        if (r == (t ? a.to : a.from)) {
          r == n.head && a.number != (t ? i.doc.lines : 1) && (r += t ? 1 : -1)
          break
        }
        let s = b(a.text, r - a.from, t) + a.from, c = a.text.slice(Math.min(r, s) - a.from, Math.max(r, s) - a.from), l = o(c)
        if (e != null && l != e) break
        ;(c != ` ` || r != n.head) && (e = l), r = s
      }
      return r
    }),
  lf = (e) => cf(e, !1),
  uf = (e) => cf(e, !0),
  df = (e) =>
    nf(e, (t) => {
      let n = e.lineBlockAt(t.head).to
      return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1)
    }),
  ff = (e) =>
    nf(e, (t) => {
      let n = e.moveToLineBoundary(t, !1).head
      return t.head > n ? n : Math.max(0, t.head - 1)
    }),
  pf = (e) =>
    nf(e, (t) => {
      let n = e.moveToLineBoundary(t, !0).head
      return t.head < n ? n : Math.min(e.state.doc.length, t.head + 1)
    }),
  mf = ({ state: e, dispatch: t }) => {
    if (e.readOnly) return !1
    let n = e.changeByRange((e) => ({ changes: { from: e.from, to: e.to, insert: p.of([``, ``]) }, range: A.cursor(e.from) }))
    return t(e.update(n, { scrollIntoView: !0, userEvent: `input` })), !0
  },
  hf = ({ state: e, dispatch: t }) => {
    if (e.readOnly) return !1
    let n = e.changeByRange((t) => {
      if (!t.empty || t.from == 0 || t.from == e.doc.length) return { range: t }
      let n = t.from,
        r = e.doc.lineAt(n),
        i = n == r.from ? n - 1 : b(r.text, n - r.from, !1) + r.from,
        a = n == r.to ? n + 1 : b(r.text, n - r.from, !0) + r.from
      return { changes: { from: i, to: a, insert: e.doc.slice(n, a).append(e.doc.slice(i, n)) }, range: A.cursor(a) }
    })
    return !n.changes.empty && (t(e.update(n, { scrollIntoView: !0, userEvent: `move.character` })), !0)
  }
function gf(e) {
  let t = [], n = -1
  for (let r of e.selection.ranges) {
    let i = e.doc.lineAt(r.from), a = e.doc.lineAt(r.to)
    if (!r.empty && r.to == a.from && (a = e.doc.lineAt(r.to - 1)), n >= i.number) {
      let e = t[t.length - 1]
      e.to = a.to, e.ranges.push(r)
    } else t.push({ from: i.from, to: a.to, ranges: [r] })
    n = a.number + 1
  }
  return t
}
function _f(e, t, n) {
  if (e.readOnly) return !1
  let r = [], i = []
  for (let t of gf(e)) {
    if (n ? t.to == e.doc.length : t.from == 0) continue
    let a = e.doc.lineAt(n ? t.to + 1 : t.from - 1), o = a.length + 1
    if (n) {
      r.push({ from: t.to, to: a.to }, { from: t.from, insert: a.text + e.lineBreak })
      for (let n of t.ranges) i.push(A.range(Math.min(e.doc.length, n.anchor + o), Math.min(e.doc.length, n.head + o)))
    } else {
      r.push({ from: a.from, to: t.from }, { from: t.to, insert: e.lineBreak + a.text })
      for (let e of t.ranges) i.push(A.range(e.anchor - o, e.head - o))
    }
  }
  return r.length ? (t(e.update({ changes: r, scrollIntoView: !0, selection: A.create(i, e.selection.mainIndex), userEvent: `move.line` })), !0) : !1
}
var vf = ({ state: e, dispatch: t }) => _f(e, t, !1), yf = ({ state: e, dispatch: t }) => _f(e, t, !0)
function bf(e, t, n) {
  if (e.readOnly) return !1
  let r = []
  for (let t of gf(e)) {
    n ? r.push({ from: t.from, insert: e.doc.slice(t.from, t.to) + e.lineBreak }) : r.push({ from: t.to, insert: e.lineBreak + e.doc.slice(t.from, t.to) })
  }
  let i = e.changes(r)
  return t(e.update({ changes: i, selection: e.selection.map(i, n ? 1 : -1), scrollIntoView: !0, userEvent: `input.copyline` })), !0
}
var xf = ({ state: e, dispatch: t }) => bf(e, t, !1),
  Sf = ({ state: e, dispatch: t }) => bf(e, t, !0),
  Cf = (e) => {
    if (e.state.readOnly) return !1
    let { state: t } = e,
      n = t.changes(gf(t).map(({ from: e, to: n }) => (e > 0 ? e-- : n < t.doc.length && n++, { from: e, to: n }))),
      r = Ju(t.selection, (t) => {
        let n
        if (e.lineWrapping) {
          let r = e.lineBlockAt(t.head), i = e.coordsAtPos(t.head, t.assoc || 1)
          i && (n = r.bottom + e.documentTop - i.bottom + e.defaultLineHeight / 2)
        }
        return e.moveVertically(t, !0, n)
      }).map(n)
    return e.dispatch({ changes: n, selection: r, scrollIntoView: !0, userEvent: `delete.line` }), !0
  }
function wf(e, t) {
  if (/\(\)|\[\]|\{\}/.test(e.sliceDoc(t - 1, t + 1))) return { from: t, to: t }
  let n = qc(e).resolveInner(t), r = n.childBefore(t), i = n.childAfter(t), a
  return r && i && r.to <= t && i.from >= t && (a = r.type.prop(J.closedBy)) && a.indexOf(i.name) > -1 &&
      e.doc.lineAt(r.to).from == e.doc.lineAt(i.from).from && !/\S/.test(e.sliceDoc(r.to, i.from))
    ? { from: r.to, to: i.from }
    : null
}
var Tf = Df(!1), Ef = Df(!0)
function Df(e) {
  return ({ state: t, dispatch: n }) => {
    if (t.readOnly) return !1
    let r = t.changeByRange((n) => {
      let { from: r, to: i } = n, a = t.doc.lineAt(r), o = !e && r == i && wf(t, r)
      e && (r = i = (i <= a.to ? a : t.doc.lineAt(i)).to)
      let s = new ll(t, { simulateBreak: r, simulateDoubleBreak: !!o }), c = cl(s, r)
      for (c ??= ht(/^\s*/.exec(t.doc.lineAt(r).text)[0], t.tabSize); i < a.to && /\s/.test(a.text[i - a.from]);) i++
      o ? { from: r, to: i } = o : r > a.from && r < a.from + 100 && !/\S/.test(a.text.slice(0, r)) && (r = a.from)
      let l = [``, sl(t, c)]
      return o && l.push(sl(t, s.lineIndent(a.from, -1))), { changes: { from: r, to: i, insert: p.of(l) }, range: A.cursor(r + 1 + l[1].length) }
    })
    return n(t.update(r, { scrollIntoView: !0, userEvent: `input` })), !0
  }
}
function Of(e, t) {
  let n = -1
  return e.changeByRange((r) => {
    let i = []
    for (let a = r.from; a <= r.to;) {
      let o = e.doc.lineAt(a)
      o.number > n && (r.empty || r.to > o.from) && (t(o, i, r), n = o.number), a = o.to + 1
    }
    let a = e.changes(i)
    return { changes: i, range: A.range(a.mapPos(r.anchor, 1), a.mapPos(r.head, 1)) }
  })
}
var kf = ({ state: e, dispatch: t }) => {
    if (e.readOnly) return !1
    let n = Object.create(null),
      r = new ll(e, { overrideIndentation: (e) => n[e] ?? -1 }),
      i = Of(e, (t, i, a) => {
        let o = cl(r, t.from)
        if (o == null) return
        ;/\S/.test(t.text) || (o = 0)
        let s = /^\s*/.exec(t.text)[0], c = sl(e, o)
        ;(s != c || a.from < t.from + s.length) && (n[t.from] = o, i.push({ from: t.from, to: t.from + s.length, insert: c }))
      })
    return i.changes.empty || t(e.update(i, { userEvent: `indent` })), !0
  },
  Af = ({ state: e, dispatch: t }) =>
    !e.readOnly && (t(e.update(
      Of(e, (t, n) => {
        n.push({ from: t.from, insert: e.facet(al) })
      }),
      { userEvent: `input.indent` },
    )),
      !0),
  jf = ({ state: e, dispatch: t }) =>
    !e.readOnly && (t(e.update(
      Of(e, (t, n) => {
        let r = /^\s*/.exec(t.text)[0]
        if (!r) return
        let i = ht(r, e.tabSize), a = 0, o = sl(e, Math.max(0, i - ol(e)))
        for (; a < r.length && a < o.length && r.charCodeAt(a) == o.charCodeAt(a);) a++
        n.push({ from: t.from + a, to: t.from + r.length, insert: o.slice(a) })
      }),
      { userEvent: `delete.dedent` },
    )),
      !0),
  Mf = (e) => (e.setTabFocusMode(), !0),
  Nf = [
    { key: `Ctrl-b`, run: $u, shift: Ed, preventDefault: !0 },
    { key: `Ctrl-f`, run: ed, shift: Dd },
    { key: `Ctrl-p`, run: ld, shift: Pd },
    { key: `Ctrl-n`, run: ud, shift: Fd },
    { key: `Ctrl-a`, run: bd, shift: Ud },
    { key: `Ctrl-e`, run: xd, shift: Wd },
    { key: `Ctrl-d`, run: sf },
    { key: `Ctrl-h`, run: of },
    { key: `Ctrl-k`, run: df },
    { key: `Ctrl-Alt-h`, run: lf },
    { key: `Ctrl-o`, run: mf },
    { key: `Ctrl-t`, run: hf },
    { key: `Ctrl-v`, run: md },
  ],
  Pf = [
    { key: `ArrowLeft`, run: $u, shift: Ed, preventDefault: !0 },
    { key: `Mod-ArrowLeft`, mac: `Alt-ArrowLeft`, run: nd, shift: kd, preventDefault: !0 },
    { mac: `Cmd-ArrowLeft`, run: vd, shift: Vd, preventDefault: !0 },
    { key: `ArrowRight`, run: ed, shift: Dd, preventDefault: !0 },
    { key: `Mod-ArrowRight`, mac: `Alt-ArrowRight`, run: rd, shift: Ad, preventDefault: !0 },
    { mac: `Cmd-ArrowRight`, run: yd, shift: Hd, preventDefault: !0 },
    { key: `ArrowUp`, run: ld, shift: Pd, preventDefault: !0 },
    { mac: `Cmd-ArrowUp`, run: Gd, shift: qd },
    { mac: `Ctrl-ArrowUp`, run: pd, shift: Ld },
    { key: `ArrowDown`, run: ud, shift: Fd, preventDefault: !0 },
    { mac: `Cmd-ArrowDown`, run: Kd, shift: Jd },
    { mac: `Ctrl-ArrowDown`, run: md, shift: Rd },
    { key: `PageUp`, run: pd, shift: Ld },
    { key: `PageDown`, run: md, shift: Rd },
    { key: `Home`, run: _d, shift: Bd, preventDefault: !0 },
    { key: `Mod-Home`, run: Gd, shift: qd },
    { key: `End`, run: gd, shift: zd, preventDefault: !0 },
    { key: `Mod-End`, run: Kd, shift: Jd },
    { key: `Enter`, run: Tf, shift: Tf },
    { key: `Mod-a`, run: Yd },
    { key: `Backspace`, run: of, shift: of, preventDefault: !0 },
    { key: `Delete`, run: sf, preventDefault: !0 },
    { key: `Mod-Backspace`, mac: `Alt-Backspace`, run: lf, preventDefault: !0 },
    { key: `Mod-Delete`, mac: `Alt-Delete`, run: uf, preventDefault: !0 },
    { mac: `Mod-Backspace`, run: ff, preventDefault: !0 },
    { mac: `Mod-Delete`, run: pf, preventDefault: !0 },
  ].concat(Nf.map((e) => ({ mac: e.key, run: e.run, shift: e.shift }))),
  Ff = [
    { key: `Alt-ArrowLeft`, mac: `Ctrl-ArrowLeft`, run: od, shift: jd },
    { key: `Alt-ArrowRight`, mac: `Ctrl-ArrowRight`, run: sd, shift: Md },
    { key: `Alt-ArrowUp`, run: vf },
    { key: `Shift-Alt-ArrowUp`, run: xf },
    { key: `Alt-ArrowDown`, run: yf },
    { key: `Shift-Alt-ArrowDown`, run: Sf },
    { key: `Mod-Alt-ArrowUp`, run: $d },
    { key: `Mod-Alt-ArrowDown`, run: ef },
    { key: `Escape`, run: tf },
    { key: `Mod-Enter`, run: Ef },
    { key: `Alt-l`, mac: `Ctrl-l`, run: Xd },
    { key: `Mod-i`, run: Zd, preventDefault: !0 },
    { key: `Mod-[`, run: jf },
    { key: `Mod-]`, run: Af },
    { key: `Mod-Alt-\\`, run: kf },
    { key: `Shift-Mod-k`, run: Cf },
    { key: `Shift-Mod-\\`, run: Cd },
    { key: `Mod-/`, run: fu },
    { key: `Alt-A`, mac: `Ctrl-A`, run: hu },
    { key: `Ctrl-m`, mac: `Shift-Alt-m`, run: Mf },
  ].concat(Pf),
  If = typeof String.prototype.normalize == `function` ? (e) => e.normalize(`NFKD`) : (e) => e,
  Lf = class {
    constructor(e, t, n = 0, r = e.length, i, a) {
      this.test = a,
        this.value = { from: 0, to: 0, precise: !1 },
        this.done = !1,
        this.matches = [],
        this.buffer = ``,
        this.bufferPos = 0,
        this.iter = e.iterRange(n, r),
        this.bufferStart = n,
        this.normalize = i ? (e) => i(If(e)) : If,
        this.query = this.normalize(t)
    }
    peek() {
      if (this.bufferPos == this.buffer.length) {
        if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1
        this.bufferPos = 0, this.buffer = this.iter.value
      }
      return ae(this.buffer, this.bufferPos)
    }
    next() {
      for (; this.matches.length;) this.matches.pop()
      return this.nextOverlapping()
    }
    nextOverlapping() {
      for (;;) {
        let e = this.peek()
        if (e < 0) return this.done = !0, this
        let t = oe(e), n = this.bufferStart + this.bufferPos
        this.bufferPos += se(e)
        let r = this.normalize(t)
        if (r.length) {
          for (let e = 0, i = n, a = !0;; e++) {
            let n = r.charCodeAt(e), o = this.match(n, i, a, this.bufferPos + this.bufferStart, e == r.length - 1)
            if (o) return this.value = o, this
            if (e == r.length - 1) break
            a && e < t.length && t.charCodeAt(e) == n ? i++ : a = !1
          }
        }
      }
    }
    match(e, t, n, r, i) {
      let a = null
      for (let t = 0; t < this.matches.length;) {
        let n = this.matches[t], o = !1
        this.query.charCodeAt(n.index) == e && (n.index == this.query.length - 1 ? a = { from: n.from, to: r, precise: i && n.precise } : (n.index++, o = !0)),
          o ? t++ : this.matches.splice(t, 1)
      }
      return this.query.charCodeAt(0) == e &&
        (this.query.length == 1 ? a = { from: t, to: r, precise: n && i } : this.matches.push({ from: t, index: 1, precise: n })),
        a && this.test && !this.test(a.from, a.to, this.buffer, this.bufferStart) && (a = null),
        a
    }
  }
typeof Symbol < `u` && (Lf.prototype[Symbol.iterator] = function () {
  return this
})
var Rf = { from: -1, to: -1, match: /.*/.exec(``), precise: !0 },
  zf = `gm` + (/x/.unicode == null ? `` : `u`),
  Bf = class {
    constructor(e, t, n, r = 0, i = e.length) {
      if (this.text = e, this.to = i, this.curLine = ``, this.done = !1, this.value = Rf, /\\[sWDnr]|\n|\r|\[\^/.test(t)) return new Uf(e, t, n, r, i)
      this.re = new RegExp(t, zf + (n?.ignoreCase ? `i` : ``)), this.test = n?.test, this.iter = e.iter()
      let a = e.lineAt(r)
      this.curLineStart = a.from, this.matchPos = Gf(e, r), this.getLine(this.curLineStart)
    }
    getLine(e) {
      this.iter.next(e),
        this.iter.lineBreak
          ? this.curLine = ``
          : (this.curLine = this.iter.value,
            this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)),
            this.iter.next())
    }
    nextLine() {
      this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = `` : this.getLine(0)
    }
    next() {
      for (let e = this.matchPos - this.curLineStart;;) {
        this.re.lastIndex = e
        let t = this.matchPos <= this.to && this.re.exec(this.curLine)
        if (t) {
          let n = this.curLineStart + t.index, r = n + t[0].length
          if (
            this.matchPos = Gf(this.text, r + +(n == r)),
              n == this.curLineStart + this.curLine.length && this.nextLine(),
              (n < r || n > this.value.to) && (!this.test || this.test(n, r, t))
          ) return this.value = { from: n, to: r, precise: !0, match: t }, this
          e = this.matchPos - this.curLineStart
        } else if (this.curLineStart + this.curLine.length < this.to) this.nextLine(), e = 0
        else return this.done = !0, this
      }
    }
  },
  Vf = new WeakMap(),
  Hf = class e {
    constructor(e, t) {
      this.from = e, this.text = t
    }
    get to() {
      return this.from + this.text.length
    }
    static get(t, n, r) {
      let i = Vf.get(t)
      if (!i || i.from >= r || i.to <= n) {
        let i = new e(n, t.sliceString(n, r))
        return Vf.set(t, i), i
      }
      if (i.from == n && i.to == r) return i
      let { text: a, from: o } = i
      return o > n && (a = t.sliceString(n, o) + a, o = n), i.to < r && (a += t.sliceString(i.to, r)), Vf.set(t, new e(o, a)), new e(n, a.slice(n - o, r - o))
    }
  },
  Uf = class {
    constructor(e, t, n, r, i) {
      this.text = e,
        this.to = i,
        this.done = !1,
        this.value = Rf,
        this.matchPos = Gf(e, r),
        this.re = new RegExp(t, zf + (n?.ignoreCase ? `i` : ``)),
        this.test = n?.test,
        this.flat = Hf.get(e, r, this.chunkEnd(r + 5e3))
    }
    chunkEnd(e) {
      return e >= this.to ? this.to : this.text.lineAt(e).to
    }
    next() {
      for (;;) {
        let e = this.re.lastIndex = this.matchPos - this.flat.from, t = this.re.exec(this.flat.text)
        if (t && !t[0] && t.index == e && (this.re.lastIndex = e + 1, t = this.re.exec(this.flat.text)), t) {
          let e = this.flat.from + t.index, n = e + t[0].length
          if ((this.flat.to >= this.to || t.index + t[0].length <= this.flat.text.length - 10) && (!this.test || this.test(e, n, t))) {
            return this.value = { from: e, to: n, precise: !0, match: t }, this.matchPos = Gf(this.text, n + +(e == n)), this
          }
        }
        if (this.flat.to == this.to) return this.done = !0, this
        this.flat = Hf.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + this.flat.text.length * 2))
      }
    }
  }
typeof Symbol < `u` && (Bf.prototype[Symbol.iterator] = Uf.prototype[Symbol.iterator] = function () {
  return this
})
function Wf(e) {
  try {
    return new RegExp(e, zf), !0
  } catch {
    return !1
  }
}
function Gf(e, t) {
  if (t >= e.length) return t
  let n = e.lineAt(t), r
  for (; t < n.to && (r = n.text.charCodeAt(t - n.from)) >= 56320 && r < 57344;) t++
  return t
}
var Kf = (e) => {
    let t = as(e, `cm-goto-line`)
    if (t) {
      let e = t.dom.querySelector(`input[type=text]`)
      return e && e.select(), !0
    }
    let { state: n } = e,
      r = String(n.doc.lineAt(e.state.selection.main.head).number),
      { close: i, result: a } = is(e, {
        class: `cm-goto-line`,
        label: n.phrase(`Go to line`),
        input: { type: `text`, name: `line`, value: r },
        focus: !0,
        submitLabel: n.phrase(`go`),
      })
    return a.then((t) => {
      let r = t && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(t.elements.line.value)
      if (!r) {
        e.dispatch({ effects: i })
        return
      }
      let a = n.doc.lineAt(n.selection.main.head), [, o, s, c, l] = r, u = c ? +c.slice(1) : 0, d = s ? +s : a.number
      if (s && l) {
        let e = d / 100
        o && (e = e * (o == `-` ? -1 : 1) + a.number / n.doc.lines), d = Math.round(n.doc.lines * e)
      } else s && o && (d = d * (o == `-` ? -1 : 1) + a.number)
      let f = n.doc.line(Math.max(1, Math.min(n.doc.lines, d))), p = A.cursor(f.from + Math.max(0, Math.min(u, f.length)))
      e.dispatch({ effects: [i, q.scrollIntoView(p.from, { y: `center` })], selection: p })
    }),
      !0
  },
  qf = { highlightWordAroundCursor: !1, minSelectionLength: 1, maxMatches: 100, wholeWords: !1 },
  Jf = j.define({
    combine(e) {
      return Xe(e, qf, { highlightWordAroundCursor: (e, t) => e || t, minSelectionLength: Math.min, maxMatches: Math.min })
    },
  })
function Yf(e) {
  let t = [tp, ep]
  return e && t.push(Jf.of(e)), t
}
var Xf = V.mark({ class: `cm-selectionMatch` }), Zf = V.mark({ class: `cm-selectionMatch cm-selectionMatch-main` })
function Qf(e, t, n, r) {
  return (n == 0 || e(t.sliceDoc(n - 1, n)) != I.Word) && (r == t.doc.length || e(t.sliceDoc(r, r + 1)) != I.Word)
}
function $f(e, t, n, r) {
  return e(t.sliceDoc(n, n + 1)) == I.Word && e(t.sliceDoc(r - 1, r)) == I.Word
}
var ep = xr.fromClass(
    class {
      constructor(e) {
        this.decorations = this.getDeco(e)
      }
      update(e) {
        ;(e.selectionSet || e.docChanged || e.viewportChanged) && (this.decorations = this.getDeco(e.view))
      }
      getDeco(e) {
        let t = e.state.facet(Jf), { state: n } = e, r = n.selection
        if (r.ranges.length > 1) return V.none
        let i = r.main, a, o = null
        if (i.empty) {
          if (!t.highlightWordAroundCursor) return V.none
          let e = n.wordAt(i.head)
          if (!e) return V.none
          o = n.charCategorizer(i.head), a = n.sliceDoc(e.from, e.to)
        } else {
          let e = i.to - i.from
          if (e < t.minSelectionLength || e > 200) return V.none
          if (t.wholeWords) {
            if (a = n.sliceDoc(i.from, i.to), o = n.charCategorizer(i.head), !(Qf(o, n, i.from, i.to) && $f(o, n, i.from, i.to))) {
              return V.none
            }
          } else if (a = n.sliceDoc(i.from, i.to), !a) return V.none
        }
        let s = []
        for (let r of e.visibleRanges) {
          let e = new Lf(n.doc, a, r.from, r.to)
          for (; !e.next().done;) {
            let { from: r, to: a } = e.value
            if (
              (!o || Qf(o, n, r, a)) &&
              (i.empty && r <= i.from && a >= i.to ? s.push(Zf.range(r, a)) : (r >= i.to || a <= i.from) && s.push(Xf.range(r, a)), s.length > t.maxMatches)
            ) return V.none
          }
        }
        return V.set(s)
      }
    },
    { decorations: (e) => e.decorations },
  ),
  tp = q.baseTheme({ ".cm-selectionMatch": { backgroundColor: `#99ff7780` }, ".cm-searchMatch .cm-selectionMatch": { backgroundColor: `transparent` } }),
  np = ({ state: e, dispatch: t }) => {
    let { selection: n } = e, r = A.create(n.ranges.map((t) => e.wordAt(t.head) || A.cursor(t.head)), n.mainIndex)
    return !r.eq(n) && (t(e.update({ selection: r })), !0)
  }
function rp(e, t) {
  let { main: n, ranges: r } = e.selection, i = e.wordAt(n.head), a = i && i.from == n.from && i.to == n.to
  for (let n = !1, i = new Lf(e.doc, t, r[r.length - 1].to);;) {
    if (i.next(), i.done) {
      if (n) return null
      i = new Lf(e.doc, t, 0, Math.max(0, r[r.length - 1].from - 1)), n = !0
    } else {
      if (n && r.some((e) => e.from == i.value.from)) continue
      if (a) {
        let t = e.wordAt(i.value.from)
        if (!t || t.from != i.value.from || t.to != i.value.to) continue
      }
      return i.value
    }
  }
}
var ip = ({ state: e, dispatch: t }) => {
    let { ranges: n } = e.selection
    if (n.some((e) => e.from === e.to)) return np({ state: e, dispatch: t })
    let r = e.sliceDoc(n[0].from, n[0].to)
    if (e.selection.ranges.some((t) => e.sliceDoc(t.from, t.to) != r)) return !1
    let i = rp(e, r)
    return i ? (t(e.update({ selection: e.selection.addRange(A.range(i.from, i.to), !1), effects: q.scrollIntoView(i.to) })), !0) : !1
  },
  ap = j.define({
    combine(e) {
      return Xe(e, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: (e) => new zp(e),
        scrollToMatch: (e) => q.scrollIntoView(e),
      })
    },
  }),
  op = class {
    constructor(e) {
      this.search = e.search,
        this.caseSensitive = !!e.caseSensitive,
        this.literal = !!e.literal,
        this.regexp = !!e.regexp,
        this.replace = e.replace || ``,
        this.valid = !!this.search && (!this.regexp || Wf(this.search)),
        this.unquoted = this.unquote(this.search),
        this.wholeWord = !!e.wholeWord,
        this.test = e.test
    }
    unquote(e) {
      return this.literal ? e : e.replace(/\\([nrt\\])/g, (e, t) =>
        t == `n`
          ? `
`
          : t == `r`
          ? `\r`
          : t == `t`
          ? `	`
          : `\\`)
    }
    eq(e) {
      return this.search == e.search && this.replace == e.replace && this.caseSensitive == e.caseSensitive && this.regexp == e.regexp &&
        this.wholeWord == e.wholeWord && this.test == e.test
    }
    create() {
      return this.regexp ? new _p(this) : new dp(this)
    }
    getCursor(e, t = 0, n) {
      let r = e.doc ? e : L.create({ doc: e })
      return n ??= r.doc.length, this.regexp ? pp(this, r, t, n) : lp(this, r, t, n)
    }
  },
  sp = class {
    constructor(e) {
      this.spec = e
    }
  }
function cp(e, t, n) {
  return (r, i, a, o) => n && !n(r, i, a, o) ? !1 : e(r >= o && i <= o + a.length ? a.slice(r - o, i - o) : t.doc.sliceString(r, i), t, r, i)
}
function lp(e, t, n, r) {
  let i
  return e.wholeWord && (i = up(t.doc, t.charCategorizer(t.selection.main.head))),
    e.test && (i = cp(e.test, t, i)),
    new Lf(t.doc, e.unquoted, n, r, e.caseSensitive ? void 0 : (e) => e.toLowerCase(), i)
}
function up(e, t) {
  return (
    n,
    r,
    i,
    a,
  ) => ((a > n || a + i.length < r) && (a = Math.max(0, n - 2), i = e.sliceString(a, Math.min(e.length, r + 2))),
    (t(mp(i, n - a)) != I.Word || t(hp(i, n - a)) != I.Word) && (t(hp(i, r - a)) != I.Word || t(mp(i, r - a)) != I.Word))
}
var dp = class extends sp {
  constructor(e) {
    super(e)
  }
  nextMatch(e, t, n) {
    let r = lp(this.spec, e, n, e.doc.length).nextOverlapping()
    if (r.done) {
      let n = Math.min(e.doc.length, t + this.spec.unquoted.length)
      r = lp(this.spec, e, 0, n).nextOverlapping()
    }
    return r.done || r.value.from == t && r.value.to == n ? null : r.value
  }
  prevMatchInRange(e, t, n) {
    for (let r = n;;) {
      let n = Math.max(t, r - 1e4 - this.spec.unquoted.length), i = lp(this.spec, e, n, r), a = null
      for (; !i.nextOverlapping().done;) a = i.value
      if (a) return a
      if (n == t) return null
      r -= 1e4
    }
  }
  prevMatch(e, t, n) {
    let r = this.prevMatchInRange(e, 0, t)
    return r ||= this.prevMatchInRange(e, Math.max(0, n - this.spec.unquoted.length), e.doc.length), r && (r.from != t || r.to != n) ? r : null
  }
  getReplacement(e) {
    return this.spec.unquote(this.spec.replace)
  }
  matchAll(e, t) {
    let n = lp(this.spec, e, 0, e.doc.length), r = []
    for (; !n.next().done;) {
      if (r.length >= t) return null
      r.push(n.value)
    }
    return r
  }
  highlight(e, t, n, r) {
    let i = lp(this.spec, e, Math.max(0, t - this.spec.unquoted.length), Math.min(n + this.spec.unquoted.length, e.doc.length))
    for (; !i.next().done;) r(i.value.from, i.value.to)
  }
}
function fp(e, t, n) {
  return (r, i, a) => (!n || n(r, i, a)) && e(a[0], t, r, i)
}
function pp(e, t, n, r) {
  let i
  return e.wholeWord && (i = gp(t.charCategorizer(t.selection.main.head))),
    e.test && (i = fp(e.test, t, i)),
    new Bf(t.doc, e.search, { ignoreCase: !e.caseSensitive, test: i }, n, r)
}
function mp(e, t) {
  return e.slice(b(e, t, !1), t)
}
function hp(e, t) {
  return e.slice(t, b(e, t))
}
function gp(e) {
  return (t, n, r) =>
    !r[0].length ||
    (e(mp(r.input, r.index)) != I.Word || e(hp(r.input, r.index)) != I.Word) &&
      (e(hp(r.input, r.index + r[0].length)) != I.Word || e(mp(r.input, r.index + r[0].length)) != I.Word)
}
var _p = class extends sp {
    nextMatch(e, t, n) {
      let r = pp(this.spec, e, n, e.doc.length).next()
      return r.done && (r = pp(this.spec, e, 0, t).next()), r.done ? null : r.value
    }
    prevMatchInRange(e, t, n) {
      for (let r = 1;; r++) {
        let i = Math.max(t, n - r * 1e4), a = pp(this.spec, e, i, n), o = null
        for (; !a.next().done;) o = a.value
        if (o && (i == t || o.from > i + 10)) return o
        if (i == t) return null
      }
    }
    prevMatch(e, t, n) {
      return this.prevMatchInRange(e, 0, t) || this.prevMatchInRange(e, n, e.doc.length)
    }
    getReplacement(e) {
      return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, (t, n) => {
        if (n == `&`) return e.match[0]
        if (n == `$`) return `$`
        for (let t = n.length; t > 0; t--) {
          let r = +n.slice(0, t)
          if (r > 0 && r < e.match.length) return e.match[r] + n.slice(t)
        }
        return t
      })
    }
    matchAll(e, t) {
      let n = pp(this.spec, e, 0, e.doc.length), r = []
      for (; !n.next().done;) {
        if (r.length >= t) return null
        r.push(n.value)
      }
      return r
    }
    highlight(e, t, n, r) {
      let i = pp(this.spec, e, Math.max(0, t - 250), Math.min(n + 250, e.doc.length))
      for (; !i.next().done;) r(i.value.from, i.value.to)
    }
  },
  vp = P.define(),
  yp = P.define(),
  bp = ye.define({
    create(e) {
      return new xp(Np(e).create(), null)
    },
    update(e, t) {
      for (let n of t.effects) n.is(vp) ? e = new xp(n.value.create(), e.panel) : n.is(yp) && (e = new xp(e.query, n.value ? Mp : null))
      return e
    },
    provide: (e) => rs.from(e, (e) => e.panel),
  }),
  xp = class {
    constructor(e, t) {
      this.query = e, this.panel = t
    }
  },
  Sp = V.mark({ class: `cm-searchMatch` }),
  Cp = V.mark({ class: `cm-searchMatch cm-searchMatch-selected` }),
  wp = xr.fromClass(
    class {
      constructor(e) {
        this.view = e, this.decorations = this.highlight(e.state.field(bp))
      }
      update(e) {
        let t = e.state.field(bp)
        ;(t != e.startState.field(bp) || e.docChanged || e.selectionSet || e.viewportChanged) && (this.decorations = this.highlight(t))
      }
      highlight({ query: e, panel: t }) {
        if (!t || !e.spec.valid) return V.none
        let { view: n } = this, r = new it()
        for (let t = 0, i = n.visibleRanges, a = i.length; t < a; t++) {
          let { from: o, to: s } = i[t]
          for (; t < a - 1 && s > i[t + 1].from - 500;) s = i[++t].to
          e.highlight(n.state, o, s, (e, t) => {
            let i = n.state.selection.ranges.some((n) => n.from == e && n.to == t)
            r.add(e, t, i ? Cp : Sp)
          })
        }
        return r.finish()
      }
    },
    { decorations: (e) => e.decorations },
  )
function Tp(e) {
  return (t) => {
    let n = t.state.field(bp, !1)
    return n && n.query.spec.valid ? e(t, n) : Ip(t)
  }
}
var Ep = Tp((e, { query: t }) => {
    let { to: n } = e.state.selection.main, r = t.nextMatch(e.state, n, n)
    if (!r) return !1
    let i = A.single(r.from, r.to), a = e.state.facet(ap)
    return e.dispatch({ selection: i, effects: [Up(e, r), a.scrollToMatch(i.main, e)], userEvent: `select.search` }), Fp(e), !0
  }),
  Dp = Tp((e, { query: t }) => {
    let { state: n } = e, { from: r } = n.selection.main, i = t.prevMatch(n, r, r)
    if (!i) return !1
    let a = A.single(i.from, i.to), o = e.state.facet(ap)
    return e.dispatch({ selection: a, effects: [Up(e, i), o.scrollToMatch(a.main, e)], userEvent: `select.search` }), Fp(e), !0
  }),
  Op = Tp((e, { query: t }) => {
    let n = t.matchAll(e.state, 1e3)
    return !n || !n.length ? !1 : (e.dispatch({ selection: A.create(n.map((e) => A.range(e.from, e.to))), userEvent: `select.search.matches` }), !0)
  }),
  kp = ({ state: e, dispatch: t }) => {
    let n = e.selection
    if (n.ranges.length > 1 || n.main.empty) return !1
    let { from: r, to: i } = n.main, a = [], o = 0
    for (let t = new Lf(e.doc, e.sliceDoc(r, i)); !t.next().done;) {
      if (a.length > 1e3) return !1
      t.value.from == r && (o = a.length), a.push(A.range(t.value.from, t.value.to))
    }
    return t(e.update({ selection: A.create(a, o), userEvent: `select.search.matches` })), !0
  },
  Ap = Tp((e, { query: t }) => {
    let { state: n } = e, { from: r, to: i } = n.selection.main
    if (n.readOnly) return !1
    let a = t.nextMatch(n, r, r)
    if (!a) return !1
    let o = a, s = [], c, l, u = []
    o.precise
      ? o.from == r && o.to == i &&
        (l = n.toText(t.getReplacement(o)),
          s.push({ from: o.from, to: o.to, insert: l }),
          o = t.nextMatch(n, o.from, o.to),
          u.push(q.announce.of(n.phrase(`replaced match on line $`, n.doc.lineAt(r).number) + `.`)))
      : o = t.nextMatch(n, o.from, o.to)
    let d = e.state.changes(s)
    return o && (c = A.single(o.from, o.to).map(d), u.push(Up(e, o)), u.push(n.facet(ap).scrollToMatch(c.main, e))),
      e.dispatch({ changes: d, selection: c, effects: u, userEvent: `input.replace` }),
      !0
  }),
  jp = Tp((e, { query: t }) => {
    if (e.state.readOnly) return !1
    let n = []
    for (let r of t.matchAll(e.state, 1e9)) {
      let { from: e, to: i, precise: a } = r
      a && n.push({ from: e, to: i, insert: t.getReplacement(r) })
    }
    if (!n.length) return !1
    let r = e.state.phrase(`replaced $ matches`, n.length) + `.`
    return e.dispatch({ changes: n, effects: q.announce.of(r), userEvent: `input.replace.all` }), !0
  })
function Mp(e) {
  return e.state.facet(ap).createPanel(e)
}
function Np(e, t) {
  let n = e.selection.main, r = n.empty || n.to > n.from + 100 ? `` : e.sliceDoc(n.from, n.to)
  if (t && !r) return t
  let i = e.facet(ap)
  return new op({
    search: t?.literal ?? i.literal ? r : r.replace(/\n/g, `\\n`),
    caseSensitive: t?.caseSensitive ?? i.caseSensitive,
    literal: t?.literal ?? i.literal,
    regexp: t?.regexp ?? i.regexp,
    wholeWord: t?.wholeWord ?? i.wholeWord,
  })
}
function Pp(e) {
  let t = $o(e, Mp)
  return t && t.dom.querySelector(`[main-field]`)
}
function Fp(e) {
  let t = Pp(e)
  t && t == e.root.activeElement && t.select()
}
var Ip = (e) => {
    let t = e.state.field(bp, !1)
    if (t && t.panel) {
      let n = Pp(e)
      if (n && n != e.root.activeElement) {
        let r = Np(e.state, t.query.spec)
        r.valid && e.dispatch({ effects: vp.of(r) }), n.focus(), n.select()
      }
    } else e.dispatch({ effects: [yp.of(!0), t ? vp.of(Np(e.state, t.query.spec)) : P.appendConfig.of(Gp)] })
    return !0
  },
  Lp = (e) => {
    let t = e.state.field(bp, !1)
    if (!t || !t.panel) return !1
    let n = $o(e, Mp)
    return n && n.dom.contains(e.root.activeElement) && e.focus(), e.dispatch({ effects: yp.of(!1) }), !0
  },
  Rp = [
    { key: `Mod-f`, run: Ip, scope: `editor search-panel` },
    { key: `F3`, run: Ep, shift: Dp, scope: `editor search-panel`, preventDefault: !0 },
    { key: `Mod-g`, run: Ep, shift: Dp, scope: `editor search-panel`, preventDefault: !0 },
    { key: `Escape`, run: Lp, scope: `editor search-panel` },
    { key: `Mod-Shift-l`, run: kp },
    { key: `Mod-Alt-g`, run: Kf },
    { key: `Mod-d`, run: ip, preventDefault: !0 },
  ],
  zp = class {
    constructor(e) {
      this.view = e
      let t = this.query = e.state.field(bp).query.spec
      this.commit = this.commit.bind(this),
        this.searchField = z(`input`, {
          value: t.search,
          placeholder: Bp(e, `Find`),
          "aria-label": Bp(e, `Find`),
          class: `cm-textfield`,
          name: `search`,
          form: ``,
          "main-field": `true`,
          onchange: this.commit,
          onkeyup: this.commit,
        }),
        this.replaceField = z(`input`, {
          value: t.replace,
          placeholder: Bp(e, `Replace`),
          "aria-label": Bp(e, `Replace`),
          class: `cm-textfield`,
          name: `replace`,
          form: ``,
          onchange: this.commit,
          onkeyup: this.commit,
        }),
        this.caseField = z(`input`, { type: `checkbox`, name: `case`, form: ``, checked: t.caseSensitive, onchange: this.commit }),
        this.reField = z(`input`, { type: `checkbox`, name: `re`, form: ``, checked: t.regexp, onchange: this.commit }),
        this.wordField = z(`input`, { type: `checkbox`, name: `word`, form: ``, checked: t.wholeWord, onchange: this.commit })
      function n(e, t, n) {
        return z(`button`, { class: `cm-button`, name: e, onclick: t, type: `button` }, n)
      }
      this.dom = z(`div`, { onkeydown: (e) => this.keydown(e), class: `cm-search` }, [
        this.searchField,
        n(`next`, () => Ep(e), [Bp(e, `next`)]),
        n(`prev`, () => Dp(e), [Bp(e, `previous`)]),
        n(`select`, () => Op(e), [Bp(e, `all`)]),
        z(`label`, null, [this.caseField, Bp(e, `match case`)]),
        z(`label`, null, [this.reField, Bp(e, `regexp`)]),
        z(`label`, null, [this.wordField, Bp(e, `by word`)]),
        ...e.state.readOnly
          ? []
          : [z(`br`), this.replaceField, n(`replace`, () => Ap(e), [Bp(e, `replace`)]), n(`replaceAll`, () => jp(e), [Bp(e, `replace all`)])],
        z(`button`, { name: `close`, onclick: () => Lp(e), "aria-label": Bp(e, `close`), type: `button` }, [`×`]),
      ])
    }
    commit() {
      let e = new op({
        search: this.searchField.value,
        caseSensitive: this.caseField.checked,
        regexp: this.reField.checked,
        wholeWord: this.wordField.checked,
        replace: this.replaceField.value,
      })
      e.eq(this.query) || (this.query = e, this.view.dispatch({ effects: vp.of(e) }))
    }
    keydown(e) {
      Vo(this.view, e, `search-panel`)
        ? e.preventDefault()
        : e.keyCode == 13 && e.target == this.searchField
        ? (e.preventDefault(), (e.shiftKey ? Dp : Ep)(this.view))
        : e.keyCode == 13 && e.target == this.replaceField && (e.preventDefault(), Ap(this.view))
    }
    update(e) {
      for (let t of e.transactions) for (let e of t.effects) e.is(vp) && !e.value.eq(this.query) && this.setQuery(e.value)
    }
    setQuery(e) {
      this.query = e,
        this.searchField.value = e.search,
        this.replaceField.value = e.replace,
        this.caseField.checked = e.caseSensitive,
        this.reField.checked = e.regexp,
        this.wordField.checked = e.wholeWord
    }
    mount() {
      this.searchField.select()
    }
    get pos() {
      return 80
    }
    get top() {
      return this.view.state.facet(ap).top
    }
  }
function Bp(e, t) {
  return e.state.phrase(t)
}
var Vp = 30, Hp = /[\s\.,:;?!]/
function Up(e, { from: t, to: n }) {
  let r = e.state.doc.lineAt(t), i = e.state.doc.lineAt(n).to, a = Math.max(r.from, t - Vp), o = Math.min(i, n + Vp), s = e.state.sliceDoc(a, o)
  if (a != r.from) {
    for (let e = 0; e < Vp; e++) {
      if (!Hp.test(s[e + 1]) && Hp.test(s[e])) {
        s = s.slice(e)
        break
      }
    }
  }
  if (o != i) {
    for (let e = s.length - 1; e > s.length - Vp; e--) {
      if (!Hp.test(s[e - 1]) && Hp.test(s[e])) {
        s = s.slice(0, e)
        break
      }
    }
  }
  return q.announce.of(`${e.state.phrase(`current match`)}. ${s} ${e.state.phrase(`on line`)} ${r.number}.`)
}
var Wp = q.baseTheme({
    ".cm-panel.cm-search": {
      padding: `2px 6px 4px`,
      position: `relative`,
      "& [name=close]": { position: `absolute`, top: `0`, right: `4px`, backgroundColor: `inherit`, border: `none`, font: `inherit`, padding: 0, margin: 0 },
      "& input, & button, & label": { margin: `.2em .6em .2em 0` },
      "& input[type=checkbox]": { marginRight: `.2em` },
      "& label": { fontSize: `80%`, whiteSpace: `pre` },
    },
    "&light .cm-searchMatch": { backgroundColor: `#ffff0054` },
    "&dark .cm-searchMatch": { backgroundColor: `#00ffff8a` },
    "&light .cm-searchMatch-selected": { backgroundColor: `#ff6a0054` },
    "&dark .cm-searchMatch-selected": { backgroundColor: `#ff00ff8a` },
  }),
  Gp = [bp, Se.low(wp), Wp],
  Kp = class e {
    constructor(e, t, n, r, i, a, o, s, c, l = 0, u) {
      this.p = e,
        this.stack = t,
        this.state = n,
        this.reducePos = r,
        this.pos = i,
        this.score = a,
        this.buffer = o,
        this.bufferBase = s,
        this.curContext = c,
        this.lookAhead = l,
        this.parent = u
    }
    toString() {
      return `[${this.stack.filter((e, t) => t % 3 == 0).concat(this.state)}]@${this.pos}${this.score ? `!` + this.score : ``}`
    }
    static start(t, n, r = 0) {
      let i = t.parser.context
      return new e(t, [], n, r, r, 0, [], 0, i ? new qp(i, i.start) : null, 0, null)
    }
    get context() {
      return this.curContext ? this.curContext.context : null
    }
    pushState(e, t) {
      this.stack.push(this.state, t, this.bufferBase + this.buffer.length), this.state = e
    }
    reduce(e) {
      let t = e >> 19, n = e & 65535, { parser: r } = this.p, i = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos), a = r.dynamicPrecedence(n)
      if (a && (this.score += a), t == 0) {
        n < r.minRepeatTerm && this.reducePos < this.pos && (this.reducePos = this.pos),
          this.pushState(r.getGoto(this.state, n, !0), this.reducePos),
          n < r.minRepeatTerm && this.storeNode(n, this.reducePos, this.reducePos, i ? 8 : 4, !0),
          this.reduceContext(n, this.reducePos)
        return
      }
      let o = this.stack.length - (t - 1) * 3 - (e & 262144 ? 6 : 0), s = o ? this.stack[o - 2] : this.p.ranges[0].from
      n < r.minRepeatTerm && s == this.reducePos && this.reducePos < this.pos && (this.reducePos = this.pos)
      let c = this.reducePos - s
      c >= 2e3 && !this.p.parser.nodeSet.types[n]?.isAnonymous &&
        (s == this.p.lastBigReductionStart
          ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = c)
          : this.p.lastBigReductionSize < c && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = s, this.p.lastBigReductionSize = c))
      let l = o ? this.stack[o - 1] : 0, u = this.bufferBase + this.buffer.length - l
      if (n < r.minRepeatTerm || e & 131072) {
        let e = r.stateFlag(this.state, 1) ? this.pos : this.reducePos
        this.storeNode(n, s, e, u + 4, !0)
      }
      if (e & 262144) this.state = this.stack[o]
      else {
        let e = this.stack[o - 3]
        this.state = r.getGoto(e, n, !0)
      }
      for (; this.stack.length > o;) this.stack.pop()
      this.reduceContext(n, s)
    }
    storeNode(e, t, n, r = 4, i = !1) {
      if (e == 0 && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
        let e = this.buffer.length
        if (e > 0 && this.buffer[e - 4] == 0 && this.buffer[e - 1] > -1) {
          if (t == n) return
          if (this.buffer[e - 2] >= t) {
            this.buffer[e - 2] = n
            return
          }
        }
      }
      if (!i || this.pos == n) this.buffer.push(e, t, n, r)
      else {
        let i = this.buffer.length
        if (i > 0 && (this.buffer[i - 4] != 0 || this.buffer[i - 1] < 0)) {
          let e = !1
          for (let t = i; t > 0 && this.buffer[t - 2] > n; t -= 4) {
            if (this.buffer[t - 1] >= 0) {
              e = !0
              break
            }
          }
          if (e) {
            for (; i > 0 && this.buffer[i - 2] > n;) {
              this.buffer[i] = this.buffer[i - 4],
                this.buffer[i + 1] = this.buffer[i - 3],
                this.buffer[i + 2] = this.buffer[i - 2],
                this.buffer[i + 3] = this.buffer[i - 1],
                i -= 4,
                r > 4 && (r -= 4)
            }
          }
        }
        this.buffer[i] = e, this.buffer[i + 1] = t, this.buffer[i + 2] = n, this.buffer[i + 3] = r
      }
    }
    shift(e, t, n, r) {
      if (e & 131072) this.pushState(e & 65535, this.pos)
      else if (e & 262144) this.pos = r, this.shiftContext(t, n), t <= this.p.parser.maxNode && this.buffer.push(t, n, r, 4)
      else {
        let i = e, { parser: a } = this.p
        this.pos = r
        let o = a.stateFlag(i, 1)
        !o && (r > n || t <= a.maxNode) && (this.reducePos = r),
          this.pushState(i, o ? n : Math.min(n, this.reducePos)),
          this.shiftContext(t, n),
          t <= a.maxNode && this.buffer.push(t, n, r, 4)
      }
    }
    apply(e, t, n, r) {
      e & 65536 ? this.reduce(e) : this.shift(e, t, n, r)
    }
    useNode(e, t, n) {
      let r = this.p.reused.length - 1
      ;(r < 0 || this.p.reused[r] != e) && (this.p.reused.push(e), r++)
      let i = this.reducePos = this.pos = n + e.length
      this.pushState(t, n),
        this.buffer.push(r, n, i, -1),
        this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, e, this, this.p.stream.reset(this.pos - e.length)))
    }
    split() {
      let t = this, n = t.buffer.length
      for (n && t.buffer[n - 4] == 0 && (n -= 4); n > 0 && t.buffer[n - 2] > t.reducePos;) n -= 4
      let r = t.buffer.slice(n), i = t.bufferBase + n
      for (; t && i == t.bufferBase;) t = t.parent
      return new e(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, r, i, this.curContext, this.lookAhead, t)
    }
    recoverByDelete(e, t) {
      let n = e <= this.p.parser.maxNode
      n && this.storeNode(e, this.pos, t, 4), this.storeNode(0, this.pos, t, n ? 8 : 4), this.pos = this.reducePos = t, this.score -= 190
    }
    canShift(e) {
      for (let t = new Jp(this);;) {
        let n = this.p.parser.stateSlot(t.state, 4) || this.p.parser.hasAction(t.state, e)
        if (n == 0) return !1
        if (!(n & 65536)) return !0
        t.reduce(n)
      }
    }
    recoverByInsert(e) {
      if (this.stack.length >= 300) return []
      let t = this.p.parser.nextStates(this.state)
      if (t.length > 8 || this.stack.length >= 120) {
        let n = []
        for (let r = 0, i; r < t.length; r += 2) (i = t[r + 1]) != this.state && this.p.parser.hasAction(i, e) && n.push(t[r], i)
        if (this.stack.length < 120) {
          for (let e = 0; n.length < 8 && e < t.length; e += 2) {
            let r = t[e + 1]
            n.some((e, t) => t & 1 && e == r) || n.push(t[e], r)
          }
        }
        t = n
      }
      let n = []
      for (let e = 0; e < t.length && n.length < 4; e += 2) {
        let r = t[e + 1]
        if (r == this.state) continue
        let i = this.split()
        i.pushState(r, this.pos), i.storeNode(0, i.pos, i.pos, 4, !0), i.shiftContext(t[e], this.pos), i.reducePos = this.pos, i.score -= 200, n.push(i)
      }
      return n
    }
    forceReduce() {
      let { parser: e } = this.p, t = e.stateSlot(this.state, 5)
      if (!(t & 65536)) return !1
      if (!e.validAction(this.state, t)) {
        let n = t >> 19, r = t & 65535, i = this.stack.length - n * 3
        if (i < 0 || e.getGoto(this.stack[i], r, !1) < 0) {
          let e = this.findForcedReduction()
          if (e == null) return !1
          t = e
        }
        this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
      }
      return this.reducePos = this.pos, this.reduce(t), !0
    }
    findForcedReduction() {
      let { parser: e } = this.p,
        t = [],
        n = (r, i) => {
          if (!t.includes(r)) {
            return t.push(r),
              e.allActions(r, (t) => {
                if (!(t & 393216)) {
                  if (t & 65536) {
                    let n = (t >> 19) - i
                    if (n > 1) {
                      let r = t & 65535, i = this.stack.length - n * 3
                      if (i >= 0 && e.getGoto(this.stack[i], r, !1) >= 0) return n << 19 | 65536 | r
                    }
                  } else {
                    let e = n(t, i + 1)
                    if (e != null) return e
                  }
                }
              })
          }
        }
      return n(this.state, 0)
    }
    forceAll() {
      for (; !this.p.parser.stateFlag(this.state, 2);) {
        if (!this.forceReduce()) {
          this.storeNode(0, this.pos, this.pos, 4, !0)
          break
        }
      }
      return this
    }
    get deadEnd() {
      if (this.stack.length != 3) return !1
      let { parser: e } = this.p
      return e.data[e.stateSlot(this.state, 1)] == 65535 && !e.stateSlot(this.state, 4)
    }
    restart() {
      this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
    }
    sameState(e) {
      if (this.state != e.state || this.stack.length != e.stack.length) return !1
      for (let t = 0; t < this.stack.length; t += 3) if (this.stack[t] != e.stack[t]) return !1
      return !0
    }
    get parser() {
      return this.p.parser
    }
    dialectEnabled(e) {
      return this.p.parser.dialect.flags[e]
    }
    shiftContext(e, t) {
      this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, e, this, this.p.stream.reset(t)))
    }
    reduceContext(e, t) {
      this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, e, this, this.p.stream.reset(t)))
    }
    emitContext() {
      let e = this.buffer.length - 1
      ;(e < 0 || this.buffer[e] != -3) && this.storeNode(this.curContext.hash, this.reducePos, this.reducePos, -3, !0)
    }
    emitLookAhead() {
      let e = this.buffer.length - 1
      ;(e < 0 || this.buffer[e] != -4) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
    }
    updateContext(e) {
      if (e != this.curContext.context) {
        let t = new qp(this.curContext.tracker, e)
        t.hash != this.curContext.hash && this.emitContext(), this.curContext = t
      }
    }
    setLookAhead(e) {
      return e <= this.lookAhead ? !1 : (this.emitLookAhead(), this.lookAhead = e, !0)
    }
    close() {
      this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
    }
  },
  qp = class {
    constructor(e, t) {
      this.tracker = e, this.context = t, this.hash = e.strict ? e.hash(t) : 0
    }
  },
  Jp = class {
    constructor(e) {
      this.start = e, this.state = e.state, this.stack = e.stack, this.base = this.stack.length
    }
    reduce(e) {
      let t = e & 65535, n = e >> 19
      n == 0
        ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3)
        : this.base -= (n - 1) * 3
      let r = this.start.p.parser.getGoto(this.stack[this.base - 3], t, !0)
      this.state = r
    }
  },
  Yp = class e {
    constructor(e, t, n) {
      this.stack = e, this.pos = t, this.index = n, this.buffer = e.buffer, this.index == 0 && this.maybeNext()
    }
    static create(t, n = t.bufferBase + t.buffer.length) {
      return new e(t, n, n - t.bufferBase)
    }
    maybeNext() {
      let e = this.stack.parent
      e != null && (this.index = this.stack.bufferBase - e.bufferBase, this.stack = e, this.buffer = e.buffer)
    }
    get id() {
      return this.buffer[this.index - 4]
    }
    get start() {
      return this.buffer[this.index - 3]
    }
    get end() {
      return this.buffer[this.index - 2]
    }
    get size() {
      return this.buffer[this.index - 1]
    }
    next() {
      this.index -= 4, this.pos -= 4, this.index == 0 && this.maybeNext()
    }
    fork() {
      return new e(this.stack, this.pos, this.index)
    }
  }
function Xp(e, t = Uint16Array) {
  if (typeof e != `string`) return e
  let n = null
  for (let r = 0, i = 0; r < e.length;) {
    let a = 0
    for (;;) {
      let t = e.charCodeAt(r++), n = !1
      if (t == 126) {
        a = 65535
        break
      }
      t >= 92 && t--, t >= 34 && t--
      let i = t - 32
      if (i >= 46 && (i -= 46, n = !0), a += i, n) break
      a *= 46
    }
    n ? n[i++] = a : n = new t(a)
  }
  return n
}
var Zp = class {
    constructor() {
      this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
    }
  },
  Qp = new Zp(),
  $p = class {
    constructor(e, t) {
      this.input = e,
        this.ranges = t,
        this.chunk = ``,
        this.chunkOff = 0,
        this.chunk2 = ``,
        this.chunk2Pos = 0,
        this.next = -1,
        this.token = Qp,
        this.rangeIndex = 0,
        this.pos = this.chunkPos = t[0].from,
        this.range = t[0],
        this.end = t[t.length - 1].to,
        this.readNext()
    }
    resolveOffset(e, t) {
      let n = this.range, r = this.rangeIndex, i = this.pos + e
      for (; i < n.from;) {
        if (!r) return null
        let e = this.ranges[--r]
        i -= n.from - e.to, n = e
      }
      for (; t < 0 ? i > n.to : i >= n.to;) {
        if (r == this.ranges.length - 1) return null
        let e = this.ranges[++r]
        i += e.from - n.to, n = e
      }
      return i
    }
    clipPos(e) {
      if (e >= this.range.from && e < this.range.to) return e
      for (let t of this.ranges) if (t.to > e) return Math.max(e, t.from)
      return this.end
    }
    peek(e) {
      let t = this.chunkOff + e, n, r
      if (t >= 0 && t < this.chunk.length) n = this.pos + e, r = this.chunk.charCodeAt(t)
      else {
        let t = this.resolveOffset(e, 1)
        if (t == null) return -1
        if (n = t, n >= this.chunk2Pos && n < this.chunk2Pos + this.chunk2.length) r = this.chunk2.charCodeAt(n - this.chunk2Pos)
        else {
          let e = this.rangeIndex, t = this.range
          for (; t.to <= n;) t = this.ranges[++e]
          this.chunk2 = this.input.chunk(this.chunk2Pos = n),
            n + this.chunk2.length > t.to && (this.chunk2 = this.chunk2.slice(0, t.to - n)),
            r = this.chunk2.charCodeAt(0)
        }
      }
      return n >= this.token.lookAhead && (this.token.lookAhead = n + 1), r
    }
    acceptToken(e, t = 0) {
      let n = t ? this.resolveOffset(t, -1) : this.pos
      if (n == null || n < this.token.start) throw RangeError(`Token end out of bounds`)
      this.token.value = e, this.token.end = n
    }
    acceptTokenTo(e, t) {
      this.token.value = e, this.token.end = t
    }
    getChunk() {
      if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
        let { chunk: e, chunkPos: t } = this
        this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = e, this.chunk2Pos = t, this.chunkOff = this.pos - this.chunkPos
      } else {
        this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos
        let e = this.input.chunk(this.pos), t = this.pos + e.length
        this.chunk = t > this.range.to ? e.slice(0, this.range.to - this.pos) : e, this.chunkPos = this.pos, this.chunkOff = 0
      }
    }
    readNext() {
      return this.next = this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? -1 : this.chunk.charCodeAt(this.chunkOff)
    }
    advance(e = 1) {
      for (this.chunkOff += e; this.pos + e >= this.range.to;) {
        if (this.rangeIndex == this.ranges.length - 1) return this.setDone()
        e -= this.range.to - this.pos, this.range = this.ranges[++this.rangeIndex], this.pos = this.range.from
      }
      return this.pos += e, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
    }
    setDone() {
      return this.pos = this.chunkPos = this.end, this.range = this.ranges[this.rangeIndex = this.ranges.length - 1], this.chunk = ``, this.next = -1
    }
    reset(e, t) {
      if (t ? (this.token = t, t.start = e, t.lookAhead = e + 1, t.value = t.extended = -1) : this.token = Qp, this.pos != e) {
        if (this.pos = e, e == this.end) return this.setDone(), this
        for (; e < this.range.from;) this.range = this.ranges[--this.rangeIndex]
        for (; e >= this.range.to;) this.range = this.ranges[++this.rangeIndex]
        e >= this.chunkPos && e < this.chunkPos + this.chunk.length ? this.chunkOff = e - this.chunkPos : (this.chunk = ``, this.chunkOff = 0), this.readNext()
      }
      return this
    }
    read(e, t) {
      if (e >= this.chunkPos && t <= this.chunkPos + this.chunk.length) return this.chunk.slice(e - this.chunkPos, t - this.chunkPos)
      if (e >= this.chunk2Pos && t <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(e - this.chunk2Pos, t - this.chunk2Pos)
      if (e >= this.range.from && t <= this.range.to) return this.input.read(e, t)
      let n = ``
      for (let r of this.ranges) {
        if (r.from >= t) break
        r.to > e && (n += this.input.read(Math.max(r.from, e), Math.min(r.to, t)))
      }
      return n
    }
  },
  em = class {
    constructor(e, t) {
      this.data = e, this.id = t
    }
    token(e, t) {
      let { parser: n } = t.p
      rm(this.data, e, t, this.id, n.data, n.tokenPrecTable)
    }
  }
em.prototype.contextual = em.prototype.fallback = em.prototype.extend = !1
var tm = class {
  constructor(e, t, n) {
    this.precTable = t, this.elseToken = n, this.data = typeof e == `string` ? Xp(e) : e
  }
  token(e, t) {
    let n = e.pos, r = 0
    for (;;) {
      let n = e.next < 0, i = e.resolveOffset(1, 1)
      if (rm(this.data, e, t, 0, this.data, this.precTable), e.token.value > -1) break
      if (this.elseToken == null) return
      if (n || r++, i == null) break
      e.reset(i, e.token)
    }
    r && (e.reset(n, e.token), e.acceptToken(this.elseToken, r))
  }
}
tm.prototype.contextual = em.prototype.fallback = em.prototype.extend = !1
var nm = class {
  constructor(e, t = {}) {
    this.token = e, this.contextual = !!t.contextual, this.fallback = !!t.fallback, this.extend = !!t.extend
  }
}
function rm(e, t, n, r, i, a) {
  let o = 0, s = 1 << r, { dialect: c } = n.p.parser
  scan: for (; (s & e[o]) != 0;) {
    let n = e[o + 1]
    for (let r = o + 3; r < n; r += 2) {
      if ((e[r + 1] & s) > 0) {
        let n = e[r]
        if (c.allows(n) && (t.token.value == -1 || t.token.value == n || am(n, t.token.value, i, a))) {
          t.acceptToken(n)
          break
        }
      }
    }
    let r = t.next, l = 0, u = e[o + 2]
    if (t.next < 0 && u > l && e[n + u * 3 - 3] == 65535) {
      o = e[n + u * 3 - 1]
      continue scan
    }
    for (; l < u;) {
      let i = l + u >> 1, a = n + i + (i << 1), s = e[a], c = e[a + 1] || 65536
      if (r < s) u = i
      else if (r >= c) l = i + 1
      else {
        o = e[a + 2], t.advance()
        continue scan
      }
    }
    break
  }
}
function im(e, t, n) {
  for (let r = t, i; (i = e[r]) != 65535; r++) if (i == n) return r - t
  return -1
}
function am(e, t, n, r) {
  let i = im(n, r, t)
  return i < 0 || im(n, r, e) < i
}
var om = typeof process < `u` && /\bparse\b/.test({}.LOG), sm = null
function cm(e, t, n) {
  let r = e.cursor(Y.IncludeAnonymous)
  for (r.moveTo(t);;) {
    if (!(n < 0 ? r.childBefore(t) : r.childAfter(t))) {
      for (;;) {
        if ((n < 0 ? r.to < t : r.from > t) && !r.type.isError) {
          return n < 0 ? Math.max(0, Math.min(r.to - 1, t - 25)) : Math.min(e.length, Math.max(r.from + 1, t + 25))
        }
        if (n < 0 ? r.prevSibling() : r.nextSibling()) break
        if (!r.parent()) return n < 0 ? 0 : e.length
      }
    }
  }
}
var lm = class {
    constructor(e, t) {
      this.fragments = e,
        this.minRepeat = t,
        this.i = 0,
        this.fragment = null,
        this.safeFrom = -1,
        this.safeTo = -1,
        this.trees = [],
        this.start = [],
        this.index = [],
        this.lastRepeat = null,
        this.lastRepeatPos = -1,
        this.nextFragment()
    }
    nextFragment() {
      let e = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++]
      if (e) {
        for (
          this.safeFrom = e.openStart ? cm(e.tree, e.from + e.offset, 1) - e.offset : e.from,
            this.safeTo = e.openEnd ? cm(e.tree, e.to + e.offset, -1) - e.offset : e.to;
          this.trees.length;
        ) this.trees.pop(), this.start.pop(), this.index.pop()
        this.trees.push(e.tree), this.start.push(-e.offset), this.index.push(0), this.nextStart = this.safeFrom
      } else this.nextStart = 1e9
    }
    nodeAt(e) {
      if (e < this.nextStart) return null
      for (; this.fragment && this.safeTo <= e;) this.nextFragment()
      if (!this.fragment) return null
      for (;;) {
        let t = this.trees.length - 1
        if (t < 0) return this.nextFragment(), null
        if (e < this.safeFrom) return null
        let n = this.trees[t], r = this.index[t]
        if (r == n.children.length) {
          this.trees.pop(), this.start.pop(), this.index.pop()
          continue
        }
        let i = n.children[r], a = this.start[t] + n.positions[r]
        if (a > e) return this.nextStart = a, null
        if (i instanceof X) {
          let n = a > this.lastRepeatPos && i.type.id >= this.minRepeat
          if (a == e || n) {
            let t = a + i.length, r
            if (
              a >= this.safeFrom && t <= this.safeTo && (!(r = i.prop(J.lookAhead)) || t + r < this.fragment.to) &&
              (n && (this.lastRepeat = i, this.lastRepeatPos = a), a == e)
            ) return i
          }
          this.index[t]++, a + i.length >= Math.max(this.safeFrom, e) && (this.trees.push(i), this.start.push(a), this.index.push(0))
        } else this.index[t]++, this.nextStart = a + i.length
      }
    }
  },
  um = class {
    constructor(e, t) {
      this.stream = t, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = e.tokenizers.map((e) => new Zp())
    }
    getActions(e) {
      let t = 0, n = null, { parser: r } = e.p, { tokenizers: i } = r, a = r.stateSlot(e.state, 3), o = e.curContext ? e.curContext.hash : 0, s = 0
      for (let r = 0; r < i.length; r++) {
        if (!(1 << r & a)) continue
        let c = i[r], l = this.tokens[r]
        if (
          (!n || c.fallback) &&
          ((c.contextual || l.start != e.pos || l.mask != a || l.context != o) && (this.updateCachedToken(l, c, e), l.mask = a, l.context = o),
            l.lookAhead > l.end + 25 && (s = Math.max(l.lookAhead, s)),
            l.value != 0)
        ) {
          let r = t
          if (l.extended > -1 && (t = this.addActions(e, l.extended, l.end, t)), t = this.addActions(e, l.value, l.end, t), !c.extend && (n = l, t > r)) break
        }
      }
      for (; this.actions.length > t;) this.actions.pop()
      return s && e.setLookAhead(s),
        !n && e.pos == this.stream.end && (n = new Zp(), n.value = e.p.parser.eofTerm, n.start = n.end = e.pos, t = this.addActions(e, n.value, n.end, t)),
        this.mainToken = n,
        this.actions
    }
    getMainToken(e) {
      if (this.mainToken) return this.mainToken
      let t = new Zp(), { pos: n, p: r } = e
      return t.start = n, t.end = Math.min(n + 1, r.stream.end), t.value = n == r.stream.end ? r.parser.eofTerm : 0, t
    }
    updateCachedToken(e, t, n) {
      let r = this.stream.clipPos(n.pos)
      if (t.token(this.stream.reset(r, e), n), e.value > -1) {
        let { parser: t } = n.p
        for (let r = 0; r < t.specialized.length; r++) {
          if (t.specialized[r] == e.value) {
            let i = t.specializers[r](this.stream.read(e.start, e.end), n)
            if (i >= 0 && n.p.parser.dialect.allows(i >> 1)) {
              i & 1 ? e.extended = i >> 1 : e.value = i >> 1
              break
            }
          }
        }
      } else e.value = 0, e.end = this.stream.clipPos(r + 1)
    }
    putAction(e, t, n, r) {
      for (let t = 0; t < r; t += 3) if (this.actions[t] == e) return r
      return this.actions[r++] = e, this.actions[r++] = t, this.actions[r++] = n, r
    }
    addActions(e, t, n, r) {
      let { state: i } = e, { parser: a } = e.p, { data: o } = a
      for (let e = 0; e < 2; e++) {
        for (let s = a.stateSlot(i, e ? 2 : 1);; s += 3) {
          if (o[s] == 65535) {
            if (o[s + 1] == 1) s = hm(o, s + 2)
            else {
              r == 0 && o[s + 1] == 2 && (r = this.putAction(hm(o, s + 2), t, n, r))
              break
            }
          }
          o[s] == t && (r = this.putAction(hm(o, s + 1), t, n, r))
        }
      }
      return r
    }
  },
  dm = class {
    constructor(e, t, n, r) {
      this.parser = e,
        this.input = t,
        this.ranges = r,
        this.recovering = 0,
        this.nextStackID = 9812,
        this.minStackPos = 0,
        this.reused = [],
        this.stoppedAt = null,
        this.lastBigReductionStart = -1,
        this.lastBigReductionSize = 0,
        this.bigReductionCount = 0,
        this.stream = new $p(t, r),
        this.tokens = new um(e, this.stream),
        this.topTerm = e.top[1]
      let { from: i } = r[0]
      this.stacks = [Kp.start(this, e.top[0], i)], this.fragments = n.length && this.stream.end - i > e.bufferLength * 4 ? new lm(n, e.minRepeatTerm) : null
    }
    get parsedPos() {
      return this.minStackPos
    }
    advance() {
      let e = this.stacks, t = this.minStackPos, n = this.stacks = [], r, i
      if (this.bigReductionCount > 300 && e.length == 1) {
        let [t] = e
        for (; t.forceReduce() && t.stack.length && t.stack[t.stack.length - 2] >= this.lastBigReductionStart;);
        this.bigReductionCount = this.lastBigReductionSize = 0
      }
      for (let a = 0; a < e.length; a++) {
        let o = e[a]
        for (;;) {
          if (this.tokens.mainToken = null, o.pos > t) n.push(o)
          else if (this.advanceStack(o, n, e)) continue
          else {
            r || (r = [], i = []), r.push(o)
            let e = this.tokens.getMainToken(o)
            i.push(e.value, e.end)
          }
          break
        }
      }
      if (!n.length) {
        let e = r && gm(r)
        if (e) return om && console.log(`Finish with ` + this.stackID(e)), this.stackToTree(e)
        if (this.parser.strict) {
          throw om && r && console.log(`Stuck with token ` + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : `none`)),
            SyntaxError(`No parse at ` + t)
        }
        this.recovering ||= 5
      }
      if (this.recovering && r) {
        let e = this.stoppedAt != null && r[0].pos > this.stoppedAt ? r[0] : this.runRecovery(r, i, n)
        if (e) return om && console.log(`Force-finish ` + this.stackID(e)), this.stackToTree(e.forceAll())
      }
      if (this.recovering) {
        let e = this.recovering == 1 ? 1 : this.recovering * 3
        if (n.length > e) { for (n.sort((e, t) => t.score - e.score); n.length > e;) n.pop() }
        n.some((e) => e.reducePos > t) && this.recovering--
      } else if (n.length > 1) {
        outer: for (let e = 0; e < n.length - 1; e++) {
          let t = n[e]
          for (let r = e + 1; r < n.length; r++) {
            let i = n[r]
            if (t.sameState(i) || t.buffer.length > 500 && i.buffer.length > 500) {
              if ((t.score - i.score || t.buffer.length - i.buffer.length) > 0) n.splice(r--, 1)
              else {
                n.splice(e--, 1)
                continue outer
              }
            }
          }
        }
        n.length > 12 && (n.sort((e, t) => t.score - e.score), n.splice(12, n.length - 12))
      }
      this.minStackPos = n[0].pos
      for (let e = 1; e < n.length; e++) n[e].pos < this.minStackPos && (this.minStackPos = n[e].pos)
      return null
    }
    stopAt(e) {
      if (this.stoppedAt != null && this.stoppedAt < e) throw RangeError(`Can't move stoppedAt forward`)
      this.stoppedAt = e
    }
    tryReuse(e, t, n, r) {
      if (!n) return null
      let i = e.curContext && e.curContext.tracker.strict, a = i ? e.curContext.hash : 0
      for (; n;) {
        let o = this.parser.nodeSet.types[n.type.id] == n.type ? this.parser.getGoto(e.state, n.type.id) : -1
        if (o > -1 && n.length && (!i || (n.prop(J.contextHash) || 0) == a)) return e.useNode(n, o, t), n
        if (n.children.length == 0 || n.positions[0] > 0) break
        let s = n.children[0]
        if (s instanceof X && (!r || s.type.id >= this.parser.minRepeatTerm)) n = s
        else break
      }
      return null
    }
    advanceStack(e, t, n) {
      let r = e.pos, { parser: i } = this, a = om ? this.stackID(e) + ` -> ` : ``
      if (this.stoppedAt != null && r > this.stoppedAt) return e.forceReduce() ? e : null
      if (this.fragments) {
        let t = e.reducePos < r && e.buffer.length && e.buffer[e.buffer.length - 2] <= e.reducePos && this.fragments.lastRepeatPos == e.reducePos &&
            this.tryReuse(e, e.reducePos, this.fragments.lastRepeat, !0) || this.tryReuse(e, r, this.fragments.nodeAt(r), !1)
        if (t) return om && console.log(a + this.stackID(e) + ` (via reuse of ${i.getName(t.type.id)})`), !0
      }
      let o = i.stateSlot(e.state, 4)
      if (o > 0) return e.reduce(o), om && console.log(a + this.stackID(e) + ` (via always-reduce ${i.getName(o & 65535)})`), !0
      if (e.stack.length >= 8400) { for (; e.stack.length > 6e3 && e.forceReduce();); }
      let s = this.tokens.getActions(e)
      for (let o = 0; o < s.length;) {
        let c = s[o++], l = s[o++], u = s[o++], d = o == s.length || !n, f = d ? e : e.split(), p = this.tokens.mainToken
        if (
          f.apply(c, l, p ? p.start : f.pos, u),
            om &&
            console.log(
              a + this.stackID(f) + ` (via ${c & 65536 ? `reduce of ${i.getName(c & 65535)}` : `shift`} for ${i.getName(l)} @ ${r}${f == e ? `` : `, split`})`,
            ),
            d
        ) return !0
        f.pos > r ? t.push(f) : n.push(f)
      }
      return !1
    }
    advanceFully(e, t) {
      let n = e.pos
      for (;;) {
        if (!this.advanceStack(e, null, null)) return !1
        if (e.pos > n) return fm(e, t), !0
      }
    }
    runRecovery(e, t, n) {
      let r = null, i = !1
      for (let a = 0; a < e.length; a++) {
        let o = e[a], s = t[a << 1], c = t[(a << 1) + 1], l = om ? this.stackID(o) + ` -> ` : ``
        if (o.deadEnd && (i || (i = !0, o.restart(), om && console.log(l + this.stackID(o) + ` (restarted)`), this.advanceFully(o, n)))) continue
        let u = o.split(), d = l
        for (let e = 0; e < 10 && u.forceReduce() && (om && console.log(d + this.stackID(u) + ` (via force-reduce)`), !this.advanceFully(u, n)); e++) {
          om && (d = this.stackID(u) + ` -> `)
        }
        for (let e of o.recoverByInsert(s)) om && console.log(l + this.stackID(e) + ` (via recover-insert)`), this.advanceFully(e, n)
        this.stream.end > o.pos
          ? (c == o.pos && (c++, s = 0),
            o.recoverByDelete(s, c),
            om && console.log(l + this.stackID(o) + ` (via recover-delete ${this.parser.getName(s)})`),
            fm(o, n))
          : (!r || r.score < u.score) && (r = u)
      }
      return r
    }
    stackToTree(e) {
      return e.close(),
        X.build({
          buffer: Yp.create(e),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.ranges[0].from,
          length: e.pos - this.ranges[0].from,
          minRepeatType: this.parser.minRepeatTerm,
        })
    }
    stackID(e) {
      let t = (sm ||= new WeakMap()).get(e)
      return t || sm.set(e, t = String.fromCodePoint(this.nextStackID++)), t + e
    }
  }
function fm(e, t) {
  for (let n = 0; n < t.length; n++) {
    let r = t[n]
    if (r.pos == e.pos && r.sameState(e)) {
      t[n].score < e.score && (t[n] = e)
      return
    }
  }
  t.push(e)
}
var pm = class {
    constructor(e, t, n) {
      this.source = e, this.flags = t, this.disabled = n
    }
    allows(e) {
      return !this.disabled || this.disabled[e] == 0
    }
  },
  mm = class e extends lc {
    constructor(e) {
      if (super(), this.wrappers = [], e.version != 14) throw RangeError(`Parser version (${e.version}) doesn't match runtime version (14)`)
      let t = e.nodeNames.split(` `)
      this.minRepeatTerm = t.length
      for (let n = 0; n < e.repeatNodeCount; n++) t.push(``)
      let n = Object.keys(e.topRules).map((t) => e.topRules[t][1]), r = []
      for (let e = 0; e < t.length; e++) r.push([])
      function i(e, t, n) {
        r[e].push([t, t.deserialize(String(n))])
      }
      if (e.nodeProps) {
        for (let t of e.nodeProps) {
          let e = t[0]
          typeof e == `string` && (e = J[e])
          for (let n = 1; n < t.length;) {
            let r = t[n++]
            if (r >= 0) i(r, e, t[n++])
            else {
              let a = t[n + -r]
              for (let o = -r; o > 0; o--) i(t[n++], e, a)
              n++
            }
          }
        }
      }
      this.nodeSet = new Bs(
        t.map((t, i) =>
          zs.define({
            name: i >= this.minRepeatTerm ? void 0 : t,
            id: i,
            props: r[i],
            top: n.indexOf(i) > -1,
            error: i == 0,
            skipped: e.skippedNodes && e.skippedNodes.indexOf(i) > -1,
          })
        ),
      ),
        e.propSources && (this.nodeSet = this.nodeSet.extend(...e.propSources)),
        this.strict = !1,
        this.bufferLength = Ps
      let a = Xp(e.tokenData)
      this.context = e.context, this.specializerSpecs = e.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length)
      for (let e = 0; e < this.specializerSpecs.length; e++) this.specialized[e] = this.specializerSpecs[e].term
      this.specializers = this.specializerSpecs.map(_m),
        this.states = Xp(e.states, Uint32Array),
        this.data = Xp(e.stateData),
        this.goto = Xp(e.goto),
        this.maxTerm = e.maxTerm,
        this.tokenizers = e.tokenizers.map((e) => typeof e == `number` ? new em(a, e) : e),
        this.topRules = e.topRules,
        this.dialects = e.dialects || {},
        this.dynamicPrecedences = e.dynamicPrecedences || null,
        this.tokenPrecTable = e.tokenPrec,
        this.termNames = e.termNames || null,
        this.maxNode = this.nodeSet.types.length - 1,
        this.dialect = this.parseDialect(),
        this.top = this.topRules[Object.keys(this.topRules)[0]]
    }
    createParse(e, t, n) {
      let r = new dm(this, e, t, n)
      for (let i of this.wrappers) r = i(r, e, t, n)
      return r
    }
    getGoto(e, t, n = !1) {
      let r = this.goto
      if (t >= r[0]) return -1
      for (let i = r[t + 1];;) {
        let t = r[i++], a = t & 1, o = r[i++]
        if (a && n) return o
        for (let n = i + (t >> 1); i < n; i++) if (r[i] == e) return o
        if (a) return -1
      }
    }
    hasAction(e, t) {
      let n = this.data
      for (let r = 0; r < 2; r++) {
        for (let i = this.stateSlot(e, r ? 2 : 1), a;; i += 3) {
          if ((a = n[i]) == 65535) {
            if (n[i + 1] == 1) a = n[i = hm(n, i + 2)]
            else if (n[i + 1] == 2) return hm(n, i + 2)
            else break
          }
          if (a == t || a == 0) return hm(n, i + 1)
        }
      }
      return 0
    }
    stateSlot(e, t) {
      return this.states[e * 6 + t]
    }
    stateFlag(e, t) {
      return (this.stateSlot(e, 0) & t) > 0
    }
    validAction(e, t) {
      return !!this.allActions(e, (e) => e == t || null)
    }
    allActions(e, t) {
      let n = this.stateSlot(e, 4), r = n ? t(n) : void 0
      for (let n = this.stateSlot(e, 1); r == null; n += 3) {
        if (this.data[n] == 65535) {
          if (this.data[n + 1] == 1) n = hm(this.data, n + 2)
          else break
        }
        r = t(hm(this.data, n + 1))
      }
      return r
    }
    nextStates(e) {
      let t = []
      for (let n = this.stateSlot(e, 1);; n += 3) {
        if (this.data[n] == 65535) {
          if (this.data[n + 1] == 1) n = hm(this.data, n + 2)
          else break
        }
        if (!(this.data[n + 2] & 1)) {
          let e = this.data[n + 1]
          t.some((t, n) => n & 1 && t == e) || t.push(this.data[n], e)
        }
      }
      return t
    }
    configure(t) {
      let n = Object.assign(Object.create(e.prototype), this)
      if (t.props && (n.nodeSet = this.nodeSet.extend(...t.props)), t.top) {
        let e = this.topRules[t.top]
        if (!e) throw RangeError(`Invalid top rule name ${t.top}`)
        n.top = e
      }
      return t.tokenizers && (n.tokenizers = this.tokenizers.map((e) => {
        let n = t.tokenizers.find((t) => t.from == e)
        return n ? n.to : e
      })),
        t.specializers && (n.specializers = this.specializers.slice(),
          n.specializerSpecs = this.specializerSpecs.map((e, r) => {
            let i = t.specializers.find((t) => t.from == e.external)
            if (!i) return e
            let a = Object.assign(Object.assign({}, e), { external: i.to })
            return n.specializers[r] = _m(a), a
          })),
        t.contextTracker && (n.context = t.contextTracker),
        t.dialect && (n.dialect = this.parseDialect(t.dialect)),
        t.strict != null && (n.strict = t.strict),
        t.wrap && (n.wrappers = n.wrappers.concat(t.wrap)),
        t.bufferLength != null && (n.bufferLength = t.bufferLength),
        n
    }
    hasWrappers() {
      return this.wrappers.length > 0
    }
    getName(e) {
      return this.termNames ? this.termNames[e] : String(e <= this.maxNode && this.nodeSet.types[e].name || e)
    }
    get eofTerm() {
      return this.maxNode + 1
    }
    get topNode() {
      return this.nodeSet.types[this.top[1]]
    }
    dynamicPrecedence(e) {
      let t = this.dynamicPrecedences
      return t == null ? 0 : t[e] || 0
    }
    parseDialect(e) {
      let t = Object.keys(this.dialects), n = t.map(() => !1)
      if (e) {
        for (let r of e.split(` `)) {
          let e = t.indexOf(r)
          e >= 0 && (n[e] = !0)
        }
      }
      let r = null
      for (let e = 0; e < t.length; e++) {
        if (!n[e]) { for (let n = this.dialects[t[e]], i; (i = this.data[n++]) != 65535;) (r ||= new Uint8Array(this.maxTerm + 1))[i] = 1 }
      }
      return new pm(e, n, r)
    }
    static deserialize(t) {
      return new e(t)
    }
  }
function hm(e, t) {
  return e[t] | e[t + 1] << 16
}
function gm(e) {
  let t = null
  for (let n of e) {
    let e = n.p.stoppedAt
    ;(n.pos == n.p.stream.end || e != null && n.pos > e) && n.p.parser.stateFlag(n.state, 2) && (!t || t.score < n.score) && (t = n)
  }
  return t
}
function _m(e) {
  if (e.external) {
    let t = +!!e.extend
    return (n, r) => e.external(n, r) << 1 | t
  }
  return e.get
}
var vm = 1,
  ym = 2,
  bm = 3,
  xm = 4,
  Sm = 5,
  Cm = 301,
  wm = 98,
  Tm = 101,
  Em = 102,
  Dm = 114,
  Om = 69,
  km = 46,
  Am = 43,
  jm = 45,
  Mm = 35,
  Nm = 34,
  Pm = 124,
  Fm = 60,
  Im = 62,
  Lm = 61,
  Rm = 38
function zm(e) {
  return e >= 48 && e <= 57
}
function Bm(e) {
  return zm(e) || e == 95
}
var Vm = new nm((e, t) => {
    if (zm(e.next)) {
      let t = !1
      do e.advance()
      while (Bm(e.next))
      if (e.next == km) {
        if (t = !0, e.advance(), zm(e.next)) {
          do e.advance()
          while (Bm(e.next))
        } else if (e.next == km || e.next > 127 || /\w/.test(String.fromCharCode(e.next))) return
      }
      if (e.next == Tm || e.next == Om) {
        if (t = !0, e.advance(), (e.next == Am || e.next == jm) && e.advance(), !Bm(e.next)) return
        do e.advance()
        while (Bm(e.next))
      }
      if (e.next == Em) {
        let n = e.peek(1)
        if (n == 51 && e.peek(2) == 50 || n == 54 && e.peek(2) == 52) e.advance(3), t = !0
        else return
      }
      t && e.acceptToken(Sm)
    } else if (e.next == wm || e.next == Dm) {
      if (e.next == wm && e.advance(), e.next != Dm) return
      e.advance()
      let t = 0
      for (; e.next == Mm;) t++, e.advance()
      if (e.next != Nm) return
      e.advance()
      content: for (;;) {
        if (e.next < 0) return
        let n = e.next == Nm
        if (e.advance(), n) {
          for (let n = 0; n < t; n++) {
            if (e.next != Mm) continue content
            e.advance()
          }
          e.acceptToken(xm)
          return
        }
      }
    }
  }),
  Hm = new nm((e) => {
    e.next == Pm && e.acceptToken(vm, 1)
  }),
  Um = new nm((e) => {
    e.next == Fm && e.peek(1) != Lm ? e.acceptToken(ym, 1) : e.next == Im && e.acceptToken(bm, 1)
  }),
  Wm = new nm((e, t) => {
    e.next == Rm && e.peek(1) == Rm && t.canShift(Cm) && e.acceptToken(Cm, 2)
  }, { contextual: !0 }),
  Gm = _c({
    "const macro_rules struct union enum type fn impl trait let static": Q.definitionKeyword,
    "mod use crate": Q.moduleKeyword,
    "pub unsafe async mut extern default move": Q.modifier,
    "for if else loop while match continue break return await": Q.controlKeyword,
    "as in ref": Q.operatorKeyword,
    "where _ crate super dyn": Q.keyword,
    self: Q.self,
    String: Q.string,
    Char: Q.character,
    RawString: Q.special(Q.string),
    Boolean: Q.bool,
    Identifier: Q.variableName,
    "CallExpression/Identifier": Q.function(Q.variableName),
    BoundIdentifier: Q.definition(Q.variableName),
    "FunctionItem/BoundIdentifier": Q.function(Q.definition(Q.variableName)),
    LoopLabel: Q.labelName,
    FieldIdentifier: Q.propertyName,
    "CallExpression/FieldExpression/FieldIdentifier": Q.function(Q.propertyName),
    Lifetime: Q.special(Q.variableName),
    ScopeIdentifier: Q.namespace,
    TypeIdentifier: Q.typeName,
    "MacroInvocation/Identifier MacroInvocation/ScopedIdentifier/Identifier": Q.macroName,
    "MacroInvocation/TypeIdentifier MacroInvocation/ScopedIdentifier/TypeIdentifier": Q.macroName,
    '"!"': Q.macroName,
    UpdateOp: Q.updateOperator,
    "LineComment Shebang": Q.lineComment,
    BlockComment: Q.blockComment,
    Integer: Q.integer,
    Float: Q.float,
    ArithOp: Q.arithmeticOperator,
    LogicOp: Q.logicOperator,
    BitOp: Q.bitwiseOperator,
    CompareOp: Q.compareOperator,
    "=": Q.definitionOperator,
    ".. ... => ->": Q.punctuation,
    "( )": Q.paren,
    "[ ]": Q.squareBracket,
    "{ }": Q.brace,
    ". DerefOp": Q.derefOperator,
    "&": Q.operator,
    ", ; ::": Q.separator,
    "Attribute/...": Q.meta,
  }),
  Km = {
    __proto__: null,
    self: 26,
    super: 30,
    crate: 32,
    impl: 44,
    true: 76,
    false: 76,
    pub: 94,
    in: 98,
    const: 102,
    _: 106,
    unsafe: 114,
    try: 120,
    async: 124,
    move: 126,
    if: 130,
    let: 136,
    ref: 160,
    mut: 162,
    else: 222,
    match: 226,
    raw: 247,
    as: 272,
    return: 276,
    await: 286,
    break: 294,
    continue: 298,
    while: 334,
    loop: 338,
    for: 342,
    macro: 349,
    macro_rules: 353,
    mod: 360,
    extern: 368,
    safe: 375,
    fn: 376,
    where: 400,
    static: 410,
    struct: 416,
    union: 427,
    enum: 430,
    type: 438,
    default: 443,
    trait: 448,
    use: 456,
    dyn: 522,
  },
  qm = mm.deserialize({
    version: 14,
    states:
      "%#tQ%WQgOOP%_O`OOO'^QhO'#CmO)wQhO'#JOOOQX'#JO'#JOOOQO'#JT'#JTO*[OpO'#DPOOQZ'#JY'#JYOOQ_'#De'#DeO*gQ`O'#DdO*lQ`O'#JgOOQO'#IU'#IUO*qQ`O'#DyOOQZ'#Ji'#JiO*qQ`O'#DyO+SQ`O'#DyOOQO'#Jh'#JhO,{QhO'#KSO-SQ`O'#EtOOQV'#I['#I[O-XQgO'#GYOOQV'#Ew'#EwOOQV'#Ex'#ExOOQV'#Ey'#EyO0|QgO'#EvO3[QgO'#EzO5pQhOOO7ZQoO'#F]O:}QhO'#KSO;eQgO'#FiO=|QgO'#FlOOQW'#Fk'#FkOAxQgO'#FnOBSQgO'#FmODeQ`O'#FrOOQW'#KS'#KSOOQ_'#Jb'#JbOEnQoO'#JaOIkQhO'#JaOOQV'#GU'#GUOJvQ`O'#KiOK{Q`O'#GZOOQO'#Ik'#IkOLeQ`O'#HQOOQV'#J`'#J`OOQV'#J_'#J_OOQV'#IT'#ITQ-XQgOOOLlQgO'#DXOLvQbO'#CpOOQX'#I}'#I}ONWQbO'#CgOOQV'#IP'#IPQLoQgOOQLoQgOOQ]QgOOONrQhO'#JOO!!yQbO'#D[O!$qQ`O'#KiO!%dQ`O'#KiO!%kQ`O'#DiO!%pQaO'#KiO!%}QgO'#DnO!(mQ`O'#FWO!(rQoO'#FZO!,fQoO'#FdO!0YQhO'#FfO!2`QaO'#FmO!2eQgO'#EpO!%}QgO'#FxO!%kQ`O'#FzO!5QQfO'#F|O!5XQ`O'#GPO!5^Q`O'#GRO!5XQ`O'#GVO!6QQ`O'#K[O!6XQ`O'#GsO!6XQ`O'#GxO!6XQ`O'#GzO!6XQ`O'#HVOOQO'#Ki'#KiO!6^Q`O'#HQO!7sQbO'#HSO!6XQ`O'#HTO!7zQfO'#HWO!8RQ`O'#HXO!8mQ`O'#HbP!8xO!bO'#CcPOOO)CDl)CDlOOOO'#IS'#ISO!9TOpO,59kOOQ_,59k,59kO!9`Q`O,5:OO!9nQbO,5@ROOQO-E<S-E<SOOQO,5:e,5:eOOQX,59Y,59YO*qQ`O,5:eO*qQ`O,5:eO!:SQ`O,5@]O!:_QbO,5;}ONWQbO,5;`OOQV-E<Y-E<YO!:dQoO,5=}O!>aQhO,5=}OOQV,5<t,5<tO!?TQhO'#KSO!?nQhO,5;bOOQW'#Ja'#JaO!%kQ`O'#DfO!%kQ`O'#DhO!AqQaO'#DkO!A|QhO,5;fO0|QgO,5;fO!BgQ`O,5;fOOQW,5;h,5;hOOQV'#FO'#FOOOQV'#FP'#FPOOQV'#FQ'#FQOOQV'#FR'#FROOQV'#FS'#FSOOQV'#FT'#FTOOQV'#FU'#FUOOQV'#FV'#FVO0|QgO,5;iO0|QgO,5;iO0|QgO,5;iO0|QgO,5;iO0|QgO,5;iO0|QgO,5;iO0|QgO,5;iO0|QgO,5;iO0|QgO,5;iO0|QgO,5;rO!BoQoO,5;wO!FcQgO'#F_OOQW,5;x,5;xO!HwQ`O,5;|O0|QgO,5<SOLvQbO,5;sO!JdQhO,5;wO!KWQgO,5<TO!MiQhO,5<TOOQW,5<T,5<TO!MvQ`O,5<TO!M{QgO,5<TO#!dQhO,5<]O#!nQgO,5<]OOQW,5<W,5<WO#%hQaO'#CmO#&|QaO'#JOOOQS'#Dt'#DtOOQP'#Je'#JeO#'vQdO'#JeO#(OQaO'#DsO#)PQ`O'#DwO#)PQ`O'#DwO#)bQ`O'#DwOOQP'#Jf'#JfO#)gQaO'#JfO#*bQfO'#DxO#*lQ`O'#D{O#*tQfO'#EUO#+OQfO'#EWO#+VQ`O'#EZO#,cQgO'#JdO#+eQfO'#EZO!5QQfO'#E]O#-]QaO'#FoOOQP'#E^'#E^OOQP'#Jd'#JdO#-kQaO'#KWOOQP'#KV'#KVO#-sQaO,5<YO#-xQaO'#JOO!5QQfO'#ESO!5QQfO'#FoO#.rQhO,5<XOOQW,5<X,5<XOLvQbO,5<XO#/]Q`O'#FsOOQW,5<^,5<^O!:_QbO,5<^OOQV,5=},5=}O#1nQbO'#G]OOQV,5<u,5<uO#1uQ`O,5<uO#1|Q`O,5=lO#2TQ`O,59uO!5XQ`O,5<kO!5XQ`O,5<qO#2_Q`O,5={O#2fQ`O,5<uO!6XQ`O,5=_O!6XQ`O,5=dO!6XQ`O,5=fO!6XQ`O,5=jO!6^Q`O,5=lO!6XQ`O,5=oO!8RQ`O,5=sO#2pQ`O,5=|OOQO-E<i-E<iO!5cQ`O'#K[OOQV-E<R-E<RO-XQgO'#GYO#2{QhO'#HdO#3SQgO,59sOOQ_,59s,59sO#3ZQ`O,59sO#3`QgO,59sO#4RQkO'#CtO#6xQkO'#CuO#9QQ`O'#CvOOQ_'#DO'#DOO#;rQkO'#JQO#9QQ`O'#CvO#<SQ`O'#CvO#<XQkO'#JQO#<cQ`O'#CvOOQZ'#JS'#JSO#=`QbO'#HfO#=jQbO'#HrO#=qQbO'#HuOLvQbO'#HvOOQZ'#Hx'#HxO#=xQ`O'#H|O#=}QbO,59[OOQZ'#JQ'#JQO#>YQkO'#CsO#@xQ`O'#IQO#@}QbO'#HgO#ASQ`O'#HfO#AXQ`O'#HfO#A^Q`O'#HfO#AfQbO'#CqO#BSQ`O'#HsOOQZ'#Hy'#HyO#AfQbO'#HzO#CYQaO'#CmO#CgQaO'#JOO#DqQ`O'#CnO#DqQ`O'#CnO#ESQ`O'#CnO#EXQ`O'#ChO#EjQ`O,59RO#CgQaO'#JOO#EoQ`O'#ChOOQV-E;}-E;}O#EtQ`O,59vOOQ_,5:Q,5:QO#FSQ`O,5<uO#F[QbO,5=nOOQQ'#Db'#DbOOQ_,5:S,5:SO#FcQ`O,59uOOQ_,5:T,5:TOOQ_,5:V,5:VO#FhQaO,5:VO#FpQgO,5<XO#IRQhO'#DpO#JnQhO'#JcOOQO'#Jc'#JcO!5QQfO'#DqO!%kQ`O,5:YO#JxQhO,5;uO#KcQoO,5<OO$ YQhO,5<OOOQW,5<Q,5<QO$ sQhO,5;[O!%kQ`O,5<dOOQ_,5<f,5<fO$ }Q`O,5<hO!5QQfO'#EYO$!VQ`O,5<kO$!_Q`O,5<mO$!dQ`O,5<qOOQO,5@v,5@vO$!lQ`O,5={OOQZ'#Cu'#CuO$!tQbO,5=_O$#VQbO,5=dO$#bQbO,5=fO$#mQbO,5=qOOQQ'#K]'#K]O$$OQbO,5=lO$%eQbO'#GaO$%uQbO,5=nO$&SQ`O,5=nO$&bQbO,5=nO$'[QbO,5=oO$'jQ`O,5=rO!5QQfO,5=rO$'xQ`O'#CmO$(ZQ`O'#JOOOQO'#Kk'#KkO$(lQ`O'#IlO$(qQ`O'#HZOOQO'#Kl'#KlO$)YQ`O'#H^OOQO'#H`'#H`OOQO'#Kj'#KjO$(qQ`O'#HZO$)aQ`O'#H[O$)fQ`O,5=sO$)kQ`O,5=|O!5XQ`O,5=|O#2sQ`O,5=|POOO'#IO'#IOP$)pO!bO,58}POOO,58},58}OOOO-E<Q-E<QOOQ_1G/V1G/VOOQ_1G/j1G/jO!%}QgO1G2OO!%kQ`O1G2QO!5QQfO1G2SO$){Q`O1G5mO$*QQfO'#CyPOQO'#Cw'#CwOOQO1G0P1G0POOQX1G.t1G.tO*qQ`O1G0PO$-aQ$QO'#E`O$-hQ$QO'#ElO$-oQ$QO'#EmO$.wQhO1G2UO$/kQoO1G2UOOQX1G5w1G5wOOQW1G1i1G1iO$3hQ`O1G0zOOQV1G3i1G3iO!:SQ`O,5@]O$3mQhO1G1QO0|QgO1G1QO$6QQhO1G1TO$7{QhO1G1TO$8cQhO1G1TO$:jQhO1G1TO$:qQhO1G1TO$<uQhO1G1TO$<|QhO1G1TO$?QQhO1G1TO$?XQhO1G1TO$@pQhO1G1^O$BtQhO1G1cO!KWQgO'#KUO$ChQhO'#KUOOQO'#KT'#KTO$CrQ`O,5;yOOQW'#EQ'#EQOOQW1G1h1G1hOOQW1G1f1G1fO$CwQhO1G1nOOQW1G1_1G1_O$DOQhO1G1oO$D]QgO'#I]O$FwQ`O,5@pO$GSQgO1G1oOOQW1G1o1G1oO!KWQgO1G1oO$IbQhO1G1oO$IoQ`O1G1oO$ItQgO'#I^O$LYQ`O1G1pOOQW1G1w1G1wO$LbQhO1G1wOOQP,5@P,5@PO#+eQfO,5:uO$LlQaO,5:cO#)PQ`O,5:cO#)PQ`O,5:cO!5QQfO,5:qO$MpQ`O'#JkOOQO'#Jj'#JjO$NOQ`O,5:dO#*bQfO,5:dO$NTQ`O'#D|OOQP,5:g,5:gO$NfQ`O,5:pOOQP,5:r,5:rO!5QQfO,5:rOOQP,5:u,5:uO$NkQaO,5:wO!5QQfO,5:wOLvQbO,5<ZO% cQgO'#I_O% pQaO,5@rOOQV1G1t1G1tOOQP,5:n,5:nO% xQaO,5<ZO%!WQ`O1G1sO%!`Q`O'#CmO%!kQ`O'#FtOOQO'#Ft'#FtO%!vQ`O'#FuO0|QgO'#FvOOQO'#KZ'#KZO%!{Q`O'#KYOOQO'#KX'#KXO%#TQ`O,5<_ODhQ`O1G1xO%#YQbO'#GYO%%VQ`O'#GOOOQQ'#Ic'#IcO%%[QbO,5<wOOQV,5<w,5<wO%%cQbO,5<wO%%jQ`O'#GZO%%tQ`O'#JOO!$xQ`O'#KiO%&OQ`O'#G^O%&WQ`O'#KiOOQV1G2a1G2aO!6^Q`O1G3WO%&_Q`O1G/aO$!VQ`O1G2VO%&dQ`O1G2]O%&lQ`O1G3gO%&tQ`O1G2aO!6XQ`O1G3ZO%&|QbO1G2yO$#VQbO1G3OO$#bQbO1G3QO%'_QbO1G3UO$$OQbO1G3WO$'[QbO1G3ZO%'jQ`O1G3_O%'oQ`O1G3hO!5XQ`O1G3hO%'tQ`O1G3hO%'|QhO,5>OOOQ_1G/_1G/_O%(TQ`O1G/_O%(YQgO1G/_O%(aQkO'#JTOOQO-E<O-E<OOOQZ,59b,59bOOQZ,59d,59dO!:_QbO,5AZO%+PQbO'#HhO%+WQkO,5>QO!:SQ`O,5>cO#9QQ`O,59bO#9QQ`O,59bO#<cQ`O,59bO%-mQbO,5>QO%-xQ`O'#CvO#ASQ`O,5>QO%-}Q`O,5>QO%.SQ`O,5>QO%.[QkO,5>^O%0nQbO,5>^OLvQbO,5>^O%0xQ`O'#KvO%1TQ`O,5>`OOQZ,5>a,5>aO%1YQ`O,5>bOLvQbO,5>hO%1eQbO,5>hOOQO1G.v1G.vOLvQbO1G.vOOQO,5>l,5>lO%2XQbO,5>RO%3wQbO'#HkO%6_QkO'#JRO%6lQkO'#JRO#AfQbO'#HoO#AfQbO'#HqOOQZ'#JR'#JRO%6vQbO'#GoO%6{Q`O'#HpO%7QQ`O'#HpO#AfQbO'#HpOOQZ,59],59]OLvQbO,5>_OOQZ,5>f,5>fO#DqQ`O,59YO#DqQ`O,59YOOQ_'#Jr'#JrO0|QgO,59SOOQO,59S,59SOOQV1G.m1G.mO%7VQ`O1G/bO%7[QbO1G/bO$%uQbO1G3YO%7fQ`O1G3YO%7tQbO1G3YOLvQbO1G/aOOQ_1G/q1G/qO%8nQgO1G1sO%;PQhO1G1sOOQW1G1s1G1sOLvQbO1G1sO%;jQhO,5:[O%;rQgO'#IYO%>fQgO,5:[O%>mQ`O,5:]O%>uQoO1G/tO%DUQhO1G1jO%DoQfO'#ErOOQ_1G0v1G0vOOQ_1G2O1G2OO!2eQgO1G2SOOQP,5:t,5:tOOQV1G2V1G2VO%EPQ`O1G2VOOQQ'#Cm'#CmO%EUQ`O1G2XO%G^QbO'#GXOOQV1G2]1G2]O%GeQ`O'#CmO%GmQ`O1G3gO%GrQ`O1G3gO%GwQbO'#GaO%H]Q`O'#GuO%JUQbO'#GwO%J]QbO'#GkOOQV1G2y1G2yO%K`Q`O1G2yO%KeQ`O1G2yO%'PQ`O1G2yOOQV1G3O1G3OO%K`Q`O1G3OO$#YQ`O1G3OO%KmQ`O'#G|OOQV1G3Q1G3QO%LOQ`O1G3QO$#eQ`O1G3QO%LTQbO'#C|OLvQbO1G3UO%LtQ`O1G3]O%L|Q`O1G3]OOQV1G3]1G3]O%MSQ`O1G3]O%N{QfO'#GfO& VQ`O1G3WO$$RQ`O1G3WO& eQbO,5<{O& oQ`O,5<{O&!QQbO,5<{O&!tQbO,5<{O&#UQbO,5<{OOQQ,5<{,5<{O!5XQ`O'#GdO&#aQbO,5<{O&#iQ`O1G3YOOQV1G3Y1G3YO&#qQ`O1G3YOLvQbO1G3YOOQV1G3Z1G3ZO&#qQ`O1G3ZO$'bQ`O1G3ZO$'_Q`O1G3ZOOQV1G3^1G3^O0|QgO1G3^OLvQbO1G3^O&#vQ`O1G3^OOQO,5?W,5?WOOQO-E<j-E<jOOQO,5=u,5=uOOQO,5=w,5=wOOQO,5=y,5=yOOQO,5=z,5=zO&$UQ`O'#KnOOQO'#Km'#KmO&$^Q`O,5=xO&$cQ`O,5=uO&$zQ`O,5=vOOQV1G3_1G3_OLvQbO1G3hPOOO-E;|-E;|POOO1G.i1G.iO!%kQ`O7+'jOOQ_7+'l7+'lO&%SQ`O7+'nOOQO7++X7++XO&%[QbO'#JSO&%iQbO'#JQOOQS'#DU'#DUO&%}QbO'#JUO&&YQbO'#JUO&&bQbO'#JUO&&mQdO'#JUO&&uQbO,59eOOQO7+%k7+%kOOQX7+$`7+$`O&&zQ$QO'#JvOOQ['#Ed'#EdOOQ['#Ee'#EeOOQ['#Ef'#EfOOQ['#Jv'#JvO&)vQ`O'#EcOOQ['#Ek'#EkOOQ['#Js'#JsOOQ['#IX'#IXO&){Q$QO,5:zOOQ_,5:z,5:zO&*SQ$QO,5;WOOQ_,5;W,5;WO&*ZQ$QO,5;XOOQ_,5;X,5;XOOQV7+'p7+'pOOQV7+&f7+&fO&*bQhO7+&lO&*{QhO,5@pOOQW1G1e1G1eOOQW7+'Y7+'YO&+VQ`O1G6[O&+bQgO7+'ZO!KWQgO,5>wO&-pQhO,5>wOOQO-E<Z-E<ZO&-}QhO7+'ZO&.UQ`O7+'ZO&.^QhO7+'ZOOQW7+'Z7+'ZO&.kQhO,5>xOOQO-E<[-E<[OOQW7+'[7+'[O&.uQ`O7+'[OOQW7+'c7+'cOOQP1G0a1G0aO&.}QaO1G/}O#)PQ`O1G/}O&0RQaO1G0]O&0yQfO'#IVO&1ZQ`O,5@VOOQP1G0O1G0OO&1fQ`O1G0OO&1kQ`O'#DbOOQO'#D}'#D}O&1vQ`O'#D}O&1{Q`O'#JmOOQO'#Jl'#JlO&2TQ`O,5:hO&2YQ`O'#D}O&2_Q`O'#D}OOQP1G0[1G0[OOQP1G0^1G0^OOQP1G0c1G0cO&2gQaO1G1uO&2rQaO'#FpOOQP,5>y,5>yO!5QQfO'#FpOOQP-E<]-E<]OLvQbO1G1uOOQW7+'_7+'_OOQO,5<`,5<`O&3QQ`O,5<aO0|QgO,5<aO&3VQhO,5<bO&3aQ`O'#I`O&3uQ`O,5@tOOQW1G1y1G1yOOQW7+'d7+'dOOQQ,5=^,5=^O!:SQ`O,5<jOOQQ-E<a-E<aOOQV1G2c1G2cO&3}QbO1G2cO&4UQ`O,5<xO&4^Q`O,5<uO!6^Q`O,5<xO&4kQ`O,5=[O$$OQbO7+(rOLvQbO7+${OOQV7+'q7+'qO%EPQ`O7+'qOOQV7+'w7+'wO&4sQ`O7+)RO&4xQ`O7+)ROOQV7+'{7+'{O$'[QbO7+(uOOQV7+(e7+(eO%K`Q`O7+(eO&4}Q`O7+(eO&5VQ`O7+(eOOQV7+(j7+(jO%K`Q`O7+(jO$#YQ`O7+(jOOQV7+(l7+(lO%LOQ`O7+(lO$#eQ`O7+(lOLvQbO7+(pO&5eQ`O7+(pO&5jQ`O7+(pO&5rQ`O7+(rO$$RQ`O7+(rOOQV7+(u7+(uO&#qQ`O7+(uO$'bQ`O7+(uO$'_Q`O7+(uOOQV7+(y7+(yOLvQbO7+)SO&6QQ`O7+)SO!5XQ`O7+)SOOQ_7+$y7+$yO&6VQ`O7+$yO&6[Q`O1G6uO&6aQ`O'#HiO&6lQ`O'#KsOOQO'#Kr'#KrO&6tQ`O,5>SOLvQbO1G3lOOQZ1G3}1G3}OOQZ1G.|1G.|O#9QQ`O1G.|O&6yQkO1G3lO#ASQ`O1G3lO&9`Q`O1G3lO&9eQkO1G3xOLvQbO1G3xO&;wQbO'#IrO&<RQ`O,5AbOOQZ1G3z1G3zOOQZ1G3|1G3|O0|QgO1G3|OOQZ1G4S1G4SO&<ZQbO'#H}O&<`QbO7+$bO&<hQbO'#KqOOQQ'#Kp'#KpO&<pQbO1G3mO&<uQbO'#CuO%2aQbO'#KuO&<|Q`O'#HlO&=XQ`O'#HlOOQO'#Hm'#HmO&=^Q`O'#KuOOQO'#Kt'#KtO&=fQ`O,5>VO&=kQ`O'#HyOOQZ,5>Z,5>ZO&=yQ`O,5>]O%GwQbO,5>ROLvQbO,5=ZO&>OQ`O,5>[O#AfQbO,5>[OOQZ,5>[,5>[O&>TQkO1G3yO#DqQ`O1G.tO&@gQhO1G.nOOQQ7+$|7+$|O&@nQ`O7+$|O&@sQ`O7+(tOOQV7+(t7+(tO&#qQ`O7+(tOLvQbO7+(tO$%uQbO7+(tO&@{Q`O7+(tO&AZQ`O7+${O&AfQhO7+'_OLvQbO7+'_O%!WQ`O7+'_OOQW-E<W-E<WO&BPQhO,5>tO!5QQfO'#DqOOQW,5>t,5>tO&BZQhO1G/vO!2eQgO1G/wO&BcQ`O7+%`O&BkQ`O'#EsO&BvQfO'#EsOOQU'#IZ'#IZO&BvQfO,5;^OOQ_,5;^,5;^O&CQQ`O,5;^O&CVQfO,5;^O&CgQhO7+'nO&FdQ$QO7+'sO&FkQ$QO7+'sO&FrQ$QO7+'sO&FyQbO'#GYOOQQ'#Ib'#IbO&HsQbO,5<sOOQV,5<s,5<sO&HzQbO,5<sO!$SQ`O'#KiOOQV7+)R7+)RO&IRQ`O7+)RO&IZQbO,5<{O&IfQbO,5<{O&ItQ`O'#KdO&JSQ`O'#GvO!H}Q`O'#GvO&JXQ`O'#KdOOQO'#Kc'#KcO&JaQ`O,5=aOOQO'#D['#D[O%HnQbO'#KfO&JfQ`O'#KfOLvQbO'#KfOOQO'#Ke'#KeO&JqQ`O,5=cO&JvQ`O'#GmO&KOQ`O'#GnO&KTQ`O'#GnO&K]Q`O'#KaOOQO'#K`'#K`OOQO,5=V,5=VO&KkQ`O7+(eO&KpQ`O'#KhO&LOQ`O'#G}O$!_Q`O'#G}O&LaQ`O'#KhOOQO'#Kg'#KgO&LiQ`O,5=hO&LnQbO'#JVOOQQ,59h,59hO&MVQ`O7+(pOOQV7+(w7+(wO&MbQ`O7+(wO&MjQ`O7+(wO&MeQ`O7+(wO' YQfO'#EWO' dQ`O'#GgO' lQfO'#K_OOQO'#Gi'#GiO' sQ`O'#K_OOQO'#K^'#K^O' {Q`O,5=QO'!QQ`O'#JOO'!bQfO'#GhO'!iQ`O'#JdO'!wQ`O'#GhOOQV7+(r7+(rO'#PQ`O7+(rOLvQbO7+(rO'#XQbO'#IdO'#pQbO1G2gOOQQ1G2g1G2gO'#xQbO1G2gO'$TQbO1G2gO'$cQbO1G2gO'#pQbO1G2gOOQQ,5<|,5<|OLvQbO,5<}O'$nQ`O,5=OO'$sQ`O7+(tO'%OQhO7+(xO'%YQ`O7+(xOOQV7+(x7+(xO0|QgO7+(xOLvQbO7+(xO'%eQ`O'#ImO'%oQ`O,5AYOOQO1G3d1G3dOOQO1G3a1G3aOOQO1G3c1G3cOOQO1G3e1G3eOOQO1G3f1G3fOOQO1G3b1G3bO'%wQ`O7+)SOOQ_<<KU<<KUO!2eQgO<<KYOLvQbO,59fOOQQ,59f,59fO'&SQfO'#InO'&vQbO,5?pO'&vQbO,5?pOOQZ1G/P1G/PO')nQ$QO,5:{O')uQ$QO,5:}OOQ[-E<V-E<VOOQ_1G0f1G0fOOQ_1G0r1G0rOOQ_1G0s1G0sO')|QhO<<JuO'*TQ`O<<JuO'*]QhO1G4cOOQW<<Ju<<JuO'*jQgO<<JuOOQW<<Jv<<JvO',xQaO7+%iO'-|Q`O,5>qOOQO-E<T-E<TOOQP7+%j7+%jO!5QQfO,5:iO'.[Q`O'#IWO'.pQ`O,5@XOOQP1G0S1G0SOOQO,5:i,5:iO'.xQ`O,5:iO&2YQ`O,5:iOLvQbO,5<[O'.}QaO,5<[O'/]QaO7+'aO0|QgO1G1{O'/hQhO1G1{OOQO,5>z,5>zOOQO-E<^-E<^O'/rQ`O1G2UOOQQ1G2U1G2UOOQV7+'}7+'}O!6^Q`O1G2dO'/wQ`O1G2vO$$OQbO1G2dO'0PQ`O1G2vO!5XQ`O1G2vO'0UQ`O<<L^O$$RQ`O<<L^O'0dQ`O<<HgOOQV<<K]<<K]OOQV<<Lm<<LmO'0oQ`O<<LmOOQV<<La<<LaO&#qQ`O<<LaO$'bQ`O<<LaO$'_Q`O<<LaOOQV<<LP<<LPO'0wQ`O<<LPO%K`Q`O<<LPO'0|Q`O<<LPOOQV<<LU<<LUO%K`Q`O<<LUOOQV<<LW<<LWO%LOQ`O<<LWO'1UQ`O<<L[OLvQbO<<L[O'1aQ`O<<L[OOQV<<L^<<L^O'1fQ`O<<L^OLvQbO<<L^O'1nQ`O<<LnOLvQbO<<LnO'1yQ`O<<LnOOQ_<<He<<HeOOQO7+,a7+,aO'2OQbO'#IpO'2YQ`O,5A_OOQZ1G3n1G3nO'4qQkO7+)WOOQZ7+$h7+$hOLvQbO7+)WO'4xQkO7+)WO#ASQ`O7+)WO'5SQkO7+)dO'7fQ`O,5?^OOQO-E<p-E<pO'7qQhO7+)hO'7xQbO,5>iOOQO<<G|<<G|O'8TQbO'#IoO'8`QbO,5A]OOQQ7+)X7+)XO'8hQ`O,5AaO'8pQbO,5>WO':_QbO'#IqO'8hQ`O,5AaOOQZ1G3q1G3qOOQZ1G3w1G3wO&IZQbO,5<{O':iQkO1G2uO#AfQbO1G3vOOQZ1G3v1G3vOOQQ<<Hh<<HhOLvQbO<<L`OOQV<<L`<<L`O'$sQ`O<<L`O'<{Q`O<<L`O&#qQ`O<<L`OOQV<<Hg<<HgO0|QgO<<HgO%!WQ`O<<JyOOQW<<Jy<<JyO'=TQ`O,5:]O'=]QhO7+%bO'=eQhO7+%cOOQ_<<Hz<<HzO0|QgO,5;_O'=oQ`O,5;_O'=tQgO'#EuO'@VQ`O,5;_OOQU-E<X-E<XO'@bQ`O1G0xOOQ_1G0x1G0xO&BvQfO1G0xOOQ_<<KY<<KYO'@gQ`O'#JvO'@oQ`O'#GTO'@tQ`O<<K_O'@|Q$QO<<K_O'ATQ`O<<K_O'AYQ`O<<K_O'AbQ$QO<<K_O'AiQ`O<<K_O'AqQ$QO<<K_OOQV<<K_<<K_OOQQ-E<`-E<`OOQV1G2_1G2_O'AxQbO1G2_O'BPQ`O<<LmO'BUQ`O,5AOOLvQbO,5=bO'B^Q`O,5=bO'BcQ`O'#IhO'BUQ`O,5AOOOQV1G2{1G2{O'BwQ`O,5AQOLvQbO,5AQO'CSQbO'#IiO'C^Q`O,5AQOOQO1G2}1G2}O'CfQ`O,5=XOOQO,5=Y,5=YO'CkQbO'#IgO'DqQ`O,5@{O'EPQ`O,5ASO0|QgO,5=iO'EXQ`O,5=iO'EdQ`O,5=iO'EuQ`O'#IjO'EPQ`O,5ASOOQV1G3S1G3SO%LTQbO'#IRO'FZQbO,5?qOOQV<<L[<<L[O'FrQ`O<<L[OOQV<<Lc<<LcO'FwQ`O<<LcO'F|Q`O,5=SO'HtQfO,5:rO'H{Q`O,5=SO'ITQbO,5=RO'I[Q`O,5@yO'IdQ`O,5@yO'KcQfO'#IeO'I[Q`O,5@yOOQO1G2l1G2lO'KpQ`O,5=ROOQO,5=S,5=SO'KxQ`O,5=SO'K}Q`O<<L^O'L]Q`O,5?OO'LnQbO,5?ZO'LyQbO,5?OO'MXQbO,5?OOOQQ,5?O,5?OOOQQ-E<b-E<bOOQQ7+(R7+(RO'MdQbO7+(RO'MlQbO1G2iOLvQbO1G2jOOQV<<Ld<<LdO!%kQ`O<<LdO0|QgO<<LdO'MwQhO<<LdO'NRQ`O<<LdOOQO,5?X,5?XOOQO-E<k-E<kOOQV<<Ln<<LnO0|QgO<<LnO&CgQhOAN@tO'N^QbO1G/QOOQS'#He'#HeO'NiQbO,5?YOOQQ,5?Y,5?YO'NtQbO,5?YO( PQdO,5?YOOQQ-E<l-E<lO( XQbO1G5[OOQ[1G0g1G0gOOQ[1G5z1G5zO(#mQ$QO1G0iO(#zQ$QO1G0iOOQWAN@aAN@aO($RQhOAN@aO($YQ`OAN@aO($bQ`O1G0TOOQO,5>r,5>rOOQO-E<U-E<UO!5QQfO1G0TOOQO1G0T1G0TO($mQ`O1G0TO($rQaO1G1vOLvQbO1G1vO($}QhO7+'gO$$OQbO7+(OO(%XQ`O7+(bO!5XQ`O7+(bO(%^Q`O7+(OO$$RQ`O7+(OOLvQbO7+(bOOQVANAxANAxO(%iQ`OANAxOLvQbOANAxO(%qQ`OANAxOOQVAN>RAN>RO0|QgOAN>RO(&PQ`OANBXOOQVANA{ANA{O&#qQ`OANA{O$'bQ`OANA{OOQVANAkANAkO(&UQ`OANAkOOQVANApANApOOQVANArANArOOQVANAvANAvO(&ZQ`OANAvO(&`Q`OANAvOLvQbOANAvO(&kQ`OANAxOOQVANBYANBYO0|QgOANBYO(&yQ`OANBYOLvQbOANBYO('UQ`O'#HjOOQO,5?[,5?[OOQO-E<n-E<nO()pQkO<<LrOLvQbO<<LrO()wQkO<<LrOOQZ<<MS<<MSO(*RQbO'#KxOOQQ'#Kw'#KwO(*ZQbO1G4TOOQQ,5?Z,5?ZOOQQ-E<m-E<mO(*`Q`O1G6{O(*hQ`O1G3rOOQO1G3r1G3rO'8wQbO,5?]OOQO'#Hn'#HnOOQO,5?],5?]OOQO-E<o-E<oOOQZ7+)b7+)bO'$sQ`OANAzOOQVANAzANAzO&#qQ`OANAzOLvQbOANAzO(*sQhOAN>ROOQWAN@eAN@eO!2eQgO1G/wO(*zQhO1G1}O(.^QnO1G0yO0|QgO1G0yOOQO,5;a,5;aO(.hQ`O1G0yP(.mQ`O'#E]P&BvQfO'#I[OOQ_7+&d7+&dO(.xQ`O7+&dO!:SQ`O,5<oOOQ[,5>{,5>{O(.}Q`OAN@yO(/SQ`OAN@yOOQ[-E<_-E<_OOQVAN@yAN@yO(/[Q`OAN@yO(/dQ`OAN@yOOQV7+'y7+'yOOQVANBXANBXO(/lQ`O1G6jO(/tQ`O1G2|OLvQbO1G2|O&ItQ`O,5?SOOQO,5?S,5?SOOQO-E<f-E<fO(0PQ`O1G6lO(0XQ`O1G6lO%HnQbO,5?TO(0dQ`O,5?TOLvQbO,5?TOOQO-E<g-E<gO(0oQ`O'#KbOOQO1G2s1G2sOOQO,5?R,5?ROOQO-E<e-E<eO(1QQ`O1G6nO(1YQhO1G3TO0|QgO1G3TO(1dQ`O1G3TO&KpQ`O,5?UOOQO,5?U,5?UOOQO-E<h-E<hOOQQ,5>m,5>mOOQQ-E<P-E<POOQVANA}ANA}O(1oQ`O1G2nOOQO1G2n1G2nO(2PQ`O1G2nO(2UQ`O1G2mOOQO1G2m1G2mO(2aQ`O1G6eO(2iQfO,5?POOQO'#Gj'#GjOOQO,5?P,5?PO(2pQ`O,5?POOQO-E<c-E<cO(3OQbO1G2mO(3VQbO1G4jO(3bQbO1G4jO(3pQbO1G4jOOQQ1G4j1G4jOOQQ<<Km<<KmO(3{QbO7+(UO(4ZQ`OANBOO(4`QhOANBOOOQVANBOANBOO!%kQ`OANBOO0|QgOANBOO(4jQhOANBYOOQ_G26`G26`OOQQ1G4t1G4tOOQ[7+&T7+&TO(4qQ`O7+&TO(4|Q$QO7+&TOOQWG25{G25{O(5ZQ`O7+%oO!5QQfO7+%oO(5fQaO7+'bO(5qQ`O<<KjO$$RQ`O<<KjOLvQbO<<K|O(5|Q`O<<K|OOQQ<<Kj<<KjO(6RQ`O<<KjOLvQbO<<KjO(6WQ`O<<K|OOQVG27dG27dO(6`Q`OG27dO(6nQ`OG27dOLvQbOG27dO(6vQhOG23mOOQVG27sG27sOOQVG27gG27gO&#qQ`OG27gOOQVG27VG27VOOQVG27bG27bO(6}Q`OG27bO(7SQ`OG27bO(7_QhOG27tOOQVG27tG27tO0|QgOG27tO(7fQ`OG27tO(7qQkOANB^OLvQbOANB^O(:TQbO'#IsO(:cQbO,5AdOOQZ7+)o7+)oOOQO1G4w1G4wOOQVG27fG27fO&#qQ`OG27fO'$sQ`OG27fOOQVG23mG23mO(:kQhO7+%cO(:uQfO7+&eO(<fQhO7+'iO(=YQnO7+&eO0|QgO7+&eP0|QgO,5;_P(>cQ`O,5;_P(>hQ`O,5;_OOQ_<<JO<<JOOOQO1G2Z1G2ZOOQVG26eG26eO(>sQ`OG26eP'A]Q`O'#IaO(>xQ`O7+(hOOQO1G4n1G4nO(?TQ`O7+,WO(?]Q`O1G4oOLvQbO1G4oO'CfQ`O'#IfO(?hQ`O,5@|O(?yQhO7+(oO0|QgO7+(oOOQO1G4p1G4pOOQO7+(Y7+(YOOQO1G4k1G4kO(@TQ`O1G4kO(@cQ`O7+(XOOQO7+(X7+(XO(AVQdO<<KpOOQVG27jG27jO!%kQ`OG27jO(AaQ`OG27jO(AfQhOG27jOOQ[<<Io<<IoO(ApQ`O<<IoO(A{Q`O<<IZOOQQANAUANAUO(BWQ`OANAUOLvQbOANAUO(B]Q`OANAUO(BhQ`OANAhOLvQbOANAhO(BpQ`OANAUOOQQANAhANAhOOQVLD-OLD-OO(B{Q`OLD-OO(CTQ`OLD-OOOQVLD)XLD)XOOQVLD-RLD-ROOQVLD,|LD,|O(CcQ`OLD,|OOQVLD-`LD-`O(ChQhOLD-`O(CoQgOLD-`O(EwQkOG27xOOQQ,5?_,5?_OOQQ-E<q-E<qOOQVLD-QLD-QO&#qQ`OLD-QO(HZQfO<<JPO(IzQhO<<KTO(JnQnO<<JPP(KwQhO1G0yP(LhQnO1G0yP(CoQgO1G0yP(LoQ`O1G0yOOQVLD,PLD,PO(LtQ`O7+*ZOOQO,5?Q,5?QOOQO-E<d-E<dO(MPQhO<<LZOOQS'#Ge'#GeOOQQANA[ANA[O(MZQdOANA[O(McQ`OLD-UOOQVLD-ULD-UO!%kQ`OLD-UOOQ[AN?ZAN?ZOOQQG26pG26pO(MhQ`OG26pO(MsQ`OG26pOLvQbOG26pOOQQG27SG27SO(MxQ`OG27SOOQV!$(!j!$(!jO(NQQ`O!$(!jOOQV!$(!h!$(!hOOQV!$(!z!$(!zO(NYQhO!$(!zOOQV!$(!l!$(!lO(NaQfOAN?kPOQU7+&e7+&eP)!QQhO7+&eP)#uQnO7+&eP(CoQgO7+&eOOQQG26vG26vOOQV!$(!p!$(!pO)%hQ`O!$(!pOOQQLD,[LD,[O)%mQ`OLD,[O)%rQ`OLD,[OOQQLD,nLD,nOOQV!)9FU!)9FUOOQV!)9Ff!)9FfPOQU<<JP<<JPP)%}QhO<<JPP)&kQnO<<JPOOQV!)9F[!)9F[OOQQ!$( v!$( vO)(^Q`O!$( vPOQUAN?kAN?kOOQQ!)9Eb!)9EbO)(cQhO'#CmO)(jQaO'#CmO))iQhO'#JOO)+OQaO'#JOO)+uQ`O'#DyO)+uQ`O'#DyO!2eQgO'#EvO),WQgO'#EzO),bQoO'#F]O)/oQgO'#FmO)/vQaO'#JOO)0mQoO'#FZO)1pQoO'#FdO)+uQ`O,5:eO)+uQ`O,5:eO!2eQgO,5;fO!2eQgO,5;iO!2eQgO,5;iO!2eQgO,5;iO!2eQgO,5;iO!2eQgO,5;iO!2eQgO,5;iO!2eQgO,5;iO!2eQgO,5;iO!2eQgO,5;iO!2eQgO,5;rO)2sQoO,5;wO)6QQhO,5;wO)6bQhO,5<XO)6lQgO,5<XO)8ZQhO'#JcO)8eQhO,5;uO)8oQoO,5<OO)9uQhO,5<OO)+uQ`O1G0PO):PQhO1G1QO!2eQgO1G1QO);qQhO1G1TO);{QhO1G1TO)=pQhO1G1TO)=wQhO1G1TO)?iQhO1G1TO)?pQhO1G1TO)AbQhO1G1TO)AiQhO1G1TO)ApQhO1G1^O)BQQhO1G1cO)BbQgO1G1sO)BiQhO1G1sO)BsQgO'#IYO)EOQhO1G1jO)EYQhO7+&lO)EdQhO7+'_O)EnQhO,5>tO)ExQhO1G/vO(CoQgO1G/wO)FQQ$QO,5:{O)HsQhO7+%bO)H{QhO7+%cO(CoQgO1G/wO)IVQhO7+%cO)IaQ`O'#DyO)IfQ`O'#FWO!2`QaO'#FmO)IkQaO'#DkO)IvQhO,5;fO)JQQ`O,5;fO#FhQaO,5:VO)JYQhO'#DpO)J_QhO,5:[O)JgQgO,5:[O)JnQ`O,5:]O)JvQ`O,5:]O!5QQfO'#DqO!5QQfO'#Dq",
    stateData:
      ")K_~O'kOSUOS'lPQ~OPpOQ!ROSVOTVOX!WO]RO^RO_RO`!YOc^Of!tOuVOvVOwVOz!QO|wO!P!ZO!QnO!T!]O!V!aO!Z![O!^!^O!`!_O!a!eO!c!`O!f!vO!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO$t!jO$v!kO$z!lO%O!mO%S!sO%e!xO%h!nO%m!oO%o!pO%s!qO%u!rO%x!uO%|!wO'p!TO'sQO'zWO(OUO(QeO(ckO(rbO(tfO~O'o!XO~P]O'l!yO~OcaXciXckXoaXziX!QaX!uaX!waX!{aX#OaX#RaX#ZaX#[aX#|aX'iaX'{aX(QaX(caX(daX(kaX(laX(maX(naX(oaX(paX(qaX(taX(uaX~O|aXYaX!naX!SaXyaX#caX#^aX~P%dOc'rXc'wXc(]Xo'rXz(]X|'rX!Q'rX!u'rX!w'rX!{'rX#O'rX#R'rX#Z'rX#['rX#|'rX'i'rX'{'rX(Q'rX(c'rX(d'rX(k'rX(l'rX(m'rX(n'rX(o'rX(p'rX(q'rX(t'rX(u'rXy'rX~OY'rX!n'rX!S'rX#c'rX#^'rX~P'wOt!{O'}!}O(P!{O~Oq#OO~Oc#PO~O]RO^RO_RO`RO'sQO~Oc#UO~Oc#WOo(vX|(vX!Q(vX!u(vX!w(vX!{(vX#O(vX#Z(vX#[(vX#|(vX'i(vX'{(vX(Q(vX(c(vX(d(vX(k(vX(l(vX(m(vX(n(vX(o(vX(p(vX(q(vX(t(vX(u(vXy(vX~O#R#VO~P+XO!w#XO~OPpOQ!ROSVOTVO]RO^RO_RO`!YOc^Of!tOuVOvVOwVOz!QO|wO!P!ZO!QnO!T!]O!V!aO!Z![O!^!^O!`!_O!a!eO!c!`O!f!vO!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO$t!jO$v!kO$z!lO%O!mO%S!sO%e!xO%h!nO%m!oO%o!pO%s!qO%u!rO%x!uO%|!wO'sQO'zWO(OUO(QeO(ckO(rbO(tfO~OPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO~P*qOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!s#eO!ukO!wmO!{iO#OkO#RgO#e!fO#o#fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO~P*qOo#yO!Q#{O!u#zO!w$OO!{#kO#O#zO#Z#yO#[#vO#|$PO'i#nO'{#hO(Q#hO(c#zO(d#mO(k#iO(l#iO(m#jO(n#jO(o#lO(p#oO(q#}O(t#iO(u#gO~OPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUOo$PX|$PX!Q$PX!u$PX!w$PX!{$PX#O$PX#Z$PX#[$PX#|$PX'i$PX'{$PX(Q$PX(c$PX(d$PX(k$PX(l$PX(m$PX(n$PX(o$PX(p$PX(q$PX(t$PX(u$PXY$PX!n$PX!S$PXy$PX#c$PX#^$PX~P*qOY(vX!n(vX!S(vXz(vX#c(vX#^(vX~P+XOPpOQ!ROSVOTVOY$TOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'p!TO'zWO(OUO(QeO(ckO(rbO(tfO~P*qOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!S$YO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'p!TO'zWO(OUO(QeO(ckO(tfO~P*qOQ!ROSVOTVO]$tO^$[O_>qO`>qOc$bOuVOvVOwVO!Q$fO!V$pO!r$uO!u$kO!w$hO!{$iO's$ZO(OUO(Q$]O(c$lO(d$mO~O!s$vOP(yP~P@bOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#]$yO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO~P*qOc$|Oz$zO~Oo(TX#Z(TX#[(TX#|(TX'i(TX'{(TX(d(TX(k(TX(l(TX(m(TX(n(TX(o(TX(p(TX(q(TX(u(TX~OP&VXQ&VXS&VXT&VX]&VX^&VX_&VX`&VXc&VXf&VXu&VXv&VXw&VXz&VX|&VX!P&VX!Q&VX!T&VX!V&VX!Z&VX!^&VX!`&VX!a&VX!c&VX!f&VX!u&VX!w&VX!{&VX#O&VX#R&VX#e&VX$O&VX$X&VX$Z&VX$m&VX$o&VX$q&VX$t&VX$v&VX$z&VX%O&VX%S&VX%e&VX%h&VX%m&VX%o&VX%s&VX%u&VX%x&VX%|&VX'h&VX's&VX'z&VX(O&VX(Q&VX(c&VX(r&VX(t&VXy&VX~PDmO|$}O!Q(TX!u(TX!w(TX!{(TX#O(TX(Q(TX(c(TX(t(TXy(TX~PDmOz%OO!T)]X!Z)]X!`)]X%O)]X%S)]X%u)]X~O|%PO~PJ_O!T%SO!`!rO$t%TO$z%UO%O%VO%S%]O%e%`O%h%XO%m%YO%o%ZO%s%[O%u!rO%x%^O%|%_O~O!Z%WO~PJ}O!T!rO!Z!rO!`!rO%O%bO%u!rO~O%S%]O~PLSOy%gO'p!TO~P-XOQ!RO]%|O^%jO_TO`TOc%oOf&SO!Q%vO!V&UO!Z&RO!w%wO!{%uO#R%xO$q&OO%O%bO%S&PO&o&VO's%kO'z%mO(t&TO~OQ!RO]&XO^&XO_&XO`&_Oc&ZO!Z&`O's&WO~O!T!OX!Z!OX!`!OX$t!OX$z!OX%O!OX%S!OX%e!OX%h!OX%m!OX%o!OX%s!OX%u!OX%x!OX%|!OX~P'wO!T!OX!Z!OX!`!OX$t!OX$z!OX%O!OX%S!OX%e!OX%h!OX%m!OX%o!OX%s!OX%u!OX%x!OX%|!OX%R!OX~O!Q&bO's!OXQ!OX]!OX^!OX_!OX`!OXc!OXf!OX!V!OX!w!OX!{!OX#R!OX$q!OX&o!OX'z!OX(t!OX~P! uOf&eO%O%bO%x%^O!T)]X!Z)]X!`)]X%O)]X%S)]X%u)]X~Oz!QO~P!$SO!V&hO's&fO!T)]X!Z)]X!`)]X%O)]X%S)]X%u)]X~Oz!QO~P!$xOz!QO~OPpOz!QO!a&kO~PJbOPpOQ!ROSVOTVO]>iO^>iO_>iO`>iOc>lOuVOvVOwVOz!QO!QnO!T#bO!V?wO!Z#aO!^!^O!`?yO!a?xO!c!`O!f&pO!u>oO!wmO!{>nO#O>oO#RgO#e!fO$O>rO$X>sO$Z!dO$m!gO$o!hO$q!iO's>gO'zWO(OUO(QeO(c>oO(tfO~Oo#yO~OPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfOo#}X|#}X#Z#}X#[#}X#|#}X'i#}X'{#}X(d#}X(k#}X(l#}X(m#}X(n#}X(o#}X(p#}X(q#}X(u#}XY#}X!n#}X!S#}Xy#}X#c#}X#^#}X~P*qOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfOo$WX|$WX#Z$WX#[$WX#|$WX'i$WX'{$WX(d$WX(k$WX(l$WX(m$WX(n$WX(o$WX(p$WX(q$WX(u$WXY$WX!n$WX!S$WXy$WX#c$WX#^$WX~P*qO'zWOo$YX|$YX!Q$YX!u$YX!w$YX!{$YX#O$YX#Z$YX#[$YX#|$YX'i$YX'{$YX(Q$YX(c$YX(d$YX(k$YX(l$YX(m$YX(n$YX(o$YX(p$YX(q$YX(t$YX(u$YXY$YX!n$YX!S$YXy$YXz$YX#c$YX#^$YX~OPpO~OPpOQ!ROSVOTVO]>iO^>iO_>iO`>iOc>lOuVOvVOwVOz!QO!QnO!T#bO!V?wO!Z#aO!^!^O!`?yO!a?xO!c!`O!u>oO!wmO!{>nO#O>oO#RgO#e!fO$O>rO$X>sO$Z!dO$m!gO$o!hO$q!iO's>gO'zWO(OUO(QeO(c>oO(tfO~O!s&zO~P@bO's&fO~O#R&|O~O(OUOz)OX|)OX!T)OX!Z)OX!`)OX%O)OX%S)OX%u)OX~O`'PO~P!5cO's'QO~O^'VO's&fO~OQ'XO]%|O^%jO_TO`TOc%oOf&SO!Q%vO!V&UO!Z&RO!w%wO!{%uO$q&OO%O%bO%S&PO&o&VO's%kO'z%mO(t&TO~O#R'YO~P!6fO!s'_O~P@bO]'aO^'aO_'aO`'aOc'iOz'fO's'`O(t'gO~O!r'nO!s'mO's&fO~O'l!yO'm'oO'n'qO~Ot!{O'}'sO(P!{O~Oz!QO$m'uO$o'vO$q'wO~OQ'yO](Za^(Za_(Za`(Za's(Za~Oz(QO!Q(OO!w(PO~OQ'yO~OP&VaQ&VaS&VaT&Va]&Va^&Va_&Va`&Vac&Vaf&Vau&Vav&Vaw&Vaz&Va|&Va!P&Va!Q&Va!T&Va!V&Va!Z&Va!^&Va!`&Va!a&Va!c&Va!f&Va!u&Va!w&Va!{&Va#O&Va#R&Va#e&Va$O&Va$X&Va$Z&Va$m&Va$o&Va$q&Va$t&Va$v&Va$z&Va%O&Va%S&Va%e&Va%h&Va%m&Va%o&Va%s&Va%u&Va%x&Va%|&Va'h&Va's&Va'z&Va(O&Va(Q&Va(c&Va(r&Va(t&Vay&Va~PDmO|(WO!Q(TX!u(TX!w(TX!{(TX#O(TX(Q(TX(c(TX(t(TXy(TX~PDmO#R(XOY(vX!n(vX!S(vXz(vX#c(vX#^(vX~P+XO!Q#{O!w$OO(q#}O(u#gOo#ja|#ja!u#ja!{#ja#O#ja#Z#ja#[#ja#|#ja'i#ja'{#ja(Q#ja(c#ja(d#ja(k#ja(l#ja(m#ja(n#ja(o#ja(p#ja(t#jaY#ja!n#ja!S#jay#jaz#ja#c#ja#^#ja~OPpOz!QO!a&kO~O|#naY#na!n#na!S#nay#na#c#na#^#na~P5pO!T(ZO!s(ZO~OPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUOo$Pa|$Pa!Q$Pa!u$Pa!w$Pa!{$Pa#O$Pa#Z$Pa#[$Pa#|$Pa'i$Pa'{$Pa(Q$Pa(c$Pa(d$Pa(k$Pa(l$Pa(m$Pa(n$Pa(o$Pa(p$Pa(q$Pa(t$Pa(u$PaY$Pa!n$Pa!S$Pay$Pa#c$Pa#^$Pa~P*qOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(rbO(tfO!S(wP~P*qOw(lO$T(mO's(kO~O!Q#{O!w$OO!{#kO'i#nO'{#hO(Q#hO(d#mO(k#iO(l#iO(m#jO(n#jO(o#lO(p#oO(q#}O(t#iO(u#gO!u$Pa#O$Pa#|$Pa(c$Pa~Oo#yO#Z#yO#[#vO|$PaY$Pa!n$Pa!S$Pay$Pa#c$Pa#^$Pa~P!ISOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(rbO(tfO~P*qO|(sO!n(qOY(xX~P5pOY(tO~OPpOQ!ROSVOTVOY(tOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'p!TO'zWO(OUO(QeO(ckO(rbO(tfO~P*qO!S(zO!n(xO~P5pOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'p!TO'zWO(OUO(QeO(ckO(tfO~P*qOckXziX!QiX!uaX#OaX#RaX(caX~OP!UXq!UX!n!UX(b!UX(d!UX!R!UXo!UX|!UX!S!UXY!UX!c!UX#^!UXy!UX~P#%POc'wXz(]X!Q(]X!u'rX#O'rX#R'rX(c'rX~OP!iXq!iX!n!iX(d!iX!R!iXo!iX|!iX!S!iXY!iX!c!iX#^!iXy!iX~P#&eOT(|Ow(|O~O!u(}O#O(}O(c(}OP!gXq!gX!n!gX(d!gX!R!gXo!gX|!gX!S!gXY!gX!c!gX#^!gXy!gX~O]>jO^>jO_>qO`>qO's>hO~Oc)QO~O(b)ROP(YXq(YX!n(YX(d(YX!R(YXo(YX|(YX!S(YXY(YX!c(YX#^(YXy(YX~O!s&zO!S(^P~P@bOz)WO!Q)VO~O!s&zOY(^P~P@bO!s)[O~P@bO!u(}O#O(}O#R(XO(c(}O~OQ!ROSVOTVO]&XO^&XO_&XO`&_Oc&ZOuVOvVOwVO's&WO(OUO(Q$]O~OP(WXq(WX!n(WX(d(WX!R(WXo(WX|(WX!S(WXY(WX!c(WX#^(WXy(WX~P#+eOq)`O(d)_OP$cX!n$cX~O!n)aOP(zX~OP)cO~OP!jXq!jX!n!jX(d!jX!R!jXo!jX|!jX!S!jXY!jX!c!jX#^!jXy!jX~P#&eO|$aaY$aa!n$aa!S$aay$aa#c$aa#^$aa~P5pOw)jO!u)kO's)gO(rbOy({P~OQ!RO]&XO^&XO_&XO`)xOc&ZOf!tO|wO!P!ZO!T)yO!Z){O!`!rO!f!vO$t!jO$v!kO$z!lO%O!mO%R)zO%S!sO%e!xO%h!nO%m!oO%o!pO%s!qO%u!rO%x!uO%|!wO'p!TO's&WO(rbO~Oy)uO~P#/nO|)|O~PJ_O%S)}O~PLSO!V*OO's&fO~PJbO`*RO~P!5cO%O%bO%x*TO~PJbO!r*_O!s*^O's&fO~Oy&WX~P5pOy*aO~P-XOy*aO~Oy*aO'p!TO~P-XOQhXchXc'wX!QhX#RhX#|hX'{hX~ORhXzhX$qhX%`hXohX|hX!uhX!whX!{hX#OhX#ZhX#[hX'ihX(QhX(chX(dhX(khX(lhX(mhX(nhX(ohX(phX(qhX(thX(uhX!ShX!nhXYhXPhXyhXqhX#chX#^hX~P#3jOQiXciXckX!QiX#RiX'{iX!SiX!niX~ORiX#|iXziX$qiX%`iXoiX|iX!uiX!wiX!{iX#OiX#ZiX#[iX'iiX(QiX(ciX(diX(kiX(liX(miX(niX(oiX(piX(qiX(tiX(uiXYiXqiXPiXyiX#ciX#^iX~P#6^O]*dO^*dO_*dO`*dO's%kO~OR'tX#|'tX'{'tXz'tX$q'tX%`'tXo'tX|'tX!u'tX!w'tX!{'tX#O'tX#Z'tX#['tX'i'tX(Q'tX(c'tX(d'tX(k'tX(l'tX(m'tX(n'tX(o'tX(p'tX(q'tX(t'tX(u'tX!S'tX!n'tXY'tXP'tXy'tXq'tX#c'tX#^'tX~OQ'yOc*hO!Q*iO#R*kO~P#9cOc*mO~Oc*nO!Q'tX~P#9cO]]O^]O_]O`]O's'QO~OQ!RO]%|O^%jO_TO`TOc%oO%O%bO's%kO~O!Z*sO%S*qO~P#<tO!s*vO~PLvO!S*yO~PLvO'{*{O~OR*}O#|+OO'{*|O~OQgXRgXcgXc'wX!QgX#RgX#|gX'{gXzgX$qgX%`gXogX|gX!ugX!wgX!{gX#OgX#ZgX#[gX'igX(QgX(cgX(dgX(kgX(lgX(mgX(ngX(ogX(pgX(qgX(tgX(ugX!SgX!ngXYgXPgXygXqgX#cgX#^gX~Oc+PO~OQ+QO~O!Q+RO~O%S*qO~O%O%bO%S*qO~O!Q+VO!T+[O!Z&RO!w+YO$q+XO%S&PO(s+ZO(u+UO~P#<tO!T+^O!s+^O~OYaXckXoaXPaXqaX!naX(daX#RaX!RaX|aX!SaX!caX#^aXyaX~OzaX!QaX!waX~P#B[OY'rXc'wXo'rXz'rX!Q'rX!w'rXP'rXq'rX!n'rX(d'rX#R'rX!R'rX|'rX#|'rX!S'rX!c'rX#^'rXy'rX~O]&XO^&XO_&XO`&_O's&WO~Oc+aO~Oo+cOz(QO!Q(OO!w(POY[X~OY+eO~O!Q(OO~O]+fO_+fO`+fO!R+gO~Oz%OO|)|O~O#R+hO~P!6fOq+kO~OPpOz!QO~OPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#]+pO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO~P*qO'i+rO~Oo?QO!Q#{O!u?RO!w$OO!{#kO#O?RO#Z?QO#[>}O#|$PO'{#hO(Q#hO(c?RO(d#mO(k#iO(l#iO(m#jO(n#jO(o#lO(p#oO(q#}O(t#iO(u#gO~O'i+sOz(VX~P#IWO|#}aY#}a!n#}a!S#}ay#}a#c#}a#^#}a~P5pOPpOQ!ROSVOTVOc^Oq#OOuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfOo$Wa|$Wa#Z$Wa#[$Wa#|$Wa'i$Wa'{$Wa(d$Wa(k$Wa(l$Wa(m$Wa(n$Wa(o$Wa(p$Wa(q$Wa(u$WaY$Wa!n$Wa!S$Way$Wa#c$Wa#^$Wa~P*qO|$WaY$Wa!n$Wa!S$Way$Wa#c$Wa#^$Wa~P5pOz+wO'i#nO~P#IWO!R+zO(d)_O~Oz(QO!Q(OO~O's,OO~Oz,QO|,RO~O],UO's,SO~OQ,VOz,WO|,ZO!Q,XO%`,YO~OQ,VOz,WO%`,YO~OQ,VOz,bO%`,YO~OQ,VOo,gOq,fO|,jO%`,YO~OQ,VO!Q,lO~OQ!RO]%|O_TO`TOc%oOf&SO!Q%vO!V&UO!Z&RO!w%wO!{%uO#R%xO$q&OO%O%bO%S&PO&o&VO's%kO'z%mO(t&TO~OR,tO^,oO!T,uO(rbO~P$$WOz&lX%`&lX'{&lX~PLvOz,QO$q,zO%`,YO'{*|O~Of&SO!Q%vO!V&UO!Z&RO!w%wO!{%uO#R+hO$q&OO%S&PO&o&VO'z%mO(t&TO~P#<tOQ,VOq,fOz,QO%`,YO~Oo-QOq-RO|-PO(d)_O~OckX|!UX#|aXy!UX!n!UX~Oc'wX|)_X#|'rXy)_X!n)_X~Oc-TO~O]&XO^&XO_&XO`&_Oz'fO's'`O(t-YO~Oy)aP~P!8RO#|-_O~O|-`O~Oq-aO~O'l!yO'm'oO'n-cO~Oc-gO~OSVOTVOuVOvVOwVOz!QO(OUO(Q-jO~PLvOS-vOT-vO^-rOc-vOo-vOq-vOu-vOw-vOz(QO|-vO!Q(OO!n-vO!u-vO!w(PO!{-tO#O-vO#R-vO#U-vO#Z-vO#[-vO#]-vO#^-vO'i-uO'z%mO'{-xO(OUO(Q-sO(b-vO(d-tO(i-wO(k-sO(l-sO(m-tO(n-tO(o-tO(p-uO(q-vO(r-vO(s-vO(t-xO(u-yO~O!S-|O~P$*nOY.OO~P$*nOy.QO~P$*nOo(fX#Z(fX#[(fX#|(fX'i(fX'{(fX(d(fX(k(fX(l(fX(m(fX(n(fX(o(fX(p(fX(q(fX(u(fX~O|.RO!Q(fX!u(fX!w(fX!{(fX#O(fX(Q(fX(c(fX(t(fXy(fX~P$-vOP$riQ$riS$riT$ri]$ri^$ri_$ri`$ric$rif$riu$riv$riw$riz$ri|$ri!P$ri!Q$ri!T$ri!V$ri!Z$ri!^$ri!`$ri!a$ri!c$ri!f$ri!u$ri!w$ri!{$ri#O$ri#R$ri#e$ri$O$ri$X$ri$Z$ri$m$ri$o$ri$q$ri$t$ri$v$ri$z$ri%O$ri%S$ri%e$ri%h$ri%m$ri%o$ri%s$ri%u$ri%x$ri%|$ri'h$ri's$ri'z$ri(O$ri(Q$ri(c$ri(r$ri(t$riy$ri~P$-vOY.SO~O|#niY#ni!n#ni!S#niy#ni#c#ni#^#ni~P5pO!Q#{O!w$OO(k#iO(l#iO(q#}O(t#iO(u#gOo#qi|#qi!u#qi!{#qi#O#qi#Z#qi#[#qi#|#qi'i#qi(c#qi(d#qi(m#qi(n#qi(o#qi(p#qiY#qi!n#qi!S#qiy#qi#c#qi#^#qi~O'{#qi(Q#qi~P$4WO!Q#{O!w$OO(q#}O(u#gOo#qi|#qi!u#qi!{#qi#O#qi#Z#qi#[#qi#|#qi'i#qi(c#qi(d#qi(m#qi(n#qi(o#qi(p#qiY#qi!n#qi!S#qiy#qi#c#qi#^#qi~O'{#qi(Q#qi(k#qi(l#qi(t#qiz#qi~P$6[O'{#hO(Q#hO~P$4WO!Q#{O!w$OO'{#hO(Q#hO(k#iO(l#iO(m#jO(n#jO(q#}O(t#iO(u#gOo#qi|#qi!u#qi#O#qi#Z#qi#[#qi#|#qi'i#qi(c#qi(d#qi(o#qi(p#qiY#qi!n#qi!S#qiy#qi#c#qi#^#qi~O!{#qi~P$8mO!{#kO~P$8mO!Q#{O!w$OO!{#kO'{#hO(Q#hO(k#iO(l#iO(m#jO(n#jO(o#lO(q#}O(t#iO(u#gOo#qi|#qi!u#qi#O#qi#Z#qi#[#qi#|#qi'i#qi(c#qi(p#qiY#qi!n#qi!S#qiy#qi#c#qi#^#qi~O(d#qi~P$:xO(d#mO~P$:xO!Q#{O!w$OO!{#kO#[#vO'{#hO(Q#hO(d#mO(k#iO(l#iO(m#jO(n#jO(o#lO(q#}O(t#iO(u#gOo#qi|#qi!u#qi#O#qi#Z#qi#|#qi(c#qi(p#qiY#qi!n#qi!S#qiy#qi#c#qi#^#qi~O'i#qi~P$=TO'i#nO~P$=TO!Q#{O!w$OO!{#kO'i#nO'{#hO(Q#hO(d#mO(k#iO(l#iO(m#jO(n#jO(o#lO(p#oO(q#}O(t#iO(u#gO!u#zi#O#zi#|#zi(c#zi~Oo#yO#Z#yO#[#vO|#ziY#zi!n#zi!S#ziy#zi#c#zi#^#zi~P$?`O!Q#{O!w$OO!{#kO'i#nO'{#hO(Q#hO(d#mO(k#iO(l#iO(m#jO(n#jO(o#lO(p#oO(q#}O(t#iO(u#gO!u$Pi#O$Pi#|$Pi(c$Pi~Oo#yO#Z#yO#[#vO|$PiY$Pi!n$Pi!S$Piy$Pi#c$Pi#^$Pi~P$AdO!n(qO!S(xX~P5pO!S.VO~OY.WO~P5pO|.YO!n(qOY(xa~P5pOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(rbO(tfOY'PX!n'PX!S'PX~P*qO!n(qOY(xa!S(xa~OPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V._O!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO~P*qO|.YO!n(qOY(xX~P5pOY.aO~OPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO!S'QX!n'QX~P*qO!S.dO!n(xO~O!S.fO!n(xO~P5pOP!kaq!ka!n!ka!uba#Oba#Rba(cba(d!ka!R!kao!ka|!ka!S!kaY!ka!c!ka#^!kay!ka~O!n.kO(d)_O!S(_XY(_X~O!S.mO~O!r.vO!s.uO!u.rO's.oOy(`P~OY.wO~O(d)_OP#Paq#Pa!n#Pa!R#Pao#Pa|#Pa!S#PaY#Pa!c#Pa#^#Pay#Pa~O!s.}OP'RX!n'RX~P@bO!n)aOP(za~Oq/PO(d)_OP$ca!n$ca~Oz!QO'{*|O~Oq!tXyaX!naX~Ow/SO's)gO(rbO~Oq/TO~O!n/VOy(|X~Oy/XO~OQ!RO]&XO^&XO_&XO`)xOc&ZOf!tO|wO!P!ZO!T)yO!Z){O!`!rO!f!vO$t!jO$v!kO$z!lO%O!mO%R)zO%S!sO%e!xO%h!nO%m!oO%o!pO%s!qO%u!rO%x!uO%|!wO's&WO(rbO~O#R/[O~Oy/^O~P%#YOy/^O~P#/nO!Z/aO%R/`O~PJ}Oc'wX#R'rX~P! uO%S/bO%e/cO~O%e/cO~P!$SOq/eO~Oz,QO|/hO~O]/jO's,SO~Oz%OO|/kO~OQ,VOz,WO|/mO!Q,XO%`,YO~OQ,VOo/wO%`,YO~O|0QO~Oq0RO~O!s0TO's&fO~Oy&Wa~P5pOy0UO~Oy0UO~P-XOQ(]XR(]Xc'wXc(]X!Q(]X#R(]X#|(]X'{(]Xz(]X$q(]X%`(]Xo(]X|(]X!u(]X!w(]X!{(]X#O(]X#Z(]X#[(]X'i(]X(Q(]X(c(]X(d(]X(k(]X(l(]X(m(]X(n(]X(o(]X(p(]X(q(]X(t(]X(u(]X!S(]X!n(]XY(]XP(]Xy(]Xq(]X#c(]X#^(]X~O!S)fP~PLvO#]0]OR&Ya#|&Ya'{&Yaz&Ya$q&Ya%`&Yao&Ya|&Ya!Q&Ya!u&Ya!w&Ya!{&Ya#O&Ya#Z&Ya#[&Ya'i&Ya(Q&Ya(c&Ya(d&Ya(k&Ya(l&Ya(m&Ya(n&Ya(o&Ya(p&Ya(q&Ya(t&Ya(u&Ya!S&Ya!n&YaY&YaP&Yay&Yaq&Ya#c&Ya#^&Ya~OQ'yOc*hO!Q*iO~Oc*nO~O%S0bO~O%O%bO%S0bO~O'{*|OR&fa#|&faz&fa$q&fa%`&fao&fa|&fa!Q&fa!u&fa!w&fa!{&fa#O&fa#Z&fa#[&fa'i&fa(Q&fa(c&fa(d&fa(k&fa(l&fa(m&fa(n&fa(o&fa(p&fa(q&fa(t&fa(u&fa!S&fa!n&faY&faP&fay&faq&fa#c&fa#^&fa~O!s0eO'{*{O~PLvO!n0fO'{*|O!S)jX~O!S0hO~OY0iO|0jO'{*|O~O!Q+VO!T+[O!Z&RO!w+YO$q+XO%S&PO%|0lO'z%mO(s+ZO(u+UO~P#<tO'z%mOR)dP~OQ!RO]%|O^%jO_TO`TOc%oOf&SO!Q%vO!V0yO!Z&RO!w%wO!{%uO#O0uO#R%xO$q&OO%O%bO%S&PO&o&VO's0qO'z%mO(rbO(t&TO~O!S)hP~P%2aOR'uX#|'uX'{'uXz'uX$q'uX%`'uXo'uX|'uX!u'uX!w'uX!{'uX#O'uX#Z'uX#['uX'i'uX(Q'uX(c'uX(d'uX(k'uX(l'uX(m'uX(n'uX(o'uX(p'uX(q'uX(t'uX(u'uX!S'uX!n'uXY'uXP'uXy'uXq'uX#c'uX#^'uX~OQ'yOc*hO!Q*iO~P%4OOc*nO!Q'uX~P%4OOQ0|O~O!T1OO~O!T1PO~O!S1UO~OQ!ROc&ZO~P#DqOz,QO$q1ZO%`,YO'{*|O~Of&SO!Q%vO!V&UO!Z&RO!w%wO!{%uO#R1[O$q&OO%S&PO&o&VO'z%mO(t&TO~P#<tOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#]1`O#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO~P*qO|$aiY$ai!n$ai!S$aiy$ai#c$ai#^$ai~P5pO'i+rOz!da~O!f1dO~P!2eOP#xXQ#xXS#xXT#xX]#xX^#xX_#xX`#xXc#xXu#xXv#xXw#xXz#xX!Q#xX!T#xX!V#xX!Z#xX!^#xX!`#xX!a#xX!c#xX!u#xX!w#xX!{#xX#O#xX#R#xX#e#xX$O#xX$X#xX$Z#xX$m#xX$o#xX$q#xX's#xX'z#xX(O#xX(Q#xX(c#xX(t#xX~O!f1dO~P%;yOo1gO(d)_O~O#c1hOP!biQ!biS!biT!bi]!bi^!bi_!bi`!bic!bif!bio!biu!biv!biw!biz!bi|!bi!P!bi!Q!bi!T!bi!V!bi!Z!bi!^!bi!`!bi!a!bi!c!bi!f!bi!u!bi!w!bi!{!bi#O!bi#R!bi#Z!bi#[!bi#e!bi#|!bi$O!bi$X!bi$Z!bi$m!bi$o!bi$q!bi$t!bi$v!bi$z!bi%O!bi%S!bi%e!bi%h!bi%m!bi%o!bi%s!bi%u!bi%x!bi%|!bi'h!bi'i!bi's!bi'z!bi'{!bi(O!bi(Q!bi(c!bi(d!bi(k!bi(l!bi(m!bi(n!bi(o!bi(p!bi(q!bi(r!bi(t!bi(u!biY!bi!n!bi!S!biy!bi!r!bi!s!bi#^!bi~O|$WiY$Wi!n$Wi!S$Wiy$Wi#c$Wi#^$Wi~P5pOy1mO!s&zO'p!TO(rbO~P@bOz(QO~Oz1sO!Q1qO!w1rO~OQ!RO]&XO^&XO_&XO`)xOc&ZOf!tO|wO!P!ZO!T)yO!Z1yO!`!rO!f!vO$t!jO$v!kO$z!lO%O!mO%S!sO%e!xO%h!nO%m!oO%o!pO%s!qO%u!rO%x!uO%|!wO'p!TO's&WO(rbO~Oy1wO~P%EaO|!UX#|aX~O|1zO~O#|1{O~OR,tO^,vO!T,uO's'QO'z%mO(rbO~O`2UO!P!ZO's(kO(rbOy)VP~OQ!RO]%|O^%jO_TO`2UOc%oOf&SO!P!ZO!Q%vO!V&UO!Z&RO!w%wO!{%uO#R%xO$q&OO%O%bO%S&PO&o&VO's%kO'z%mO(rbO(t&TO~O!S)XP~P%HnOf&SO!Q%vO!V&UO!Z&RO!w%wO!{%uO#R%xO$q+XO%S&PO&o&VO'z%mO(t&TOz)SPo)SP|)SP~P#<tOz,WO~O|/mO%`,YO~O`2UO!P!ZO's,OO(rbOy)ZP~Oz,bO~O!Q+VO!T+[O!Z&RO!w+YO$q+XO%S&PO'z%mO(s+ZO(u+UO~P#<tOo/wO|2lO~Oo/wOq,fO|2lO%`,YO~OQ!ROSVOTVO]2wO^$[O_>qO`>qOc$bOuVOvVOwVO!Q$fO!r$uO!s2xO!u$kO!w$hO!{2pO#O2sO's$ZO'z%mO(OUO(Q$]O(c$lO(d$mO(rbO~O!V2yO!S)QP~P%M[Oz!QO|2{O#]2}O%`,YO~OR3QO!n3OO~P#3jO^3UO!T,uO's'QO'z%mO(rbO~OR3QOq,fO!n3OO'{*{O~Oq,fOQ'vXc'vX!Q'vX#R'vX'{'vX~OR3QOo3WO!n3OO#|'vX~P&!`OR3QOo3WO!n3OO~OR3QO!n3OO~O$q1ZO'{*|O~Oz,QO~Oo3^Oq3_O|3]O(d)_O~O!n3`Oy)bX~Oy3bO~O]&XO^&XO_&XO`&_Oz'fO's'`O(t3fO~O!V3gO's&fO~O!R3jO(d)_O~Oo3kOR'vX!n'vX~P&!`Oc*nOo3kOq,fOR'tX!n'tX'{'tX~O!n3mO'{*|OR'xX~O!n3mOR'xX~O!n3mO'{*{OR'xX~OT3oOw3oO~OR3pO~Oq3qOS(jXT(jX^(jXc(jXo(jXu(jXw(jXz(jX|(jX!Q(jX!S(jX!n(jX!u(jX!w(jX!{(jX#O(jX#R(jX#U(jX#Z(jX#[(jX#](jX#^(jX'i(jX'z(jX'{(jX(O(jX(Q(jX(b(jX(d(jX(i(jX(k(jX(l(jX(m(jX(n(jX(o(jX(p(jX(q(jX(r(jX(s(jX(t(jX(u(jXY(jXy(jX~O!Q3rO~O!S3tO~P$*nOY3uO~P$*nOy3vO~P$*nO|#nqY#nq!n#nq!S#nqy#nq#c#nq#^#nq~P5pO!n(qO!S(xa~P5pO!n(qOY(xi!S(xi~OPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V3xO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO~P*qOY'Pa!n'Pa!S'Pa~P5pOY3zO~P5pOY3zOo#yO~O|3{O!n(qOY(xa~P5pO!S'Qa!n'Qa~P5pO!S3|O!n(xO~OP!kiq!ki!n!ki!ubi#Obi#Rbi(cbi(d!ki!R!kio!ki|!ki!S!kiY!ki!c!ki#^!kiy!ki~O(d)_OP!yiq!yi!n!yi!R!yio!yi|!yi!S!yiY!yi!c!yi#^!yiy!yi~O!s&zO!S&yX!n&yXY&yX~P@bO!n.kO!S(_aY(_a~O!S4QO~Oq!tXy!UX!n!UX~Oq4RO~O!n4SOy(aX~Oy4UO~O's.oO~O!s4XO's.oO~O'{*|OP$ci!n$ci~Oq4YO(d)_OP$dX!n$dX~Oq4]O~Oy$ja!n$ja~P5pOw)jO!u)kO's)gO(rbOy'SX!n'SX~O!n/VOy(|a~Oy4cO~P%#YO%S4dO%e4eO~O%O%bO%e4eO%x*TO~PJbO!s4hO's&fO~O|4mO~O#|4nO~O|4sO%`,YO~Oz,WO|4sO!Q,XO%`,YO~Oo4|O~Oo4|O%`,YO~Oz!QO|5OO#]5QO%`,YO~Oq5SO~Oy5UO~Oc5VO~O'{*|O!S&]X!n&]X~O!n5WO!S)gX~O!S5YO~O#]5]OR&Yi#|&Yi'{&Yiz&Yi$q&Yi%`&Yio&Yi|&Yi!Q&Yi!u&Yi!w&Yi!{&Yi#O&Yi#Z&Yi#[&Yi'i&Yi(Q&Yi(c&Yi(d&Yi(k&Yi(l&Yi(m&Yi(n&Yi(o&Yi(p&Yi(q&Yi(t&Yi(u&Yi!S&Yi!n&YiY&YiP&Yiy&Yiq&Yi#c&Yi#^&Yi~O%S5_O~O'{*|OR&fi#|&fiz&fi$q&fi%`&fio&fi|&fi!Q&fi!u&fi!w&fi!{&fi#O&fi#Z&fi#[&fi'i&fi(Q&fi(c&fi(d&fi(k&fi(l&fi(m&fi(n&fi(o&fi(p&fi(q&fi(t&fi(u&fi!S&fi!n&fiY&fiP&fiy&fiq&fi#c&fi#^&fi~O!S'fX!n'fX~PLvO!n0fO!S)ja~OQ5dO~OR5eO'{*|O~O!n5fOR)eX~OR5hO~Oq!UX~P#6^O'{*|O!S&`X!n&`X~Oq5jO~O!n5kO!S)iX~O!S5mO~Oq5jO!S&mX!n&mX'{&mX~O!S5nO~OY5qO~O'{*|OR&gi#|&giz&gi$q&gi%`&gio&gi|&gi!Q&gi!u&gi!w&gi!{&gi#O&gi#Z&gi#[&gi'i&gi(Q&gi(c&gi(d&gi(k&gi(l&gi(m&gi(n&gi(o&gi(p&gi(q&gi(t&gi(u&gi!S&gi!n&giY&giP&giy&giq&gi#c&gi#^&gi~OY[i~P5pO!S5sO~O$q5tO'{*|O~Oz,QO$q5tO%`,YO'{*|O~Oo5zO|5yO'{*|O~O|$aqY$aq!n$aq!S$aqy$aq#c$aq#^$aq~P5pOz&|a'i&|a~P#IWO'i+rOz!di~Oz!QO!c!`O~O!c6TO#^6RO(d)_O~O!s&zO(rbO~P@bOy6XO~Oy6XO!s&zO'p!TO(rbO~P@bOz!QO'i#nO~P#IWOS-vOT-vO^6[Oc-vOo-vOq-vOu-vOw-vOz(QO|-vO!Q(OO!n-vO!u-vO!w(PO!{-tO#O-vO#R-vO#U-vO#Z-vO#[-vO#]-vO#^-vO'i-uO'z%mO'{-xO(OUO(Q-sO(b-vO(d-tO(i-wO(k-sO(l-sO(m-tO(n-tO(o-tO(p-uO(q-vO(r-vO(s-vO(t-xO(u-yO~O!S6`O~P&CqOY6`O~P&CqOy6eO~P&CqOQ!RO]&XO^&XO_&XO`)xOc&ZOf!tO|wO!P!ZO!T)yO!Z1yO!`!rO!f!vO$t!jO$v!kO$z!lO%O!mO%S!sO%e!xO%h!nO%m!oO%o!pO%s!qO%u!rO%x!uO%|!wO's&WO(rbO~Oy6gO~P&FyOy6gO~P%EaO!V6iO's&fO~OR3QOq,fO!n3OO~OR3QOo3WOq,fO!n3OO~O`2UO!P!ZO's(kO(rbO~Oq6kO~O!n6mOy)WX~Oy6oO~O!n6rO'{*|O!S)YX~O!S6tO~Oq6uO'{*{O~Oq,fO~Oq,fO'{*|O~O!n6wOz)TXo)TX|)TX~O|4sO~O`2UO!P!ZO's,OO(rbO~Oo6zOz,WO!Q,XOy%qX!n%qX~O!n6}Oy)[X~Oy7PO~O'{7QO|'yX%`'yXz'yXR'yXo'yX!n'yX~O|7SO%`,YO'{*|O~Oo4|O|7UO~O|7UO%`,YO~OQ!ROSVOTVO]7WO^$[O_>qO`>qOc$bOuVOvVOwVO!Q$fO!V$pO!r$uO!u$kO!w$hO!{$iO's$ZO(OUO(Q$]O(c$lO(d$mO~O!s7XO'z%mO~P&MrOq7ZO(d)_O~O!V7]O~P%M[O!n7^O!S)RX~O!S7`O~Oq!jX!S%[X!n%[X(d!jX~P#&eO!s&zO~P&MrO!n7^Oq(WX!S)RX(d(WX~O]7bO!s7cO~Oz!QO|5OO~O^7iO!T,uO's'QO'z%mO(rbOR'WX!n'WX~OR7kO!n3OO~OR7kOq,fO!n3OO~OR7kOo3WOq,fO!n3OO~OR7kOo3WO!n3OO~Oq7nO~Oz,QO%`,YO'{*|O~O|7oO#c7pO~P5pOo7qO|7oO'{*|O~Oy'aX!n'aX~P!8RO!n3`Oy)ba~Oo7wO|7vO'{*|O~OSVOTVOuVOvVOwVOz!QO(OUO(Q7zOR'bX!n'bX~PLvO!n3mOR'xa~OS-vOT-vO^-rOc-vOo-vOq-vOu-vOw-vOz(QO|-vO!Q(OO!n-vO!u-vO!w(PO!{-tO#O-vO#R-vO#Z-vO#[-vO#]-vO#^-vO'i-uO'z%mO'{-xO(OUO(Q-sO(b-vO(d-tO(i-wO(k-sO(l-sO(m-tO(n-tO(o-tO(p-uO(q-vO(r-vO(s-vO(t-xO(u-yO~O#U8RO~P''OO!S8TO~P$*nOY8VO~P5pOY8VOo#yO~OY'Pi!n'Pi!S'Pi~P5pOPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V8XO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO~P*qOP!kqq!kq!n!kq!ubq#Obq#Rbq(cbq(d!kq!R!kqo!kq|!kq!S!kqY!kq!c!kq#^!kqy!kq~O(d)_O!S&ya!n&yaY&ya~O!r.vO!s.uO!u8ZO's.oOy&zX!n&zX~O!n4SOy(aa~Oq8]O~Oq8aO(d)_OP$da!n$da~O'{*|OP$cq!n$cq~Oy$ii!n$ii~P5pO|.RO~O!s8eO's&fO~Oq8hO~Oz!QO|8iO#]8kO%`,YO~Oo8nO|8mO'{*|O~O!V8oO's&fO~O|8sO~O|8sO%`,YO~O|8wO%`,YO'{*|O~Oo8zO~Oz!QO|8iO~Oo8}O|8|O'{*|O~Oq9PO~O!S'dX!n'dX~PLvO!n5WO!S)ga~OR&Yq#|&Yqz&Yq$q&Yq%`&Yqo&Yq|&Yq!Q&Yq!u&Yq!w&Yq!{&Yq#O&Yq#Z&Yq#[&Yq'i&Yq(Q&Yq(c&Yq(d&Yq(k&Yq(l&Yq(m&Yq(n&Yq(o&Yq(p&Yq(q&Yq(t&Yq(u&Yq!S&Yq!n&YqY&YqP&Yqy&Yqq&Yq#c&Yq#^&Yq~O'{*|O~P'2bO#]9UO'{&Yq~P'2bO'{*|OR&fq#|&fqz&fq$q&fq%`&fqo&fq|&fq!Q&fq!u&fq!w&fq!{&fq#O&fq#Z&fq#[&fq'i&fq(Q&fq(c&fq(d&fq(k&fq(l&fq(m&fq(n&fq(o&fq(p&fq(q&fq(t&fq(u&fq!S&fq!n&fqY&fqP&fqy&fqq&fq#c&fq#^&fq~O'{*|O!S'fa!n'fa~OY9WO~P5pO's,OO'z%mOR)kP~O'z%mOR'cX!n'cX~O!n5fOR)ea~O!n5kO!S)ia~O#O9`O~PLvOQ!RO]%|O^%jO_TO`TOc%oOf&SO!Q%vO!V0yO!Z&RO!w%wO!{%uO#O9bO#R%xO$q&OO%O%bO%S&PO&o&VO's0qO'z%mO(rbO(t&TO~O!S'eX!n'eX~P'8wO'{*|OR%ci#|%ciz%ci$q%ci%`%cio%ci|%ci!Q%ci!u%ci!w%ci!{%ci#O%ci#Z%ci#[%ci'i%ci(Q%ci(c%ci(d%ci(k%ci(l%ci(m%ci(n%ci(o%ci(p%ci(q%ci(t%ci(u%ci!S%ci!n%ciY%ciq%ciP%ciy%ci#c%ci#^%ci~O$q9iO'{*|O~Oo9lO(d)_O~O'i+rOz!dq~Oz#bq'i!eq~P#IWO#^9oO~OPpOQ!ROSVOTVOc^OuVOvVOwVOz!QO!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!f@SO!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'zWO(OUO(QeO(ckO(tfO~P*qO!c6TO#^9oO(d)_O~Oy9tO~Oq?qO#^(jX~O#^9vO~O|9wO!S9xO~O!S9xO~P&CqO|9{O~OY9xO|9wO~OY9xO~P&CqOy9{O|9wO~Oy9{O~P&CqOy:OO~P&FyO|:PO~O!n6mOy)Wa~Oq:SO~O`2UO!P!ZO's(kO(rbOy'[X!n'[X~O!n6rO'{*|O!S)Ya~O!S']X!n']X~P%HnO!n6rO!S)Ya~O'z%mO~Of&SO!Q%vO!V&UO!Z&RO!w%wO!{%uO#R%xO$q+XO%S&PO&o&VO'z%mO(t&TOz'ZX!n'ZXo'ZX|'ZX~P#<tO!n6wOz)Tao)Ta|)Ta~O!n6}Oy)[a~Oo:dOy%qa!n%qa~Oo:dOz,WO!Q,XOy%qa!n%qa~O`2UO!P!ZO's,OO(rbOy'^X!n'^X~O'{7QO|'ya%`'yaz'yaR'yao'ya!n'ya~O|8wO~O|:kO~Oq!jX!S%[a!n%[a(d!jX~P#&eOQ!ROSVOTVO^$[O_>qO`>qOc$bOuVOvVOwVO!Q$fO!V$pO!r$uO!s&zO!u$kO!w$hO!{$iO's$ZO(OUO(Q$]O(c$lO(d$mO~O]:lO~P'G^O]:mO!s:nO~O#O:pO~PLvO!n7^O!S)Ra~O!n7^Oq(WX!S)Ra(d(WX~OQ!ROSVOTVO]2wO^$[O_>qO`>qOc$bOuVOvVOwVO!Q$fO!r$uO!s2xO!u$kO!w$hO!{2pO#O:sO's$ZO'z%mO(OUO(Q$]O(c$lO(d$mO(rbO~O!V:uO!S'XX!n'XX~P'IrOq:wO(d)_O~O]:mO~Oz!QO|8iO%`,YO'{*|O~O^:{O!T,uO's'QO'z%mO(rbO~Oq,fOR'Wa!n'Wa~Oo3WOq,fOR'Wa!n'Wa~Oo3WOR'Wa!n'Wa~OR:|O!n3OO~O'{*|OR%Vi!n%Vi~O|;QO#c;RO~P5pOo;SO|;QO'{*|O~O'{*|ORni!nni~O'{*|OR'ba!n'ba~O'{*{OR'ba!n'ba~OT;VOw;VO~O!n3mOR'xi~OS-vOT-vO^-vOc-vOo-vOq-vOu-vOw-vO|-vO!n-vO!u-vO!{-tO#O-vO#R-vO#U-vO#Z-vO#[-vO#]-vO#^-vO'i-uO'z%mO(OUO(Q-sO(b-vO(d-tO(k-sO(l-sO(m-tO(n-tO(o-tO(p-uO(q-vO(r-vO(s-vO~O'{;WO(t;WO(u;WO~P( aO!S;YO~P$*nOY;ZO~P5pOY;ZOo#yO~O(d)_Oy!qi!n!qi~Oq;]O~O'{*|OP$di!n$di~Oy$iq!n$iq~P5pOq;aO~O|;cO#];eO%`,YO~Oz!QO|;gO~Oz!QO|;gO#];jO%`,YO~O|;lO~O|;oO~O|;pO~O|;pO%`,YO'{*|O~Oz!QO|;gO%`,YO'{*|O~Oo;uO|;tO'{*|O~O'{*|O!S&^X!n&^X~OR&Yy#|&Yyz&Yy$q&Yy%`&Yyo&Yy|&Yy!Q&Yy!u&Yy!w&Yy!{&Yy#O&Yy#Z&Yy#[&Yy'i&Yy(Q&Yy(c&Yy(d&Yy(k&Yy(l&Yy(m&Yy(n&Yy(o&Yy(p&Yy(q&Yy(t&Yy(u&Yy!S&Yy!n&YyY&YyP&Yyy&Yyq&Yy#c&Yy#^&Yy~O'{*|O~P('aO#];xO'{&Yy~P('aO!n;yOR)lX~OR;{O~O!n5kO!S)ii~O'{*|O!S&`i!n&`i~O|<QO~P5pO!n<SOy$ki!Q(TX!u(TX!w(TX!{(TX#O(TX(Q(TX(c(TX(t(TX~PDmOQ#giS#giT#gi]#gi^#gi_#gi`#gic#gio(TXu#giv#giw#gi!Q#gi!V#gi!r#gi!s#gi!u#gi!w#gi!{#gi#O(TX#Z(TX#[(TX#|(TX'i(TX's#gi'{(TX(O#gi(Q#gi(c#gi(d#gi(k(TX(l(TX(m(TX(n(TX(o(TX(p(TX(q(TX(r#gi(t(TX(u(TX~O!n<SOy$ki~P(+nO#^<VO~O!c6TO#^<WO(d)_O~Oy<ZO~O|<]O~O|9wO!S<^O~OY<^O|9wO~Oy<]O|9wO~O!n6mOy)Wi~O'{*|Oy%ji!n%ji~O!n6rO!S)Yi~O!n6rO'{*|O!S)Yi~O'{*|O!S']a!n']a~O'{<eOz)UX!n)UXo)UX|)UX~O!n6}Oy)[i~Oy%qi!n%qi~P5pOo<hOy%qi!n%qi~Oq!jX!S%[i!n%[i(d!jX~P#&eO]<jO~O'{*|O!S%Zi!n%Zi~O!n7^O!S)Ri~O!V<lO~P'IrOq(WX!S'Xa!n'Xa(d(WX~O#O<nO~PLvOq,fOR'Wi!n'Wi~Oo3WOq,fOR'Wi!n'Wi~Oo3WOR'Wi!n'Wi~Oo<oO'{*|OR%Wq!n%Wq~O|<pO~O|<pO#c<qO~P5pO|;tO~P5pO'{<tO(t<tO(u<tO~O'{<tO(t<tO(u<tO~P( aO(d)_Oy!qq!n!qq~O'{*|OP$dq!n$dq~O|<wO#]<yO%`,YO~Oq<|O~O|<wO~O|=OO'{*|O~Oz!QO|=PO%`,YO'{*|O~Oz!QO|=PO~O|=SO~P5pO|=UO~O|=UO%`,YO'{*|O~O|=WO~P5pOo=YO|=WO'{*|O~O'{*|OR&Y!R#|&Y!Rz&Y!R$q&Y!R%`&Y!Ro&Y!R|&Y!R!Q&Y!R!u&Y!R!w&Y!R!{&Y!R#O&Y!R#Z&Y!R#[&Y!R'i&Y!R(Q&Y!R(c&Y!R(d&Y!R(k&Y!R(l&Y!R(m&Y!R(n&Y!R(o&Y!R(p&Y!R(q&Y!R(t&Y!R(u&Y!R!S&Y!R!n&Y!RY&Y!RP&Y!Ry&Y!Rq&Y!R#c&Y!R#^&Y!R~O's,OO'z%mOR'gX!n'gX~O!n;yOR)la~Oz!eq'i!eq~P#IWOQ#gqS#gqT#gq]#gq^#gq_#gq`#gqc#gqu#gqv#gqw#gqy$kq!Q#gq!V#gq!r#gq!s#gq!u#gq!w#gq!{#gq's#gq(O#gq(Q#gq(c#gq(d#gq(r#gq~O!n=`Oy$kq!Q(TX!u(TX!w(TX!{(TX#O(TX(Q(TX(c(TX(t(TX~PDmO!n=`Oo(TX#O(TX#Z(TX#[(TX#|(TX'i(TX'{(TX(k(TX(l(TX(m(TX(n(TX(o(TX(p(TX(q(TX(t(TX(u(TX~P(:uO#^=eO~O!c6TO#^=eO(d)_O~O|=gO~O'{*|Oy%jq!n%jq~O!n6rO!S)Yq~O'{*|O!S']i!n']i~O'{<eOz)Ua!n)Uao)Ua|)Ua~Oy%qq!n%qq~P5pOq(WX!S'Xi!n'Xi(d(WX~O'{*|O!S%Zq!n%Zq~OSVOTVOuVOvVOwVOz!QO(OUO~O's,OO(Q=lO~P(@nO|=pO~O|=pO#c=qO~P5pO'{=rO(t=rO(u=rO~O(d)_Oy!qy!n!qy~O|=sO~O|=sO#]=vO%`,YO~O|=wO'{*|O~O|=sO%`,YO'{*|O~Oz!QO|=yO~Oz!QO|=yO%`,YO'{*|O~O|={O~O|=|O~P5pOPpOQ!RO]RO^RO_RO`ROc^O!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'sQO'zWO(QeO(ckO(tfO~P(@nO'{*|OR&Y!Z#|&Y!Zz&Y!Z$q&Y!Z%`&Y!Zo&Y!Z|&Y!Z!Q&Y!Z!u&Y!Z!w&Y!Z!{&Y!Z#O&Y!Z#Z&Y!Z#[&Y!Z'i&Y!Z(Q&Y!Z(c&Y!Z(d&Y!Z(k&Y!Z(l&Y!Z(m&Y!Z(n&Y!Z(o&Y!Z(p&Y!Z(q&Y!Z(t&Y!Z(u&Y!Z!S&Y!Z!n&Y!ZY&Y!ZP&Y!Zy&Y!Zq&Y!Z#c&Y!Z#^&Y!Z~OQ#gyS#gyT#gy]#gy^#gy_#gy`#gyc#gyu#gyv#gyw#gyy$ky!Q#gy!V#gy!r#gy!s#gy!u#gy!w#gy!{#gy's#gy(O#gy(Q#gy(c#gy(d#gy(r#gy~O!n>POy$ky!Q(TX!u(TX!w(TX!{(TX#O(TX(Q(TX(c(TX(t(TX~PDmO!n>POo(TX#O(TX#Z(TX#[(TX#|(TX'i(TX'{(TX(k(TX(l(TX(m(TX(n(TX(o(TX(p(TX(q(TX(t(TX(u(TX~P(HZO!n>QO!Q(TX!u(TX!w(TX!{(TX#O(TX(Q(TX(c(TX(t(TX~PDmO!n>QO~P(+nO#^>TO~O'{*|O!S']q!n']q~Oy%qy!n%qy~P5pOT>UOw>UO~O|>VO~O|>XO%`,YO'{*|O~O|>XO~O|>[O'{*|O~Oz!QO|>]O~O|>^O~P5pOQ#g!RS#g!RT#g!R]#g!R^#g!R_#g!R`#g!Rc#g!Ru#g!Rv#g!Rw#g!Ry$k!R!Q#g!R!V#g!R!r#g!R!s#g!R!u#g!R!w#g!R!{#g!R's#g!R(O#g!R(Q#g!R(c#g!R(d#g!R(r#g!R~O!n>_O!Q(TX!u(TX!w(TX!{(TX#O(TX(Q(TX(c(TX(t(TX~PDmOo(TX#O(TX#Z(TX#[(TX#|(TX'i(TX'{(TX(k(TX(l(TX(m(TX(n(TX(o(TX(p(TX(q(TX(t(TX(u(TX~O!n>_OQ#gqS#gqT#gq]#gq^#gq_#gq`#gqc#gqu#gqv#gqw#gq!Q#gq!V#gq!r#gq!s#gq!u#gq!w#gq!{#gq's#gq(O#gq(Q#gq(c#gq(d#gq(r#gq~P)!qO|>bO~O|>cO~O|>cO%`,YO'{*|O~O!n>eO!Q(TX!u(TX!w(TX!{(TX(Q(TX(c(TX(d(TX~P)!qO!n>eOQ#gyS#gyT#gy]#gy^#gy_#gy`#gyc#gyu#gyv#gyw#gy!Q#gy!V#gy!r#gy!s#gy!u#gy!w#gy!{#gy's#gy(O#gy(Q#gy(c#gy(d#gy(r#gy~P)!qO|>fO~OzaX~P%dOziX!QiX!uaX#OaX(caX~P#B[Oc'wXo'rXz(]X!u'rX#O'rX#R'rX(c'rX(d'rX~Oc'rXc(]Xz'rX!Q'rX!w'rX!{'rX#Z'rX#['rX#|'rX'i'rX'{'rX(Q'rX(k'rX(l'rX(m'rX(n'rX(o'rX(p'rX(q'rX(t'rX(u'rX~P)(}OP'rXq'rX!Q(]X!n'rX!R'rX|'rX!S'rXY'rX!c'rX#^'rXy'rX~P)(}O]>iO^>iO_>iO`>iO's>gO~O!s>vO#o?{O~P!2eOPpOQ!ROSVOTVOc>lOuVOvVOwVO!T#bO!V?wO!Z#aO!^!^O!`?yO!a?xO!c!`O#RgO#e!fO$O>rO$X>sO$Z!dO$m!gO$o!hO$q!iO'zWO(OUOo$PXz$PX!Q$PX!u$PX!w$PX!{$PX#O$PX#Z$PX#[$PX#|$PX'i$PX'{$PX(Q$PX(c$PX(d$PX(k$PX(l$PX(m$PX(n$PX(o$PX(p$PX(q$PX(t$PX(u$PX~P)+uO#]$yO~P!2eO!Q(]XP'rXq'rX!n'rX!R'rX|'rX!S'rXY'rX!c'rX#^'rXy'rX~P)(}Oo#}X#Z#}X#[#}X#|#}X'i#}X'{#}X(d#}X(k#}X(l#}X(m#}X(n#}X(o#}X(p#}X(q#}X(u#}X~P!2eOo$WX#Z$WX#[$WX#|$WX'i$WX'{$WX(d$WX(k$WX(l$WX(m$WX(n$WX(o$WX(p$WX(q$WX(u$WX~P!2eOPpOQ!ROSVOTVOc>lOuVOvVOwVO!T#bO!V?wO!Z#aO!^!^O!`?yO!a?xO!c!`O#RgO#e!fO$O>rO$X>sO$Z!dO$m!gO$o!hO$q!iO'zWO(OUOo$Paz$Pa!Q$Pa!u$Pa!w$Pa!{$Pa#O$Pa#Z$Pa#[$Pa#|$Pa'i$Pa'{$Pa(Q$Pa(c$Pa(d$Pa(k$Pa(l$Pa(m$Pa(n$Pa(o$Pa(p$Pa(q$Pa(t$Pa(u$Pa~P)+uOo?QO#Z?QO#[>}Oz$Pa~P!ISO'i#nOz$aa~P#IWO#]+pO~P!2eOo#yO!Q#{O!u#zO!w$OO!{#kO#O#zO#Z#yO#[#vO#|$PO'{#hO(Q#hO(c#zO(d#mO(k#iO(l#iO(m#jO(n#jO(o#lO(p#oO(q#}O(t#iO(u#gO~O'i@PO#^(VX~P)6sO'i#nOz#}a~P#IWOq#OOo$Wa#Z$Wa#[$Wa#|$Wa'i$Wa'{$Wa(d$Wa(k$Wa(l$Wa(m$Wa(n$Wa(o$Wa(p$Wa(q$Wa(u$Wa~P!2eO'i#nOz$Wa~P#IWO'i#nOz#ni~P#IWO!Q#{O!w$OO(k#iO(l#iO(q#}O(t#iO(u#gOo#qiz#qi!u#qi!{#qi#O#qi#Z#qi#[#qi#|#qi'i#qi(c#qi(d#qi(m#qi(n#qi(o#qi(p#qi~O'{#qi(Q#qi~P):ZO'{#hO(Q#hO~P):ZO!Q#{O!w$OO'{#hO(Q#hO(k#iO(l#iO(m#jO(n#jO(q#}O(t#iO(u#gOo#qiz#qi!u#qi#O#qi#Z#qi#[#qi#|#qi'i#qi(c#qi(d#qi(o#qi(p#qi~O!{#qi~P)<VO!{#kO~P)<VO!Q#{O!w$OO!{#kO'{#hO(Q#hO(k#iO(l#iO(m#jO(n#jO(o#lO(q#}O(t#iO(u#gOo#qiz#qi!u#qi#O#qi#Z#qi#[#qi#|#qi'i#qi(c#qi(p#qi~O(d#qi~P)>OO(d#mO~P)>OO!Q#{O!w$OO!{#kO#[>}O'{#hO(Q#hO(d#mO(k#iO(l#iO(m#jO(n#jO(o#lO(q#}O(t#iO(u#gOo#qiz#qi!u#qi#O#qi#Z#qi#|#qi(c#qi(p#qi~O'i#qi~P)?wO'i#nO~P)?wOo?QO#Z?QO#[>}Oz#zi~P$?`Oo?QO#Z?QO#[>}Oz$Pi~P$AdO#]1`O~P!2eO'i#nOz$ai~P#IWOPpOQ!RO]RO^RO_RO`ROc^O!QnO!T#bO!V!aO!Z#aO!^!^O!`#cO!a!eO!c!`O!f@TO!ukO!wmO!{iO#OkO#RgO#e!fO$O!bO$X!cO$Z!dO$m!gO$o!hO$q!iO'sQO'zWO(QeO(ckO(tfO~P(@nO'i#nOz$Wi~P#IWO'i#nOz#nq~P#IWO'i#nOz$aq~P#IWO#^&|a'i&|a~P)6sO'i?jO#^!di~OS-vOT-vO^6[Oc-vOo-vOq-vOu-vOw-vOz(QO|-vO!Q(OO!n-vO!u-vO!w(PO!{-tO#O-vO#R-vO#U8RO#Z-vO#[-vO#]-vO#^-vO'i-uO'z%mO'{-xO(OUO(Q-sO(b-vO(d-tO(i-wO(k-sO(l-sO(m-tO(n-tO(o-tO(p-uO(q-vO(r-vO(s-vO(t-xO(u-yO~O'i?jO#^!dq~O#^#bq'i!eq~P)6sO#^!eq'i!eq~P)6sOc>uO~Oo?QO~OPpOz!QO!a?|O~O'i#nOz#na~P#IWO!T?]O!s?]O~O'i?jO~O'i?jO#^!da~O!f@TO~P%;yOo?pO(d)_O~Oo?tO(d)_O~O'pX^(i(rU(k(Ou#U'z'n'm's~",
    goto:
      "%?Y)mPPPPPPP)nPPP)u*XPPPP*_/YP2t8kP:e:e<j:eCeItLPLbPLhPMc!#QPPPP!&{PP!'OP!+p!,XPPPPP!-[P!0^!2o!0^P!0^!0^P!0^PP!5XP!7m!7sP!8V!9Q!:O!:O!:O!8V!:yP!8V!>T!>WPP!>^P!8VP!8V!8V!8VP!8V!8VP!8V!8VP!>|!?sP!?s!&g!&g!&gPPPP!?s!@V!@s!7mP!0^P!Ak!An!At!CY!Cf!Ew!Ew!HW!JkP!Cf!Cf!Lx!Nu#!t#$o#&h#(_#*S#+m!Cf!CfP!CfP!Cf!Cf#-[!CfP#/Z!Cf!CfP!CfP!Cf!Jk!Jk!Cf!Jk!Cf#1l#4`#4c!Jk!Cf#4f#4l#4l#4l#4p!0^P!0^P!0^P!+p!+pP!+pP#4z!+p!+pP#5^#6l!+pP#7T#7_PP#7h#8s#9R#9R#9a#9d#9|#9|#:Y#:S#:`P#=f#=f#=l#7_P#=|!+pP#>S#>x#?U!+pP!+pP#?f#?u!+pP!+pP!+p!+pP!+p!+p!+pP#@R#@R#@X#@_#@R#@R!+p!+p#@l#@w#AR#AU#C[#E`#Eg#Ej#Em#Ey#FV#FP#CO#CO#CO8k8k8k8k8k8k8k8k8kP8k#F]#F`#Ff#GW#Ih#In#It#JV#No#Nu#N{$ _$ q$ {$$_$$m$$w$$}$%T$%c$%m$%w$&]$&i$&o$&u$'P$'_$'i$(Y$(g$(m$(y$)Q$)W$)b$)hPPPPPPPPP$)n$-hP$2R$7V$7u$:O$@c$@fPP$@iPPPP$DR$D^$D{$KU$Mw$NT%!Y!8V%#[%'[%*h%.f%.o%.t%.wPPP%.z%2W%2w!?sP%3_PPPPPPPPPPP%3w%6j%6m%6v%6y%6|%7P%7S%7Y%:_%:n%:q%:t%:w%:z%:}%;Q%;T%;W%;Z%;^%;a%;|#@R%<Y%<`%<c%<f%>k%>o%>s%>v%>y%>|%?P%?S%?VQ!zPT'o!y'pq!UOmn!Q!V!W!X$V$X%O%i)v+w,Q1o1xQ&^!TR(V#X)YSO[^dhikmnpq!P!Q!T!V!W!X!`!b!c!f!g!i!v!w#T#U#X#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X$a$b$f$h$i$k$l$m$u$v%O%_%d%f%i&Y&Z&l&p&s&z'_'d'f'i'u'w'}(Z(g(q(s(u(x(})P)Q)R)V)[)_)a)k)q)t)v*c+`+a+c+g+m+r+w+z,Q,l-Q-^.Y.Z.i.k.}/T/_0j1S1d1g1j1l1o1t1v1x2p2r2x3^3`3j3{4R4]5z6R6T6Y6h6z7X7^7q7w8]8n8}9l9o9s:d:r;S;];u<V<W<h=Y=e>T>k>l>m>n>o>p>r>s>t>u>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?Z?]?h?j?p?t@S@TS)i$z/VQ,P&|Q,U'PQ/R)hQ/j*RW2d,b2c6}:fQ6|2eQ9X5dQ=[;yR=m<o(R!SOdhikmnpq!P!Q!T!V!W!X!`!b!c!f!g!i!v#X#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X$f$h$i$k$l$m$u$v%O%d%f%i&l&p&s&z'_'u'w(Z(g(q(s(u(x(})R)V)[)_)a)k)q)t)v*c+c+g+m+r+w+z,Q,l-Q.Y.Z.k.}/T/_0j1d1g1j1l1o1t1v1x2p2r2x3^3j3{4R4]5z6R6T6Y6h6z7X7^7q7w8]8n8}9l9o9s:d:r;S;];u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t@S@T$^_Odhikmnq!P!Q!V!W!X!b!c#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s(Z(g(q(s(u(x)k*c+c+m-Q.Y.Z/T0j3^3{4]5z6R6T6z7q7w8n8}9o:d;S;u<V<W<h=Y=e>T?j?p?t!p$cp!i!v$f$h$i$m$u$v&p&z'_'w)R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@T%U%p!R!t$P$y%t%u%v%w&S&V&e'X'Y'['y)`*i*u*v*{*|+O+R+U+V+[+^+h+j+k+p,X,Y,f,g,z-R-a/P/e/w0R0]0e0f0r0}1P1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5q5t6k6q6r6w7Q7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=vp&[!T#X$k$l%O(})q)t)v+g,Q/_1t1v1x6h!a?v!`!f!g'u+r+z1g3j9l>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h$o%{!R!t$P$y%u%v%w&e'X'Y'['y)`*i*u*v*{+O+R+^+h+j+k+p,X,Y,g,z-R-a/P/e/w0R0]0e0f0r0}1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5t6k6q6r6w7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=v%V%s!R!t$P$y%t%u%v%w&S&V&e'X'Y'['y)`*i*u*v*{*|+O+R+U+V+[+^+h+j+k+p,X,Y,f,g,z-R-a/P/e/w0R0]0e0f0r0}1P1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5q5t6k6q6r6w7Q7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=v(^]O[^dhikmnpq!P!Q!V!W!X!`!b!c!f!g!i!v#T#U#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X$a$b$f$h$i$m$u$v%d%f%i%l%o%r&l&p&s&z'_'u'w'}(Z(g(q(s(u(x)P)Q)R)V)[)_)a)k*c*l*m*n+c+m+r+w+z,l-Q.Y.Z.i.k.}/T0`0j1d1g1j1l1o2p2r2x3^3j3{4R4]5z6R6T6Y6z7X7^7q7w8]8n8}9l9o9s:d:r;S;];u<V<W<h=Y=e>T>k>l>m>n>o>p>r>s>t>u>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?Z?]?h?j?p?t@S@T%O%s!R!t$P$y%t%u%v%w&S&V&e'Y'[)`*i*u*v*{*|+O+R+U+V+[+^+h+j+k+p,X,Y,f,g,z-R-a/P/e/w0R0]0e0f0r0}1P1Z1[1`2V2X2}3W3_3k4Y4|5Q5S5W5]5j5k5q5t6k6q6r6w7Q7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=vQ'R!nQ'S!oQ'T!pQ'U!qQ']!uQ*U%XQ*V%YQ*W%ZQ*X%[Q*Z%^Q,r'XS-h'y3mQ/l*TS1},V0|Q3S,pQ7g3OR:y7e-kTO[^dhikmnpq!P!Q!R!T!V!W!X!`!b!c!f!g!i!t!v!w#T#U#X#e#p#q#r#s#t#u#v#w#x#y#z#{$O$P$R$V$X$a$b$f$h$i$k$l$m$u$v$y%O%_%d%f%i%l%o%t%u%v%w&S&V&Y&Z&e&l&p&s&z'X'Y'['_'d'f'i'u'w'y'}(Z(g(q(s(u(x(})P)Q)R)V)[)_)`)a)k)q)t)v*c*i*l*m*u*v*{*|+O+R+U+V+[+^+`+a+c+g+h+j+k+m+p+r+w+z,Q,X,Y,f,g,l,z-Q-R-^-a.Y.Z.i.k.}/P/T/_/e/w0R0]0`0e0f0j0r0}1P1S1Z1[1`1d1g1j1l1o1t1v1x2V2X2p2r2x2}3W3^3_3`3j3k3m3{4R4Y4]4|5Q5S5W5]5j5k5q5t5z6R6T6Y6h6k6q6r6w6z7Q7X7Z7^7n7q7w8]8a8h8k8n8z8}9P9U9a9i9l9o9s:S:Y:[:d:r:w;S;];a;e;j;u;x<V<W<d<h<y<|=Y=e=v>T>k>l>m>n>o>p>r>s>t>u>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?Z?]?h?j?p?t@S@T$j%q!R!t$P$y%u%v%w&e'X'Y'[)`*i*u*v*{+O+R+^+h+j+k+p,X,Y,g,z-R-a/P/e/w0R0]0e0f0r0}1Z1[1`2V2X2}3W3_3k4Y4|5Q5S5W5]5j5k5t6k6q6r6w7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=vQ*p%td+T&S&V*|+U+V+[,f1P5q7QT-i'y3mQ'x#PQ(U#WQ)p$|U*g%n*o+SR0W*hQ-l'yR7|3mQ,k'UQ,}']S0O*Z-OQ2n,if3V,q,r1|1}3R3S5o7f7g:x:yS3l-h-iS4q/l0PS6v2]2^R8r4r$b%y!R!t$P$y%v%w&e'Y'[)`*i*u*v*{+O+R+^+h+j+k+p,X,g,z-R-a/P/e/w0R0]0e0f0r0}1Z1[1`2V2X2}3W3_3k4Y4|5Q5S5W5]5j5k5t6k6q6r7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=vQ*u%uQ,q'XQ-m'yt-v(O(P(Q-{-}.P1q1r1s3q3r6_6b6d8T8U;Y?qQ0k*|Q0n+QQ1|,VS2[,Y6wQ2i,fW2z,l2r7^:rQ3R,pQ5o0|Q7Y2pQ7f3OQ7}3mQ9X5dQ9[5fQ:^6uQ:i7QQ:x7eQ=[;yR=i<e'lVOdhikmnpq!P!Q!V!W!X!`!b!c!f!g!i!v#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X$f$h$i$k$l$m$u$v%d%f%i&l&p&s&z'_'u'w'y(Z(g(q(s(u(x(})R)V)[)_)a)k*c+c+m+r+w+z,l-Q.Y.Z.k.}/T0j1d1g1j1l1o2p2r2x3^3j3m3{4R4]5z6R6T6Y6z7X7^7q7w8]8n8}9l9o9s:d:r;S;];u<V<W<h<o=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t@S@TU'O!m%V%bu-v(O(P(Q-{-}.P1q1r1s3q3r6_6b6d8T8U;Y?qR-n'y%^tOdhikmn!P!Q!V!W!X!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&s'u(Z(g(q(s(u(x)k*c+c+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>r>s>v>w>x>y>z>{>|>}?O?P?Q?X?]?j?p?tS$xq>pS&c![#aS&g!]#bQ&i!^U&j!_#c?yQ&x!hQ't#OS+l&k?|S+o&l?UQ+u&qQ+y&wQ-e'vQ-l'yU/Q)f+m?hQ2{,mQ3i-dS5O/z2|Q5|1aQ6Q1hQ6Z1pQ7|3mU8i4i5P7dQ9k5{Q;O7pQ;U7xU;g8j8l8{Q<r;RS=P;h;iQ=m<oQ=o<qS=y=Q=RQ>W=qR>]=z{|Od!P!Q!V!W!X%O%d%f%i)q)t)v*c,Q/_1t1v1x6hpyOd!P!Q!V!W!X%d%f%i*c,Q1t1v1x6hY)w%O)q)t)v/_W2Q,W2O6m:TQ2X,XW2e,b2c6}:fQ6q2VQ:[6rR<d:Y!p$ep!i!v$f$h$i$m$u$v&p&z'_'w)R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@TS&h!])yQ&{!jQ&}!lY'V!s%])}/b4dW'b!w%_'f3`Q'l!xQ*O%SQ*P%TQ*Q%UU*]%`'m'nQ,T'PS-V'd'iS.p)W4SQ/i*RS0S*^*_W0t+R0r5k9aQ3X,uQ3c-^Q3g-_S4V.u.vQ4g/cQ5T0TQ6i1{Q8^4XS8d4e4hQ8o4nR;b8e%otOdhikmnq!P!Q!V!W!X!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s'u(Z(g(q(s(u(x)k*c+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t%jXOdhikmnq!P!Q!V!W!X!`!b!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s'u(Z(g(q(s(u(x)k*c+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>o>p>r>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?tQ&s!cQ&u!dR?X>s%ntOdhikmnq!P!Q!V!W!X!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s'u(Z(g(q(s(u(x)k*c+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?tR6Q1hX&o!`!g'u6TU&m!`!g'uS1e+r?jQ1f+sQ?o@PR?}6T!q$pp!i!v$f$h$i$m$u$v&p&z'_'w)R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@T!w$_p!i!v$f$h$i$k$l$m$u$v&p&z'_'w(})R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@T!q$dp!i!v$f$h$i$m$u$v&p&z'_'w)R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@T'a`Odhikmnpq!P!Q!V!W!X!`!b!c!f!g!i!v#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X$f$h$i$m$u$v%d%f%i&l&p&s&z'_'u'w(Z(g(q(s(u(x)R)V)[)_)a)k*c+c+m+r+w+z,l-Q.Y.Z.k.}/T0j1d1g1j1l1o2p2r2x3^3j3{4R4]5z6R6T6Y6z7X7^7q7w8]8n8}9l9o9s:d:r;S;];u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t@S@TR)X$gQ.r)WR8Z4SQ(l#}S)j$z/VS.q)W4SQ/S)hW2P,W2O6m:TS4W.u.vQ6l2QR8_4XQ(R#Vx+b&](O(P(Q(X*k-{-}.P1q1r1s3q3r6_6b6d8U9v?qQ+d&`Q+}&{Q/g*PR4a/[q-y(O(P(Q-{-}.P1q1r1s3q3r6_6b6d8U?qQ(R#Vx+b&](O(P(Q(X*k-{-}.P1q1r1s3q3r6_6b6d8U9v?qR4a/[Q(S#Vx+b&](O(P(Q(X*k-{-}.P1q1r1s3q3r6_6b6d8U9v?qQ+|&{S/f*P+}Q4b/[R4l/gR+x&vX1k+w1l1o6Y#ucOdm!P!Q!V!W!X#{$R$V$z%O%d%f%i'X(g(q(u)h)q)t)v*c+R+w,Q,V,W,X,b,l,p.Z/V/_0r0|1j1l1o1t1v1x2O2V2c2r3O5k6Y6h6m6r6}7^7e9a9s:T:Y:f:rQ6S1iQ9q6UQ<X9rR=f<Y%osOdhikmnq!P!Q!V!W!X!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s'u(Z(g(q(s(u(x)k*c+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t$YhOdhimnq!P!Q!V!W!X!b!c#e#p#q#r#s#t#u#v#w#x#y#{$O$R$V$X%d%f%i&l&s(Z(g(q(s(u(x)k*c+c+m-Q.Y.Z/T0j3^3{4]5z6R6T6z7q7w8n8}9o:d;S;u<V<W<h=Y=e>T?j?p?t!]>m!`!f!g'u+r+z1g3j9l>m>n>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?U?X?]?h$^hOdhikmnq!P!Q!V!W!X!b!c#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s(Z(g(q(s(u(x)k*c+c+m-Q.Y.Z/T0j3^3{4]5z6R6T6z7q7w8n8}9o:d;S;u<V<W<h=Y=e>T?j?p?t!a>m!`!f!g'u+r+z1g3j9l>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h%gsOdhimnq!P!Q!V!W!X!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#{$O$R$V$X%d%f%i&l&s'u(Z(g(q(s(u(x)k*c+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?U?X?]?h?j?p?t#j#pj#d$Q$S$W$w%e&r&t(Y(^(_(`(a(b(c(d(e(f(h(n(p(v({*`+n+v.T.U.[.^.`.b/U1T1_3Z3w3y4^5c7r8W8b9j:c;P;T;k;s<g<s=X=k=}?V?n?s?u!V>w&n&v1c1p6P7x<R?S?T?W?Y?[?_?`?a?b?c?d?e?f?g?i?k?l?m?z#l#qj#d$Q$S$W$w%e&r&t(Y([(^(_(`(a(b(c(d(e(f(h(n(p(v({*`+n+v.T.U.[.^.`.b/U1T1_3Z3w3y4^5c7r8W8b9j:c;P;T;k;s<g<s=X=k=}?V?n?s?u!X>x&n&v1c1p6P7x<R?S?T?W?Y?[?^?_?`?a?b?c?d?e?f?g?i?k?l?m?z#h#rj#d$Q$S$W$w%e&r&t(Y(_(`(a(b(c(d(e(f(h(n(p(v({*`+n+v.T.U.[.^.`.b/U1T1_3Z3w3y4^5c7r8W8b9j:c;P;T;k;s<g<s=X=k=}?V?n?s?u!T>y&n&v1c1p6P7x<R?S?T?W?Y?[?`?a?b?c?d?e?f?g?i?k?l?m?z#f#sj#d$Q$S$W$w%e&r&t(Y(`(a(b(c(d(e(f(h(n(p(v({*`+n+v.T.U.[.^.`.b/U1T1_3Z3w3y4^5c7r8W8b9j:c;P;T;k;s<g<s=X=k=}?V?n?s?u!R>z&n&v1c1p6P7x<R?S?T?W?Y?[?a?b?c?d?e?f?g?i?k?l?m?z#d#tj#d$Q$S$W$w%e&r&t(Y(a(b(c(d(e(f(h(n(p(v({*`+n+v.T.U.[.^.`.b/U1T1_3Z3w3y4^5c7r8W8b9j:c;P;T;k;s<g<s=X=k=}?V?n?s?u!P>{&n&v1c1p6P7x<R?S?T?W?Y?[?b?c?d?e?f?g?i?k?l?m?z#b#uj#d$Q$S$W$w%e&r&t(Y(b(c(d(e(f(h(n(p(v({*`+n+v.T.U.[.^.`.b/U1T1_3Z3w3y4^5c7r8W8b9j:c;P;T;k;s<g<s=X=k=}?V?n?s?u}>|&n&v1c1p6P7x<R?S?T?W?Y?[?c?d?e?f?g?i?k?l?m?z#W#wj#d$Q$S$W$w%e&r&t(Y(d(e(f(h(n(p(v({*`+n+v.T.U.[.^.`.b/U1T1_3Z3w3y4^5c7r8W8b9j:c;P;T;k;s<g<s=X=k=}?Vs?O&n&v1p7x?S?T?W?Y?[?e?f?g?i?k?l?m?z#[#xj#d$Q$S$W$w%e&r&t(Y(e(f(h(n(p(v({*`+n+v.T.U.[.^.`.b/U1T1_3Z3w3y4^5c7r8W8b9j:c;P;T;k;s<g<s=X=k=}?V?n?s?uw?P&n&v1c1p6P7x<R?S?T?W?Y?[?f?g?i?k?l?m?z$y#|j#_#d$Q$S$W$w%e&n&r&t&v(Y([(](^(_(`(a(b(c(d(e(f(h(n(p(v({*`+n+v.T.U.[.^.`.b/U1T1_1c1p3Z3w3y4^5c6P7r7x8W8b9j:c;P;T;k;s<R<g<s=X=k=}?S?T?V?W?Y?[?^?_?`?a?b?c?d?e?f?g?i?k?l?m?n?s?u?z%olOdhikmnq!P!Q!V!W!X!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s'u(Z(g(q(s(u(x)k*c+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t$^qOdhikmnq!P!Q!V!W!X!b!c#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s(Z(g(q(s(u(x)k*c+c+m-Q.Y.Z/T0j3^3{4]5z6R6T6z7q7w8n8}9o:d;S;u<V<W<h=Y=e>T?j?p?tU&l!_!e#cQ+m&k!`>p!`!f!g'u+r+z1g3j9l>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?hS?U?x?yR?h?|R$qpR.|)aQ${rR/Y)pT)l$z/VQ1n+wS6W1l1oR9u6YQ6^1qQ6a1rQ6c1sQ9y6_Q9|6bR9}6dQ,R&}Q,x'ZQ,{']Q/h*QW/|*Z,|,}-OS1X+i,yW4o/l/}0O0PU5u1Y1]3YU8p4p4q4rS9g5v5xS;m8q8rS;}9f9hQ=T;nS=^<O<PR>O=_b}O!P!Q!V!W!X%f%i*cW)s%O)t)v/_X1u,Q1v1x6hQ%PxS)|%Q&dR/k*SW)s%O)t)v/_R/Z)qQ'[!tQ+j&eQ,^'RQ,a'SQ,e'TQ,i'UQ,n'WQ-O']Q/p*UQ/s*VQ/v*WQ/y*XQ/{*YQ0P*ZQ0}+XQ4j/dQ4r/lQ8g4fR;`8cU,s'X,V0|Q3T,pQ7h3OR:z7eU,v'X,V0|Q3U,pQ7i3OR:{7eR=n<oQ,m'WS/z*Y,nS4i/d/{Q8f4fQ8l4jS;_8c8gR<z;`Q2t,lQ7[2rQ:t7^R<k:rQ2t,lR7[2rQ,['RQ,`'SQ,d'TQ,h'UQ,y'ZQ,|']S/n*U,^S/r*V,aS/u*W,eQ/x*XU/}*Z,}-OQ1Y+iQ2b,]Q2m,iQ2o,kQ2|,mU4p/l0O0PQ4t/oQ4u/pQ4x/sQ4z/vQ4}/yQ5P/zS5x1]3YQ7T2kQ7V2nS8j4i7dS8q4q4rQ8t4vQ8x4{Q9h5vQ;d8fS;i8l8{Q;n8rQ;q8yQ<O9fQ<x;_Q=Q;hQ=V;rQ=_<PS=u<z<}Q=z=RQ>Y=tR>d>ZQ2_,YR:`6wd+W&S&V*|+U+V+[,f1P5q7QT2],Y6wX)s%O)t)v/_Q,Z'RQ,_'SU/m*U,[,^U/q*V,`,aS4s/n/pS4w/r/sQ6{2dQ8s4uQ8u4xR:e6|Q2R,WQ6j2OQ:U6mR<a:TQ,]'RS/o*U,^Q4v/pQ6{2dR:e6|Q,c'TU/t*W,d,eS4y/u/vR8v4zQ2f,bQ6y2cQ:g6}R<i:fX'h!w%_'f3`X'e!w%_'f3`W'h!w%_'f3`S-X'd'iR3e-^c}O!P!Q!V!W!X%f%i*cQ%h!QS*b%f%iR0V*cR8O3m$n%{!R!t$P$y%u%v%w&e'X'Y'['y)`*i*u*v*{+O+R+^+h+j+k+p,X,Y,g,z-R-a/P/e/w0R0]0e0f0r0}1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5t6k6q6r6w7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=ve+W&S&V*|+U+V+[,f1P5q7Q%T%t!R!t$P$y%u%v%w&S&V&e'X'Y'['y)`*i*u*v*{*|+O+R+U+V+[+^+h+j+k+p,X,Y,f,g,z-R-a/P/e/w0R0]0e0f0r0}1P1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5q5t6k6q6r6w7Q7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=vS*j%n+SR0a*oR0Y*iR9R5WQ*j&PQ0a*qQ5^0bR9V5_Q0v+RQ5i0rQ9c5kR;|9aQ0v+RR5i0rR0k*|Q'p!yR-b'pU!VO!W!XQ$VmQ$XnQ%i!Q^&a!V$V$X%i)v1o1xQ)v%OQ1o+wR1x,Q%U%l!R!t$P$y%t%u%v%w&S&V&e'X'Y'['y)`*i*u*v*{*|+O+R+U+V+[+^+h+j+k+p,X,Y,f,g,z-R-a/P/e/w0R0]0e0f0r0}1P1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5q5t6k6q6r6w7Q7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=vU*e%l*l0`Q*l%oR0`*mQ7R2iR:j7RQ!|UR'r!|W!PO!V!W!XU%c!P%f*cQ%f!QR*c%i$^[Odhikmnq!P!Q!V!W!X!b!c#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s(Z(g(q(s(u(x)k*c+c+m-Q.Y.Z/T0j3^3{4]5z6R6T6z7q7w8n8}9o:d;S;u<V<W<h=Y=e>T?j?p?th#Q[#T$a&Y'})P+`.i1S>k>t?ZQ#T^!p$ap!i!v$f$h$i$m$u$v&p&z'_'w)R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@Tp&Y!T#X$k$l%O(})q)t)v+g,Q/_1t1v1x6hQ'}#UQ)P$bQ+`&ZQ.i)QQ1S+a!`>k!`!f!g'u+r+z1g3j9l>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?hQ>t>lR?Z>uQ.l)SR4P.lQ4T.rR8[4TQ-{(OQ-}(PQ.P(QW3s-{-}.P8UR8U3rQ+q&mW1b+q6O?r@OQ6O1fQ?r?oR@O?}Q1l+wS6V1l6YR6Y1oYdO!P!V!W!X!O#Yd$R%d(g(u)h)q,p.Z0r1j1t2O2V2c2r7e9a9s:T:Y:f:rQ$RmW%d!Q%f%i*cQ(g#{Q(u$VS)h$z/VW)q%O)t)v/_U,p'X,V0|Q.Z(qQ0r+RW1j+w1l1o6YW1t,Q1v1x6hQ2O,WQ2V,XQ2c,bQ2r,lQ7e3OQ9a5kQ:T6mQ:Y6rQ:f6}R:r7^U(r$S(h(vU.X(p.U.`T.](r.XQ(y$WS.c(y.eR.e({Q)b$qR/O)bQ/W)mR4`/WQ6_1qQ6b1rQ6d1sV9z6_6b6dQ1v,QS6f1v6hR6h1xQ)t%OS/])t/_R/_)v`3P,o,q,r,s,v1|1}5oS7j3P7lX7l3R3S3T3US7_2t2yS:q7[7]T:v7_:qQ<f:^R=j<fQ6x2_R:a6xQ6n2RQ:Q6jT:V6n:QQ6s2WQ:W6pU:]6s:W<bR<b:XQ7O2fQ:b6yT:h7O:bz{Od!P!Q!V!W!X%O%d%f%i)q)t)v*c,Q/_1t1v1x6hS%Ry)wT%a{%RW'd!w%_'f3`S-U'd-^R-^'iQ3a-ZR7u3aU3n-k-l-mS8P3n8QR8Q3oS5g0n5oR9]5gQ5X0YR9S5XQ5l0vQ9^5iT9d5l9^Q0g*wR5b0gQ;z9XR=];zfaOd!P!Q!V!W!X%d%f%i*c%W#^hikmnq!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X&l&s'u(Z(g(q(s(u(x)k+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t!p$jp!i!v$f$h$i$m$u$v&p&z'_'w)R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@TS&]!T#XS)]$k$ld)r%O)q)t)v,Q/_1t1v1x6hQ.g(}R1V+g(Q!SOdhikmnpq!P!Q!T!V!W!X!`!b!c!f!g!i!v#X#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X$f$h$i$k$l$m$u$v%O%d%f%i&l&p&s&z'_'u'w(Z(g(q(s(u(x(})R)V)[)_)a)k)q)t)v*c+c+g+m+r+w+z,Q,l-Q.Y.Z.k.}/T/_0j1d1g1j1l1o1t1v1x2p2r2x3^3j3{4R4]5z6R6T6Y6h6z7X7^7q7w8]8n8}9l9o9s:d:r;S;];u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t@S@T[#S[^&Y&Z>k>lW'e!w%_'f3`['|#T#U+`+a>t>uS)O$a$bS-W'd'iU-q'}1S?ZS.h)P)QQ3d-^R3}.iS%z!R'XQ'Z!tQ(o$PQ)f$yQ*t%uQ*w%vQ*z%wS+i&e'[Q,w'YQ-k'yQ.z)`Q0X*iS0d*u*vQ0k*{Q0m+OW0s+R0r5k9aQ1R+^Q1W+hQ1]+jQ1^+kQ1a+pQ2W,XS2^,Y6wQ2k,gQ3Y,zQ3[-RQ3h-aQ4[/PQ4k/eQ4{/wQ5R0RQ5Z0]Q5`0eQ5a0fQ5p0}Q5v1ZQ5w1[Q5{1`S6p2V2XQ7d2}Q7m3WQ7s3_Q7y3kQ7{3mQ8`4YQ8y4|Q8{5QQ9O5SQ9Q5WQ9T5]Q9_5jQ9f5tQ:R6kQ:X6qQ:Z6rQ:o7ZQ:}7nQ;^8aQ;f8hQ;h8kQ;r8zQ;v9PQ;w9UQ<P9iQ<`:SS<c:Y:[Q<m:wQ<{;aQ<};eQ=R;jQ=Z;xQ=h<dQ=t<yQ=x<|R>Z=vQ+]&SQ+_&VQ0k*|Q0z+UQ0{+VQ1Q+[Q2i,fQ5r1PQ9e5qR:i7Q$n%n!R!t$P$y%u%v%w&e'X'Y'['y)`*i*u*v*{+O+R+^+h+j+k+p,X,Y,g,z-R-a/P/e/w0R0]0e0f0r0}1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5t6k6q6r6w7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=vQ*o%te+S&S&V*|+U+V+[,f1P5q7Q(zYO[^dhikmnpq!P!Q!T!V!W!X!`!b!c!f!g!i!v#T#U#X#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X$a$b$f$h$i$k$l$m$u$v%O%d%f%i&Y&Z&l&p&s&z'_'u'w'}(Z(g(q(s(u(x(})P)Q)R)V)[)_)a)k)q)t)v*c+`+a+c+g+m+r+w+z,Q,l-Q.Y.Z.i.k.}/T/_0j1S1d1g1j1l1o1t1v1x2p2r2x3^3j3{4R4]5z6R6T6Y6h6z7X7^7q7w8]8n8}9l9o9s:d:r;S;];u<V<W<h=Y=e>T>k>l>m>n>o>p>r>s>t>u>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?Z?]?h?j?p?t@S@T%`%}!R!t$P$y%l%o%t%u%v%w&S&V&e'X'Y'['y)`*i*l*m*u*v*{*|+O+R+U+V+[+^+h+j+k+p,X,Y,f,g,z-R-a/P/e/w0R0]0`0e0f0r0}1P1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5q5t6k6q6r6w7Q7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=v_'c!w%_'d'f'i-^3`R-o'yR2j,f%nsOdhikmnq!P!Q!V!W!X!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s'u(Z(g(q(s(u(x)k*c+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t!v$^p!i!v$f$h$i$k$l$m$u$v&p&z'_'w(})R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@TQ-l'yQ7|3mR=m<oc!OO!P!Q!V!W!X%f%i*cb}O!P!Q!V!W!X%f%i*cW#]d%d)q1tW)s%O)t)v/_X1u,Q1v1x6hhjOd!P!V!W!X6R9o<V<W=e>TS#_h>mQ#diQ$QkQ$SmQ$WnQ$wqW%e!Q%f%i*cU&n!`!g'uQ&r!bQ&t!cQ&v!fQ(Y#eQ([#pS(]#q>xQ(^#rQ(_#sQ(`#tQ(a#uQ(b#vQ(c#wQ(d#xQ(e#yQ(f#zQ(h#{Q(n$OQ(p$RQ(v$VQ({$XQ*`%dQ+n&lQ+v&sQ.T(ZQ.U(gQ.[(qQ.^(sQ.`(uQ.b(xQ/U)kQ1T+cQ1_+mQ1c+rQ1p+zQ3Z-QQ3w.YQ3y.ZQ4^/TQ5c0jQ6P1gQ7r3^Q7x3jQ8W3{Q8b4]Q9j5zQ:c6zQ;P7qQ;T7wQ;k8nQ;s8}Q<R9lQ<g:dQ<s;SQ=X;uQ=k<hQ=}=YQ?S>oQ?T>pQ?V6TQ?W>rQ?Y>sQ?[>vQ?^>wQ?_>yQ?`>zQ?a>{Q?b>|Q?c>}Q?d?OQ?e?PQ?f?QQ?g?RQ?i?UQ?k?XQ?l?]Q?m?hQ?n?jQ?s?pQ?u?tR?z>nbuO!P!Q!V!W!X%f%i*cS#Zd%d$z#`hikmnq!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X&l&s'u(Z(g(q(s(u(x)k+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6T6z7q7w8n8}9l:d;S;u<h=Y>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?tQ9n6RQ<U9oQ=b<VQ=d<WQ>S=eR>a>TQ&q!`Q&w!gQ-d'uR9p6TQ$npQ&y!iQ'^!vU)S$f$h)VS)Z$i2pQ)^$mQ)d$uQ)e$vQ+t&pQ+{&zQ-S'_Q-f'wQ.j)RS.x)[7XQ.y)_Q.{)aW1i+w1l1o6YW2q,l2r7^:rQ4O.kQ4Z.}Q5}1dQ6U1jQ7a2xQ8Y4RQ;[8]Q<Y9sQ<v;]Q@Q@SR@R@T!p$`p!i!v$f$h$i$m$u$v&p&z'_'w)R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@TS)]$k$lR.g(}({ZO[^dhikmnpq!P!Q!T!V!W!X!`!b!c!f!g!i!v#T#U#X#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X$a$b$f$h$i$k$l$m$u$v%O%d%f%i&Y&Z&l&p&s&z'_'u'w'}(Z(g(q(s(u(x(})P)Q)R)V)[)_)a)k)q)t)v*c+`+a+c+g+m+r+w+z,Q,l-Q.Y.Z.i.k.}/T/_0j1S1d1g1j1l1o1t1v1x2p2r2x3^3j3{4R4]5z6R6T6Y6h6z7X7^7q7w8]8n8}9l9o9s:d:r;S;];u<V<W<h=Y=e>T>k>l>m>n>o>p>r>s>t>u>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?Z?]?h?j?p?t@S@T%nrOdhikmnq!P!Q!V!W!X!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s'u(Z(g(q(s(u(x)k*c+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t!q$gp!i!v$f$h$i$m$u$v&p&z'_'w)R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@T'``Odhikmnpq!P!Q!V!W!X!`!b!c!f!g!i!v#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X$f$h$i$m$u$v%d%f%i&l&p&s&z'_'u'w(Z(g(q(s(u(x)R)V)[)_)a)k*c+c+m+r+w+z,l-Q.Y.Z.k.}/T0j1d1g1j1l1o2p2r2x3^3j3{4R4]5z6R6T6Y6z7X7^7q7w8]8n8}9l9o9s:d:r;S;];u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t@S@T[#R[^$a$b>k>l['{#T#U)P)Q>t>uU*f%l%o%rU-p'}.i?ZU0_*l*m*nR5[0`Q)U$fQ)Y$hR.n)VV)T$f$h)VR.t)WR.s)W%noOdhikmnq!P!Q!V!W!X!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X%d%f%i&l&s'u(Z(g(q(s(u(x)k*c+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6R6T6z7q7w8n8}9l9o:d;S;u<V<W<h=Y=e>T>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?t!q$op!i!v$f$h$i$m$u$v&p&z'_'w)R)V)[)_)a+w,l.k.}1d1j1l1o2p2r2x4R6Y7X7^8]9s:r;]@S@TS(T#V(XQ+d&]p-y(O(P(Q-{-}.P1q1r1s3q3r6_6b6d8U?qQ0^*kR<[9v`-z(O(P(Q-{-}.P3r8U[6]1q1r1s6_6b6dT8S3q?qp-y(O(P(Q-{-}.P1q1r1s3q3r6_6b6d8U?qQ;X8TR<u;YbvO!P!Q!V!W!X%f%i*cS#[d%d$z#`hikmnq!`!b!c!f!g#e#p#q#r#s#t#u#v#w#x#y#z#{$O$R$V$X&l&s'u(Z(g(q(s(u(x)k+c+m+r+z-Q.Y.Z/T0j1g3^3j3{4]5z6T6z7q7w8n8}9l:d;S;u<h=Y>m>n>o>p>r>s>v>w>x>y>z>{>|>}?O?P?Q?R?U?X?]?h?j?p?tQ9m6RQ<T9oQ=a<VQ=c<WQ>R=eR>`>TR(j#{Q$UmQ(i#{R(w$VR$spR$rpR)o$zR)n$zQ)m$zR4_/VzxOd!P!Q!V!W!X%O%d%f%i)q)t)v*c,Q/_1t1v1x6hS!r{%RS%Qy)w%S&Q!R!t$P$y%u%v%w&S&V&e'X'Y'['y)`*i*u*v*{*|+O+R+U+V+[+^+h+j+k+p,X,Y,f,g,z-R-a/P/e/w0R0]0e0f0r0}1P1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5q5t6k6q6r6w7Q7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=vU&d![){1yS*S%W/aS*r%t&RR0c*sQ'W!sQ*Y%]Q/d)}Q4f/bR8c4dR2v,lR2u,lR2a,YR2`,YR:_6uR2T,WR2S,WR2Z,XR2Y,XR2h,bR2g,b!TzOdy{!P!Q!V!W!X%O%R%d%f%i)q)t)v)w*c,Q/_1t1v1x6hQ'k!wQ*[%_Q-Z'fR7t3`X'j!w%_'f3`R-]'fR-['f%V%r!R!t$P$y%t%u%v%w&S&V&e'X'Y'['y)`*i*u*v*{*|+O+R+U+V+[+^+h+j+k+p,X,Y,f,g,z-R-a/P/e/w0R0]0e0f0r0}1P1Z1[1`2V2X2}3W3_3k3m4Y4|5Q5S5W5]5j5k5q5t6k6q6r6w7Q7Z7n8a8h8k8z9P9U9a9i:S:Y:[:w;a;e;j;x<d<y<|=vT0p+Q0|T0o+Q0|R0[*iR0Z*iR0x+RR0w+RR*x%vR9Z5dR9Y5d",
    nodeNames:
      `⚠ | < > RawString Float LineComment BlockComment SourceFile Shebang ] InnerAttribute MetaItem self Metavariable super crate Identifier ScopedIdentifier :: QualifiedScope AbstractType impl SelfType MetaType TypeIdentifier ScopedTypeIdentifier ScopeIdentifier GenericType TypeArgList TypeBinding = TraitBounds : Lifetime String Escape Char Boolean Integer ArithOp } { Block ; ConstItem Vis pub ( in ) const BoundIdentifier _ LabeledBlock LoopLabel UnsafeBlock unsafe ConstBlock TryBlock try AsyncBlock async move IfExpression if LetChain LetDeclaration let LiteralPattern ArithOp MetaPattern SelfPattern ScopedIdentifier TuplePattern ScopedTypeIdentifier , StructPattern FieldPatternList FieldPattern ref mut FieldIdentifier .. RefPattern [ SlicePattern CapturedPattern ReferencePattern & MutPattern RangePattern ... OrPattern MacroPattern ! ParenthesizedTokens TokenBinding Identifier TokenRepetition ArithOp BitOp LogicOp UpdateOp CompareOp -> => ArithOp BracketedTokens BracedTokens LetDeclaration else MatchExpression match MatchBlock MatchArm Attribute Guard UnaryExpression ArithOp DerefOp LogicOp ReferenceExpression raw TryExpression BinaryExpression ArithOp ArithOp BitOp BitOp BitOp BitOp LogicOp LogicOp AssignmentExpression TypeCastExpression as ReturnExpression return RangeExpression CallExpression ArgList AwaitExpression await FieldExpression GenericFunction BreakExpression break ContinueExpression continue IndexExpression ArrayExpression TupleExpression MacroInvocation UnitExpression ClosureExpression ParamList Parameter Parameter ParenthesizedExpression StructExpression FieldInitializerList ShorthandFieldInitializer FieldInitializer BaseFieldInitializer MatchArm WhileExpression while LoopExpression loop ForExpression for MacroInvocation DeclarativeMacroItem macro MacroDefinition macro_rules MacroRule EmptyStatement ModItem mod DeclarationList AttributeItem ForeignModItem extern DeclarationList FunctionItem safe fn TypeParamList ConstrainedTypeParameter OptionalTypeParameter ConstParameter ArithOp ParamList Parameter SelfParameter VariadicParameter VariadicParameter WhereClause where LifetimeClause TypeBoundClause HigherRankedTraitBound StaticItem static AttributeItem StructItem struct FieldDeclarationList FieldDeclaration OrderedFieldDeclarationList UnionItem union EnumItem enum EnumVariantList EnumVariant TypeItem type FunctionItem default ImplItem TraitItem trait AssociatedType LetDeclaration UseDeclaration use ScopedIdentifier UseAsClause ScopedIdentifier UseList ScopedUseList UseWildcard ExternCrateDeclaration StaticItem ExpressionStatement ExpressionStatement ArithOp FunctionType ForLifetimes ParamList Parameter Parameter ParamList Parameter VariadicParameter VariadicParameter RemovedTraitBound ConstTraitBound ParenthesizedTraitBound ReferenceType PointerType TupleType UnitType ArrayType MacroInvocation EmptyType InferredType DynamicType dyn BoundedType UseBound`,
    maxTerm: 396,
    nodeProps: [
      [`isolate`, -4, 4, 6, 7, 35, ``],
      [
        `group`,
        -45,
        4,
        5,
        13,
        14,
        15,
        16,
        17,
        18,
        35,
        37,
        38,
        39,
        43,
        54,
        56,
        58,
        59,
        61,
        64,
        112,
        118,
        122,
        124,
        125,
        134,
        135,
        137,
        139,
        140,
        142,
        144,
        145,
        146,
        148,
        150,
        151,
        152,
        153,
        154,
        155,
        159,
        160,
        166,
        168,
        170,
        `Expression`,
        -17,
        21,
        23,
        24,
        25,
        26,
        28,
        240,
        252,
        253,
        254,
        255,
        256,
        257,
        258,
        259,
        260,
        262,
        `Type`,
        -21,
        45,
        172,
        173,
        175,
        178,
        179,
        182,
        183,
        207,
        212,
        214,
        218,
        220,
        222,
        223,
        225,
        226,
        227,
        235,
        236,
        237,
        `Statement`,
        -17,
        52,
        53,
        69,
        71,
        72,
        73,
        74,
        77,
        83,
        84,
        86,
        87,
        88,
        90,
        91,
        93,
        94,
        `Pattern`,
      ],
      [`openedBy`, 10, `[`, 41, `{`, 50, `(`],
      [`closedBy`, 42, `}`, 48, `)`, 85, `]`],
    ],
    propSources: [Gm],
    skippedNodes: [0, 6, 7, 264],
    repeatNodeCount: 36,
    tokenData:
      "$7T_R!dOX%aXY.hYZ/jZ^.h^p%apq.hqr0Yrs2dst3StuDruvHevwJowxKwxy!7jyz!8lz{!9n{|!;t|}!<|}!O!>O!O!P!@]!P!Q!Dq!Q!R#!c!R![#$^![!]#9]!]!^#;g!^!_#<i!_!`#>|!`!a#AZ!a!b#Cn!b!c#Dp!c!}#Er!}#O#Go#O#P#Hq#P#Q$!|#Q#R$$O#R#S#Er#S#T%a#T#U#Er#U#V$%W#V#W$(}#W#f#Er#f#g$*z#g#o#Er#o#p$0k#p#q$1m#q#r$3}#r#s$5P#s#y%a#y#z.h#z${%a${$|#Er$|4w%a4w5b#Er5b5i%a5i6S#Er6S$Ib%a$Ib$Ic.h$Ic$Id.h$Id$I|%a$I|$I}.h$I}$JO.h$JO;'S%a;'S;=`-t<%l?HT%a?HT?HU$6R?HUO%aU%h](PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%aU&hV(PQ'mSOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}S'SV'mSOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}S'lVOz(Rz{'i{!P(R!P!Q)^!Q;'S(R;'S;=`)Q<%lO(RS(UVOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}S(nUOz(R{!P(R!P!Q(k!Q;'S(R;'S;=`)Q<%lO(RS)TP;=`<%l(RS)ZP;=`<%l&}S)cO'nSU)h](PQOY*aYZ,]Zr*ars(Rsz*az{)c{!P*a!P!Q-z!Q#O*a#O#P(R#P;'S*a;'S;=`-n<%lO*aU*f](PQOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%aU+d](PQOY*aYZ,]Zr*ars(Rsz*az{,w{!P*a!P!Q+_!Q#O*a#O#P(R#P;'S*a;'S;=`-n<%lO*aU,bV(PQOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}Q,|V(PQOY,wYZ-cZr,ws#O,w#P;'S,w;'S;=`-h<%lO,wQ-hO(PQQ-kP;=`<%l,wU-qP;=`<%l*aU-wP;=`<%l%aU.RV(PQ'nSOY,wYZ-cZr,ws#O,w#P;'S,w;'S;=`-h<%lO,w_.q](PQ'kX'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_/sV(PQ'kX'mSOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}_0c_#RX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`1b!`#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_1k]#[X(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_2mV'}Q(OX'mSOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}_3]^(PQ(rX'mSOY%aYZ&aZq%aqr4Xrs&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%aV4bj(PQXP'mSOX6SXY4XYZ@QZ^4X^p6Spq4Xqr6Srs7Usz6Sz{;U{!P6S!P!Q=U!Q!}6S!}#OCn#O#P7U#P#y6S#y#z4X#z$Ib6S$Ib$Ic4X$Ic$Id4X$Id$I|6S$I|$I}4X$I}$JO4X$JO;'S6S;'S;=`?U<%lO6SV6]](PQXP'mSOY6SYZ&aZr6Srs7Usz6Sz{;U{!P6S!P!Q=U!Q#O6S#O#P7U#P;'S6S;'S;=`?U<%lO6ST7]XXP'mSOY7UYZ&}Zz7Uz{7x{!P7U!P!Q9[!Q;'S7U;'S;=`:k<%lO7UT7}XXPOY8jYZ(RZz8jz{7x{!P8j!P!Q:q!Q;'S8j;'S;=`:e<%lO8jT8oXXPOY7UYZ&}Zz7Uz{7x{!P7U!P!Q9[!Q;'S7U;'S;=`:k<%lO7UT9aXXPOY8jYZ(RZz8jz{9|{!P8j!P!Q9[!Q;'S8j;'S;=`:e<%lO8jP:RSXPOY9|Z;'S9|;'S;=`:_<%lO9|P:bP;=`<%l9|T:hP;=`<%l8jT:nP;=`<%l7UT:xSXP'nSOY9|Z;'S9|;'S;=`:_<%lO9|V;]](PQXPOY<UYZ,]Zr<Urs8jsz<Uz{;U{!P<U!P!Q?[!Q#O<U#O#P8j#P;'S<U;'S;=`?O<%lO<UV<]](PQXPOY6SYZ&aZr6Srs7Usz6Sz{;U{!P6S!P!Q=U!Q#O6S#O#P7U#P;'S6S;'S;=`?U<%lO6SV=]](PQXPOY<UYZ,]Zr<Urs8jsz<Uz{>U{!P<U!P!Q=U!Q#O<U#O#P8j#P;'S<U;'S;=`?O<%lO<UR>]X(PQXPOY>UYZ-cZr>Urs9|s#O>U#O#P9|#P;'S>U;'S;=`>x<%lO>UR>{P;=`<%l>UV?RP;=`<%l<UV?XP;=`<%l6SV?eX(PQXP'nSOY>UYZ-cZr>Urs9|s#O>U#O#P9|#P;'S>U;'S;=`>x<%lO>UV@Xe(PQ'mSOX&}X^Aj^p&}pqAjqz&}z{'i{!P&}!P!Q(k!Q!}&}!}#OCQ#O#y&}#y#zAj#z$Ib&}$Ib$IcAj$Ic$IdAj$Id$I|&}$I|$I}Aj$I}$JOAj$JO;'S&};'S;=`)W<%lO&}TAoe'mSOX&}X^Aj^p&}pqAjqz&}z{'i{!P&}!P!Q(k!Q!}&}!}#OCQ#O#y&}#y#zAj#z$Ib&}$Ib$IcAj$Ic$IdAj$Id$I|&}$I|$I}Aj$I}$JOAj$JO;'S&};'S;=`)W<%lO&}TCXV'pP'mSOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}VCy](PQ'pPXP'mSOY6SYZ&aZr6Srs7Usz6Sz{;U{!P6S!P!Q=U!Q#O6S#O#P7U#P;'S6S;'S;=`?U<%lO6S_D{i(PQ(iW'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!c%a!c!}Fj!}#O%a#O#P&}#P#R%a#R#SFj#S#T%a#T#oFj#o${%a${$|Fj$|4w%a4w5bFj5b5i%a5i6SFj6S;'S%a;'S;=`-t<%lO%a_Fsj(PQ^X'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q![Fj![!c%a!c!}Fj!}#O%a#O#P&}#P#R%a#R#SFj#S#T%a#T#oFj#o${%a${$|Fj$|4w%a4w5bFj5b5i%a5i6SFj6S;'S%a;'S;=`-t<%lO%a_Hn_(lX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`Im!`#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_Iv]#ZX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_Jx_!{X(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`Im!`#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_LOm(PQ'mSOYMyYZ!!RZrMyrs!#cswMywx! PxzMyz{!$T{!PMy!P!Q!&X!Q!cMy!c!}!']!}#OMy#O#P!+X#P#RMy#R#S!']#S#TMy#T#f!']#f#g!3j#g#o!']#o${My${$|!']$|4wMy4w5b!']5b5iMy5i6S!']6S;'SMy;'S;=`!7d<%lOMy_NQ_(PQ'mSOY%aYZ&aZr%ars&}sw%awx! Pxz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_! Y](PQuX'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!!YX(PQ'mSOw&}wx!!uxz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}]!!|VuX'mSOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}]!#hX'mSOw&}wx!!uxz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}_!$Y_(PQOY*aYZ,]Zr*ars(Rsw*awx!%Xxz*az{)c{!P*a!P!Q-z!Q#O*a#O#P(R#P;'S*a;'S;=`-n<%lO*a_!%`](PQuXOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!&^_(PQOY*aYZ,]Zr*ars(Rsw*awx!%Xxz*az{,w{!P*a!P!Q+_!Q#O*a#O#P(R#P;'S*a;'S;=`-n<%lO*a_!'fl(PQ'zX'mSOY%aYZ&aZr%ars&}sw%awx! Pxz%az{)c{!P%a!P!Q+_!Q![!)^![!c%a!c!}!)^!}#O%a#O#P&}#P#R%a#R#S!)^#S#T%a#T#o!)^#o${%a${$|!)^$|4w%a4w5b!)^5b5i%a5i6S!)^6S;'S%a;'S;=`-t<%lO%a_!)gj(PQ'zX'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q![!)^![!c%a!c!}!)^!}#O%a#O#P&}#P#R%a#R#S!)^#S#T%a#T#o!)^#o${%a${$|!)^$|4w%a4w5b!)^5b5i%a5i6S!)^6S;'S%a;'S;=`-t<%lO%a]!+^Z'mSOz!#cz{!,P{!P!#c!P!Q!-Z!Q#i!#c#i#j!-v#j#l!#c#l#m!/r#m;'S!#c;'S;=`!3d<%lO!#c]!,SXOw(Rwx!,oxz(Rz{'i{!P(R!P!Q)^!Q;'S(R;'S;=`)Q<%lO(R]!,tVuXOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}]!-^WOw(Rwx!,oxz(R{!P(R!P!Q(k!Q;'S(R;'S;=`)Q<%lO(R]!-{^'mSOz&}z{'i{!P&}!P!Q(k!Q![!.w![!c&}!c!i!.w!i#T&}#T#Z!.w#Z#o&}#o#p!1h#p;'S&};'S;=`)W<%lO&}]!.|['mSOz&}z{'i{!P&}!P!Q(k!Q![!/r![!c&}!c!i!/r!i#T&}#T#Z!/r#Z;'S&};'S;=`)W<%lO&}]!/w['mSOz&}z{'i{!P&}!P!Q(k!Q![!0m![!c&}!c!i!0m!i#T&}#T#Z!0m#Z;'S&};'S;=`)W<%lO&}]!0r['mSOz&}z{'i{!P&}!P!Q(k!Q![!#c![!c&}!c!i!#c!i#T&}#T#Z!#c#Z;'S&};'S;=`)W<%lO&}]!1m['mSOz&}z{'i{!P&}!P!Q(k!Q![!2c![!c&}!c!i!2c!i#T&}#T#Z!2c#Z;'S&};'S;=`)W<%lO&}]!2h^'mSOz&}z{'i{!P&}!P!Q(k!Q![!2c![!c&}!c!i!2c!i#T&}#T#Z!2c#Z#q&}#q#r!#c#r;'S&};'S;=`)W<%lO&}]!3gP;=`<%l!#c_!3sm(PQ'zX'mSOY%aYZ&aZr%ars&}st!5ntw%awx! Pxz%az{)c{!P%a!P!Q+_!Q![!)^![!c%a!c!}!)^!}#O%a#O#P&}#P#R%a#R#S!)^#S#T%a#T#o!)^#o${%a${$|!)^$|4w%a4w5b!)^5b5i%a5i6S!)^6S;'S%a;'S;=`-t<%lO%a_!5ui(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!c%a!c!}!)^!}#O%a#O#P&}#P#R%a#R#S!)^#S#T%a#T#o!)^#o${%a${$|!)^$|4w%a4w5b!)^5b5i%a5i6S!)^6S;'S%a;'S;=`-t<%lO%a_!7gP;=`<%lMy_!7s]!QX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!8u]!SX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!9u_(tX(PQOY*aYZ,]Zr*ars(Rsz*az{)c{!P*a!P!Q-z!Q!_*a!_!`!:t!`#O*a#O#P(R#P;'S*a;'S;=`-n<%lO*a_!:{]#ZX(PQOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!;}_'{X(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`Im!`#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!=V]!nX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!>X`(QX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`Im!`!a!?Z!a#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!?d]#]X(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!@f^(qX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!O%a!O!P!Ab!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!Ak`!uX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!O%a!O!P!Bm!P!Q+_!Q!_%a!_!`!Co!`#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!Bv]#OX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%aV!Cx](cP(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_!Dx_(PQ(kXOY*aYZ,]Zr*ars(Rsz*az{!Ew{!P*a!P!Q!Fe!Q!_*a!_!`!:t!`#O*a#O#P(R#P;'S*a;'S;=`-n<%lO*a_!FOV'l](PQOY,wYZ-cZr,ws#O,w#P;'S,w;'S;=`-h<%lO,w_!Fl](PQUXOY!GeYZ,]Zr!Gers!J{sz!Gez{# ]{!P!Ge!P!Q!Fe!Q#O!Ge#O#P!J{#P;'S!Ge;'S;=`#!V<%lO!Ge_!Gl](PQUXOY!HeYZ&aZr!Hers!Igsz!Hez{!Mg{!P!He!P!Q!Fe!Q#O!He#O#P!Ig#P;'S!He;'S;=`#!]<%lO!He_!Hn](PQUX'mSOY!HeYZ&aZr!Hers!Igsz!Hez{!Mg{!P!He!P!Q!Fe!Q#O!He#O#P!Ig#P;'S!He;'S;=`#!]<%lO!He]!InXUX'mSOY!IgYZ&}Zz!Igz{!JZ{!P!Ig!P!Q!Km!Q;'S!Ig;'S;=`!L|<%lO!Ig]!J`XUXOY!J{YZ(RZz!J{z{!JZ{!P!J{!P!Q!MS!Q;'S!J{;'S;=`!Lv<%lO!J{]!KQXUXOY!IgYZ&}Zz!Igz{!JZ{!P!Ig!P!Q!Km!Q;'S!Ig;'S;=`!L|<%lO!Ig]!KrXUXOY!J{YZ(RZz!J{z{!L_{!P!J{!P!Q!Km!Q;'S!J{;'S;=`!Lv<%lO!J{X!LdSUXOY!L_Z;'S!L_;'S;=`!Lp<%lO!L_X!LsP;=`<%l!L_]!LyP;=`<%l!J{]!MPP;=`<%l!Ig]!MZSUX'nSOY!L_Z;'S!L_;'S;=`!Lp<%lO!L__!Mn](PQUXOY!GeYZ,]Zr!Gers!J{sz!Gez{!Mg{!P!Ge!P!Q!Ng!Q#O!Ge#O#P!J{#P;'S!Ge;'S;=`#!V<%lO!Ge_!NpX(PQUX'nSOY# ]YZ-cZr# ]rs!L_s#O# ]#O#P!L_#P;'S# ];'S;=`#!P<%lO# ]Z# dX(PQUXOY# ]YZ-cZr# ]rs!L_s#O# ]#O#P!L_#P;'S# ];'S;=`#!P<%lO# ]Z#!SP;=`<%l# ]_#!YP;=`<%l!Ge_#!`P;=`<%l!He_#!ljwX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q![#$^![#O%a#O#P&}#P#R%a#R#S#$^#S#U%a#U#V#0i#V#]%a#]#^#%u#^#c%a#c#d#3a#d#i%a#i#j#%u#j#l%a#l#m#6R#m;'S%a;'S;=`-t<%lO%a_#$gdwX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q![#$^![#O%a#O#P&}#P#R%a#R#S#$^#S#]%a#]#^#%u#^#i%a#i#j#%u#j;'S%a;'S;=`-t<%lO%a_#%|g(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!R%a!R!S#'e!S!T%a!T!U#*y!U!W%a!W!X#,P!X!Y%a!Y!Z#)w!Z#O%a#O#P&}#P#g%a#g#h#-V#h;'S%a;'S;=`-t<%lO%a_#'la(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!S%a!S!T#(q!T!W%a!W!X#)w!X#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#(x_(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!Y%a!Y!Z#)w!Z#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#*Q]wX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#+Q_(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!S%a!S!T#)w!T#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#,W_(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!U%a!U!V#)w!V#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#-^_(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P#]%a#]#^#.]#^;'S%a;'S;=`-t<%lO%a_#.d_(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P#n%a#n#o#/c#o;'S%a;'S;=`-t<%lO%a_#/j_(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P#X%a#X#Y#)w#Y;'S%a;'S;=`-t<%lO%a_#0pa(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!R#1u!R!S#1u!S#O%a#O#P&}#P#R%a#R#S#1u#S;'S%a;'S;=`-t<%lO%a_#2OewX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!R#1u!R!S#1u!S#O%a#O#P&}#P#R%a#R#S#1u#S#]%a#]#^#%u#^#i%a#i#j#%u#j;'S%a;'S;=`-t<%lO%a_#3h`(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!Y#4j!Y#O%a#O#P&}#P#R%a#R#S#4j#S;'S%a;'S;=`-t<%lO%a_#4sdwX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!Y#4j!Y#O%a#O#P&}#P#R%a#R#S#4j#S#]%a#]#^#%u#^#i%a#i#j#%u#j;'S%a;'S;=`-t<%lO%a_#6Yd(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q![#7h![!c%a!c!i#7h!i#O%a#O#P&}#P#R%a#R#S#7h#S#T%a#T#Z#7h#Z;'S%a;'S;=`-t<%lO%a_#7qhwX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q![#7h![!c%a!c!i#7h!i#O%a#O#P&}#P#R%a#R#S#7h#S#T%a#T#Z#7h#Z#]%a#]#^#%u#^#i%a#i#j#%u#j;'S%a;'S;=`-t<%lO%a_#9f_qX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q![%a![!]#:e!]#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#:n]cX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#;p]|X(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#<r`#[X(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!^%a!^!_#=t!_!`1b!`#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#=}_(mX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`Im!`#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#?V`oX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`1b!`!a#@X!a#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#@b]#^X(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#Ad`#[X(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`1b!`!a#Bf!a#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#Bo_(nX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`Im!`#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#Cw](uX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#Dy](bX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_#E}j(PQ#UW'mS'sPOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q![#Er![!c%a!c!}#Er!}#O%a#O#P&}#P#R%a#R#S#Er#S#T%a#T#o#Er#o${%a${$|#Er$|4w%a4w5b#Er5b5i%a5i6S#Er6S;'S%a;'S;=`-t<%lO%a_#Gx]!wX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%aU#HvZ'mSOz#Iiz{#JV{!P#Ii!P!Q#Jq!Q#i#Ii#i#j#KY#j#l#Ii#l#m#MU#m;'S#Ii;'S;=`$!v<%lO#IiU#IpVtQ'mSOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}U#J[VtQOz(Rz{'i{!P(R!P!Q)^!Q;'S(R;'S;=`)Q<%lO(RU#JvUtQOz(R{!P(R!P!Q(k!Q;'S(R;'S;=`)Q<%lO(RU#K_^'mSOz&}z{'i{!P&}!P!Q(k!Q![#LZ![!c&}!c!i#LZ!i#T&}#T#Z#LZ#Z#o&}#o#p#Nz#p;'S&};'S;=`)W<%lO&}U#L`['mSOz&}z{'i{!P&}!P!Q(k!Q![#MU![!c&}!c!i#MU!i#T&}#T#Z#MU#Z;'S&};'S;=`)W<%lO&}U#MZ['mSOz&}z{'i{!P&}!P!Q(k!Q![#NP![!c&}!c!i#NP!i#T&}#T#Z#NP#Z;'S&};'S;=`)W<%lO&}U#NU['mSOz&}z{'i{!P&}!P!Q(k!Q![#Ii![!c&}!c!i#Ii!i#T&}#T#Z#Ii#Z;'S&};'S;=`)W<%lO&}U$ P['mSOz&}z{'i{!P&}!P!Q(k!Q![$ u![!c&}!c!i$ u!i#T&}#T#Z$ u#Z;'S&};'S;=`)W<%lO&}U$ z^'mSOz&}z{'i{!P&}!P!Q(k!Q![$ u![!c&}!c!i$ u!i#T&}#T#Z$ u#Z#q&}#q#r#Ii#r;'S&};'S;=`)W<%lO&}U$!yP;=`<%l#Ii_$#V]YX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_$$X_(oX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`Im!`#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_$%cl(PQ#UW'mS'sPOY%aYZ&aZr%ars$'Zsw%awx$'wxz%az{)c{!P%a!P!Q+_!Q![#Er![!c%a!c!}#Er!}#O%a#O#P&}#P#R%a#R#S#Er#S#T%a#T#o#Er#o${%a${$|#Er$|4w%a4w5b#Er5b5i%a5i6S#Er6S;'S%a;'S;=`-t<%lO%a]$'bV(OX'mSOz&}z{'i{!P&}!P!Q(k!Q;'S&};'S;=`)W<%lO&}_$(O_(PQ'mSOYMyYZ!!RZrMyrs!#cswMywx! PxzMyz{!$T{!PMy!P!Q!&X!Q#OMy#O#P!+X#P;'SMy;'S;=`!7d<%lOMy_$)Yj(PQ#UW'mS'sPOY%aYZ&aZr%ars$'Zsz%az{)c{!P%a!P!Q+_!Q![#Er![!c%a!c!}#Er!}#O%a#O#P&}#P#R%a#R#S#Er#S#T%a#T#o#Er#o${%a${$|#Er$|4w%a4w5b#Er5b5i%a5i6S#Er6S;'S%a;'S;=`-t<%lO%a_$+Vk(PQ#UW'mS'sPOY%aYZ&aZr%ars&}st$,ztz%az{)c{!P%a!P!Q+_!Q![#Er![!c%a!c!}#Er!}#O%a#O#P&}#P#R%a#R#S#Er#S#T%a#T#o#Er#o${%a${$|#Er$|4w%a4w5b#Er5b5i%a5i6S#Er6S;'S%a;'S;=`-t<%lO%aV$-Ri(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!c%a!c!}$.p!}#O%a#O#P&}#P#R%a#R#S$.p#S#T%a#T#o$.p#o${%a${$|$.p$|4w%a4w5b$.p5b5i%a5i6S$.p6S;'S%a;'S;=`-t<%lO%aV$.yj(PQ'mS'sPOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q![$.p![!c%a!c!}$.p!}#O%a#O#P&}#P#R%a#R#S$.p#S#T%a#T#o$.p#o${%a${$|$.p$|4w%a4w5b$.p5b5i%a5i6S$.p6S;'S%a;'S;=`-t<%lO%a_$0t]zX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_$1va(dX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q!_%a!_!`Im!`#O%a#O#P&}#P#p%a#p#q$2{#q;'S%a;'S;=`-t<%lO%a_$3U](pX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_$4W]yX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a_$5Y](sX(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%aV$6[]'oP(PQ'mSOY%aYZ&aZr%ars&}sz%az{)c{!P%a!P!Q+_!Q#O%a#O#P&}#P;'S%a;'S;=`-t<%lO%a",
    tokenizers: [Hm, Um, Vm, Wm, 0, 1, 2, 3],
    topRules: { SourceFile: [0, 8] },
    specialized: [{ term: 311, get: (e) => Km[e] || -1 }],
    tokenPrec: 18860,
  }),
  Jm = Kc.define({
    name: `rust`,
    parser: qm.configure({
      props: [
        ul.add({
          IfExpression: bl({ except: /^\s*({|else\b)/ }),
          "String BlockComment": () => null,
          AttributeItem: (e) => e.continue(),
          "Statement MatchArm": bl(),
        }),
        xl.add((e) => {
          if (/(Block|edTokens|List)$/.test(e.name)) return Sl
          if (e.name == `BlockComment`) return (e) => ({ from: e.from + 2, to: e.to - 2 })
        }),
      ],
    }),
    languageData: {
      commentTokens: { line: `//`, block: { open: `/*`, close: `*/` } },
      indentOnInput: /^\s*(?:\{|\})$/,
      closeBrackets: { stringPrefixes: [`b`, `r`, `br`] },
    },
  })
function Ym() {
  return new rl(Jm)
}
var Xm = {
    name: `toml`,
    startState: function () {
      return { inString: !1, stringType: ``, lhs: !0, inArray: 0 }
    },
    token: function (e, t) {
      let n
      if (
        !t.inString && (n = e.match(/^('''|"""|'|")/)) && (t.stringType = n[0], t.inString = !0),
          e.sol() && !t.inString && t.inArray === 0 && (t.lhs = !0),
          t.inString
      ) {
        for (; t.inString;) {
          if (e.match(t.stringType)) t.inString = !1
          else if (e.peek() === `\\`) e.next(), e.next()
          else if (e.eol()) break
          else e.match(/^.[^\\\"\']*/)
        }
        return t.lhs ? `property` : `string`
      }
      return t.inArray && e.peek() === `]`
        ? (e.next(), t.inArray--, `bracket`)
        : t.lhs && e.peek() === `[` && e.skipTo(`]`)
        ? (e.next(), e.peek() === `]` && e.next(), `atom`)
        : e.peek() === `#`
        ? (e.skipToEnd(), `comment`)
        : e.eatSpace()
        ? null
        : t.lhs && e.eatWhile(function (e) {
            return e != `=` && e != ` `
          })
        ? `property`
        : t.lhs && e.peek() === `=`
        ? (e.next(), t.lhs = !1, null)
        : !t.lhs && e.match(/^\d\d\d\d[\d\-\:\.T]*Z/) || !t.lhs && (e.match(`true`) || e.match(`false`))
        ? `atom`
        : !t.lhs && e.peek() === `[`
        ? (t.inArray++, e.next(), `bracket`)
        : !t.lhs && e.match(/^\-?\d+(?:\.\d+)?/)
        ? `number`
        : (e.eatSpace() || e.next(), null)
    },
    languageData: { commentTokens: { line: `#` } },
  },
  Zm = {}
function Qm(e, t) {
  for (var n = 0; n < t.length; n++) Zm[t[n]] = e
}
var $m = [`true`, `false`],
  eh = [`if`, `then`, `do`, `else`, `elif`, `while`, `until`, `for`, `in`, `esac`, `fi`, `fin`, `fil`, `done`, `exit`, `set`, `unset`, `export`, `function`],
  th =
    `ab.awk.bash.beep.cat.cc.cd.chown.chmod.chroot.clear.cp.curl.cut.diff.echo.find.gawk.gcc.get.git.grep.hg.kill.killall.ln.ls.make.mkdir.openssl.mv.nc.nl.node.npm.ping.ps.restart.rm.rmdir.sed.service.sh.shopt.shred.source.sort.sleep.ssh.start.stop.su.sudo.svn.tee.telnet.top.touch.vi.vim.wall.wc.wget.who.write.yes.zsh`
      .split(`.`)
Qm(`atom`, $m), Qm(`keyword`, eh), Qm(`builtin`, th)
function nh(e, t) {
  if (e.eatSpace()) return null
  var n = e.sol(), r = e.next()
  if (r === `\\`) return e.next(), null
  if (r === `'` || r === `"` || r === "`") return t.tokens.unshift(rh(r, r === "`" ? `quote` : `string`)), sh(e, t)
  if (r === `#`) return n && e.eat(`!`) ? (e.skipToEnd(), `meta`) : (e.skipToEnd(), `comment`)
  if (r === `$`) return t.tokens.unshift(ah), sh(e, t)
  if (r === `+` || r === `=`) return `operator`
  if (r === `-`) return e.eat(`-`), e.eatWhile(/\w/), `attribute`
  if (r == `<`) {
    if (e.match(`<<`)) return `operator`
    var i = e.match(/^<-?\s*(?:['"]([^'"]*)['"]|([^'"\s]*))/)
    if (i) return t.tokens.unshift(oh(i[1] || i[2])), `string.special`
  }
  if (/\d/.test(r) && (e.eatWhile(/\d/), e.eol() || !/\w/.test(e.peek()))) return `number`
  e.eatWhile(/[\w-]/)
  var a = e.current()
  return e.peek() === `=` && /\w+/.test(a) ? `def` : Zm.hasOwnProperty(a) ? Zm[a] : null
}
function rh(e, t) {
  var n = e == `(` ? `)` : e == `{` ? `}` : e
  return function (r, i) {
    for (var a, o = !1; (a = r.next()) != null;) {
      if (a === n && !o) {
        i.tokens.shift()
        break
      }
      if (a === `$` && !o && e !== `'` && r.peek() != n) {
        o = !0, r.backUp(1), i.tokens.unshift(ah)
        break
      }
      if (!o && e !== n && a === e) return i.tokens.unshift(rh(e, t)), sh(r, i)
      if (!o && /['"]/.test(a) && !/['"]/.test(e)) {
        i.tokens.unshift(ih(a, `string`)), r.backUp(1)
        break
      }
      o = !o && a === `\\`
    }
    return t
  }
}
function ih(e, t) {
  return function (n, r) {
    return r.tokens[0] = rh(e, t), n.next(), sh(n, r)
  }
}
var ah = function (e, t) {
  t.tokens.length > 1 && e.eat(`$`)
  var n = e.next()
  return /['"({]/.test(n)
    ? (t.tokens[0] = rh(n, n == `(` ? `quote` : n == `{` ? `def` : `string`), sh(e, t))
    : (/\d/.test(n) || e.eatWhile(/\w/), t.tokens.shift(), `def`)
}
function oh(e) {
  return function (t, n) {
    return t.sol() && t.string == e && n.tokens.shift(), t.skipToEnd(), `string.special`
  }
}
function sh(e, t) {
  return (t.tokens[0] || nh)(e, t)
}
var ch = {
  name: `shell`,
  startState: function () {
    return { tokens: [] }
  },
  token: function (e, t) {
    return sh(e, t)
  },
  languageData: { autocomplete: $m.concat(eh, th), closeBrackets: { brackets: [`(`, `[`, `{`, `'`, `"`, "`"] }, commentTokens: { line: `#` } },
}
function lh(e) {
  var t = e.statementIndent,
    n = e.jsonld,
    r = e.json || n,
    i = e.typescript,
    a = e.wordCharacters || /[\w$\xa1-\uffff]/,
    o = function () {
      function e(e) {
        return { type: e, style: `keyword` }
      }
      var t = e(`keyword a`), n = e(`keyword b`), r = e(`keyword c`), i = e(`keyword d`), a = e(`operator`), o = { type: `atom`, style: `atom` }
      return {
        if: e(`if`),
        while: t,
        with: t,
        else: n,
        do: n,
        try: n,
        finally: n,
        return: i,
        break: i,
        continue: i,
        new: e(`new`),
        delete: r,
        void: r,
        throw: r,
        debugger: e(`debugger`),
        var: e(`var`),
        const: e(`var`),
        let: e(`var`),
        function: e(`function`),
        catch: e(`catch`),
        for: e(`for`),
        switch: e(`switch`),
        case: e(`case`),
        default: e(`default`),
        in: a,
        typeof: a,
        instanceof: a,
        true: o,
        false: o,
        null: o,
        undefined: o,
        NaN: o,
        Infinity: o,
        this: e(`this`),
        class: e(`class`),
        super: e(`atom`),
        yield: r,
        export: e(`export`),
        import: e(`import`),
        extends: r,
        await: r,
      }
    }(),
    s = /[+\-*&%=<>!?|~^@]/,
    c = /^@(context|id|value|language|type|container|list|set|reverse|index|base|vocab|graph)"/
  function l(e) {
    for (var t = !1, n, r = !1; (n = e.next()) != null;) {
      if (!t) {
        if (n == `/` && !r) return
        n == `[` ? r = !0 : r && n == `]` && (r = !1)
      }
      t = !t && n == `\\`
    }
  }
  var u, d
  function f(e, t, n) {
    return u = e, d = n, t
  }
  function p(e, t) {
    var n = e.next()
    if (n == `"` || n == `'`) return t.tokenize = m(n), t.tokenize(e, t)
    if (n == `.` && e.match(/^\d[\d_]*(?:[eE][+\-]?[\d_]+)?/)) return f(`number`, `number`)
    if (n == `.` && e.match(`..`)) return f(`spread`, `meta`)
    if (/[\[\]{}\(\),;\:\.]/.test(n)) return f(n)
    if (n == `=` && e.eat(`>`)) return f(`=>`, `operator`)
    if (n == `0` && e.match(/^(?:x[\dA-Fa-f_]+|o[0-7_]+|b[01_]+)n?/)) return f(`number`, `number`)
    if (/\d/.test(n)) return e.match(/^[\d_]*(?:n|(?:\.[\d_]*)?(?:[eE][+\-]?[\d_]+)?)?/), f(`number`, `number`)
    if (n == `/`) {
      return e.eat(`*`)
        ? (t.tokenize = h, h(e, t))
        : e.eat(`/`)
        ? (e.skipToEnd(), f(`comment`, `comment`))
        : ht(e, t, 1)
        ? (l(e), e.match(/^\b(([gimyus])(?![gimyus]*\2))+\b/), f(`regexp`, `string.special`))
        : (e.eat(`=`), f(`operator`, `operator`, e.current()))
    }
    if (n == "`") return t.tokenize = g, g(e, t)
    if (n == `#` && e.peek() == `!`) return e.skipToEnd(), f(`meta`, `meta`)
    if (n == `#` && e.eatWhile(a)) return f(`variable`, `property`)
    if (n == `<` && e.match(`!--`) || n == `-` && e.match(`->`) && !/\S/.test(e.string.slice(0, e.start))) return e.skipToEnd(), f(`comment`, `comment`)
    if (s.test(n)) {
      return n == `>` && t.lexical && t.lexical.type == `>` ||
        (e.eat(`=`) ? (n == `!` || n == `=`) && e.eat(`=`) : /[<>*+\-|&?]/.test(n) && (e.eat(n), n == `>` && e.eat(n))),
        n == `?` && e.eat(`.`) ? f(`.`) : f(`operator`, `operator`, e.current())
    }
    if (a.test(n)) {
      e.eatWhile(a)
      var r = e.current()
      if (t.lastType != `.`) {
        if (o.propertyIsEnumerable(r)) {
          var i = o[r]
          return f(i.type, i.style, r)
        }
        if (r == `async` && e.match(/^(\s|\/\*([^*]|\*(?!\/))*?\*\/)*[\[\(\w]/, !1)) return f(`async`, `keyword`, r)
      }
      return f(`variable`, `variable`, r)
    }
  }
  function m(e) {
    return function (t, r) {
      var i = !1, a
      if (n && t.peek() == `@` && t.match(c)) return r.tokenize = p, f(`jsonld-keyword`, `meta`)
      for (; (a = t.next()) != null && (a != e || i);) i = !i && a == `\\`
      return i || (r.tokenize = p), f(`string`, `string`)
    }
  }
  function h(e, t) {
    for (var n = !1, r; r = e.next();) {
      if (r == `/` && n) {
        t.tokenize = p
        break
      }
      n = r == `*`
    }
    return f(`comment`, `comment`)
  }
  function g(e, t) {
    for (var n = !1, r; (r = e.next()) != null;) {
      if (!n && (r == "`" || r == `$` && e.eat(`{`))) {
        t.tokenize = p
        break
      }
      n = !n && r == `\\`
    }
    return f(`quasi`, `string.special`, e.current())
  }
  var _ = `([{}])`
  function v(e, t) {
    t.fatArrowAt &&= null
    var n = e.string.indexOf(`=>`, e.start)
    if (!(n < 0)) {
      if (i) {
        var r = /:\s*(?:\w+(?:<[^>]*>|\[\])?|\{[^}]*\})\s*$/.exec(e.string.slice(e.start, n))
        r && (n = r.index)
      }
      for (var o = 0, s = !1, c = n - 1; c >= 0; --c) {
        var l = e.string.charAt(c), u = _.indexOf(l)
        if (u >= 0 && u < 3) {
          if (!o) {
            ++c
            break
          }
          if (--o == 0) {
            l == `(` && (s = !0)
            break
          }
        } else if (u >= 3 && u < 6) ++o
        else if (a.test(l)) s = !0
        else if (/["'\/`]/.test(l)) {
          for (;; --c) {
            if (c == 0) return
            if (e.string.charAt(c - 1) == l && e.string.charAt(c - 2) != `\\`) {
              c--
              break
            }
          }
        } else if (s && !o) {
          ++c
          break
        }
      }
      s && !o && (t.fatArrowAt = c)
    }
  }
  var ee = { atom: !0, number: !0, variable: !0, string: !0, regexp: !0, this: !0, import: !0, "jsonld-keyword": !0 }
  function te(e, t, n, r, i, a) {
    this.indented = e, this.column = t, this.type = n, this.prev = i, this.info = a, r != null && (this.align = r)
  }
  function ne(e, t) {
    for (var n = e.localVars; n; n = n.next) if (n.name == t) return !0
    for (var r = e.context; r; r = r.prev) for (var n = r.vars; n; n = n.next) if (n.name == t) return !0
  }
  function re(e, t, n, i, a) {
    var o = e.cc
    for (y.state = e, y.stream = a, y.marked = null, y.cc = o, y.style = t, e.lexical.hasOwnProperty(`align`) || (e.lexical.align = !0);;) {
      if ((o.length ? o.pop() : r ? A : k)(n, i)) {
        for (; o.length && o[o.length - 1].lex;) o.pop()()
        return y.marked ? y.marked : n == `variable` && ne(e, i) ? `variableName.local` : t
      }
    }
  }
  var y = { state: null, column: null, marked: null, cc: null }
  function b() {
    for (var e = arguments.length - 1; e >= 0; e--) y.cc.push(arguments[e])
  }
  function x() {
    return b.apply(null, arguments), !0
  }
  function ie(e, t) {
    for (var n = t; n; n = n.next) if (n.name == e) return !0
    return !1
  }
  function ae(t) {
    var n = y.state
    if (y.marked = `def`, n.context) {
      if (n.lexical.info == `var` && n.context && n.context.block) {
        var r = oe(t, n.context)
        if (r != null) {
          n.context = r
          return
        }
      } else if (!ie(t, n.localVars)) {
        n.localVars = new S(t, n.localVars)
        return
      }
    }
    e.globalVars && !ie(t, n.globalVars) && (n.globalVars = new S(t, n.globalVars))
  }
  function oe(e, t) {
    if (!t) return null
    if (t.block) {
      var n = oe(e, t.prev)
      return n ? n == t.prev ? t : new ce(n, t.vars, !0) : null
    }
    return ie(e, t.vars) ? t : new ce(t.prev, new S(e, t.vars), !1)
  }
  function se(e) {
    return e == `public` || e == `private` || e == `protected` || e == `abstract` || e == `readonly`
  }
  function ce(e, t, n) {
    this.prev = e, this.vars = t, this.block = n
  }
  function S(e, t) {
    this.name = e, this.next = t
  }
  var le = new S(`this`, new S(`arguments`, null))
  function C() {
    y.state.context = new ce(y.state.context, y.state.localVars, !1), y.state.localVars = le
  }
  function w() {
    y.state.context = new ce(y.state.context, y.state.localVars, !0), y.state.localVars = null
  }
  C.lex = w.lex = !0
  function T() {
    y.state.localVars = y.state.context.vars, y.state.context = y.state.context.prev
  }
  T.lex = !0
  function E(e, t) {
    var n = function () {
      var n = y.state, r = n.indented
      if (n.lexical.type == `stat`) r = n.lexical.indented
      else for (var i = n.lexical; i && i.type == `)` && i.align; i = i.prev) r = i.indented
      n.lexical = new te(r, y.stream.column(), e, null, n.lexical, t)
    }
    return n.lex = !0, n
  }
  function D() {
    var e = y.state
    e.lexical.prev && (e.lexical.type == `)` && (e.indented = e.lexical.indented), e.lexical = e.lexical.prev)
  }
  D.lex = !0
  function O(e) {
    function t(n) {
      return n == e ? x() : e == `;` || n == `}` || n == `)` || n == `]` ? b() : x(t)
    }
    return t
  }
  function k(e, t) {
    return e == `var`
      ? x(E(`vardef`, t), He, O(`;`), D)
      : e == `keyword a`
      ? x(E(`form`), fe, k, D)
      : e == `keyword b`
      ? x(E(`form`), k, D)
      : e == `keyword d`
      ? y.stream.match(/^\s*$/, !1) ? x() : x(E(`stat`), pe, O(`;`), D)
      : e == `debugger`
      ? x(O(`;`))
      : e == `{`
      ? x(E(`}`), w, ke, D, T)
      : e == `;`
      ? x()
      : e == `if`
      ? (y.state.lexical.info == `else` && y.state.cc[y.state.cc.length - 1] == D && y.state.cc.pop()(), x(E(`form`), fe, k, D, qe))
      : e == `function`
      ? x(Xe)
      : e == `for`
      ? x(E(`form`), w, Je, k, T, D)
      : e == `class` || i && t == `interface`
      ? (y.marked = `keyword`, x(E(`form`, e == `class` ? e : t), tt, D))
      : e == `variable`
      ? i && t == `declare`
        ? (y.marked = `keyword`, x(k))
        : i && (t == `module` || t == `enum` || t == `type`) && y.stream.match(/^\s*\w/, !1)
        ? (y.marked = `keyword`, t == `enum` ? x(ft) : t == `type` ? x(Qe, O(`operator`), N, O(`;`)) : x(E(`form`), Ue, O(`{`), E(`}`), ke, D, D))
        : i && t == `namespace`
        ? (y.marked = `keyword`, x(E(`form`), A, k, D))
        : i && t == `abstract`
        ? (y.marked = `keyword`, x(k))
        : x(E(`stat`), Ce)
      : e == `switch`
      ? x(E(`form`), fe, O(`{`), E(`}`, `switch`), w, ke, D, D, T)
      : e == `case`
      ? x(A, O(`:`))
      : e == "default"
      ? x(O(`:`))
      : e == `catch`
      ? x(E(`form`), C, ue, k, D, T)
      : e == `export`
      ? x(E(`stat`), it, D)
      : e == `import`
      ? x(E(`stat`), ot, D)
      : e == `async`
      ? x(k)
      : t == `@`
      ? x(A, k)
      : b(E(`stat`), A, O(`;`), D)
  }
  function ue(e) {
    if (e == `(`) return x($e, O(`)`))
  }
  function A(e, t) {
    return j(e, t, !1)
  }
  function de(e, t) {
    return j(e, t, !0)
  }
  function fe(e) {
    return e == `(` ? x(E(`)`), pe, O(`)`), D) : b()
  }
  function j(e, t, n) {
    if (y.state.fatArrowAt == y.stream.start) {
      var r = n ? ye : ve
      if (e == `(`) return x(C, E(`)`), M($e, `)`), D, O(`=>`), r, T)
      if (e == `variable`) return b(C, Ue, O(`=>`), r, T)
    }
    var a = n ? he : me
    return ee.hasOwnProperty(e)
      ? x(a)
      : e == `function`
      ? x(Xe, a)
      : e == `class` || i && t == `interface`
      ? (y.marked = `keyword`, x(E(`form`), et, D))
      : e == `keyword c` || e == `async`
      ? x(n ? de : A)
      : e == `(`
      ? x(E(`)`), pe, O(`)`), D, a)
      : e == `operator` || e == `spread`
      ? x(n ? de : A)
      : e == `[`
      ? x(E(`]`), dt, D, a)
      : e == `{`
      ? Oe(Te, `}`, null, a)
      : e == `quasi`
      ? b(ge, a)
      : e == `new`
      ? x(be(n))
      : x()
  }
  function pe(e) {
    return e.match(/[;\}\)\],]/) ? b() : b(A)
  }
  function me(e, t) {
    return e == `,` ? x(pe) : he(e, t, !1)
  }
  function he(e, t, n) {
    var r = n == 0 ? me : he, a = n == 0 ? A : de
    if (e == `=>`) return x(C, n ? ye : ve, T)
    if (e == `operator`) {
      return /\+\+|--/.test(t) || i && t == `!`
        ? x(r)
        : i && t == `<` && y.stream.match(/^([^<>]|<[^<>]*>)*>\s*\(/, !1)
        ? x(E(`>`), M(N, `>`), D, r)
        : t == `?`
        ? x(A, O(`:`), a)
        : x(a)
    }
    if (e == `quasi`) return b(ge, r)
    if (e != `;`) {
      if (e == `(`) return Oe(de, `)`, `call`, r)
      if (e == `.`) return x(we, r)
      if (e == `[`) return x(E(`]`), pe, O(`]`), D, r)
      if (i && t == `as`) return y.marked = `keyword`, x(N, r)
      if (e == `regexp`) return y.state.lastType = y.marked = `operator`, y.stream.backUp(y.stream.pos - y.stream.start - 1), x(a)
    }
  }
  function ge(e, t) {
    return e == `quasi` ? t.slice(t.length - 2) == "${" ? x(pe, _e) : x(ge) : b()
  }
  function _e(e) {
    if (e == `}`) return y.marked = `string.special`, y.state.tokenize = g, x(ge)
  }
  function ve(e) {
    return v(y.stream, y.state), b(e == `{` ? k : A)
  }
  function ye(e) {
    return v(y.stream, y.state), b(e == `{` ? k : de)
  }
  function be(e) {
    return function (t) {
      return t == `.` ? x(e ? Se : xe) : t == `variable` && i ? x(ze, e ? he : me) : b(e ? de : A)
    }
  }
  function xe(e, t) {
    if (t == `target`) return y.marked = `keyword`, x(me)
  }
  function Se(e, t) {
    if (t == `target`) return y.marked = `keyword`, x(he)
  }
  function Ce(e) {
    return e == `:` ? x(D, k) : b(me, O(`;`), D)
  }
  function we(e) {
    if (e == `variable`) return y.marked = `property`, x()
  }
  function Te(e, t) {
    if (e == `async`) return y.marked = `property`, x(Te)
    if (e == `variable` || y.style == `keyword`) {
      if (y.marked = `property`, t == `get` || t == `set`) return x(Ee)
      var r
      return i && y.state.fatArrowAt == y.stream.start && (r = y.stream.match(/^\s*:\s*/, !1)) && (y.state.fatArrowAt = y.stream.pos + r[0].length), x(De)
    }
    if (e == `number` || e == `string`) return y.marked = n ? `property` : y.style + ` property`, x(De)
    if (e == `jsonld-keyword`) return x(De)
    if (i && se(t)) return y.marked = `keyword`, x(Te)
    if (e == `[`) return x(A, Ae, O(`]`), De)
    if (e == `spread`) return x(de, De)
    if (t == `*`) return y.marked = `keyword`, x(Te)
    if (e == `:`) return b(De)
  }
  function Ee(e) {
    return e == `variable` ? (y.marked = `property`, x(Xe)) : b(De)
  }
  function De(e) {
    if (e == `:`) return x(de)
    if (e == `(`) return b(Xe)
  }
  function M(e, t, n) {
    function r(i, a) {
      if (n ? n.indexOf(i) > -1 : i == `,`) {
        var o = y.state.lexical
        return o.info == `call` && (o.pos = (o.pos || 0) + 1),
          x(function (n, r) {
            return n == t || r == t ? b() : b(e)
          }, r)
      }
      return i == t || a == t ? x() : n && n.indexOf(`;`) > -1 ? b(e) : x(O(t))
    }
    return function (n, i) {
      return n == t || i == t ? x() : b(e, r)
    }
  }
  function Oe(e, t, n) {
    for (var r = 3; r < arguments.length; r++) y.cc.push(arguments[r])
    return x(E(t, n), M(e, t), D)
  }
  function ke(e) {
    return e == `}` ? x() : b(k, ke)
  }
  function Ae(e, t) {
    if (i) {
      if (e == `:`) return x(N)
      if (t == `?`) return x(Ae)
    }
  }
  function je(e, t) {
    if (i && (e == `:` || t == `in`)) return x(N)
  }
  function Me(e) {
    if (i && e == `:`) return y.stream.match(/^\s*\w+\s+is\b/, !1) ? x(A, Ne, N) : x(N)
  }
  function Ne(e, t) {
    if (t == `is`) return y.marked = `keyword`, x()
  }
  function N(e, t) {
    if (t == `keyof` || t == `typeof` || t == `infer` || t == `readonly`) return y.marked = `keyword`, x(t == `typeof` ? de : N)
    if (e == `variable` || t == `void`) return y.marked = `type`, x(Re)
    if (t == `|` || t == `&`) return x(N)
    if (e == `string` || e == `number` || e == `atom`) return x(Re)
    if (e == `[`) return x(E(`]`), M(N, `]`, `,`), D, Re)
    if (e == `{`) return x(E(`}`), Fe, D, Re)
    if (e == `(`) return x(M(F, `)`), Pe, Re)
    if (e == `<`) return x(M(N, `>`), N)
    if (e == `quasi`) return b(Le, Re)
  }
  function Pe(e) {
    if (e == `=>`) return x(N)
  }
  function Fe(e) {
    return e.match(/[\}\)\]]/) ? x() : e == `,` || e == `;` ? x(Fe) : b(Ie, Fe)
  }
  function Ie(e, t) {
    if (e == `variable` || y.style == `keyword`) return y.marked = `property`, x(Ie)
    if (t == `?` || e == `number` || e == `string`) return x(Ie)
    if (e == `:`) return x(N)
    if (e == `[`) return x(O(`variable`), je, O(`]`), Ie)
    if (e == `(`) return b(Ze, Ie)
    if (!e.match(/[;\}\)\],]/)) return x()
  }
  function Le(e, t) {
    return e == `quasi` ? t.slice(t.length - 2) == "${" ? x(N, P) : x(Le) : b()
  }
  function P(e) {
    if (e == `}`) return y.marked = `string.special`, y.state.tokenize = g, x(Le)
  }
  function F(e, t) {
    return e == `variable` && y.stream.match(/^\s*[?:]/, !1) || t == `?` ? x(F) : e == `:` ? x(N) : e == `spread` ? x(F) : b(N)
  }
  function Re(e, t) {
    if (t == `<`) return x(E(`>`), M(N, `>`), D, Re)
    if (t == `|` || e == `.` || t == `&`) return x(N)
    if (e == `[`) return x(N, O(`]`), Re)
    if (t == `extends` || t == `implements`) return y.marked = `keyword`, x(N)
    if (t == `?`) return x(N, O(`:`), N)
  }
  function ze(e, t) {
    if (t == `<`) return x(E(`>`), M(N, `>`), D, Re)
  }
  function Be() {
    return b(N, Ve)
  }
  function Ve(e, t) {
    if (t == `=`) return x(N)
  }
  function He(e, t) {
    return t == `enum` ? (y.marked = `keyword`, x(ft)) : b(Ue, Ae, I, Ke)
  }
  function Ue(e, t) {
    if (i && se(t)) return y.marked = `keyword`, x(Ue)
    if (e == `variable`) return ae(t), x()
    if (e == `spread`) return x(Ue)
    if (e == `[`) return Oe(Ge, `]`)
    if (e == `{`) return Oe(We, `}`)
  }
  function We(e, t) {
    return e == `variable` && !y.stream.match(/^\s*:/, !1)
      ? (ae(t), x(I))
      : (e == `variable` && (y.marked = `property`), e == `spread` ? x(Ue) : e == `}` ? b() : e == `[` ? x(A, O(`]`), O(`:`), We) : x(O(`:`), Ue, I))
  }
  function Ge() {
    return b(Ue, I)
  }
  function I(e, t) {
    if (t == `=`) return x(de)
  }
  function Ke(e) {
    if (e == `,`) return x(He)
  }
  function qe(e, t) {
    if (e == `keyword b` && t == `else`) return x(E(`form`, `else`), k, D)
  }
  function Je(e, t) {
    if (t == `await`) return x(Je)
    if (e == `(`) return x(E(`)`), Ye, D)
  }
  function Ye(e) {
    return e == `var` ? x(He, L) : e == `variable` ? x(L) : b(L)
  }
  function L(e, t) {
    return e == `)` ? x() : e == `;` ? x(L) : t == `in` || t == `of` ? (y.marked = `keyword`, x(A, L)) : b(A, L)
  }
  function Xe(e, t) {
    if (t == `*`) return y.marked = `keyword`, x(Xe)
    if (e == `variable`) return ae(t), x(Xe)
    if (e == `(`) return x(C, E(`)`), M($e, `)`), D, Me, k, T)
    if (i && t == `<`) return x(E(`>`), M(Be, `>`), D, Xe)
  }
  function Ze(e, t) {
    if (t == `*`) return y.marked = `keyword`, x(Ze)
    if (e == `variable`) return ae(t), x(Ze)
    if (e == `(`) return x(C, E(`)`), M($e, `)`), D, Me, T)
    if (i && t == `<`) return x(E(`>`), M(Be, `>`), D, Ze)
  }
  function Qe(e, t) {
    if (e == `keyword` || e == `variable`) return y.marked = `type`, x(Qe)
    if (t == `<`) return x(E(`>`), M(Be, `>`), D)
  }
  function $e(e, t) {
    return t == `@` && x(A, $e), e == `spread` ? x($e) : i && se(t) ? (y.marked = `keyword`, x($e)) : i && e == `this` ? x(Ae, I) : b(Ue, Ae, I)
  }
  function et(e, t) {
    return e == `variable` ? tt(e, t) : R(e, t)
  }
  function tt(e, t) {
    if (e == `variable`) return ae(t), x(R)
  }
  function R(e, t) {
    if (t == `<`) return x(E(`>`), M(Be, `>`), D, R)
    if (t == `extends` || t == `implements` || i && e == `,`) return t == `implements` && (y.marked = `keyword`), x(i ? N : A, R)
    if (e == `{`) return x(E(`}`), nt, D)
  }
  function nt(e, t) {
    if (e == `async` || e == `variable` && (t == `static` || t == `get` || t == `set` || i && se(t)) && y.stream.match(/^\s+#?[\w$\xa1-\uffff]/, !1)) {
      return y.marked = `keyword`, x(nt)
    }
    if (e == `variable` || y.style == `keyword`) return y.marked = `property`, x(rt, nt)
    if (e == `number` || e == `string`) return x(rt, nt)
    if (e == `[`) return x(A, Ae, O(`]`), rt, nt)
    if (t == `*`) return y.marked = `keyword`, x(nt)
    if (i && e == `(`) return b(Ze, nt)
    if (e == `;` || e == `,`) return x(nt)
    if (e == `}`) return x()
    if (t == `@`) return x(A, nt)
  }
  function rt(e, t) {
    if (t == `!` || t == `?`) return x(rt)
    if (e == `:`) return x(N, I)
    if (t == `=`) return x(de)
    var n = y.state.lexical.prev
    return b(n && n.info == `interface` ? Ze : Xe)
  }
  function it(e, t) {
    return t == `*`
      ? (y.marked = `keyword`, x(ut, O(`;`)))
      : t == "default"
      ? (y.marked = `keyword`, x(A, O(`;`)))
      : e == `{`
      ? x(M(at, `}`), ut, O(`;`))
      : b(k)
  }
  function at(e, t) {
    if (t == `as`) return y.marked = `keyword`, x(O(`variable`))
    if (e == `variable`) return b(de, at)
  }
  function ot(e) {
    return e == `string` ? x() : e == `(` ? b(A) : e == `.` ? b(me) : b(st, ct, ut)
  }
  function st(e, t) {
    return e == `{` ? Oe(st, `}`) : (e == `variable` && ae(t), t == `*` && (y.marked = `keyword`), x(lt))
  }
  function ct(e) {
    if (e == `,`) return x(st, ct)
  }
  function lt(e, t) {
    if (t == `as`) return y.marked = `keyword`, x(st)
  }
  function ut(e, t) {
    if (t == `from`) return y.marked = `keyword`, x(A)
  }
  function dt(e) {
    return e == `]` ? x() : b(M(de, `]`))
  }
  function ft() {
    return b(E(`form`), Ue, O(`{`), E(`}`), M(pt, `}`), D, D)
  }
  function pt() {
    return b(Ue, I)
  }
  function mt(e, t) {
    return e.lastType == `operator` || e.lastType == `,` || s.test(t.charAt(0)) || /[,.]/.test(t.charAt(0))
  }
  function ht(e, t, n) {
    return t.tokenize == p && /^(?:operator|sof|keyword [bcd]|case|new|export|default|spread|[\[{}\(,;:]|=>)$/.test(t.lastType) ||
      t.lastType == `quasi` && /\{\s*$/.test(e.string.slice(0, e.pos - (n || 0)))
  }
  return {
    name: e.name,
    startState: function (t) {
      var n = {
        tokenize: p,
        lastType: `sof`,
        cc: [],
        lexical: new te(-t, 0, `block`, !1),
        localVars: e.localVars,
        context: e.localVars && new ce(null, null, !1),
        indented: 0,
      }
      return e.globalVars && typeof e.globalVars == `object` && (n.globalVars = e.globalVars), n
    },
    token: function (e, t) {
      if (e.sol() && (t.lexical.hasOwnProperty(`align`) || (t.lexical.align = !1), t.indented = e.indentation(), v(e, t)), t.tokenize != h && e.eatSpace()) {
        return null
      }
      var n = t.tokenize(e, t)
      return u == `comment` ? n : (t.lastType = u == `operator` && (d == `++` || d == `--`) ? `incdec` : u, re(t, n, u, d, e))
    },
    indent: function (n, r, i) {
      if (n.tokenize == h || n.tokenize == g) return null
      if (n.tokenize != p) return 0
      var a = r && r.charAt(0), o = n.lexical, s
      if (!/^\s*else\b/.test(r)) {
        for (var c = n.cc.length - 1; c >= 0; --c) {
          var l = n.cc[c]
          if (l == D) o = o.prev
          else if (l != qe && l != T) break
        }
      }
      for (; (o.type == `stat` || o.type == `form`) && (a == `}` || (s = n.cc[n.cc.length - 1]) && (s == me || s == he) && !/^[,\.=+\-*:?[\(]/.test(r));) {
        o = o.prev
      }
      t && o.type == `)` && o.prev.type == `stat` && (o = o.prev)
      var u = o.type, d = a == u
      return u == `vardef`
        ? o.indented + (n.lastType == `operator` || n.lastType == `,` ? o.info.length + 1 : 0)
        : u == `form` && a == `{`
        ? o.indented
        : u == `form`
        ? o.indented + i.unit
        : u == `stat`
        ? o.indented + (mt(n, r) ? t || i.unit : 0)
        : o.info == `switch` && !d && e.doubleIndentSwitch != 0
        ? o.indented + (/^(?:case|default)\b/.test(r) ? i.unit : 2 * i.unit)
        : o.align
        ? o.column + +!d
        : o.indented + (d ? 0 : i.unit)
    },
    languageData: {
      indentOnInput: /^\s*(?:case .*?:|default:|\{|\})$/,
      commentTokens: r ? void 0 : { line: `//`, block: { open: `/*`, close: `*/` } },
      closeBrackets: { brackets: [`(`, `[`, `{`, `'`, `"`, "`"] },
      wordChars: `$`,
    },
  }
}
lh({ name: `javascript` })
var uh = lh({ name: `json`, json: !0 })
lh({ name: `json`, jsonld: !0 })
var dh = lh({ name: `typescript`, typescript: !0 }),
  fh = Yl.define(e),
  ph = (e) =>
    ({
      mcrl2: () => fh,
      mcf: () => fh,
      rs: () => Ym(),
      toml: () => Yl.define(Xm),
      sh: () => Yl.define(ch),
      ts: () => Yl.define(dh),
      svelte: () => Yl.define(dh),
      json: () => Yl.define(uh),
    })[/\.([A-Za-z0-9]+)$/.exec(e)?.[1]?.toLowerCase() ?? ``]?.() ?? [],
  mh = Cl.define([
    { tag: [Q.lineComment, Q.comment], color: `var(--color-text-muted)`, fontStyle: `italic` },
    { tag: Q.meta, color: `var(--color-line-3)`, fontWeight: `600` },
    { tag: [Q.keyword, Q.definitionKeyword], color: `var(--color-accent)`, fontWeight: `600` },
    { tag: [Q.controlKeyword, Q.operatorKeyword, Q.modifier], color: `var(--color-line-2)` },
    { tag: [Q.typeName, Q.className, Q.namespace], color: `var(--color-line-4)` },
    { tag: [Q.number, Q.bool, Q.atom], color: `var(--color-line-5)` },
    { tag: [Q.string, Q.special(Q.string)], color: `var(--color-line-6)` },
    { tag: [Q.propertyName, Q.attributeName, Q.labelName], color: `var(--color-line-1)` },
    { tag: [Q.function(Q.variableName), Q.macroName], color: `var(--color-line-7)` },
    { tag: Q.operator, color: `var(--color-text)` },
    { tag: Q.invalid, color: `var(--color-danger)` },
  ]),
  hh = q.theme({
    "&": { height: `100%`, color: `var(--color-text)`, backgroundColor: `var(--color-surface-sunken)`, fontSize: `var(--font-size-sm)` },
    ".cm-scroller": { fontFamily: `var(--font-family-mono)`, lineHeight: `var(--font-line-height-normal)` },
    ".cm-content": { caretColor: `var(--color-accent)` },
    ".cm-gutters": {
      backgroundColor: `var(--color-surface-sunken)`,
      color: `var(--color-text-muted)`,
      borderInlineEnd: `var(--border-width-thin) solid var(--color-border)`,
    },
    ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: `var(--color-accent-tint)` },
    "&.cm-focused": { outline: `none` },
    ".cm-selectionBackground, &.cm-focused .cm-selectionBackground, ::selection": { backgroundColor: `var(--color-accent-soft)` },
    ".cm-searchMatch": { backgroundColor: `var(--color-accent-soft)` },
    ".cm-panels": { backgroundColor: `var(--color-surface-raised)`, color: `var(--color-text)` },
  })
function gh(e, t, n) {
  let r = new we(),
    i = new we(),
    a = (e) => [L.readOnly.of(e), q.editable.of(!e)],
    o = !1,
    s = new q({
      parent: t,
      root: e,
      state: L.create({
        doc: n.text,
        extensions: [
          ks(),
          Yo(),
          Ns(),
          Ou(),
          zl(),
          Yf(),
          Dl(mh),
          hh,
          q.lineWrapping,
          q.contentAttributes.of({ "aria-label": n.label }),
          r.of(ph(n.file)),
          i.of(a(n.readonly)),
          Ro.of([
            { key: `Mod-s`, preventDefault: !0, run: () => (n.onsave?.(), !0) },
            { key: `Ctrl-m`, preventDefault: !0, run: () => (o = !o, !0) },
            { key: `Tab`, run: (e) => o ? Af(e) : !1, shift: (e) => o ? jf(e) : !1 },
            ...Ff,
            ...qu,
            ...Rp,
          ]),
          q.updateListener.of((e) => {
            e.docChanged && n.onchange?.(e.state.doc.toString())
          }),
        ],
      }),
    })
  return {
    setText(e) {
      let t = s.state.doc.toString()
      t !== e && s.dispatch({ changes: { from: 0, to: t.length, insert: e } })
    },
    setFile(e) {
      s.dispatch({ effects: r.reconfigure(ph(e)) })
    },
    setReadonly(e) {
      s.dispatch({ effects: i.reconfigure(a(e)) })
    },
    destroy: () => s.destroy(),
  }
}
export { gh as createEditor }
