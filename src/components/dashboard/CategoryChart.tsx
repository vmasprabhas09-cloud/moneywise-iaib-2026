import { PieChart } from 'lucide-react';
import type { CategorySlice } from '../../types/moneywise';
import { formatInr } from '../../lib/currency';

interface CategoryChartProps {
  breakdown: CategorySlice[];
  totalSpent: number;
}

const SLICE_COLORS = [
  '#FF6B4A',
  '#3B5BFF',
  '#FFD84D',
  '#B8F26B',
  '#A855F7',
  '#14B8A6',
] as const;

export function CategoryChart({ breakdown, totalSpent }: CategoryChartProps) {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;

  // Build SVG stroke segments for donut chart
  let cumulativeFraction = 0;
  const segments = breakdown.map((slice, index) => {
    const fraction = totalSpent > 0 ? slice.amount / totalSpent : 0;
    const dashLength = fraction * circumference;
    const dashOffset = -cumulativeFraction * circumference;
    cumulativeFraction += fraction;
    return {
      ...slice,
      color: SLICE_COLORS[index % SLICE_COLORS.length],
      dashLength,
      dashOffset,
    };
  });

  return (
    <section
      data-testid="category-chart"
      aria-labelledby="category-chart-heading"
      className="zine-card flex min-w-0 flex-col justify-between bg-white p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#FF6B4A] text-white"
          >
            <PieChart className="h-4 w-4" />
          </span>
          <div>
            <h2
              id="category-chart-heading"
              className="font-display text-lg font-extrabold text-[#18181B]"
            >
              Spending by Category
            </h2>
            <p className="text-xs font-semibold text-[#52525B]">
              Full ledger expense breakdown
            </p>
          </div>
        </div>
        <span className="font-mono-num tabular-nums zine-pill bg-[#F3EFE4] px-3 py-1 text-xs font-extrabold text-[#18181B]">
          {formatInr(totalSpent)}
        </span>
      </div>

      {totalSpent <= 0 || breakdown.length === 0 ? (
        <div className="mt-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center">
          <p className="text-sm font-extrabold text-[#18181B]">
            No expenses logged yet
          </p>
          <p className="mt-1 max-w-xs text-xs font-medium text-[#52525B]">
            Add a Money Out entry below to see your donut breakdown and top spending categories.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 items-center gap-5 sm:grid-cols-[160px_1fr]">
          {/* Donut SVG */}
          <div className="relative mx-auto flex h-40 w-40 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 148 148"
              className="h-full w-full -rotate-90"
              role="img"
              aria-label={`Category spending chart totaling ${formatInr(totalSpent)}`}
            >
              <circle
                cx="74"
                cy="74"
                r={radius}
                fill="none"
                stroke="#F3EFE4"
                strokeWidth="22"
              />
              {segments.map((seg) => (
                <circle
                  key={seg.category}
                  cx="74"
                  cy="74"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="22"
                  strokeDasharray={`${seg.dashLength} ${circumference}`}
                  strokeDashoffset={seg.dashOffset}
                  strokeLinecap="butt"
                />
              ))}
              <circle
                cx="74"
                cy="74"
                r={radius - 11}
                fill="none"
                stroke="#18181B"
                strokeWidth="2"
              />
              <circle
                cx="74"
                cy="74"
                r={radius + 11}
                fill="none"
                stroke="#18181B"
                strokeWidth="2"
              />
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#52525B]">
                Spent
              </span>
              <span className="font-mono-num tabular-nums text-sm font-extrabold text-[#18181B]">
                {formatInr(totalSpent)}
              </span>
            </div>
          </div>

          {/* Horizontal Breakdown Bars */}
          <ul className="min-w-0 space-y-2.5">
            {segments.map((seg) => (
              <li key={seg.category} className="min-w-0">
                <div className="mb-1 flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="flex min-w-0 items-center gap-2 text-[#18181B]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-3 w-3 shrink-0 rounded-sm border border-[#18181B]"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="truncate">{seg.category}</span>
                  </span>
                  <span className="font-mono-num tabular-nums shrink-0 text-[#18181B]">
                    {formatInr(seg.amount)}{' '}
                    <span className="text-[#52525B]">({seg.percentage}%)</span>
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#18181B] bg-[#F3EFE4]">
                  <div
                    style={{
                      width: `${Math.max(4, seg.percentage)}%`,
                      backgroundColor: seg.color,
                    }}
                    className="h-full"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
