// HTML for every view, built from the deal data. Every value is escaped
// before it goes into the page, and every price on a card is computed from
// the same deal object the verdict uses.

import { percentOff, dollarsSaved, VERDICT_LABEL, VERDICT_MEANING } from "./verdict.js";
import { categories, stores, SORTS } from "./filters.js";

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const checkedWhen = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

function option(value, current, label) {
  return `<option value="${escape(value)}"${value === current ? " selected" : ""}>${escape(label ?? value)}</option>`;
}

// The filter bar: search box, category chips, store and discount selects,
// sort select. The active state is always visible in the controls.
export function controls(deals, state) {
  const cats = categories(deals);
  const chips = cats
    .map(
      (c) =>
        `<button type="button" class="chip${c === state.cat ? " on" : ""}" data-cat="${escape(c)}">${escape(c)}</button>`,
    )
    .join("");
  return `<section class="controls" aria-label="Search and filters">
  <label class="search">Search deals
    <input id="q" type="search" value="${escape(state.q)}" placeholder="Try “airpods”, “TV”, “LEGO”…" autocomplete="off">
  </label>
  <div class="chips" role="group" aria-label="Category">${chips}</div>
  <div class="selects">
    <label>Store
      <select id="store">${stores(deals).map((s) => option(s, state.store)).join("")}</select>
    </label>
    <label>Min. discount
      <select id="min">${[0, 20, 30, 40, 50].map((m) => option(m, state.min, m === 0 ? "Any discount" : `${m}% off or more`)).join("")}</select>
    </label>
    <label>Sort
      <select id="sort">${SORTS.map((s) => option(s.id, state.sort, s.label)).join("")}</select>
    </label>
  </div>
</section>`;
}

// One deal card: product, store, sale price, usual price, discount, store
// link, check time, source and verdict — everything the finder promises.
export function card(d) {
  return `<article class="card verdict-${escape(d.verdict)}">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="cat">${escape(d.category)}</span>
  </div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s>
    <span class="off">${percentOff(d)}% off</span></p>
  <p class="saved">You save ${usd(dollarsSaved(d))}</p>
  <p class="verdict"><span class="badge">${escape(VERDICT_LABEL[d.verdict])}</span> ${escape(d.why)}</p>
  <p class="meta">Checked ${checkedWhen(d.checked)} · ${escape(d.source)}</p>
  <p class="actions">
    <a class="buy" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} ↗</a>
    <a href="#/deal/${encodeURIComponent(d.id)}">Details</a>
  </p>
</article>`;
}

export function statsBar(deals, shown) {
  const totalSaved = shown.reduce((sum, d) => sum + dollarsSaved(d), 0);
  const avgOff = shown.length
    ? Math.round(shown.reduce((sum, d) => sum + percentOff(d), 0) / shown.length)
    : 0;
  const newLows = shown.filter((d) => d.verdict === "new-low").length;
  return `<p class="stats"><strong>${shown.length}</strong> of <strong>${deals.length}</strong> deals shown ·
  <strong>${new Set(shown.map((d) => d.store)).size}</strong> stores ·
  <strong>${newLows}</strong> new lows ·
  avg <strong>${avgOff}% off</strong> · total saving <strong>${usd(totalSaved)}</strong> vs usual prices</p>`;
}

export function listView(deals, state) {
  return `<h1>Black Friday deals, checked today</h1>
<p class="lede">Real deals our agent found and price-checked on Friday 27 Nov 2026 — every one with its store, sale price, usual price, discount, store link, check time and an honest verdict.</p>
${controls(deals, state)}
<div id="results"></div>`;
}

export function detailView(d) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail verdict-${escape(d.verdict)}">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="cat">${escape(d.category)}</span>
  </div>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s>
    <span class="off">${percentOff(d)}% off</span></p>
  <p class="saved">You save ${usd(dollarsSaved(d))} against the usual price of ${usd(d.was)}.</p>
  <h2>Is it really a deal?</h2>
  <p class="verdict"><span class="badge">${escape(VERDICT_LABEL[d.verdict])}</span> ${escape(VERDICT_MEANING[d.verdict])}</p>
  <p>${escape(d.why)}</p>
  <h2>Where this was checked</h2>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Checked</dt><dd>${checkedWhen(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="actions"><a class="buy" href="${escape(d.url)}" rel="noopener">View at ${escape(d.store)} ↗</a></p>
  <p class="note">Prices change fast on Black Friday — the store page is the final word. This price was live in the source named above when we checked it.</p>
</article>`;
}

export function missingView() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
