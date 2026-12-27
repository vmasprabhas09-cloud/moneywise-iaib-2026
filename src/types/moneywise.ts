export type EntryType = 'in' | 'out';

export const MONEY_IN_CATEGORIES = [
  'Pocket Money',
  'Allowance',
  'Gift / Cashback',
  'Side Gig',
  'Other Income',
] as const;

export const MONEY_OUT_CATEGORIES = [
  'Food & Snacks',
  'Travel',
  'Books & Study',
  'Entertainment',
  'Gadgets & Gear',
  'Other Spend',
] as const;

export type CategoryName =
  | (typeof MONEY_IN_CATEGORIES)[number]
  | (typeof MONEY_OUT_CATEGORIES)[number]
  | (string & {});

export interface TransactionEntry {
  id: string;
  date: string;       // Strict YYYY-MM-DD
  type: EntryType;    // 'in' | 'out'
  category: CategoryName;
  amount: number;     // Positive finite number (> 0), max 2 decimal places
  note: string;       // Optional trimmed string ('' if omitted)
  createdAt: number;  // Epoch ms for deterministic tie-breaking
  updatedAt: number;  // Epoch ms
}

export interface SavingsGoal {
  title: string;        // Non-empty trimmed string, e.g. "Headphones"
  targetAmount: number; // Positive finite number (> 0), e.g. 2000
  targetDate: string;   // Strict YYYY-MM-DD
}

export interface MonthlyBudget {
  limit: number; // Positive finite number (> 0), e.g. 1500
}

export interface MoneyWiseState {
  version: 2;
  studentName: string; // Optional user display name ('' when unset)
  entries: TransactionEntry[];
  goal: SavingsGoal | null;
  monthlyBudget: MonthlyBudget | null;
}

export interface LegacyMoneyWiseStateV1 {
  version: 1;
  studentName: string;
  entries: TransactionEntry[];
  goal: SavingsGoal;
  monthlyBudget: MonthlyBudget;
}

export interface EntryFilter {
  type: 'all' | EntryType;
  category: 'all' | string;
  dateFrom: string; // '' or YYYY-MM-DD
  dateTo: string;   // '' or YYYY-MM-DD
  search: string;
}

export interface MoneyWiseScene3DProps {
  progressPercent: number;      // 0..100
  currentBalance: number;       // ₹
  goalTarget: number | null;    // ₹ (null when unset)
  goalTitle: string;            // '' when unset
  streakDays: number;
  budgetStatus: BudgetStatus | 'unset';
  lastImpulse: {
    id: string;
    type: EntryType;
    timestamp: number;
  } | null;
}

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export interface EntryInputDraft {
  date: string;
  type: EntryType;
  category: string;
  amount: string | number;
  note?: string;
}

export interface ValidatedEntryInput {
  date: string;
  type: EntryType;
  category: CategoryName;
  amount: number;
  note: string;
}

export interface GoalInputDraft {
  title: string;
  targetAmount: string | number;
  targetDate: string;
}

export interface BudgetInputDraft {
  limit: string | number;
}

export interface CategorySlice {
  category: string;
  amount: number;
  percentage: number;
  count: number;
}

export interface GoalProgressMetrics {
  savedTowardGoal: number;
  amountRemaining: number;
  progressPercent: number;
  isAchieved: boolean;
  remainingDays: number;
  dailyNeeded: number | null;
}

export type BudgetStatus = 'on-track' | 'caution' | 'over';

export interface MonthlyBudgetMetrics {
  limit: number;
  thisMonthSpent: number;
  remaining: number;
  usagePercent: number;
  status: BudgetStatus;
}

export interface StreakDay {
  date: string;
  label: string;
  hasSpend: boolean;
  status: 'no-spend' | 'spend' | 'untracked';
}

export interface NoSpendStreakMetrics {
  currentStreak: number;
  bestStreak: number;
  last7Days: StreakDay[];
}

export type BadgeId =
  | 'first-entry'
  | 'quarter-goal'
  | 'half-goal'
  | 'goal-crusher'
  | 'streak-3'
  | 'budget-boss';

export interface BadgeItem {
  id: BadgeId;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface DashboardMetrics {
  totalReceived: number;
  totalSpent: number;
  currentBalance: number;
  thisWeekSpent: number;
  previousWeekSpent: number;
  categoryBreakdown: CategorySlice[];
  goalProgress: GoalProgressMetrics | null;
  monthlyBudget: MonthlyBudgetMetrics | null;
  noSpendStreak: NoSpendStreakMetrics;
  badges: BadgeItem[];
}

export type AlertSeverity = 'info' | 'success' | 'warning' | 'danger';

export interface SmartAlert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
}

export interface CoachInsight {
  id: string;
  title: string;
  detail: string;
  tone: 'positive' | 'caution' | 'neutral';
}

export interface CoachQAItem {
  id: string;
  question: string;
  answer: string;
}

export interface LocalCoachReport {
  coachHeadline: string;
  weeklyComparison: {
    thisWeekSpent: number;
    prevWeekSpent: number;
    deltaAmount: number;
    deltaPercent: number | null;
    summary: string;
  };
  topLeakSimulation: {
    category: string | null;
    currentSpent: number;
    trim20Savings: number;
    daysSaved: number | null;
    summary: string;
  };
  paceVerdict: {
    dailyNetPace: number;
    dailyNeeded: number | null;
    summary: string;
  };
  insights: CoachInsight[];
  qaItems: CoachQAItem[];
}
