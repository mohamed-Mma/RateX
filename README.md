<div align="center">

<img src="assets/banner.svg" alt="RateX — currency exchange dashboard" width="100%"/>

<br/>

[![Live Demo](https://img.shields.io/badge/▶_LIVE_DEMO-B6F23C?style=for-the-badge&labelColor=000000)](https://mohamed-mma.github.io/RateX/)
[![React](https://img.shields.io/badge/REACT_18-90A8ED?style=for-the-badge&logo=react&logoColor=000&labelColor=000000)](https://react.dev)
[![Vite](https://img.shields.io/badge/VITE_5-FFC900?style=for-the-badge&logo=vite&logoColor=000&labelColor=000000)](https://vitejs.dev)
[![Recharts](https://img.shields.io/badge/RECHARTS-FF90E8?style=for-the-badge&labelColor=000000)](https://recharts.org)
[![License: MIT](https://img.shields.io/badge/LICENSE-MIT-B6F23C?style=for-the-badge&labelColor=000000)](LICENSE)
[![Deploy](https://img.shields.io/github/actions/workflow/status/mohamed-Mma/RateX/deploy.yml?style=for-the-badge&label=PAGES&labelColor=000000&color=FFC900)](https://github.com/mohamed-Mma/RateX/actions)

**No backend. No API keys. No database. Just rates.**

</div>

<img src="assets/divider.svg" width="100%" alt=""/>

<img src="assets/h-about.svg" alt="ABOUT" height="64"/>

**RateX** is a fast, fully static currency exchange dashboard. Convert between ~200 currencies, crypto and metals, explore interactive history charts, browse the whole market and travel back to any date — all straight from your browser using the free, keyless [Frankfurter](https://frankfurter.dev) API.

> 🟨 Dark mode by default · 🌗 Light mode included · 📴 Works offline after the first visit · ♿ Keyboard & screen-reader friendly

<img src="assets/h-features.svg" alt="FEATURES" height="64"/>

| | Feature | Details |
|---|---|---|
| 🔁 | **Instant converter** | Amount → result with live rate, inverse rate and publish date |
| 🔎 | **Smart currency picker** | Search by code, currency or country · flags · full keyboard support (↑ ↓ Enter Esc) |
| 📈 | **Interactive charts** | Recharts area chart · tooltips · 1M / 3M / 6M / 1Y / 5Y · latest, change, high, low |
| 🃏 | **Rate cards** | One-tap cards for the most popular quotes |
| 🗂️ | **Market table** | Every rate for any base · filter Fiat / Crypto / Metals · search |
| ⏪ | **Time machine** | Pick any date since 1999 and compare with today |
| 💾 | **Remembers you** | Theme, pair, amount and chart range saved in `localStorage` |
| ⚡ | **Fast** | Code-splitting + lazy loading · request de-duplication · 2-layer cache · service worker |
| 🛡️ | **Safe** | Zero secrets in the bundle · graceful errors · loading skeletons |

<img src="assets/h-api.svg" alt="API ENDPOINTS" height="64"/>

All data comes from **Frankfurter v2** — no key required, CORS enabled.

| # | What | Endpoint |
|---|------|----------|
| 1 | All rates | `https://api.frankfurter.dev/v2/rates` |
| 2 | All rates vs USD | `https://api.frankfurter.dev/v2/rates?base=USD` |
| 3 | USD → EGP | `https://api.frankfurter.dev/v2/rate/USD/EGP` |
| 4 | Available currencies | `https://api.frankfurter.dev/v2/currencies` |
| 5 | Rates on a date | `https://api.frankfurter.dev/v2/rates?date=2026-12-01` |
| 6 | USD → EGP history | `https://api.frankfurter.dev/v2/rates?from=2026-01-01&to=2026-12-01&base=USD&quotes=EGP` |

All six live in one file: [`src/api/frankfurter.js`](src/api/frankfurter.js).

<img src="assets/h-start.svg" alt="QUICK START" height="64"/>

```bash
git clone https://github.com/mohamed-Mma/RateX.git
cd RateX
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to ./dist
npm run preview    # test the production build locally
```

Requires **Node.js 18+**.

<img src="assets/h-deploy.svg" alt="DEPLOY TO GITHUB PAGES" height="64"/>

1. Push this project to `https://github.com/mohamed-Mma/RateX` (branch **`main`**).
2. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push again (or run the workflow manually from the **Actions** tab). Your site goes live at  
   **`https://mohamed-mma.github.io/RateX/`**

How it works on Pages with zero server config:

- `vite.config.js` uses `base: './'` → every asset path is relative, so it works under `/RateX/` or any custom domain.
- It's a single-page app with no router; the workflow also copies `index.html` → `404.html` as a safety net.
- `.github/workflows/deploy.yml` installs, builds (`npm run build` → `dist`) and publishes automatically on every push.

> 💡 Tip: after your first local `npm install`, commit the generated `package-lock.json` — the workflow will then use the faster, reproducible `npm ci`.

<img src="assets/h-structure.svg" alt="PROJECT STRUCTURE" height="64"/>

```text
RateX/
├─ .github/workflows/deploy.yml   # auto-deploy to GitHub Pages
├─ public/                        # favicon, manifest, service worker
├─ assets/                        # animated README graphics
├─ src/
│  ├─ api/frankfurter.js          # the 6 endpoints + caching + error handling
│  ├─ components/                 # Converter, CurrencySelect, HistoryChart, MarketTable…
│  ├─ hooks/                      # useLocalStorage, useAsync
│  ├─ lib/                        # formatting, currency → country map
│  ├─ App.jsx · main.jsx · styles.css
├─ index.html · vite.config.js · package.json
└─ LICENSE · NOTICE · THIRD_PARTY_LICENSES.md · CODE_OF_CONDUCT.md · CONTRIBUTING.md · SECURITY.md
```

<img src="assets/h-license.svg" alt="LICENSES" height="64"/>

| File | Purpose |
|------|---------|
| [`LICENSE`](LICENSE) | RateX source code — **MIT** |
| [`NOTICE`](NOTICE) | Attribution & project origin |
| [`THIRD_PARTY_LICENSES.md`](THIRD_PARTY_LICENSES.md) | Licenses of React, Vite, Recharts, Frankfurter, FlagCDN |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) | Community standards |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute |
| [`SECURITY.md`](SECURITY.md) | How to report vulnerabilities |

<img src="assets/h-credits.svg" alt="CREDITS AND DISCLAIMER" height="64"/>

- Exchange-rate data: [Frankfurter](https://frankfurter.dev) (reference rates from central banks and market sources).
- Flag images: [FlagCDN](https://flagcdn.com).
- Started life as a fork of [flight/currency-converter](https://github.com/flight/currency-converter); see [`NOTICE`](NOTICE).

> ⚠️ **Disclaimer:** RateX is for information only. Rates are reference rates, not trading quotes, and are not financial advice. Banks and exchanges will apply their own rates and fees.

<img src="assets/divider.svg" width="100%" alt=""/>

<div align="center">

### 🇪🇬 بالعربي

**RateX** موقع ثابت (Static) لأسعار العملات: تحويل فوري، رسوم بيانية تفاعلية، وأسعار تاريخية. من غير سيرفر ولا مفاتيح API.  
`npm install` ثم `npm run dev` للتشغيل، وبمجرد الرفع على `main` بيتنشر تلقائيًا على GitHub Pages.

**Made with ♥ by [mohamed-Mma](https://github.com/mohamed-Mma)**

</div>
