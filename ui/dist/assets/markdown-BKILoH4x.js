import { t as e } from "./rolldown-runtime-DK3Fl9T5.js"
var t = document.createElement(`i`)
function n(e) {
  let n = `&` + e + `;`
  t.innerHTML = n
  let r = t.textContent
  return r.charCodeAt(r.length - 1) === 59 && e !== `semi` ? !1 : r !== n && r
}
function r(e, t, n, r) {
  let i = e.length, a = 0, o
  if (t = t < 0 ? -t > i ? 0 : i + t : t > i ? i : t, n = n > 0 ? n : 0, r.length < 1e4) o = Array.from(r), o.unshift(t, n), e.splice(...o)
  else for (n && e.splice(t, n); a < r.length;) o = r.slice(a, a + 1e4), o.unshift(t, 0), e.splice(...o), a += 1e4, t += 1e4
}
function i(e, t) {
  return e.length > 0 ? (r(e, e.length, 0, t), e) : t
}
var a = {}.hasOwnProperty
function o(e) {
  let t = {}, n = -1
  for (; ++n < e.length;) s(t, e[n])
  return t
}
function s(e, t) {
  let n
  for (n in t) {
    let r = (a.call(e, n) ? e[n] : void 0) || (e[n] = {}), i = t[n], o
    if (i) {
      for (o in i) {
        a.call(r, o) || (r[o] = [])
        let e = i[o]
        c(r[o], Array.isArray(e) ? e : e ? [e] : [])
      }
    }
  }
}
function c(e, t) {
  let n = -1, i = []
  for (; ++n < t.length;) (t[n].add === `after` ? e : i).push(t[n])
  r(e, 0, 0, i)
}
function l(e) {
  let t = {}, n = -1
  for (; ++n < e.length;) u(t, e[n])
  return t
}
function u(e, t) {
  let n
  for (n in t) {
    let r = (a.call(e, n) ? e[n] : void 0) || (e[n] = {}), i = t[n], o
    if (i) { for (o in i) r[o] = i[o] }
  }
}
function d(e, t) {
  let n = Number.parseInt(e, t)
  return n < 9 || n === 11 || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) == 65535 ||
      (n & 65535) == 65534 || n > 1114111
    ? `�`
    : String.fromCodePoint(n)
}
var f = { '"': `quot`, "&": `amp`, "<": `lt`, ">": `gt` }
function p(e) {
  return e.replace(/["&<>]/g, t)
  function t(e) {
    return `&` + f[e] + `;`
  }
}
function m(e) {
  return e.replace(/[\t\n\r ]+/g, ` `).replace(/^ | $/g, ``).toLowerCase().toUpperCase()
}
var h = D(/[A-Za-z]/), g = D(/[\dA-Za-z]/), _ = D(/[#-'*+\--9=?A-Z^-~]/)
function v(e) {
  return e !== null && (e < 32 || e === 127)
}
var y = D(/\d/), b = D(/[\dA-Fa-f]/), x = D(/[!-/:-@[-`{-~]/)
function S(e) {
  return e !== null && e < -2
}
function C(e) {
  return e !== null && (e < 0 || e === 32)
}
function w(e) {
  return e === -2 || e === -1 || e === 32
}
var T = D(/\p{P}|\p{S}/u), E = D(/\s/)
function D(e) {
  return t
  function t(t) {
    return t !== null && t > -1 && e.test(String.fromCharCode(t))
  }
}
function O(e, t) {
  let n = p(k(e || ``))
  if (!t) return n
  let r = n.indexOf(`:`), i = n.indexOf(`?`), a = n.indexOf(`#`), o = n.indexOf(`/`)
  return r < 0 || o > -1 && r > o || i > -1 && r > i || a > -1 && r > a || t.test(n.slice(0, r)) ? n : ``
}
function k(e) {
  let t = [], n = -1, r = 0, i = 0
  for (; ++n < e.length;) {
    let a = e.charCodeAt(n), o = ``
    if (a === 37 && g(e.charCodeAt(n + 1)) && g(e.charCodeAt(n + 2))) i = 2
    else if (a < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a)) || (o = String.fromCharCode(a))
    else if (a > 55295 && a < 57344) {
      let t = e.charCodeAt(n + 1)
      a < 56320 && t > 56319 && t < 57344 ? (o = String.fromCharCode(a, t), i = 1) : o = `�`
    } else o = String.fromCharCode(a)
    o &&= (t.push(e.slice(r, n), encodeURIComponent(o)), r = n + i + 1, ``), i &&= (n += i, 0)
  }
  return t.join(``) + e.slice(r)
}
var A = {}.hasOwnProperty, j = /^(https?|ircs?|mailto|xmpp)$/i, M = /^https?$/i
function N(e) {
  let t = e || {},
    r = !0,
    a = {},
    o = [[]],
    s = [],
    c = [],
    u = l([{
      enter: {
        blockQuote: B,
        codeFenced: ee,
        codeFencedFenceInfo: x,
        codeFencedFenceMeta: x,
        codeIndented: te,
        codeText: ke,
        content: ge,
        definition: de,
        definitionDestinationString: pe,
        definitionLabelString: x,
        definitionTitleString: x,
        emphasis: De,
        htmlFlow: we,
        htmlText: Ee,
        image: re,
        label: x,
        link: ie,
        listItemMarker: I,
        listItemValue: F,
        listOrdered: N,
        listUnordered: P,
        paragraph: H,
        reference: x,
        resource: se,
        resourceDestinationString: ce,
        resourceTitleString: x,
        setextHeading: _e,
        strong: Oe,
      },
      exit: {
        atxHeading: ye,
        atxHeadingSequence: Y,
        autolinkEmail: Ie,
        autolinkProtocol: Fe,
        blockQuote: V,
        characterEscapeValue: X,
        characterReferenceMarkerHexadecimal: Q,
        characterReferenceMarkerNumeric: Q,
        characterReferenceValue: Pe,
        codeFenced: ne,
        codeFencedFence: G,
        codeFencedFenceInfo: W,
        codeFencedFenceMeta: k,
        codeFlowValue: Ce,
        codeIndented: ne,
        codeText: Ae,
        codeTextData: X,
        data: X,
        definition: he,
        definitionDestinationString: J,
        definitionLabelString: fe,
        definitionTitleString: me,
        emphasis: je,
        hardBreakEscape: Z,
        hardBreakTrailing: Z,
        htmlFlow: Te,
        htmlFlowData: X,
        htmlText: Te,
        htmlTextData: X,
        image: q,
        label: K,
        labelText: ae,
        lineEnding: Se,
        link: q,
        listOrdered: L,
        listUnordered: R,
        paragraph: U,
        reference: k,
        referenceString: oe,
        resource: k,
        resourceDestinationString: le,
        resourceTitleString: ue,
        setextHeading: xe,
        setextHeadingLineSequence: be,
        setextHeadingText: ve,
        strong: Me,
        thematicBreak: Ne,
      },
    }, ...t.htmlExtensions || []]),
    f = { definitions: a, tightStack: c },
    h = { buffer: x, encode: D, getData: b, lineEndingIfNeeded: E, options: t, raw: w, resume: S, setData: y, tag: C },
    g = t.defaultLineEnding
  return _
  function _(e) {
    let t = -1, n = 0, r = [], a = [], s = []
    for (; ++t < e.length;) {
      g || e[t][1].type !== `lineEnding` && e[t][1].type !== `lineEndingBlank` || (g = e[t][2].sliceSerialize(e[t][1])),
        (e[t][1].type === `listOrdered` || e[t][1].type === `listUnordered`) && (e[t][0] === `enter` ? r.push(t) : v(e.slice(r.pop(), t))),
        e[t][1].type === `definition` && (e[t][0] === `enter` ? (s = i(s, e.slice(n, t)), n = t) : (a = i(a, e.slice(n, t + 1)), n = t + 1))
    }
    a = i(a, s), a = i(a, e.slice(n)), t = -1
    let c = a
    for (u.enter.null && u.enter.null.call(h); ++t < e.length;) {
      let e = u[c[t][0]], n = c[t][1].type, r = e[n]
      A.call(e, n) && r && r.call({ sliceSerialize: c[t][2].sliceSerialize, ...h }, c[t][1])
    }
    return u.exit.null && u.exit.null.call(h), o[0].join(``)
  }
  function v(e) {
    let t = e.length, n = 0, r = 0, i = !1, a
    for (; ++n < t;) {
      let t = e[n]
      if (t[1]._container) a = void 0, t[0] === `enter` ? r++ : r--
      else {switch (t[1].type) {
          case `listItemPrefix`:
            t[0] === `exit` && (a = !0)
            break
          case `linePrefix`:
            break
          case `lineEndingBlank`:
            t[0] === `enter` && !r && (a ? a = void 0 : i = !0)
            break
          default:
            a = void 0
        }}
    }
    e[0][1]._loose = i
  }
  function y(e, t) {
    f[e] = t
  }
  function b(e) {
    return f[e]
  }
  function x() {
    o.push([])
  }
  function S() {
    return o.pop().join(``)
  }
  function C(e) {
    r && (y(`lastWasTag`, !0), o[o.length - 1].push(e))
  }
  function w(e) {
    y(`lastWasTag`), o[o.length - 1].push(e)
  }
  function T() {
    w(
      g || `
`,
    )
  }
  function E() {
    let e = o[o.length - 1], t = e[e.length - 1], n = t ? t.charCodeAt(t.length - 1) : null
    n !== 10 && n !== 13 && n !== null && T()
  }
  function D(e) {
    return b(`ignoreEncode`) ? e : p(e)
  }
  function k() {
    S()
  }
  function N(e) {
    c.push(!e._loose), E(), C(`<ol`), y(`expectFirstItem`, !0)
  }
  function P(e) {
    c.push(!e._loose), E(), C(`<ul`), y(`expectFirstItem`, !0)
  }
  function F(e) {
    if (b(`expectFirstItem`)) {
      let t = Number.parseInt(this.sliceSerialize(e), 10)
      t !== 1 && C(` start="` + D(String(t)) + `"`)
    }
  }
  function I() {
    b(`expectFirstItem`) ? C(`>`) : z(), E(), C(`<li>`), y(`expectFirstItem`), y(`lastWasTag`)
  }
  function L() {
    z(), c.pop(), T(), C(`</ol>`)
  }
  function R() {
    z(), c.pop(), T(), C(`</ul>`)
  }
  function z() {
    b(`lastWasTag`) && !b(`slurpAllLineEndings`) && E(), C(`</li>`), y(`slurpAllLineEndings`)
  }
  function B() {
    c.push(!1), E(), C(`<blockquote>`)
  }
  function V() {
    c.pop(), E(), C(`</blockquote>`), y(`slurpAllLineEndings`)
  }
  function H() {
    c[c.length - 1] || (E(), C(`<p>`)), y(`slurpAllLineEndings`)
  }
  function U() {
    c[c.length - 1] ? y(`slurpAllLineEndings`, !0) : C(`</p>`)
  }
  function ee() {
    E(), C(`<pre><code`), y(`fencesCount`, 0)
  }
  function W() {
    C(` class="language-` + S() + `"`)
  }
  function G() {
    let e = b(`fencesCount`) || 0
    e || (C(`>`), y(`slurpOneLineEnding`, !0)), y(`fencesCount`, e + 1)
  }
  function te() {
    E(), C(`<pre><code>`)
  }
  function ne() {
    let e = b(`fencesCount`)
    e !== void 0 && e < 2 && f.tightStack.length > 0 && !b(`lastWasTag`) && T(),
      b(`flowCodeSeenData`) && E(),
      C(`</code></pre>`),
      e !== void 0 && e < 2 && E(),
      y(`flowCodeSeenData`),
      y(`fencesCount`),
      y(`slurpOneLineEnding`)
  }
  function re() {
    s.push({ image: !0 }), r = void 0
  }
  function ie() {
    s.push({})
  }
  function ae(e) {
    s[s.length - 1].labelId = this.sliceSerialize(e)
  }
  function K() {
    s[s.length - 1].label = S()
  }
  function oe(e) {
    s[s.length - 1].referenceId = this.sliceSerialize(e)
  }
  function se() {
    x(), s[s.length - 1].destination = ``
  }
  function ce() {
    x(), y(`ignoreEncode`, !0)
  }
  function le() {
    s[s.length - 1].destination = S(), y(`ignoreEncode`)
  }
  function ue() {
    s[s.length - 1].title = S()
  }
  function q() {
    let e = s.length - 1, n = s[e], i = n.referenceId || n.labelId, o = n.destination === void 0 ? a[m(i)] : n
    for (r = !0; e--;) {
      if (s[e].image) {
        r = void 0
        break
      }
    }
    n.image
      ? (C(`<img src="` + O(o.destination, t.allowDangerousProtocol ? void 0 : M) + `" alt="`), w(n.label), C(`"`))
      : C(`<a href="` + O(o.destination, t.allowDangerousProtocol ? void 0 : j) + `"`),
      C(o.title ? ` title="` + o.title + `"` : ``),
      n.image ? C(` />`) : (C(`>`), w(n.label), C(`</a>`)),
      s.pop()
  }
  function de() {
    x(), s.push({})
  }
  function fe(e) {
    S(), s[s.length - 1].labelId = this.sliceSerialize(e)
  }
  function pe() {
    x(), y(`ignoreEncode`, !0)
  }
  function J() {
    s[s.length - 1].destination = S(), y(`ignoreEncode`)
  }
  function me() {
    s[s.length - 1].title = S()
  }
  function he() {
    let e = s[s.length - 1], t = m(e.labelId)
    S(), A.call(a, t) || (a[t] = s[s.length - 1]), s.pop()
  }
  function ge() {
    y(`slurpAllLineEndings`, !0)
  }
  function Y(e) {
    b(`headingRank`) || (y(`headingRank`, this.sliceSerialize(e).length), E(), C(`<h` + b(`headingRank`) + `>`))
  }
  function _e() {
    x(), y(`slurpAllLineEndings`)
  }
  function ve() {
    y(`slurpAllLineEndings`, !0)
  }
  function ye() {
    C(`</h` + b(`headingRank`) + `>`), y(`headingRank`)
  }
  function be(e) {
    y(`headingRank`, this.sliceSerialize(e).charCodeAt(0) === 61 ? 1 : 2)
  }
  function xe() {
    let e = S()
    E(), C(`<h` + b(`headingRank`) + `>`), w(e), C(`</h` + b(`headingRank`) + `>`), y(`slurpAllLineEndings`), y(`headingRank`)
  }
  function X(e) {
    w(D(this.sliceSerialize(e)))
  }
  function Se(e) {
    b(`slurpAllLineEndings`) || (b(`slurpOneLineEnding`) ? y(`slurpOneLineEnding`) : b(`inCodeText`) ? w(` `) : w(D(this.sliceSerialize(e))))
  }
  function Ce(e) {
    w(D(this.sliceSerialize(e))), y(`flowCodeSeenData`, !0)
  }
  function Z() {
    C(`<br />`)
  }
  function we() {
    E(), Ee()
  }
  function Te() {
    y(`ignoreEncode`)
  }
  function Ee() {
    t.allowDangerousHtml && y(`ignoreEncode`, !0)
  }
  function De() {
    C(`<em>`)
  }
  function Oe() {
    C(`<strong>`)
  }
  function ke() {
    y(`inCodeText`, !0), C(`<code>`)
  }
  function Ae() {
    y(`inCodeText`), C(`</code>`)
  }
  function je() {
    C(`</em>`)
  }
  function Me() {
    C(`</strong>`)
  }
  function Ne() {
    E(), C(`<hr />`)
  }
  function Q(e) {
    y(`characterReferenceType`, e.type)
  }
  function Pe(e) {
    let t = this.sliceSerialize(e)
    w(D(b(`characterReferenceType`) ? d(t, b(`characterReferenceType`) === `characterReferenceMarkerNumeric` ? 10 : 16) : n(t))), y(`characterReferenceType`)
  }
  function Fe(e) {
    let n = this.sliceSerialize(e)
    C(`<a href="` + O(n, t.allowDangerousProtocol ? void 0 : j) + `">`), w(D(n)), C(`</a>`)
  }
  function Ie(e) {
    let t = this.sliceSerialize(e)
    C(`<a href="` + O(`mailto:` + t) + `">`), w(D(t)), C(`</a>`)
  }
}
function P(e, t, n, r) {
  let i = r ? r - 1 : 1 / 0, a = 0
  return o
  function o(r) {
    return w(r) ? (e.enter(n), s(r)) : t(r)
  }
  function s(r) {
    return w(r) && a++ < i ? (e.consume(r), s) : (e.exit(n), t(r))
  }
}
function F(e, t, n, r, i, a) {
  let o = 0
  return s
  function s(t) {
    return a > 0 && w(t) ? (e.enter(r), c(t)) : l(t)
  }
  function c(t) {
    return w(t) && o < a ? (e.consume(t), o++, c) : (e.exit(r), l(t))
  }
  function l(e) {
    return o >= i ? t(e) : n(e)
  }
}
var I = { tokenize: L }
function L(e) {
  let t = e.attempt(this.parser.constructs.contentInitial, r, i), n
  return t
  function r(n) {
    if (n === null) e.consume(n)
    else return e.enter(`lineEnding`), e.consume(n), e.exit(`lineEnding`), P(e, t, `linePrefix`)
  }
  function i(t) {
    return e.enter(`paragraph`), a(t)
  }
  function a(t) {
    let r = e.enter(`chunkText`, { contentType: `text`, previous: n })
    return n && (n.next = r), n = r, o(t)
  }
  function o(t) {
    if (t === null) e.exit(`chunkText`), e.exit(`paragraph`), e.consume(t)
    else return S(t) ? (e.consume(t), e.exit(`chunkText`), a) : (e.consume(t), o)
  }
}
var R = class {
  constructor() {
    this.index = new Map(), this.map = []
  }
  add(e, t, n) {
    z(this, e, t, n, !1)
  }
  addBefore(e, t, n) {
    z(this, e, t, n, !0)
  }
  consume(e) {
    if (
      this.map.sort(function (e, t) {
        return e[0] - t[0]
      }), this.map.length === 0
    ) return
    let t = this.map.length, n = []
    for (; t > 0;) --t, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0]
    n.push(e.slice()), e.length = 0
    let r = n.pop()
    for (; r;) {
      for (let t of r) e.push(t)
      r = n.pop()
    }
    this.map.length = 0, this.index.clear()
  }
}
function z(e, t, n, r, i) {
  if (n === 0 && r.length === 0) return
  let a = e.index.get(t)
  if (a) {
    a[1] += n, i ? (r.push(...a[2]), a[2] = r) : a[2].push(...r)
    return
  }
  let o = [t, n, r]
  e.map.push(o), e.index.set(t, o)
}
var B = { tokenize: H }, V = { tokenize: U }
function H(e) {
  let t = this, n = [], r = 0, i, a, o
  return s
  function s(i) {
    if (r < n.length) {
      let a = n[r]
      return t.containerState = a[1], e.attempt(a[0].continuation, c, l)(i)
    }
    return l(i)
  }
  function c(e) {
    if (r++, t.containerState._closeFlow) {
      t.containerState._closeFlow = void 0, i && v()
      let n = t.events.length, a = n, o
      for (; a--;) {
        if (t.events[a][0] === `exit` && t.events[a][1].type === `chunkFlow`) {
          o = t.events[a][1].end
          break
        }
      }
      _(r)
      let s = n
      for (; s < t.events.length;) t.events[s][1].end = { ...o }, s++
      let c = new R()
      return c.add(a + 1, 0, t.events.slice(n)), c.add(n, s - n, []), c.consume(t.events), l(e)
    }
    return s(e)
  }
  function l(a) {
    if (r === n.length) {
      if (!i) return f(a)
      if (i.currentConstruct && i.currentConstruct.concrete) return m(a)
      t.interrupt = !(!i.currentConstruct || i._gfmTableDynamicInterruptHack)
    }
    return t.containerState = {}, e.check(V, u, d)(a)
  }
  function u(e) {
    return i && v(), _(r), f(e)
  }
  function d(e) {
    return t.parser.lazy[t.now().line] = r !== n.length, o = t.now().offset, m(e)
  }
  function f(n) {
    return t.containerState = {}, e.attempt(V, p, m)(n)
  }
  function p(e) {
    return r++, n.push([t.currentConstruct, t.containerState]), f(e)
  }
  function m(n) {
    if (n === null) i && v(), _(0), e.consume(n)
    else return i ||= t.parser.flow(t.now()), e.enter(`chunkFlow`, { _tokenizer: i, contentType: `flow`, previous: a }), h(n)
  }
  function h(n) {
    if (n === null) g(e.exit(`chunkFlow`), !0), _(0), e.consume(n)
    else return S(n) ? (e.consume(n), g(e.exit(`chunkFlow`)), r = 0, t.interrupt = void 0, s) : (e.consume(n), h)
  }
  function g(e, n) {
    let s = t.sliceStream(e)
    if (n && s.push(null), e.previous = a, a && (a.next = e), a = e, i.defineSkip(e.start), i.write(s), t.parser.lazy[e.start.line]) {
      let e = i.events.length
      for (; e--;) if (i.events[e][1].start.offset < o && (!i.events[e][1].end || i.events[e][1].end.offset > o)) return
      let n = t.events.length, a = n, s, c
      for (; a--;) {
        if (t.events[a][0] === `exit` && t.events[a][1].type === `chunkFlow`) {
          if (s) {
            c = t.events[a][1].end
            break
          }
          s = !0
        }
      }
      for (_(r), e = n; e < t.events.length;) t.events[e][1].end = { ...c }, e++
      let l = new R()
      l.add(a + 1, 0, t.events.slice(n)), l.add(n, e - n, []), l.consume(t.events)
    }
  }
  function _(r) {
    let i = n.length
    for (; i-- > r;) {
      let r = n[i]
      t.containerState = r[1], r[0].exit.call(t, e)
    }
    n.length = r
  }
  function v() {
    i.write([null]), a = void 0, i = void 0, t.containerState._closeFlow = void 0
  }
}
function U(e, t, n) {
  return P(e, e.attempt(this.parser.constructs.document, t, n), `linePrefix`, this.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)
}
function ee(e) {
  if (e === null || C(e) || E(e)) return 1
  if (T(e)) return 2
}
function W(e, t, n) {
  let r = [], i = -1
  for (; ++i < e.length;) {
    let a = e[i].resolveAll
    a && !r.includes(a) && (t = a(t, n), r.push(a))
  }
  return t
}
var G = { name: `attention`, resolveAll: te, tokenize: ne }
function te(e, t) {
  let n = -1, a
  for (; ++n < e.length;) {
    if (e[n][0] === `enter` && e[n][1].type === `attentionSequence` && e[n][1]._close) {
      let o = n
      for (; o--;) {
        if (
          e[o][0] === `exit` && e[o][1].type === `attentionSequence` && e[o][1]._open &&
          t.sliceSerialize(e[o][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)
        ) {
          if (
            (e[o][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 &&
            !((e[o][1].end.offset - e[o][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3)
          ) continue
          let s = e[o][1].end.offset - e[o][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1,
            c = { ...e[o][1].end },
            l = { ...e[n][1].start }
          re(c, -s), re(l, s)
          let u = { type: s > 1 ? `strongSequence` : `emphasisSequence`, start: c, end: { ...e[o][1].end } },
            d = { type: s > 1 ? `strongSequence` : `emphasisSequence`, start: { ...e[n][1].start }, end: l },
            f = { type: s > 1 ? `strongText` : `emphasisText`, start: { ...e[o][1].end }, end: { ...e[n][1].start } },
            p = { type: s > 1 ? `strong` : `emphasis`, start: { ...u.start }, end: { ...d.end } }
          e[o][1].end = { ...u.start },
            e[n][1].start = { ...d.end },
            a = [],
            e[o][1].end.offset - e[o][1].start.offset && (a = i(a, [[`enter`, e[o][1], t], [`exit`, e[o][1], t]])),
            a = i(a, [[`enter`, p, t], [`enter`, u, t], [`exit`, u, t], [`enter`, f, t]]),
            a = i(a, W(t.parser.constructs.insideSpan.null, e.slice(o + 1, n), t)),
            a = i(a, [[`exit`, f, t], [`enter`, d, t], [`exit`, d, t], [`exit`, p, t]])
          let m = 0
          e[n][1].end.offset - e[n][1].start.offset && (m = 2, a = i(a, [[`enter`, e[n][1], t], [`exit`, e[n][1], t]])),
            r(e, o - 1, n - o + 3, a),
            n = o + a.length - m - 2
          break
        }
      }
    }
  }
  for (n = -1; ++n < e.length;) e[n][1].type === `attentionSequence` && (e[n][1].type = `data`)
  return e
}
function ne(e, t) {
  let n = this.parser.constructs.attentionMarkers.null, r = this.previous, i = ee(r), a
  return o
  function o(t) {
    return a = t, e.enter(`attentionSequence`), s(t)
  }
  function s(o) {
    if (o === a) return e.consume(o), s
    let c = e.exit(`attentionSequence`),
      l = ee(o),
      u = !l || l === 2 && i || n.includes(o) && o !== 42 && o !== 95,
      d = !i || i === 2 && l || n.includes(r) && r !== 42 && r !== 95
    return c._open = !!(a === 42 ? u : u && (i || !d)), c._close = !!(a === 42 ? d : d && (l || !u)), t(o)
  }
}
function re(e, t) {
  e.column += t, e.offset += t, e._bufferIndex += t
}
var ie = { name: `autolink`, tokenize: ae }
function ae(e, t, n) {
  let r = 0
  return i
  function i(t) {
    return e.enter(`autolink`), e.enter(`autolinkMarker`), e.consume(t), e.exit(`autolinkMarker`), e.enter(`autolinkProtocol`), a
  }
  function a(t) {
    return h(t) ? (e.consume(t), o) : t === 64 ? n(t) : l(t)
  }
  function o(e) {
    return e === 43 || e === 45 || e === 46 || g(e) ? (r = 1, s(e)) : l(e)
  }
  function s(t) {
    return t === 58 ? (e.consume(t), r = 0, c) : (t === 43 || t === 45 || t === 46 || g(t)) && r++ < 32 ? (e.consume(t), s) : (r = 0, l(t))
  }
  function c(r) {
    return r === 62
      ? (e.exit(`autolinkProtocol`), e.enter(`autolinkMarker`), e.consume(r), e.exit(`autolinkMarker`), e.exit(`autolink`), t)
      : r === null || r === 32 || r === 60 || v(r)
      ? n(r)
      : (e.consume(r), c)
  }
  function l(t) {
    return t === 64 ? (e.consume(t), u) : _(t) ? (e.consume(t), l) : n(t)
  }
  function u(e) {
    return g(e) ? d(e) : n(e)
  }
  function d(n) {
    return n === 46
      ? (e.consume(n), r = 0, u)
      : n === 62
      ? (e.exit(`autolinkProtocol`).type = `autolinkEmail`, e.enter(`autolinkMarker`), e.consume(n), e.exit(`autolinkMarker`), e.exit(`autolink`), t)
      : f(n)
  }
  function f(t) {
    if ((t === 45 || g(t)) && r++ < 63) {
      let n = t === 45 ? f : d
      return e.consume(t), n
    }
    return n(t)
  }
}
var K = { partial: !0, tokenize: oe }
function oe(e, t, n) {
  return r
  function r(t) {
    return w(t) ? P(e, i, `linePrefix`)(t) : i(t)
  }
  function i(e) {
    return e === null || S(e) ? t(e) : n(e)
  }
}
var se = { continuation: { tokenize: le }, exit: ue, name: `blockQuote`, tokenize: ce }
function ce(e, t, n) {
  let r = this
  return i
  function i(t) {
    if (t === 62) {
      let n = r.containerState
      return n.open ||= (e.enter(`blockQuote`, { _container: !0 }), !0),
        e.enter(`blockQuotePrefix`),
        e.enter(`blockQuoteMarker`),
        e.consume(t),
        e.exit(`blockQuoteMarker`),
        a
    }
    return n(t)
  }
  function a(n) {
    return w(n)
      ? (e.enter(`blockQuotePrefixWhitespace`), e.consume(n), e.exit(`blockQuotePrefixWhitespace`), e.exit(`blockQuotePrefix`), t)
      : (e.exit(`blockQuotePrefix`), t(n))
  }
}
function le(e, t, n) {
  let r = this
  return i
  function i(t) {
    return w(t) ? P(e, a, `linePrefix`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)(t) : a(t)
  }
  function a(r) {
    return e.attempt(se, t, n)(r)
  }
}
function ue(e) {
  e.exit(`blockQuote`)
}
var q = { name: `characterEscape`, tokenize: de }
function de(e, t, n) {
  return r
  function r(t) {
    return e.enter(`characterEscape`), e.enter(`escapeMarker`), e.consume(t), e.exit(`escapeMarker`), i
  }
  function i(r) {
    return x(r) ? (e.enter(`characterEscapeValue`), e.consume(r), e.exit(`characterEscapeValue`), e.exit(`characterEscape`), t) : n(r)
  }
}
var fe = { name: `characterReference`, tokenize: pe }
function pe(e, t, r) {
  let i = this, a = 0, o, s
  return c
  function c(t) {
    return e.enter(`characterReference`), e.enter(`characterReferenceMarker`), e.consume(t), e.exit(`characterReferenceMarker`), l
  }
  function l(t) {
    return t === 35
      ? (e.enter(`characterReferenceMarkerNumeric`), e.consume(t), e.exit(`characterReferenceMarkerNumeric`), u)
      : (e.enter(`characterReferenceValue`), o = 31, s = g, d(t))
  }
  function u(t) {
    return t === 88 || t === 120
      ? (e.enter(`characterReferenceMarkerHexadecimal`),
        e.consume(t),
        e.exit(`characterReferenceMarkerHexadecimal`),
        e.enter(`characterReferenceValue`),
        o = 6,
        s = b,
        d)
      : (e.enter(`characterReferenceValue`), o = 7, s = y, d(t))
  }
  function d(c) {
    if (c === 59 && a) {
      let a = e.exit(`characterReferenceValue`)
      return s === g && !n(i.sliceSerialize(a))
        ? r(c)
        : (e.enter(`characterReferenceMarker`), e.consume(c), e.exit(`characterReferenceMarker`), e.exit(`characterReference`), t)
    }
    return s(c) && a++ < o ? (e.consume(c), d) : r(c)
  }
}
var J = { partial: !0, tokenize: me }
function me(e, t, n) {
  let r = this
  return i
  function i(t) {
    return t === null ? n(t) : (e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), a)
  }
  function a(e) {
    return r.parser.lazy[r.now().line] ? n(e) : t(e)
  }
}
var he = { concrete: !0, name: `codeFenced`, tokenize: ge }
function ge(e, t, n) {
  let r = this, i = { partial: !0, tokenize: x }, a = 0, o = 0, s
  return c
  function c(e) {
    return l(e)
  }
  function l(t) {
    let n = r.events[r.events.length - 1]
    return a = n && n[1].type === `linePrefix` ? n[2].sliceSerialize(n[1], !0).length : 0,
      s = t,
      e.enter(`codeFenced`),
      e.enter(`codeFencedFence`),
      e.enter(`codeFencedFenceSequence`),
      u(t)
  }
  function u(t) {
    return t === s ? (o++, e.consume(t), u) : o < 3 ? n(t) : (e.exit(`codeFencedFenceSequence`), w(t) ? P(e, d, `whitespace`)(t) : d(t))
  }
  function d(n) {
    return n === null || S(n)
      ? (e.exit(`codeFencedFence`), r.interrupt ? t(n) : e.check(J, h, b)(n))
      : (e.enter(`codeFencedFenceInfo`), e.enter(`chunkString`, { contentType: `string` }), f(n))
  }
  function f(t) {
    return t === null || S(t)
      ? (e.exit(`chunkString`), e.exit(`codeFencedFenceInfo`), d(t))
      : w(t)
      ? (e.exit(`chunkString`), e.exit(`codeFencedFenceInfo`), P(e, p, `whitespace`)(t))
      : t === 96 && t === s
      ? n(t)
      : (e.consume(t), f)
  }
  function p(t) {
    return t === null || S(t) ? d(t) : (e.enter(`codeFencedFenceMeta`), e.enter(`chunkString`, { contentType: `string` }), m(t))
  }
  function m(t) {
    return t === null || S(t) ? (e.exit(`chunkString`), e.exit(`codeFencedFenceMeta`), d(t)) : t === 96 && t === s ? n(t) : (e.consume(t), m)
  }
  function h(t) {
    return e.attempt(i, b, g)(t)
  }
  function g(t) {
    return e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), _
  }
  function _(t) {
    return a > 0 && w(t) ? P(e, v, `linePrefix`, a + 1)(t) : v(t)
  }
  function v(t) {
    return t === null || S(t) ? e.check(J, h, b)(t) : (e.enter(`codeFlowValue`), y(t))
  }
  function y(t) {
    return t === null || S(t) ? (e.exit(`codeFlowValue`), v(t)) : (e.consume(t), y)
  }
  function b(n) {
    return e.exit(`codeFenced`), t(n)
  }
  function x(e, t, n) {
    let i = 0
    return a
    function a(t) {
      return e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), c
    }
    function c(t) {
      return e.enter(`codeFencedFence`), w(t) ? P(e, l, `linePrefix`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)(t) : l(t)
    }
    function l(t) {
      return t === s ? (e.enter(`codeFencedFenceSequence`), u(t)) : n(t)
    }
    function u(t) {
      return t === s ? (i++, e.consume(t), u) : i >= o ? (e.exit(`codeFencedFenceSequence`), w(t) ? P(e, d, `whitespace`)(t) : d(t)) : n(t)
    }
    function d(r) {
      return r === null || S(r) ? (e.exit(`codeFencedFence`), t(r)) : n(r)
    }
  }
}
var Y = { name: `codeIndented`, tokenize: ve }, _e = { partial: !0, tokenize: ye }
function ve(e, t, n) {
  return r
  function r(t) {
    return e.enter(`codeIndented`), F(e, i, n, `linePrefix`, 4, 4)(t)
  }
  function i(t) {
    return t === null ? o(t) : S(t) ? e.attempt(_e, i, o)(t) : (e.enter(`codeFlowValue`), a(t))
  }
  function a(t) {
    return t === null || S(t) ? (e.exit(`codeFlowValue`), i(t)) : (e.consume(t), a)
  }
  function o(n) {
    return e.exit(`codeIndented`), t(n)
  }
}
function ye(e, t, n) {
  let r = this
  return i
  function i(o) {
    return r.parser.lazy[r.now().line] ? n(o) : S(o) ? (e.enter(`lineEnding`), e.consume(o), e.exit(`lineEnding`), i) : F(e, t, a, `linePrefix`, 4, 4)(o)
  }
  function a(e) {
    return S(e) ? i(e) : n(e)
  }
}
var be = { name: `codeText`, previous: X, resolve: xe, tokenize: Se }
function xe(e) {
  let t = e.length - 4, n = 3, r, i
  if ((e[n][1].type === `lineEnding` || e[n][1].type === `space`) && (e[t][1].type === `lineEnding` || e[t][1].type === `space`)) {
    for (r = n; ++r < t;) {
      if (e[r][1].type === `codeTextData`) {
        e[n][1].type = `codeTextPadding`, e[t][1].type = `codeTextPadding`, n += 2, t -= 2
        break
      }
    }
  }
  for (r = n - 1, t++; ++r <= t;) {
    i === void 0 ? r !== t && e[r][1].type !== `lineEnding` && (i = r) : (r === t || e[r][1].type === `lineEnding`) &&
      (e[i][1].type = `codeTextData`, r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0)
  }
  return e
}
function X(e) {
  return e !== 96 || this.events[this.events.length - 1][1].type === `characterEscape`
}
function Se(e, t, n) {
  let r = 0, i, a
  return o
  function o(t) {
    return e.enter(`codeText`), e.enter(`codeTextSequence`), s(t)
  }
  function s(t) {
    return t === 96 ? (e.consume(t), r++, s) : (e.exit(`codeTextSequence`), c(t))
  }
  function c(t) {
    return t === null
      ? n(t)
      : t === 32
      ? (e.enter(`space`), e.consume(t), e.exit(`space`), c)
      : t === 96
      ? (a = e.enter(`codeTextSequence`), i = 0, u(t))
      : S(t)
      ? (e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), c)
      : (e.enter(`codeTextData`), l(t))
  }
  function l(t) {
    return t === null || t === 32 || t === 96 || S(t) ? (e.exit(`codeTextData`), c(t)) : (e.consume(t), l)
  }
  function u(n) {
    return n === 96 ? (e.consume(n), i++, u) : i === r ? (e.exit(`codeTextSequence`), e.exit(`codeText`), t(n)) : (a.type = `codeTextData`, l(n))
  }
}
var Ce = class {
  constructor(e) {
    this.left = e ? [...e] : [], this.right = []
  }
  get(e) {
    if (e < 0 || e >= this.left.length + this.right.length) {
      throw RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`")
    }
    return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1]
  }
  get length() {
    return this.left.length + this.right.length
  }
  shift() {
    return this.setCursor(0), this.right.pop()
  }
  slice(e, t) {
    let n = t ?? 1 / 0
    return n < this.left.length
      ? this.left.slice(e, n)
      : e > this.left.length
      ? this.right.slice(this.right.length - n + this.left.length, this.right.length - e + this.left.length).reverse()
      : this.left.slice(e).concat(this.right.slice(this.right.length - n + this.left.length).reverse())
  }
  splice(e, t, n) {
    let r = t || 0
    this.setCursor(Math.trunc(e))
    let i = this.right.splice(this.right.length - r, 1 / 0)
    return n && Z(this.left, n), i.reverse()
  }
  pop() {
    return this.setCursor(1 / 0), this.left.pop()
  }
  push(e) {
    this.setCursor(1 / 0), this.left.push(e)
  }
  pushMany(e) {
    this.setCursor(1 / 0), Z(this.left, e)
  }
  unshift(e) {
    this.setCursor(0), this.right.push(e)
  }
  unshiftMany(e) {
    this.setCursor(0), Z(this.right, e.reverse())
  }
  setCursor(e) {
    if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0)) {
      if (e < this.left.length) {
        let t = this.left.splice(e, 1 / 0)
        Z(this.right, t.reverse())
      } else {
        let t = this.right.splice(this.left.length + this.right.length - e, 1 / 0)
        Z(this.left, t.reverse())
      }
    }
  }
}
function Z(e, t) {
  let n = 0
  if (t.length < 1e4) e.push(...t)
  else for (; n < t.length;) e.push(...t.slice(n, n + 1e4)), n += 1e4
}
function we(e) {
  let t = {}, n = -1, i, a, o, s, c, l, u, d = new Ce(e)
  for (; ++n < d.length;) {
    for (; n in t;) n = t[n]
    if (
      i = d.get(n),
        n && i[1].type === `chunkFlow` && d.get(n - 1)[1].type === `listItemPrefix` &&
        (l = i[1]._tokenizer.events, o = 0, o < l.length && l[o][1].type === `lineEndingBlank` && (o += 2), o < l.length && l[o][1].type === `content`)
    ) { for (; ++o < l.length && l[o][1].type !== `content`;) l[o][1].type === `chunkText` && (l[o][1]._isInFirstContentOfListItem = !0, o++) }
    if (i[0] === `enter`) i[1].contentType && (Object.assign(t, Te(d, n)), n = t[n], u = !0)
    else if (i[1]._container) {
      for (o = n, a = void 0; o--;) {
        if (s = d.get(o), s[1].type === `lineEnding` || s[1].type === `lineEndingBlank`) {
          s[0] === `enter` && (a && (d.get(a)[1].type = `lineEndingBlank`), s[1].type = `lineEnding`, a = o)
        } else if (s[1].type !== `linePrefix` && s[1].type !== `listItemIndent`) {
          break
        }
      }
      a && (i[1].end = { ...d.get(a)[1].start }, c = d.slice(a, n), c.unshift(i), d.splice(a, n - a + 1, c))
    }
  }
  return r(e, 0, 1 / 0, d.slice(0)), !u
}
function Te(e, t) {
  let n = e.get(t)[1], r = e.get(t)[2], i = t - 1, a = [], o = n._tokenizer
  o || (o = r.parser[n.contentType](n.start), n._contentTypeTextTrailing && (o._contentTypeTextTrailing = !0))
  let s = o.events, c = [], l = {}, u, d, f = -1, p = n, m = 0, h = 0, g = [h]
  for (; p;) {
    for (; e.get(++i)[1] !== p;);
    a.push(i),
      p._tokenizer ||
      (u = r.sliceStream(p),
        p.next || u.push(null),
        d && o.defineSkip(p.start),
        p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = !0),
        o.write(u),
        p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = void 0)),
      d = p,
      p = p.next
  }
  for (p = n; ++f < s.length;) {
    s[f][0] === `exit` && s[f - 1][0] === `enter` && s[f][1].type === s[f - 1][1].type && s[f][1].start.line !== s[f][1].end.line &&
      (h = f + 1, g.push(h), p._tokenizer = void 0, p.previous = void 0, p = p.next)
  }
  for (o.events = [], p ? (p._tokenizer = void 0, p.previous = void 0) : g.pop(), f = g.length; f--;) {
    let t = s.slice(g[f], g[f + 1]), n = a.pop()
    c.push([n, n + t.length - 1]), e.splice(n, 2, t)
  }
  for (c.reverse(), f = -1; ++f < c.length;) l[m + c[f][0]] = m + c[f][1], m += c[f][1] - c[f][0] - 1
  return l
}
var Ee = { resolve: Oe, tokenize: ke }, De = { partial: !0, tokenize: Ae }
function Oe(e) {
  return we(e), e
}
function ke(e, t) {
  let n
  return r
  function r(t) {
    return e.enter(`content`), n = e.enter(`chunkContent`, { contentType: `content` }), i(t)
  }
  function i(t) {
    return t === null ? a(t) : S(t) ? e.check(De, o, a)(t) : (e.consume(t), i)
  }
  function a(n) {
    return e.exit(`chunkContent`), e.exit(`content`), t(n)
  }
  function o(t) {
    return e.consume(t), e.exit(`chunkContent`), n.next = e.enter(`chunkContent`, { contentType: `content`, previous: n }), n = n.next, i
  }
}
function Ae(e, t, n) {
  let r = this
  return i
  function i(t) {
    return e.exit(`chunkContent`), e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), P(e, a, `linePrefix`)
  }
  function a(i) {
    if (i === null || S(i)) return n(i)
    let a = r.events[r.events.length - 1]
    return !r.parser.constructs.disable.null.includes(`codeIndented`) && a && a[1].type === `linePrefix` && a[2].sliceSerialize(a[1], !0).length >= 4
      ? t(i)
      : e.interrupt(r.parser.constructs.flow, n, t)(i)
  }
}
function je(e, t, n, r, i, a, o, s, c) {
  let l = c || 1 / 0, u = 0
  return d
  function d(t) {
    return t === 60
      ? (e.enter(r), e.enter(i), e.enter(a), e.consume(t), e.exit(a), f)
      : t === null || t === 32 || t === 41 || v(t)
      ? n(t)
      : (e.enter(r), e.enter(o), e.enter(s), e.enter(`chunkString`, { contentType: `string` }), h(t))
  }
  function f(n) {
    return n === 62 ? (e.enter(a), e.consume(n), e.exit(a), e.exit(i), e.exit(r), t) : (e.enter(s), e.enter(`chunkString`, { contentType: `string` }), p(n))
  }
  function p(t) {
    return t === 62 ? (e.exit(`chunkString`), e.exit(s), f(t)) : t === null || t === 60 || S(t) ? n(t) : (e.consume(t), t === 92 ? m : p)
  }
  function m(t) {
    return t === 60 || t === 62 || t === 92 ? (e.consume(t), p) : p(t)
  }
  function h(i) {
    return !u && (i === null || i === 41 || C(i))
      ? (e.exit(`chunkString`), e.exit(s), e.exit(o), e.exit(r), t(i))
      : u < l && i === 40
      ? (e.consume(i), u++, h)
      : i === 41
      ? (e.consume(i), u--, h)
      : i === null || i === 32 || i === 40 || v(i)
      ? n(i)
      : (e.consume(i), i === 92 ? g : h)
  }
  function g(t) {
    return t === 40 || t === 41 || t === 92 ? (e.consume(t), h) : h(t)
  }
}
function Me(e, t, n, r, i, a) {
  let o = this, s = 0, c
  return l
  function l(t) {
    return e.enter(r), e.enter(i), e.consume(t), e.exit(i), e.enter(a), u
  }
  function u(l) {
    return s > 999 || l === null || l === 91 || l === 93 && !c || l === 94 && !s && `_hiddenFootnoteSupport` in o.parser.constructs
      ? n(l)
      : l === 93
      ? (e.exit(a), e.enter(i), e.consume(l), e.exit(i), e.exit(r), t)
      : S(l)
      ? (e.enter(`lineEnding`), e.consume(l), e.exit(`lineEnding`), u)
      : (e.enter(`chunkString`, { contentType: `string` }), d(l))
  }
  function d(t) {
    return t === null || t === 91 || t === 93 || S(t) || s++ > 999 ? (e.exit(`chunkString`), u(t)) : (e.consume(t), c ||= !w(t), t === 92 ? f : d)
  }
  function f(t) {
    return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, d) : d(t)
  }
}
function Ne(e, t, n, r, i, a) {
  let o
  return s
  function s(t) {
    return t === 34 || t === 39 || t === 40 ? (e.enter(r), e.enter(i), e.consume(t), e.exit(i), o = t === 40 ? 41 : t, c) : n(t)
  }
  function c(n) {
    return n === o ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(a), l(n))
  }
  function l(t) {
    return t === o
      ? (e.exit(a), c(o))
      : t === null
      ? n(t)
      : S(t)
      ? (e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), P(e, l, `linePrefix`))
      : (e.enter(`chunkString`, { contentType: `string` }), u(t))
  }
  function u(t) {
    return t === o || t === null || S(t) ? (e.exit(`chunkString`), l(t)) : (e.consume(t), t === 92 ? d : u)
  }
  function d(t) {
    return t === o || t === 92 ? (e.consume(t), u) : u(t)
  }
}
function Q(e, t) {
  let n
  return r
  function r(i) {
    return S(i) ? (e.enter(`lineEnding`), e.consume(i), e.exit(`lineEnding`), n = !0, r) : w(i) ? P(e, r, n ? `linePrefix` : `lineSuffix`)(i) : t(i)
  }
}
var Pe = { name: `definition`, tokenize: Ie }, Fe = { partial: !0, tokenize: Le }
function Ie(e, t, n) {
  let r = this, i
  return a
  function a(t) {
    return e.enter(`definition`), o(t)
  }
  function o(t) {
    return Me.call(r, e, s, n, `definitionLabel`, `definitionLabelMarker`, `definitionLabelString`)(t)
  }
  function s(t) {
    return i = m(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)),
      t === 58 ? (e.enter(`definitionMarker`), e.consume(t), e.exit(`definitionMarker`), c) : n(t)
  }
  function c(t) {
    return C(t) ? Q(e, l)(t) : l(t)
  }
  function l(t) {
    return je(
      e,
      u,
      n,
      `definitionDestination`,
      `definitionDestinationLiteral`,
      `definitionDestinationLiteralMarker`,
      `definitionDestinationRaw`,
      `definitionDestinationString`,
    )(t)
  }
  function u(t) {
    return e.attempt(Fe, d, d)(t)
  }
  function d(t) {
    return w(t) ? P(e, f, `whitespace`)(t) : f(t)
  }
  function f(a) {
    return a === null || S(a) ? (e.exit(`definition`), r.parser.defined.push(i), t(a)) : n(a)
  }
}
function Le(e, t, n) {
  return r
  function r(t) {
    return C(t) ? Q(e, i)(t) : n(t)
  }
  function i(t) {
    return Ne(e, a, n, `definitionTitle`, `definitionTitleMarker`, `definitionTitleString`)(t)
  }
  function a(t) {
    return w(t) ? P(e, o, `whitespace`)(t) : o(t)
  }
  function o(e) {
    return e === null || S(e) ? t(e) : n(e)
  }
}
var Re = { name: `hardBreakEscape`, tokenize: ze }
function ze(e, t, n) {
  return r
  function r(t) {
    return e.enter(`hardBreakEscape`), e.consume(t), i
  }
  function i(r) {
    return S(r) ? (e.exit(`hardBreakEscape`), t(r)) : n(r)
  }
}
var Be = { name: `headingAtx`, resolve: Ve, tokenize: He }
function Ve(e, t) {
  let n = e.length - 2, i = 3
  if (
    e[i][1].type === `whitespace` && (i += 2),
      n - 2 > i && e[n][1].type === `whitespace` && (n -= 2),
      e[n][1].type === `atxHeadingSequence` && (i === n - 1 || n - 4 > i && e[n - 2][1].type === `whitespace`) && (n -= i + 1 === n ? 2 : 4),
      n > i
  ) {
    let a = { type: `atxHeadingText`, start: e[i][1].start, end: e[n][1].end },
      o = { type: `chunkText`, start: e[i][1].start, end: e[n][1].end, contentType: `text` }
    r(e, i, n - i + 1, [[`enter`, a, t], [`enter`, o, t], [`exit`, o, t], [`exit`, a, t]])
  }
  return e
}
function He(e, t, n) {
  let r = 0
  return i
  function i(t) {
    return e.enter(`atxHeading`), a(t)
  }
  function a(t) {
    return e.enter(`atxHeadingSequence`), o(t)
  }
  function o(t) {
    return t === 35 && r++ < 6 ? (e.consume(t), o) : t === null || C(t) ? (e.exit(`atxHeadingSequence`), s(t)) : n(t)
  }
  function s(n) {
    return n === 35
      ? (e.enter(`atxHeadingSequence`), c(n))
      : n === null || S(n)
      ? (e.exit(`atxHeading`), t(n))
      : w(n)
      ? P(e, s, `whitespace`)(n)
      : (e.enter(`atxHeadingText`), l(n))
  }
  function c(t) {
    return t === 35 ? (e.consume(t), c) : (e.exit(`atxHeadingSequence`), s(t))
  }
  function l(t) {
    return t === null || t === 35 || C(t) ? (e.exit(`atxHeadingText`), s(t)) : (e.consume(t), l)
  }
}
var Ue =
    `address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`
      .split(`.`),
  We = [`pre`, `script`, `style`, `textarea`],
  Ge = { concrete: !0, name: `htmlFlow`, resolveTo: qe, tokenize: Je },
  Ke = { partial: !0, tokenize: Ye }
function qe(e) {
  let t = e.length
  for (; t-- && (e[t][0] !== `enter` || e[t][1].type !== `htmlFlow`););
  return t > 1 && e[t - 2][1].type === `linePrefix` && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e
}
function Je(e, t, n) {
  let r = this, i, a, o, s, c
  return l
  function l(e) {
    return u(e)
  }
  function u(t) {
    return e.enter(`htmlFlow`), e.enter(`htmlFlowData`), e.consume(t), d
  }
  function d(s) {
    return s === 33
      ? (e.consume(s), f)
      : s === 47
      ? (e.consume(s), a = !0, _)
      : s === 63
      ? (e.consume(s), i = 3, r.interrupt ? t : V)
      : h(s)
      ? (e.consume(s), o = String.fromCharCode(s), v)
      : n(s)
  }
  function f(a) {
    return a === 45 ? (e.consume(a), i = 2, p) : a === 91 ? (e.consume(a), i = 5, s = 0, m) : h(a) ? (e.consume(a), i = 4, r.interrupt ? t : V) : n(a)
  }
  function p(i) {
    return i === 45 ? (e.consume(i), r.interrupt ? t : V) : n(i)
  }
  function m(i) {
    return i === `CDATA[`.charCodeAt(s++) ? (e.consume(i), s === 6 ? r.interrupt ? t : N : m) : n(i)
  }
  function _(t) {
    return h(t) ? (e.consume(t), o = String.fromCharCode(t), v) : n(t)
  }
  function v(s) {
    if (s === null || s === 47 || s === 62 || C(s)) {
      let c = s === 47, l = o.toLowerCase()
      return !c && !a && We.includes(l)
        ? (i = 1, r.interrupt ? t(s) : N(s))
        : Ue.includes(o.toLowerCase())
        ? (i = 6, c ? (e.consume(s), y) : r.interrupt ? t(s) : N(s))
        : (i = 7, r.interrupt && !r.parser.lazy[r.now().line] ? n(s) : a ? b(s) : x(s))
    }
    return s === 45 || g(s) ? (e.consume(s), o += String.fromCharCode(s), v) : n(s)
  }
  function y(i) {
    return i === 62 ? (e.consume(i), r.interrupt ? t : N) : n(i)
  }
  function b(t) {
    return w(t) ? (e.consume(t), b) : j(t)
  }
  function x(t) {
    return t === 47 ? (e.consume(t), j) : t === 58 || t === 95 || h(t) ? (e.consume(t), T) : w(t) ? (e.consume(t), x) : j(t)
  }
  function T(t) {
    return t === 45 || t === 46 || t === 58 || t === 95 || g(t) ? (e.consume(t), T) : E(t)
  }
  function E(t) {
    return t === 61 ? (e.consume(t), D) : w(t) ? (e.consume(t), E) : x(t)
  }
  function D(t) {
    return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? n(t) : t === 34 || t === 39 ? (e.consume(t), c = t, O) : w(t) ? (e.consume(t), D) : k(t)
  }
  function O(t) {
    return t === c ? (e.consume(t), c = null, A) : t === null || S(t) ? n(t) : (e.consume(t), O)
  }
  function k(t) {
    return t === null || t === 34 || t === 39 || t === 47 || t === 60 || t === 61 || t === 62 || t === 96 || C(t) ? E(t) : (e.consume(t), k)
  }
  function A(e) {
    return e === 47 || e === 62 || w(e) ? x(e) : n(e)
  }
  function j(t) {
    return t === 62 ? (e.consume(t), M) : n(t)
  }
  function M(t) {
    return t === null || S(t) ? N(t) : w(t) ? (e.consume(t), M) : n(t)
  }
  function N(t) {
    return t === 45 && i === 2
      ? (e.consume(t), L)
      : t === 60 && i === 1
      ? (e.consume(t), R)
      : t === 62 && i === 4
      ? (e.consume(t), H)
      : t === 63 && i === 3
      ? (e.consume(t), V)
      : t === 93 && i === 5
      ? (e.consume(t), B)
      : S(t) && (i === 6 || i === 7)
      ? (e.exit(`htmlFlowData`), e.check(Ke, U, P)(t))
      : t === null || S(t)
      ? (e.exit(`htmlFlowData`), P(t))
      : (e.consume(t), N)
  }
  function P(t) {
    return e.check(J, F, U)(t)
  }
  function F(t) {
    return e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), I
  }
  function I(t) {
    return t === null || S(t) ? P(t) : (e.enter(`htmlFlowData`), N(t))
  }
  function L(t) {
    return t === 45 ? (e.consume(t), V) : N(t)
  }
  function R(t) {
    return t === 47 ? (e.consume(t), o = ``, z) : N(t)
  }
  function z(t) {
    if (t === 62) {
      let n = o.toLowerCase()
      return We.includes(n) ? (e.consume(t), H) : N(t)
    }
    return h(t) && o.length < 8 ? (e.consume(t), o += String.fromCharCode(t), z) : N(t)
  }
  function B(t) {
    return t === 93 ? (e.consume(t), V) : N(t)
  }
  function V(t) {
    return t === 62 ? (e.consume(t), H) : t === 45 && i === 2 ? (e.consume(t), V) : N(t)
  }
  function H(t) {
    return t === null || S(t) ? (e.exit(`htmlFlowData`), U(t)) : (e.consume(t), H)
  }
  function U(n) {
    return e.exit(`htmlFlow`), t(n)
  }
}
function Ye(e, t, n) {
  return r
  function r(r) {
    return e.enter(`lineEnding`), e.consume(r), e.exit(`lineEnding`), e.attempt(K, t, n)
  }
}
var Xe = { name: `htmlText`, tokenize: Ze }
function Ze(e, t, n) {
  let r = this, i, a, o
  return s
  function s(t) {
    return e.enter(`htmlText`), e.enter(`htmlTextData`), e.consume(t), c
  }
  function c(t) {
    return t === 33 ? (e.consume(t), l) : t === 47 ? (e.consume(t), E) : t === 63 ? (e.consume(t), x) : h(t) ? (e.consume(t), k) : n(t)
  }
  function l(t) {
    return t === 45 ? (e.consume(t), u) : t === 91 ? (e.consume(t), a = 0, m) : h(t) ? (e.consume(t), b) : n(t)
  }
  function u(t) {
    return t === 45 ? (e.consume(t), p) : n(t)
  }
  function d(t) {
    return t === null ? n(t) : t === 45 ? (e.consume(t), f) : S(t) ? (o = d, z(t)) : (e.consume(t), d)
  }
  function f(t) {
    return t === 45 ? (e.consume(t), p) : d(t)
  }
  function p(e) {
    return e === 62 ? R(e) : e === 45 ? f(e) : d(e)
  }
  function m(t) {
    return t === `CDATA[`.charCodeAt(a++) ? (e.consume(t), a === 6 ? _ : m) : n(t)
  }
  function _(t) {
    return t === null ? n(t) : t === 93 ? (e.consume(t), v) : S(t) ? (o = _, z(t)) : (e.consume(t), _)
  }
  function v(t) {
    return t === 93 ? (e.consume(t), y) : _(t)
  }
  function y(t) {
    return t === 62 ? R(t) : t === 93 ? (e.consume(t), y) : _(t)
  }
  function b(t) {
    return t === null || t === 62 ? R(t) : S(t) ? (o = b, z(t)) : (e.consume(t), b)
  }
  function x(t) {
    return t === null ? n(t) : t === 63 ? (e.consume(t), T) : S(t) ? (o = x, z(t)) : (e.consume(t), x)
  }
  function T(e) {
    return e === 62 ? R(e) : x(e)
  }
  function E(t) {
    return h(t) ? (e.consume(t), D) : n(t)
  }
  function D(t) {
    return t === 45 || g(t) ? (e.consume(t), D) : O(t)
  }
  function O(t) {
    return S(t) ? (o = O, z(t)) : w(t) ? (e.consume(t), O) : R(t)
  }
  function k(t) {
    return t === 45 || g(t) ? (e.consume(t), k) : t === 47 || t === 62 || C(t) ? A(t) : n(t)
  }
  function A(t) {
    return t === 47 ? (e.consume(t), R) : t === 58 || t === 95 || h(t) ? (e.consume(t), j) : S(t) ? (o = A, z(t)) : w(t) ? (e.consume(t), A) : R(t)
  }
  function j(t) {
    return t === 45 || t === 46 || t === 58 || t === 95 || g(t) ? (e.consume(t), j) : M(t)
  }
  function M(t) {
    return t === 61 ? (e.consume(t), N) : S(t) ? (o = M, z(t)) : w(t) ? (e.consume(t), M) : A(t)
  }
  function N(t) {
    return t === null || t === 60 || t === 61 || t === 62 || t === 96
      ? n(t)
      : t === 34 || t === 39
      ? (e.consume(t), i = t, F)
      : S(t)
      ? (o = N, z(t))
      : w(t)
      ? (e.consume(t), N)
      : (e.consume(t), I)
  }
  function F(t) {
    return t === i ? (e.consume(t), i = void 0, L) : t === null ? n(t) : S(t) ? (o = F, z(t)) : (e.consume(t), F)
  }
  function I(t) {
    return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 96 ? n(t) : t === 47 || t === 62 || C(t) ? A(t) : (e.consume(t), I)
  }
  function L(e) {
    return e === 47 || e === 62 || C(e) ? A(e) : n(e)
  }
  function R(r) {
    return r === 62 ? (e.consume(r), e.exit(`htmlTextData`), e.exit(`htmlText`), t) : n(r)
  }
  function z(t) {
    return e.exit(`htmlTextData`), e.enter(`lineEnding`), e.consume(t), e.exit(`lineEnding`), B
  }
  function B(t) {
    return w(t) ? P(e, V, `linePrefix`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)(t) : V(t)
  }
  function V(t) {
    return e.enter(`htmlTextData`), o(t)
  }
}
var Qe = { name: `labelEnd`, resolveAll: nt, resolveTo: rt, tokenize: it }, $e = { tokenize: at }, et = { tokenize: ot }, tt = { tokenize: st }
function nt(e) {
  let t = -1, n = []
  for (; ++t < e.length;) {
    let r = e[t][1]
    if (n.push(e[t]), r.type === `labelImage` || r.type === `labelLink` || r.type === `labelEnd`) {
      let e = r.type === `labelImage` ? 4 : 2
      r.type = `data`, t += e
    }
  }
  return e.length !== n.length && r(e, 0, e.length, n), e
}
function rt(e, t) {
  let n = e.length, a = 0, o, s, c
  for (; n--;) {
    let t = e[n][1]
    if (o) {
      if (t.type === `link` || t.type === `labelLink` && t._inactive) break
      e[n][0] === `enter` && t.type === `labelLink` && (t._inactive = !0)
    } else if (s) {
      if (e[n][0] === `enter` && (t.type === `labelImage` || t.type === `labelLink`) && !t._balanced && (o = n, t.type !== `labelLink`)) {
        a = 2
        break
      }
    } else t.type === `labelEnd` && (s = n)
  }
  let l = { type: e[o][1].type === `labelLink` ? `link` : `image`, start: { ...e[o][1].start }, end: { ...e[e.length - 1][1].end } },
    u = { type: `label`, start: { ...e[o][1].start }, end: { ...e[s][1].end } },
    d = { type: `labelText`, start: { ...e[o + a + 2][1].end }, end: { ...e[s - 2][1].start } }
  return c = [[`enter`, l, t], [`enter`, u, t]],
    c = i(c, e.slice(o + 1, o + a + 3)),
    c = i(c, [[`enter`, d, t]]),
    c = i(c, W(t.parser.constructs.insideSpan.null, e.slice(o + a + 4, s - 3), t)),
    c = i(c, [[`exit`, d, t], e[s - 2], e[s - 1], [`exit`, u, t]]),
    c = i(c, e.slice(s + 1)),
    c = i(c, [[`exit`, l, t]]),
    r(e, o, e.length, c),
    e
}
function it(e, t, n) {
  let r = this, i = r._labelStarts, a, o
  if (i) {
    for (; i.length > 0 && i[i.length - 1]._balanced;) i.pop()
    a = i[i.length - 1]
  }
  return s
  function s(t) {
    return a
      ? a._inactive
        ? d(t)
        : (o = r.parser.defined.includes(m(r.sliceSerialize({ start: a.end, end: r.now() }))),
          e.enter(`labelEnd`),
          e.enter(`labelMarker`),
          e.consume(t),
          e.exit(`labelMarker`),
          e.exit(`labelEnd`),
          c)
      : n(t)
  }
  function c(t) {
    return t === 40 ? e.attempt($e, u, o ? u : d)(t) : t === 91 ? e.attempt(et, u, o ? l : d)(t) : o ? u(t) : d(t)
  }
  function l(t) {
    return e.attempt(tt, u, d)(t)
  }
  function u(e) {
    return i.pop(), t(e)
  }
  function d(e) {
    return a._balanced = !0, n(e)
  }
}
function at(e, t, n) {
  return r
  function r(t) {
    return e.enter(`resource`), e.enter(`resourceMarker`), e.consume(t), e.exit(`resourceMarker`), i
  }
  function i(t) {
    return C(t) ? Q(e, a)(t) : a(t)
  }
  function a(t) {
    return t === 41 ? u(t) : je(
      e,
      o,
      s,
      `resourceDestination`,
      `resourceDestinationLiteral`,
      `resourceDestinationLiteralMarker`,
      `resourceDestinationRaw`,
      `resourceDestinationString`,
      32,
    )(t)
  }
  function o(t) {
    return C(t) ? Q(e, c)(t) : u(t)
  }
  function s(e) {
    return n(e)
  }
  function c(t) {
    return t === 34 || t === 39 || t === 40 ? Ne(e, l, n, `resourceTitle`, `resourceTitleMarker`, `resourceTitleString`)(t) : u(t)
  }
  function l(t) {
    return C(t) ? Q(e, u)(t) : u(t)
  }
  function u(r) {
    return r === 41 ? (e.enter(`resourceMarker`), e.consume(r), e.exit(`resourceMarker`), e.exit(`resource`), t) : n(r)
  }
}
function ot(e, t, n) {
  let r = this
  return i
  function i(t) {
    return Me.call(r, e, a, o, `reference`, `referenceMarker`, `referenceString`)(t)
  }
  function a(e) {
    return r.parser.defined.includes(m(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(e) : n(e)
  }
  function o(e) {
    return n(e)
  }
}
function st(e, t, n) {
  return r
  function r(t) {
    return e.enter(`reference`), e.enter(`referenceMarker`), e.consume(t), e.exit(`referenceMarker`), i
  }
  function i(r) {
    return r === 93 ? (e.enter(`referenceMarker`), e.consume(r), e.exit(`referenceMarker`), e.exit(`reference`), t) : n(r)
  }
}
var ct = { name: `labelStartImage`, resolveAll: Qe.resolveAll, tokenize: lt }
function lt(e, t, n) {
  let r = this, i
  return a
  function a(t) {
    return e.enter(`labelImage`), e.enter(`labelImageMarker`), e.consume(t), e.exit(`labelImageMarker`), o
  }
  function o(t) {
    return t === 91 ? (e.enter(`labelMarker`), e.consume(t), e.exit(`labelMarker`), i = e.exit(`labelImage`), s) : n(t)
  }
  function s(e) {
    return e === 94 && `_hiddenFootnoteSupport` in r.parser.constructs ? n(e) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(e))
  }
}
var ut = { name: `labelStartLink`, resolveAll: Qe.resolveAll, tokenize: dt }
function dt(e, t, n) {
  let r = this, i
  return a
  function a(t) {
    return e.enter(`labelLink`), e.enter(`labelMarker`), e.consume(t), e.exit(`labelMarker`), i = e.exit(`labelLink`), o
  }
  function o(e) {
    return e === 94 && `_hiddenFootnoteSupport` in r.parser.constructs ? n(e) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(e))
  }
}
var ft = { name: `lineEnding`, tokenize: pt }
function pt(e, t) {
  return n
  function n(n) {
    return e.enter(`lineEnding`), e.consume(n), e.exit(`lineEnding`), P(e, t, `linePrefix`)
  }
}
var mt = { name: `thematicBreak`, tokenize: ht }
function ht(e, t, n) {
  let r = 0, i
  return a
  function a(t) {
    return e.enter(`thematicBreak`), o(t)
  }
  function o(e) {
    return i = e, s(e)
  }
  function s(a) {
    return a === i ? (e.enter(`thematicBreakSequence`), c(a)) : r >= 3 && (a === null || S(a)) ? (e.exit(`thematicBreak`), t(a)) : n(a)
  }
  function c(t) {
    return t === i ? (e.consume(t), r++, c) : (e.exit(`thematicBreakSequence`), w(t) ? P(e, s, `whitespace`)(t) : s(t))
  }
}
var $ = { continuation: { tokenize: yt }, exit: xt, name: `list`, tokenize: vt }, gt = { partial: !0, tokenize: St }, _t = { partial: !0, tokenize: bt }
function vt(e, t, n) {
  let r = this, i = r.events[r.events.length - 1], a = i && i[1].type === `linePrefix` ? i[2].sliceSerialize(i[1], !0).length : 0, o = 0
  return s
  function s(t) {
    let i = r.containerState.type || (t === 42 || t === 43 || t === 45 ? `listUnordered` : `listOrdered`)
    if (i === `listUnordered` ? !r.containerState.marker || t === r.containerState.marker : y(t)) {
      if (r.containerState.type || (r.containerState.type = i, e.enter(i, { _container: !0 })), i === `listUnordered`) {
        return e.enter(`listItemPrefix`), t === 42 || t === 45 ? e.check(mt, n, l)(t) : l(t)
      }
      if (!r.interrupt || t === 49) return e.enter(`listItemPrefix`), e.enter(`listItemValue`), c(t)
    }
    return n(t)
  }
  function c(t) {
    return y(t) && ++o < 10
      ? (e.consume(t), c)
      : (!r.interrupt || o < 2) && (r.containerState.marker ? t === r.containerState.marker : t === 41 || t === 46)
      ? (e.exit(`listItemValue`), l(t))
      : n(t)
  }
  function l(t) {
    return e.enter(`listItemMarker`),
      e.consume(t),
      e.exit(`listItemMarker`),
      r.containerState.marker = r.containerState.marker || t,
      e.check(K, r.interrupt ? n : u, e.attempt(gt, f, d))
  }
  function u(e) {
    return r.containerState.initialBlankLine = !0, a++, f(e)
  }
  function d(t) {
    return w(t) ? (e.enter(`listItemPrefixWhitespace`), e.consume(t), e.exit(`listItemPrefixWhitespace`), f) : n(t)
  }
  function f(n) {
    return r.containerState.size = a + r.sliceSerialize(e.exit(`listItemPrefix`), !0).length, t(n)
  }
}
function yt(e, t, n) {
  let r = this
  return r.containerState._closeFlow = void 0, e.check(K, i, a)
  function i(n) {
    return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine,
      P(e, t, `listItemIndent`, r.containerState.size + 1)(n)
  }
  function a(n) {
    return r.containerState.furtherBlankLines || !w(n)
      ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, o(n))
      : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(_t, t, o)(n))
  }
  function o(i) {
    return r.containerState._closeFlow = !0,
      r.interrupt = void 0,
      P(e, e.attempt($, t, n), `linePrefix`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 4)(i)
  }
}
function bt(e, t, n) {
  let r = this
  return P(e, i, `listItemIndent`, r.containerState.size + 1)
  function i(e) {
    let i = r.events[r.events.length - 1]
    return i && i[1].type === `listItemIndent` && i[2].sliceSerialize(i[1], !0).length === r.containerState.size ? t(e) : n(e)
  }
}
function xt(e) {
  e.exit(this.containerState.type)
}
function St(e, t, n) {
  let r = this
  return P(e, i, `listItemPrefixWhitespace`, r.parser.constructs.disable.null.includes(`codeIndented`) ? void 0 : 5)
  function i(e) {
    let i = r.events[r.events.length - 1]
    return !w(e) && i && i[1].type === `listItemPrefixWhitespace` ? t(e) : n(e)
  }
}
var Ct = { name: `setextUnderline`, resolveTo: wt, tokenize: Tt }
function wt(e, t) {
  let n = new R(), r = e.length, i, a, o
  for (; r--;) {
    if (e[r][0] === `enter`) {
      if (e[r][1].type === `content`) {
        i = r
        break
      }
      e[r][1].type === `paragraph` && (a = r)
    } else e[r][1].type === `content` && n.add(r, 1, []), !o && e[r][1].type === `definition` && (o = r)
  }
  let s = { type: `setextHeading`, start: { ...e[i][1].start }, end: { ...e[e.length - 1][1].end } }
  return e[a][1].type = `setextHeadingText`,
    o ? (n.add(a, 0, [[`enter`, s, t]]), n.add(o + 1, 0, [[`exit`, e[i][1], t]]), e[i][1].end = { ...e[o][1].end }) : e[i][1] = s,
    n.add(e.length, 0, [[`exit`, s, t]]),
    n.consume(e),
    e
}
function Tt(e, t, n) {
  let r = this, i
  return a
  function a(t) {
    let a = r.events.length, s
    for (; a--;) {
      if (r.events[a][1].type !== `lineEnding` && r.events[a][1].type !== `linePrefix` && r.events[a][1].type !== `content`) {
        s = r.events[a][1].type === `paragraph`
        break
      }
    }
    return !r.parser.lazy[r.now().line] && (r.interrupt || s) ? (e.enter(`setextHeadingLine`), i = t, o(t)) : n(t)
  }
  function o(t) {
    return e.enter(`setextHeadingLineSequence`), s(t)
  }
  function s(t) {
    return t === i ? (e.consume(t), s) : (e.exit(`setextHeadingLineSequence`), w(t) ? P(e, c, `lineSuffix`)(t) : c(t))
  }
  function c(r) {
    return r === null || S(r) ? (e.exit(`setextHeadingLine`), t(r)) : n(r)
  }
}
var Et = { tokenize: Dt }
function Dt(e) {
  let t = this,
    n = e.attempt(K, r, e.attempt(this.parser.constructs.flowInitial, i, P(e, e.attempt(this.parser.constructs.flow, i, e.attempt(Ee, i)), `linePrefix`)))
  return n
  function r(r) {
    if (r === null) e.consume(r)
    else return e.enter(`lineEndingBlank`), e.consume(r), e.exit(`lineEndingBlank`), t.currentConstruct = void 0, n
  }
  function i(r) {
    if (r === null) e.consume(r)
    else return e.enter(`lineEnding`), e.consume(r), e.exit(`lineEnding`), t.currentConstruct = void 0, n
  }
}
var Ot = { resolveAll: Mt() }, kt = jt(`string`), At = jt(`text`)
function jt(e) {
  return { resolveAll: Mt(e === `text` ? Nt : void 0), tokenize: t }
  function t(t) {
    let n = this, r = this.parser.constructs[e], i = t.attempt(r, a, o)
    return a
    function a(e) {
      return c(e) ? i(e) : o(e)
    }
    function o(e) {
      if (e === null) t.consume(e)
      else return t.enter(`data`), t.consume(e), s
    }
    function s(e) {
      return c(e) ? (t.exit(`data`), i(e)) : (t.consume(e), s)
    }
    function c(e) {
      if (e === null) return !0
      let t = r[e], i = -1
      if (t) {
        for (; ++i < t.length;) {
          let e = t[i]
          if (!e.previous || e.previous.call(n, n.previous)) return !0
        }
      }
      return !1
    }
  }
}
function Mt(e) {
  return t
  function t(t, n) {
    let r = -1, i
    for (; ++r <= t.length;) {
      i === void 0
        ? t[r] && t[r][1].type === `data` && (i = r, r++)
        : t[r] && t[r][1].type === `data` || (r !== i + 2 && (t[i][1].end = t[r - 1][1].end, t.splice(i + 2, r - i - 2), r = i + 2), i = void 0)
    }
    return e ? e(t, n) : t
  }
}
function Nt(e, t) {
  let n = new R(), r = 0
  for (; ++r <= e.length;) {
    if ((r === e.length || e[r][1].type === `lineEnding`) && e[r - 1][1].type === `data`) {
      let i = e[r - 1][1], a = t.sliceStream(i), o = a.length, s = -1, c = 0, l
      for (; o--;) {
        let e = a[o]
        if (typeof e == `string`) {
          for (s = e.length; e.charCodeAt(s - 1) === 32;) c++, s--
          if (s) break
          s = -1
        } else if (e === -2) l = !0, c++
        else if (e !== -1) {
          o++
          break
        }
      }
      if (t._contentTypeTextTrailing && r === e.length && (c = 0), c) {
        let a = {
          type: r === e.length || l || c < 2 ? `lineSuffix` : `hardBreakTrailing`,
          start: {
            _bufferIndex: o ? s : i.start._bufferIndex + s,
            _index: i.start._index + o,
            line: i.end.line,
            column: i.end.column - c,
            offset: i.end.offset - c,
          },
          end: { ...i.end },
        }
        i.end = { ...a.start }, i.start.offset === i.end.offset ? Object.assign(i, a) : n.add(r, 0, [[`enter`, a, t], [`exit`, a, t]])
      }
      r++
    }
  }
  return n.consume(e), e
}
var Pt = e({
    attentionMarkers: () => Ht,
    contentInitial: () => It,
    disable: () => Ut,
    document: () => Ft,
    flow: () => Rt,
    flowInitial: () => Lt,
    insideSpan: () => Vt,
    string: () => zt,
    text: () => Bt,
  }),
  Ft = { 42: $, 43: $, 45: $, 48: $, 49: $, 50: $, 51: $, 52: $, 53: $, 54: $, 55: $, 56: $, 57: $, 62: se },
  It = { 91: Pe },
  Lt = { [-2]: Y, [-1]: Y, 32: Y },
  Rt = { 35: Be, 42: mt, 45: [Ct, mt], 60: Ge, 61: Ct, 95: mt, 96: he, 126: he },
  zt = { 38: fe, 92: q },
  Bt = { [-5]: ft, [-4]: ft, [-3]: ft, 33: ct, 38: fe, 42: G, 60: [ie, Xe], 91: ut, 92: [Re, q], 93: Qe, 95: G, 96: be },
  Vt = { null: [G, Ot] },
  Ht = { null: [42, 95] },
  Ut = { null: [] }
function Wt(e, t, n) {
  let a = { _bufferIndex: -1, _index: 0, line: n && n.line || 1, column: n && n.column || 1, offset: n && n.offset || 0 },
    o = {},
    s = [],
    c = [],
    l = [],
    u = { attempt: E(w), check: E(T), consume: b, enter: x, exit: C, interrupt: E(T, { interrupt: !0 }) },
    d = { code: null, containerState: {}, defineSkip: _, events: [], now: g, parser: e, previous: null, sliceSerialize: m, sliceStream: h, write: p },
    f = t.tokenize.call(d, u)
  return t.resolveAll && s.push(t), d
  function p(e) {
    return c = i(c, e), v(), c[c.length - 1] === null ? (D(t, 0), d.events = W(s, d.events, d), d.events) : []
  }
  function m(e, t) {
    return Kt(h(e), t)
  }
  function h(e) {
    return Gt(c, e)
  }
  function g() {
    let { _bufferIndex: e, _index: t, line: n, column: r, offset: i } = a
    return { _bufferIndex: e, _index: t, line: n, column: r, offset: i }
  }
  function _(e) {
    o[e.line] = e.column, k()
  }
  function v() {
    for (; a._index < c.length;) {
      let e = c[a._index]
      if (typeof e == `string`) {
        let t = a._index
        for (a._bufferIndex < 0 && (a._bufferIndex = 0); a._index === t && a._bufferIndex < e.length;) y(e.charCodeAt(a._bufferIndex))
      } else y(e)
    }
  }
  function y(e) {
    f = f(e)
  }
  function b(e) {
    S(e) ? (a.line++, a.column = 1, a.offset += e === -3 ? 2 : 1, k()) : e !== -1 && (a.column++, a.offset++),
      a._bufferIndex < 0 ? a._index++ : (a._bufferIndex++, a._bufferIndex === c[a._index].length && (a._bufferIndex = -1, a._index++)),
      d.previous = e
  }
  function x(e, t) {
    let n = t || {}
    return n.type = e, n.start = g(), d.events.push([`enter`, n, d]), l.push(n), n
  }
  function C(e) {
    let t = l.pop()
    return t.end = g(), d.events.push([`exit`, t, d]), t
  }
  function w(e, t) {
    D(e, t.from)
  }
  function T(e, t) {
    t.restore()
  }
  function E(e, t) {
    return n
    function n(n, r, i) {
      let a, o, s, c
      return Array.isArray(n) ? f(n) : `tokenize` in n ? f([n]) : l(n)
      function l(e) {
        return t
        function t(t) {
          let n = t !== null && e[t], r = t !== null && e.null
          return f([...Array.isArray(n) ? n : n ? [n] : [], ...Array.isArray(r) ? r : r ? [r] : []])(t)
        }
      }
      function f(e) {
        return a = e, o = 0, e.length === 0 ? i : p(e[o])
      }
      function p(e) {
        return n
        function n(n) {
          return c = O(),
            s = e,
            e.partial || (d.currentConstruct = e),
            e.name && d.parser.constructs.disable.null.includes(e.name) ? h(n) : e.tokenize.call(t ? Object.assign(Object.create(d), t) : d, u, m, h)(n)
        }
      }
      function m(t) {
        return e(s, c), r
      }
      function h(e) {
        return c.restore(), ++o < a.length ? p(a[o]) : i
      }
    }
  }
  function D(e, t) {
    e.resolveAll && !s.includes(e) && s.push(e),
      e.resolve && r(d.events, t, d.events.length - t, e.resolve(d.events.slice(t), d)),
      e.resolveTo && (d.events = e.resolveTo(d.events, d))
  }
  function O() {
    let e = g(), t = d.previous, n = d.currentConstruct, r = d.events.length, i = Array.from(l)
    return { from: r, restore: o }
    function o() {
      a = e, d.previous = t, d.currentConstruct = n, d.events.length = r, l = i, k()
    }
  }
  function k() {
    a.line in o && a.column < 2 && (a.column = o[a.line], a.offset += o[a.line] - 1)
  }
}
function Gt(e, t) {
  let n = t.start._index, r = t.start._bufferIndex, i = t.end._index, a = t.end._bufferIndex, o
  if (n === i) o = [e[n].slice(r, a)]
  else {
    if (o = e.slice(n, i), r > -1) {
      let e = o[0]
      typeof e == `string` ? o[0] = e.slice(r) : o.shift()
    }
    a > 0 && o.push(e[i].slice(0, a))
  }
  return o
}
function Kt(e, t) {
  let n = -1, r = [], i
  for (; ++n < e.length;) {
    let a = e[n], o
    if (typeof a == `string`) o = a
    else {switch (a) {
        case -5:
          o = `\r`
          break
        case -4:
          o = `
`
          break
        case -3:
          o = `\r
`
          break
        case -2:
          o = t ? ` ` : `	`
          break
        case -1:
          if (!t && i) continue
          o = ` `
          break
        default:
          o = String.fromCharCode(a)
      }}
    i = a === -2, r.push(o)
  }
  return r.join(``)
}
function qt(e) {
  let t = { constructs: o([Pt, ...(e || {}).extensions || []]), content: n(I), defined: [], document: n(B), flow: n(Et), lazy: {}, string: n(kt), text: n(At) }
  return t
  function n(e) {
    return n
    function n(n) {
      return Wt(t, e, n)
    }
  }
}
function Jt(e) {
  for (; !we(e););
  return e
}
var Yt = /[\0\t\n\r]/g
function Xt() {
  let e = 1, t = ``, n = !0, r
  return i
  function i(i, a, o) {
    i = t + (typeof i == `string` ? i.toString() : new TextDecoder(a || void 0).decode(i))
    let s = [], c = 0
    for (t = ``, n &&= (i.charCodeAt(0) === 65279 && c++, void 0); c < i.length;) {
      Yt.lastIndex = c
      let n = Yt.exec(i), a = n && n.index !== void 0 ? n.index : i.length, o = i.charCodeAt(a)
      if (!n) {
        t = i.slice(c)
        break
      }
      if (o === 10 && c === a && r) s.push(-3), r = void 0
      else {switch (r &&= (s.push(-5), void 0), c < a && (s.push(i.slice(c, a)), e += a - c), o) {
          case 0:
            s.push(65533), e++
            break
          case 9: {
            let t = Math.ceil(e / 4) * 4
            for (s.push(-2); e++ < t;) s.push(-1)
            break
          }
          case 10:
            s.push(-4), e = 1
            break
          default:
            r = !0, e = 1
        }}
      c = a + 1
    }
    return o && (r && s.push(-5), t && s.push(t), s.push(null)), s
  }
}
var Zt = e({ micromark: () => Qt })
function Qt(e, t, n) {
  return typeof t != `string` && (n = t, t = void 0), N(n)(Jt(qt(n).document().write(Xt()(e, t, !0))))
}
export { Zt as t }
