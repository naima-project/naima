var e = (e, t, n) => `${e}#role=${t}&src=${encodeURIComponent(n)}`
function t(e, t) {
  let n = (n) => {
    if (n.source !== e.contentWindow) return
    let r = n.data
    r && r.naima === `study` && t(r)
  }
  return addEventListener(`message`, n), () => removeEventListener(`message`, n)
}
var n = (e, t) => {
    e.contentWindow?.postMessage({ naima: `study`, ...t }, `*`)
  },
  r = class {
    #e
    #t
    #n = new Map()
    #r
    #i = 1
    constructor(e) {
      this.#e = e
      let n = () => {}, r = (e) => {}
      this.#t = new Promise((e, t) => {
        n = e, r = t
      }),
        this.#r = t(e, (e) => {
          if (e.t === `ready`) n()
          else if (e.t === `error` && e.id === void 0) r(Error(String(e.why)))
          else if (e.id !== void 0) {
            let t = this.#n.get(e.id)
            this.#n.delete(e.id), e.t === `error` ? t?.reject(Error(String(e.why))) : t?.resolve(e)
          }
        })
    }
    async #a(e) {
      await this.#t
      let t = this.#i++
      return new Promise((r, i) => {
        this.#n.set(t, { resolve: r, reject: i }), n(this.#e, { ...e, id: t })
      })
    }
    async init(e, t) {
      return (await this.#a({ t: `init`, config: e, state: t })).memory
    }
    async fold(e, t, n) {
      let r = await this.#a({ t: `fold`, memory: e, entries: t, keep: n })
      return { memory: r.memory, copies: r.copies ?? [] }
    }
    close() {
      this.#r()
      for (let e of this.#n.values()) e.reject(Error(`the study was closed`))
      this.#n.clear()
    }
  }
function i() {
  let e = {}, t = getComputedStyle(document.documentElement)
  for (let n of Array.from(document.styleSheets)) {
    let r
    try {
      r = n.cssRules
    } catch {
      continue
    }
    for (let n of Array.from(r)) {
      if (n instanceof CSSStyleRule) { for (let r of Array.from(n.style)) r.startsWith(`--`) && !(r in e) && (e[r] = t.getPropertyValue(r).trim()) }
    }
  }
  return e
}
function a(t, n) {
  let i = document.createElement(`iframe`)
  i.hidden = !0, i.title = `the study's observer`, i.setAttribute(`sandbox`, `allow-scripts`), i.src = e(t, `observer`, n), document.body.append(i)
  let a = new r(i), o = a.close.bind(a)
  return a.close = () => {
    o(), i.remove()
  },
    a
}
var o = class {
    #e
    #t
    #n
    #r = new Map()
    #i
    #a = 1
    constructor(e, n, r) {
      this.#i = r
      let i = document.createElement(`iframe`)
      i.hidden = !0,
        i.title = `the model's explorer`,
        i.setAttribute(`sandbox`, `allow-scripts`),
        i.src = `${e}#role=explore&src=${encodeURIComponent(n)}`,
        document.body.append(i),
        this.#e = i
      let a = () => {}, o = (e) => {}
      this.#t = new Promise((e, t) => {
        a = e, o = t
      }),
        this.#n = t(i, (e) => {
          if (e.t === `ready`) a()
          else if (e.t === `error` && e.id === void 0) o(Error(String(e.why)))
          else if (e.id !== void 0) {
            let t = this.#r.get(e.id)
            this.#r.delete(e.id), e.t === `error` ? t?.reject(Error(String(e.why))) : t?.resolve(e.space)
          }
        })
    }
    async explore(e, t) {
      await this.#t
      let r = this.#a++, i = t ? t.space.keys?.[t.index] : void 0
      if (t && i === void 0) throw Error(`that state was not explored by this model's code`)
      return new Promise((t, a) => {
        this.#r.set(r, { resolve: t, reject: a }), n(this.#e, { t: `explore`, id: r, bound: e, sizes: this.#i, from: i ?? null })
      })
    }
    stop() {}
    close() {
      this.#n()
      for (let e of this.#r.values()) e.reject(Error(`the study was closed`))
      this.#r.clear(), this.#e.remove()
    }
  },
  s = [
    `memory`,
    `naima_abi`,
    `naima_alloc`,
    `naima_free`,
    `naima_out_ptr`,
    `naima_out_len`,
    `naima_describe`,
    `naima_init`,
    `naima_step`,
    `naima_state`,
    `naima_candidates`,
  ],
  c = class e {
    description
    #e
    #t = new TextEncoder()
    #n = new TextDecoder()
    constructor(e) {
      this.#e = e, this.description = JSON.parse(this.#i(() => e.naima_describe()))
    }
    static async load(t) {
      let n = await WebAssembly.compile(t), r = WebAssembly.Module.imports(n)
      if (r.length > 0) throw Error(`a stepper imports nothing; this one imports ${r.map((e) => `${e.module}.${e.name}`).join(`, `)}`)
      let i = (await WebAssembly.instantiate(n, {})).exports, a = s.filter((e) => !(e in i))
      if (a.length > 0) throw Error(`the stepper lacks ${a.join(`, `)}`)
      if (i.naima_abi() !== 1) throw Error(`the stepper's interface is version ${i.naima_abi()}; this Naima reads version 1`)
      return new e(i)
    }
    init(e) {
      return JSON.parse(this.#a(JSON.stringify(e), (e, t) => this.#e.naima_init(e, t)))
    }
    step(e, t = !1) {
      return JSON.parse(this.#a(e, (e, n) => this.#e.naima_step(e, n, +!!t)))
    }
    state() {
      return JSON.parse(this.#i(() => this.#e.naima_state()))
    }
    candidates() {
      return JSON.parse(this.#i(() => this.#e.naima_candidates()))
    }
    get saves() {
      return this.#e.naima_save !== void 0 && this.#e.naima_load !== void 0 && this.#e.naima_drop !== void 0
    }
    save() {
      return this.#e.naima_save?.() ?? 0
    }
    restore(e) {
      return (this.#e.naima_load?.(e) ?? 0) === 1
    }
    forget(e) {
      this.#e.naima_drop?.(e)
    }
    #r() {
      return this.#n.decode(new Uint8Array(this.#e.memory.buffer, this.#e.naima_out_ptr(), this.#e.naima_out_len()))
    }
    #i(e) {
      return e(), this.#r()
    }
    #a(e, t) {
      let n = this.#t.encode(e), r = n.length, i = this.#e.naima_alloc(r)
      new Uint8Array(this.#e.memory.buffer, i, r).set(n)
      try {
        return t(i, r), this.#r()
      } finally {
        this.#e.naima_free(i, r)
      }
    }
  }
function l(e) {
  let t = e.indexOf(`(`)
  if (t < 0) return { action: e.trim(), args: [] }
  let n = e.slice(t + 1, e.lastIndexOf(`)`)), r = [], i = 0, a = 0
  for (let e = 0; e < n.length; e++) {
    let t = n[e]
    t === `(` || t === `[` || t === `{` ? i++ : t === `)` || t === `]` || t === `}` ? i-- : t === `,` && i === 0 && (r.push(n.slice(a, e).trim()), a = e + 1)
  }
  return n.trim() !== `` && r.push(n.slice(a).trim()), { action: e.slice(0, t).trim(), args: r }
}
function u(e) {
  return e === `true` ? !0 : e === `false` ? !1 : /^-?\d+$/.test(e) ? Number(e) : e
}
export { a as s, c as t, e as a, i as l, l as r, n as c, o as i, t as o, u as n }
