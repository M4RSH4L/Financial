export type BillingCycle = "monthly" | "annual";

export function calculatePlanPrice(
  monthlyPrice: number,
  cycle: BillingCycle,
  annualDiscountPercent = 20
): number {
  if (monthlyPrice < 0) {
    throw new Error("Monthly price cannot be negative.");
  }
  if (cycle === "monthly") {
    return monthlyPrice;
  }
  const factor = 1 - annualDiscountPercent / 100;
  return Number((monthlyPrice * factor).toFixed(2));
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
