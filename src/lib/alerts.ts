import {
  DashboardMetrics,
  MoneyWiseState,
  SmartAlert,
} from '../types/moneywise';
import { formatInr, round2 } from './currency';
import { getTodayIsoDate } from './date';

/**
 * Generates >= 2 dynamic smart alerts recalculated from the user's ledger,
 * optional savings goal dates, weekly/category spending, and optional monthly budget.
 */
export function generateSmartAlerts(
  state: MoneyWiseState,
  metrics: DashboardMetrics,
  _todayStr: string = getTodayIsoDate()
): SmartAlert[] {
  const alerts: SmartAlert[] = [];
  const { goal } = state;
  const {
    goalProgress,
    categoryBreakdown,
    totalSpent,
    thisWeekSpent,
    currentBalance,
    monthlyBudget,
  } = metrics;

  // 1. Date-based Goal Pace Alert (always included)
  if (!goal || !goalProgress) {
    alerts.push({
      id: 'goal-pace',
      title: 'Set a Savings Goal',
      severity: 'info',
      message:
        'Add a target amount and date in Savings Goal to unlock live daily savings pace alerts.',
    });
  } else if (goalProgress.isAchieved) {
    alerts.push({
      id: 'goal-pace',
      title: 'Goal Reached',
      severity: 'success',
      message: `Goal reached! You've saved ${formatInr(goalProgress.savedTowardGoal)} toward ${goal.title}.`,
    });
  } else if (goalProgress.remainingDays < 0) {
    alerts.push({
      id: 'goal-pace',
      title: 'Target Date Passed',
      severity: 'warning',
      message: `Target date (${goal.targetDate}) passed ${Math.abs(goalProgress.remainingDays)} day(s) ago — ${formatInr(goalProgress.amountRemaining)} still needed for ${goal.title}.`,
    });
  } else if (goalProgress.remainingDays === 0) {
    alerts.push({
      id: 'goal-pace',
      title: 'Target Date Is Today',
      severity: 'warning',
      message: `Target date is today! You need ${formatInr(goalProgress.amountRemaining)} today to reach ${goal.title}.`,
    });
  } else {
    const dailyNeeded = round2(
      goalProgress.amountRemaining / goalProgress.remainingDays
    );
    alerts.push({
      id: 'goal-pace',
      title: 'Daily Savings Pace',
      severity: 'info',
      message: `Save ${formatInr(dailyNeeded)}/day over the next ${goalProgress.remainingDays} day(s) to reach your ${formatInr(goal.targetAmount)} ${goal.title} goal.`,
    });
  }

  // 2. Category & 7-Day "This Week" Spending Alert (always included)
  if (totalSpent > 0 && categoryBreakdown.length > 0) {
    const topCategory = categoryBreakdown[0];
    alerts.push({
      id: 'category-week',
      title: 'Category & Weekly Pulse',
      severity: topCategory.percentage >= 45 ? 'warning' : 'info',
      message: `${topCategory.category} is ${topCategory.percentage}% of your spending (${formatInr(topCategory.amount)}). This week (last 7 days): ${formatInr(thisWeekSpent)} spent.`,
    });
  } else {
    alerts.push({
      id: 'category-week',
      title: 'Weekly Spending Pulse',
      severity: 'info',
      message: `No expenses logged yet (${formatInr(0)} spent this week). Log your first real entry to track category share.`,
    });
  }

  // 3. Balance / Monthly Budget Health Alert
  if (currentBalance < 0) {
    alerts.push({
      id: 'budget-balance',
      title: 'Balance Deficit',
      severity: 'danger',
      message: `Balance is in deficit by ${formatInr(Math.abs(currentBalance))}. Pause non-essential spends or log income received.`,
    });
  } else if (!monthlyBudget) {
    alerts.push({
      id: 'budget-balance',
      title: 'Set a Monthly Budget',
      severity: 'info',
      message:
        'Add a monthly spending limit to track remaining headroom and get budget warnings.',
    });
  } else if (monthlyBudget.usagePercent > 100) {
    alerts.push({
      id: 'budget-balance',
      title: 'Monthly Budget Exceeded',
      severity: 'danger',
      message: `Monthly budget exceeded (${monthlyBudget.usagePercent}% of ${formatInr(monthlyBudget.limit)} used this month).`,
    });
  } else if (monthlyBudget.usagePercent >= 80) {
    alerts.push({
      id: 'budget-balance',
      title: 'Budget Watch',
      severity: 'warning',
      message: `Heads up: ${monthlyBudget.usagePercent}% of your ${formatInr(monthlyBudget.limit)} monthly budget is used.`,
    });
  } else {
    alerts.push({
      id: 'budget-balance',
      title: 'Budget Healthy',
      severity: 'success',
      message: `Budget healthy: ${formatInr(monthlyBudget.remaining)} left of your ${formatInr(monthlyBudget.limit)} monthly budget.`,
    });
  }

  return alerts;
}
