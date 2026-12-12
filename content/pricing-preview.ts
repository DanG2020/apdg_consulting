import "server-only";

const proposed = {
  build: 1199,
  deposit: 299,
  months: 12,
  monthlyCare: 59,
  growthPartner: 249,
  marketingContent: 299,
} as const;

export function getPricingPreview() {
  if (process.env.NODE_ENV !== "development" || process.env.APDG_PRICING_PREVIEW !== "1") return;
  const installment = (proposed.build - proposed.deposit) / proposed.months;
  const monthlyTotal = installment + proposed.monthlyCare;
  return {
    ...proposed,
    installment,
    monthlyTotal,
    firstYearTotal: proposed.deposit + proposed.months * monthlyTotal,
  };
}
