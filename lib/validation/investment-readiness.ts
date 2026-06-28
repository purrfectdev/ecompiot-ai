/**
 * Step 7 - Investment Readiness
 *
 * Evaluate whether a project is ready to move to the sourcing stage.
 */

import type { ProjectDecisionResult } from "./project-decision";
import type { ResearchCoverage } from "./research-coverage";

export type InvestmentReadinessStatus = "ready" | "almost_ready" | "not_ready";

export type InvestmentReadiness = {
  readiness: InvestmentReadinessStatus;
  score: number;
  confidence: number;
};

export function getInvestmentReadiness(params: {
  decision: ProjectDecisionResult;
  coverage: ResearchCoverage;
}): InvestmentReadiness {
  const { decision, coverage } = params;

  let score = 0;

  switch (decision.decision) {
    case "ready_to_source":
      score += 60;
      break;

    case "promising":
      score += 45;
      break;

    case "needs_validation":
      score += 30;
      break;

    case "not_ready":
      score += 15;
      break;

    case "avoid":
      score = 0;
      break;
  }

  const coverageRatio =
    coverage.totalCount === 0
      ? 0
      : coverage.completeCount / coverage.totalCount;

  score += Math.round(coverageRatio * 40);

  if (score > 100) {
    score = 100;
  }

  let readiness: InvestmentReadinessStatus;

  if (score >= 80) {
    readiness = "ready";
  } else if (score >= 50) {
    readiness = "almost_ready";
  } else {
    readiness = "not_ready";
  }

  return {
    readiness,
    score,
    confidence: score,
  };
}
