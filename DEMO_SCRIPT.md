# MoneyWise — 2–3 Minute Demo Video Script (IAIB 2026)

- **Target Runtime**: ~2 minutes 50 seconds (~385 spoken words at a natural 135–145 wpm pace)
- **Format**: Screen recording in a fresh incognito browser window (`1280×800` desktop + quick `390×844` mobile resize) with live voiceover

---

## 0:00 — Intro & Problem

**[Visual Cue]** Open the live MoneyWise URL in a clean incognito window. Show the editorial masthead (`MoneyWise • Student Edition`), Kabir's dashboard KPIs, and the interactive 3D glass savings jar on the right.

> **Speaker:**
> "Hi, I'm Prabhas, and this is **MoneyWise** — a pocket-money and savings tracker built for students. Most finance apps ask you to create an account, connect a bank card, or wade through complex spreadsheets. For students managing cash allowances, canteen snacks, bus passes, and side gigs, that friction means they quit tracking in two days — and wonder where their pocket money went."

---

## 0:20 — Why It Helps Students

**[Visual Cue]** Hover and drag the 3D WebGL savings jar to orbit, click **Spin Jar**, and point to the `Headphones • 54%` HUD badge and Kabir's `₹1,080` balance.

> **Speaker:**
> "MoneyWise opens straight into action with zero login and zero backend. Everything runs locally in your browser using sample student data — Kabir saving ₹2,000 for headphones by 31 January — so any student can test it immediately, see their real balance, and turn abstract savings into a visual 3D jar that fills up with golden coins as they get closer to their goal."

---

## 0:50 — All Six Features (+ Bonus Highlights & 3D Scene)

**[Visual Cue]** Scroll smoothly through the Entry Form, Ledger History, Dashboard Charts, and Smart Alerts while demonstrating each feature live.

> **Speaker:**
> "Let's walk through all six core features in action.
>
> First, **entry logging with strict validation**: in the Log Pocket Entry form, students record Date, Money In or Out, Category, Amount in rupees, and an optional Note. If I leave the amount blank, enter zero or a negative number, or type an impossible date like `2026-02-30`, MoneyWise blocks it with clear inline feedback without touching saved data.
>
> Second, **newest-first persistence**: adding a valid entry — say ₹150 Money In for tutoring — drops a new golden coin into the 3D vault, saves it at the top of the ledger in `localStorage`, and survives a full page reload.
>
> Third, **edit, delete, and instant filtering**: I can edit or delete any row, or filter the ledger by Money In or Out, category, date range, and live keyword search.
>
> Fourth and fifth, **the savings goal and live dashboard**: updating the target amount or date immediately recalculates Total Received, Total Spent, Current Balance, the category breakdown chart, and the goal progress bar.
>
> Sixth, **dynamic date-based smart alerts**: every edit recalculates daily savings needed over the remaining days, top category percentage, and this-week spending over the last seven days.
>
> On top of those six, MoneyWise includes all four bonus tools: a **Monthly Budget Tracker**, a **No-Spend Streak** counter, **Milestone Badges**, and a 100% client-side **Local Money Coach** that analyzes your own ledger with zero API keys."

---

## 2:00 — How Built + One Problem Solved

**[Visual Cue]** Toggle to mobile width (`390×844`) in DevTools or browser view to show the clean single-column layout and active 3D canvas, then briefly show the test suite or code highlight.

> **Speaker:**
> "MoneyWise was built with React 18, TypeScript, Vite, Tailwind CSS, and vanilla Three.js with OrbitControls, verified with Vitest unit tests and Playwright end-to-end checks.
>
> One real engineering bug we solved cleanly was **local-calendar timezone drift and strict date validation**. Calling `toISOString()` in non-UTC timezones like IST shifts midnight dates backward by a day, which silently breaks 'This week' windows and streak counts, while naive `Date` parsing silently turns `Feb 30` into March 2. We built pure calendar helpers that format local `YYYY-MM-DD` fields, compute day deltas in UTC midnight space, and verify round-trip Gregorian fields — alongside a `ResizeObserver`-managed WebGL scene with full resource disposal."

---

## 2:40 — What's Next

**[Visual Cue]** Return to the full desktop dashboard view and click **Reset Demo Data** so the clean `54%` jar sits front and center.

> **Speaker:**
> "Next, I'd love to add optional JSON export and import so students can back up or switch devices while staying 100% private, plus custom recurring allowance reminders. Thanks for watching — try MoneyWise live right now with zero sign-up!"
