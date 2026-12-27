import { FormEvent, useEffect, useState } from 'react';
import { Calendar, Check, Target } from 'lucide-react';
import type { GoalProgressMetrics, SavingsGoal } from '../../types/moneywise';
import { formatInr } from '../../lib/currency';
import { validateGoalInput } from '../../lib/validation';

interface SavingsGoalCardProps {
  goal: SavingsGoal;
  progress: GoalProgressMetrics;
  onUpdateGoal: (nextGoal: SavingsGoal) => void;
}

export function SavingsGoalCard({
  goal,
  progress,
  onUpdateGoal,
}: SavingsGoalCardProps) {
  const [title, setTitle] = useState(goal.title);
  const [targetAmount, setTargetAmount] = useState(String(goal.targetAmount));
  const [targetDate, setTargetDate] = useState(goal.targetDate);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setTitle(goal.title);
    setTargetAmount(String(goal.targetAmount));
    setTargetDate(goal.targetDate);
    setError(null);
  }, [goal.title, goal.targetAmount, goal.targetDate]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateGoalInput({
      title,
      targetAmount,
      targetDate,
    });

    if (!result.ok) {
      setError(result.error);
      setSavedNotice(false);
      return;
    }

    setError(null);
    onUpdateGoal(result.value);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const daysLabel =
    progress.remainingDays > 0
      ? `${progress.remainingDays} day(s) left`
      : progress.remainingDays === 0
        ? 'Target date is today'
        : `${Math.abs(progress.remainingDays)} day(s) past target`;

  return (
    <section
      data-testid="goal-card"
      aria-labelledby="savings-goal-heading"
      className="zine-card min-w-0 bg-white p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#3B5BFF] text-white"
            >
              <Target className="h-4 w-4" />
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#52525B]">
              Savings Goal
            </span>
            <span
              className={`zine-pill px-2.5 py-0.5 text-[11px] font-extrabold ${
                progress.isAchieved
                  ? 'bg-[#B8F26B] text-[#18181B]'
                  : 'bg-[#F3EFE4] text-[#18181B]'
              }`}
            >
              {progress.isAchieved ? 'Goal Achieved!' : daysLabel}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2
              id="savings-goal-heading"
              className="font-display truncate text-xl font-extrabold text-[#18181B] sm:text-2xl"
            >
              {goal.title}
            </h2>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#52525B]">
              <span className="font-mono-num tabular-nums font-bold text-[#18181B]">
                Target: {formatInr(goal.targetAmount)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                By {goal.targetDate}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3">
        <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
          <p
            data-testid="goal-progress-text"
            className="text-sm font-extrabold text-[#18181B]"
          >
            <span className="font-mono-num tabular-nums">
              {progress.progressPercent}%
            </span>{' '}
            funded ({formatInr(progress.savedTowardGoal)} of{' '}
            {formatInr(goal.targetAmount)})
          </p>
          <span className="font-mono-num tabular-nums text-xs font-bold text-[#52525B]">
            {progress.isAchieved
              ? 'Ready to buy!'
              : `${formatInr(progress.amountRemaining)} to go`}
          </span>
        </div>

        <div className="h-4 w-full overflow-hidden rounded-full border-2 border-[#18181B] bg-[#F3EFE4]">
          <div
            data-testid="goal-progress-bar"
            role="progressbar"
            aria-label="Savings goal progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.progressPercent}
            style={{ width: `${progress.progressPercent}%` }}
            className={`h-full transition-all duration-300 ${
              progress.isAchieved ? 'bg-[#B8F26B]' : 'bg-[#3B5BFF]'
            }`}
          />
        </div>
      </div>

      {/* Inline Goal Editor Form */}
      <form
        noValidate
        data-testid="goal-form"
        onSubmit={handleSubmit}
        className="mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3"
      >
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1.2fr_0.9fr_1fr_auto] sm:items-end">
          <label className="flex min-w-0 flex-col gap-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
              Goal Title
            </span>
            <input
              type="text"
              data-testid="goal-title-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Headphones"
              className="zine-input w-full px-2.5 py-1.5 text-sm font-semibold"
            />
          </label>

          <label className="flex min-w-0 flex-col gap-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
              Target (₹)
            </span>
            <input
              type="text"
              inputMode="decimal"
              data-testid="goal-amount-input"
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              placeholder="2000"
              className="zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"
            />
          </label>

          <label className="flex min-w-0 flex-col gap-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
              Target Date
            </span>
            <input
              type="text"
              inputMode="numeric"
              placeholder="YYYY-MM-DD"
              data-testid="goal-date-input"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="zine-input font-mono-num w-full px-2.5 py-1.5 text-sm font-semibold"
            />
          </label>

          <button
            type="submit"
            data-testid="goal-submit-btn"
            className="zine-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FFD84D] px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#B8F26B]"
          >
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{savedNotice ? 'Saved!' : 'Update Goal'}</span>
          </button>
        </div>

        {error && (
          <p
            role="alert"
            data-testid="goal-error"
            className="mt-2.5 rounded-lg border-2 border-[#18181B] bg-[#FFF1EE] px-3 py-1.5 text-xs font-bold text-[#C82A0E]"
          >
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
