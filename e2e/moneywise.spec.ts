import fs from 'node:fs';
import path from 'node:path';
import { expect, Page, test } from '@playwright/test';

const STORAGE_KEY = 'moneywise:v2:state';
const SOUND_PREF_KEY = 'moneywise:v1:sound';

interface ErrorMonitor {
  consoleErrors: string[];
  pageErrors: string[];
  assertClean: () => void;
}

function attachErrorMonitor(page: Page): ErrorMonitor {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  page.on('requestfailed', (req) => {
    failedRequests.push(`${req.url()} (${req.failure()?.errorText ?? 'unknown'})`);
  });

  return {
    consoleErrors,
    pageErrors,
    assertClean: () => {
      expect(
        consoleErrors,
        `Expected zero console errors, saw: ${consoleErrors.join(' | ')}; failedRequests: ${failedRequests.join(' | ')}`
      ).toEqual([]);
      expect(
        pageErrors,
        `Expected zero uncaught page errors, saw: ${pageErrors.join(' | ')}`
      ).toEqual([]);
    },
  };
}

async function getBrowserTodayIso(page: Page): Promise<string> {
  return page.evaluate(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  });
}

async function addBrowserCalendarDays(
  page: Page,
  isoDate: string,
  deltaDays: number
): Promise<string> {
  return page.evaluate(
    ({ baseIso, delta }) => {
      const [y, m, d] = baseIso.split('-').map(Number);
      const dt = new Date(Date.UTC(y, m - 1, d + delta));
      const year = dt.getUTCFullYear();
      const month = String(dt.getUTCMonth() + 1).padStart(2, '0');
      const day = String(dt.getUTCDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    { baseIso: isoDate, delta: deltaDays }
  );
}

async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const dims = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(dims.scrollWidth).toBeLessThanOrEqual(dims.innerWidth);
}

async function readStoredStateRaw(page: Page): Promise<string | null> {
  return page.evaluate((key) => window.localStorage.getItem(key), STORAGE_KEY);
}

/**
 * Intercepts Turnstile script & Worker verification strictly inside Playwright tests
 * so E2E tests verify the real gate & app flow with zero backdoors in production code.
 */
async function mockTurnstileAndPassGateAsGuest(page: Page): Promise<void> {
  await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: `
        window.turnstile = {
          render: function(el, opts) {
            el.innerHTML = '<div data-testid="mock-turnstile-ok">Verified</div>';
            setTimeout(function() { opts.callback('e2e-turnstile-token'); }, 30);
            return 'mock-widget-1';
          },
          reset: function() {},
          remove: function() {}
        };
      `,
    });
  });

  await page.route('https://moneywise-security-api.vmasprabhas09.workers.dev/api/verify-turnstile', async (route) => {
    const reqUrl = new URL(page.url());
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        verified: true,
        action: 'auth_gate',
        hostname: reqUrl.hostname,
        expiresAt: Date.now() + 15 * 60 * 1000,
        verificationToken: 'e2e.verified.pass',
      }),
    });
  });

  await page.route('https://moneywise-security-api.vmasprabhas09.workers.dev/api/verify-session', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ valid: true, action: 'auth_gate', expiresAt: Date.now() + 15 * 60 * 1000 }),
    });
  });
}

async function openAppAsVerifiedGuest(page: Page): Promise<void> {
  await mockTurnstileAndPassGateAsGuest(page);
  await page.goto('./');
  await expect(page.getByTestId('auth-entry-gate')).toBeVisible();
  await expect(page.getByTestId('gate-human-verified')).toBeVisible();
  await page.getByTestId('enter-guest-btn').click();
  await expect(page.getByTestId('kpi-received')).toBeVisible();
}

test.describe('MoneyWise Launch-Ready E2E Suite', () => {
  test('0. Mandatory entry gate blocks app until Turnstile passes and user picks Guest or Google', async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('./');

    // Without completing Turnstile, gate is visible, main app is NOT rendered, and both buttons are disabled
    await expect(page.getByTestId('auth-entry-gate')).toBeVisible();
    await expect(page.getByTestId('enter-guest-btn')).toBeDisabled();
    await expect(page.getByTestId('enter-google-btn')).toBeDisabled();
    await expect(page.getByTestId('kpi-received')).toHaveCount(0);
    await expect(page.getByTestId('entry-history-list')).toHaveCount(0);
    await assertNoHorizontalOverflow(page);

    await page.setViewportSize({ width: 390, height: 844 });
    await assertNoHorizontalOverflow(page);

    monitor.assertClean();
  });

  test('1. Fresh verified guest load starts clean (no demo data), sound toggle persists, WebGL active at desktop & mobile', async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.setViewportSize({ width: 1280, height: 800 });
    await openAppAsVerifiedGuest(page);

    // Clean real-user launch state — zero demo data
    await expect(page.getByTestId('welcome-onboarding')).toBeVisible();
    await expect(page.getByTestId('kpi-received')).toContainText('₹0');
    await expect(page.getByTestId('kpi-spent')).toContainText('₹0');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹0');
    await expect(page.getByTestId('entry-row')).toHaveCount(0);
    await expect(page.locator('body')).not.toContainText('Sample Data Mode');
    await expect(page.locator('body')).not.toContainText('Kabir');

    // Sound toggle works and persists across reload
    const soundBtn = page.getByTestId('sound-toggle-btn');
    await expect(soundBtn).toBeVisible();
    await soundBtn.click();
    await expect(soundBtn).toHaveAttribute('aria-pressed', 'false');
    expect(
      await page.evaluate((k) => window.localStorage.getItem(k), SOUND_PREF_KEY)
    ).toBe('off');
    await page.reload();
    await expect(page.getByTestId('sound-toggle-btn')).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    await page.getByTestId('sound-toggle-btn').click();
    await expect(page.getByTestId('sound-toggle-btn')).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    // 3D WebGL scene active and visible
    const sceneContainer = page.getByTestId('scene-3d-container');
    await expect(sceneContainer).toBeVisible();
    await expect(sceneContainer).toHaveAttribute('data-webgl-status', 'active');

    const canvas = page.getByTestId('scene-3d-canvas');
    await expect(canvas).toBeVisible();
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeGreaterThan(0);
    expect(box!.height).toBeGreaterThan(0);

    await page.getByTestId('scene-spin-btn').click();
    await page.getByTestId('scene-reset-view-btn').click();

    await assertNoHorizontalOverflow(page);

    // Security & Session drawer shows verified status & Exit/Lock returns cleanly to gate
    await page.getByTestId('security-menu-btn').click();
    await expect(page.getByTestId('security-account-panel')).toBeVisible();
    await expect(page.getByTestId('lock-logout-btn')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // Mobile 390x844 responsiveness & active WebGL canvas
    await page.setViewportSize({ width: 390, height: 844 });
    await assertNoHorizontalOverflow(page);
    await expect(sceneContainer).toHaveAttribute('data-webgl-status', 'active');
    const mobileBox = await canvas.boundingBox();
    expect(mobileBox).not.toBeNull();
    expect(mobileBox!.width).toBeGreaterThan(0);
    expect(mobileBox!.height).toBeGreaterThan(0);

    // Locking session clears access and returns immediately to mandatory entry gate
    await page.getByTestId('lock-logout-btn').click();
    await expect(page.getByTestId('auth-entry-gate')).toBeVisible();

    monitor.assertClean();
  });

  test('2. Validation rejections without corruption + Add real entries + Reload persistence newest-first', async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.setViewportSize({ width: 1280, height: 800 });
    await openAppAsVerifiedGuest(page);

    const baselineStorage = await readStoredStateRaw(page);
    const dateInput = page.getByTestId('entry-date-input');
    const amountInput = page.getByTestId('entry-amount-input');
    const noteInput = page.getByTestId('entry-note-input');
    const submitBtn = page.getByTestId('entry-submit-btn');
    const entryError = page.getByTestId('entry-error');

    const invalidCases: Array<{ date: string; amount: string; label: string }> = [
      { date: '', amount: '', label: 'blank required fields' },
      { date: '2026-05-15', amount: '0', label: 'zero amount' },
      { date: '2026-05-15', amount: '-50', label: 'negative amount' },
      { date: '2026-05-15', amount: '0.001', label: 'sub-paisa amount' },
      { date: '2026-02-30', amount: '120', label: 'impossible date 2026-02-30' },
    ];

    for (const invalid of invalidCases) {
      await page.getByTestId('entry-type-out').click();
      await dateInput.fill(invalid.date);
      await amountInput.fill(invalid.amount);
      await noteInput.fill(`Invalid ${invalid.label}`);
      await submitBtn.click();

      await expect(entryError, `Expected alert for ${invalid.label}`).toBeVisible();
      await expect(entryError).toHaveAttribute('role', 'alert');
      await expect(page.getByTestId('entry-row')).toHaveCount(0);
      expect(await readStoredStateRaw(page)).toBe(baselineStorage);
    }

    const todayStr = await getBrowserTodayIso(page);

    // Add valid Money Out entry
    await page.getByTestId('entry-type-out').click();
    await dateInput.fill(todayStr);
    await page.getByTestId('entry-category-select').selectOption('Food & Snacks');
    await amountInput.fill('120');
    await noteInput.fill('Samosa party');
    await submitBtn.click();

    await expect(entryError).toBeHidden();
    await expect(page.getByTestId('welcome-onboarding')).toBeHidden();
    await expect(page.getByTestId('kpi-spent')).toContainText('₹120');
    await expect(page.getByTestId('kpi-balance')).toContainText('-₹120');

    // Add newer same-date Money In entry
    await page.getByTestId('entry-type-in').click();
    await dateInput.fill(todayStr);
    await page.getByTestId('entry-category-select').selectOption('Side Gig');
    await amountInput.fill('1200');
    await noteInput.fill('Math tutoring');
    await submitBtn.click();

    await expect(page.getByTestId('kpi-received')).toContainText('₹1,200');
    await expect(page.getByTestId('kpi-spent')).toContainText('₹120');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹1,080');
    await expect(page.getByTestId('entry-row')).toHaveCount(2);

    // Reload and verify newest-first persistence
    await page.reload();

    await expect(page.getByTestId('kpi-received')).toContainText('₹1,200');
    await expect(page.getByTestId('kpi-spent')).toContainText('₹120');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹1,080');

    const rows = page.getByTestId('entry-row');
    await expect(rows).toHaveCount(2);
    await expect(rows.nth(0)).toContainText('Math tutoring');
    await expect(rows.nth(1)).toContainText('Samosa party');

    monitor.assertClean();
  });

  test('3. Goal setup, Smart Alerts date math, Edit/Delete, Filtering & all 4 Bonus features', async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.setViewportSize({ width: 1280, height: 800 });
    await openAppAsVerifiedGuest(page);

    const todayStr = await getBrowserTodayIso(page);
    const fiveDaysAgo = await addBrowserCalendarDays(page, todayStr, -5);
    const sixDaysAgo = await addBrowserCalendarDays(page, todayStr, -6);
    const targetDate10Days = await addBrowserCalendarDays(page, todayStr, 10);

    // Seed real entries through the form
    const addEntry = async (
      type: 'in' | 'out',
      date: string,
      category: string,
      amount: string,
      note: string
    ) => {
      await page.getByTestId(`entry-type-${type}`).click();
      await page.getByTestId('entry-date-input').fill(date);
      await page.getByTestId('entry-category-select').selectOption(category);
      await page.getByTestId('entry-amount-input').fill(amount);
      await page.getByTestId('entry-note-input').fill(note);
      await page.getByTestId('entry-submit-btn').click();
    };

    await addEntry('in', sixDaysAgo, 'Pocket Money', '1800', 'Monthly allowance');
    await addEntry('out', fiveDaysAgo, 'Travel', '200', 'Metro card top-up');
    await addEntry('out', fiveDaysAgo, 'Food & Snacks', '520', 'Canteen meals');

    await expect(page.getByTestId('kpi-received')).toContainText('₹1,800');
    await expect(page.getByTestId('kpi-spent')).toContainText('₹720');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹1,080');

    // Invalid goal rejected
    await page.getByTestId('goal-title-input').fill('   ');
    await page.getByTestId('goal-amount-input').fill('0');
    await page.getByTestId('goal-date-input').fill('2026-02-30');
    await page.getByTestId('goal-submit-btn').click();
    await expect(page.getByTestId('goal-error')).toBeVisible();

    // Valid goal: ₹3,000 target in 10 days with ₹1,080 balance -> ₹1,920 needed -> ₹192/day
    await page.getByTestId('goal-title-input').fill('Study Tablet');
    await page.getByTestId('goal-amount-input').fill('3000');
    await page.getByTestId('goal-date-input').fill(targetDate10Days);
    await page.getByTestId('goal-submit-btn').click();
    await expect(page.getByTestId('goal-error')).toBeHidden();
    await expect(page.getByTestId('goal-progress-text')).toContainText('36%');

    const alertsList = page.getByTestId('smart-alerts-list');
    await expect(page.getByTestId('smart-alert-item')).toHaveCount(3);
    await expect(alertsList).toContainText('₹192/day');
    await expect(alertsList).toContainText('10 day(s)');

    // Edit an entry & verify immediate recalculation
    const snackRow = page
      .getByTestId('entry-row')
      .filter({ hasText: 'Canteen meals' });
    await snackRow.getByTestId('entry-edit-btn').click();
    await expect(page.getByTestId('entry-cancel-edit-btn')).toBeVisible();
    await expect(page.getByTestId('entry-amount-input')).toHaveValue('520');
    await page.getByTestId('entry-amount-input').fill('600');
    await page.getByTestId('entry-submit-btn').click();

    await expect(page.getByTestId('kpi-spent')).toContainText('₹800');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹1,000');

    // Filter checks leave KPIs intact
    await page.getByTestId('filter-category').selectOption('Travel');
    await expect(page.getByTestId('entry-row')).toHaveCount(1);
    await expect(page.getByTestId('kpi-spent')).toContainText('₹800');
    await page.getByTestId('filter-clear-btn').click();

    await page.getByTestId('filter-search').fill('Metro');
    await expect(page.getByTestId('entry-row')).toHaveCount(1);
    await page.getByTestId('filter-clear-btn').click();

    // Delete Travel entry -> spent ₹600, balance ₹1,200
    await page
      .getByTestId('entry-row')
      .filter({ hasText: 'Metro card top-up' })
      .getByTestId('entry-delete-btn')
      .click();
    await expect(page.getByTestId('kpi-spent')).toContainText('₹600');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹1,200');

    // Monthly Budget validation + update
    await page.getByTestId('budget-limit-input').fill('-100');
    await page.getByTestId('budget-submit-btn').click();
    await expect(page.getByTestId('budget-error')).toBeVisible();

    await page.getByTestId('budget-limit-input').fill('500');
    await page.getByTestId('budget-submit-btn').click();
    await expect(page.getByTestId('monthly-budget-card')).toContainText('Over Budget');
    await expect(alertsList).toContainText('Monthly budget exceeded');

    // No-Spend Streak card reflects real spend history
    await expect(page.getByTestId('streak-card')).toContainText('5');

    // Badges grid
    const badgesGrid = page.getByTestId('badges-grid');
    await expect(badgesGrid).toContainText('First Entry');
    await expect(badgesGrid).toContainText('Streak Keeper');

    // Local Money Coach interactive Q&A
    const coachCard = page.getByTestId('local-coach-card');
    await coachCard
      .getByRole('button', { name: /Where is my money going\?/i })
      .click();
    await expect(coachCard).toContainText('Food & Snacks');
    await expect(coachCard).toContainText('₹600');

    // Clear goal & budget cleanly
    await page.getByTestId('goal-clear-btn').click();
    await expect(page.getByTestId('goal-progress-text')).toContainText(
      'No goal active yet'
    );
    await page.getByTestId('budget-clear-btn').click();
    await expect(page.getByTestId('monthly-budget-card')).toContainText('Not Set');

    monitor.assertClean();
  });

  test('4. Data & Backup menu: profile name, JSON/CSV export, invalid/valid JSON import, 2-step Clear All Data', async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.setViewportSize({ width: 1280, height: 800 });
    await openAppAsVerifiedGuest(page);

    // Open Data & Backup panel
    await page.getByTestId('data-menu-btn').click();
    await expect(page.getByTestId('data-backup-panel')).toBeVisible();

    // Save custom display name
    await page.getByTestId('student-name-input').fill('Aanya');
    await page.getByTestId('student-name-save-btn').click();
    await expect(page.locator('header')).toContainText("Aanya's Pocket Ledger");

    // Reject invalid JSON import cleanly
    await page.getByTestId('import-json-input').setInputFiles({
      name: 'bad.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"invalid":true}', 'utf-8'),
    });
    await expect(page.getByTestId('data-menu-status')).toContainText(
      'Backup schema does not match'
    );

    // Valid JSON backup import restores data immediately
    const todayStr = await getBrowserTodayIso(page);
    const validBackup = {
      version: 2,
      studentName: 'Aanya',
      entries: [
        {
          id: 'backup-1',
          date: todayStr,
          type: 'in',
          category: 'Pocket Money',
          amount: 1500,
          note: 'Imported allowance',
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      ],
      goal: {
        title: 'Sketchpad',
        targetAmount: 2500,
        targetDate: await addBrowserCalendarDays(page, todayStr, 20),
      },
      monthlyBudget: { limit: 1200 },
    };

    await page.getByTestId('import-json-input').setInputFiles({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(validBackup), 'utf-8'),
    });
    await expect(page.getByTestId('data-menu-status')).toContainText(
      'Imported backup with 1 entry'
    );
    await expect(page.getByTestId('kpi-received')).toContainText('₹1,500');
    await expect(page.getByTestId('goal-progress-text')).toContainText('60%');

    // Trigger JSON and CSV downloads cleanly
    const [jsonDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('export-json-btn').click(),
    ]);
    expect(jsonDownload.suggestedFilename()).toMatch(/^moneywise-backup-.*\.json$/);

    const [csvDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('export-csv-btn').click(),
    ]);
    expect(csvDownload.suggestedFilename()).toMatch(/^moneywise-ledger-.*\.csv$/);

    // 2-step Clear All Data resets cleanly to empty real-user state
    await page.getByTestId('clear-data-btn').click();
    await page.getByTestId('confirm-clear-data-btn').click();
    await expect(page.getByTestId('entry-row')).toHaveCount(0);
    await expect(page.getByTestId('kpi-received')).toContainText('₹0');
    await expect(page.getByTestId('welcome-onboarding')).toBeVisible();

    monitor.assertClean();
  });

  test('5. Screenshot capture helper for README documentation', async ({
    page,
  }) => {
    test.skip(
      process.env.CAPTURE_SCREENSHOTS !== '1',
      'Set CAPTURE_SCREENSHOTS=1 to regenerate docs/screenshots/*.png'
    );

    const monitor = attachErrorMonitor(page);
    const screenshotsDir = path.resolve(process.cwd(), 'docs', 'screenshots');
    fs.mkdirSync(screenshotsDir, { recursive: true });

    await page.setViewportSize({ width: 1280, height: 800 });
    await openAppAsVerifiedGuest(page);
    await expect(page.getByTestId('scene-3d-container')).toHaveAttribute(
      'data-webgl-status',
      'active'
    );
    await page.waitForTimeout(400);

    // 1. Clean launch state (zero demo data)
    await page.screenshot({
      path: path.join(screenshotsDir, 'desktop-launch.png'),
      fullPage: false,
    });

    // 2. Populated view via import so README illustrates active charts, 3D coins & ledger
    const todayStr = await getBrowserTodayIso(page);
    const d = (offset: number) => addBrowserCalendarDays(page, todayStr, offset);
    const previewBackup = {
      version: 2,
      studentName: 'Aanya',
      entries: [
        {
          id: 'p-1',
          date: await d(-1),
          type: 'in',
          category: 'Side Gig',
          amount: 450,
          note: 'Design club poster',
          createdAt: Date.now() - 86_400_000,
          updatedAt: Date.now() - 86_400_000,
        },
        {
          id: 'p-2',
          date: await d(-3),
          type: 'out',
          category: 'Food & Snacks',
          amount: 220,
          note: 'Canteen lunch & chai',
          createdAt: Date.now() - 3 * 86_400_000,
          updatedAt: Date.now() - 3 * 86_400_000,
        },
        {
          id: 'p-3',
          date: await d(-5),
          type: 'out',
          category: 'Travel',
          amount: 160,
          note: 'Metro pass top-up',
          createdAt: Date.now() - 5 * 86_400_000,
          updatedAt: Date.now() - 5 * 86_400_000,
        },
        {
          id: 'p-4',
          date: await d(-7),
          type: 'out',
          category: 'Books & Study',
          amount: 240,
          note: 'Lab notebook & markers',
          createdAt: Date.now() - 7 * 86_400_000,
          updatedAt: Date.now() - 7 * 86_400_000,
        },
        {
          id: 'p-5',
          date: await d(-10),
          type: 'in',
          category: 'Pocket Money',
          amount: 1500,
          note: 'Monthly allowance',
          createdAt: Date.now() - 10 * 86_400_000,
          updatedAt: Date.now() - 10 * 86_400_000,
        },
      ],
      goal: {
        title: 'Headphones',
        targetAmount: 2000,
        targetDate: await d(28),
      },
      monthlyBudget: { limit: 1500 },
    };

    await page.getByTestId('data-menu-btn').click();
    await page.getByTestId('import-json-input').setInputFiles({
      name: 'preview.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(previewBackup), 'utf-8'),
    });
    await page.getByTestId('data-menu-btn').click();
    await page.waitForTimeout(450);

    await page.screenshot({
      path: path.join(screenshotsDir, 'desktop-dashboard.png'),
      fullPage: false,
    });

    await page.getByTestId('entry-history-list').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({
      path: path.join(screenshotsDir, 'desktop-ledger.png'),
      fullPage: false,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    await assertNoHorizontalOverflow(page);
    await page.screenshot({
      path: path.join(screenshotsDir, 'mobile-dashboard.png'),
      fullPage: false,
    });

    monitor.assertClean();
  });
});
