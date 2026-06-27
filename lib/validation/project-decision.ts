import type { ProductValidation } from "@/lib/supabase/validation-types";
import type { ResearchCoverage } from "@/lib/validation/research-coverage";
import type { ProjectMetricsSummary } from "@/lib/validation/project-metrics";

export type ProjectDecision =
  | "not_ready"
  | "needs_validation"
  | "promising"
  | "ready_to_source"
  | "avoid";

export type ProjectDecisionResult = {
  decision: ProjectDecision;
  label: string;
  title: string;
  description: string;
  reasons: string[];
  nextActions: string[];
};

function hasValidatedRecord(
  validations: ProductValidation[],
  validationType: ProductValidation["validation_type"],
) {
  return validations.some(
    (validation) =>
      validation.validation_type === validationType &&
      validation.status === "validated",
  );
}

export function getProjectDecision({
  validations,
  coverage,
  metrics,
  opportunityScore,
}: {
  validations: ProductValidation[];
  coverage: ResearchCoverage;
  metrics: ProjectMetricsSummary;
  opportunityScore?: number | null;
}): ProjectDecisionResult {
  const validatedCount = validations.filter(
    (validation) => validation.status === "validated",
  ).length;

  const hasCompetitorEvidence =
    hasValidatedRecord(validations, "amazon_competitor") ||
    hasValidatedRecord(validations, "shopify_competitor");

  const hasDemandEvidence = hasValidatedRecord(validations, "google_trends");

  const hasCustomerEvidence = hasValidatedRecord(
    validations,
    "customer_review",
  );

  const hasSupplierEvidence = hasValidatedRecord(
    validations,
    "supplier_sample",
  );

  const hasAdEvidence = hasValidatedRecord(validations, "ad_test");

  const coverageCompleted = coverage.completeCount;
  const coverageTotal = coverage.totalCount;

  const hasPriceRange = metrics.competitorPriceRange !== null;

  const hasSupplierCost = metrics.suppliers.unitPriceRange !== null;

  const hasSupplierMoq = metrics.suppliers.moqRange !== null;

  const basicResearchReady =
    hasCompetitorEvidence &&
    hasDemandEvidence &&
    hasCustomerEvidence &&
    coverageCompleted >= 3;

  const sourcingReady =
    basicResearchReady &&
    hasSupplierEvidence &&
    hasSupplierCost &&
    hasSupplierMoq;

  const reasons: string[] = [];
  const nextActions: string[] = [];

  if (!validations.length) {
    return {
      decision: "not_ready",
      label: "Not ready",
      title: "Start collecting market evidence",
      description:
        "This project only has AI research so far. Add real validation records before making a product decision.",
      reasons: [
        "No validation records have been added yet.",
        "AI research is useful for hypotheses, but it is not marketplace evidence.",
      ],
      nextActions: [
        "Add one Amazon or Shopify competitor record.",
        "Add a Google Trends demand check.",
        "Analyze customer reviews for repeated pain points.",
      ],
    };
  }

  if (opportunityScore !== null && opportunityScore !== undefined) {
    if (opportunityScore <= 3) {
      reasons.push(`AI opportunity score is low (${opportunityScore}/10).`);
    } else if (opportunityScore >= 7) {
      reasons.push(
        `AI opportunity score is relatively strong (${opportunityScore}/10).`,
      );
    }
  }

  if (!hasCompetitorEvidence) {
    reasons.push("No validated competitor evidence yet.");
    nextActions.push("Add an Amazon or Shopify competitor validation record.");
  }

  if (!hasDemandEvidence) {
    reasons.push("No validated demand signal yet.");
    nextActions.push("Add a Google Trends demand validation.");
  }

  if (!hasCustomerEvidence) {
    reasons.push("No direct customer review evidence yet.");
    nextActions.push(
      "Add a customer review analysis with repeated complaints.",
    );
  }

  if (!hasPriceRange) {
    reasons.push("No competitor price range has been observed.");
  }

  if (!basicResearchReady) {
    return {
      decision: "needs_validation",
      label: "Needs validation",
      title: "Collect stronger market evidence",
      description: `You have ${validatedCount} validated record${
        validatedCount === 1 ? "" : "s"
      }, but the research is not broad enough yet.`,
      reasons,
      nextActions:
        nextActions.length > 0
          ? nextActions
          : [
              "Add at least one more evidence type.",
              "Verify competitor pricing and customer pain points.",
            ],
    };
  }

  if (opportunityScore !== null && opportunityScore !== undefined) {
    if (opportunityScore <= 3 && !hasAdEvidence) {
      return {
        decision: "avoid",
        label: "Avoid / rethink",
        title: "Current evidence does not justify sourcing yet",
        description:
          "The initial opportunity score is low and there is not enough demand evidence to offset that risk.",
        reasons: [
          ...reasons,
          "No ad test or unusually strong demand evidence is available.",
        ],
        nextActions: [
          "Test a different positioning or customer segment.",
          "Compare alternative product keywords.",
          "Do not commit to inventory before stronger demand evidence appears.",
        ],
      };
    }
  }

  if (!sourcingReady) {
    if (!hasSupplierEvidence) {
      reasons.push("No supplier sample or supplier evidence yet.");
      nextActions.push(
        "Add a supplier sample validation before discussing inventory.",
      );
    }

    if (!hasSupplierCost) {
      reasons.push("No supplier unit cost has been recorded.");
    }

    if (!hasSupplierMoq) {
      reasons.push("No supplier MOQ has been recorded.");
    }

    return {
      decision: "promising",
      label: "Promising",
      title: "Market evidence looks worth pursuing",
      description:
        "You have enough early evidence to continue, but supplier economics still need validation before sourcing.",
      reasons,
      nextActions:
        nextActions.length > 0
          ? nextActions
          : [
              "Order supplier samples.",
              "Record MOQ, unit cost, packaging, and lead time.",
            ],
    };
  }

  reasons.push(
    "Competitor, demand, customer, and supplier evidence are all present.",
  );

  if (coverageCompleted < coverageTotal) {
    reasons.push(
      `Research coverage is ${coverageCompleted}/${coverageTotal}; remaining evidence can still reduce risk.`,
    );
  }

  return {
    decision: "ready_to_source",
    label: "Ready to source",
    title: "Ready for supplier comparison and sample ordering",
    description:
      "The project has baseline market evidence and supplier economics. You can move into sourcing, sample comparison, and margin planning.",
    reasons,
    nextActions: [
      "Compare at least 2–3 suppliers.",
      "Order samples before placing inventory orders.",
      "Calculate landed cost, gross margin, and target acquisition cost.",
      "Run a small ad or landing-page test before scaling inventory.",
    ],
  };
}
