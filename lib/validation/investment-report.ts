/**
 * Step 9 - Investment Report
 *
 * Aggregate the outputs from previous validation steps into
 * a concise executive report for the project.
 */

import type { ProjectDecisionResult } from "./project-decision";
import type { InvestmentReadiness } from "./investment-readiness";
import type { FinancialViability } from "./financial-viability";

export type InvestmentReport = {
  executiveSummary: string;

  marketOpportunity: {
    score: number | null;
    decision: string;
  };

  readiness: {
    score: number;
    status: string;
  };

  financial: {
    grossMargin: number | null;
    recommendation: string;
  };

  finalRecommendation: string;
};

function getReadinessLabel(readiness: InvestmentReadiness["readiness"]) {
  switch (readiness) {
    case "ready":
      return "Ready";

    case "almost_ready":
      return "Almost Ready";

    default:
      return "Not Ready";
  }
}

export function getInvestmentReport({
  opportunityScore,
  decision,
  readiness,
  financial,
}: {
  opportunityScore: number | null;
  decision: ProjectDecisionResult;
  readiness: InvestmentReadiness;
  financial: FinancialViability;
}): InvestmentReport {
  const executiveSummary =
    readiness.readiness === "ready"
      ? "The project has completed market validation and is ready for supplier evaluation."
      : readiness.readiness === "almost_ready"
        ? "The project shows strong potential but still requires additional validation before sourcing."
        : "The project is still in the early validation stage.";

  const finalRecommendation =
    readiness.readiness !== "ready"
      ? "Continue validation before making an investment decision."
      : financial.recommendation === "profitable"
        ? "Proceed to supplier comparison and sample ordering."
        : financial.recommendation === "borderline"
          ? "Proceed carefully and validate product economics."
          : "Do not invest until profitability improves.";

  return {
    executiveSummary,

    marketOpportunity: {
      score: opportunityScore,
      decision: decision.label,
    },

    readiness: {
      score: readiness.score,
      status: getReadinessLabel(readiness.readiness),
    },
    financial: {
      grossMargin: financial.estimatedGrossMargin,
      recommendation: financial.recommendation,
    },

    finalRecommendation,
  };
}
