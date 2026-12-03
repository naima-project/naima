import { at as e, bt as t, xt as n } from "./runtime-Bi5JbOE1.js"
import { $ as r, at as s, Dt as i, it as c, nt as l, rt as u, tt as d, Vt as a, Z as o } from "./core-DG5PlLrL.js"
import { i as f, n as p, r as m, t as h } from "./waiting-CR6FW8WY.js"
var g = class {
    #e
    #t
    #n
    constructor(e) {
      this.#e = n(e.shown), this.#t = n(e.sending), this.#n = n(e.raise)
    }
    get shown() {
      return e(this.#e)
    }
    get sending() {
      return e(this.#t)
    }
    get raise() {
      return e(this.#n)
    }
    __show(e) {
      t(this.#e, e.shown), t(this.#t, e.sending), t(this.#n, e.raise)
    }
  },
  _ = class {
    view
    #e
    #t
    #n
    #r
    #i = []
    #a = !1
    constructor(e, t) {
      this.#t = t
      let r = m(e)
      this.#n = n(r.state), this.#r = n(null), this.#e = new g(r.state), this.view = this.#e, this.#s(r.actions)
    }
    get stopped() {
      return e(this.#r)
    }
    allowed(t) {
      return e(this.#r) === null && p(e(this.#n), t)
    }
    done() {
      return this.#o({ type: `done` })
    }
    fold() {
      return this.#o({ type: `fold` })
    }
    open() {
      return this.#o({ type: `open` })
    }
    reveal() {
      return this.#o({ type: `reveal` })
    }
    send() {
      return this.#o({ type: `send` })
    }
    settled() {
      return this.#o({ type: `settled` })
    }
    showSent() {
      return this.#o({ type: `showSent` })
    }
    #o(n) {
      let r = null
      if (e(this.#r) === null) {
        try {
          r = f(e(this.#n), n)
        } catch (e) {
          if (!(e instanceof h)) throw e
          return t(this.#r, e), !1
        }
      }
      return r === null ? (this.#t.refused?.(n), !1) : (t(this.#n, r.state), this.#e.__show(r.state), this.#s(r.actions), !0)
    }
    #s(e) {
      if (this.#i.push(...e), !this.#a) {
        this.#a = !0
        try {
          for (let e = this.#i.shift(); e !== void 0; e = this.#i.shift()) {
            switch (e.type) {
              case `raise`:
                this.#t.raise()
            }
          }
        } finally {
          this.#a = !1
        }
      }
    }
  },
  v = class {
    #e = n(``)
    get opened() {
      return e(this.#e)
    }
    set opened(e) {
      t(this.#e, e)
    }
    #t = n(``)
    get sendingKey() {
      return e(this.#t)
    }
    set sendingKey(e) {
      t(this.#t, e)
    }
    #n = n(``)
    get sentRef() {
      return e(this.#n)
    }
    set sentRef(e) {
      t(this.#n, e)
    }
    #r = n(``)
    get sentTitle() {
      return e(this.#r)
    }
    set sentTitle(e) {
      t(this.#r, e)
    }
    #i = n([])
    get args() {
      return e(this.#i)
    }
    set args(e) {
      t(this.#i, e)
    }
    #a = n(``)
    get run() {
      return e(this.#a)
    }
    set run(e) {
      t(this.#a, e)
    }
    #o = n(``)
    get error() {
      return e(this.#o)
    }
    set error(e) {
      t(this.#o, e)
    }
    #s = n(Date.now())
    get now() {
      return e(this.#s)
    }
    set now(e) {
      t(this.#s, e)
    }
  },
  y = class {
    view
    #e = new v()
    #t
    #n
    #r
    #i
    constructor(e, t, n = () => Date.now()) {
      this.#i = e,
        this.#r = t,
        this.#e.now = n(),
        this.#n = new o({}, { start: () => t.start(`meeting-raise`, this.#e.args), poll: () => t.poll(this.#e.run), reload: () => t.reload() }),
        this.#t = new _({}, { raise: () => this.#s() })
      let i = this, a = this.#e, u = this.#t, d = () => e()?.entries ?? [], f = () => e()?.moment ?? a.now
      this.view = {
        get ready() {
          return e() !== null
        },
        get error() {
          return e()?.failed ?? ``
        },
        get entries() {
          return d()
        },
        get past() {
          return e()?.day ?? ``
        },
        get headline() {
          return l(d(), e()?.day ?? ``)
        },
        get opened() {
          return u.view.shown === `LIST` ? `` : a.opened
        },
        get shown() {
          return u.view.shown
        },
        get path() {
          let e = u.view.shown === `REVEALED` ? `all` : u.view.shown === `SENT` ? `sent` : ``
          return u.view.shown === `LIST` ? `` : c(a.opened, e)
        },
        get sending() {
          return u.view.sending ? a.sendingKey : ``
        },
        get last() {
          return a.sendingKey
        },
        get phase() {
          return i.#n.view.phase
        },
        get says() {
          switch (i.#n.view.phase) {
            case `IDLE`:
              return ``
            case `STARTING`:
            case `RUNNING`:
              return `Bringing it to the chat…`
            case `DONE`:
              return `Sent. Naima raises it in the chat now.`
            case `FAILED`:
              return `It could not be sent${a.error ? `: ${a.error}` : `.`}`
          }
        },
        get waitingForAgent() {
          return d().some((e) => e.raised?.state === `sent`)
        },
        age: (e) => r(e.since, f(), e.byDay),
        raised: (e) => s(e.raised, a.now),
        outcome: (e) => {
          let t = a.sendingKey === e.key, n = i.#n.view.phase
          return e.raised?.state === `in-chat`
            ? { says: `It is in the chat: Naima is raising it with you there.`, tone: `agent`, send: !1 }
            : e.raised?.state === `sent`
            ? { says: `Sent. Naima raises it in the chat now, with its context.`, tone: `now`, send: !1 }
            : t && (n === `STARTING` || n === `RUNNING`)
            ? { says: `Bringing it to the chat…`, tone: `now`, send: !1 }
            : t && n === `DONE`
            ? { says: `Sent. Naima raises it in the chat now, with its context.`, tone: `now`, send: !1 }
            : t && n === `FAILED`
            ? { says: `It could not be sent${a.error ? `: ${a.error}` : `.`}`, tone: `danger`, send: !0 }
            : { says: `Not in the chat yet.`, tone: `quiet`, send: !0 }
        },
      }
    }
    #a(e) {
      let t = this.#i()
      return !t || t.entries.some((t) => t.key === e)
    }
    open(e) {
      return !e || !this.#a(e) || e === this.#e.opened && this.#t.view.shown === `OPEN` || !this.#t.allowed({ type: `open` })
        ? !1
        : (this.#e.opened = e, this.#t.open())
    }
    reveal() {
      return this.#t.allowed({ type: `reveal` }) && this.#t.reveal()
    }
    fold() {
      return this.#t.allowed({ type: `fold` }) && this.#t.fold()
    }
    send() {
      let e = this.#o()
      return !e || this.view.past ? !1 : this.#r.chat(d(e))
    }
    bring(e) {
      let t = this.#t.view.shown
      return (e !== this.#e.opened || t !== `OPEN` && t !== `REVEALED`) && this.open(e), this.#e.opened === e && this.send()
    }
    showSent() {
      return this.#t.allowed({ type: `showSent` }) && this.#t.showSent()
    }
    settled() {
      return this.#t.allowed({ type: `settled` }) && this.#t.settled()
    }
    follow(e) {
      let { key: t, depth: n } = u(e), r = this.#t.view.shown
      if (!t) return r !== `LIST` && this.fold()
      let i = n === `all` ? `REVEALED` : n === `sent` ? `SENT` : `OPEN`
      return t === this.#e.opened && r === i || !(this.open(t) || t === this.#e.opened && this.#t.view.shown === `OPEN`)
        ? !1
        : (i === `REVEALED` && this.reveal(), i === `SENT` && this.showSent(), !0)
    }
    tock(e = Date.now()) {
      this.#e.now = e
    }
    #o() {
      return this.#i()?.entries.find((e) => e.key === this.#e.opened) ?? null
    }
    #s() {
      this.#n.record() || queueMicrotask(() => this.#t.done())
    }
    started(e) {
      return !this.#n.allowed({ type: `started` }) || (this.#e.run = e, !this.#n.started()) ? !1 : (this.#r.every(() => this.tick()), !0)
    }
    refused(e) {
      if (!this.#n.allowed({ type: `refused` })) return !1
      this.#e.error = e
      let t = this.#n.refused()
      return this.#t.done(), t
    }
    tick() {
      return this.#n.allowed({ type: `tick` }) && this.#n.tick()
    }
    answered(e) {
      let t = i(e), n = t === `running` ? `going` : t
      if (!this.#n.allowed({ type: n })) return !1
      if (t === `failed` && (this.#e.error = e.lastLog ?? (typeof e.exitCode == `number` ? `exit ${e.exitCode}` : e.state ?? ``)), t === `running`) {
        return this.#n.going()
      }
      this.#r.stop()
      let r = t === `succeeded` ? this.#n.succeeded() : this.#n.failed()
      return this.#t.done(), r
    }
    lost(e) {
      if (!this.#n.allowed({ type: `failed` })) return !1
      this.#e.error = e, this.#r.stop()
      let t = this.#n.failed()
      return this.#t.done(), t
    }
    reload() {
      this.#r.reload()
    }
  },
  b = (e) => e instanceof Error ? e.message : String(e),
  x = 3e3
function S(e) {
  let t = e.call, n = e.home, r = e.meetings
  e.of(`WAITING`, () =>
    e.groups.WAITING?.join({
      want: () => (e.groups.HOME?.want(), !0),
      get view() {
        let e = n.view
        return { phase: e.phase, data: e.data, cached: !1, readAt: null }
      },
    }, !1))
  let i = null,
    o,
    s = new y(() => {
      let e = n.view, t = e.needsYou
      if (!t) return e.phase === `FAILED` && e.data === null ? { entries: [], moment: null, day: ``, failed: e.error } : null
      let i = a(r.view.data).raised
      return { entries: t.map((e) => ({ ...e, raised: i[e.ref] ?? null })), moment: e.moment === `PAST` ? e.momentMs : null, day: e.momentDay, failed: `` }
    }, {
      start: (e, n) => {
        t(`action`, { name: e, args: n }).then((e) => i.started(e.run), (e) => i.refused(b(e)))
      },
      poll: (e) => {
        t(`run`, { name: e }).then((e) => i.answered(e), (e) => i.lost(b(e)))
      },
      chat: (t) => e.bring.bringNow(t.kind, t.id, t.label, t.view, t.text),
      reload: () => {
        r.reload(), n.reload()
      },
      every: (e) => {
        clearInterval(o), o = setInterval(e, 500)
      },
      stop: () => clearInterval(o),
    })
  return i = s,
    setInterval(() => {
      e.shell()?.view.screen === `WAITING` && s.view.waitingForAgent && r.reload()
    }, x),
    { waiting: s }
}
export { S as make }
