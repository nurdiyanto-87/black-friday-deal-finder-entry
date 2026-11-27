// DealBeacon: wiring for the deal finder. Reads the filter state from the
// hash (so a filtered view is shareable), renders the list or one deal,
// and re-renders live as the shopper types or picks a filter.
//
//   #/                                   the list, filters from ?q=&cat=&store=&min=&sort=
//   #/deal/<id>                          one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { defaultState, applyFilters, sortDeals } from "./filters.js";
import { listView, detailView, missingView, statsBar, card } from "./render.js";

const app = document.getElementById("app");

// Parse "#/?q=airpods&cat=Audio" into a filter state.
function stateFromHash() {
  const state = defaultState();
  const query = location.hash.match(/^#\/\?(.+)$/);
  if (!query) return state;
  for (const [key, value] of new URLSearchParams(query[1])) {
    if (key === "q") state.q = value;
    if (key === "cat") state.cat = value;
    if (key === "store") state.store = value;
    if (key === "min") state.min = Number(value) || 0;
    if (key === "sort") state.sort = value;
  }
  return state;
}

// Write the current state back to the hash, so back/forward and sharing work.
function stateToHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "All") params.set("cat", state.cat);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort !== "best") params.set("sort", state.sort);
  const text = params.toString();
  history.replaceState(null, "", text ? `#/?${text}` : "#/");
}

// The results block (stats line + grid) for the current state.
function resultsHTML(state) {
  const shown = sortDeals(applyFilters(deals, state), state.sort);
  const body =
    shown.length === 0
      ? `<p class="empty">No deal matches those filters. <button type="button" id="clear">Clear all filters</button></p>`
      : `<div class="grid">${shown.map(card).join("")}</div>`;
  return `${statsBar(deals, shown)}${body}`;
}

function wireClearButton(state) {
  const clear = app.querySelector("#clear");
  if (clear) {
    clear.addEventListener("click", () => {
      Object.assign(state, defaultState());
      stateToHash(state);
      render();
    });
  }
}

function renderList(state) {
  app.innerHTML = listView(deals, state);
  document.querySelector("#results").innerHTML = resultsHTML(state);

  const search = app.querySelector("#q");
  search.addEventListener("input", () => {
    state.q = search.value;
    stateToHash(state);
    document.querySelector("#results").innerHTML = resultsHTML(state);
    wireClearButton(state);
  });
  app.querySelector("#store").addEventListener("change", (e) => {
    state.store = e.target.value;
    stateToHash(state);
    render();
  });
  app.querySelector("#min").addEventListener("change", (e) => {
    state.min = Number(e.target.value);
    stateToHash(state);
    render();
  });
  app.querySelector("#sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    stateToHash(state);
    render();
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.cat = chip.dataset.cat;
      stateToHash(state);
      render();
    });
  });
  wireClearButton(state);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealBeacon`;
    app.innerHTML = found ? detailView(found) : missingView();
  } else {
    document.title = "DealBeacon — Black Friday deals, checked today";
    renderList(stateFromHash());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
