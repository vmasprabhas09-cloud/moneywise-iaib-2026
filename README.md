# MoneyWise — Student Pocket Money & Savings Tracker

> **Launch-Ready Edition (IAIB 2026 Screening Project)** • Playful editorial student ledger paired with an interactive 3D WebGL savings vault and tactile Web Audio sound effects. **Zero demo data on launch, zero login, zero backend, 100% client-side.**

![React 18](https://img.shields.io/badge/React-18-18181B?style=flat-square&logo=react&logoColor=B8F26B)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-18181B?style=flat-square&logo=typescript&logoColor=FFD84D)
![Three.js](https://img.shields.io/badge/Three.js-WebGL_3D-18181B?style=flat-square&logo=threedotjs&logoColor=FFFFFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-18181B?style=flat-square&logo=tailwindcss&logoColor=B8F26B)
![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub_Pages-18181B?style=flat-square&logo=github&logoColor=B8F26B)

---

## Overview: Problem & Solution

Students managing pocket money, canteen snacks, bus passes, study supplies, and small side gigs rarely stick with personal finance apps that demand sign-ups, bank links, or dense spreadsheets.

**MoneyWise** is built for **real daily use** from the moment it opens:
- **Clean Launch State**: Opens straight to a fresh, empty personal ledger (`₹0`, zero fake entries, optional name/goal/budget setup) — ready for real numbers in any browser with zero sign-up.
- **Tactile Sound & 3D Feedback**: Procedural **Web Audio API** sound effects (clicks, switches, coin chimes, glass jar clinks, save confirmations, gentle error bumps, and milestone fanfare) with a persistent **Sound On / Muted** toggle — paired with an interactive **3D WebGL Savings Vault** that fills with golden coins as your real goal progress grows.
- **Private Data Portability**: Everything stays locally in `localStorage` (`moneywise:v2:state`), with **Export JSON**, **Export CSV**, **Import JSON** (strictly validated), optional profile naming, and 2-step **Clear All Data** right inside **Data & Backup**.

---

## Live Demo & Repository

- **Live URL**: [https://vmasprabhas09-cloud.github.io/moneywise-iaib-2026/](https://vmasprabhas09-cloud.github.io/moneywise-iaib-2026/)
- **Public GitHub Repository**: [https://github.com/vmasprabhas09-cloud/moneywise-iaib-2026](https://github.com/vmasprabhas09-cloud/moneywise-iaib-2026)
- **Demo Video Script**: [`DEMO_SCRIPT.md`](DEMO_SCRIPT.md) (2–3 minute IAIB walkthrough script)
- **Deployment Config**: GitHub Pages (`gh-pages` branch, Vite `base: './'`) + optional [`netlify.toml`](netlify.toml)

---

## Features

### Core Features (F1–F6)
1. **F1 — Pocket Entry Logging & Strict Validation**: Log `Date` (`YYYY-MM-DD`), `Type` (`Money In` / `Money Out`), `Category`, `Amount (₹)`, and an optional `Note`. Rejects blank required fields, zero or negative numbers, sub-paisa amounts, malformed inputs, and impossible Gregorian dates (e.g., `2026-02-30`) with clear inline `role="alert"` errors and zero state corruption.
2. **F2 — Newest-First `localStorage` Persistence**: Transactions persist automatically under `moneywise:v2:state` in newest-first chronological order across reloads. Untouched legacy `v1` demo states are never carried forward, while real `v1` user entries migrate seamlessly.
3. **F3 — Edit, Delete, Filter & Search**: Inline edit or delete any transaction, and filter the ledger by type (`In`/`Out`), category, date range (`From` / `To`), and live keyword search across notes, categories, dates, and amounts.
4. **F4 — Savings Goal & Live Dashboard Totals**: Set or clear a custom goal title, target amount (`₹`), and target date (`YYYY-MM-DD`, with a quick `+30d` helper) while tracking **Money Received**, **Money Spent**, **Current Balance**, and a live goal progress bar.
5. **F5 — Category Spending Breakdown**: Interactive donut and horizontal bar chart calculating share percentages and rupee totals across all `Money Out` categories.
6. **F6 — Dynamic Date-Based Smart Alerts**: Automatically recalculates alerts on every state change, including **daily savings needed** (`amount remaining / remaining days`), **top spending category %**, **This week** spend (strictly the last 7 days including today), and monthly budget/balance health.

### Bonus Features (All 4 Included)
- **Monthly Spending Budget Tracker**: Set, update, or clear a monthly spending cap (`₹`) with live usage percentage, remaining rupee allowance, and `On Track` / `Caution` / `Over Budget` status indicators.
- **No-Spend Streak Tracker**: Tracks consecutive days without `Money Out` transactions (current streak, best streak, and a 7-day strip that honestly marks untracked days `–` until you log your first entry).
- **Savings Milestones & Badges**: Unlocks 6 achievement badges automatically from real ledger behavior (`First Entry`, `Quarter Way`, `Halfway Hero`, `Goal Crusher`, `Streak Keeper`, and `Budget Boss`).
- **Client-Side Local Money Coach**: Pure statistical & rule-based analyzer (zero external APIs or keys) offering week-over-week spend comparison, a 20% top-category trim simulation, pace verdicts, and interactive Q&A chips.

### Tactile Sound Effects & Data Portability
- **Zero-Dependency Web Audio SFX (`src/lib/sound.ts`)**: Synthesized crisp mechanical click, toggle switch, bright coin chime (`Money In`), soft wooden drop (`Money Out`), save confirmation, paper-swipe delete, gentle error bump, glass jar clink, and milestone arpeggio. Unlocks strictly on first user gesture, respects `prefers-reduced-motion` when unset, and saves mute preference in `moneywise:v1:sound`.
- **Data & Backup Drawer**: Set an optional display name, download a full **JSON backup** or **CSV spreadsheet**, restore a validated **JSON backup** (supports both `v2` and `v1`), or reset everything with a safe 2-step **Clear All Data** confirmation.

### Security, Mandatory Entry Gate & Google Sign-In
- **Mandatory Pre-Entry Gate (`src/components/security/AuthEntryGate.tsx`)**: Every fresh browser session requires passing **Cloudflare Turnstile** verification first, then choosing **Login as Guest** or **Login with Google** before the dashboard mounts. Sessions live strictly in `sessionStorage` and revalidate against the Worker on reload.
- **Cloudflare Turnstile + Dedicated Security Worker (`worker/src/index.js`)**: Deployed at `https://moneywise-security-api.vmasprabhas09.workers.dev` (public sitekey `0x4AAAAAAHEDtslpxUUp3s1p`; server secrets stored exclusively in Cloudflare Worker secrets). Enforces canonical server-side `siteverify`, strict `Origin`/CORS allowlist, hostname-to-origin replay protection, per-IP sliding-window rate limiting (`429 + Retry-After`), honeypot traps, bounded payload size (`4 KB`), and short-lived HMAC-SHA256 session passes (`15 min` TTL).
- **Google Sign-In (`src/lib/firebaseAuth.ts`)**: Powered by Firebase Authentication (`moneywise-prabhas-2026`, configured via `VITE_FIREBASE_*` env vars — see `.env.example`). Users can enter via **Login as Guest** or **Login with Google**, switch accounts, or sign out/lock back to the entry gate anytime.
- **Browser & Export Hardening**: Strict **Content Security Policy (CSP)** and referrer policy in `index.html`, HTTP security headers in `public/_headers` & `netlify.toml`, **CWE-1236 CSV formula-injection neutralization**, prototype-pollution & 2 MB / 5,000-entry guards on JSON backup imports, plus honeypot & burst-throttle checks on entry submissions.

### Interactive 3D WebGL Savings Vault
- Built with vanilla **Three.js + OrbitControls** inside a responsive container (`360px` desktop, `280px` mobile) with graceful SVG fallback if WebGL is unavailable.
- Features a student desk mat, glass savings jar, golden coin stack scaled to goal progress (`0–16` coins), status ring colored by monthly budget health (cobalt blue when unset), raycast hover/click bounce with glass clink sound, **Reset View** & **Spin Jar** buttons, and live transaction impulse animations.

---

## Screenshots

### Fresh Launch State (Zero Demo Data) (`1280×800`)
![MoneyWise Fresh Real-User Launch View](docs/screenshots/desktop-launch.png)

### Active Dashboard & 3D WebGL Vault (`1280×800`)
![MoneyWise Desktop Dashboard and 3D Vault](docs/screenshots/desktop-dashboard.png)

### Entry Form & Filterable Ledger History (`1280×800`)
![MoneyWise Entry Form and Ledger History](docs/screenshots/desktop-ledger.png)

### Mobile Responsive Experience (`390×844`)
![MoneyWise Mobile Responsive View](docs/screenshots/mobile-dashboard.png)

---

## Tools, AI Agents, Libraries & Platforms Used

| Category | Tool / Library | Role in MoneyWise |
| --- | --- | --- |
| **AI Coding Agent** | Antigravity / Gemini | Architecture planning, implementation, sound synthesis, test authoring, and documentation |
| **UI Framework** | React `^18.3.1` (`react`, `react-dom`) | Component-driven UI state and responsive dashboard rendering |
| **Language** | TypeScript `^5.6.3` | Strict static typing for domain models, validation, backup migration, and analytics |
| **Build Tool** | Vite `^6.0.0` + `@vitejs/plugin-react` `^4.3.4` | Fast local dev server and optimized static production bundling |
| **Styling** | Tailwind CSS `^3.4.15`, PostCSS `^10.4.49`, Autoprefixer `^10.4.20` | Playful editorial zine aesthetic, responsive grid layout, and utility tokens |
| **Typography** | Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`) | Editorial display headings, legible UI copy, and tabular rupee figures |
| **3D Graphics** | Three.js `^0.170.0` (`@types/three`) + `OrbitControls` | Interactive 3D WebGL desk jar, coin stack, raycasting, and impulse animations |
| **Audio** | Browser Web Audio API (`src/lib/sound.ts`) | Zero-dependency procedural clicking, coin chime, jar clink, and feedback SFX |
| **Security & Anti-Bot** | Cloudflare Turnstile + Cloudflare Workers (`worker/src/index.js`) | Managed bot verification, server-side `siteverify`, CORS/hostname binding, rate limiting, HMAC passes |
| **Optional Auth** | Firebase Authentication (`firebase` Web SDK) | Optional Turnstile-gated Google Sign-In when `VITE_FIREBASE_*` env vars are configured |
| **Icons** | Lucide React `^0.460.0` | Crisp UI icons across KPI cards, sound toggle, backup drawer, alerts, and ledger actions |
| **Unit Testing** | Vitest `^3.0.0` | Deterministic unit tests for date math, INR formatting, validation, backups, migration, sound prefs, alerts, streaks, and coach logic |
| **E2E & Visual Testing** | Playwright `^1.49.0` (`@playwright/test`) | Headless browser tests for clean launch, persistence, backups, validation, sound toggle, WebGL status, desktop/mobile overflow, and screenshots |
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
- Opens cleanly with **no pre-loaded demo data**. All user records are stored exclusively in the browser's `localStorage` (`moneywise:v2:state`), with mute preference stored in `moneywise:v1:sound`.
- Users can export JSON/CSV backups, restore JSON backups, or wipe all local data anytime.
- There is **no backend server, no authentication, no analytics tracker, and zero API keys, tokens, or secrets** anywhere in this repository.
