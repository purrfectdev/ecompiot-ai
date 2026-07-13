/**
 * Step 10 - Project Export
 *
 * Build a unified export model for the entire Product Intelligence Dashboard.
 *
 * This layer does NOT perform calculations.
 * It only aggregates existing Module1 outputs into a single export object.
 */

import type { ProductValidation } from "@/lib/supabase/validation-types";

import type { EvidenceSummary } from "@/lib/validation/evidence-summary";
import type { FinancialViability } from "@/lib/validation/financial-viability";
import type { InvestmentReadiness } from "@/lib/validation/investment-readiness";
import type { InvestmentReport } from "@/lib/validation/investment-report";
import type { ProductBrief } from "@/lib/validation/product-brief";
import type { ProjectDecisionResult } from "@/lib/validation/project-decision";
import type { ProjectMetricsSummary } from "@/lib/validation/project-metrics";
import type { ResearchCoverage } from "@/lib/validation/research-coverage";

type ValidationSummary = {
  total: number;
  notStarted: number;
  inProgress: number;
  validated: number;
  rejected: number;
};

type ProjectOverview = {
  project: {
    id: string;
    name: string;
  };

  validationSummary: ValidationSummary;
};

type ProjectAnalysis = {
  evidenceSummary: EvidenceSummary;

  researchCoverage: ResearchCoverage;

  metrics: ProjectMetricsSummary;

  decision: ProjectDecisionResult;

  investmentReadiness: InvestmentReadiness;

  financialViability: FinancialViability;

  investmentReport: InvestmentReport;
};

type ProjectAppendix = {
  productBrief: ProductBrief | null;
};

export type ProjectExport = {
  metadata: {
    version: string;
    exportedAt: string;
    exportType: "project-intelligence";
  };

  overview: ProjectOverview;

  analysis: ProjectAnalysis;

  appendix: ProjectAppendix;
};

type BuildProjectExportInput = {
  project: {
    id: string;
    name: string;
  };

  validations: ProductValidation[];

  evidenceSummary: EvidenceSummary;

  researchCoverage: ResearchCoverage;

  projectMetrics: ProjectMetricsSummary;

  projectDecision: ProjectDecisionResult;

  investmentReadiness: InvestmentReadiness;

  financialViability: FinancialViability;

  investmentReport: InvestmentReport;

  productBrief: ProductBrief | null;
};

export function buildExportReport({
  project,
  // latestReport,
  validations,
  evidenceSummary,
  researchCoverage,
  projectMetrics,
  projectDecision,
  investmentReadiness,
  financialViability,
  investmentReport,
  productBrief,
}: BuildProjectExportInput): ProjectExport {
  const validationSummary: ValidationSummary = {
    total: validations.length,

    notStarted: validations.filter((item) => item.status === "not_started")
      .length,

    inProgress: validations.filter((item) => item.status === "in_progress")
      .length,

    validated: validations.filter((item) => item.status === "validated").length,

    rejected: validations.filter((item) => item.status === "rejected").length,
  };

  return {
    metadata: {
      version: "module1",
      exportedAt: new Date().toISOString(),
      exportType: "project-intelligence",
    },

    overview: {
      project: {
        id: project.id,
        name: project.name,
      },

      validationSummary,
    },

    analysis: {
      evidenceSummary,

      researchCoverage,

      metrics: projectMetrics,

      decision: projectDecision,

      investmentReadiness,

      financialViability,

      investmentReport,
    },

    appendix: {
      productBrief,
    },
  };
}
