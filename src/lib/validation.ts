import {
  BudgetInputDraft,
  EntryInputDraft,
  GoalInputDraft,
  MonthlyBudget,
  SavingsGoal,
  ValidatedEntryInput,
  ValidationResult,
} from '../types/moneywise';
import { round2 } from './currency';

const MAX_AMOUNT = 10_000_000;
const MAX_NOTE_LENGTH = 160;
const MAX_GOAL_TITLE_LENGTH = 60;
const MAX_NAME_LENGTH = 40;

export function validateStudentName(raw: string): ValidationResult<string> {
  const cleaned = typeof raw === 'string' ? raw.trim() : '';
  if (cleaned.length > MAX_NAME_LENGTH) {
    return {
      ok: false,
      error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.`,
    };
  }
  return { ok: true, value: cleaned };
}

/**
 * Strict Gregorian YYYY-MM-DD calendar date validation.
 */
export function isValidIsoDate(value: string): boolean {
  if (typeof value !== 'string') return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [yStr, mStr, dStr] = value.split('-');
  const y = Number(yStr);
  const m = Number(mStr);
  const d = Number(dStr);
  const dt = new Date(y, m - 1, d);

  return (
    dt.getFullYear() === y &&
    dt.getMonth() === m - 1 &&
    dt.getDate() === d
  );
}

/**
 * Strictly parses positive decimal numbers (> 0 after rounding to 2 decimals).
 * Rejects blanks, negatives, zero, sub-paisa 0.001, scientific notation, and trailing garbage.
 */
export function parseStrictPositiveAmount(
  raw: string | number
): ValidationResult<number> {
  const str =
    typeof raw === 'number'
      ? Number.isFinite(raw)
        ? String(raw)
        : ''
      : typeof raw === 'string'
        ? raw.trim()
        : '';

  if (!str) {
    return { ok: false, error: 'Please enter a positive amount greater than ₹0.' };
  }

  if (!/^\d+(\.\d+)?$/.test(str)) {
    return {
      ok: false,
      error: 'Enter a valid positive number using digits and at most one decimal point.',
    };
  }

  const parsed = Number(str);
  if (!Number.isFinite(parsed)) {
    return { ok: false, error: 'Amount must be a finite number.' };
  }

  if (parsed > MAX_AMOUNT) {
    return { ok: false, error: 'Amount cannot exceed ₹1,00,00,000.' };
  }

  const rounded = round2(parsed);
  if (rounded <= 0) {
    return { ok: false, error: 'Amount must be greater than ₹0.00.' };
  }

  return { ok: true, value: rounded };
}

export function validateEntryInput(
  input: EntryInputDraft
): ValidationResult<ValidatedEntryInput> {
  const date = typeof input.date === 'string' ? input.date.trim() : '';
  if (!date) {
    return { ok: false, error: 'Date is required (YYYY-MM-DD).' };
  }
  if (!isValidIsoDate(date)) {
    return {
      ok: false,
      error: 'Please enter a valid calendar date in YYYY-MM-DD format.',
    };
  }

  if (input.type !== 'in' && input.type !== 'out') {
    return { ok: false, error: 'Entry type must be Money In or Money Out.' };
  }

  const category = typeof input.category === 'string' ? input.category.trim() : '';
  if (!category) {
    return { ok: false, error: 'Please select a category.' };
  }

  const amountResult = parseStrictPositiveAmount(input.amount);
  if (!amountResult.ok) {
    return amountResult;
  }

  const note = typeof input.note === 'string' ? input.note.trim() : '';
  if (note.length > MAX_NOTE_LENGTH) {
    return {
      ok: false,
      error: `Note must be ${MAX_NOTE_LENGTH} characters or fewer.`,
    };
  }

  return {
    ok: true,
    value: {
      date,
      type: input.type,
      category,
      amount: amountResult.value,
      note,
    },
  };
}

export function validateGoalInput(
  input: GoalInputDraft
): ValidationResult<SavingsGoal> {
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  if (!title) {
    return { ok: false, error: 'Goal title is required.' };
  }
  if (title.length > MAX_GOAL_TITLE_LENGTH) {
    return {
      ok: false,
      error: `Goal title must be ${MAX_GOAL_TITLE_LENGTH} characters or fewer.`,
    };
  }

  const amountResult = parseStrictPositiveAmount(input.targetAmount);
  if (!amountResult.ok) {
    return amountResult;
  }

  const targetDate =
    typeof input.targetDate === 'string' ? input.targetDate.trim() : '';
  if (!targetDate) {
    return { ok: false, error: 'Target date is required (YYYY-MM-DD).' };
  }
  if (!isValidIsoDate(targetDate)) {
    return {
      ok: false,
      error: 'Please enter a valid target calendar date in YYYY-MM-DD format.',
    };
  }

  return {
    ok: true,
    value: {
      title,
      targetAmount: amountResult.value,
      targetDate,
    },
  };
}

export function validateBudgetInput(
  input: BudgetInputDraft
): ValidationResult<MonthlyBudget> {
  const limitResult = parseStrictPositiveAmount(input.limit);
  if (!limitResult.ok) {
    return limitResult;
  }

  return {
    ok: true,
    value: {
      limit: limitResult.value,
    },
  };
}
