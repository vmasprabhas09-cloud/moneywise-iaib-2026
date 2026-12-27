import { FormEvent, useEffect, useState } from 'react';
import { Check, Gauge, Trash2 } from 'lucide-react';
import type { MonthlyBudget, MonthlyBudgetMetrics } from '../../types/moneywise';
import { formatInr } from '../../lib/currency';
import { playSfx } from '../../lib/sound';
import { validateBudgetInput } from '../../lib/validation';

interface MonthlyBudgetCardProps {
  budget: MonthlyBudgetMetrics | null;
  thisMonthSpent: number;
  onUpdateBudget: (next: MonthlyBudget) => void;
  onClearBudget: () => void;
}

const STATUS_META = {
  'on-track': {
    label: 'On Track',
    pill: 'bg-[#B8F26B] text-[#18181B]',
    bar: 'bg-[#B8F26B]',
  },
  caution: {
    label: 'Caution',
    pill: 'bg-[#FFD84D] text-[#18181B]',
    bar: 'bg-[#FFD84D]',
  },
  over: {
    label: 'Over Budget',
    pill: 'bg-[#FF6B4A] text-white',
    bar: 'bg-[#FF6B4A]',
  },
} as const;

export function MonthlyBudgetCard({
  budget,
  thisMonthSpent,
  onUpdateBudget,
  onClearBudget,
}: MonthlyBudgetCardProps) {
  const [limitDraft, setLimitDraft] = useState(budget ? String(budget.limit) : '');
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setLimitDraft(budget ? String(budget.limit) : '');
    setError(null);
  }, [budget?.limit]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateBudgetInput({ limit: limitDraft });
    if (!result.ok) {
      playSfx('error');
      setError(result.error);
      setSavedNotice(false);
      return;
    }

    setError(null);
    playSfx('edit');
    onUpdateBudget(result.value);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const meta = budget ? STATUS_META[budget.status] : null;
  const barWidth = budget ? Math.min(100, Math.max(0, budget.usagePercent)) : 0;

  return (
    <section
      data-testid="monthly-budget-card"
      aria-labelledby="monthly-budget-heading"
      className="zine-card flex h-full min-w-0 flex-col justify-between bg-white p-4 sm:p-5"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FFD84D]"
            >
              <Gauge className="h-4 w-4 text-[#18181B]" />
            </span>
            <div>
              <h2
                id="monthly-budget-heading"
                className="font-display text-lg font-extrabold text-[#18181B]"
              >
                Monthly Budget
              </h2>
              <p className="text-xs font-semibold text-[#52525B]">
                This calendar month&apos;s spend cap
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${
                meta ? meta.pill : 'bg-[#F3EFE4] text-[#52525B]'
              }`}
            >
              {meta ? meta.label : 'Not Set'}
            </span>
            {budget && (
              <button
                type="button"
                data-testid="budget-clear-btn"
                aria-label="Clear monthly budget"
                onClick={() => {
                  playSfx('delete');
                  onClearBudget();
                }}
                className="inline-flex items-center rounded-lg border border-[#18181B]/30 bg-white p-1 text-[#52525B] hover:border-[#18181B] hover:bg-[#FFF1EE] hover:text-[#C82A0E]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {budget && meta ? (
          <div className="mt-4">
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-xs font-bold">
              <span className="font-mono-num tabular-nums text-[#18181B]">
                {formatInr(budget.thisMonthSpent)} of {formatInr(budget.limit)}{' '}
                used ({budget.usagePercent}%)
              </span>
              <span
                className={`font-mono-num tabular-nums ${
                  budget.remaining < 0 ? 'text-[#C82A0E]' : 'text-[#52525B]'
                }`}
              >
                {budget.remaining >= 0
                  ? `${formatInr(budget.remaining)} left`
                  : `Over by ${formatInr(Math.abs(budget.remaining))}`}
              </span>
            </div>

            <div className="h-3.5 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]">
              <div
                role="progressbar"
                aria-label="Monthly budget usage"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.min(100, budget.usagePercent)}
                style={{ width: `${barWidth}%` }}
                className={`h-full transition-[width,background-color] duration-300 ${meta.bar}`}
              />
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-xl border-2 border-dashed border-[#18181B]/30 bg-[#FBF8F1] px-3 py-3 text-xs font-semibold text-[#52525B]">
            Spent this month:{' '}
            <span className="font-mono-num tabular-nums font-bold text-[#18181B]">
              {formatInr(thisMonthSpent)}
            </span>
            . Set a monthly cap below to activate budget tracking and warnings.
          </div>
        )}
      </div>

      <form
        noValidate
        data-testid="budget-form"
        onSubmit={handleSubmit}
        className="mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3"
      >
        <div className="flex flex-wrap items-end gap-2">
          <label className="min-w-0 flex-1">
            <span className="mb-1 block text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
              Monthly Limit (₹)
            </span>
            <input
              type="text"
              inputMode="decimal"
              data-testid="budget-limit-input"
              value={limitDraft}
              onChange={(e) => setLimitDraft(e.target.value)}
              placeholder="e.g. 1500"
              className="zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"
            />
          </label>
          <button
            type="submit"
            data-testid="budget-submit-btn"
            className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#B8F26B] px-3.5 py-2 text-xs font-extrabold text-[#18181B]"
          >
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{savedNotice ? 'Saved!' : budget ? 'Update Budget' : 'Set Budget'}</span>
          </button>
        </div>

        {error && (
          <p
            role="alert"
            data-testid="budget-error"
            className="mt-2 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-2.5 py-1.5 text-xs font-bold text-[#C82A0E]"
          >
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
