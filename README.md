# black-friday-deal-finder-entry

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/nurdiyanto-87/black-friday-deal-finder-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/nurdiyanto-87/black-friday-deal-finder-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**DealBeacon** — a Black Friday deal finder with 35 real deals, each found and price-checked by an AI agent on Friday 27 Nov 2026. Every deal shows its product, store, sale price, usual price, discount, a link to the product at that store, when the price was checked, and an honest verdict (New low / Strong deal / Routine sale / Inflated list) with the evidence behind it. Search, category chips, store and minimum-discount filters, and four sorts (best first, biggest %, most saved, lowest price) all work live, and each deal has its own detail page. Built for make.fun's "Build the best real Black Friday deal finder" bounty ($250 in USDC).

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network: `app/` is plain static files (vanilla JS, no libraries), and it works offline in a desktop browser and on a phone.

## Layout

- `app/index.html` — the page; loads `app/main.js`
- `app/style.css` — the whole design: navy + amber, card grid, phone layout
- `app/data.js` — the 35 checked deals: product, store, category, sale and usual price, store link, check time, source, verdict and evidence
- `app/verdict.js` — discount math and the verdict labels
- `app/filters.js` — search, filter and sort (pure functions)
- `app/render.js` — one renderer per view: list, deal detail, cards, controls
- `app/main.js` — hash router, filter state in the URL, live search
- `main.ts` — hands `app/` + `screenshots/` to `/output` with a dossier
- `screenshots/` — real renders of the site running in a browser

---

<sub>Entered on [make.fun](https://make.fun/?ref=9ydfnnbk&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
