import { at as e, bt as t, wt as n, xt as r } from "./runtime-Bi5JbOE1.js"
import { Dt as i, gr as o, Z as a } from "./core-DG5PlLrL.js"
import { i as s, r as c } from "./workers-Dvw-kvNc.js"
var l = class {
    #e = r(``)
    get peeked() {
      return e(this.#e)
    }
    set peeked(e) {
      t(this.#e, e)
    }
    #t = r(``)
    get patchOf() {
      return e(this.#t)
    }
    set patchOf(e) {
      t(this.#t, e)
    }
    #n = r(``)
    get branch() {
      return e(this.#n)
    }
    set branch(e) {
      t(this.#n, e)
    }
    #r = r([])
    get args() {
      return e(this.#r)
    }
    set args(e) {
      t(this.#r, e)
    }
    #i = r(``)
    get run() {
      return e(this.#i)
    }
    set run(e) {
      t(this.#i, e)
    }
    #a = r(``)
    get error() {
      return e(this.#a)
    }
    set error(e) {
      t(this.#a, e)
    }
    #o = r(Date.now())
    get now() {
      return e(this.#o)
    }
    set now(e) {
      t(this.#o, e)
    }
  },
  u = class {
    #e = new l()
    #t
    #n
    #r
    view
    constructor(t, r) {
      this.#r = t,
        this.#n = r,
        this.#t = new a({}, { start: () => r.start(`release`, this.#e.args), poll: () => r.poll(this.#e.run), reload: () => r.reload() })
      let i = this.#e, o = this.#t, l = n(() => c(t.claims.data, t.map.data, i.now))
      this.view = {
        get lanes() {
          return e(l)
        },
        get queue() {
          return t.ready.view.data?.waiting ?? []
        },
        get places() {
          return s(t.ready.view.data, t.claims.data, e(l).filter((e) => e.state === `working`).length)
        },
        get queueError() {
          return t.ready.view.error
        },
        get ready() {
          return t.claims.data !== null || t.claims.phase === `FAILED`
        },
        get peeked() {
          return i.peeked
        },
        get diff() {
          return t.diff.view
        },
        get patchOf() {
          return i.patchOf
        },
        get patch() {
          return t.patch.view
        },
        get phase() {
          return o.view.phase
        },
        get releasing() {
          return i.branch
        },
        get can() {
          return o.allowed({ type: `record` })
        },
        get says() {
          switch (o.view.phase) {
            case `IDLE`:
              return ``
            case `STARTING`:
            case `RUNNING`:
              return `Releasing the items of ${i.branch}…`
            case `DONE`:
              return `${i.branch}'s items are released: they go back to the queue.`
            case `FAILED`:
              return `Releasing ${i.branch}'s items did not work: ${i.error}`
          }
        },
      }, typeof setInterval == `function` && setInterval(() => i.now = Date.now(), 3e4)
    }
    get peekedBranch() {
      return this.#e.peeked
    }
    get patchAsked() {
      return { branch: this.#e.peeked, file: this.#e.patchOf }
    }
    peek(e) {
      return this.view.lanes.some((t) => t.branch === e)
        ? (this.#e.patchOf = ``, this.#e.peeked === e ? (this.#e.peeked = ``, !0) : (this.#e.peeked = e, this.#r.diff.reload(), this.#r.diff.want(), !0))
        : !1
    }
    showPatch(e) {
      return this.#e.peeked ? this.#e.patchOf === e ? (this.#e.patchOf = ``, !0) : (this.#e.patchOf = e, this.#r.patch.reload(), this.#r.patch.want(), !0) : !1
    }
    release(e) {
      let t = this.view.lanes.find((t) => t.branch === e)
      return !t || !t.releasable || !t.items.length || !this.#t.allowed({ type: `record` })
        ? !1
        : (this.#e.branch = e, this.#e.args = [...t.items.map((e) => e.ref), `--of`, e], this.#e.run = ``, this.#e.error = ``, this.#t.record())
    }
    started(e) {
      return !this.#t.allowed({ type: `started` }) || (this.#e.run = e, !this.#t.started()) ? !1 : (this.#n.every(() => this.tick()), !0)
    }
    refused(e) {
      return this.#t.allowed({ type: `refused` }) ? (this.#e.error = e, this.#t.refused()) : !1
    }
    tick() {
      return this.#t.allowed({ type: `tick` }) && this.#t.tick()
    }
    answered(e) {
      let t = i(e), n = t === `running` ? `going` : t
      return this.#t.allowed({ type: n })
        ? (t === `failed` && (this.#e.error = e.lastLog ?? (typeof e.exitCode == `number` ? `exit ${e.exitCode}` : e.state ?? ``)),
          t !== `running` && this.#n.stop(),
          t === `running` ? this.#t.going() : t === `succeeded` ? this.#t.succeeded() : this.#t.failed())
        : !1
    }
    lost(e) {
      return this.#t.allowed({ type: `failed` }) ? (this.#e.error = e, this.#n.stop(), this.#t.failed()) : !1
    }
  },
  d = (e) => e instanceof Error ? e.message : String(e)
function f(e) {
  let t = e.call,
    n = null,
    r = e.of(`WORKERS`, () =>
      new o((e) => {
        t(`data`, { view: `ready` }).then((t) => e.shown(t), (t) => e.failed(d(t)))
      })),
    i = (r) =>
      e.of(`WORKERS`, () =>
        new o((e) => {
          let i = n?.peekedBranch ?? ``, a = n?.patchAsked.file ?? ``
          if (!i || r && !a) return void e.shown(null)
          let o = { branch: i, ...r ? { patch: `1`, ...a === `*` ? {} : { file: a } } : {} }
          t(`data`, { view: `worker-diff`, query: o }).then((t) => e.shown(t), (t) => e.failed(d(t)))
        }), !1),
    a = i(!1),
    s = i(!0),
    c,
    l = new u({ claims: e.claims.view, map: e.metro.view, ready: r, diff: a, patch: s }, {
      start: (e, r) => {
        t(`action`, { name: e, args: r }).then((e) => n.started(e.run), (e) => n.refused(d(e)))
      },
      poll: (e) => {
        t(`run`, { name: e }).then((e) => n.answered(e), (e) => n.lost(d(e)))
      },
      reload: () => {
        e.claims.reload(), r.reload(), e.metro.reload()
      },
      every: (e) => {
        clearInterval(c), c = setInterval(e, 500)
      },
      stop: () => clearInterval(c),
    })
  return n = l, { workers: l, readyData: r, workerDiff: a, workerPatch: s }
}
export { f as make }
