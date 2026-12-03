import { at as e, bt as t, xt as n } from "./runtime-Bi5JbOE1.js"
import { An as r, ci as o, On as i, Pn as a, ti as s } from "./core-DG5PlLrL.js"
import { a as c, i as l, n as u, t as d } from "./allprojects-BZfNvtns.js"
var f = class {
    #e
    #t
    #n
    #r
    #i
    constructor(e) {
      this.#e = n(e.filter), this.#t = n(e.more), this.#n = n(e.focus), this.#r = n(e.list), this.#i = n(e.due)
    }
    get filter() {
      return e(this.#e)
    }
    get more() {
      return e(this.#t)
    }
    get focus() {
      return e(this.#n)
    }
    get list() {
      return e(this.#r)
    }
    get due() {
      return e(this.#i)
    }
    __show(e) {
      t(this.#e, e.filter), t(this.#t, e.more), t(this.#n, e.focus), t(this.#r, e.list), t(this.#i, e.due)
    }
  },
  p = class {
    view
    #e
    #t
    #n
    #r
    #i = []
    #a = !1
    constructor(e, t) {
      this.#t = t
      let r = l(e)
      this.#n = n(r.state), this.#r = n(null), this.#e = new f(r.state), this.view = this.#e, this.#s(r.actions)
    }
    get stopped() {
      return e(this.#r)
    }
    allowed(t) {
      return e(this.#r) === null && u(e(this.#n), t)
    }
    bugsOf() {
      return this.#o({ type: `bugsOf` })
    }
    close() {
      return this.#o({ type: `close` })
    }
    fewer() {
      return this.#o({ type: `fewer` })
    }
    more() {
      return this.#o({ type: `more` })
    }
    only(e) {
      return this.#o({ type: `only`, f: e })
    }
    testsOf() {
      return this.#o({ type: `testsOf` })
    }
    waitsAll() {
      return this.#o({ type: `waitsAll` })
    }
    waitsOf() {
      return this.#o({ type: `waitsOf` })
    }
    #o(n) {
      let r = null
      if (e(this.#r) === null) {
        try {
          r = c(e(this.#n), n)
        } catch (e) {
          if (!(e instanceof d)) throw e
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
              case `reveal`:
                this.#t.reveal()
            }
          }
        } finally {
          this.#a = !1
        }
      }
    }
  },
  m = (e) => e.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`).replace(/"/g, `&quot;`)
function h(e) {
  return m(e.replace(/^\s{0,3}(#{1,6}|[-*+]|\d+\.)\s+/gm, ``).replace(/\s*\n\s*/g, ` `).trim()).replace(/`([^`]+)`/g, `<code>$1</code>`).replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    (e, t, n) => `<a href="${n}" target="_blank" rel="noopener noreferrer">${t}</a>`,
  ).replace(/\[([^\]]+)\]\([^)]*\)/g, `$1`).replace(/(\*\*|__)(\S(?:.*?\S)??)\1/g, `<strong>$2</strong>`).replace(
    /(^|[^*\w])[*_]([^*_\s](?:[^*_]*?[^*_\s])??)[*_](?!\w)/g,
    `$1<em>$2</em>`,
  )
}
function g(e) {
  let t = e.replace(/\s+/g, ` `).trim()
  return t.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? t
}
var _ = (e, t) => t ? Math.round(100 * e / t) : 0
function v(e, t) {
  let n = { gates: e.gates ?? [], queue: e.queue ?? null, claims: null, lines: null, waiting: e.waiting ?? null }, o = r(n, t), c = o[0], l = a(n)
  return {
    name: e.name,
    here: e.here,
    about: e.says,
    aboutHtml: h(e.says),
    aboutShortHtml: h(g(e.says)),
    goalLines: o.map((e) => ({
      title: e.title,
      dueSays: e.due ? s(e.due, t) : null,
      pct: e.progress ? _(e.progress.fixed, e.progress.open) : 0,
      blocked: e.blockedBy > 0,
    })),
    error: e.error ?? ``,
    waits: l,
    bugs: e.bugs ?? [],
    tests: e.tests ?? [],
    next: c
      ? { gate: c.gate, title: c.title, pct: c.progress ? _(c.progress.fixed, c.progress.open) : 0, due: c.due, dueSays: c.due ? s(c.due, t) : null }
      : null,
    goalsDue: o.filter((e) => e.daysLeft !== null && e.daysLeft <= 14).length,
    oldBugs: (e.bugs ?? []).filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.created) && i(e.created, t) > 14).length,
    lastChange: e.lastChange,
    says: {
      waits: l.length === 1 ? `waits for you` : `wait for you`,
      bugs: (e.bugs ?? []).length === 1 ? `open bug` : `open bugs`,
      tests: (e.tests ?? []).length === 1 ? `failing test` : `failing tests`,
      oldBugs: `${x((e.bugs ?? []).filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.created) && i(e.created, t) > 14).length, `bug`, `bugs`)} open over 14 days`,
    },
    needs: l.length + (e.bugs ?? []).length + (e.tests ?? []).length > 0,
  }
}
function y(e) {
  let t = (t) => e.reduce((e, n) => e + t(n), 0)
  return { waits: t((e) => e.waits.length), bugs: t((e) => e.bugs.length), tests: t((e) => e.tests.length), goals: t((e) => e.goalsDue) }
}
function b(e, t) {
  return e.filter(
    { EVERY: () => !0, WAITS: (e) => e.waits.length > 0, BUGS: (e) => e.bugs.length > 0, TESTS: (e) => e.tests.length > 0, GOALS: (e) => e.goalsDue > 0 }[t],
  )
}
var x = (e, t, n) => `${e} ${e === 1 ? t : n}`
function S(e) {
  return [
    { filter: `WAITS`, label: `Waits for you`, short: `Waiting`, value: x(e.waits, `item`, `items`), n: e.waits },
    { filter: `BUGS`, label: `Open bugs`, short: `Bugs`, value: x(e.bugs, `bug`, `bugs`), n: e.bugs },
    { filter: `TESTS`, label: `Failing tests`, short: `Failing`, value: x(e.tests, `test`, `tests`), n: e.tests },
    { filter: `GOALS`, label: `Goals due in 14 days`, short: `Due soon`, value: x(e.goals, `goal`, `goals`), n: e.goals },
  ]
}
var C = {
    EVERY: ``,
    WAITS: `Only projects with something waiting for you`,
    BUGS: `Only projects with open bugs`,
    TESTS: `Only projects with failing tests`,
    GOALS: `Only projects with a goal due in 14 days`,
  },
  w = class {
    view
    #e
    #t
    #n
    #r
    #i = n(``)
    #a = n(``)
    #o = () => {}
    constructor(t, n, r, i = () => new Date()) {
      this.#e = n, this.#t = t, this.#n = r
      let a = new p({}, { reveal: () => this.#o() })
      this.#r = a
      let s = () => {
          let e = i().toISOString().slice(0, 10)
          return (n.view.data?.projects ?? []).map((t) => v(t, e))
        },
        c = () => b(s(), a.view.filter),
        l = () => a.view.focus === `ONE` ? e(this.#i) : ``,
        u = () => e(this.#a)
      this.view = {
        get phase() {
          return n.view.phase
        },
        get error() {
          return n.view.error
        },
        get read() {
          return n.view.data !== null
        },
        get readAt() {
          return n.view.data ? o(i().getTime() / 1e3) : ``
        },
        get cards() {
          return S(y(s()))
        },
        get filter() {
          return a.view.filter
        },
        get only() {
          return C[a.view.filter]
        },
        get more() {
          return a.view.more
        },
        get need() {
          return c().filter((e) => e.needs)
        },
        get quiet() {
          return c().filter((e) => !e.needs)
        },
        get queue() {
          let e = l()
          return s().filter((t) => t.waits.length && (!e || t.name === e))
        },
        get waiting() {
          let e = l()
          return s().filter((t) => !e || t.name === e).reduce((e, t) => e + t.waits.length, 0)
        },
        get focus() {
          return l()
        },
        get open() {
          let e = a.view.list
          return e === `NONE` ? null : { name: u(), what: e === `OPEN_BUGS` ? `bugs` : `tests` }
        },
      }
    }
    revealWith(e) {
      this.#o = e
    }
    only(e) {
      let t = this.#r.only(e)
      return e === `WAITS` && this.#r.waitsAll(), t
    }
    more() {
      return this.#r.more()
    }
    fewer() {
      return this.#r.fewer()
    }
    waitsAll() {
      return this.#r.waitsAll()
    }
    waitsOf(e) {
      return t(this.#i, e, !0), this.#r.waitsOf()
    }
    bugsOf(e) {
      return e.here ? this.#t.go(`BUGS`) : (t(this.#a, e.name, !0), this.#r.bugsOf())
    }
    testsOf(e) {
      return e.here ? this.#t.go(`FAILED_TESTS`) : (t(this.#a, e.name, !0), this.#r.testsOf())
    }
    close() {
      return this.#r.close()
    }
    openItem(e) {
      return this.#n(e)
    }
    reload() {
      return this.#e.reload()
    }
  }
function T(e) {
  return { allProjects: new w(e.shell(), e.projects, (t) => e.show(t)) }
}
export { T as make }
