import type {
  ProductValidation,
  ValidationType,
} from "@/lib/supabase/validation-types";

export type CoverageStatus = "complete" | "in_progress" | "missing";

export type CoverageItem = {
  id: ValidationType;
  label: string;
  description: string;
  status: CoverageStatus;
  recordCount: number;
};

export type ResearchCoverage = {
  items: CoverageItem[];
  completeCount: number;
  inProgressCount: number;
  totalCount: number;
  nextPriority: string;
};

const coverageDefinitions: Array<{
  id: ValidationType;
  label: string;
  description: string;
}> = [
  {
    id: "amazon_competitor",
    label: "Competitor analysis",
    description:
      "Check Amazon or Shopify competitors: listings, prices, ratings, reviews, and offer positioning.",
  },
  {
    id: "google_trends",
    label: "Google Trends demand check",
    description: "Check search demand direction and seasonality.",
  },
  {
    id: "tiktok_competitor",
    label: "TikTok competitor research",
    description: "Check creatives, comments, and product hooks.",
  },
  {
    id: "customer_review",
    label: "Customer review analysis",
    description: "Collect direct customer complaints and language.",
  },
  {
    id: "supplier_sample",
    label: "Supplier sample test",
    description: "Test quality, defects, packaging, and differentiation.",
  },
  {
    id: "ad_test",
    label: "Ad test",
    description: "Test demand and messaging with a small paid campaign.",
  },
];

function matchesCoverageType(
  validationType: ValidationType,
  coverageId: ValidationType,
) {
  if (coverageId === "amazon_competitor") {
    return (
      validationType === "amazon_competitor" ||
      validationType === "shopify_competitor"
    );
  }

  return validationType === coverageId;
}

function getCoverageStatus(records: ProductValidation[]): CoverageStatus {
  const hasValidated = records.some((record) => record.status === "validated");

  if (hasValidated) {
    return "complete";
  }

  const hasStarted = records.some(
    (record) =>
      record.status === "in_progress" || record.status === "not_started",
  );

  if (hasStarted) {
    return "in_progress";
  }

  return "missing";
}

function getNextPriority(items: CoverageItem[]) {
  const missing = items.filter((item) => item.status === "missing");

  if (missing.length === 0) {
    return "Core research coverage is complete. Compare unit economics and decide whether to scale testing.";
  }

  const firstMissing = missing[0];

  return `Next priority: ${firstMissing.label}. ${firstMissing.description}`;
}

export function buildResearchCoverage(
  validations: ProductValidation[],
): ResearchCoverage {
  const items = coverageDefinitions.map((definition) => {
    const records = validations.filter((validation) =>
      matchesCoverageType(validation.validation_type, definition.id),
    );

    return {
      ...definition,
      status: getCoverageStatus(records),
      recordCount: records.length,
    };
  });

  return {
    items,
    completeCount: items.filter((item) => item.status === "complete").length,
    inProgressCount: items.filter((item) => item.status === "in_progress")
      .length,
    totalCount: items.length,
    nextPriority: getNextPriority(items),
  };
}
