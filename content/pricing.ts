import "server-only";

const startingRates = {
  build: 699,
  deposit: 99,
  months: 12,
  monthlyCare: 59,
  growthPartner: 199,
  marketingContent: 249,
} as const;

const installment = (startingRates.build - startingRates.deposit) / startingRates.months;
const monthlyTotal = installment + startingRates.monthlyCare;

export const websitePricing = {
  ...startingRates,
  installment,
  monthlyTotal,
  firstYearTotal: startingRates.deposit + startingRates.months * monthlyTotal,
};

export const introductoryPricingNote = "Introductory rates for our first 10 qualifying businesses.";
