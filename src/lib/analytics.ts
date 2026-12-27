import {
  BadgeItem,
  BudgetStatus,
  CategorySlice,
  DashboardMetrics,
  MoneyWiseState,
  NoSpendStreakMetrics,
  StreakDay,
  TransactionEntry,
} from '../types/moneywise';
import { round2 } from './currency';
import {
  addCalendarDays,
  diffCalendarDays,
  formatShortWeekday,
  getTodayIsoDate,
  isWithinPreviousWeek,
  isWithinThisMonth,
  isWithinThisWeek,
} from './date';

function computeNoSpendStreak(
  entries: readonly TransactionEntry[],
  todayStr: string
): NoSpendStreakMetrics {
  const upToToday = entries.filter((entry) => entry.date <= todayStr);
  const spendDatesSet = new Set<string>();
  let earliestDate: string | null = null;

  for (const entry of upToToday) {
    if (earliestDate === null || entry.date < earliestDate) {
      earliestDate = entry.date;
    }
    if (entry.type === 'out') {
      spendDatesSet.add(entry.date);
    }
  }

  const last7Days: StreakDay[] = [];
  for (let offset = -6; offset <= 0; offset += 1) {
    const date = addCalendarDays(todayStr, offset);
    const hasSpend = spendDatesSet.has(date);
    const status: StreakDay['status'] =
      earliestDate === null || date < earliestDate
        ? 'untracked'
        : hasSpend
          ? 'spend'
          : 'no-spend';
    last7Days.push({
      date,
      label: formatShortWeekday(date),
      hasSpend,
      status,
    });
  }

  if (earliestDate === null) {
    return {
      currentStreak: 0,
      bestStreak: 0,
      last7Days,
    };
  }

  const sortedSpendDates = Array.from(spendDatesSet).sort();

  if (sortedSpendDates.length === 0) {
    const spanDays = diffCalendarDays(earliestDate, todayStr) + 1;
    return {
      currentStreak: spanDays,
      bestStreak: spanDays,
      last7Days,
    };
  }

  const firstSpend = sortedSpendDates[0];
  const lastSpend = sortedSpendDates[sortedSpendDates.length - 1];

  const currentStreak = Math.max(0, diffCalendarDays(lastSpend, todayStr));
  let bestStreak = Math.max(
    currentStreak,
    Math.max(0, diffCalendarDays(earliestDate, firstSpend))
  );

  for (let i = 0; i < sortedSpendDates.length - 1; i += 1) {
    const gap = diffCalendarDays(sortedSpendDates[i], sortedSpendDates[i + 1]) - 1;
    if (gap > bestStreak) {
      bestStreak = gap;
    }
  }

  return {
    currentStreak,
    bestStreak,
    last7Days,
  };
}

export function computeDashboardMetrics(
  state: MoneyWiseState,
  todayStr: string = getTodayIsoDate()
): DashboardMetrics {
  let receivedSum = 0;
  let spentSum = 0;
  let thisWeekSpentSum = 0;
  let previousWeekSpentSum = 0;
  let thisMonthSpentSum = 0;

  const categoryMap = new Map<string, { amount: number; count: number }>();

  for (const entry of state.entries) {
    if (entry.type === 'in') {
      receivedSum += entry.amount;
      continue;
    }

    spentSum += entry.amount;

    if (isWithinThisWeek(entry.date, todayStr)) {
      thisWeekSpentSum += entry.amount;
    }
    if (isWithinPreviousWeek(entry.date, todayStr)) {
      previousWeekSpentSum += entry.amount;
    }
    if (isWithinThisMonth(entry.date, todayStr)) {
      thisMonthSpentSum += entry.amount;
    }

    const existing = categoryMap.get(entry.category);
    if (existing) {
      existing.amount += entry.amount;
      existing.count += 1;
    } else {
      categoryMap.set(entry.category, { amount: entry.amount, count: 1 });
    }
  }

  const totalReceived = round2(receivedSum);
  const totalSpent = round2(spentSum);
  const currentBalance = round2(totalReceived - totalSpent);
  const thisWeekSpent = round2(thisWeekSpentSum);
  const previousWeekSpent = round2(previousWeekSpentSum);

  const categoryBreakdown: CategorySlice[] = Array.from(categoryMap.entries())
    .map(([category, data]) => {
      const amount = round2(data.amount);
      const percentage =
        totalSpent > 0 ? round2((amount / totalSpent) * 100) : 0;
      return {
        category,
        amount,
        percentage,
        count: data.count,
      };
    })
    .sort((a, b) => {
      const amountDiff = b.amount - a.amount;
      if (amountDiff !== 0) return amountDiff;
      return a.category.localeCompare(b.category);
    });

  const savedTowardGoal = round2(Math.max(0, currentBalance));
  const goalProgress = state.goal
    ? (() => {
        const amountRemaining = round2(
          Math.max(0, state.goal.targetAmount - savedTowardGoal)
        );
        const progressPercent =
          state.goal.targetAmount > 0
            ? Math.min(
                100,
                round2((savedTowardGoal / state.goal.targetAmount) * 100)
              )
            : 0;
        const isAchieved = savedTowardGoal >= state.goal.targetAmount;
        const remainingDays = diffCalendarDays(todayStr, state.goal.targetDate);
        const dailyNeeded =
          !isAchieved && remainingDays > 0
            ? round2(amountRemaining / remainingDays)
            : null;
        return {
          savedTowardGoal,
          amountRemaining,
          progressPercent,
          isAchieved,
          remainingDays,
          dailyNeeded,
        };
      })()
    : null;

  const thisMonthSpent = round2(thisMonthSpentSum);
  const monthlyBudget = state.monthlyBudget
    ? (() => {
        const limit = state.monthlyBudget.limit;
        const remaining = round2(limit - thisMonthSpent);
        const usagePercent = limit > 0 ? round2((thisMonthSpent / limit) * 100) : 0;
        const status: BudgetStatus =
          usagePercent >= 100
            ? 'over'
            : usagePercent >= 75
              ? 'caution'
              : 'on-track';
        return {
          limit,
          thisMonthSpent,
          remaining,
          usagePercent,
          status,
        };
      })()
    : null;

  const noSpendStreak = computeNoSpendStreak(state.entries, todayStr);

  const badges: BadgeItem[] = [
    {
      id: 'first-entry',
      title: 'First Entry',
      description: 'Logged at least 1 money transaction.',
      unlocked: state.entries.length >= 1,
    },
    {
      id: 'quarter-goal',
      title: 'Quarter Way',
      description: 'Reached 25% of your savings goal.',
      unlocked: goalProgress !== null && goalProgress.progressPercent >= 25,
    },
    {
      id: 'half-goal',
      title: 'Halfway Hero',
      description: 'Reached 50% of your savings goal.',
      unlocked: goalProgress !== null && goalProgress.progressPercent >= 50,
    },
    {
      id: 'goal-crusher',
      title: 'Goal Crusher',
      description: 'Hit 100% of your target savings goal.',
      unlocked: goalProgress !== null && goalProgress.isAchieved,
    },
    {
      id: 'streak-3',
      title: 'Streak Keeper',
      description: 'Maintained a 3+ day no-spend streak.',
      unlocked: noSpendStreak.bestStreak >= 3,
    },
    {
      id: 'budget-boss',
      title: 'Budget Boss',
      description: 'Tracked spending this month within your budget limit.',
      unlocked:
        monthlyBudget !== null &&
        thisMonthSpent > 0 &&
        thisMonthSpent <= monthlyBudget.limit,
    },
  ];

  return {
    totalReceived,
    totalSpent,
    currentBalance,
    thisWeekSpent,
    previousWeekSpent,
    categoryBreakdown,
    goalProgress,
    monthlyBudget,
    noSpendStreak,
    badges,
  };
}
