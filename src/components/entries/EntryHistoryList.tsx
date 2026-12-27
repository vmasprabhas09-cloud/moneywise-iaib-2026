import { useMemo } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Filter,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import {
  EntryFilter,
  MONEY_IN_CATEGORIES,
  MONEY_OUT_CATEGORIES,
  TransactionEntry,
} from '../../types/moneywise';
import { formatInr } from '../../lib/currency';
import { playSfx } from '../../lib/sound';

interface EntryHistoryListProps {
  entries: TransactionEntry[];
  allEntriesCount: number;
  allEntryCategories: string[];
  filter: EntryFilter;
  editingEntryId: string | null;
  onChangeFilter: (next: EntryFilter) => void;
  onClearFilter: () => void;
  onEditEntry: (entry: TransactionEntry) => void;
  onDeleteEntry: (id: string) => void;
}

export function EntryHistoryList({
  entries,
  allEntriesCount,
  allEntryCategories,
  filter,
  editingEntryId,
  onChangeFilter,
  onClearFilter,
  onEditEntry,
  onDeleteEntry,
}: EntryHistoryListProps) {
  const categoryOptions = useMemo(() => {
    const merged = new Set<string>([
      ...MONEY_IN_CATEGORIES,
      ...MONEY_OUT_CATEGORIES,
      ...allEntryCategories,
    ]);
    return Array.from(merged);
  }, [allEntryCategories]);

  const hasActiveFilter =
    filter.type !== 'all' ||
    filter.category !== 'all' ||
    filter.dateFrom.trim() !== '' ||
    filter.dateTo.trim() !== '' ||
    filter.search.trim() !== '';

  return (
    <section
      data-testid="entry-history-list"
      aria-labelledby="history-heading"
      className="zine-card min-w-0 bg-white p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#18181B] bg-[#F3EFE4]"
          >
            <Filter className="h-4 w-4 text-[#18181B]" />
          </span>
          <div>
            <h2
              id="history-heading"
              className="font-display text-xl font-extrabold text-[#18181B]"
            >
              Ledger History
            </h2>
            <p className="text-xs font-semibold text-[#52525B]">
              Showing{' '}
              <span className="font-mono-num tabular-nums font-bold text-[#18181B]">
                {entries.length}
              </span>{' '}
              of{' '}
              <span className="font-mono-num tabular-nums font-bold text-[#18181B]">
                {allEntriesCount}
              </span>{' '}
              entries (newest first)
            </p>
          </div>
        </div>

        <button
          type="button"
          data-testid="filter-clear-btn"
          onClick={() => {
            playSfx('click');
            onClearFilter();
          }}
          disabled={!hasActiveFilter}
          className="zine-btn inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE4] px-3 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear Filters</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-xl border-2 border-[#18181B] bg-[#FBF8F1] p-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
            Type
          </span>
          <select
            data-testid="filter-type"
            aria-label="Filter by type"
            value={filter.type}
            onChange={(e) =>
              onChangeFilter({
                ...filter,
                type: e.target.value as EntryFilter['type'],
              })
            }
            className="zine-input w-full px-2.5 py-1.5 text-xs font-bold"
          >
            <option value="all">All Types</option>
            <option value="in">Money In</option>
            <option value="out">Money Out</option>
          </select>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
            Category
          </span>
          <select
            data-testid="filter-category"
            aria-label="Filter by category"
            value={filter.category}
            onChange={(e) =>
              onChangeFilter({ ...filter, category: e.target.value })
            }
            className="zine-input w-full px-2.5 py-1.5 text-xs font-bold"
          >
            <option value="all">All Categories</option>
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
            From Date
          </span>
          <input
            type="text"
            inputMode="numeric"
            placeholder="YYYY-MM-DD"
            data-testid="filter-date-from"
            aria-label="Filter from date"
            value={filter.dateFrom}
            onChange={(e) =>
              onChangeFilter({ ...filter, dateFrom: e.target.value })
            }
            className="zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
            To Date
          </span>
          <input
            type="text"
            inputMode="numeric"
            placeholder="YYYY-MM-DD"
            data-testid="filter-date-to"
            aria-label="Filter to date"
            value={filter.dateTo}
            onChange={(e) =>
              onChangeFilter({ ...filter, dateTo: e.target.value })
            }
            className="zine-input font-mono-num w-full px-2.5 py-1.5 text-xs font-semibold"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1 sm:col-span-2 lg:col-span-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#52525B]">
            Search
          </span>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#52525B]"
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder="Note, category..."
              data-testid="filter-search"
              aria-label="Search entries"
              value={filter.search}
              onChange={(e) =>
                onChangeFilter({ ...filter, search: e.target.value })
              }
              className="zine-input w-full py-1.5 pl-8 pr-2.5 text-xs font-semibold"
            />
          </div>
        </label>
      </div>

      {/* Entries List */}
      {entries.length === 0 ? (
        <div className="mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#18181B]/35 bg-[#FBF8F1] px-4 py-10 text-center">
          <p className="text-sm font-extrabold text-[#18181B]">
            {allEntriesCount === 0
              ? 'Your ledger is empty'
              : 'No entries match your active filters'}
          </p>
          <p className="mt-1 max-w-sm text-xs font-medium text-[#52525B]">
            {allEntriesCount === 0
              ? 'Log a pocket money or expense entry using the form to start tracking.'
              : 'Try clearing or widening your date range, category, or search term.'}
          </p>
        </div>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {entries.map((entry) => {
            const isIn = entry.type === 'in';
            const isBeingEdited = editingEntryId === entry.id;
            return (
              <li
                key={entry.id}
                data-testid="entry-row"
                data-entry-id={entry.id}
                className={`flex min-w-0 flex-col justify-between gap-3 rounded-xl border-2 border-[#18181B] p-3 transition-colors sm:flex-row sm:items-center ${
                  isBeingEdited
                    ? 'bg-[#FFFBEA] shadow-[3px_3px_0px_#18181B]'
                    : 'bg-white hover:bg-[#FBF8F1]'
                }`}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#18181B] ${
                      isIn
                        ? 'bg-[#B8F26B] text-[#18181B]'
                        : 'bg-[#FF6B4A] text-white'
                    }`}
                  >
                    {isIn ? (
                      <ArrowDownLeft className="h-4 w-4" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-extrabold text-[#18181B]">
                        {entry.category}
                      </span>
                      <span
                        className={`zine-pill px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${
                          isIn
                            ? 'bg-[#B8F26B]/60 text-[#18181B]'
                            : 'bg-[#FF6B4A]/20 text-[#18181B]'
                        }`}
                      >
                        {isIn ? 'Money In' : 'Money Out'}
                      </span>
                      <span className="font-mono-num tabular-nums text-xs font-bold text-[#52525B]">
                        {entry.date}
                      </span>
                    </div>
                    <p className="mt-0.5 break-words text-xs font-medium text-[#52525B]">
                      {entry.note ? entry.note : 'No note added'}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`font-mono-num tabular-nums text-base font-extrabold ${
                      isIn ? 'text-[#15803D]' : 'text-[#C82A0E]'
                    }`}
                  >
                    {isIn ? '+' : '-'}
                    {formatInr(entry.amount)}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      data-testid="entry-edit-btn"
                      aria-label={`Edit ${entry.category} entry from ${entry.date}`}
                      onClick={() => {
                        playSfx('click');
                        onEditEntry(entry);
                      }}
                      className="zine-btn inline-flex items-center gap-1 rounded-lg bg-[#F3EFE4] px-2.5 py-1.5 text-xs font-extrabold text-[#18181B] hover:bg-[#FFD84D]"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      data-testid="entry-delete-btn"
                      aria-label={`Delete ${entry.category} entry from ${entry.date}`}
                      onClick={() => {
                        playSfx('delete');
                        onDeleteEntry(entry.id);
                      }}
                      className="zine-btn inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#C82A0E] hover:bg-[#FFF1EE]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
