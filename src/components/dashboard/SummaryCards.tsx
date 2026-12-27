import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react';
import { formatInr } from '../../lib/currency';

interface SummaryCardsProps {
  totalReceived: number;
  totalSpent: number;
  currentBalance: number;
}

export function SummaryCards({
  totalReceived,
  totalSpent,
  currentBalance,
}: SummaryCardsProps) {
  const isNegativeBalance = currentBalance < 0;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
      <article className="zine-card min-w-0 bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#52525B]">
            Money Received
          </span>
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#B8F26B] text-[#18181B]"
          >
            <ArrowDownLeft className="h-4 w-4" />
          </span>
        </div>
        <p
          data-testid="kpi-received"
          className="font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]"
        >
          {formatInr(totalReceived)}
        </p>
        <p className="mt-1 text-xs font-medium text-[#52525B]">
          Pocket money, gigs &amp; cashback
        </p>
      </article>

      <article className="zine-card min-w-0 bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#52525B]">
            Money Spent
          </span>
          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FF6B4A] text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p
          data-testid="kpi-spent"
          className="font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold text-[#18181B]"
        >
          {formatInr(totalSpent)}
        </p>
        <p className="mt-1 text-xs font-medium text-[#52525B]">
          Total tracked expenses
        </p>
      </article>

      <article
        className={`zine-card min-w-0 p-4 ${
          isNegativeBalance ? 'bg-[#FFF0EC]' : 'bg-[#F3EFE4]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#52525B]">
            Current Balance
          </span>
          <span
            aria-hidden="true"
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] ${
              isNegativeBalance ? 'bg-[#FF6B4A] text-white' : 'bg-[#FFD84D] text-[#18181B]'
            }`}
          >
            <Wallet className="h-4 w-4" />
          </span>
        </div>
        <p
          data-testid="kpi-balance"
          className={`font-mono-num tabular-nums mt-2 truncate text-2xl font-extrabold ${
            isNegativeBalance ? 'text-[#C82A0E]' : 'text-[#18181B]'
          }`}
        >
          {formatInr(currentBalance)}
        </p>
        <p className="mt-1 text-xs font-medium text-[#52525B]">
          {isNegativeBalance ? 'Deficit — pause extra spends' : 'Available toward goal'}
        </p>
      </article>
    </div>
  );
}
