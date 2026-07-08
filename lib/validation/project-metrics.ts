// lib/validation/project-metrics.ts
import type { ProductValidation } from "@/lib/supabase/validation-types";

type MetricRange = {
  min: number;
  max: number;
};

export type ProjectMetricsSummary = {
  competitorPriceRange: MetricRange | null;
  competitorAveragePrice: number | null;
  competitorAverageRating: number | null;
  competitorReviewCountTotal: number | null;

  adTests: {
    count: number;
    averageCtr: number | null;
    averageCpc: number | null;
    averageCpa: number | null;
  };

  googleTrends: {
    count: number;
    directions: string[];
  };

  suppliers: {
    count: number;
    averageUnitPrice: number | null;
    moqRange: MetricRange | null;
    unitPriceRange: MetricRange | null;
    leadTimes: string[];
  };
};

function toNumber(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : null;
}

function getRange(values: number[]): MetricRange | null {
  if (values.length === 0) {
    return null;
  }

  return {
    min: Math.min(...values),
    max: Math.max(...values),
  };
}

function getMetric(
  validation: ProductValidation,
  key: string,
  legacyValue?: string | number | null,
) {
  const metricValue = validation.metrics?.[key];

  // metrics 里只有真正填写了的值才优先使用。
  // 空字符串时回退到 product_validations 顶层字段。
  if (metricValue !== null && metricValue !== undefined && metricValue !== "") {
    return metricValue;
  }

  return legacyValue ?? null;
}

function average(values: number[]) {
  if (values.length === 0) {
    return null;
  }

  return values.reduce((total, value) => total + value, 0) / values.length;
}

function uniqueNonEmpty(values: Array<string | null | undefined>) {
  return [
    ...new Set(
      values
        .map((value) => value?.trim())
        .filter((value): value is string => Boolean(value)),
    ),
  ];
}

export function getProjectMetricsSummary(
  validations: ProductValidation[],
): ProjectMetricsSummary {
  const competitorValidations = validations.filter(
    (validation) =>
      validation.validation_type === "amazon_competitor" ||
      validation.validation_type === "shopify_competitor",
  );

  const competitorPrices = competitorValidations
    .map((validation) =>
      toNumber(getMetric(validation, "price", validation.price)),
    )
    .filter((value): value is number => value !== null);

  const competitorRatings = competitorValidations
    .map((validation) =>
      toNumber(getMetric(validation, "rating", validation.rating)),
    )
    .filter((value): value is number => value !== null);

  const competitorReviewCounts = competitorValidations
    .map((validation) =>
      toNumber(getMetric(validation, "reviewCount", validation.review_count)),
    )
    .filter((value): value is number => value !== null);

  const adTestValidations = validations.filter(
    (validation) => validation.validation_type === "ad_test",
  );

  const adCtrs = adTestValidations
    .map((validation) => toNumber(getMetric(validation, "ctr")))
    .filter((value): value is number => value !== null);

  const adCpcs = adTestValidations
    .map((validation) => toNumber(getMetric(validation, "cpc")))
    .filter((value): value is number => value !== null);

  const adCpas = adTestValidations
    .map((validation) => toNumber(getMetric(validation, "cpa")))
    .filter((value): value is number => value !== null);

  const googleTrendValidations = validations.filter(
    (validation) => validation.validation_type === "google_trends",
  );

  const trendDirections = uniqueNonEmpty(
    googleTrendValidations.map((validation) =>
      String(getMetric(validation, "trendDirection") ?? ""),
    ),
  );

  const supplierValidations = validations.filter(
    (validation) => validation.validation_type === "supplier_sample",
  );

  const supplierMoqs = supplierValidations
    .map((validation) => toNumber(getMetric(validation, "moq")))
    .filter((value): value is number => value !== null);

  const supplierUnitPrices = supplierValidations
    .map((validation) => toNumber(getMetric(validation, "unitPrice")))
    .filter((value): value is number => value !== null);

  const supplierLeadTimes = uniqueNonEmpty(
    supplierValidations.map((validation) =>
      String(getMetric(validation, "leadTime") ?? ""),
    ),
  );

  return {
    competitorPriceRange: getRange(competitorPrices),
    competitorAveragePrice: average(competitorPrices),
    competitorAverageRating: average(competitorRatings),
    competitorReviewCountTotal:
      competitorReviewCounts.length > 0
        ? competitorReviewCounts.reduce((total, value) => total + value, 0)
        : null,

    adTests: {
      count: adTestValidations.length,
      averageCtr: average(adCtrs),
      averageCpc: average(adCpcs),
      averageCpa: average(adCpas),
    },

    googleTrends: {
      count: googleTrendValidations.length,
      directions: trendDirections,
    },

    suppliers: {
      count: supplierValidations.length,
      averageUnitPrice: average(supplierUnitPrices),
      moqRange: getRange(supplierMoqs),
      unitPriceRange: getRange(supplierUnitPrices),
      leadTimes: supplierLeadTimes,
    },
  };
}
