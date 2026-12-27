import { useState } from 'react';
import { Flame, Trophy } from 'lucide-react';
import type { NoSpendStreakMetrics } from '../../types/moneywise';
import { playSfx } from '../../lib/sound';

interface NoSpendStreakCardProps {
  streak: NoSpendStreakMetrics;
}

export function NoSpendStreakCard({ streak }: NoSpendStreakCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(
    Math.max(0, streak.last7Days.length - 1)
  );

  const selectedDay = streak.last7Days[selectedIndex] ?? streak.last7Days[0];

  return (
    <section
      data-testid="streak-card"
      aria-labelledby="streak-card-heading"
      className="zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B]"
            >
              <Flame className="h-4 w-4 text-[#18181B]" />
            </span>
            <div>
              <h2
                id="streak-card-heading"
                className="font-display text-lg font-extrabold text-[#18181B]"
              >
                No-Spend Streak
              </h2>
              <p className="text-xs font-semibold text-[#52525B]">
                Consecutive days without Money Out
              </p>
            </div>
          </div>

          <span className="zine-pill inline-flex items-center gap-1 bg-[#F3EFE4] px-2.5 py-0.5 text-xs font-extrabold text-[#18181B]">
            <Trophy className="h-3.5 w-3.5 text-[#3B5BFF]" aria-hidden="true" />
            Best: <span className="font-mono-num tabular-nums">{streak.bestStreak}d</span>
          </span>
        </div>

        <div className="mt-4 flex items-baseline gap-3">
          <p className="font-mono-num tabular-nums text-4xl font-extrabold text-[#18181B]">
            {streak.currentStreak}
          </p>
          <span className="text-sm font-bold text-[#52525B]">
            day{streak.currentStreak === 1 ? '' : 's'} active streak
          </span>
        </div>
      </div>

      {/* Interactive 7-day streak strip */}
      <div className="mt-4 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3">
        <div className="grid grid-cols-7 gap-1.5">
          {streak.last7Days.map((day, idx) => {
            const isSelected = idx === selectedIndex;
            const statusLabel =
              day.status === 'spend'
                ? 'Spend logged'
                : day.status === 'no-spend'
                  ? 'No-spend day'
                  : 'Not tracked yet';
            const dotClass =
              day.status === 'spend'
                ? 'bg-[#FF6B4A] text-white'
                : day.status === 'no-spend'
                  ? 'bg-[#B8F26B] text-[#18181B]'
                  : 'bg-[#F3EFE4] text-[#52525B]';
            const dotGlyph =
              day.status === 'spend' ? '₹' : day.status === 'no-spend' ? '✓' : '–';

            return (
              <button
                key={day.date}
                type="button"
                onClick={() => {
                  playSfx('click');
                  setSelectedIndex(idx);
                }}
                aria-pressed={isSelected}
                aria-label={`${day.date} (${day.label}): ${statusLabel}`}
                className={`flex flex-col items-center gap-1 rounded-lg border-2 py-1.5 text-center transition-transform ${
                  isSelected
                    ? '-translate-y-0.5 border-[#18181B] bg-white shadow-[2px_2px_0px_#18181B]'
                    : 'border-transparent hover:border-[#18181B]/40'
                }`}
              >
                <span className="text-[10px] font-extrabold text-[#52525B]">
                  {day.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#18181B] text-[10px] font-extrabold ${dotClass}`}
                >
                  {dotGlyph}
                </span>
              </button>
            );
          })}
        </div>

        {selectedDay && (
          <p className="mt-2.5 text-center text-xs font-bold text-[#18181B]">
            <span className="font-mono-num tabular-nums">{selectedDay.date}</span>{' '}
            ({selectedDay.label}) —{' '}
            {selectedDay.status === 'spend'
              ? 'Expense logged on this day'
              : selectedDay.status === 'no-spend'
                ? 'Clean no-spend day!'
                : 'No entries logged yet'}
          </p>
        )}
      </div>
    </section>
  );
}
