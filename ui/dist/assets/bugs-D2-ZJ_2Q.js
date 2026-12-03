import { at as e, bt as t, wt as n, xt as r } from "./runtime-Bi5JbOE1.js"
import { Ct as i, E as a, gr as m, Hn as o, hr as h, In as s, Ln as c, Mn as l, Rn as u, Tt as d, Un as f, Vn as p, wt as g, zn as _ } from "./core-DG5PlLrL.js"
import { a as v, t as y } from "./stations-B6U7phJv.js"
import { n as b, t as x } from "./entries-DpEkhgLZ.js"
var S = class {
    #e = r(`open`)
    get card() {
      return e(this.#e)
    }
    set card(e) {
      t(this.#e, e)
    }
    #t = r(`status`)
    get group() {
      return e(this.#t)
    }
    set group(e) {
      t(this.#t, e)
    }
    #n = r(`priority`)
    get sort() {
      return e(this.#n)
    }
    set sort(e) {
      t(this.#n, e)
    }
  },
  C = class {
    #e = new S()
    #t
    #n
    #r
    constructor(e) {
      this.#n = e, this.#t = new m((t) => e.read(e.moment(), t)), this.#r = new b(`bugs`, e.keep ?? !1)
    }
    get card() {
      return this.#e.card
    }
    get group() {
      return this.#e.group
    }
    get sort() {
      return this.#e.sort
    }
    get folded() {
      return this.#r.turned
    }
    get groups() {
      return s
    }
    get sorts() {
      return c
    }
    get groupName() {
      return s.find((e) => e.value === this.#e.group)?.label ?? this.#e.group
    }
    get sortName() {
      return c.find((e) => e.value === this.#e.sort)?.label ?? this.#e.sort
    }
    #i = n(() => {
      let e = this.#n, t = e.time?.() ?? null, n = this.#t.view.data, r = new Map((n?.gates ?? []).map((e) => [e.gate, e.title]))
      return x(
        `bugs`,
        n ? _(n, e.today(), t?.window ?? null, t?.says ?? ``, e.filters?.view.of(`bugs`) ?? null) : null,
        n ? _(n, e.today()) : null,
        n?.items.items ?? [],
        e.choice?.() ?? {},
        r,
      )
    })
    get view() {
      let t = this.#t.view, n = this.#e, r = this.#n, a = () => r.today(), o = this, s = () => e(o.#i)
      return {
        get phase() {
          return t.phase
        },
        get error() {
          return t.error
        },
        get cards() {
          return t.data ? u(t.data, a()) : []
        },
        get list() {
          return t.data ? f(t.data, n.card, n.group, n.sort, a()) : null
        },
        get clean() {
          return s().clean
        },
        get filter() {
          return s().source
        },
        get rows() {
          let e = s().clean, n = t.data
          return !e || !n ? [] : d(e.groups, (e) => o.bug(e), { today: a(), gates: i(n.gates), holders: g(n.claims) })
        },
        get nothing() {
          let e = (s().clean?.groups ?? []).filter((e) => !e.entries.length).map((e) => e.title.replace(/,.*$/, ``))
          return e.length ? `Nothing in ${e.length > 1 ? `${e.slice(0, -1).join(`, `)} or ${e.at(-1)}` : e[0]}.` : ``
        },
        get dateLine() {
          return r.moment() ? `As it was on ${l(a())}` : l(a())
        },
      }
    }
    get stations() {
      let e = this
      return {
        get moments() {
          let t = e.#t.view.data
          return t ? y(t.items.items) : null
        },
        reveal: (t) => v(e.view.clean?.groups, (t) => e.shows(t), (t) => e.toggle(t), t.ref),
      }
    }
    bug(e) {
      return this.#t.view.data?.items.items.find((t) => t.ref === e) ?? null
    }
    pick(e) {
      this.#e.card = e
    }
    groupBy(e) {
      this.#e.group = e, this.#r.reset()
    }
    sortBy(e) {
      this.#e.sort = e
    }
    shows(e) {
      return this.#r.shows(e)
    }
    toggle(e) {
      this.fold(e)
    }
    fold(e) {
      this.#r.toggle(e)
    }
    only(e) {
      let t = this.#n.filters
      if (t) {
        if (e === null) t.drop(`bugs`, `number`)
        else {
          let n = this.#t.view.data,
            r = n
              ? Number(
                e === `now`
                  ? o(n, this.#n.today()).number
                  : u(n, this.#n.today()).find((t) => t.id === { open: `open`, found: `filed`, fixed: `closed` }[e]).items.length,
              )
              : 0
          t.set(`bugs`, p(e, this.#n.today(), r))
        }
      }
    }
    reload() {
      return this.#t.reload()
    }
  },
  w = (e) => e instanceof Error ? e.message : String(e)
function T(e) {
  return new C({
    read: (t, n) => {
      let r = t ? { at: t } : {}
      h(n, `items`, { items: null, gates: null, tests: void 0, claims: void 0, waiting: void 0 }, {
        items: e.call(`data`, { view: `items`, query: { type: `bugs` }, ...r }),
        gates: e.call(`data`, { view: `gates`, ...r }).then((e) => e, () => null),
        tests: e.call(`data`, { view: `test-runs`, ...r }).then((e) => e, () => void 0),
        waiting: e.call(`data`, { view: `waiting`, ...r }).then((e) => e, () => null),
        claims: e.call(`data`, { view: `claims` }).then((e) => e, () => void 0),
      }).then((e) => {
        n.shown(e)
      }, (e) => n.failed(w(e)))
    },
    moment: e.moment,
    today: () => a(e.metro, e.moment()),
    time: () => e.time?.() ?? null,
    choice: () => e.choice?.() ?? {},
    filters: e.filters,
    keep: !0,
  })
}
function E(e) {
  return {
    bugs: e.of(`BUGS`, () =>
      T({
        call: e.call,
        metro: e.metro,
        moment: e.momentHash,
        time: e.time,
        choice: () => e.filters.view.choice(`bugs`),
        filters: e.filters,
      })),
  }
}
export { E as make }
