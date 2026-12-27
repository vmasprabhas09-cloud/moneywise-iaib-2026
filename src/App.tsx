import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  EntryFilter,
  MoneyWiseScene3DProps,
  MoneyWiseState,
  MonthlyBudget,
  SavingsGoal,
  TransactionEntry,
  ValidatedEntryInput,
} from './types/moneywise';
import { createSampleState } from './data/sampleData';
import { generateSmartAlerts } from './lib/alerts';
import { computeDashboardMetrics } from './lib/analytics';
import { analyzeWithLocalCoach } from './lib/coach';
import { getTodayIsoDate } from './lib/date';
import {
  createEntryId,
  DEFAULT_ENTRY_FILTER,
  filterEntries,
  loadState,
  saveState,
  sortEntriesNewestFirst,
} from './lib/storage';
import { HeaderBar } from './components/layout/HeaderBar';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { SavingsGoalCard } from './components/dashboard/SavingsGoalCard';
import { SmartAlertsPanel } from './components/dashboard/SmartAlertsPanel';
import { CategoryChart } from './components/dashboard/CategoryChart';
import { MoneyWiseScene3D } from './components/scene/MoneyWiseScene3D';
import { MonthlyBudgetCard } from './components/bonus/MonthlyBudgetCard';
import { NoSpendStreakCard } from './components/bonus/NoSpendStreakCard';
import { BadgesGrid } from './components/bonus/BadgesGrid';
import { LocalCoachCard } from './components/bonus/LocalCoachCard';
import { EntryForm } from './components/entries/EntryForm';
import { EntryHistoryList } from './components/entries/EntryHistoryList';

export function App() {
  const [state, setState] = useState<MoneyWiseState>(() => loadState());
  const [filter, setFilter] = useState<EntryFilter>(DEFAULT_ENTRY_FILTER);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [lastImpulse, setLastImpulse] =
    useState<MoneyWiseScene3DProps['lastImpulse']>(null);

  const entryFormContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const updateStateAndPersist = (
    updater: (prev: MoneyWiseState) => MoneyWiseState
  ) => {
    setState((prev) => {
      const next = updater(prev);
      saveState(next);
      return next;
    });
  };

  const todayStr = getTodayIsoDate();

  const metrics = useMemo(
    () => computeDashboardMetrics(state, todayStr),
    [state, todayStr]
  );

  const alerts = useMemo(
    () => generateSmartAlerts(state, metrics, todayStr),
    [state, metrics, todayStr]
  );

  const coachReport = useMemo(
    () => analyzeWithLocalCoach(state, metrics, todayStr),
    [state, metrics, todayStr]
  );

  const filteredEntries = useMemo(
    () => filterEntries(state.entries, filter),
    [state.entries, filter]
  );

  const allEntryCategories = useMemo(
    () => Array.from(new Set(state.entries.map((entry) => entry.category))),
    [state.entries]
  );

  const editingEntry = useMemo(
    () =>
      editingEntryId
        ? state.entries.find((entry) => entry.id === editingEntryId) ?? null
        : null,
    [state.entries, editingEntryId]
  );

  const handleSaveEntry = (
    validated: ValidatedEntryInput,
    targetEditingId: string | null
  ) => {
    const now = Date.now();
    const impulseId = targetEditingId ?? createEntryId();

    updateStateAndPersist((prev) => {
      if (targetEditingId) {
        const updatedEntries = prev.entries.map((entry) =>
          entry.id === targetEditingId
            ? {
                ...entry,
                date: validated.date,
                type: validated.type,
                category: validated.category,
                amount: validated.amount,
                note: validated.note,
                updatedAt: now,
              }
            : entry
        );
        return {
          ...prev,
          entries: sortEntriesNewestFirst(updatedEntries),
        };
      }

      const newEntry: TransactionEntry = {
        id: impulseId,
        date: validated.date,
        type: validated.type,
        category: validated.category,
        amount: validated.amount,
        note: validated.note,
        createdAt: now,
        updatedAt: now,
      };

      return {
        ...prev,
        entries: sortEntriesNewestFirst([newEntry, ...prev.entries]),
      };
    });

    setLastImpulse({
      id: impulseId,
      type: validated.type,
      timestamp: now,
    });
    setEditingEntryId(null);
  };

  const handleEditEntry = (entry: TransactionEntry) => {
    setEditingEntryId(entry.id);
    entryFormContainerRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  };

  const handleDeleteEntry = (id: string) => {
    updateStateAndPersist((prev) => ({
      ...prev,
      entries: prev.entries.filter((entry) => entry.id !== id),
    }));
    if (editingEntryId === id) {
      setEditingEntryId(null);
    }
  };

  const handleUpdateGoal = (nextGoal: SavingsGoal) => {
    updateStateAndPersist((prev) => ({
      ...prev,
      goal: nextGoal,
    }));
  };

  const handleUpdateBudget = (nextBudget: MonthlyBudget) => {
    updateStateAndPersist((prev) => ({
      ...prev,
      monthlyBudget: nextBudget,
    }));
  };

  const handleResetDemo = () => {
    const fresh = createSampleState(getTodayIsoDate());
    saveState(fresh);
    setState(fresh);
    setFilter(DEFAULT_ENTRY_FILTER);
    setEditingEntryId(null);
    setLastImpulse(null);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FBF8F1] text-[#18181B]">
      <HeaderBar
        studentName={state.studentName}
        onResetDemo={handleResetDemo}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {/* Hero: Summary KPIs + Savings Goal alongside Interactive 3D WebGL Scene */}
        <section
          aria-label="Dashboard overview and 3D savings vault"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
        >
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <SummaryCards
              totalReceived={metrics.totalReceived}
              totalSpent={metrics.totalSpent}
              currentBalance={metrics.currentBalance}
            />
            <SavingsGoalCard
              goal={state.goal}
              progress={metrics.goalProgress}
              onUpdateGoal={handleUpdateGoal}
            />
          </div>

          <div className="min-w-0 lg:col-span-5">
            <MoneyWiseScene3D
              progressPercent={metrics.goalProgress.progressPercent}
              currentBalance={metrics.currentBalance}
              goalTarget={state.goal.targetAmount}
              goalTitle={state.goal.title}
              streakDays={metrics.noSpendStreak.currentStreak}
              budgetStatus={metrics.monthlyBudget.status}
              lastImpulse={lastImpulse}
            />
          </div>
        </section>

        {/* Dynamic Smart Alerts */}
        <SmartAlertsPanel alerts={alerts} />

        {/* Analytics & Bonus Trackers Row 1 */}
        <section
          aria-label="Spending breakdown, monthly budget, and no-spend streak"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="min-w-0 lg:col-span-5">
            <CategoryChart
              breakdown={metrics.categoryBreakdown}
              totalSpent={metrics.totalSpent}
            />
          </div>
          <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-7">
            <MonthlyBudgetCard
              budget={metrics.monthlyBudget}
              onUpdateBudget={handleUpdateBudget}
            />
            <NoSpendStreakCard streak={metrics.noSpendStreak} />
          </div>
        </section>

        {/* Bonus Trackers Row 2: Milestones & Local Coach */}
        <section
          aria-label="Savings milestones and local money coach"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="min-w-0 lg:col-span-5">
            <BadgesGrid badges={metrics.badges} />
          </div>
          <div className="min-w-0 lg:col-span-7">
            <LocalCoachCard report={coachReport} />
          </div>
        </section>

        {/* Ledger Section: Entry Form + Filterable History */}
        <section
          aria-label="Pocket money entry form and ledger history"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
        >
          <div ref={entryFormContainerRef} className="min-w-0 lg:col-span-5">
            <EntryForm
              editingEntry={editingEntry}
              onSaveEntry={handleSaveEntry}
              onCancelEdit={() => setEditingEntryId(null)}
            />
          </div>

          <div className="min-w-0 lg:col-span-7">
            <EntryHistoryList
              entries={filteredEntries}
              allEntriesCount={state.entries.length}
              allEntryCategories={allEntryCategories}
              filter={filter}
              editingEntryId={editingEntryId}
              onChangeFilter={setFilter}
              onClearFilter={() => setFilter(DEFAULT_ENTRY_FILTER)}
              onEditEntry={handleEditEntry}
              onDeleteEntry={handleDeleteEntry}
            />
          </div>
        </section>
      </main>

      <footer className="mt-8 border-t-2 border-[#18181B] bg-[#F3EFE4] py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs font-semibold text-[#52525B] sm:px-6">
          <span>
            MoneyWise • Fictional student demo ({state.studentName}) • Saved locally in browser storage
          </span>
          <span>Zero login • Zero external APIs</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
