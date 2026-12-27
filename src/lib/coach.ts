import {
  CoachInsight,
  CoachQAItem,
  DashboardMetrics,
  LocalCoachReport,
  MoneyWiseState,
} from '../types/moneywise';
import { formatInr, round2 } from './currency';
import { diffCalendarDays, getTodayIsoDate } from './date';

/**
 * Pure client-side statistical & rule-based money coach.
 * Guards against zero-division when previousWeekSpent === 0 or dailyNetPace <= 0.
 */
export function analyzeWithLocalCoach(
  state: MoneyWiseState,
  metrics: DashboardMetrics,
  todayStr: string = getTodayIsoDate()
): LocalCoachReport {
  const {
    thisWeekSpent,
    previousWeekSpent,
    categoryBreakdown,
    goalProgress,
    currentBalance,
    monthlyBudget,
    noSpendStreak,
  } = metrics;

  // 1. Weekly comparison with zero-division guard
  const deltaAmount = round2(thisWeekSpent - previousWeekSpent);
  let deltaPercent: number | null = null;
  let weeklySummary: string;

  if (previousWeekSpent === 0) {
    deltaPercent = null;
    weeklySummary = `${formatInr(thisWeekSpent)} spent this week (${formatInr(0)} last week).`;
  } else {
    deltaPercent = round2((deltaAmount / previousWeekSpent) * 100);
    if (deltaAmount > 0) {
      weeklySummary = `${formatInr(thisWeekSpent)} spent this week — up ${deltaPercent}% vs last week (${formatInr(previousWeekSpent)}).`;
    } else if (deltaAmount < 0) {
      weeklySummary = `${formatInr(thisWeekSpent)} spent this week — down ${Math.abs(deltaPercent)}% vs last week (${formatInr(previousWeekSpent)}).`;
    } else {
      weeklySummary = `${formatInr(thisWeekSpent)} spent this week — matching last week (${formatInr(previousWeekSpent)}).`;
    }
  }

  // 2. Active span & daily net pace
  const entriesUpToToday = state.entries.filter((entry) => entry.date <= todayStr);
  let earliestDate: string | null = null;
  for (const entry of entriesUpToToday) {
    if (earliestDate === null || entry.date < earliestDate) {
      earliestDate = entry.date;
    }
  }
  const activeDays =
    earliestDate === null
      ? 1
      : Math.max(1, diffCalendarDays(earliestDate, todayStr) + 1);
  const dailyNetPace =
    entriesUpToToday.length === 0 ? 0 : round2(currentBalance / activeDays);

  // 3. Top leak 20% trim simulation (with guards for isAchieved and dailyNetPace <= 0)
  const topCategory = categoryBreakdown[0] ?? null;
  let topLeakCategory: string | null = null;
  let currentSpent = 0;
  let trim20Savings = 0;
  let daysSaved: number | null = null;
  let topLeakSummary: string;

  if (!topCategory) {
    topLeakSummary =
      'Log your first expense to spot top spending leaks and 20% trim opportunities.';
  } else {
    topLeakCategory = topCategory.category;
    currentSpent = topCategory.amount;
    trim20Savings = round2(topCategory.amount * 0.2);

    if (goalProgress.isAchieved) {
      daysSaved = null;
      topLeakSummary = `Goal achieved! Trimming ${topCategory.category} by 20% would keep an extra ${formatInr(trim20Savings)} in reserve.`;
    } else if (dailyNetPace > 0 && trim20Savings > 0) {
      const effectiveGain = Math.min(goalProgress.amountRemaining, trim20Savings);
      daysSaved = Math.max(1, Math.round(effectiveGain / dailyNetPace));
      topLeakSummary = `Trimming ${topCategory.category} by 20% frees ${formatInr(trim20Savings)}, shaving roughly ${daysSaved} day(s) off your ${state.goal.title} timeline.`;
    } else {
      daysSaved = null;
      topLeakSummary = `Trimming ${topCategory.category} by 20% frees ${formatInr(trim20Savings)} toward your ${state.goal.title} goal once net savings turn positive.`;
    }
  }

  // 4. Pace verdict
  const dailyNeeded = goalProgress.dailyNeeded;
  let paceSummary: string;
  if (goalProgress.isAchieved) {
    paceSummary = `You've already hit your ${formatInr(state.goal.targetAmount)} target for ${state.goal.title}!`;
  } else if (dailyNetPace <= 0) {
    paceSummary =
      dailyNeeded !== null
        ? `Net savings pace is currently ${formatInr(dailyNetPace)}/day; aim for ${formatInr(dailyNeeded)}/day to stay on schedule.`
        : `Net savings pace is currently ${formatInr(dailyNetPace)}/day; add income or pause spends to rebuild momentum.`;
  } else if (dailyNeeded !== null) {
    if (dailyNetPace >= dailyNeeded) {
      paceSummary = `On track! Your ${formatInr(dailyNetPace)}/day net pace beats the ${formatInr(dailyNeeded)}/day needed.`;
    } else {
      const gap = round2(dailyNeeded - dailyNetPace);
      paceSummary = `Close the gap: your ${formatInr(dailyNetPace)}/day pace trails the ${formatInr(dailyNeeded)}/day target by ${formatInr(gap)}/day.`;
    }
  } else {
    paceSummary = `You're saving ${formatInr(dailyNetPace)}/day overall — update your target date to lock in a fresh daily milestone.`;
  }

  // 5. Coach headline
  let coachHeadline: string;
  if (goalProgress.isAchieved) {
    coachHeadline = `Goal unlocked! Keep guarding your ${formatInr(currentBalance)} balance.`;
  } else if (currentBalance < 0) {
    coachHeadline = `Deficit alert: recover ${formatInr(Math.abs(currentBalance))} before resuming extra spends.`;
  } else if (monthlyBudget.status === 'over') {
    coachHeadline = `Budget cap crossed this month — lean on no-spend days to protect ${state.goal.title}.`;
  } else if (dailyNeeded !== null && dailyNetPace >= dailyNeeded) {
    coachHeadline = `Steady pace! At ${formatInr(dailyNetPace)}/day, ${state.goal.title} is well within reach.`;
  } else {
    coachHeadline = `${formatInr(goalProgress.amountRemaining)} left for ${state.goal.title} — small daily trims add up fast.`;
  }

  // 6. Actionable insight cards
  const insights: CoachInsight[] = [
    {
      id: 'pace',
      title: 'Goal Pace Check',
      detail: paceSummary,
      tone:
        goalProgress.isAchieved || (dailyNeeded !== null && dailyNetPace >= dailyNeeded)
          ? 'positive'
          : dailyNetPace <= 0
            ? 'caution'
            : 'neutral',
    },
    {
      id: 'leak',
      title: '20% Category Trim',
      detail: topLeakSummary,
      tone: topCategory ? 'neutral' : 'positive',
    },
    {
      id: 'streak-budget',
      title: 'Streak & Budget Guard',
      detail:
        noSpendStreak.currentStreak >= 3
          ? `${noSpendStreak.currentStreak}-day no-spend streak active with ${formatInr(monthlyBudget.remaining)} remaining in your monthly budget.`
          : `Current no-spend streak: ${noSpendStreak.currentStreak} day(s) (best: ${noSpendStreak.bestStreak}). Monthly budget usage is ${monthlyBudget.usagePercent}%.`,
      tone:
        monthlyBudget.status === 'over'
          ? 'caution'
          : noSpendStreak.currentStreak >= 3
            ? 'positive'
            : 'neutral',
    },
  ];

  // 7. Interactive quick-question chips
  const qaItems: CoachQAItem[] = [
    {
      id: 'hit-goal-faster',
      question: 'How do I hit my goal faster?',
      answer: goalProgress.isAchieved
        ? `You've already reached ${state.goal.title}! Set a higher stretch target or keep building your ${noSpendStreak.currentStreak}-day streak.`
        : topCategory
          ? `${topLeakSummary} Stacking 2 more no-spend days this week also protects your ${formatInr(monthlyBudget.limit)} budget.`
          : `Log pocket money or side-gig income and protect no-spend days to close the ${formatInr(goalProgress.amountRemaining)} gap.`,
    },
    {
      id: 'where-money-going',
      question: 'Where is my money going?',
      answer: topCategory
        ? `Your #1 expense is ${topCategory.category} at ${formatInr(topCategory.amount)} (${topCategory.percentage}% of ${formatInr(metrics.totalSpent)} total spent across ${categoryBreakdown.length} categor${categoryBreakdown.length === 1 ? 'y' : 'ies'}).`
        : 'You have ₹0 in expenses logged so far — every rupee received is still in your balance.',
    },
    {
      id: 'week-vs-last-week',
      question: 'How is this week vs last week?',
      answer: weeklySummary,
    },
  ];

  return {
    coachHeadline,
    weeklyComparison: {
      thisWeekSpent,
      prevWeekSpent: previousWeekSpent,
      deltaAmount,
      deltaPercent,
      summary: weeklySummary,
    },
    topLeakSimulation: {
      category: topLeakCategory,
      currentSpent,
      trim20Savings,
      daysSaved,
      summary: topLeakSummary,
    },
    paceVerdict: {
      dailyNetPace,
      dailyNeeded,
      summary: paceSummary,
    },
    insights,
    qaItems,
  };
}
