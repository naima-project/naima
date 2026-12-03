var e = class extends Error {}
function t(t) {
  let n = 0,
    r = () => {
      for (; n < t.length && /\s/.test(t[n]);) n++
    },
    i = (i) => {
      if (r(), !t.startsWith(i, n)) throw new e(`expected ${i} at ${n}`)
      n += i.length
    },
    a = () => {
      r()
      let i = n
      for (; n < t.length && /[0-9]/.test(t[n]);) n++
      if (i === n) throw new e(`expected a number at ${n}`)
      return Number(t.slice(i, n))
    },
    o = () => {
      if (r(), t[n] === `"`) {
        n++
        let r = ``
        for (; n < t.length && t[n] !== `"`;) t[n] === `\\` && n + 1 < t.length && n++, r += t[n++]
        if (t[n] !== `"`) throw new e(`an unterminated label`)
        return n++, r
      }
      let i = n, a = 0
      for (; n < t.length && (a !== 0 || t[n] !== `,`);) t[n] === `(` && a++, t[n] === `)` && a--, n++
      return t.slice(i, n).trim()
    }
  i(`des`), i(`(`)
  let s = a()
  i(`,`)
  let c = a()
  i(`,`)
  let l = a()
  i(`)`)
  let u = []
  for (let e = 0; e < c; e++) {
    i(`(`)
    let e = a()
    i(`,`)
    let t = o()
    i(`,`)
    let n = a()
    i(`)`), u.push({ from: e, label: t, to: n })
  }
  return { initial: s, states: l, edges: u }
}
function n(e) {
  let t = [], n = new Set(), r = new Set([e.initial]), i = e.initial
  for (;;) {
    let a = e.edges.find((e) => e.from === i && !n.has(e))
    if (!a) return { steps: t, loops: !1 }
    if (n.add(a), t.push(a), r.has(a.to)) return { steps: t, loops: !0 }
    r.add(a.to), i = a.to
  }
}
function r(e) {
  if (e === `tau`) return `an internal step`
  let t = /^([A-Za-z_][A-Za-z0-9_']*)(?:\((.*)\))?$/s.exec(e.trim())
  if (!t) return e
  let n = t[1].replace(/^c_/, ``).replace(/_+$/, ``).replace(/_/g, ` `)
  return t[2] === void 0 ? n : `${n} (${t[2].replace(/\bi_/g, ``).replace(/_/g, ` `)})`
}
var i = (e) => e.trim().replace(/\(.*$/s, ``).replace(/^c_/, ``).replace(/_+$/, ``)
export { i as n, n as t, r, t as i }
