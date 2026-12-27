import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type {
  EntryFilter,
  MoneyWiseScene3DProps,
  MoneyWiseState,
  MonthlyBudget,
  SavingsGoal,
  TransactionEntry,
  ValidatedEntryInput,
} from './types/moneywise';
import { generateSmartAlerts } from './lib/alerts';
import { computeDashboardMetrics } from './lib/analytics';
import { analyzeWithLocalCoach } from './lib/coach';
import { round2 } from './lib/currency';
import { getTodayIsoDate } from './lib/date';
import {
  AuthUserProfile,
  subscribeToAuthState,
} from './lib/firebaseAuth';
import {
  EntryMode,
  HumanVerificationPass,
  clearEntryMode,
  clearStoredHumanPass,
  readEntryMode,
  readStoredHumanPass,
  saveEntryMode,
  validatePassWithServer,
} from './lib/security';
import {
  isSoundEnabled,
  playSfx,
  setSoundEnabled as persistSoundEnabled,
  unlockAudio,
} from './lib/sound';
import {
  clearStoredState,
  createEmptyState,
  createEntryId,
  DEFAULT_ENTRY_FILTER,
  exportEntriesToCsv,
  filterEntries,
  loadState,
  parseBackupJson,
  saveState,
  serializeBackupJson,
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
import { AuthEntryGate } from './components/security/AuthEntryGate';

function triggerFileDownload(
  content: string,
  filename: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function App() {
  const [state, setState] = useState<MoneyWiseState>(() => loadState());
  const [filter, setFilter] = useState<EntryFilter>(DEFAULT_ENTRY_FILTER);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => isSoundEnabled());
  const [user, setUser] = useState<AuthUserProfile | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [humanPass, setHumanPass] = useState<HumanVerificationPass | null>(() =>
    readStoredHumanPass()
  );
  const [entryMode, setEntryMode] = useState<EntryMode | null>(() =>
    readEntryMode()
  );
  const [lastImpulse, setLastImpulse] =
    useState<MoneyWiseScene3DProps['lastImpulse']>(null);

  const entryFormContainerRef = useRef<HTMLDivElement | null>(null);
  const goalCardRef = useRef<HTMLDivElement | null>(null);
  const budgetCardRef = useRef<HTMLDivElement | null>(null);
  const celebrateTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  // Observe optional Firebase Auth state (no-op if VITE_FIREBASE_* not set)
  useEffect(() => {
    let unsubscribe: () => void = () => {};
    let active = true;
    void subscribeToAuthState((nextUser) => {
      if (!active) return;
      setUser(nextUser);
      setAuthChecked(true);
    }).then((unsub) => {
      if (active) unsubscribe = unsub;
      else unsub();
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Revalidate cached Turnstile session pass silently on mount; lock back to gate if invalid/expired
  useEffect(() => {
    if (!humanPass) {
      if (entryMode !== null) {
        clearEntryMode();
        setEntryMode(null);
      }
      return;
    }
    let active = true;
    void validatePassWithServer(humanPass).then((valid) => {
      if (active && !valid) {
        clearStoredHumanPass();
        clearEntryMode();
        setHumanPass(null);
        setEntryMode(null);
      }
    });
    return () => {
      active = false;
    };
    // Only validate once on mount for an existing cached pass
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Unlock Web Audio cleanly on first user gesture anywhere in the app
  useEffect(() => {
    const handleFirstGesture = () => {
      if (isSoundEnabled()) {
        unlockAudio();
      }
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture);
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
        celebrateTimerRef.current = null;
      }
    };
  }, []);

  const queueCelebrateIfImproved = (
    prevState: MoneyWiseState,
    nextState: MoneyWiseState
  ) => {
    const today = getTodayIsoDate();
    const prevMetrics = computeDashboardMetrics(prevState, today);
    const nextMetrics = computeDashboardMetrics(nextState, today);

    const prevUnlocked = prevMetrics.badges.filter((b) => b.unlocked).length;
    const nextUnlocked = nextMetrics.badges.filter((b) => b.unlocked).length;
    const newlyAchievedGoal =
      !prevMetrics.goalProgress?.isAchieved &&
      Boolean(nextMetrics.goalProgress?.isAchieved);

    if (newlyAchievedGoal || nextUnlocked > prevUnlocked) {
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
      }
      celebrateTimerRef.current = window.setTimeout(() => {
        playSfx('celebrate');
        celebrateTimerRef.current = null;
      }, 220);
    }
  };

  const applyStateUpdate = (
    updater: (prev: MoneyWiseState) => MoneyWiseState,
    checkCelebration = false
  ) => {
    setState((prev) => {
      const next = updater(prev);
      saveState(next);
      if (checkCelebration) {
        queueCelebrateIfImproved(prev, next);
      }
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

  const isBrandNewUser =
    state.entries.length === 0 && !state.goal && !state.monthlyBudget;

  const fallbackThisMonthSpent = useMemo(() => {
    const prefix = todayStr.slice(0, 7);
    const total = state.entries.reduce(
      (sum, entry) =>
        entry.type === 'out' && entry.date.slice(0, 7) === prefix
          ? sum + entry.amount
          : sum,
      0
    );
    return round2(total);
  }, [state.entries, todayStr]);

  const thisMonthSpent = metrics.monthlyBudget
    ? metrics.monthlyBudget.thisMonthSpent
    : fallbackThisMonthSpent;

  const handleSaveEntry = (
    validated: ValidatedEntryInput,
    targetEditingId: string | null
  ) => {
    const now = Date.now();
    const impulseId = targetEditingId ?? createEntryId();

    if (targetEditingId) {
      playSfx('edit');
    } else {
      playSfx(validated.type === 'in' ? 'coin' : 'spend');
    }

    applyStateUpdate((prev) => {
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
    }, true);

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
    applyStateUpdate((prev) => ({
      ...prev,
      entries: prev.entries.filter((entry) => entry.id !== id),
    }));
    if (editingEntryId === id) {
      setEditingEntryId(null);
    }
  };

  const handleUpdateGoal = (nextGoal: SavingsGoal) => {
    playSfx('edit');
    applyStateUpdate((prev) => ({
      ...prev,
      goal: nextGoal,
    }), true);
  };

  const handleClearGoal = () => {
    applyStateUpdate((prev) => ({
      ...prev,
      goal: null,
    }));
  };

  const handleUpdateBudget = (nextBudget: MonthlyBudget) => {
    applyStateUpdate((prev) => ({
      ...prev,
      monthlyBudget: nextBudget,
    }), true);
  };

  const handleClearBudget = () => {
    applyStateUpdate((prev) => ({
      ...prev,
      monthlyBudget: null,
    }));
  };

  const handleUpdateStudentName = (nextName: string) => {
    applyStateUpdate((prev) => ({
      ...prev,
      studentName: nextName,
    }));
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    persistSoundEnabled(next);
    setSoundEnabled(next);
    if (next) {
      playSfx('toggle', { force: true });
    }
  };

  const handleExportJson = () => {
    const json = serializeBackupJson(state);
    triggerFileDownload(
      json,
      `moneywise-backup-${getTodayIsoDate()}.json`,
      'application/json'
    );
  };

  const handleExportCsv = () => {
    const csv = exportEntriesToCsv(state.entries);
    triggerFileDownload(
      csv,
      `moneywise-ledger-${getTodayIsoDate()}.csv`,
      'text/csv;charset=utf-8'
    );
  };

  const handleImportJson = (
    rawJson: string
  ): { ok: true; count: number } | { ok: false; error: string } => {
    const result = parseBackupJson(rawJson);
    if (!result.ok) {
      return result;
    }
    saveState(result.value);
    setState(result.value);
    setFilter(DEFAULT_ENTRY_FILTER);
    setEditingEntryId(null);
    setLastImpulse(null);
    return { ok: true, count: result.value.entries.length };
  };

  const handleClearAllData = () => {
    clearStoredState();
    const empty = createEmptyState();
    saveState(empty);
    setState(empty);
    setFilter(DEFAULT_ENTRY_FILTER);
    setEditingEntryId(null);
    setLastImpulse(null);
  };

  const scrollToAndFocus = (
    ref: React.RefObject<HTMLDivElement | null>,
    selector: string
  ) => {
    playSfx('click');
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      const target = ref.current?.querySelector<HTMLElement>(selector);
      target?.focus({ preventScroll: true });
    }, 320);
  };

  const handleEnterAsGuest = (pass: HumanVerificationPass) => {
    saveEntryMode('guest');
    setHumanPass(pass);
    setEntryMode('guest');
  };

  const handleEnterWithGoogle = (
    pass: HumanVerificationPass,
    signedInUser: AuthUserProfile
  ) => {
    saveEntryMode('google');
    setHumanPass(pass);
    setEntryMode('google');
    setUser(signedInUser);
    if (!state.studentName.trim() && signedInUser.displayName) {
      handleUpdateStudentName(signedInUser.displayName.slice(0, 40));
    }
  };

  const handleLockAndLogout = () => {
    clearStoredHumanPass();
    clearEntryMode();
    setHumanPass(null);
    setEntryMode(null);
    setUser(null);
  };

  const hasValidHumanPass = Boolean(
    humanPass && humanPass.expiresAt > Date.now()
  );

  // Avoid flashing the login gate while Firebase restores an active Google session
  if (hasValidHumanPass && entryMode === 'google' && !authChecked) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-[#FBF8F1] p-6 text-[#18181B]">
        <div className="zine-card bg-white px-6 py-4 text-sm font-extrabold">
          Checking secure session...
        </div>
      </div>
    );
  }

  const canEnterApp =
    hasValidHumanPass &&
    (entryMode === 'guest' || (entryMode === 'google' && Boolean(user)));

  if (!canEnterApp) {
    return (
      <AuthEntryGate
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        existingPass={hasValidHumanPass ? humanPass : null}
        onEnterAsGuest={handleEnterAsGuest}
        onEnterWithGoogle={handleEnterWithGoogle}
      />
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FBF8F1] text-[#18181B]">
      <HeaderBar
        studentName={state.studentName}
        entriesCount={state.entries.length}
        soundEnabled={soundEnabled}
        entryMode={entryMode}
        user={user}
        humanPass={humanPass}
        onToggleSound={handleToggleSound}
        onUpdateStudentName={handleUpdateStudentName}
        onExportJson={handleExportJson}
        onExportCsv={handleExportCsv}
        onImportJson={handleImportJson}
        onClearAllData={handleClearAllData}
        onUserSignedIn={(signedInUser) => {
          saveEntryMode('google');
          setEntryMode('google');
          setUser(signedInUser);
          if (!state.studentName.trim() && signedInUser.displayName) {
            handleUpdateStudentName(signedInUser.displayName.slice(0, 40));
          }
        }}
        onLockAndLogout={handleLockAndLogout}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {/* Friendly Quick-Start Banner shown only on a fresh real-user ledger */}
        {isBrandNewUser && (
          <section
            data-testid="welcome-onboarding"
            aria-label="Getting started with MoneyWise"
            className="zine-card flex flex-col gap-3 bg-[#FFFBEA] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#18181B] bg-[#FFD84D]"
                >
                  <Sparkles className="h-4 w-4 text-[#18181B]" />
                </span>
                <h2 className="font-display text-lg font-extrabold text-[#18181B] sm:text-xl">
                  Ready for your real numbers
                </h2>
              </div>
              <p className="mt-1 text-xs font-semibold text-[#52525B] sm:text-sm">
                No demo data is loaded. Everything you add stays privately in this browser — export a backup anytime from Data &amp; Backup.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
              <button
                type="button"
                onClick={() =>
                  scrollToAndFocus(goalCardRef, '[data-testid="goal-title-input"]')
                }
                className="zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FFD84D] px-3 py-2 text-xs font-extrabold text-[#18181B]"
              >
                <span>1. Set Goal</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  scrollToAndFocus(
                    entryFormContainerRef,
                    '[data-testid="entry-amount-input"]'
                  )
                }
                className="zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#3B5BFF] px-3 py-2 text-xs font-extrabold text-white"
              >
                <span>2. Log Entry</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  scrollToAndFocus(
                    budgetCardRef,
                    '[data-testid="budget-limit-input"]'
                  )
                }
                className="zine-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#B8F26B] px-3 py-2 text-xs font-extrabold text-[#18181B]"
              >
                <span>3. Set Budget</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </section>
        )}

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
            <div ref={goalCardRef}>
              <SavingsGoalCard
                goal={state.goal}
                progress={metrics.goalProgress}
                onUpdateGoal={handleUpdateGoal}
                onClearGoal={handleClearGoal}
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <MoneyWiseScene3D
              progressPercent={metrics.goalProgress?.progressPercent ?? 0}
              currentBalance={metrics.currentBalance}
              goalTarget={state.goal?.targetAmount ?? null}
              goalTitle={state.goal?.title ?? ''}
              streakDays={metrics.noSpendStreak.currentStreak}
              budgetStatus={metrics.monthlyBudget?.status ?? 'unset'}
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
            <div ref={budgetCardRef} className="flex min-w-0 flex-col">
              <MonthlyBudgetCard
                budget={metrics.monthlyBudget}
                thisMonthSpent={thisMonthSpent}
                onUpdateBudget={handleUpdateBudget}
                onClearBudget={handleClearBudget}
              />
            </div>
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
              key={editingEntry ? `edit-${editingEntry.id}-${editingEntry.updatedAt}` : 'new-entry'}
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
            MoneyWise • Personal pocket ledger{state.studentName ? ` (${state.studentName})` : ''} • Saved privately in browser storage
          </span>
          <span>Zero login • Zero servers • Zero external APIs</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
