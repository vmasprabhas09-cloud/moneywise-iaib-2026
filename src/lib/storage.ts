import {
  EntryFilter,
  MoneyWiseState,
  TransactionEntry,
} from '../types/moneywise';
import { createSampleState } from '../data/sampleData';
import { round2 } from './currency';
import { getTodayIsoDate } from './date';
import { isValidIsoDate } from './validation';

export const STORAGE_KEY = 'moneywise:v1:state';

export const DEFAULT_ENTRY_FILTER: EntryFilter = {
  type: 'all',
  category: 'all',
  dateFrom: '',
  dateTo: '',
  search: '',
};

/**
 * Sorts entries newest-first by calendar date, then createdAt, then id.
 */
export function sortEntriesNewestFirst(
  entries: readonly TransactionEntry[]
): TransactionEntry[] {
  return [...entries].sort((a, b) => {
    const dateDiff = b.date.localeCompare(a.date);
    if (dateDiff !== 0) return dateDiff;

    const createdDiff = b.createdAt - a.createdAt;
    if (createdDiff !== 0) return createdDiff;

    return b.id.localeCompare(a.id);
  });
}

/**
 * Filters entries for EntryHistoryList without mutating the source ledger.
 */
export function filterEntries(
  entries: readonly TransactionEntry[],
  filter: EntryFilter
): TransactionEntry[] {
  const dateFrom = filter.dateFrom.trim();
  const dateTo = filter.dateTo.trim();
  const hasValidFrom = dateFrom.length > 0 && isValidIsoDate(dateFrom);
  const hasValidTo = dateTo.length > 0 && isValidIsoDate(dateTo);
  const query = filter.search.trim().toLowerCase();

  return entries.filter((entry) => {
    if (filter.type !== 'all' && entry.type !== filter.type) {
      return false;
    }
    if (filter.category !== 'all' && entry.category !== filter.category) {
      return false;
    }
    if (hasValidFrom && entry.date < dateFrom) {
      return false;
    }
    if (hasValidTo && entry.date > dateTo) {
      return false;
    }
    if (query.length > 0) {
      const haystacks = [
        entry.note.toLowerCase(),
        entry.category.toLowerCase(),
        entry.date.toLowerCase(),
        String(entry.amount).toLowerCase(),
      ];
      if (!haystacks.some((value) => value.includes(query))) {
        return false;
      }
    }
    return true;
  });
}

function isValidEntryRecord(raw: unknown): raw is TransactionEntry {
  if (!raw || typeof raw !== 'object') return false;
  const item = raw as Record<string, unknown>;

  if (typeof item.id !== 'string' || item.id.trim().length === 0) return false;
  if (typeof item.date !== 'string' || !isValidIsoDate(item.date)) return false;
  if (item.type !== 'in' && item.type !== 'out') return false;
  if (typeof item.category !== 'string' || item.category.trim().length === 0) {
    return false;
  }
  if (
    typeof item.amount !== 'number' ||
    !Number.isFinite(item.amount) ||
    round2(item.amount) <= 0 ||
    item.amount > 10_000_000
  ) {
    return false;
  }
  if (typeof item.note !== 'string') return false;
  if (typeof item.createdAt !== 'number' || !Number.isFinite(item.createdAt)) {
    return false;
  }
  if (typeof item.updatedAt !== 'number' || !Number.isFinite(item.updatedAt)) {
    return false;
  }
  return true;
}

function isValidStoredState(raw: unknown): raw is MoneyWiseState {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;

  if (obj.version !== 1) return false;
  if (typeof obj.studentName !== 'string' || obj.studentName.trim().length === 0) {
    return false;
  }
  if (!Array.isArray(obj.entries)) return false;
  if (!obj.entries.every(isValidEntryRecord)) return false;

  if (!obj.goal || typeof obj.goal !== 'object') return false;
  const goal = obj.goal as Record<string, unknown>;
  if (typeof goal.title !== 'string' || goal.title.trim().length === 0) {
    return false;
  }
  if (
    typeof goal.targetAmount !== 'number' ||
    !Number.isFinite(goal.targetAmount) ||
    round2(goal.targetAmount) <= 0 ||
    goal.targetAmount > 10_000_000
  ) {
    return false;
  }
  if (typeof goal.targetDate !== 'string' || !isValidIsoDate(goal.targetDate)) {
    return false;
  }

  if (!obj.monthlyBudget || typeof obj.monthlyBudget !== 'object') return false;
  const budget = obj.monthlyBudget as Record<string, unknown>;
  if (
    typeof budget.limit !== 'number' ||
    !Number.isFinite(budget.limit) ||
    round2(budget.limit) <= 0 ||
    budget.limit > 10_000_000
  ) {
    return false;
  }

  return true;
}

function getDefaultStorage(): Storage | undefined {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      return globalThis.localStorage;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

/**
 * Loads persisted state from localStorage. Preserves valid empty `entries: []`
 * without re-seeding sample data. Falls back to sample data if missing or corrupt.
 */
export function loadState(
  todayStr: string = getTodayIsoDate(),
  storage: Pick<Storage, 'getItem'> | undefined = getDefaultStorage()
): MoneyWiseState {
  if (!storage) {
    return createSampleState(todayStr);
  }

  try {
    const rawJson = storage.getItem(STORAGE_KEY);
    if (!rawJson) {
      return createSampleState(todayStr);
    }

    const parsed: unknown = JSON.parse(rawJson);
    if (!isValidStoredState(parsed)) {
      return createSampleState(todayStr);
    }

    return {
      ...parsed,
      entries: sortEntriesNewestFirst(parsed.entries),
    };
  } catch {
    return createSampleState(todayStr);
  }
}

/**
 * Persists MoneyWise state newest-first to localStorage, ignoring storage quota errors.
 */
export function saveState(
  state: MoneyWiseState,
  storage: Pick<Storage, 'setItem'> | undefined = getDefaultStorage()
): boolean {
  if (!storage) return false;

  try {
    const normalized: MoneyWiseState = {
      ...state,
      entries: sortEntriesNewestFirst(state.entries),
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return true;
  } catch {
    return false;
  }
}

export function createEntryId(): string {
  if (
    typeof globalThis !== 'undefined' &&
    globalThis.crypto &&
    typeof globalThis.crypto.randomUUID === 'function'
  ) {
    return globalThis.crypto.randomUUID();
  }
  return `mw_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
