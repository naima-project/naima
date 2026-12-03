import { q as e } from "./runtime-Bi5JbOE1.js"
import { a as r, C as t, c as i, di as a, i as o, Kr as n } from "./core-DG5PlLrL.js"
var s = fetch(new URL(new URL(`fixture-Dl9Tx5Yo.json`, import.meta.url).href, `` + import.meta.url)).then((e) => e.json()),
  { handlers: c } = r({
    views: () => s,
    metro: async () => await (await fetch(new URL(new URL(`metro-fixture-Dh3jsh-x.json`, import.meta.url).href, `` + import.meta.url))).json(),
  })
e(i, { target: document.getElementById(`app`), context: a(t(n(c, o))) })
