import { describe, it, expect } from 'vitest';
import {
  addCalendarDays,
  diffCalendarDays,
  getTodayIsoDate,
  isWithinPreviousWeek,
  isWithinThisMonth,
  isWithinThisWeek,
} from '../date';
import { formatInr, round2 } from '../currency';
import {
  isValidIsoDate,
  parseStrictPositiveAmount,
  validateBudgetInput,
  validateEntryInput,
  validateGoalInput,
  validateStudentName,
} from '../validation';
import { createSampleState, getDefaultGoalTargetDate } from '../../data/sampleData';
import {
  DEFAULT_ENTRY_FILTER,
  LEGACY_STORAGE_KEY,
  STORAGE_KEY,
  clearStoredState,
  createEmptyState,
  exportEntriesToCsv,
  filterEntries,
  loadState,
  parseBackupJson,
  saveState,
  serializeBackupJson,
  sortEntriesNewestFirst,
} from '../storage';
import { computeDashboardMetrics } from '../analytics';
import { generateSmartAlerts } from '../alerts';
import { analyzeWithLocalCoach } from '../coach';
import {
  SOUND_PREF_KEY,
  __resetSoundStateForTests,
  isSoundEnabled,
  playSfx,
  setSoundEnabled,
} from '../sound';
import {
  MAX_BACKUP_FILE_BYTES,
  __resetThrottlesForTests,
  allowClientAction,
  safeJsonParse,
  sanitizeCsvTextCell,
} from '../security';
import {
  LegacyMoneyWiseStateV1,
  MoneyWiseState,
  TransactionEntry,
} from '../../types/moneywise';

function createMemoryStorage(initial: Record<string, string> = {}): Storage {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe('date utilities', () => {
  it('formats local calendar date without UTC day shift', () => {
    const localEarlyMorning = new Date(2026, 0, 15, 0, 10, 0);
    expect(getTodayIsoDate(localEarlyMorning)).toBe('2026-01-15');
  });

  it('computes calendar day diffs across leap years and month boundaries', () => {
    expect(diffCalendarDays('2024-02-28', '2024-03-01')).toBe(2);
    expect(diffCalendarDays('2025-02-28', '2025-03-01')).toBe(1);
    expect(diffCalendarDays('2026-05-15', '2026-05-10')).toBe(-5);
  });

  it('adds and subtracts calendar days across year boundaries', () => {
    expect(addCalendarDays('2026-01-02', -5)).toBe('2025-12-28');
    expect(addCalendarDays('2024-02-28', 1)).toBe('2024-02-29');
  });

  it('enforces 7-day "This week" [today-6d..today] and "Previous week" [today-13d..today-7d]', () => {
    const today = '2026-05-15';
    expect(isWithinThisWeek('2026-05-15', today)).toBe(true);
    expect(isWithinThisWeek('2026-05-09', today)).toBe(true);
    expect(isWithinThisWeek('2026-05-08', today)).toBe(false);
    expect(isWithinThisWeek('2026-05-16', today)).toBe(false);

    expect(isWithinPreviousWeek('2026-05-08', today)).toBe(true);
    expect(isWithinPreviousWeek('2026-05-02', today)).toBe(true);
    expect(isWithinPreviousWeek('2026-05-01', today)).toBe(false);
    expect(isWithinPreviousWeek('2026-05-09', today)).toBe(false);

    expect(isWithinThisMonth('2026-05-01', today)).toBe(true);
    expect(isWithinThisMonth('2026-04-30', today)).toBe(false);
  });
});

describe('currency formatting & rounding', () => {
  it('normalizes -0 and tiny negative values to 0', () => {
    expect(Object.is(round2(-0), 0)).toBe(true);
    expect(Object.is(round2(-0.001), 0)).toBe(true);
    expect(formatInr(-0)).toBe('₹0');
  });

  it('formats Indian Rupee grouping and negative signs cleanly', () => {
    expect(formatInr(1080)).toBe('₹1,080');
    expect(formatInr(123456.5)).toBe('₹1,23,456.50');
    expect(formatInr(-120.5)).toBe('-₹120.50');
  });
});

describe('validation contracts', () => {
  it('rejects impossible calendar dates and accepts valid leap dates', () => {
    expect(isValidIsoDate('2026-02-30')).toBe(false);
    expect(isValidIsoDate('2025-02-29')).toBe(false);
    expect(isValidIsoDate('2026-04-31')).toBe(false);
    expect(isValidIsoDate('2026-13-01')).toBe(false);
    expect(isValidIsoDate('')).toBe(false);
    expect(isValidIsoDate('2026/05/15')).toBe(false);

    expect(isValidIsoDate('2024-02-29')).toBe(true);
    expect(isValidIsoDate('2026-01-31')).toBe(true);
  });

  it('rejects zero, negative, sub-paisa, non-numeric, and blank amounts', () => {
    expect(parseStrictPositiveAmount('').ok).toBe(false);
    expect(parseStrictPositiveAmount('   ').ok).toBe(false);
    expect(parseStrictPositiveAmount('0').ok).toBe(false);
    expect(parseStrictPositiveAmount('0.00').ok).toBe(false);
    expect(parseStrictPositiveAmount('0.001').ok).toBe(false);
    expect(parseStrictPositiveAmount('-5').ok).toBe(false);
    expect(parseStrictPositiveAmount('12abc').ok).toBe(false);
    expect(parseStrictPositiveAmount('1e-5').ok).toBe(false);
    expect(parseStrictPositiveAmount(NaN).ok).toBe(false);
    expect(parseStrictPositiveAmount(Infinity).ok).toBe(false);

    const valid = parseStrictPositiveAmount('249.556');
    expect(valid).toEqual({ ok: true, value: 249.56 });
  });

  it('validates entry, goal, budget, and optional display name payloads', () => {
    expect(
      validateEntryInput({
        date: '2026-02-30',
        type: 'out',
        category: 'Food & Snacks',
        amount: '100',
        note: '',
      }).ok
    ).toBe(false);

    expect(
      validateEntryInput({
        date: '2026-05-15',
        type: 'out',
        category: '',
        amount: '100',
      }).ok
    ).toBe(false);

    const goodEntry = validateEntryInput({
      date: '2026-05-15',
      type: 'in',
      category: 'Pocket Money',
      amount: '500',
      note: '  From parents  ',
    });
    expect(goodEntry).toEqual({
      ok: true,
      value: {
        date: '2026-05-15',
        type: 'in',
        category: 'Pocket Money',
        amount: 500,
        note: 'From parents',
      },
    });

    expect(
      validateGoalInput({
        title: '   ',
        targetAmount: '2000',
        targetDate: '2027-01-31',
      }).ok
    ).toBe(false);
    expect(
      validateGoalInput({
        title: 'Headphones',
        targetAmount: '2500',
        targetDate: '2027-01-31',
      }).ok
    ).toBe(true);

    expect(validateBudgetInput({ limit: '0' }).ok).toBe(false);
    expect(validateBudgetInput({ limit: '1500' })).toEqual({
      ok: true,
      value: { limit: 1500 },
    });

    expect(validateStudentName('  Aanya  ')).toEqual({ ok: true, value: 'Aanya' });
    expect(validateStudentName('   ')).toEqual({ ok: true, value: '' });
    expect(validateStudentName('a'.repeat(41)).ok).toBe(false);
  });
});

describe('real-user storage, migration, sorting, filtering & backups', () => {
  it('starts fresh real users with an empty state (no demo data)', () => {
    const emptyStorage = createMemoryStorage();
    const initial = loadState(emptyStorage);
    expect(initial).toEqual({
      version: 2,
      studentName: '',
      entries: [],
      goal: null,
      monthlyBudget: null,
    });

    // Corrupt JSON also recovers safely to empty real-user state
    emptyStorage.setItem(STORAGE_KEY, '{broken-json');
    expect(loadState(emptyStorage)).toEqual(createEmptyState());
  });

  it('ignores untouched legacy v1 demo state while migrating real v1 user data', () => {
    const untouchedDemoV1: LegacyMoneyWiseStateV1 = {
      version: 1,
      studentName: 'Kabir',
      entries: createSampleState('2026-05-15').entries,
      goal: {
        title: 'Headphones',
        targetAmount: 2000,
        targetDate: '2027-01-31',
      },
      monthlyBudget: { limit: 1500 },
    };

    const storage1 = createMemoryStorage({
      [LEGACY_STORAGE_KEY]: JSON.stringify(untouchedDemoV1),
    });
    expect(loadState(storage1)).toEqual(createEmptyState());

    const realUserV1: LegacyMoneyWiseStateV1 = {
      version: 1,
      studentName: 'Rohan',
      entries: [
        {
          id: 'real-1',
          date: '2026-05-14',
          type: 'in',
          category: 'Pocket Money',
          amount: 1000,
          note: 'Allowance',
          createdAt: 100,
          updatedAt: 100,
        },
      ],
      goal: {
        title: 'Cycle',
        targetAmount: 5000,
        targetDate: '2026-12-31',
      },
      monthlyBudget: { limit: 2000 },
    };

    const storage2 = createMemoryStorage({
      [LEGACY_STORAGE_KEY]: JSON.stringify(realUserV1),
    });
    const migrated = loadState(storage2);
    expect(migrated.version).toBe(2);
    expect(migrated.studentName).toBe('Rohan');
    expect(migrated.entries).toHaveLength(1);
    expect(migrated.goal?.title).toBe('Cycle');
    expect(migrated.monthlyBudget?.limit).toBe(2000);
  });

  it('persists valid empty entries, clears storage cleanly, and round-trips JSON/CSV backups', () => {
    const state: MoneyWiseState = {
      version: 2,
      studentName: 'Meera',
      entries: [
        {
          id: 'e-1',
          date: '2026-05-12',
          type: 'out',
          category: 'Food & Snacks',
          amount: 120.5,
          note: 'Lunch, "special" thali',
          createdAt: 200,
          updatedAt: 200,
        },
      ],
      goal: {
        title: 'Keyboard',
        targetAmount: 3000,
        targetDate: '2026-08-01',
      },
      monthlyBudget: { limit: 1800 },
    };

    const storage = createMemoryStorage();
    expect(saveState(state, storage)).toBe(true);
    expect(loadState(storage)).toEqual(state);

    const backupJson = serializeBackupJson(state);
    expect(parseBackupJson(backupJson)).toEqual({ ok: true, value: state });
    expect(parseBackupJson('not-json').ok).toBe(false);
    expect(parseBackupJson('{"version":2}').ok).toBe(false);

    const csv = exportEntriesToCsv(state.entries);
    expect(csv).toContain('Date,Type,Category,Amount (INR),Note');
    expect(csv).toContain('2026-05-12,Money Out,Food & Snacks,120.50,"Lunch, ""special"" thali"');

    expect(clearStoredState(storage)).toBe(true);
    expect(storage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('sorts entries newest-first deterministically by date, createdAt, then id', () => {
    const a: TransactionEntry = {
      id: 'id-a',
      date: '2026-05-10',
      type: 'out',
      category: 'Travel',
      amount: 50,
      note: '',
      createdAt: 100,
      updatedAt: 100,
    };
    const b: TransactionEntry = {
      id: 'id-b',
      date: '2026-05-10',
      type: 'out',
      category: 'Travel',
      amount: 60,
      note: '',
      createdAt: 200,
      updatedAt: 200,
    };
    const c: TransactionEntry = {
      id: 'id-c',
      date: '2026-05-12',
      type: 'in',
      category: 'Side Gig',
      amount: 300,
      note: '',
      createdAt: 50,
      updatedAt: 50,
    };

    const sorted = sortEntriesNewestFirst([a, b, c]);
    expect(sorted.map((item) => item.id)).toEqual(['id-c', 'id-b', 'id-a']);
  });

  it('filters entries by type, category, date range, and search query', () => {
    const sample = createSampleState('2026-05-15');

    expect(
      filterEntries(sample.entries, { ...DEFAULT_ENTRY_FILTER, type: 'in' })
    ).toHaveLength(3);

    expect(
      filterEntries(sample.entries, {
        ...DEFAULT_ENTRY_FILTER,
        category: 'Food & Snacks',
      }).map((e) => e.id)
    ).toEqual(['sample-entry-4']);

    expect(
      filterEntries(sample.entries, {
        ...DEFAULT_ENTRY_FILTER,
        dateFrom: '2026-05-10',
        dateTo: '2026-05-14',
      }).map((e) => e.date)
    ).toEqual(['2026-05-14', '2026-05-12', '2026-05-10']);

    expect(
      filterEntries(sample.entries, {
        ...DEFAULT_ENTRY_FILTER,
        search: 'CANTEEN',
      }).map((e) => e.id)
    ).toEqual(['sample-entry-4']);
  });
});

describe('analytics, alerts, bonus features & local coach', () => {
  it('handles fresh empty real-user state with null goal/budget and untracked streak days', () => {
    const today = '2026-05-15';
    const empty = createEmptyState();
    const metrics = computeDashboardMetrics(empty, today);

    expect(metrics.totalReceived).toBe(0);
    expect(metrics.totalSpent).toBe(0);
    expect(metrics.currentBalance).toBe(0);
    expect(metrics.goalProgress).toBeNull();
    expect(metrics.monthlyBudget).toBeNull();
    expect(metrics.noSpendStreak.currentStreak).toBe(0);
    expect(metrics.noSpendStreak.last7Days.every((d) => d.status === 'untracked')).toBe(
      true
    );
    expect(metrics.badges.every((b) => !b.unlocked)).toBe(true);

    const alerts = generateSmartAlerts(empty, metrics, today);
    expect(alerts.length).toBeGreaterThanOrEqual(2);
    expect(alerts[0].title).toBe('Set a Savings Goal');

    const coach = analyzeWithLocalCoach(empty, metrics, today);
    expect(coach.coachHeadline).toContain('Welcome to MoneyWise');
    expect(coach.paceVerdict.summary).not.toContain('NaN');
    expect(coach.paceVerdict.summary).not.toContain('Infinity');
  });

  it('computes goal pace, budget statuses, no-spend streak, and all 6 badges', () => {
    expect(getDefaultGoalTargetDate('2026-01-15')).toBe('2026-01-31');
    expect(getDefaultGoalTargetDate('2026-01-31')).toBe('2027-01-31');

    const today = '2026-05-15';
    const sample = createSampleState(today);
    const metrics = computeDashboardMetrics(sample, today);

    expect(metrics.goalProgress?.remainingDays).toBe(261);
    expect(metrics.goalProgress?.dailyNeeded).toBe(round2(920 / 261));

    const unlockedIds = metrics.badges
      .filter((b) => b.unlocked)
      .map((b) => b.id);
    expect(unlockedIds).toEqual([
      'first-entry',
      'quarter-goal',
      'half-goal',
      'streak-3',
      'budget-boss',
    ]);

    const spentTodayState: MoneyWiseState = {
      ...sample,
      entries: [
        {
          id: 'today-spend',
          date: today,
          type: 'out',
          category: 'Food & Snacks',
          amount: 1000,
          note: 'Big treat',
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
        ...sample.entries,
      ],
    };
    const spentTodayMetrics = computeDashboardMetrics(spentTodayState, today);
    expect(spentTodayMetrics.noSpendStreak.currentStreak).toBe(0);
    expect(spentTodayMetrics.noSpendStreak.bestStreak).toBe(3);
    expect(spentTodayMetrics.monthlyBudget?.status).toBe('over');
    expect(spentTodayMetrics.monthlyBudget?.thisMonthSpent).toBe(1720);
  });

  it('generates >= 2 dynamic alerts with date-based goal pace and weekly category share', () => {
    const today = '2026-05-15';
    const sample = createSampleState(today);
    const metrics = computeDashboardMetrics(sample, today);
    const alerts = generateSmartAlerts(sample, metrics, today);

    expect(alerts.length).toBeGreaterThanOrEqual(2);
    const goalAlert = alerts.find((a) => a.id === 'goal-pace');
    const weekAlert = alerts.find((a) => a.id === 'category-week');
    expect(goalAlert?.message).toContain('261 day(s)');
    expect(weekAlert?.message).toContain('₹500 spent');
  });

  it('guards local coach against prevWeekSpent === 0, negative pace, and achieved goals', () => {
    const today = '2026-05-15';

    const noPrevWeekState: MoneyWiseState = {
      version: 2,
      studentName: '',
      entries: [
        {
          id: 'e1',
          date: '2026-05-14',
          type: 'out',
          category: 'Food & Snacks',
          amount: 300,
          note: 'Dinner',
          createdAt: 1,
          updatedAt: 1,
        },
      ],
      goal: {
        title: 'Headphones',
        targetAmount: 2000,
        targetDate: '2026-06-15',
      },
      monthlyBudget: { limit: 1500 },
    };
    const m1 = computeDashboardMetrics(noPrevWeekState, today);
    const c1 = analyzeWithLocalCoach(noPrevWeekState, m1, today);
    expect(c1.weeklyComparison.deltaPercent).toBeNull();
    expect(c1.weeklyComparison.summary).toContain('₹0 last week');
    expect(c1.topLeakSimulation.daysSaved).toBeNull();
    expect(c1.paceVerdict.summary).not.toContain('Infinity');
    expect(c1.paceVerdict.summary).not.toContain('NaN');
    expect(c1.qaItems).toHaveLength(3);

    const achievedState: MoneyWiseState = {
      ...noPrevWeekState,
      entries: [
        {
          id: 'e2',
          date: '2026-05-14',
          type: 'in',
          category: 'Pocket Money',
          amount: 2500,
          note: 'Saved up',
          createdAt: 2,
          updatedAt: 2,
        },
      ],
    };
    const m2 = computeDashboardMetrics(achievedState, today);
    const c2 = analyzeWithLocalCoach(achievedState, m2, today);
    expect(c2.topLeakSimulation.daysSaved).toBeNull();
    expect(c2.paceVerdict.summary).toContain('hit your ₹2,000 target');
  });
});

describe('sound preference & safe playback', () => {
  it('persists mute preference, respects reduced motion when unset, and never throws without AudioContext', () => {
    __resetSoundStateForTests();
    const storage = createMemoryStorage();

    expect(isSoundEnabled(storage, false)).toBe(true);
    expect(isSoundEnabled(storage, true)).toBe(false);

    setSoundEnabled(false, storage);
    expect(storage.getItem(SOUND_PREF_KEY)).toBe('off');
    expect(isSoundEnabled(storage, false)).toBe(false);

    setSoundEnabled(true, storage);
    expect(storage.getItem(SOUND_PREF_KEY)).toBe('on');
    expect(isSoundEnabled(storage, true)).toBe(true);

    // Node test env lacks window.AudioContext — playSfx must return false safely without throwing
    expect(() => playSfx('click')).not.toThrow();
    expect(playSfx('click')).toBe(false);
  });
});

describe('anti-bot & data security hardening', () => {
  it('blocks prototype-pollution keys and oversized backups during JSON import', () => {
    expect(() => safeJsonParse('{"__proto__":{"polluted":true}}')).toThrow();
    expect(() => safeJsonParse('{"constructor":{"prototype":{}}}')).toThrow();
    expect(parseBackupJson('{"__proto__":{"admin":true}}').ok).toBe(false);
    expect(parseBackupJson('a'.repeat(MAX_BACKUP_FILE_BYTES + 10)).ok).toBe(false);
  });

  it('neutralizes spreadsheet formula injection (CWE-1236) in exported CSV cells', () => {
    expect(sanitizeCsvTextCell('=SUM(A1:A5)')).toBe("'=SUM(A1:A5)");
    expect(sanitizeCsvTextCell('+cmd|calc')).toBe("'+cmd|calc");
    expect(sanitizeCsvTextCell('@evil')).toBe("'@evil");
    expect(sanitizeCsvTextCell('Normal canteen note')).toBe('Normal canteen note');

    const csv = exportEntriesToCsv([
      {
        id: 'sec-1',
        date: '2026-05-12',
        type: 'out',
        category: 'Food & Snacks',
        amount: 50,
        note: '=HYPERLINK("https://evil.example")',
        createdAt: 1,
        updatedAt: 1,
      },
    ]);
    expect(csv).toContain(`"'=HYPERLINK(""https://evil.example"")"`);
  });

  it('throttles rapid scripted submission bursts cleanly', () => {
    __resetThrottlesForTests();
    expect(allowClientAction('test-submit', 500)).toBe(true);
    expect(allowClientAction('test-submit', 500)).toBe(false);
    expect(allowClientAction('other-bucket', 500)).toBe(true);
  });
});
