// The host of a study's frame (develop/models-tab.md §6, §7). It runs in a sandbox of its own, with no connection
// anywhere, and talks only to the tab that framed it, by messages. Its address's fragment names its role and module:
//
//   #role=observer&src=<url>   loads the study's observer (init, on) and folds what the tab sends it
//   #role=view&src=<url>       loads the study's view (mount) and gives it the store's data; fire and can go back
//   &part=<id>                 with a view declared in parts: the one part this frame draws
//   #role=explore&src=<url>    loads a module naima-codegen generated and explores its state space (explore.js) when
//                              the tab asks, from its start or from a state it explored before
//
// The tab's messages carry { naima: "study", t, ... }; this host answers in the same shape.
// A view frame also takes { t: "highlight", highlight: { names, dims, only, css, fit } | null }: what a guided tour points
// at (develop/models-tab.md §17), or what the person points at in a property's formula (§16), the CSS a tour's slide adds
// to the view, and whether the view is scaled to fit the frame.

import { overlayScrollbars } from "./scrollbars.js";

// A frame is a document of its own, which no style of the tab reaches: its scrollbars show only while its boxes scroll,
// as the UI stance's rule asks (scrollbars.js is the stance's src/lib/ui/scrollbars.ts, bundled by deno task ui build).
overlayScrollbars(document);

const params = new URLSearchParams(location.hash.slice(1));
const role = params.get("role");
const src = params.get("src");
// A view declared in parts draws one of them in this frame (the study's %@ui block names them).
const part = params.get("part") ?? undefined;
const parentWin = window.parent;
const post = (m) => parentWin.postMessage({ naima: "study", ...m }, "*");
const problem = (why) => {
  const el = document.getElementById("view");
  el.className = "problem";
  el.textContent = why;
  post({ t: "error", why });
};

// ---- the explanations: the %@say lines, already parsed by the tab, matched here as the tab matches them

function terms(text) {
  // Splits a label's arguments at the top level: "f(a, g(b, c), [d, e])" -> ["a", "g(b, c)", "[d, e]"].
  const open = text.indexOf("(");
  if (open < 0) return { action: text.trim(), args: [] };
  const action = text.slice(0, open).trim();
  const body = text.slice(open + 1, text.lastIndexOf(")"));
  const args = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c === "(" || c === "[" || c === "{") depth++;
    else if (c === ")" || c === "]" || c === "}") depth--;
    else if (c === "," && depth === 0) {
      args.push(body.slice(start, i).trim());
      start = i + 1;
    }
  }
  if (body.trim() !== "") args.push(body.slice(start).trim());
  return { action, args };
}

function sayOf(says, label) {
  const { action, args } = terms(label);
  for (const s of says) {
    if (s.action !== action) continue;
    if (s.args !== null && s.args.length !== args.length) continue;
    const bound = {};
    let ok = true;
    if (s.args !== null) {
      s.args.forEach((a, i) => {
        if (a.var !== undefined) bound[a.var] = args[i];
        else if (a.value !== args[i]) ok = false;
      });
    }
    if (!ok) continue;
    const fill = (t) =>
      t.replace(/\{(\w+)\}/g, (m, v) => (v in bound ? bound[v] : m));
    return { phrase: fill(s.phrase), text: fill(s.text) };
  }
  return null;
}

// ---- the observer

async function observer(mod) {
  if (typeof mod.init !== "function" || typeof mod.on !== "function") {
    return problem("the observer module must export init and on");
  }
  addEventListener("message", (e) => {
    if (e.source !== parentWin || e.data?.naima !== "study") return;
    const m = e.data;
    try {
      if (m.t === "init") {
        post({ t: "memory", id: m.id, memory: mod.init(m.config, m.state) });
      } else if (m.t === "fold") {
        let memory = m.memory;
        const copies = [];
        m.entries.forEach((entry, i) => {
          memory = mod.on(memory, entry);
          if (m.keep?.includes(i)) {
            copies.push({ at: i, memory: structuredClone(memory) });
          }
        });
        post({ t: "memory", id: m.id, memory, copies });
      }
    } catch (err) {
      post({ t: "error", id: m.id, why: String(err?.stack ?? err) });
    }
  });
  post({ t: "ready" });
}

// ---- the view

async function view(mod) {
  if (typeof mod.mount !== "function") {
    return problem("the view module must export mount(target, host)");
  }
  let data = null;
  let says = [];
  const listeners = new Set();
  const waiting = new Map();
  let next = 1;
  const ask = (t, label) =>
    new Promise((resolve) => {
      const id = next++;
      waiting.set(id, resolve);
      post({ t, id, label });
    });
  const host = {
    get data() {
      return data;
    },
    subscribe(fn) {
      listeners.add(fn);
      if (data) fn(data);
      return () => listeners.delete(fn);
    },
    fire: (label) => ask("fire", label),
    can: (label) => ask("can", label),
    say: (label) => sayOf(says, label),
  };
  addEventListener("message", (e) => {
    if (e.source !== parentWin || e.data?.naima !== "study") return;
    const m = e.data;
    if (m.t === "tokens") {
      const root = document.documentElement;
      for (const [k, v] of Object.entries(m.vars)) root.style.setProperty(k, v);
      root.dataset.theme = m.theme;
      // The page's text scale: the root size and --text-scale follow it, so the rem of the tokens and the figures scale.
      const scale = Number(m.scale) > 0 ? Number(m.scale) : 1;
      root.style.setProperty("--text-scale", String(scale));
      root.style.fontSize = scale === 1 ? "" : `${scale * 100}%`;
      // A frame whose colour scheme differs from its page's is painted opaque: it follows the page's.
      root.style.colorScheme = m.theme === "dark" ? "dark" : "light";
    } else if (m.t === "says") says = m.says;
    else if (m.t === "data") {
      data = m.data;
      for (const fn of listeners) fn(data);
      // The view draws the new data first; what the tour points at is marked again on what it drew, and fitted again.
      if (lit) setTimeout(() => tour(lit), 0);
    } else if (m.t === "highlight") {
      const was = lit;
      lit = m.highlight ?? null;
      // Another slide's CSS or none: the sizes measured for the last one no longer hold.
      if ((was?.css ?? "") !== (lit?.css ?? "") || !lit?.fit) sizes = null;
      tour(lit);
    } else if (m.t === "answer") {
      waiting.get(m.id)?.(m.result);
      waiting.delete(m.id);
    }
  });
  const target = document.getElementById("view");
  // What a guided tour points at (develop/models-tab.md §17, and a formula's action, §16): the view's elements named by `data-mark` or by the step
  // they stand for (`data-step`) are lit; with `dims`, the rest is dimmed, except what holds or is held by a lit one
  // and where the model stands (`data-now`); `only` keeps, of the marks of one kind (`agent:x` is of kind `agent`),
  // just those named. Marked with `data-naima-tour`; nothing else of the view changes.
  let lit = null;
  const style = document.createElement("style");
  style.textContent = `[data-naima-tour] { transition: opacity .25s; }
[data-naima-tour="dim"] { opacity: .38; }
[data-naima-tour="off"] { display: none !important; }
[data-naima-tour="lit"] { filter: drop-shadow(0 0 2px #ff9100) drop-shadow(0 0 4px #ff9100); }
:not(svg *)[data-naima-tour="lit"] { filter: none; outline: 3px solid #ff9100; outline-offset: 3px; border-radius: 4px; background-color: #ff910022; }`;
  // The CSS a tour's slide adds to the view, such as hiding what the slide says itself: after the view's own.
  const own = document.createElement("style");
  document.head.append(style, own);
  // A view scaled to fit the frame, as a slide shows it: the size it takes at each width, the largest over the slide's
  // beats so that the drawing holds still, then the width that scales best, at most three times as large.
  let sizes = null;
  const WIDTHS = Array.from({ length: 21 }, (_, i) => 260 + i * 62);
  function measure() {
    const was = [target.style.transform, target.style.width];
    target.style.transform = "";
    const at = WIDTHS.map((w) => {
      target.style.width = `${w}px`;
      return { w: Math.max(w, target.scrollWidth), h: target.scrollHeight };
    });
    [target.style.transform, target.style.width] = was;
    return at;
  }
  function fit(on) {
    const root = document.documentElement;
    if (!on) {
      Object.assign(target.style, { width: "", height: "", overflow: "", transform: "", transformOrigin: "", marginInline: "", marginBlockStart: "" });
      root.style.overflow = "";
      return;
    }
    // The view fills the frame's height otherwise (host.html): measured, it takes the height of what it draws.
    Object.assign(target.style, { height: "auto", overflow: "visible" });
    const now = measure();
    sizes = sizes ? sizes.map((z, i) => ({ w: Math.max(z.w, now[i].w), h: Math.max(z.h, now[i].h) })) : now;
    const W = innerWidth - 16, H = innerHeight - 16;
    const best = sizes.map((z) => ({ ...z, k: Math.min(W / z.w, H / z.h, 3) })).reduce((a, b) => (b.k > a.k + 1e-6 ? b : a));
    root.style.overflow = "hidden";
    Object.assign(target.style, {
      width: `${best.w}px`,
      transform: `scale(${best.k})`,
      transformOrigin: "0 0",
      marginInline: `${Math.max(0, (innerWidth - best.w * best.k) / 2)}px 0`,
      marginBlockStart: "8px",
    });
  }
  addEventListener("resize", () => lit?.fit && fit(true));
  function tour(h) {
    own.textContent = h?.css ?? "";
    mark(h);
    fit(!!h?.fit);
  }
  const norm = (s) => String(s).replace(/\s+/g, "");
  const kind = (k) => k.split(":")[0];
  function mark(h) {
    const all = [...target.querySelectorAll("[data-mark], [data-step]")];
    const want = new Set((h?.names ?? []).map(norm));
    const only = h?.only ?? [];
    const off = new Set(all.filter((e) => {
      const k = e.dataset.mark;
      return k && only.some((o) => kind(o) === kind(k)) && !only.includes(k);
    }));
    const on = new Set(all.filter((e) => [e.dataset.mark, e.dataset.step].some((x) => x !== undefined && (want.has(norm(x)) || want.has(norm(x).split("(")[0])))));
    const faint = new Set();
    for (const e of all) {
      const near = !h?.dims || !on.size || "now" in e.dataset || [...on].some((l) => e.contains(l) || l.contains(e)) || [...faint].some((d) => d.contains(e));
      if (!near) faint.add(e);
      const p = off.has(e) ? "off" : on.has(e) ? "lit" : near ? "" : "dim";
      if (p) e.dataset.naimaTour = p;
      else delete e.dataset.naimaTour;
    }
  }
  try {
    mod.mount(target, host, part);
  } catch (err) {
    return problem(String(err?.stack ?? err));
  }
  // The frame's height follows the view's, so the tab never scrolls inside it.
  new ResizeObserver(() =>
    post({ t: "height", height: document.documentElement.scrollHeight })
  ).observe(document.body);
  post({ t: "ready" });
}

// ---- the explorer of a generated machine (develop/models-default-study.md §3.1): the project's code runs here only

async function explorer(mod) {
  const { exploreModule } = await import("./explore.js");
  if (
    !Array.isArray(mod.inputs) || !Array.isArray(mod.outputs) ||
    typeof mod.start !== "function"
  ) {
    return problem(
      "the module is not one naima-codegen generated: it has no transition table",
    );
  }
  // The states as the module holds them, by its key, to explore again from one of them.
  const held = new Map();
  addEventListener("message", (e) => {
    if (e.source !== parentWin || e.data?.naima !== "study") return;
    const m = e.data;
    if (m.t !== "explore") return;
    try {
      const from = m.from === undefined || m.from === null
        ? null
        : held.get(m.from);
      if (m.from && !from) {
        throw new Error("that state is not one this frame explored");
      }
      const space = exploreModule(
        mod,
        m.sizes ?? {},
        m.bound ?? 20000,
        from ?? null,
      );
      space.raw.forEach((s, i) => held.set(space.keys[i], s));
      delete space.raw;
      post({ t: "space", id: m.id, space });
    } catch (err) {
      post({ t: "error", id: m.id, why: String(err?.message ?? err) });
    }
  });
  post({ t: "ready" });
}

const roles = { observer, view, explore: explorer };
if (!src || !Object.hasOwn(roles, role)) {
  problem(
    "this page is a study's frame: its address names a role and a module",
  );
} else {
  import(src).then(
    (mod) => roles[role](mod),
    (err) => problem(`the module did not load: ${err}`),
  );
}
