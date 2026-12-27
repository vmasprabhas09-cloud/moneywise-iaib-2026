import fs from 'node:fs';
import path from 'node:path';
import { expect, Page, test } from '@playwright/test';

const STORAGE_KEY = 'moneywise:v1:state';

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

test.describe('MoneyWise E2E Verification Suite', () => {
  test('1. Fresh incognito load, sample data, 3D WebGL scene, Desktop 1280x800 & Mobile 390x844 responsiveness', async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('./');

    // Immediate load with no login/auth gate and Kabir's sample KPIs
    await expect(page.getByTestId('kpi-received')).toContainText('₹1,800');
    await expect(page.getByTestId('kpi-spent')).toContainText('₹720');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹1,080');
    await expect(page.getByTestId('entry-row')).toHaveCount(7);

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

    // Interactive scene buttons work without errors
    await page.getByTestId('scene-spin-btn').click();
    await page.getByTestId('scene-reset-view-btn').click();

    // Desktop zero horizontal overflow
    await assertNoHorizontalOverflow(page);

    // Mobile 390x844 responsiveness & active WebGL canvas
    await page.setViewportSize({ width: 390, height: 844 });
    await assertNoHorizontalOverflow(page);
    await expect(sceneContainer).toHaveAttribute('data-webgl-status', 'active');
    const mobileBox = await canvas.boundingBox();
    expect(mobileBox).not.toBeNull();
    expect(mobileBox!.width).toBeGreaterThan(0);
    expect(mobileBox!.height).toBeGreaterThan(0);

    monitor.assertClean();
  });

  test('2. Validation rejections without state corruption + Add entry + Reload persistence newest-first', async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('./');

    // Ensure sample state is persisted or capture baseline before invalid attempts
    const baselineReceived = await page.getByTestId('kpi-received').innerText();
    const baselineSpent = await page.getByTestId('kpi-spent').innerText();
    const baselineBalance = await page.getByTestId('kpi-balance').innerText();
    const baselineStorage = await readStoredStateRaw(page);
    const baselineRowCount = await page.getByTestId('entry-row').count();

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
      await expect(page.getByTestId('entry-row')).toHaveCount(baselineRowCount);
      await expect(page.getByTestId('kpi-received')).toHaveText(baselineReceived);
      await expect(page.getByTestId('kpi-spent')).toHaveText(baselineSpent);
      await expect(page.getByTestId('kpi-balance')).toHaveText(baselineBalance);
      expect(await readStoredStateRaw(page)).toBe(baselineStorage);
    }

    const todayStr = await getBrowserTodayIso(page);

    // Add valid 'out' entry
    await page.getByTestId('entry-type-out').click();
    await dateInput.fill(todayStr);
    await page.getByTestId('entry-category-select').selectOption('Food & Snacks');
    await amountInput.fill('120');
    await noteInput.fill('Samosa party');
    await submitBtn.click();

    await expect(entryError).toBeHidden();
    await expect(page.getByTestId('kpi-spent')).toContainText('₹840');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹960');

    // Add newer/same-date 'in' entry (later createdAt -> sorts above same-date 'out' entry)
    await page.getByTestId('entry-type-in').click();
    await dateInput.fill(todayStr);
    await page.getByTestId('entry-category-select').selectOption('Side Gig');
    await amountInput.fill('300');
    await noteInput.fill('Math tutoring');
    await submitBtn.click();

    await expect(page.getByTestId('kpi-received')).toContainText('₹2,100');
    await expect(page.getByTestId('kpi-spent')).toContainText('₹840');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹1,260');
    await expect(page.getByTestId('entry-row')).toHaveCount(9);

    // Reload in the same browser context and verify persistence & newest-first ordering
    await page.reload();

    await expect(page.getByTestId('kpi-received')).toContainText('₹2,100');
    await expect(page.getByTestId('kpi-spent')).toContainText('₹840');
    await expect(page.getByTestId('kpi-balance')).toContainText('₹1,260');

    const rows = page.getByTestId('entry-row');
    await expect(rows).toHaveCount(9);
    await expect(rows.nth(0)).toContainText('Math tutoring');
    await expect(rows.nth(0)).toContainText('₹300');
    await expect(rows.nth(1)).toContainText('Samosa party');
    await expect(rows.nth(1)).toContainText('₹120');

    monitor.assertClean();
  });

  test('3. Edit, Delete, Empty-state persistence, and Filtering', async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('./');

    const kpiReceived = page.getByTestId('kpi-received');
    const kpiSpent = page.getByTestId('kpi-spent');
    const kpiBalance = page.getByTestId('kpi-balance');
    const goalProgressBar = page.getByTestId('goal-progress-bar');
    const goalProgressText = page.getByTestId('goal-progress-text');
    const categoryChart = page.getByTestId('category-chart');
    const smartAlertsList = page.getByTestId('smart-alerts-list');

    const initialGoalBarSnapshot = await goalProgressBar.evaluate((el) => el.outerHTML);
    const initialChartText = await categoryChart.innerText();
    const initialAlertsText = await smartAlertsList.innerText();

    // Edit existing 'Entertainment' row ("Weekend movie matinee", ₹180 -> ₹380)
    const movieRow = page
      .getByTestId('entry-row')
      .filter({ hasText: 'Weekend movie matinee' });
    await expect(movieRow).toHaveCount(1);
    await movieRow.getByTestId('entry-edit-btn').click();

    await expect(page.getByTestId('entry-cancel-edit-btn')).toBeVisible();
    await page.getByTestId('entry-amount-input').fill('380');
    await page.getByTestId('entry-note-input').fill('IMAX movie & popcorn');
    await page.getByTestId('entry-submit-btn').click();

    // Verify immediate recalculation across KPIs, goal, chart, and alerts
    await expect(kpiReceived).toContainText('₹1,800');
    await expect(kpiSpent).toContainText('₹920');
    await expect(kpiBalance).toContainText('₹880');
    await expect(goalProgressText).toContainText('44%');
    await expect(
      page.getByTestId('entry-row').filter({ hasText: 'IMAX movie & popcorn' })
    ).toContainText('₹380');

    const editedGoalBarSnapshot = await goalProgressBar.evaluate((el) => el.outerHTML);
    const editedChartText = await categoryChart.innerText();
    const editedAlertsText = await smartAlertsList.innerText();
    expect(editedGoalBarSnapshot).not.toBe(initialGoalBarSnapshot);
    expect(editedChartText).not.toBe(initialChartText);
    expect(editedAlertsText).not.toBe(initialAlertsText);

    // Delete the edited entry and verify immediate update back to ₹720 spent / ₹1,080 balance
    const editedRow = page
      .getByTestId('entry-row')
      .filter({ hasText: 'IMAX movie & popcorn' });
    await editedRow.getByTestId('entry-delete-btn').click();

    await expect(page.getByTestId('entry-row')).toHaveCount(6);
    await expect(kpiReceived).toContainText('₹1,800');
    await expect(kpiSpent).toContainText('₹540');
    await expect(kpiBalance).toContainText('₹1,260');
    await expect(goalProgressText).toContainText('63%');
    expect(await smartAlertsList.innerText()).not.toBe(editedAlertsText);

    // Filtering checks (category, date-range, search) leave KPIs unaffected
    await page.getByTestId('filter-category').selectOption('Food & Snacks');
    await expect(page.getByTestId('entry-row')).toHaveCount(1);
    await expect(page.getByTestId('entry-row').first()).toContainText('Canteen lunch');
    await expect(kpiReceived).toContainText('₹1,800');
    await expect(kpiSpent).toContainText('₹540');
    await expect(kpiBalance).toContainText('₹1,260');

    await page.getByTestId('filter-clear-btn').click();
    await expect(page.getByTestId('entry-row')).toHaveCount(6);

    const todayStr = await getBrowserTodayIso(page);
    const sixDaysAgo = await addBrowserCalendarDays(page, todayStr, -6);
    const fiveDaysAgo = await addBrowserCalendarDays(page, todayStr, -5);

    await page.getByTestId('filter-date-from').fill(sixDaysAgo);
    await page.getByTestId('filter-date-to').fill(fiveDaysAgo);
    await expect(page.getByTestId('entry-row')).toHaveCount(2);

    await page.getByTestId('filter-search').fill('Metro');
    await expect(page.getByTestId('entry-row')).toHaveCount(1);
    await expect(page.getByTestId('entry-row').first()).toContainText('Metro & bus pass');

    // KPIs still reflect full ledger, not filtered subset
    await expect(kpiReceived).toContainText('₹1,800');
    await expect(kpiSpent).toContainText('₹540');
    await expect(kpiBalance).toContainText('₹1,260');

    await page.getByTestId('filter-clear-btn').click();
    await expect(page.getByTestId('entry-row')).toHaveCount(6);

    // Delete all entries and verify empty state persists across reload
    const rows = page.getByTestId('entry-row');
    while ((await rows.count()) > 0) {
      await rows.first().getByTestId('entry-delete-btn').click();
    }

    await expect(rows).toHaveCount(0);
    await expect(kpiReceived).toContainText('₹0');
    await expect(kpiSpent).toContainText('₹0');
    await expect(kpiBalance).toContainText('₹0');

    await page.reload();
    await expect(page.getByTestId('entry-row')).toHaveCount(0);
    const storedAfterReload = await readStoredStateRaw(page);
    expect(storedAfterReload).not.toBeNull();
    expect(JSON.parse(storedAfterReload!).entries).toEqual([]);

    // Reset demo data restores Kabir's 7 sample entries
    await page.getByTestId('reset-demo-btn').click();
    await expect(page.getByTestId('entry-row')).toHaveCount(7);
    await expect(kpiReceived).toContainText('₹1,800');
    await expect(kpiSpent).toContainText('₹720');
    await expect(kpiBalance).toContainText('₹1,080');

    monitor.assertClean();
  });

  test('4. Savings Goal, Smart Alerts date math & all 4 Bonus features', async ({
    page,
  }) => {
    const monitor = attachErrorMonitor(page);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('./');

    const todayStr = await getBrowserTodayIso(page);
    const targetDate10Days = await addBrowserCalendarDays(page, todayStr, 10);

    // Invalid goal input shows goal-error (role="alert") without updating goal
    await page.getByTestId('goal-title-input').fill('   ');
    await page.getByTestId('goal-amount-input').fill('0');
    await page.getByTestId('goal-date-input').fill('2026-02-30');
    await page.getByTestId('goal-submit-btn').click();

    const goalError = page.getByTestId('goal-error');
    await expect(goalError).toBeVisible();
    await expect(goalError).toHaveAttribute('role', 'alert');

    // Valid goal update: ₹3,000 target in 10 days with ₹1,080 balance -> ₹1,920 needed -> ₹192/day
    await page.getByTestId('goal-title-input').fill('Study Tablet');
    await page.getByTestId('goal-amount-input').fill('3000');
    await page.getByTestId('goal-date-input').fill(targetDate10Days);
    await page.getByTestId('goal-submit-btn').click();

    await expect(goalError).toBeHidden();
    await expect(page.getByTestId('goal-progress-text')).toContainText('36%');

    const alertsList = page.getByTestId('smart-alerts-list');
    await expect(page.getByTestId('smart-alert-item')).toHaveCount(3);
    await expect(alertsList).toContainText('₹192/day');
    await expect(alertsList).toContainText('10 day(s)');
    await expect(alertsList).toContainText('30.56% of your spending');

    // Bonus 1: Monthly Budget card validation + update
    const budgetCard = page.getByTestId('monthly-budget-card');
    await expect(budgetCard).toBeVisible();

    await page.getByTestId('budget-limit-input').fill('-100');
    await page.getByTestId('budget-submit-btn').click();
    const budgetError = page.getByTestId('budget-error');
    await expect(budgetError).toBeVisible();
    await expect(budgetError).toHaveAttribute('role', 'alert');

    await page.getByTestId('budget-limit-input').fill('600');
    await page.getByTestId('budget-submit-btn').click();
    await expect(budgetError).toBeHidden();
    await expect(budgetCard).toContainText('₹600');
    await expect(alertsList).toContainText('Monthly budget exceeded');

    // Bonus 2: No-Spend Streak card starts at 3 days, drops to 0 when adding a spend today
    const streakCard = page.getByTestId('streak-card');
    await expect(streakCard).toContainText('3');

    await page.getByTestId('entry-type-out').click();
    await page.getByTestId('entry-date-input').fill(todayStr);
    await page.getByTestId('entry-category-select').selectOption('Food & Snacks');
    await page.getByTestId('entry-amount-input').fill('50');
    await page.getByTestId('entry-note-input').fill('Chai break');
    await page.getByTestId('entry-submit-btn').click();

    await expect(streakCard).toContainText('0');

    // Bonus 3: Badges grid renders milestones
    const badgesGrid = page.getByTestId('badges-grid');
    await expect(badgesGrid).toBeVisible();
    await expect(badgesGrid).toContainText('First Entry');
    await expect(badgesGrid).toContainText('Quarter Way');
    await expect(badgesGrid).toContainText('Streak Keeper');

    // Bonus 4: Local Money Coach quick-question chips display computed answers
    const coachCard = page.getByTestId('local-coach-card');
    await expect(coachCard).toBeVisible();

    await coachCard
      .getByRole('button', { name: /Where is my money going\?/i })
      .click();
    await expect(coachCard).toContainText('Food & Snacks');
    await expect(coachCard).toContainText('₹770');

    await coachCard
      .getByRole('button', { name: /How is this week vs last week\?/i })
      .click();
    await expect(coachCard).toContainText('spent this week');

    await coachCard
      .getByRole('button', { name: /How do I hit my goal faster\?/i })
      .click();
    await expect(coachCard).toContainText('Trimming Food & Snacks by 20%');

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
    await page.goto('./');
    await page.getByTestId('reset-demo-btn').click();

    await expect(page.getByTestId('scene-3d-container')).toHaveAttribute(
      'data-webgl-status',
      'active'
    );
    await page.waitForTimeout(400);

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
