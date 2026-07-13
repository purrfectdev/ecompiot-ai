// projects/[projectId]/page.tsx
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  ClipboardCheck,
  CircleDashed,
  CircleX,
  FlaskConical,
  Rocket,
} from "lucide-react";
import {
  getProjectDetail,
  type ProjectDetail,
} from "@/lib/supabase/get-project";
import { getProductResearchReport } from "@/lib/supabase/get-research";
import { getProjectValidations } from "@/lib/supabase/validations";
import { type ProductValidation } from "@/lib/supabase/validation-types";
import { EvidenceSummary } from "@/components/projects/evidence-summary";
import { buildEvidenceSummary } from "@/lib/validation/evidence-summary";
import { ResearchCoverageChecklist } from "@/components/projects/research-coverage";
import { buildResearchCoverage } from "@/lib/validation/research-coverage";
import { getProjectMetricsSummary } from "@/lib/validation/project-metrics";
import { ProjectMetricsSummary } from "@/components/projects/project-metrics-summary";
import { getProjectDecision } from "@/lib/validation/project-decision";
import { ProjectDecisionCard } from "@/components/projects/project-decision-card";
import { buildProductBrief } from "@/lib/validation/product-brief";
import { ProductBriefCard } from "@/components/projects/product-brief-card";
import { SourcingCalculatorCard } from "@/components/projects/sourcing-calculator-card";
import { getInvestmentReadiness } from "@/lib/validation/investment-readiness";
import { InvestmentReadinessCard } from "@/components/projects/investment-readiness-card";
import { getFinancialViability } from "@/lib/validation/financial-viability";
import { FinancialViabilityCard } from "@/components/projects/financial-viability-card";
import { getInvestmentReport } from "@/lib/validation/investment-report";
import { InvestmentReportCard } from "@/components/projects/investment-report-card";
import { buildExportReport } from "@/lib/export/export-report";
import { ExportActionsBar } from "@/components/projects/export-actions-bar";

type ProjectDetailPageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

function competitionClasses(level: "low" | "medium" | "high") {
  if (level === "low") {
    return "bg-emerald-500/15 text-emerald-300";
  }

  if (level === "medium") {
    return "bg-amber-500/15 text-amber-300";
  }

  return "bg-rose-500/15 text-rose-300";
}

type ValidationReadiness = {
  total: number;
  notStarted: number;
  inProgress: number;
  validated: number;
  rejected: number;
  decision:
    | "too_early"
    | "keep_validating"
    | "worth_testing_ads"
    | "do_not_pursue";
  title: string;
  description: string;
};

function getValidationReadiness(
  validations: ProductValidation[],
): ValidationReadiness {
  const total = validations.length;

  const notStarted = validations.filter(
    (item) => item.status === "not_started",
  ).length;

  const inProgress = validations.filter(
    (item) => item.status === "in_progress",
  ).length;

  const validated = validations.filter(
    (item) => item.status === "validated",
  ).length;

  const rejected = validations.filter(
    (item) => item.status === "rejected",
  ).length;

  if (total === 0) {
    return {
      total,
      notStarted,
      inProgress,
      validated,
      rejected,
      decision: "too_early",
      title: "Too early",
      description:
        "No market evidence has been recorded yet. Add competitor, review, supplier, or ad-test validations first.",
    };
  }

  if (rejected > validated) {
    return {
      total,
      notStarted,
      inProgress,
      validated,
      rejected,
      decision: "do_not_pursue",
      title: "Do not pursue",
      description:
        "More evidence has been rejected than validated. Resolve the biggest risks before investing more time or money.",
    };
  }

  if (validated >= 3) {
    return {
      total,
      notStarted,
      inProgress,
      validated,
      rejected,
      decision: "worth_testing_ads",
      title: "Worth testing ads",
      description:
        "You have at least three validated evidence points. The next practical step is a small demand or ad test.",
    };
  }

  return {
    total,
    notStarted,
    inProgress,
    validated,
    rejected,
    decision: "keep_validating",
    title: "Keep validating",
    description:
      "You have early evidence, but not enough to make a confident product decision yet.",
  };
}

function readinessClasses(decision: ValidationReadiness["decision"]) {
  if (decision === "worth_testing_ads") {
    return {
      badge: "bg-emerald-500/15 text-emerald-300",
      icon: "bg-emerald-500/15 text-emerald-300",
    };
  }

  if (decision === "do_not_pursue") {
    return {
      badge: "bg-rose-500/15 text-rose-300",
      icon: "bg-rose-500/15 text-rose-300",
    };
  }

  if (decision === "keep_validating") {
    return {
      badge: "bg-amber-500/15 text-amber-300",
      icon: "bg-amber-500/15 text-amber-300",
    };
  }

  return {
    badge: "bg-slate-700 text-slate-200",
    icon: "bg-slate-800 text-slate-300",
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedReportIds, setSelectedReportIds] = useState<string[]>([]);
  const [validations, setValidations] = useState<ProductValidation[]>([]);
  const [validationLoadError, setValidationLoadError] = useState<string | null>(
    null,
  );
  const [latestReportDetail, setLatestReportDetail] = useState<Awaited<
    ReturnType<typeof getProductResearchReport>
  > | null>(null);

  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const resolvedParams = await params;
        setProjectId(resolvedParams.projectId);

        const projectData = await getProjectDetail(resolvedParams.projectId);

        const latestReportId = projectData.reports[0]?.id;

        const [validationData, reportDetail] = await Promise.all([
          getProjectValidations(resolvedParams.projectId),
          latestReportId
            ? getProductResearchReport(latestReportId)
            : Promise.resolve(null),
        ]);

        setProject(projectData);
        setValidations(validationData);
        setLatestReportDetail(reportDetail);
      } catch (error) {
        console.error("Unable to load project detail:", error);
        setErrorMessage("Unable to load this project.");
        setValidationLoadError("Unable to load validation data.");
      } finally {
        setIsLoading(false);
      }
    });
  }, [params]);

  function toggleReportSelection(reportId: string) {
    setSelectedReportIds((current) => {
      if (current.includes(reportId)) {
        return current.filter((id) => id !== reportId);
      }

      if (current.length >= 2) {
        return [current[1], reportId];
      }

      return [...current, reportId];
    });
  }

  const readiness = getValidationReadiness(validations);
  const readinessStyle = readinessClasses(readiness.decision);

  const evidenceSummary = buildEvidenceSummary(validations);
  const researchCoverage = buildResearchCoverage(validations);

  const projectMetrics = getProjectMetricsSummary(validations);

  const latestReport = project?.reports[0] ?? null;

  const projectDecision = getProjectDecision({
    validations,
    coverage: researchCoverage,
    metrics: projectMetrics,
    opportunityScore: latestReport?.opportunity_score ?? null,
  });

  const investmentReadiness = getInvestmentReadiness({
    decision: projectDecision,
    coverage: researchCoverage,
  });

  const financialViability = getFinancialViability({
    metrics: projectMetrics,
    readiness: investmentReadiness,
  });

  const investmentReport = getInvestmentReport({
    opportunityScore: latestReport?.opportunity_score ?? null,
    decision: projectDecision,
    readiness: investmentReadiness,
    financial: financialViability,
  });

  const productBrief = latestReportDetail
    ? buildProductBrief({
        report: latestReportDetail,
        validations,
        metrics: projectMetrics,
        decision: projectDecision,
      })
    : null;

  const canCompare = selectedReportIds.length === 2;

  const compareHref = useMemo(() => {
    if (!projectId || !canCompare) {
      return "#";
    }

    return `/projects/${projectId}/compare?base=${selectedReportIds[0]}&current=${selectedReportIds[1]}`;
  }, [projectId, canCompare, selectedReportIds]);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <p className="text-sm text-slate-400">Loading project…</p>
      </main>
    );
  }

  if (errorMessage || !project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
          <p className="text-lg font-semibold text-white">
            Project unavailable
          </p>
          <p className="mt-2 text-sm text-slate-400">
            {errorMessage ?? "This project could not be found."}
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  const exportReport = buildExportReport({
    project: {
      id: project.id,
      name: project.name,
    },
    validations,
    evidenceSummary,
    researchCoverage,
    projectMetrics,
    projectDecision,
    investmentReadiness,
    financialViability,
    investmentReport,
    productBrief,
  });

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-6 py-10 lg:py-14">
        <Link
          href="/"
          className="inline-flex text-sm text-slate-400 transition hover:text-slate-100"
        >
          ← Back to dashboard
        </Link>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-indigo-300">Project</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
              {project.name}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              {project.reports.length} research version
              {project.reports.length === 1 ? "" : "s"} saved
            </p>
          </div>

          <Link
            href={`/projects/${projectId}/validations`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-indigo-400 hover:text-white"
          >
            <ClipboardCheck size={16} />
            Validation workspace
          </Link>
          <Link
            href={`/research/new?projectId=${project.id}&reportId=${project.reports[0]?.id ?? ""}`}
            className="inline-flex rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            Research again
          </Link>
        </div>

        <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-4">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${readinessStyle.icon}`}
              >
                {readiness.decision === "worth_testing_ads" ? (
                  <Rocket size={21} />
                ) : readiness.decision === "do_not_pursue" ? (
                  <CircleX size={21} />
                ) : readiness.decision === "keep_validating" ? (
                  <FlaskConical size={21} />
                ) : (
                  <CircleDashed size={21} />
                )}
              </div>

              <div>
                <p className="text-sm font-medium text-indigo-300">
                  Validation readiness
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-semibold text-white">
                    {readiness.title}
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${readinessStyle.badge}`}
                  >
                    Rule-based assessment
                  </span>
                </div>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                  {readiness.description}
                </p>
              </div>
            </div>

            <Link
              href={`/projects/${projectId}/validations`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-indigo-400 hover:text-white"
            >
              <ClipboardCheck size={16} />
              Open validations
            </Link>
          </div>

          {validationLoadError ? (
            <p className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {validationLoadError}
            </p>
          ) : (
            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              <ValidationMetric
                label="Validated"
                value={readiness.validated}
                icon={<BadgeCheck size={16} />}
                className="text-emerald-300"
              />
              <ValidationMetric
                label="In progress"
                value={readiness.inProgress}
                icon={<FlaskConical size={16} />}
                className="text-amber-300"
              />
              <ValidationMetric
                label="Not started"
                value={readiness.notStarted}
                icon={<CircleDashed size={16} />}
                className="text-slate-300"
              />
              <ValidationMetric
                label="Rejected"
                value={readiness.rejected}
                icon={<CircleX size={16} />}
                className="text-rose-300"
              />
            </div>
          )}
        </section>

        {!validationLoadError ? (
          <>
            <EvidenceSummary summary={evidenceSummary} />

            {projectId ? (
              <ResearchCoverageChecklist
                coverage={researchCoverage}
                projectId={projectId}
              />
            ) : null}

            <ProjectMetricsSummary summary={projectMetrics} />

            <ProjectDecisionCard decision={projectDecision} />

            <InvestmentReadinessCard readiness={investmentReadiness} />

            <FinancialViabilityCard viability={financialViability} />

            {productBrief ? <ProductBriefCard brief={productBrief} /> : null}

            <SourcingCalculatorCard
              defaultInput={{
                productPrice: projectMetrics.competitorPriceRange?.max ?? 29.99,
                productCost: projectMetrics.suppliers.unitPriceRange?.min ?? 10,
                shippingCost: 4,
                packagingCost: 1,
                platformFeeRate: 0.1,
                adCostPerOrder: 8,
              }}
            />
          </>
        ) : null}

        <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Research versions
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Select two versions to compare changes in opportunity,
                positioning, and risk.
              </p>
            </div>

            {canCompare ? (
              <Link
                href={compareHref}
                className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                Compare selected
              </Link>
            ) : (
              <span className="text-sm text-slate-500">Select 2 versions</span>
            )}
          </div>

          <div className="mt-5 space-y-3">
            {project.reports.map((report, index) => (
              <div
                key={report.id}
                className={`rounded-xl border p-4 transition ${
                  selectedReportIds.includes(report.id)
                    ? "border-indigo-500 bg-indigo-500/10"
                    : "border-slate-800 bg-slate-950/50"
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={selectedReportIds.includes(report.id)}
                      onChange={() => toggleReportSelection(report.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-indigo-500"
                    />

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-300">
                          Version {project.reports.length - index}
                        </span>

                        <span className="text-sm font-medium text-white">
                          {report.keyword}
                        </span>

                        <span className="text-xs text-slate-500">
                          {report.target_market}
                          {report.platform ? ` · ${report.platform}` : ""}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-slate-400">
                        Saved{" "}
                        {new Date(report.created_at).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Score</p>
                      <p className="text-lg font-semibold text-white">
                        {report.opportunity_score}/10
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${competitionClasses(
                        report.competition_level,
                      )}`}
                    >
                      {report.competition_level} competition
                    </span>

                    <Link
                      href={`/research/report?id=${report.id}`}
                      className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-indigo-400 hover:text-white"
                    >
                      Open
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <InvestmentReportCard report={investmentReport} />

        <ExportActionsBar report={exportReport} />

        {projectId ? (
          <p className="mt-6 text-xs text-slate-600">Project ID: {projectId}</p>
        ) : null}
      </div>
    </main>
  );
}

function ValidationMetric({
  label,
  value,
  icon,
  className,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  className: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
      <div
        className={`flex items-center gap-2 text-xs font-medium ${className}`}
      >
        {icon}
        {label}
      </div>

      <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
