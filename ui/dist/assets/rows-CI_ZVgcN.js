function e(e) {
  let t = ``
  return e.map((e, n) => (e.head && (t = e.head), { ...e, group: t, at: n }))
}
function t() {
  return {
    key: (e) => e.key,
    columns: [
      { id: `text`, label: `What`, value: (e) => e.text, width: `grow`, column: !0 },
      {
        id: `aside`,
        label: `When`,
        value: (e) => e.at,
        text: (e) => e.aside,
        width: `narrow`,
        column: !0,
      },
      { id: `who`, label: `Held by`, value: (e) => e.who ?? ``, width: `fit` },
      { id: `more`, label: `Details`, value: (e) => (e.more ?? []).join(` · `), width: `fit`, optional: !0 },
    ],
    facets: [{ id: `who`, label: `Person`, values: (e) => [e.who || `nobody`] }],
    groupings: [{ id: `head`, label: `Group`, group: (e) => ({ key: e.group, title: e.group || `Other` }) }],
  }
}
export { e as t, t as n }
