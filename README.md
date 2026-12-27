# MoneyWise — Student Pocket Money & Savings Tracker

> **IAIB 2026 Screening Project** • Playful editorial student ledger paired with an interactive 3D WebGL savings vault. **Zero login, zero backend, 100% client-side.**

![React 18](https://img.shields.io/badge/React-18-18181B?style=flat-square&logo=react&logoColor=B8F26B)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-18181B?style=flat-square&logo=typescript&logoColor=FFD84D)
![Three.js](https://img.shields.io/badge/Three.js-WebGL_3D-18181B?style=flat-square&logo=threedotjs&logoColor=FFFFFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-18181B?style=flat-square&logo=tailwindcss&logoColor=B8F26B)
![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub_Pages-18181B?style=flat-square&logo=github&logoColor=B8F26B)

---

## Overview: Problem & Solution

Students managing pocket money, canteen snacks, bus passes, study supplies, and small side gigs rarely stick with personal finance apps that demand sign-ups, bank links, or dense spreadsheets.

**MoneyWise** solves that with an instant-open, notebook-inspired ledger that works in any fresh incognito browser window:
- **Zero Friction**: Opens pre-seeded with fictional student data (**Kabir** saving **₹2,000** for **Headphones** by **31 January**) — editable or resettable in one click.
- **Tactile Motivation**: Pairs live financial analytics with an interactive **3D WebGL Savings Vault** where golden coins fill up as goal progress rises.
- **Instant Clarity**: Every entry, edit, or deletion immediately updates totals, charts, goal pace, smart alerts, streaks, badges, and local coaching insights.

---

## Live Demo & Repository

- **Live URL**: [https://vmasprabhas09-cloud.github.io/moneywise-iaib-2026/](https://vmasprabhas09-cloud.github.io/moneywise-iaib-2026/)
- **Public GitHub Repository**: [https://github.com/vmasprabhas09-cloud/moneywise-iaib-2026](https://github.com/vmasprabhas09-cloud/moneywise-iaib-2026)
- **Demo Video Script**: [`DEMO_SCRIPT.md`](DEMO_SCRIPT.md) (2–3 minute IAIB walkthrough script)
- **Deployment Config**: GitHub Pages (`gh-pages` branch, Vite `base: './'`) + optional [`netlify.toml`](netlify.toml)

---

## Features

### Core Features (F1–F6)
1. **F1 — Pocket Entry Logging & Strict Validation**: Log `Date` (`YYYY-MM-DD`), `Type` (`Money In` / `Money Out`), `Category`, `Amount (₹)`, and an optional `Note`. Rejects blank required fields, zero or negative numbers, malformed amounts, and impossible Gregorian dates (e.g., `2026-02-30`) with clear inline `role="alert"` errors and zero state corruption.
2. **F2 — Newest-First `localStorage` Persistence**: Transactions persist automatically under `moneywise:v1:state` in newest-first chronological order across reloads, while preserving empty-ledger states (`[]`) and offering a **Reset Demo Data** button.
3. **F3 — Edit, Delete, Filter & Search**: Inline edit or delete any transaction, and filter the ledger by type (`In`/`Out`), category, date range (`From` / `To`), and live keyword search across notes, categories, dates, and amounts.
4. **F4 — Savings Goal & Live Dashboard Totals**: Set a custom goal title, target amount (`₹`), and target date (`YYYY-MM-DD`) while tracking **Money Received**, **Money Spent**, **Current Balance**, and a live goal progress bar.
5. **F5 — Category Spending Breakdown**: Interactive spending-by-category chart calculating share percentages and rupee totals across all `Money Out` categories.
6. **F6 — Dynamic Date-Based Smart Alerts**: Automatically recalculates alerts on every state change, including **daily savings needed** (`amount remaining / remaining days`), **top spending category %**, **This week** spend (strictly the last 7 days including today), and monthly budget/balance health.

### Bonus Features (All 4 Included)
- **Monthly Spending Budget Tracker**: Editable monthly spending cap (`₹`) with live usage percentage, remaining rupee allowance, and `On Track` / `Caution` / `Over Budget` status indicators.
- **No-Spend Streak Tracker**: Tracks consecutive days without `Money Out` transactions (current streak, best streak, and a 7-day interactive dot strip).
- **Savings Milestones & Badges**: Unlocks 6 achievement badges automatically from ledger behavior (`First Entry`, `Quarter Way`, `Halfway Hero`, `Goal Crusher`, `Streak Keeper`, and `Budget Boss`).
- **Client-Side Local Money Coach**: Pure statistical & rule-based analyzer (zero external APIs or keys) offering week-over-week spend comparison, a 20% top-category trim simulation, pace verdicts, and interactive Q&A chips.

### Interactive 3D WebGL Savings Vault
- Built with vanilla **Three.js + OrbitControls** inside a responsive container (`360px` desktop, `280px` mobile) with graceful SVG fallback if WebGL is unavailable.
- Features a student desk mat, glass savings jar, golden coin stack scaled to goal progress (`0–16` coins), status ring colored by monthly budget health, raycast hover/click bounce, **Reset View** & **Spin Jar** buttons, and live transaction impulse animations.

---

## Screenshots

### Desktop Dashboard & 3D WebGL Vault (`1280×800`)
![MoneyWise Desktop Dashboard and 3D Vault](docs/screenshots/desktop-dashboard.png)

### Entry Form & Filterable Ledger History (`1280×800`)
![MoneyWise Entry Form and Ledger History](docs/screenshots/desktop-ledger.png)

### Mobile Responsive Experience (`390×844`)
![MoneyWise Mobile Responsive View](docs/screenshots/mobile-dashboard.png)

---

## Tools, AI Agents, Libraries & Platforms Used

| Category | Tool / Library | Role in MoneyWise |
| --- | --- | --- |
| **AI Coding Agent** | Antigravity / Gemini | Architecture planning, implementation, test authoring, and documentation |
| **UI Framework** | React `^18.3.1` (`react`, `react-dom`) | Component-driven UI state and responsive dashboard rendering |
| **Language** | TypeScript `^5.6.3` | Strict static typing for domain models, validation, and analytics |
| **Build Tool** | Vite `^6.0.0` + `@vitejs/plugin-react` `^4.3.4` | Fast local dev server and optimized static production bundling |
| **Styling** | Tailwind CSS `^3.4.15`, PostCSS `^10.4.49`, Autoprefixer `^10.4.20` | Playful editorial zine aesthetic, responsive grid layout, and utility tokens |
| **Typography** | Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`) | Editorial display headings, legible UI copy, and tabular rupee figures |
| **3D Graphics** | Three.js `^0.170.0` (`@types/three`) + `OrbitControls` | Interactive 3D WebGL desk jar, coin stack, raycasting, and impulse animations |
| **Icons** | Lucide React `^0.460.0` | Crisp UI icons across KPI cards, alerts, badges, and ledger actions |
| **Unit Testing** | Vitest `^3.0.0` | Deterministic unit tests for date math, INR formatting, validation, alerts, streaks, and coach logic |
| **E2E & Visual Testing** | Playwright `^1.49.0` (`@playwright/test`) | Headless browser tests for persistence, validation, WebGL status, desktop/mobile overflow, and screenshots |
| **Version Control** | Git & GitHub | Source control and public repository hosting |
| **Live Hosting** | GitHub Pages (plus [`netlify.toml`](netlify.toml) support) | Public static HTTPS hosting with instant incognito access |

---

## Quickstart & Verification

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Typecheck and build production bundle (outputs to dist/)
npm run build

# 4. Run Vitest unit tests
npm test

# 5. Run Playwright end-to-end & responsive WebGL tests
npx playwright test
```

---

## Privacy & Zero-Secrets Statement

MoneyWise is **100% client-side**:
- All user data is stored exclusively in the browser's `localStorage` (`moneywise:v1:state`).
- Default pre-loaded data belongs strictly to a fictional student (**Kabir**).
- There is **no backend server, no authentication, no analytics tracker, and zero API keys, tokens, or secrets** anywhere in this repository.
