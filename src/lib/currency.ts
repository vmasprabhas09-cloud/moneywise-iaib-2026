/**
 * Rounds a number to 2 decimal places and normalizes -0 to 0.
 */
export function round2(n: number): number {
  const r = Math.round((n + Number.EPSILON) * 100) / 100;
  return Object.is(r, -0) ? 0 : r;
}

/**
 * Formats an amount in Indian Rupee (en-IN) grouping with optional 2 decimals.
 */
export function formatInr(amount: number): string {
  const n = round2(amount);
  const abs = Math.abs(n);
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: Number.isInteger(abs) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(abs);
  return n < 0 ? `-₹${formatted}` : `₹${formatted}`;
}
