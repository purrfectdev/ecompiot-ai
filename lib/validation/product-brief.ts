import type { ProductValidation } from "@/lib/supabase/validation-types";
import type { ProjectMetricsSummary } from "@/lib/validation/project-metrics";
import type { ProjectDecisionResult } from "@/lib/validation/project-decision";

type ProductResearchAnalysis = {
  opportunity_score: number;
  competition_level: "low" | "medium" | "high";
  summary: string;
  target_customers: string[];
  demand_signals: string[];
  pain_points: string[];
  selling_angles: string[];
  risks: string[];
  validation_steps: string[];
};

type ProductResearchReport = {
  keyword: string;
  target_market: string;
  platform: string | null;
  notes: string | null;
  analysis: ProductResearchAnalysis;
};

export type ProductBrief = {
  productName: string;
  market: string;
  platform: string | null;

  decisionLabel: string;
  decisionTitle: string;
  decisionDescription: string;

  opportunityScore: number;
  competitionLevel: "low" | "medium" | "high";

  targetCustomers: string[];
  strongestPainPoints: string[];
  strongestSellingAngles: string[];
  keyRisks: string[];

  competitorPriceRange: {
    min: number;
    max: number;
  } | null;

  competitorAverageRating: number | null;
  competitorReviewCountTotal: number | null;

  supplierUnitPriceRange: {
    min: number;
    max: number;
  } | null;

  supplierMoqRange: {
    min: number;
    max: number;
  } | null;

  supplierLeadTimes: string[];

  adTestSummary: {
    count: number;
    averageCtr: number | null;
    averageCpc: number | null;
    averageCpa: number | null;
  };

  evidenceCount: number;
  nextActions: string[];
};

function uniqueItems(items: string[]) {
  return [...new Set(items.map((item) => item.trim()).filter(Boolean))];
}

function collectValidationList(
  validations: ProductValidation[],
  field: "pain_points" | "selling_angles",
) {
  return uniqueItems(
    validations.flatMap((validation) => {
      const values = validation[field];

      return Array.isArray(values)
        ? values.filter((value): value is string => typeof value === "string")
        : [];
    }),
  );
}

export function buildProductBrief({
  report,
  validations,
  metrics,
  decision,
}: {
  report: ProductResearchReport;
  validations: ProductValidation[];
  metrics: ProjectMetricsSummary;
  decision: ProjectDecisionResult;
}): ProductBrief {
  const validatedRecords = validations.filter(
    (validation) => validation.status === "validated",
  );

  const validationPainPoints = collectValidationList(
    validatedRecords,
    "pain_points",
  );

  const validationSellingAngles = collectValidationList(
    validatedRecords,
    "selling_angles",
  );

  return {
    productName: report.keyword,
    market: report.target_market,
    platform: report.platform,

    decisionLabel: decision.label,
    decisionTitle: decision.title,
    decisionDescription: decision.description,

    opportunityScore: report.analysis.opportunity_score,
    competitionLevel: report.analysis.competition_level,

    targetCustomers: report.analysis.target_customers,

    strongestPainPoints: uniqueItems([
      ...validationPainPoints,
      ...report.analysis.pain_points,
    ]).slice(0, 6),

    strongestSellingAngles: uniqueItems([
      ...validationSellingAngles,
      ...report.analysis.selling_angles,
    ]).slice(0, 6),

    keyRisks: report.analysis.risks.slice(0, 5),

    competitorPriceRange: metrics.competitorPriceRange,
    competitorAverageRating: metrics.competitorAverageRating,
    competitorReviewCountTotal: metrics.competitorReviewCountTotal,

    supplierUnitPriceRange: metrics.suppliers.unitPriceRange,
    supplierMoqRange: metrics.suppliers.moqRange,
    supplierLeadTimes: metrics.suppliers.leadTimes,

    adTestSummary: metrics.adTests,

    evidenceCount: validatedRecords.length,
    nextActions: decision.nextActions,
  };
}
