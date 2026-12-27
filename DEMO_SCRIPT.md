# MoneyWise — 2–3 Minute Demo Video Script (IAIB 2026)

- **Target Runtime**: ~2 minutes 50 seconds (~390 spoken words at a natural 135–145 wpm pace)
- **Format**: Screen recording in a fresh incognito browser window (`1280×800` desktop + quick `390×844` mobile resize) with live voiceover and sound effects enabled

---

## 0:00 — Intro & Problem

**[Visual Cue]** Open the live MoneyWise URL in a clean incognito window. Show the clean launch state (`Ready for your real numbers`), `₹0` KPIs, **On-Device** badge, **Sound On** button, and the interactive 3D glass savings jar on the right.

> **Speaker:**
> "Hi, I'm Prabhas, and this is **MoneyWise** — a launch-ready pocket-money and savings tracker built for students. Most finance apps ask you to create an account, connect a bank card, or wade through complex spreadsheets. For students managing real cash allowances, canteen snacks, bus passes, and side gigs, that friction means they quit tracking in two days — and wonder where their pocket money went."

---

## 0:20 — Why It Helps Students

**[Visual Cue]** Click **1. Set Goal**, enter `Headphones` / `2000` / click `+30d` / **Save Goal**, then click the 3D WebGL savings jar and **Spin Jar** to trigger the glass clink SFX and orbit animation.

> **Speaker:**
> "MoneyWise opens straight to a clean personal ledger — zero login, zero demo clutter, and zero backend. Everything runs privately on your device, with tactile click, coin, and glass-jar sound effects synthesized live with the Web Audio API — and a one-tap **Sound On / Muted** toggle right in the header. Every rupee you save turns into golden coins stacking inside the interactive 3D vault."

---

## 0:50 — All Six Features (+ Bonus Highlights & Backup Tools)

**[Visual Cue]** Scroll smoothly through the Entry Form, Ledger History, Dashboard Charts, Smart Alerts, Bonus Trackers, and **Data & Backup** drawer while demonstrating each feature live.

> **Speaker:**
> "Let's walk through all six core features in action.
>
> First, **entry logging with strict validation**: in the Log Pocket Entry form, students record Date, Money In or Out, Category, Amount in rupees, and an optional Note. If I leave fields blank, enter zero or a negative number, or type an impossible date like `2026-02-30`, MoneyWise plays a gentle error tone and blocks it with inline feedback without corrupting saved data.
>
> Second, **newest-first persistence**: adding a valid entry — say ₹1,200 Money In for tutoring — plays a coin chime, drops a golden coin into the 3D vault, saves it at the top of the ledger in `localStorage`, and survives a full page reload.
>
> Third, **edit, delete, and instant filtering**: I can edit or delete any row, or filter the ledger by Money In or Out, category, date range, and live keyword search.
>
> Fourth and fifth, **the savings goal and live dashboard**: updating or clearing the goal immediately recalculates Total Received, Total Spent, Current Balance, the category breakdown donut chart, and the progress bar.
>
> Sixth, **dynamic date-based smart alerts**: every edit recalculates daily savings needed over the remaining days, top category percentage, and this-week spending over the last seven days.
>
> Beyond those six, MoneyWise includes all four bonus tools — **Monthly Budget**, **No-Spend Streak** (with honest untracked days), **6 Milestone Badges**, and a 100% client-side **Local Money Coach** — plus **Data & Backup** for optional display names, JSON/CSV export, validated JSON import, and 2-step Clear All Data."

---

## 2:00 — How Built + One Problem Solved

**[Visual Cue]** Toggle to mobile width (`390×844`) in DevTools to show the clean single-column layout and active 3D canvas, then briefly show the test suite or `sound.ts` / `storage.ts`.

> **Speaker:**
> "MoneyWise was built with React 18, TypeScript, Vite, Tailwind CSS, vanilla Three.js with OrbitControls, and zero-dependency Web Audio synthesis — verified with Vitest unit tests and Playwright end-to-end checks.
>
> One real engineering challenge we solved cleanly was **launching cleanly for real users without losing legacy data or introducing date drift**. We upgraded storage to `v2` so untouched old demo data is never shown to real users, while genuine `v1` records migrate safely, and we used strict local-calendar `YYYY-MM-DD` helpers so IST timezones never shift streak or 'This week' dates."

---

## 2:40 — What's Next

**[Visual Cue]** Return to the full desktop dashboard view with the active 3D jar and **Data & Backup** drawer open.

> **Speaker:**
> "Next, I'd love to add optional recurring allowance reminders, installable offline PWA support, and customizable spending categories. Thanks for watching — open MoneyWise and start tracking your real numbers with zero sign-up!"
