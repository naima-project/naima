// The views the UI's server computes, and the tabs it frames, rendered off its serving thread: a small pool of worker
// threads, each opening the project once (src/view-worker.ts) and rendering one view or tab at a time, so that
// independent views run side by side and a slow one never holds another view, nor a file of the page. A worker is started when a view is asked and no worker is
// free, up to `size`; the asks beyond wait in order. A worker that cannot start or dies fails its asks: the caller
// computes those in its own thread, as it did before the pool.

import { Worker } from "node:worker_threads"

/** The pool, not the view, failed: no worker could be started or one stopped; the caller computes the view itself. */
export class PoolDown extends Error {}

/** What a tab is rendered for: its subtab and its query, as the bridge's tab command takes them. */
export interface TabParams {
  sub: string | null
  query: Record<string, string[]>
}

export interface ViewPool {
  /** A view's data for these parameters, rendered in a worker; rejects when no worker could answer. */
  render(view: string, params: Record<string, string[]>, how?: Priority): Promise<unknown>
  /** A tab's content (UiTabContent) for a subtab and a query, rendered in a worker; rejects when no worker could answer. */
  renderTab(tab: string, params: TabParams, how?: Priority): Promise<unknown>
  /** What a person now looks at asks for a view or a tab still waiting as a background read: it goes ahead of the background reads. */
  promote(view: string, params: Record<string, string[]>): void
  promoteTab(tab: string, params: TabParams): void
  /** Start every worker now, each opening the project, so that the first views asked do not wait for a worker to start. */
  warm(): void
  /** Stop every worker. */
  close(): void
  /** How many workers have been started. */
  readonly started: number
}

/** How an ask is served: a background ask (the page's idle pre-read of a screen nobody looks at) goes after every other ask and never takes the last free worker. */
export interface Priority {
  background?: boolean
}

interface Pending {
  /** Set for a background ask, until a person looks at what it reads. */
  background: boolean
  /** A view's name, or a tab's. */
  view: string
  params: Record<string, string[]>
  /** Set when a tab is asked for, not a view. */
  tab?: TabParams
  resolve(data: unknown): void
  reject(e: Error): void
}

interface Slot {
  /** The worker has opened the project and says so: until then a read a person looks at is rendered by the server's own thread. */
  ready: boolean
  worker: Worker
  busy: { id: number; pending: Pending } | null
  dead: boolean
}

/** The workers a pool starts at most: one fewer than the machine's cores (read without a permission: the launcher grants no system information), between 2 and 4. */
export const poolSize = (): number =>
  Math.max(2, Math.min(4, ((globalThis as { navigator?: { hardwareConcurrency?: number } }).navigator?.hardwareConcurrency ?? 4) - 1))

/** A pool of workers for the project at `place`; the worker's module is the entry point's (src/view-worker.ts). */
export function viewPool(
  place: { root: string; data: string; program: string },
  size: number = poolSize(),
  module?: URL,
  /** How long a read a person looks at waits for a first worker to open the project before the server's own thread renders it, in ms. */
  startGraceMs = 2000,
): ViewPool {
  const file = module ?? new URL("../../view-worker.ts", import.meta.url)
  const slots: Slot[] = []
  const waiting: Pending[] = []
  let ids = 0
  let closed = false
  const dispatch = (): void => {
    while (waiting.length) {
      // What a person looks at first, in the order asked; a background ask only while a worker besides the one it takes stays free.
      let at = waiting.findIndex((w) => !w.background)
      if (at < 0) {
        const busy = slots.filter((s) => s.busy && !s.dead).length
        if (size - busy < 2) return
        at = 0
      }
      // An ask goes to a worker that has opened the project; workers are started (up to the size) while none is free, and the ask waits.
      const slot = slots.find((s) => !s.busy && !s.dead && s.ready)
      if (!slot) {
        if (slots.filter((s) => !s.dead).length < size) start()
        else return
        if (!slots.some((s) => s.ready && !s.dead)) return
        continue
      }
      const pending = waiting.splice(at, 1)[0]!
      const id = ++ids
      slot.busy = { id, pending }
      slot.worker.postMessage(pending.tab ? { id, tab: pending.view, params: pending.tab } : { id, view: pending.view, params: pending.params })
    }
  }
  const start = (): Slot => {
    const worker = new Worker(file, { workerData: place })
    const slot: Slot = { worker, ready: false, busy: null, dead: false }
    slots.push(slot)
    const fail = (e: Error): void => {
      slot.dead = true
      const b = slot.busy
      slot.busy = null
      b?.pending.reject(new PoolDown(e.message))
      // With no worker left alive, whatever waits is failed too: the caller falls back.
      if (!slots.some((s) => !s.dead)) { for (const w of waiting.splice(0)) w.reject(new PoolDown(e.message)) }
      else dispatch()
    }
    worker.on("message", (m: { id?: number; ready?: boolean; ok?: boolean; data?: unknown; error?: string; down?: boolean }) => {
      if (m.ready) {
        slot.ready = true
        dispatch()
        return
      }
      const b = slot.busy
      if (!b || b.id !== m.id) return
      slot.busy = null
      if (m.ok) b.pending.resolve(m.data)
      else b.pending.reject(m.down ? new PoolDown(m.error ?? "the project did not open") : new Error(m.error ?? "the view failed"))
      dispatch()
    })
    worker.on("error", (e) => fail(e instanceof Error ? e : new Error(String(e))))
    worker.on("exit", () => fail(new Error("a view worker stopped")))
    worker.unref()
    return slot
  }
  const same = (w: Pending, view: string, params: Record<string, string[]>, tab?: TabParams): boolean =>
    w.view === view && JSON.stringify(tab ? w.tab : w.params) === JSON.stringify(tab ?? params) && (w.tab !== undefined) === (tab !== undefined)
  const promote = (view: string, params: Record<string, string[]>, tab?: TabParams): void => {
    for (const w of waiting) if (w.background && same(w, view, params, tab)) w.background = false
    dispatch()
  }
  const ask = (view: string, params: Record<string, string[]>, tab?: TabParams, how?: Priority): Promise<unknown> =>
    new Promise((resolve, reject) => {
      if (closed || slots.filter((s) => s.dead).length >= 3) return reject(new PoolDown("the view pool is closed or its workers keep failing"))
      waiting.push({ view, params, background: how?.background === true, ...(tab ? { tab } : {}), resolve, reject })
      const pending = waiting[waiting.length - 1]!
      try {
        dispatch()
      } catch (e) {
        waiting.pop()
        reject(new PoolDown(e instanceof Error ? e.message : String(e)))
        return
      }
      // A read a person looks at that no worker has taken within the grace, none having opened the project yet (a first run on a fresh
      // checkout takes several seconds to load every module in each worker), is rendered by the server's own thread instead. The
      // background reads wait their turn, so that the server's thread is not held by the pre-read of every screen.
      if (!pending.background && waiting.includes(pending)) {
        const timer = setTimeout(() => {
          const at = waiting.indexOf(pending)
          if (at < 0 || slots.some((x) => x.ready && !x.dead)) return
          waiting.splice(at, 1)
          pending.reject(new PoolDown("the view workers are still starting"))
        }, startGraceMs)
        const clear = () => clearTimeout(timer)
        const { resolve: ok, reject: no } = pending
        pending.resolve = (d) => (clear(), ok(d))
        pending.reject = (e) => (clear(), no(e))
        ;(timer as unknown as { unref?: () => void }).unref?.()
      }
    })
  return {
    render: (view, params, how) => ask(view, params, undefined, how),
    renderTab: (tab, params, how) => ask(tab, {}, params, how),
    promote: (view, params) => promote(view, params),
    promoteTab: (tab, params) => promote(tab, {}, params),
    warm: () => {
      try {
        while (!closed && slots.filter((s) => !s.dead).length < size) start()
      } catch {
        // A worker that cannot start is started, or found down, when a view is asked.
      }
    },
    close: () => {
      closed = true
      for (const s of slots) void s.worker.terminate()
      for (const w of waiting.splice(0)) w.reject(new PoolDown("the view pool is closed"))
    },
    get started() {
      return slots.length
    },
  }
}
