import "server-only";

const startingRates = {
  build: 1199,
  deposit: 299,
  months: 12,
  monthlyCare: 59,
  growthPartner: 249,
  marketingContent: 299,
} as const;

const installment = (startingRates.build - startingRates.deposit) / startingRates.months;
const monthlyTotal = installment + startingRates.monthlyCare;

export const websitePricing = {
  ...startingRates,
  installment,
  monthlyTotal,
  firstYearTotal: startingRates.deposit + startingRates.months * monthlyTotal,
};
