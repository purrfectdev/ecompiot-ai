/**
 * Step 8 - Financial Viability
 *
 * Estimate whether the project has healthy profit potential
 * based on current market price and supplier cost.
 */

import type { InvestmentReadiness } from "./investment-readiness";
import type { ProjectMetricsSummary } from "./project-metrics";

export type FinancialRisk = "low" | "medium" | "high";

export type FinancialRecommendation =
  | "profitable"
  | "borderline"
  | "not_profitable";

export type FinancialViability = {
  estimatedSellingPrice: number | null;
  estimatedUnitCost: number | null;
  estimatedGrossMargin: number | null;
  risk: FinancialRisk;
  recommendation: FinancialRecommendation;
  blockedByReadiness: boolean;
};

// function average(min: number, max: number) {
//   return (min + max) / 2;
// }

export function getFinancialViability({
  metrics,
  readiness,
}: {
  metrics: ProjectMetricsSummary;
  readiness: InvestmentReadiness;
}): FinancialViability {
  const estimatedSellingPrice = metrics.competitorAveragePrice;

  const estimatedUnitCost = metrics.suppliers.averageUnitPrice;

  let estimatedGrossMargin: number | null = null;

  if (
    estimatedSellingPrice !== null &&
    estimatedUnitCost !== null &&
    estimatedSellingPrice > 0
  ) {
    estimatedGrossMargin =
      ((estimatedSellingPrice - estimatedUnitCost) / estimatedSellingPrice) *
      100;
  }

  let risk: FinancialRisk = "high";

  if (estimatedGrossMargin !== null) {
    if (estimatedGrossMargin >= 50) {
      risk = "low";
    } else if (estimatedGrossMargin >= 30) {
      risk = "medium";
    }
  }

  let recommendation: FinancialRecommendation = "not_profitable";

  if (estimatedGrossMargin !== null && readiness.readiness === "ready") {
    if (estimatedGrossMargin >= 50) {
      recommendation = "profitable";
    } else if (estimatedGrossMargin >= 30) {
      recommendation = "borderline";
    }
  }

  return {
    estimatedSellingPrice,
    estimatedUnitCost,
    estimatedGrossMargin,
    risk,
    recommendation,
    blockedByReadiness: readiness.readiness !== "ready",
  };
}
