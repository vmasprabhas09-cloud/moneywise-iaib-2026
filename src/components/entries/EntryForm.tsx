import { FormEvent, useMemo, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Check, PlusCircle, X } from 'lucide-react';
import {
  EntryType,
  MONEY_IN_CATEGORIES,
  MONEY_OUT_CATEGORIES,
  TransactionEntry,
  ValidatedEntryInput,
} from '../../types/moneywise';
import { getTodayIsoDate } from '../../lib/date';
import { allowClientAction } from '../../lib/security';
import { playSfx } from '../../lib/sound';
import { validateEntryInput } from '../../lib/validation';

interface EntryFormProps {
  editingEntry: TransactionEntry | null;
  onSaveEntry: (validated: ValidatedEntryInput, editingId: string | null) => void;
  onCancelEdit: () => void;
}

function getDefaultCategoryForType(type: EntryType): string {
  return type === 'in' ? MONEY_IN_CATEGORIES[0] : MONEY_OUT_CATEGORIES[0];
}

function isCategoryValidForType(category: string, type: EntryType): boolean {
  const list: readonly string[] =
    type === 'in' ? MONEY_IN_CATEGORIES : MONEY_OUT_CATEGORIES;
  return list.includes(category);
}

export function EntryForm({
  editingEntry,
  onSaveEntry,
  onCancelEdit,
}: EntryFormProps) {
  const [date, setDate] = useState<string>(
    () => editingEntry?.date ?? getTodayIsoDate()
  );
  const [type, setType] = useState<EntryType>(editingEntry?.type ?? 'out');
  const [category, setCategory] = useState<string>(
    editingEntry?.category ?? MONEY_OUT_CATEGORIES[0]
  );
  const [amount, setAmount] = useState<string>(
    editingEntry ? String(editingEntry.amount) : ''
  );
  const [note, setNote] = useState<string>(editingEntry?.note ?? '');
  const [honeypot, setHoneypot] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const categoryOptions = useMemo(() => {
    const base: string[] =
      type === 'in'
        ? [...MONEY_IN_CATEGORIES]
        : [...MONEY_OUT_CATEGORIES];
    if (category && !base.includes(category)) {
      base.push(category);
    }
    return base;
  }, [type, category]);

  const handleTypeChange = (nextType: EntryType) => {
    playSfx('toggle');
    setType(nextType);
    if (!isCategoryValidForType(category, nextType)) {
      setCategory(getDefaultCategoryForType(nextType));
    }
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Anti-bot honeypot trap (hidden field humans never fill)
    if (honeypot.trim().length > 0) {
      playSfx('error');
      setError('Automated submission blocked.');
      return;
    }

    // Gentle client-side anti-flood throttle
    if (!allowClientAction('entry-submit', 200)) {
      return;
    }

    const result = validateEntryInput({
      date,
      type,
      category,
      amount,
      note,
    });

    if (!result.ok) {
      playSfx('error');
      setError(result.error);
      return;
    }

    setError(null);
    const currentEditingId = editingEntry ? editingEntry.id : null;
    onSaveEntry(result.value, currentEditingId);

    if (!currentEditingId) {
      setAmount('');
      setNote('');
    }
  };

  const isEditing = editingEntry !== null;

  return (
    <section
      aria-labelledby="entry-form-heading"
      className="zine-card min-w-0 bg-white p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] ${
              isEditing ? 'bg-[#FFD84D]' : 'bg-[#B8F26B]'
            }`}
          >
            <PlusCircle className="h-4 w-4 text-[#18181B]" />
          </span>
          <div>
            <h2
              id="entry-form-heading"
              className="font-display text-xl font-extrabold text-[#18181B]"
            >
              {isEditing ? 'Edit Entry' : 'Log Pocket Entry'}
            </h2>
            <p className="text-xs font-semibold text-[#52525B]">
              {isEditing
                ? 'Update transaction details below'
                : 'Add Money In or Money Out — saved newest-first'}
            </p>
          </div>
        </div>

        {isEditing && (
          <span className="zine-pill bg-[#FFD84D] px-2.5 py-0.5 text-[11px] font-extrabold text-[#18181B]">
            Editing Mode
          </span>
        )}
      </div>

      <form
        noValidate
        data-testid="entry-form"
        onSubmit={handleSubmit}
        className="mt-4 space-y-3.5"
      >
        {/* Money In / Money Out Toggle */}
        <div>
          <span className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]">
            Type
          </span>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              data-testid="entry-type-in"
              aria-pressed={type === 'in'}
              onClick={() => handleTypeChange('in')}
              className={`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${
                type === 'in'
                  ? 'bg-[#B8F26B] text-[#18181B]'
                  : 'bg-[#FBF8F1] text-[#52525B]'
              }`}
            >
              <ArrowDownLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Money In</span>
            </button>

            <button
              type="button"
              data-testid="entry-type-out"
              aria-pressed={type === 'out'}
              onClick={() => handleTypeChange('out')}
              className={`zine-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold sm:text-sm ${
                type === 'out'
                  ? 'bg-[#FF6B4A] text-white'
                  : 'bg-[#FBF8F1] text-[#52525B]'
              }`}
            >
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Money Out</span>
            </button>
          </div>
        </div>

        {/* Date & Amount */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-end">
          <div className="min-w-0">
            <div className="mb-1 flex items-center justify-between gap-2">
              <label
                htmlFor="entry-date-field"
                className="text-xs font-extrabold uppercase tracking-wide text-[#52525B]"
              >
                Date
              </label>
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setDate(getTodayIsoDate());
                  setError(null);
                }}
                className="rounded-md border border-[#18181B] bg-[#F3EFE4] px-2 py-0.5 text-[11px] font-bold text-[#18181B] hover:bg-[#FFD84D]"
              >
                Today
              </button>
            </div>
            <input
              id="entry-date-field"
              type="text"
              inputMode="numeric"
              placeholder="YYYY-MM-DD"
              data-testid="entry-date-input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="entry-amount-field"
              className="mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]"
            >
              Amount (₹)
            </label>
            <input
              id="entry-amount-field"
              type="text"
              inputMode="decimal"
              placeholder="e.g. 250"
              data-testid="entry-amount-input"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="zine-input font-mono-num w-full px-3 py-2 text-sm font-semibold"
            />
          </div>
        </div>

        {/* Category & Note */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="entry-category-field"
              className="mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]"
            >
              Category
            </label>
            <select
              id="entry-category-field"
              data-testid="entry-category-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="zine-input w-full px-3 py-2 text-sm font-semibold"
            >
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="entry-note-field"
              className="mb-1 block text-xs font-extrabold uppercase tracking-wide text-[#52525B]"
            >
              Note (Optional)
            </label>
            <input
              id="entry-note-field"
              type="text"
              placeholder="e.g. Canteen samosa"
              data-testid="entry-note-input"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="zine-input w-full px-3 py-2 text-sm font-semibold"
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            data-testid="entry-error"
            className="rounded-xl border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-2 text-xs font-bold text-[#C82A0E]"
          >
            {error}
          </p>
        )}

        <div aria-hidden="true" className="hidden">
          <label htmlFor="entry-website-trap">Leave blank</label>
          <input
            id="entry-website-trap"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="submit"
            data-testid="entry-submit-btn"
            className="zine-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#3B5BFF] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#2E4AE6]"
          >
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isEditing ? 'Update Entry' : 'Add Entry'}</span>
          </button>

          {isEditing && (
            <button
              type="button"
              data-testid="entry-cancel-edit-btn"
              onClick={() => {
                playSfx('click');
                onCancelEdit();
              }}
              className="zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3.5 py-2.5 text-sm font-extrabold text-[#18181B] hover:bg-[#FFD84D]"
            >
              <X className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
