/**
 * Step 10 - Executive Summary
 *
 * Build a human-readable summary from ProjectExport.
 *
 * This is used by:
 * - Copy Summary
 * - Future Markdown Export
 * - Future Share
 */

import type { ProjectExport } from "./export-report";
import { formatNumber } from "../utils/format";

export function buildExecutiveSummary(report: ProjectExport) {
  const { overview, analysis, appendix } = report;

  const decision = analysis.decision;
  const readiness = analysis.investmentReadiness;
  const financial = analysis.financialViability;
  const investmentReport = analysis.investmentReport;
  const productBrief = appendix.productBrief;

  return `
========================================
Product Intelligence Report
========================================

Project
-------
${overview.project.name}

Validation Progress
-------------------
Total: ${overview.validationSummary.total}
Validated: ${overview.validationSummary.validated}
Rejected: ${overview.validationSummary.rejected}

Decision
--------
${decision.label}

Investment Readiness
--------------------
Status: ${readiness.readiness}
Score: ${readiness.score}/100
Confidence: ${readiness.confidence}%

Financial
---------
Estimated Gross Margin:
${
  financial.estimatedGrossMargin !== null
    ? `${formatNumber(financial.estimatedGrossMargin)}%`
    : "--"
}

Executive Summary
-----------------
${investmentReport.executiveSummary}

Next Actions
------------
${
  productBrief
    ? productBrief.nextActions.map((item) => `• ${item}`).join("\n")
    : "No suggested actions."
}

Final Recommendation
--------------------
${investmentReport.finalRecommendation}
`.trim();
}
