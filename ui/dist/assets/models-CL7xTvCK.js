import { at as t, bt as n, St as e, xt as r } from "./runtime-Bi5JbOE1.js"
import { r as i, t as a } from "./lts-CBfN2o2D.js"
import { n as o, r as s, t as c } from "./study-NuPfzi8t.js"
import { i as l, n as u, r as d, s as f, t as p } from "./stepper-C78DITLX.js"
var m = /^%@say\s+([A-Za-z_][\w']*)\s*(?:\(([^)]*(?:\([^)]*\)[^)]*)*)\))?\s*:\s*"((?:[^"\\]|\\.)*)"\s*\|\s*"((?:[^"\\]|\\.)*)"\s*$/,
  h = /^[a-z_][\w']*$/,
  g = /^(true|false|-?\d+|[A-Z][\w']*|[a-z_][\w']*\(.*\))$/
function _(e) {
  let t = [], n = []
  for (let r of e) {
    let e = m.exec(r.text.trim())
    if (!e) {
      n.push({ ...r, why: `not in the form %@say action(args): "phrase" | "explanation"` })
      continue
    }
    let [, i, a, o, s] = e, c = null, l = ``
    if (
      a !== void 0 &&
      (c = d(`x(${a})`).args.map((e) =>
        h.test(e) && e !== `true` && e !== `false` ? { var: e } : (g.test(e) || (l = `${e} is neither a variable nor a value`), { value: e })
      )), l
    ) {
      n.push({ ...r, why: l })
      continue
    }
    let u = (e) => e.replace(/\\(.)/g, `$1`)
    t.push({ action: i, args: c, phrase: u(o), text: u(s), file: r.file, line: r.line })
  }
  return { says: t, problems: n }
}
function v(e, t, n = []) {
  let r = [...t.inputs, ...t.outputs, ...t.environment], i = [], a = []
  for (let t of e) {
    let e = { file: t.file, line: t.line, text: `%@say ${t.action}` },
      o = r.find((e) => e.action === t.action) ??
        n.filter((e) => e.action === t.action).map((e) => ({ action: e.action, args: Array.from({ length: e.args }, () => ``) }))[0]
    if (!o) {
      a.push({ ...e, why: `the model has no action ${t.action}` })
      continue
    }
    if (t.args !== null && t.args.length !== o.args.length) {
      a.push({ ...e, why: `${t.action} takes ${o.args.length} arguments, not ${t.args.length}` })
      continue
    }
    let s = new Set((t.args ?? []).flatMap((e) => e.var === void 0 ? [] : [e.var])),
      c = [...`${t.phrase} ${t.text}`.matchAll(/\{(\w+)\}/g)].map((e) => e[1]).filter((e) => !s.has(e))
    c.length > 0 ? a.push({ ...e, why: `{${c[0]}} is not an argument of the line` }) : i.push(t)
  }
  return { says: i, problems: a }
}
function y(e, t) {
  let { action: n, args: r } = d(t)
  for (let t of e) {
    if (t.action !== n || t.args !== null && t.args.length !== r.length) continue
    let e = {}, i = !0
    if (
      t.args !== null && t.args.forEach((t, n) => {
        t.var === void 0 ? t.value !== r[n] && (i = !1) : e[t.var] = r[n]
      }), !i
    ) continue
    let a = (t) => t.replace(/\{(\w+)\}/g, (t, n) => e[n] ?? t),
      o = [...new Set([...`${t.phrase} ${t.text}`.matchAll(/\{(\w+)\}/g)].map((e) => e[1]))].filter((t) => t in e),
      s = t.args?.find((e) => e.var !== void 0)?.var,
      c = (o.length ? o : s ? [s] : []).map((t) => e[t])
    return { phrase: a(t.phrase), text: a(t.text), named: c }
  }
  return null
}
var b = `the app's registry of transitions`
function x(e) {
  return Object.entries(e).map(([e, t], n) => ({ action: e, args: null, phrase: t, text: `In the app: ${t}.`, file: b, line: n + 1 }))
}
var S = 16,
  C = class {
    stepper
    config
    says
    machine
    branches = []
    shown = 0
    state = {}
    allowed = []
    memory = void 0
    current = !1
    problem = null
    #e
    #t
    #n = new Map()
    #r = new Map()
    #i = new WeakMap()
    #a = {}
    #o = void 0
    #s = 1
    #c = !1
    #l
    constructor(e, t) {
      this.#l = t.changed ?? (() => {}), this.stepper = e, this.config = t.config, this.says = t.says, this.#e = t.observer
      let n = e.init(t.config)
      if (!n.ok) throw Error(n.why)
      this.#t = e.save(),
        this.branches = [{ id: 0, entries: [], real: 0 }],
        this.machine = t.machine({
          ask: () => queueMicrotask(() => void this.#u()),
          show: () => this.#d(),
          reload: () => t.workbench?.reload(),
          replay: () => t.workbench?.replay(),
        }),
        this.#c = !0,
        this.#_()
    }
    get branch() {
      return this.branches[this.shown]
    }
    get position() {
      return this.machine.view.c
    }
    get length() {
      return this.machine.view.n
    }
    get real() {
      return this.machine.view.r
    }
    get last() {
      let e = this.branch.entries[this.position - 1]
      return e ? { input: this.act(e.input), outputs: e.outputs.map((e) => this.act(e)), real: e.real } : null
    }
    act(e) {
      let { action: t, args: n } = d(e), r = y(this.says, e)
      return { label: e, action: t, args: n.map(u), phrase: r?.phrase ?? null, text: r?.text ?? null, named: r?.named ?? [] }
    }
    stateAt(e) {
      return this.#h(e === 0 ? this.#t : this.branch.entries[e - 1].h)
    }
    stateOn(e, t) {
      let n = this.branches[e]
      return this.#h(t === 0 || !n ? this.#t : n.entries[t - 1].h)
    }
    keyOn(e, t) {
      let n = this.branches[e], r = t === 0 || !n ? this.#t : n.entries[t - 1].h, i = this.#r.get(r)
      return i === void 0 && (i = JSON.stringify(this.#h(r)), this.#r.set(r, i)), i
    }
    goToEntry(e, t) {
      return e !== this.shown && !this.switchTo(e) ? !1 : (this.goTo(t), !0)
    }
    can(e) {
      this.#g(this.position)
      let t = this.stepper.step(e, !0)
      return t.ok ? { ok: !0, outputs: t.outputs } : { ok: !1, why: t.why }
    }
    fire(e) {
      this.#g(this.position)
      let t = this.stepper.step(e, !0)
      if (!t.ok) return this.#p(t.why)
      if (!this.machine.allowed({ type: `fire` })) return this.#p(`the path cannot take a step now`)
      let n = this.stepper.step(e)
      if (!n.ok) return this.#p(n.why)
      let r = { input: e.trim(), outputs: n.outputs, real: !1, h: this.stepper.save() }, i = this.position, a = this.branch
      return i === a.entries.length
        ? this.#m(this.shown, { ...a, entries: [...a.entries, r] })
        : (this.branches = [...this.branches, { id: this.#s++, entries: [...a.entries.slice(0, i), r], real: Math.min(a.real, i) }],
          this.shown = this.branches.length - 1),
        this.machine.fire(),
        this.problem = null,
        this.#_(),
        { ok: !0, outputs: n.outputs }
    }
    back() {
      return this.#f(this.machine.back())
    }
    forward() {
      return this.#f(this.machine.forward())
    }
    goTo(e) {
      for (; this.position > e && this.machine.back(););
      for (; this.position < e && this.machine.forward(););
      this.#_()
    }
    undo() {
      if (!this.machine.undo()) return !1
      let e = this.branch
      return this.#m(this.shown, { ...e, entries: e.entries.slice(0, -1) }), this.#_(), !0
    }
    switchTo(e) {
      let t = this.branches[e]
      return !t || !this.machine.switch_(e, t.entries.length, t.real, t.entries.length) ? !1 : (this.shown = e, this.#_(), !0)
    }
    beginAgain() {
      this.branches = [...this.branches, { id: this.#s++, entries: [], real: 0 }], this.shown = this.branches.length - 1, this.machine.open(0, 0, 0), this.#_()
    }
    removeRoad(e) {
      if (!this.branches[e] || e === 0) return !1
      if (e === this.shown) {
        let e = this.branches[0]
        if (!this.machine.removeShown(e.entries.length, e.real)) return !1
        this.shown = 0
      } else {
        if (!this.machine.remove(e)) return !1
        e < this.shown && this.shown--
      }
      return this.branches = this.branches.filter((t, n) => n !== e), this.#_(), !0
    }
    load(e) {
      let t = T(e),
        n = new Set([...this.stepper.description.inputs, ...this.stepper.description.environment].map((e) => e.action)),
        r = new Set(this.stepper.description.outputs.map((e) => e.action)),
        i = [],
        a = [],
        o = 0,
        s = !0
      this.stepper.restore(this.#t)
      let c = null
      for (let e of t) {
        let { action: t } = d(e.label)
        if (r.has(t)) {
          if (a.length > 0 && w(a[0]) === w(e.label)) a = a.slice(1)
          else {
            c = { line: e.line, label: e.label, why: a.length > 0 ? `the model's next step is ${a[0]}` : `the model took no such step here` }
            break
          }
          continue
        }
        if (!n.has(t)) {
          c = { line: e.line, label: e.label, why: `the model has no action ${t}` }
          break
        }
        if (a.length > 0) {
          c = { line: e.line, label: e.label, why: `the model still had its own steps to take first: ${a[0]}` }
          break
        }
        let l = this.stepper.step(e.label)
        if (!l.ok) {
          c = { line: e.line, label: e.label, why: l.why }
          break
        }
        let u = e.real ?? !1
        u && s ? o++ : s = !1,
          a = e.outputs === null ? [] : [...l.outputs],
          i.push({ input: e.label.trim(), outputs: l.outputs, real: u, h: this.stepper.save() })
      }
      let l = this.branches.findIndex((e) =>
        e.real === o && e.entries.length === i.length && e.entries.every((e, t) =>
          e.input === i[t].input && e.outputs.join(`
`) === i[t].outputs.join(`
`)
        )
      )
      return l >= 0
        ? (this.shown = l, this.machine.switch_(l, i.length, o, i.length))
        : this.branches.length === 0
        ? (this.branches = [{ id: this.#s++, entries: i, real: o }], this.shown = 0, this.machine.only(i.length, o, i.length))
        : (this.branches = [...this.branches, { id: this.#s++, entries: i, real: o }],
          this.shown = this.branches.length - 1,
          this.machine.open(i.length, o, i.length)),
        this.#_(),
        { loaded: i.length, refused: c }
    }
    restart(e, t) {
      let n = this.pathText()
      this.stepper = e, this.says = t
      let r = e.init(this.config)
      if (!r.ok) throw Error(r.why)
      return this.#t = e.save(), this.#n = new Map(), this.#r = new Map(), this.#i = new WeakMap(), this.#a = {}, this.branches = [], this.load(n)
    }
    pathTo(e, t) {
      let n = (this.branches[e]?.entries ?? []).slice(0, t).map((e) => ({ input: e.input, outputs: e.outputs, real: e.real }))
      return JSON.stringify({ config: this.config, entries: n })
    }
    pathText() {
      let e = this.branch
      return JSON.stringify({ config: this.config, entries: e.entries.map((e) => ({ input: e.input, outputs: e.outputs, real: e.real })) }, null, 1)
    }
    async #u() {
      if (!this.#c) return
      let e = this.position, t = this.branch
      if (!this.#e) this.#o = void 0, this.machine.memory()
      else {
        try {
          let n = e
          for (; n > 0 && !this.#i.has(t.entries[n - 1]);) n--
          let r = n === 0 ? this.#i.get(this.#a) : this.#i.get(t.entries[n - 1])
          n === 0 && r === void 0 && (r = await this.#e.init(this.config, this.#h(this.#t)), this.#i.set(this.#a, r))
          let i = [], a = []
          for (let r = n; r < e; r++) {
            let e = t.entries[r]
            i.push({
              input: this.act(e.input),
              outputs: e.outputs.map((e) => this.act(e)),
              before: this.#h(r === 0 ? this.#t : t.entries[r - 1].h),
              after: this.#h(e.h),
              real: e.real,
            }), (r + 1) % S === 0 && a.push(r - n)
          }
          let o = i.length === 0 ? { memory: r, copies: [] } : await this.#e.fold(r, i, a)
          for (let e of o.copies) this.#i.set(t.entries[n + e.at], e.memory)
          e > 0 && this.#i.set(t.entries[e - 1], o.memory), this.#o = o.memory
        } catch (e) {
          this.problem = `the observer failed: ${e instanceof Error ? e.message : String(e)}`, this.#o = void 0, this.#l()
        }
        this.machine.memory()
      }
    }
    #d() {
      this.memory = this.#o, this.current = !0, this.#l()
    }
    #f(e) {
      return e && this.#_(), e
    }
    #p(e) {
      return this.problem = e, this.#l(), { ok: !1, why: e }
    }
    #m(e, t) {
      this.branches = this.branches.map((n, r) => r === e ? t : n)
    }
    #h(e) {
      let t = this.#n.get(e)
      return t || (this.stepper.restore(e), t = this.stepper.state(), this.#n.set(e, t)), t
    }
    #g(e) {
      this.stepper.restore(e === 0 ? this.#t : this.branch.entries[e - 1].h)
    }
    #_() {
      this.current = !1
      let e = this.position
      this.state = this.stateAt(e), this.#g(e)
      let t = []
      for (let e of this.stepper.candidates()) {
        let n = this.stepper.step(e, !0)
        n.ok && t.push({ ...this.act(e), outputs: n.outputs.map((e) => this.act(e)) })
      }
      this.allowed = t, this.#l()
    }
  },
  w = (e) => e.replace(/\s+/g, ``)
function T(e) {
  let t = e.trim()
  if (t.startsWith(`{`)) {
    let e = JSON.parse(t), n = []
    return e.entries.forEach((e, t) => {
      n.push({ line: t + 1, label: e.input, real: e.real ?? !1, outputs: e.outputs ?? null })
      for (let r of e.outputs ?? []) n.push({ line: t + 1, label: r, outputs: null })
    }),
      n
  }
  return t.split(/\r?\n/).map((e, t) => ({ line: t + 1, label: e.trim(), outputs: [] })).filter((e) => e.label !== `` && !e.label.startsWith(`%`))
}
function E(e) {
  let t,
    n = (t) => {
      for (let n of t) n.type === `ask` ? e.ask() : n.type === `show` ? e.show() : n.type === `reload` ? e.reload?.() : e.replay?.()
    },
    r = (e) => {
      let r = s(t, e)
      return r !== null && (t = r.state, n(r.actions), !0)
    },
    i = o({})
  return t = i.state, n(i.actions), {
    get view() {
      return t
    },
    allowed: (e) => c(t, e),
    fire: () => r({ type: `fire` }),
    back: () => r({ type: `back` }),
    forward: () => r({ type: `forward` }),
    undo: () => r({ type: `undo` }),
    switch_: (e, t, n, i) => r({ type: `switch_`, i: e, m: t, k: n, p: i }),
    open: (e, t, n) => r({ type: `open`, m: e, k: t, p: n }),
    only: (e, t, n) => r({ type: `only`, m: e, k: t, p: n }),
    remove: (e) => r({ type: `remove`, i: e }),
    removeShown: (e, t) => r({ type: `removeshown`, m: e, k: t }),
    memory: () => r({ type: `memory` }),
    edit: () => r({ type: `edit` }),
    revert: () => r({ type: `revert` }),
    save: () => r({ type: `save` }),
    saved: (e) => r({ type: `saved`, ok: e }),
    check: () => r({ type: `check` }),
    generate: () => r({ type: `generate` }),
    run: () => r({ type: `run` }),
    build: () => r({ type: `build` }),
    stop: () => r({ type: `stop` }),
    done: (e) => r({ type: `done`, o: e }),
  }
}
var D = `model-check result:`, O = 700, k = (e) => e instanceof Error ? e.message : String(e)
function A(e) {
  let t = e.map((e) => e.replace(/\x1b\[[0-9;]*m/g, ``).trim()).filter(Boolean),
    n = [...t].reverse().find((e) => /^(naima|error|naima-codegen)\b.*:|not found|refused|No such file/i.test(e)) ?? t.at(-1)
  if (!n) return null
  let r = n.replace(/^naima:\s*/, ``).replace(/\.$/, ``)
  return r.length > 300 ? `${r.slice(0, 299)}…` : r
}
var j = class {
    files
    file = null
    text = ``
    saved = ``
    properties
    verdicts = new Map()
    job = null
    problem = null
    counterexample = null
    #e
    #t
    #n
    #r
    #i
    #a = null
    constructor(e) {
      this.#e = e.call,
        this.#t = e.id,
        this.#n = e.machine,
        this.files = e.files,
        this.properties = e.properties,
        this.#r = e.changed ?? (() => {}),
        this.#i = e.poll ?? O
    }
    get dirty() {
      return this.#n.view.dirty
    }
    get saving() {
      return this.#n.view.saving
    }
    get busy() {
      return this.#n.view.job !== `NOJOB`
    }
    get canStart() {
      return this.busy
        ? { ok: !1, why: `Another job is running: wait for it or stop it` }
        : this.saving
        ? { ok: !1, why: `The file is being saved` }
        : this.dirty
        ? { ok: !1, why: `Save or revert your changes first: a job works on the files as saved` }
        : { ok: !0 }
    }
    update(e, t) {
      this.files = e, this.properties = t, this.#r()
    }
    async open(e) {
      if (this.dirty || this.saving) return this.problem = `Save or revert ${this.file} before opening another file`, this.#r(), !1
      try {
        let t = await this.#e(`study-file`, { id: this.#t, file: e })
        this.file = e, this.text = t.text, this.saved = t.text, this.problem = null
      } catch (t) {
        this.problem = `${e} could not be opened: ${k(t)}`
      }
      return this.#r(), this.problem === null
    }
    edit(e) {
      return !this.saving &&
        (this.text = e, e !== this.saved && !this.dirty ? this.#n.edit() : e === this.saved && this.dirty && this.#n.revert(), this.#r(), !0)
    }
    revert() {
      this.#n.revert() && (this.text = this.saved, this.#r())
    }
    async save() {
      if (!this.file || !this.#n.save()) return !1
      this.#r()
      let e = this.text, t = !0
      try {
        await this.#e(`study-save`, { id: this.#t, file: this.file, text: e }), this.saved = e, this.problem = null
      } catch (e) {
        t = !1, this.problem = `${this.file} was not saved: ${k(e)}`
      }
      return this.#n.saved(t), this.#r(), t
    }
    async start(e, t) {
      if (!(e === `check` ? this.#n.check() : e === `generate` ? this.#n.generate() : e === `build` ? this.#n.build() : this.#n.run())) return !1
      if (
        this.job = { kind: e, ...t ? { property: t } : {}, run: null, lines: [], progress: null, state: `starting`, outcome: null, says: `` }, e === `check`
      ) { for (let e of t ? [t] : this.properties) this.verdicts.set(e, { verdict: `checking` }) }
      this.#r()
      try {
        let n = await this.#e(`study-job`, { id: this.#t, job: e, ...t ? { property: t } : {} })
        this.job = { ...this.job, run: n.run }, this.#r(), this.#o()
      } catch (e) {
        this.#c(`FAILED`, `It did not start: ${k(e)}`)
      }
      return !0
    }
    async stop() {
      let e = this.job?.run
      if (e && this.#n.stop()) {
        try {
          await this.#e(`study-stop`, { run: e })
        } catch (e) {
          this.problem = `The job could not be stopped: ${k(e)}`, this.#r()
        }
      }
    }
    close() {
      this.#a && clearTimeout(this.#a), this.#a = null
    }
    #o() {
      this.#a = setTimeout(() => void this.#s(), this.#i)
    }
    async #s() {
      let e = this.job
      if (!e?.run) return
      let t
      try {
        t = await this.#e(`run`, { name: e.run, tail: `400` })
      } catch (e) {
        this.#c(`FAILED`, `Its run could not be read: ${k(e)}`)
        return
      }
      if (this.job = { ...e, lines: t.tail ?? e.lines, progress: t.progress ?? null, state: t.state }, this.#r(), !t.over) return this.#o()
      let n = t.tail ?? []
      if (e.kind === `check`) {
        let e = [...n].reverse().find((e) => e.startsWith(D))
        if (!e) return this.#c(`FAILED`, t.state === `stopped` ? `Stopped.` : `The check ended without a verdict: ${A(n) ?? `it ended with ${t.state}`}.`)
        let r = JSON.parse(e.slice(19))
        for (let e of r.results) {
          let t = this.properties.find((t) => e.property === t || e.property.endsWith(`/${t}`)) ?? e.property
          this.verdicts.set(t, { verdict: e.verdict, ...e.path ? { path: e.path } : {}, ...e.output ? { output: e.output } : {} })
        }
        let i = r.results.find((e) => e.verdict === `violated` && e.path)
        this.counterexample = i?.path ? i.path.split(`/`).pop() : null
        let a = r.results.filter((e) => e.verdict === `violated`).length, o = r.results.filter((e) => e.verdict === `error` || e.verdict === `unknown`).length
        return a
          ? this.#c(`VIOLATED`, `${a} of ${r.results.length} properties are violated.${i ? ` Its counterexample is replayed now, step by step.` : ``}`)
          : o
          ? this.#c(`FAILED`, `${o} of ${r.results.length} properties could not be decided: their output says why.`)
          : this.#c(`DONE`, `All ${r.results.length} properties hold.`)
      }
      let r = t.state === `succeeded`,
        i = A(n),
        a = r
          ? e.kind === `generate`
            ? `The code is generated and the study built again; the tab reads it again now.`
            : e.kind === `build`
            ? `The app's card page is built; the card shows the app now.`
            : `The program ended normally.`
          : t.state === `stopped`
          ? `Stopped.`
          : `It ended with ${t.state}${t.exitCode == null ? `` : ` (exit code ${t.exitCode})`}${i ? `: ${i}` : ``}.`
      this.#c(r ? `DONE` : `FAILED`, a)
    }
    #c(e, t) {
      this.job &&= { ...this.job, outcome: e, says: t, state: this.job.state === `starting` ? `failed` : this.job.state }
      for (let [e, t] of this.verdicts) t.verdict === `checking` && this.verdicts.set(e, { verdict: `unknown` })
      this.#r(), this.#n.done(e), this.#r()
    }
  },
  M = (e) => JSON.stringify(e)
function N(e, t) {
  let n = new Map(e.states.map((e, t) => [M(e), t])),
    r = [...e.states],
    i = e.keys ? [...e.keys] : void 0,
    a = t.states.map((e, a) => {
      let o = M(e), s = n.get(o)
      return s === void 0 ? (n.set(o, r.length), r.push(e), i && t.keys && i.push(t.keys[a]), r.length - 1) : s
    }),
    o = new Set(e.edges.map((e) => `${e.from}>${e.label}>${e.to}`)),
    s = [...e.edges]
  for (let e of t.edges) {
    let t = { ...e, from: a[e.from], to: a[e.to] }, n = `${t.from}>${t.label}>${t.to}`
    o.has(n) || (o.add(n), s.push(t))
  }
  let c = new Set(e.edge),
    l = new Set(t.edge),
    u = new Set([...e.states.map((e, t) => t).filter((e) => !c.has(e)), ...a.filter((e, t) => !l.has(t))]),
    d = r.map((e, t) => t).filter((e) => !u.has(e))
  return { ...e, states: r, edges: s, edge: d, truncated: d.length > 0, ...i ? { keys: i } : {} }
}
function P(e, t) {
  let n = (e) => e.includes(`_`) ? e.slice(0, e.lastIndexOf(`_`)) : e, r = new Map()
  for (let t of e) r.set(n(t), (r.get(n(t)) ?? 0) + 1)
  let i = new Map()
  for (let a of e) {
    let e = n(a)
    ;/^s\d*$/.test(e) && !t.has(e) ? i.set(a, null) : i.set(a, e !== a && t.has(e) && r.get(e) === 1 ? e : a)
  }
  return i
}
var F = (e) => e.replace(/\s+/g, ``), I = (e) => typeof e == `string` ? u(e) : e
function L(e, t) {
  let n = new Map()
  for (let t of e.edges) {
    let e = n.get(t.from) ?? []
    e.push(t), n.set(t.from, e)
  }
  let r = (e) => {
      let t = e
      for (let e = 0; e < 1e3; e++) {
        let e = (n.get(t) ?? []).find((e) => e.kind === `output`)
        if (!e) break
        t = e.to
      }
      return t
    },
    i = r(e.initial),
    a = new Map([[i, []]]),
    o = [i],
    s = []
  for (let e = 0; e < o.length && s.length < t; e++) {
    let t = o[e], i = a.get(t)
    s.push({ state: t, road: i })
    for (let e of n.get(t) ?? []) {
      if (e.kind !== `input`) continue
      let t = r(e.to)
      a.has(t) || (a.set(t, [...i, e.label]), o.push(t))
    }
  }
  return s
}
var R = class {
    description
    space
    #e
    #t
    #n
    #r = []
    #i = new Map()
    #a = 1
    constructor(e, t, n = new Set()) {
      this.space = e, this.#e = new Map()
      for (let t of e.edges) {
        let e = this.#e.get(t.from) ?? []
        e.push(t), this.#e.set(t.from, e)
      }
      this.#t = new Set(e.edge), this.#n = P(e.params.map((e) => e.name), n)
      let r = (t) => {
        let n = new Map()
        for (let r of e.edges) {
          if (r.kind !== t) continue
          let { action: e, args: i } = d(r.label)
          n.has(e) || n.set(e, i.length)
        }
        return [...n].map(([e, t]) => ({ action: e, args: Array.from({ length: t }, () => ``) }))
      }
      this.description = {
        abi: 1,
        model: t,
        config: [],
        inputs: r(`input`),
        outputs: r(`output`),
        environment: [],
        state: e.params.flatMap((e) => {
          let t = this.#n.get(e.name)
          return t == null ? [] : [{ name: t, sort: e.sort }]
        }),
      }
    }
    get here() {
      return this.#r
    }
    get atEdge() {
      return this.#r.some((e) => this.#t.has(e))
    }
    #o(e) {
      let t = [], n = e
      for (let e = 0; e < 1e3; e++) {
        let e = (this.#e.get(n) ?? []).find((e) => e.kind === `output`)
        if (!e) break
        t.push(e.label), n = e.to
      }
      return { at: n, outputs: t }
    }
    init(e) {
      let t = this.#o(this.space.initial)
      return this.#r = [t.at], { ok: !0, outputs: t.outputs }
    }
    step(e, t = !1) {
      let n = F(e), r = new Set()
      for (let e of this.#r) for (let t of this.#e.get(e) ?? []) t.kind === `input` && F(t.label) === n && r.add(t.to)
      if (r.size === 0) {
        return {
          ok: !1,
          refused: !0,
          why: this.atEdge ? `the steps of this state are not explored yet: Explore from here explores them` : `the model does not allow ${e} here`,
        }
      }
      let i = [...r].map((e) => this.#o(e))
      return t || (this.#r = [...new Set(i.map((e) => e.at))].sort((e, t) => e - t)), { ok: !0, outputs: i[0].outputs }
    }
    state() {
      let e = {}, t = this.#r.map((e) => this.space.states[e])
      for (let n of this.space.params) {
        let r = this.#n.get(n.name)
        if (r == null) continue
        let i = [...new Set(t.map((e) => JSON.stringify(I(e[n.name]))))]
        e[r] = i.length === 1 ? I(t[0][n.name]) : i.map((e) => JSON.parse(e)).join(` or `)
      }
      return this.#r.length > 1 && (e[`one of the states`] = this.#r.map((e) => `s${e}`).join(`, `)), e
    }
    candidates() {
      let e = new Set()
      for (let t of this.#r) for (let n of this.#e.get(t) ?? []) n.kind === `input` && e.add(n.label)
      return [...e]
    }
    save() {
      let e = this.#a++
      return this.#i.set(e, this.#r), e
    }
    restore(e) {
      let t = this.#i.get(e)
      return t ? (this.#r = t, !0) : !1
    }
  },
  z = 2e4,
  B = class {
    space = null
    failure = null
    #e
    #t
    #n = { bound: z, from: null }
    #r = null
    #i = 0
    #a = null
    #o
    #s
    #c
    constructor(e, t) {
      this.#t = e, this.#c = t.first ?? 2e4, this.#o = t.loaded, this.#s = t.changed ?? (() => {})
      let n = a({})
      this.#e = n.state, this.#u(n.actions)
    }
    get view() {
      return this.#e
    }
    get bound() {
      return this.#n.bound
    }
    #l(e) {
      let t = i(this.#e, e)
      return t !== null && (this.#e = t.state, this.#u(t.actions), this.#s(), !0)
    }
    #u(e) {
      for (let t of e) {
        if (t.type === `cancel`) this.#r = null, this.#t.stop()
        else if (t.type === `load`) {
          let e = this.#a
          this.#a = null, e && (this.space = e, this.#o(e))
        } else this.#d()
      }
    }
    #d() {
      let e = this.#n, t = ++this.#i
      this.#r = { n: t, request: e }
      let n = e.from !== null && this.space ? { space: this.space, index: e.from } : null
      this.#t.explore(e.bound, n).then((e) => {
        this.#r?.n === t &&
          (this.#r = null,
            this.failure = null,
            this.#a = n && this.space ? N(this.space, e) : e,
            this.#l({ type: `done`, o: this.#a.truncated ? `CUT` : `WHOLE` }))
      }, (e) => {
        this.#r?.n === t && (this.#r = null, this.failure = e instanceof Error ? e.message : String(e), this.#l({ type: `done`, o: `BROKE` }))
      })
    }
    open() {
      return this.#n = { bound: this.#c, from: null }, this.#l({ type: `open` })
    }
    close() {
      let e = this.#l({ type: `close` })
      return this.#t.close(), e
    }
    saved(e) {
      return e && (this.#t.close(), this.#t = e), this.#n = { bound: this.#n.bound, from: null }, this.#l({ type: `saved` })
    }
    more() {
      let e = this.#n.bound < 2e4 ? z : this.#n.bound * 2
      return this.#n = { bound: e, from: null }, this.#l({ type: `further` })
    }
    fromHere(e) {
      return this.#n = { bound: this.#n.bound, from: e }, this.#l({ type: `further` })
    }
  },
  V = 700,
  H = class {
    #e
    #t
    #n
    #r = null
    #i = !1
    progress = null
    #a
    constructor(e, t, n = {}) {
      this.#e = e, this.#t = t, this.#n = n.poll ?? V, this.#a = n.changed ?? (() => {})
    }
    async explore(e, t) {
      let n = t ? t.space.states[t.index] : void 0, r = await this.#e(`study-explore`, { id: this.#t, bound: e, ...n ? { from: n } : {} })
      if (r.space) return U(r.space)
      let i = r.run
      for (this.#r = i;;) {
        if (await new Promise((e) => setTimeout(e, this.#n)), this.#i || this.#r !== i) throw Error(`the exploration was stopped`)
        let e = await this.#e(`run`, { name: i, tail: `20` }), t = e.progress
        if (
          this.progress = t?.done === void 0 ? `Exploring the model.` : `Exploring: ${t.done} states found${t.total ? `, at most ${t.total}` : ``}.`,
            this.#a(),
            !e.over
        ) continue
        this.#r = null, this.progress = null, this.#a()
        let n = await this.#e(`study-space`, { key: r.key })
        if (`pending` in n) {
          let t = (e.tail ?? []).filter((e) => e.trim()).slice(-3).join(` `)
          throw Error(
            e.state === `timed-out` || /budget/.test(e.state)
              ? `The model could not be explored within the time budget${t ? `: ${t}` : `.`}`
              : `The exploration ended with ${e.state}${t ? `: ${t}` : `.`}`,
          )
        }
        return U(n)
      }
    }
    stop() {
      let e = this.#r
      this.#r = null, this.progress = null, e && this.#e(`study-stop`, { run: e }).catch(() => {})
    }
    close() {
      this.#i = !0, this.stop()
    }
  }
function U(e) {
  if (`failed` in e) throw Error(e.failed)
  return e
}
function W(e, t, n, r) {
  let i = new Map(),
    a = new Map(),
    o = (e, t) => {
      let n = r(e, t), a = i.get(n)
      return a
        ? t < a.depth && (a.depth = t, a.at = { branch: e, k: t })
        : i.set(n, { key: n, n: i.size, depth: t, at: { branch: e, k: t }, road: !1, current: !1 }),
        n
    }
  e.forEach((e, t) => {
    let n = o(t, 0)
    e.entries.forEach((e, r) => {
      let i = o(t, r + 1), s = `${n}\u0000${e.input}\u0000${i}`
      a.has(s) || a.set(s, { id: s, from: n, to: i, label: e.input, road: !1 }), n = i
    })
  })
  let s = e[t]
  if (s) {
    let e = r(t, 0)
    i.get(e).road = !0,
      s.entries.forEach((n, o) => {
        let s = r(t, o + 1)
        i.get(s).road = !0
        let c = a.get(`${e}\u0000${n.input}\u0000${s}`)
        c && (c.road = !0), e = s
      })
    let o = i.get(r(t, n))
    o && (o.current = !0, o.at = { branch: t, k: n }),
      s.entries.forEach((e, n) => {
        let a = i.get(r(t, n + 1))
        a.road && !a.current && (a.at = { branch: t, k: n + 1 })
      })
  }
  return { states: [...i.values()], steps: [...a.values()] }
}
var G = [{
    name: `uml-state-machine`,
    title: `UML state machine diagram`,
    standard: `OMG UML 2.5.1, clause 14 (StateMachines)`,
    elements: [`state (rounded rectangle)`, `initial pseudostate (filled circle)`, `transition (open arrowhead)`, `transition label (trigger)`],
    widget: `Graph`,
  }, {
    name: `uml-sequence`,
    title: `UML sequence diagram`,
    standard: `OMG UML 2.5.1, clause 17.8 (Interactions, sequence diagrams)`,
    elements: [`lifeline (head and dashed line)`, `message (arrow, filled head for a call)`, `message label`, `execution order top to bottom`],
    widget: `Sequence`,
  }, {
    name: `uml-communication`,
    title: `UML communication diagram (collaboration diagram)`,
    standard: `OMG UML 2.5.1, clause 17.9 (Interactions, communication diagrams)`,
    elements: [`lifeline (rectangle)`, `link (line)`, `numbered message with arrow`],
    widget: null,
  }, {
    name: `uml-activity`,
    title: `UML activity diagram`,
    standard: `OMG UML 2.5.1, clause 15 (Activities)`,
    elements: [`action (rounded rectangle)`, `initial node`, `activity final node`, `decision and merge (diamond)`, `fork and join (bar)`, `control flow`],
    widget: null,
  }, {
    name: `uml-timing`,
    title: `UML timing diagram`,
    standard: `OMG UML 2.5.1, clause 17.10 (Interactions, timing diagrams)`,
    elements: [`lifeline`, `state or condition timeline`, `time ruler`],
    widget: null,
  }, {
    name: `bpmn-process`,
    title: `BPMN process diagram`,
    standard: `OMG BPMN 2.0.2, clause 10 (Process)`,
    elements: [`task (rounded rectangle)`, `start and end events (circles)`, `gateway (diamond)`, `sequence flow`, `pool and lane`],
    widget: null,
  }, {
    name: `directed-graph`,
    title: `Directed graph`,
    standard: `no standard notation: nodes and arrows, named so that it is not mistaken for one`,
    elements: [`node (circle)`, `edge (filled arrowhead)`],
    widget: `Graph`,
  }],
  K = (e) => G.find((t) => t.name === e)
function q(e) {
  let t = [], n = []
  for (let r of (e ?? ``).split(`;`).map((e) => e.trim()).filter(Boolean)) {
    let e = r.indexOf(`:`), i = (e < 0 ? r : r.slice(0, e)).trim(), a = K(i)
    a
      ? t.push({ diagram: a, maps: e < 0 ? `` : r.slice(e + 1).trim() })
      : n.push(`${i} is not a named diagram the widget set knows (${G.map((e) => e.name).join(`, `)})`)
  }
  return { diagrams: t, problems: n }
}
var J = 900, Y = 120
function X(e) {
  let t = e >>> 0
  return () => {
    t = t + 1831565813 >>> 0
    let e = t
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296
  }
}
var Z = (e) => e instanceof Error ? e.message : String(e),
  Q = 60,
  $ = class {
    #e = r(`idle`)
    #t = r([])
    #n = r(null)
    #r = r(null)
    #i = r(null)
    #a = r(null)
    #o = r(null)
    #s = r(0)
    #c = r(new Set())
    #l = r([])
    #u = r([])
    #d = r(null)
    #f = null
    #p = ``
    #m = []
    #h = -1
    #g = {}
    #_
    #v
    #y = null
    #b
    source
    constructor(e, t, n = {}) {
      this.#_ = e, this.#v = t, this.#b = n.exploreFrame ?? null, this.source = n.source ?? `all`
    }
    get view() {
      t(this.#s)
      let e = t(this.#r)?.session
      return {
        phase: t(this.#e),
        studies: t(this.#t),
        app: t(this.#n),
        opening: t(this.#i),
        openingSays: t(this.#a),
        problem: t(this.#o),
        open: t(this.#r),
        state: e?.state ?? null,
        allowed: e?.allowed ?? [],
        memory: e?.memory,
        current: e?.current ?? !1,
        position: e?.position ?? 0,
        length: e?.length ?? 0,
        real: e?.real ?? 0,
        last: e?.last ?? null,
        branches: e?.branches ?? [],
        shown: e?.shown ?? 0,
        failure: e?.problem ?? null,
        explored: this.#w(),
        pinned: t(this.#c),
        bookmarks: t(this.#l),
        runs: t(this.#u),
        playing: t(this.#d),
        canRevisit: { back: this.#h > 0, forward: this.#h >= 0 && this.#h < this.#m.length - 1 },
        diagrams: q(t(this.#r)?.info.diagrams),
        workbench: this.#S(),
        space: this.#x(),
        config: e ? e.stepper.description.config.map((t) => ({ name: t.name, says: t.says ?? t.name, value: e.config[t.name] ?? t.default })) : [],
      }
    }
    #x() {
      let e = t(this.#r), n = e?.spaces
      if (!e || !n) return null
      let r = e.session.stepper instanceof R ? e.session.stepper : null
      return {
        states: n.space?.states.length ?? 0,
        transitions: n.space?.edges.length ?? 0,
        truncated: n.space?.truncated ?? !1,
        bound: n.bound,
        exploring: n.view.running || n.view.want,
        progress: e.server?.progress ?? null,
        failure: n.failure,
        atEdge: r?.atEdge ?? !1,
        skipped: n.space?.skipped ?? [],
      }
    }
    exploreMore() {
      return t(this.#r)?.spaces?.more() ?? !1
    }
    exploreFromHere() {
      let e = t(this.#r), n = e?.session.stepper
      if (!e?.spaces || !(n instanceof R)) return !1
      let r = n.here.find((e) => n.space.edge.includes(e)) ?? n.here[0]
      return r !== void 0 && e.spaces.fromHere(r)
    }
    #S() {
      let e = t(this.#r)?.workbench
      return e
        ? {
          files: e.files,
          file: e.file,
          text: e.text,
          dirty: e.dirty,
          saving: e.saving,
          busy: e.busy,
          canStart: e.canStart,
          job: e.job,
          properties: e.properties,
          verdicts: new Map(e.verdicts),
          problem: e.problem,
          reloaded: t(this.#r)?.reloaded ?? null,
        }
        : null
    }
    #C = null
    #w() {
      let e = t(this.#r)?.session
      if (!e) return { states: [], steps: [] }
      if (this.#C?.tick === t(this.#s)) return this.#C.e
      let n = W(e.branches, e.shown, e.position, (t, n) => e.keyOn(t, n))
      this.#C = { tick: t(this.#s), e: n }
      let r = n.states.find((e) => e.current)?.key
      return r !== void 0 && this.#m[this.#h] !== r && (this.#m = [...this.#m.slice(0, this.#h + 1), r], this.#h = this.#m.length - 1), n
    }
    goToState(e) {
      let n = t(this.#r)?.session, r = this.#w().states.find((t) => t.key === e)
      return !n || !r ? !1 : n.goToEntry(r.at.branch, r.at.k)
    }
    revisit(e) {
      let t = this.#h + e, n = this.#m[t]
      return n !== void 0 && (this.#h = t, this.goToState(n))
    }
    pin(e) {
      let r = new Set(t(this.#c))
      r.has(e) ? r.delete(e) : r.add(e), n(this.#c, r), this.#T()
    }
    bookmark(e, r) {
      let i = t(this.#l).some((t) => t.key === e),
        a = this.#w().states.find((t) => t.key === e),
        o = a?.n ?? 0,
        s = a ? t(this.#r)?.session.pathTo(a.at.branch, a.at.k) : void 0,
        c = t(this.#r)?.session,
        l = a && a.at.k > 0 ? c?.branches[a.at.branch]?.entries[a.at.k - 1]?.input : void 0,
        u = l ? c?.act(l) : void 0,
        d = u ? u.phrase ?? u.action : `the start`
      n(this.#l, i ? t(this.#l).filter((t) => t.key !== e) : [...t(this.#l), { key: e, name: r ?? `s${o}, after ${d}`, ...s ? { path: s } : {} }]), this.#T()
    }
    goToBookmark(e) {
      if (this.#w().states.some((t) => t.key === e)) return this.goToState(e)
      let n = t(this.#l).find((t) => t.key === e)
      return !n?.path || !t(this.#r) ? !1 : (t(this.#r).session.load(n.path), !0)
    }
    playRandom(e = Math.floor(Math.random() * 1e6)) {
      let r = t(this.#r)?.session
      if (!r || t(this.#d)) return
      let i = X(e)
      n(this.#d, { kind: `random`, name: `seed ${e}`, steps: 0, seed: e }, !0),
        this.#f = setInterval(() => {
          let e = t(this.#d), a = r.allowed
          if (!e || a.length === 0 || e.steps >= Y) return this.stop()
          let o = a.some((e) => e.action !== `stop`) ? a.filter((e) => e.action !== `stop`) : a, s = o[Math.floor(i() * o.length)]
          r.fire(s.label), n(this.#d, { ...e, steps: e.steps + 1 }, !0)
        }, J)
    }
    replay(e, r) {
      let i = t(this.#r)?.session
      if (!i) return { loaded: 0, refused: { line: 0, label: ``, why: `no study is open` } }
      this.stop()
      let a = i.load(r)
      return i.goTo(0),
        n(this.#d, { kind: `replay`, name: e, steps: 0 }, !0),
        this.#f = setInterval(() => {
          let e = t(this.#d)
          if (!e || !i.forward()) return this.stop()
          n(this.#d, { ...e, steps: e.steps + 1 }, !0)
        }, J),
        a
    }
    stop() {
      this.#f && clearInterval(this.#f), this.#f = null
      let e = t(this.#d)
      n(this.#d, null)
      let r = t(this.#r)?.session
      e?.kind === `random` && e.seed !== void 0 && e.steps > 0 && r &&
        (n(this.#u, [{ seed: e.seed, steps: e.steps, path: r.pathText() }, ...t(this.#u)].slice(0, 20)), this.#T())
    }
    #T() {
      let e = t(this.#r)?.info.id
      if (e) {
        try {
          globalThis.localStorage?.setItem(
            `naima-study-marks:${e}`,
            JSON.stringify({ pinned: [...t(this.#c)], bookmarks: t(this.#l), runs: t(this.#u), playing: t(this.#d) }),
          )
        } catch {}
      }
    }
    #E(e) {
      try {
        let t = globalThis.localStorage?.getItem(`naima-study-marks:${e}`), r = t ? JSON.parse(t) : null
        n(this.#c, new Set(r?.pinned ?? [])), n(this.#l, r?.bookmarks ?? [])
      } catch {
        n(this.#c, new Set()), n(this.#l, []), n(this.#u, [])
      }
    }
    async list() {
      n(this.#e, `loading`)
      try {
        let e = await this.#_(`studies`, this.source === `ui` ? { source: `ui` } : {})
        n(this.#t, e.studies), n(this.#n, e.app ?? null), n(this.#e, `ready`), n(this.#o, null)
      } catch (e) {
        n(this.#e, `error`), n(this.#o, Z(e), !0)
      }
    }
    async open(e, r) {
      t(this.#r)?.info.id !== e && (this.#g = {}), n(this.#i, e, !0), n(this.#o, null)
      try {
        let t = await this.#_(`study`, { id: e })
        if (t.stepper === null) return await this.#D(t)
        let n = Uint8Array.from(atob(t.stepper), (e) => e.charCodeAt(0)), i = await p.load(n)
        this.#A(t, i, r, null)
      } catch (e) {
        n(this.#o, `the study did not open: ${Z(e)}`)
      } finally {
        n(this.#i, null), n(this.#a, null)
      }
    }
    async #D(r) {
      t(this.#r)?.spaces?.close()
      let i = null,
        a = r.stepping === `code` && r.frames.code ? this.#O(r.frames.host, r.frames.code, r.sizes ?? {}) : i = new H(this.#_, r.id, {
          changed: () => {
            t(this.#r)?.info.id !== r.id && n(this.#a, i?.progress ?? null, !0), e(this.#s)
          },
        }),
        o = new Set((r.state_notes ?? []).map((e) => e.name)),
        s = null,
        c = new Promise((e, t) => s = { resolve: e, reject: t }),
        l = null
      l = new B(a, {
        first: i ? 400 : z,
        loaded: (e) => {
          let n = new R(e, r.title, o)
          if (t(this.#r)?.spaces === l) return this.#k(n, e)
          this.#A(r, n, void 0, { spaces: l, server: i }), s?.resolve(), s = null
        },
        changed: () => {
          s && l?.failure && (s.reject(Error(l.failure)), s = null), e(this.#s)
        },
      }), l.open()
      try {
        await c
      } catch (e) {
        throw l.close(), e
      }
    }
    #O(e, t, n) {
      if (!this.#b) throw Error(`this page cannot frame a model's code`)
      return this.#b(e, t, n)
    }
    #k(r, i) {
      let a = t(this.#r)
      if (!a) return
      this.stop()
      let o = v(_(a.info.says_lines).says, r.description, a.info.declared_actions), s = a.session.restart(r, this.#N(o.says, r))
      this.#m = [], this.#h = -1, this.#C = null
      let c = i.truncated ? ` It is cut at ${i.states.length} states.` : ``
      n(this.#r, {
        ...a,
        reloaded: s.refused
          ? `The model was explored again. The path was replayed on it up to step ${s.loaded}; ${s.refused.label} (line ${s.refused.line}) is not possible any more: ${s.refused.why}.${c}`
          : s.loaded > 0
          ? `The model was explored again, and the path, ${s.loaded} steps, replayed on it.${c}`
          : null,
      }), e(this.#s)
    }
    #A(r, i, a, o) {
      let s = r.id
      {
        let c = _(r.says_lines), l = v(c.says, i.description, r.declared_actions)
        this.#y?.close(), this.#y = r.frames.observer ? this.#v(r.frames.host, r.frames.observer) : null
        let u = Object.fromEntries(i.description.config.map((e) => [e.name, e.default])),
          d = null,
          f = new C(i, {
            config: { ...u, ...r.config, ...a ?? {} },
            says: this.#N(l.says, i),
            observer: this.#y,
            machine: (e) => d = E(e),
            changed: () => e(this.#s),
            workbench: { reload: () => void this.#j(), replay: () => void this.#M() },
          })
        t(this.#r)?.workbench.close()
        let p = new j({ call: this.#_, id: s, machine: d, files: r.files ?? [], properties: r.properties ?? [], changed: () => e(this.#s) })
        this.#p = r.stepper ?? ``,
          n(this.#r, {
            info: { ...r, stepper: null },
            session: f,
            frames: r.frames,
            sayProblems: [...c.problems, ...l.problems.filter((e) => !(o?.spaces.space?.truncated && e.why.startsWith(`the model has no action`)))],
            saved: r.saved ?? [],
            workbench: p,
            reloaded: null,
            spaces: o?.spaces ?? null,
            server: o?.server ?? null,
          })
        let m = p.files[0]
        m && p.open(m), this.#m = [], this.#h = -1, this.#C = null, this.#E(r.id)
      }
    }
    async reconfigure(e) {
      let n = t(this.#r)?.info.id
      n && await this.open(n, e)
    }
    async #j() {
      let e = t(this.#r)
      if (e) {
        try {
          let t = await this.#_(`study`, { id: e.info.id }), r = _(t.says_lines), i = null, a
          if (e.spaces) {
            let n = t.stepping === `code` && t.frames.code && t.frames.code !== e.frames.code ? this.#O(t.frames.host, t.frames.code, t.sizes ?? {}) : void 0
            e.spaces.saved(n), a = v(r.says, e.session.stepper.description, t.declared_actions), e.session.says = this.#N(a.says, e.session.stepper)
          } else if (t.stepper !== null && t.stepper !== this.#p) {
            let n = Uint8Array.from(atob(t.stepper), (e) => e.charCodeAt(0)), o = await p.load(n)
            a = v(r.says, o.description, t.declared_actions), this.stop()
            let s = e.session.restart(o, this.#N(a.says, o))
            this.#p = t.stepper,
              this.#m = [],
              this.#h = -1,
              this.#C = null,
              i = s.refused
                ? `The model was built again. The path was replayed on it up to step ${s.loaded}; ${s.refused.label} (line ${s.refused.line}) is not possible any more: ${s.refused.why}.`
                : `The model was built again, and the path, ${s.loaded} steps, replayed on it.`
          } else a = v(r.says, e.session.stepper.description, t.declared_actions), e.session.says = this.#N(a.says, e.session.stepper)
          e.workbench.update(t.files ?? [], t.properties ?? []),
            n(this.#r, {
              ...e,
              info: { ...t, stepper: null },
              frames: t.frames,
              sayProblems: [...r.problems, ...a.problems],
              saved: t.saved ?? [],
              reloaded: i,
            })
        } catch (e) {
          n(this.#o, `the study could not be read again: ${Z(e)}`)
        }
      }
    }
    reread() {
      return this.#j()
    }
    async #M() {
      let e = t(this.#r)?.workbench.counterexample
      if (!e) return
      await this.#j()
      let n = t(this.#r)?.saved.find((t) => t.name === e)
      n && this.replay(n.name, n.text)
    }
    openFile(e) {
      return t(this.#r)?.workbench.open(e) ?? Promise.resolve(!1)
    }
    edit(e) {
      t(this.#r)?.workbench.edit(e)
    }
    save() {
      return t(this.#r)?.workbench.save() ?? Promise.resolve(!1)
    }
    revert() {
      t(this.#r)?.workbench.revert()
    }
    startJob(e, n) {
      return t(this.#r)?.workbench.start(e, n) ?? Promise.resolve(!1)
    }
    stopJob() {
      return t(this.#r)?.workbench.stop() ?? Promise.resolve()
    }
    get path() {
      return t(this.#r)?.info.id ?? t(this.#i) ?? ``
    }
    follow(e) {
      return e === `` ? (t(this.#r) && this.close(), !0) : (t(this.#r)?.info.id !== e && t(this.#i) !== e && this.open(decodeURIComponent(e)), !0)
    }
    #N(e, t) {
      return [...e, ...v(x(this.#g), t.description).says]
    }
    named(n) {
      let r = t(this.#r)
      if (!r || Object.keys(n).length === Object.keys(this.#g).length && Object.entries(n).every(([e, t]) => this.#g[e] === t)) return
      this.#g = { ...n }
      let i = r.session.says.filter((e) => e.file !== b)
      r.session.says = this.#N(i, r.session.stepper), e(this.#s)
    }
    everyState(e = Q) {
      t(this.#s)
      let n = t(this.#r), r = n?.session.stepper
      if (!n || !(r instanceof R)) return { states: [], more: !1 }
      let i = new Set(r.here), a = L(r.space, e + 1)
      return {
        states: a.slice(0, e).map((e) => ({ key: String(e.state), steps: e.road.length, last: e.road.at(-1) ?? null, road: e.road, current: i.has(e.state) })),
        more: a.length > e,
      }
    }
    reach(e) {
      let n = t(this.#r)?.session
      if (!n) return !1
      this.stop()
      let r = n.branch.entries.map((e) => e.input)
      return e.length <= r.length && e.every((e, t) => e === r[t]) ? (n.goTo(e.length), !0) : n.load(e.join(`
`)).refused === null
    }
    close() {
      t(this.#r)?.spaces?.close(), t(this.#r)?.workbench.close(), this.stop(), this.#y?.close(), this.#y = null, n(this.#r, null)
    }
    fire(e) {
      return t(this.#r)?.session.fire(e) ?? { ok: !1, why: `no study is open` }
    }
    can(e) {
      return t(this.#r)?.session.can(e) ?? { ok: !1, why: `no study is open` }
    }
    back() {
      return t(this.#r)?.session.back() ?? !1
    }
    forward() {
      return t(this.#r)?.session.forward() ?? !1
    }
    goTo(e) {
      t(this.#r)?.session.goTo(e)
    }
    undo() {
      return t(this.#r)?.session.undo() ?? !1
    }
    switchTo(e) {
      return t(this.#r)?.session.switchTo(e) ?? !1
    }
    removeRoad(e) {
      return t(this.#r)?.session.removeRoad(e) ?? !1
    }
    beginAgain() {
      t(this.#r)?.session.beginAgain()
    }
    load(e) {
      if (!t(this.#r)) return { loaded: 0, refused: { line: 0, label: ``, why: `no study is open` } }
      try {
        return t(this.#r).session.load(e)
      } catch (e) {
        return { loaded: 0, refused: { line: 0, label: ``, why: Z(e) } }
      }
    }
    pathText() {
      return t(this.#r)?.session.pathText() ?? ``
    }
  }
function ee(e) {
  let t = (t, n) => e.call(t, n), n = (e, t, n) => new l(e, t, n), r = new $(t, f, { exploreFrame: n })
  r.list()
  let i = new $(t, f, { exploreFrame: n, source: `ui` })
  return i.list(), { models: r, uiModels: i }
}
export { ee as make }
