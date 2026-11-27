// Search, filter and sort: pure functions over the deal list, so the list
// view and the counts always agree.

import { percentOff, dollarsSaved, VERDICT_RANK } from "./verdict.js";

// The filter state the URL hash carries: q (search text), cat (category),
// store, min (minimum discount %), sort.
export function defaultState() {
  return { q: "", cat: "All", store: "All", min: 0, sort: "best" };
}

export function categories(deals) {
  return ["All", ...new Set(deals.map((d) => d.category))];
}

export function stores(deals) {
  return ["All", ...new Set(deals.map((d) => d.store))];
}

// Text search across title, store and category.
export function matchesQuery(deal, q) {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return `${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(needle);
}

// Apply every active filter. Returns a new array, in data order.
export function applyFilters(deals, state) {
  return deals.filter(
    (d) =>
      matchesQuery(d, state.q) &&
      (state.cat === "All" || d.category === state.cat) &&
      (state.store === "All" || d.store === state.store) &&
      percentOff(d) >= state.min,
  );
}

// Sort keys: best (verdict, then discount), discount, saved, price.
export const SORTS = [
  { id: "best", label: "Best deals first" },
  { id: "discount", label: "Biggest % off" },
  { id: "saved", label: "Most dollars saved" },
  { id: "price", label: "Lowest price" },
];

export function sortDeals(shown, sort) {
  const list = [...shown];
  if (sort === "discount") return list.sort((a, b) => percentOff(b) - percentOff(a));
  if (sort === "saved") return list.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  if (sort === "price") return list.sort((a, b) => a.price - b.price);
  return list.sort(
    (a, b) => VERDICT_RANK[b.verdict] - VERDICT_RANK[a.verdict] || percentOff(b) - percentOff(a),
  );
}
