import "server-only";

const proposed = {
  build: 1199,
  deposit: 299,
  months: 12,
  monthlyCare: 59,
  growthPartner: [249, 399],
  socialAndContent: [299, 599],
} as const;

const cad = new Intl.NumberFormat("en-CA", {
  style: "currency", currency: "CAD", maximumFractionDigits: 2, minimumFractionDigits: 0,
});

export function formatPreviewCad(amount: number) {
  return cad.format(amount);
}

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
