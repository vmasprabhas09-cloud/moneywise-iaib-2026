import { RotateCcw, Sparkles } from 'lucide-react';

interface HeaderBarProps {
  studentName: string;
  onResetDemo: () => void;
}

export function HeaderBar({ studentName, onResetDemo }: HeaderBarProps) {
  return (
    <header className="w-full border-b-2 border-[#18181B] bg-[#FBF8F1]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#B8F26B] font-display text-xl font-extrabold text-[#18181B] shadow-[2px_2px_0px_#18181B]"
            >
              ₹
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                  MoneyWise
                </h1>
                <span className="zine-pill hidden items-center gap-1 bg-[#FFD84D] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#18181B] sm:inline-flex">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Student Edition
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs font-semibold text-[#52525B] sm:text-sm">
                {studentName}&apos;s Pocket Ledger • Local-only, zero login
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="zine-pill inline-flex items-center gap-1.5 bg-[#F3EFE4] px-3 py-1 text-xs font-bold text-[#18181B]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-[#3B5BFF]"
            />
            Sample Data Mode
          </span>
          <button
            type="button"
            data-testid="reset-demo-btn"
            onClick={onResetDemo}
            className="zine-btn inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] sm:text-sm"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </div>
    </header>
  );
}
