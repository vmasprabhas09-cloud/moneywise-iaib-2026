import { MoneyWiseState, TransactionEntry } from '../types/moneywise';
import { addCalendarDays, getTodayIsoDate } from '../lib/date';

/**
 * Anchors Kabir's "31 January" target date cleanly in the future relative to todayStr.
 */
export function getDefaultGoalTargetDate(
  todayStr: string = getTodayIsoDate()
): string {
  const [yearStr, monthStr, dayStr] = todayStr.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (month === 1 && day <= 30) {
    return `${year}-01-31`;
  }
  return `${year + 1}-01-31`;
}

/**
 * Creates Kabir's sample fictional student dataset anchored to todayStr.
 * Entries are returned newest-first.
 */
export function createSampleState(
  todayStr: string = getTodayIsoDate()
): MoneyWiseState {
  const baseEpoch = Date.UTC(
    Number(todayStr.slice(0, 4)),
    Number(todayStr.slice(5, 7)) - 1,
    Number(todayStr.slice(8, 10)),
    10,
    0,
    0
  );
  const dayMs = 86_400_000;

  const rawEntries: TransactionEntry[] = [
    {
      id: 'sample-entry-7',
      date: addCalendarDays(todayStr, -1),
      type: 'in',
      category: 'Side Gig',
      amount: 400,
      note: 'Helped neighbour with math notes',
      createdAt: baseEpoch - 1 * dayMs,
      updatedAt: baseEpoch - 1 * dayMs,
    },
    {
      id: 'sample-entry-6',
      date: addCalendarDays(todayStr, -3),
      type: 'out',
      category: 'Entertainment',
      amount: 180,
      note: 'Weekend movie matinee',
      createdAt: baseEpoch - 3 * dayMs,
      updatedAt: baseEpoch - 3 * dayMs,
    },
    {
      id: 'sample-entry-5',
      date: addCalendarDays(todayStr, -5),
      type: 'out',
      category: 'Travel',
      amount: 140,
      note: 'Metro & bus pass top-up',
      createdAt: baseEpoch - 5 * dayMs,
      updatedAt: baseEpoch - 5 * dayMs,
    },
    {
      id: 'sample-entry-4',
      date: addCalendarDays(todayStr, -6),
      type: 'out',
      category: 'Food & Snacks',
      amount: 180,
      note: 'Canteen lunch with friends',
      createdAt: baseEpoch - 6 * dayMs,
      updatedAt: baseEpoch - 6 * dayMs,
    },
    {
      id: 'sample-entry-3',
      date: addCalendarDays(todayStr, -8),
      type: 'in',
      category: 'Gift / Cashback',
      amount: 200,
      note: 'Bookstore cashback',
      createdAt: baseEpoch - 8 * dayMs,
      updatedAt: baseEpoch - 8 * dayMs,
    },
    {
      id: 'sample-entry-2',
      date: addCalendarDays(todayStr, -9),
      type: 'out',
      category: 'Books & Study',
      amount: 220,
      note: 'Lab notebook & pens',
      createdAt: baseEpoch - 9 * dayMs,
      updatedAt: baseEpoch - 9 * dayMs,
    },
    {
      id: 'sample-entry-1',
      date: addCalendarDays(todayStr, -12),
      type: 'in',
      category: 'Pocket Money',
      amount: 1200,
      note: 'Monthly pocket money',
      createdAt: baseEpoch - 12 * dayMs,
      updatedAt: baseEpoch - 12 * dayMs,
    },
  ];

  return {
    version: 2,
    studentName: 'Kabir',
    entries: rawEntries,
    goal: {
      title: 'Headphones',
      targetAmount: 2000,
      targetDate: getDefaultGoalTargetDate(todayStr),
    },
    monthlyBudget: {
      limit: 1500,
    },
  };
}
