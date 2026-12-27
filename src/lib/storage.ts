import {
  EntryFilter,
  LegacyMoneyWiseStateV1,
  MoneyWiseState,
  TransactionEntry,
  ValidationResult,
} from '../types/moneywise';
import { round2 } from './currency';
import {
  MAX_BACKUP_FILE_BYTES,
  MAX_IMPORT_ENTRIES,
  safeJsonParse,
  sanitizeCsvTextCell,
} from './security';
import { isValidIsoDate } from './validation';

export const STORAGE_KEY = 'moneywise:v2:state';
export const LEGACY_STORAGE_KEY = 'moneywise:v1:state';

export const DEFAULT_ENTRY_FILTER: EntryFilter = {
  type: 'all',
  category: 'all',
  dateFrom: '',
  dateTo: '',
  search: '',
};

/**
 * Clean real-user launch state with zero pre-loaded demo entries, goal, or budget.
 */
export function createEmptyState(): MoneyWiseState {
  return {
    version: 2,
    studentName: '',
    entries: [],
    goal: null,
    monthlyBudget: null,
  };
}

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

function isValidGoalRecord(raw: unknown): boolean {
  if (!raw || typeof raw !== 'object') return false;
  const goal = raw as Record<string, unknown>;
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
  return true;
}

function isValidBudgetRecord(raw: unknown): boolean {
  if (!raw || typeof raw !== 'object') return false;
  const budget = raw as Record<string, unknown>;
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

function isValidStoredStateV2(raw: unknown): raw is MoneyWiseState {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;

  if (obj.version !== 2) return false;
  if (typeof obj.studentName !== 'string' || obj.studentName.length > 40) {
    return false;
  }
  if (!Array.isArray(obj.entries) || obj.entries.length > MAX_IMPORT_ENTRIES || !obj.entries.every(isValidEntryRecord)) {
    return false;
  }
  if (obj.goal !== null && !isValidGoalRecord(obj.goal)) {
    return false;
  }
  if (obj.monthlyBudget !== null && !isValidBudgetRecord(obj.monthlyBudget)) {
    return false;
  }

  return true;
}

function isValidLegacyStateV1(raw: unknown): raw is LegacyMoneyWiseStateV1 {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;

  if (obj.version !== 1) return false;
  if (typeof obj.studentName !== 'string' || obj.studentName.trim().length === 0) {
    return false;
  }
  if (!Array.isArray(obj.entries) || obj.entries.length > MAX_IMPORT_ENTRIES || !obj.entries.every(isValidEntryRecord)) {
    return false;
  }
  if (!isValidGoalRecord(obj.goal)) return false;
  if (!isValidBudgetRecord(obj.monthlyBudget)) return false;

  return true;
}

function isUntouchedLegacyDemoState(v1: LegacyMoneyWiseStateV1): boolean {
  const isDefaultDemoProfile =
    v1.studentName.trim() === 'Kabir' &&
    v1.goal.title.trim() === 'Headphones' &&
    v1.goal.targetAmount === 2000 &&
    v1.monthlyBudget.limit === 1500;

  if (!isDefaultDemoProfile) return false;

  // Empty ledger or strictly sample-entry-* records mean no real user entries were added
  return v1.entries.every((entry) => entry.id.startsWith('sample-entry-'));
}

function migrateLegacyV1ToV2(v1: LegacyMoneyWiseStateV1): MoneyWiseState {
  return {
    version: 2,
    studentName: v1.studentName.trim() === 'Kabir' ? '' : v1.studentName.trim(),
    entries: sortEntriesNewestFirst(v1.entries),
    goal: {
      title: v1.goal.title.trim(),
      targetAmount: round2(v1.goal.targetAmount),
      targetDate: v1.goal.targetDate,
    },
    monthlyBudget: {
      limit: round2(v1.monthlyBudget.limit),
    },
  };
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
 * Loads persisted state from localStorage.
 * - Valid v2 state is returned directly (preserving empty real-user state).
 * - Legacy v1 state is migrated ONLY if it contains real user changes (never
 *   carrying forward untouched fictional demo data).
 * - Missing or corrupt storage initializes cleanly to an empty real-user state.
 */
export function loadState(
  storage: Pick<Storage, 'getItem'> | undefined = getDefaultStorage()
): MoneyWiseState {
  if (!storage) {
    return createEmptyState();
  }

  try {
    const rawV2 = storage.getItem(STORAGE_KEY);
    if (rawV2) {
      const parsed: unknown = JSON.parse(rawV2);
      if (isValidStoredStateV2(parsed)) {
        return {
          ...parsed,
          studentName: parsed.studentName.trim(),
          entries: sortEntriesNewestFirst(parsed.entries),
        };
      }
      return createEmptyState();
    }

    const rawV1 = storage.getItem(LEGACY_STORAGE_KEY);
    if (rawV1) {
      const parsedV1: unknown = JSON.parse(rawV1);
      if (isValidLegacyStateV1(parsedV1) && !isUntouchedLegacyDemoState(parsedV1)) {
        return migrateLegacyV1ToV2(parsedV1);
      }
    }

    return createEmptyState();
  } catch {
    return createEmptyState();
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
      version: 2,
      studentName: state.studentName.trim(),
      entries: sortEntriesNewestFirst(state.entries),
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return true;
  } catch {
    return false;
  }
}

/**
 * Clears both current and legacy MoneyWise keys from browser storage.
 */
export function clearStoredState(
  storage: Pick<Storage, 'removeItem'> | undefined = getDefaultStorage()
): boolean {
  if (!storage) return false;
  try {
    storage.removeItem(STORAGE_KEY);
    storage.removeItem(LEGACY_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

/**
 * Serializes current state as formatted JSON backup text for download.
 */
export function serializeBackupJson(state: MoneyWiseState): string {
  const normalized: MoneyWiseState = {
    ...state,
    version: 2,
    studentName: state.studentName.trim(),
    entries: sortEntriesNewestFirst(state.entries),
  };
  return JSON.stringify(normalized, null, 2);
}

/**
 * Parses and strictly validates an imported JSON backup (v2 or v1).
 */
export function parseBackupJson(rawJson: string): ValidationResult<MoneyWiseState> {
  if (typeof rawJson !== 'string' || rawJson.trim().length === 0) {
    return { ok: false, error: 'Backup file is empty.' };
  }
  if (rawJson.length > MAX_BACKUP_FILE_BYTES) {
    return { ok: false, error: 'Backup file exceeds the 2 MB safety limit.' };
  }

  let parsed: unknown;
  try {
    parsed = safeJsonParse(rawJson);
  } catch {
    return {
      ok: false,
      error: 'Invalid or unsafe JSON file. Choose a valid MoneyWise backup.',
    };
  }

  if (isValidStoredStateV2(parsed)) {
    return {
      ok: true,
      value: {
        ...parsed,
        studentName: parsed.studentName.trim(),
        entries: sortEntriesNewestFirst(parsed.entries),
      },
    };
  }

  if (isValidLegacyStateV1(parsed)) {
    return {
      ok: true,
      value: migrateLegacyV1ToV2(parsed),
    };
  }

  return {
    ok: false,
    error: 'Backup schema does not match MoneyWise. Export a fresh backup and try again.',
  };
}

function escapeCsvCell(value: string | number, isText = true): string {
  const raw = String(value);
  const str = isText ? sanitizeCsvTextCell(raw) : raw;
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Exports ledger entries newest-first to RFC-4180 CSV with formula-injection neutralization.
 */
export function exportEntriesToCsv(entries: readonly TransactionEntry[]): string {
  const header = ['Date', 'Type', 'Category', 'Amount (INR)', 'Note'];
  const sorted = sortEntriesNewestFirst(entries);
  const rows = sorted.map((entry) => [
    escapeCsvCell(entry.date, false),
    escapeCsvCell(entry.type === 'in' ? 'Money In' : 'Money Out'),
    escapeCsvCell(entry.category),
    escapeCsvCell(round2(entry.amount).toFixed(2), false),
    escapeCsvCell(entry.note),
  ]);

  return [header.join(','), ...rows.map((cols) => cols.join(','))].join('\r\n');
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
