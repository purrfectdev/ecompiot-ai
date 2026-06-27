import type { ValidationType } from "@/lib/supabase/validation-types";

export type ValidationQualityInput = {
  validationType: ValidationType;
  title: string;
  sourceName: string;
  sourceUrl: string;
  price: string;
  rating: string;
  reviewCount: string;
  findings: string;
  painPoints: string;
  sellingAngles: string;
  metrics: Record<string, string>;
};

export type ValidationQualityWarning = {
  field:
    | "title"
    | "sourceName"
    | "sourceUrl"
    | "price"
    | "rating"
    | "reviewCount"
    | "findings"
    | "painPoints"
    | "sellingAngles";
  message: string;
};

function hasText(value: string) {
  return value.trim().length > 0;
}

export function getValidationQualityWarnings(
  input: ValidationQualityInput,
): ValidationQualityWarning[] {
  const warnings: ValidationQualityWarning[] = [];

  if (!hasText(input.title)) {
    warnings.push({
      field: "title",
      message: "Add a clear title so this evidence is easy to find later.",
    });
  }

  const metrics = input.metrics ?? {};

  const observedPrice = metrics.price ?? input.price ?? "";

  switch (input.validationType) {
    case "amazon_competitor":
    case "shopify_competitor":
      if (!hasText(input.sourceUrl)) {
        warnings.push({
          field: "sourceUrl",
          message: "Add the competitor URL so you can revisit this evidence.",
        });
      }

      if (!hasText(observedPrice)) {
        warnings.push({
          field: "price",
          message: "Add the observed price for competitor comparison.",
        });
      }

      if (!hasText(input.findings)) {
        warnings.push({
          field: "findings",
          message:
            "Summarize what this competitor reveals about the market or offer.",
        });
      }
      break;

    case "google_trends":
      if (!hasText(input.sourceUrl)) {
        warnings.push({
          field: "sourceUrl",
          message:
            "Add the Google Trends URL or note the keyword and market in Findings.",
        });
      }

      if (!hasText(input.findings)) {
        warnings.push({
          field: "findings",
          message:
            "Record trend direction, seasonality, or related-query insight.",
        });
      }
      break;

    case "tiktok_competitor":
      if (!hasText(input.sourceUrl)) {
        warnings.push({
          field: "sourceUrl",
          message: "Add the TikTok video or account URL.",
        });
      }

      if (!hasText(input.findings)) {
        warnings.push({
          field: "findings",
          message:
            "Record the creative hook, engagement signal, or comment insight.",
        });
      }
      break;

    case "customer_review":
      if (!hasText(input.sourceName)) {
        warnings.push({
          field: "sourceName",
          message:
            "Name the review source, such as Amazon reviews or Reddit thread.",
        });
      }

      if (!hasText(input.findings)) {
        warnings.push({
          field: "findings",
          message:
            "Summarize repeated complaints, customer wording, or feature requests.",
        });
      }

      if (!hasText(input.painPoints)) {
        warnings.push({
          field: "painPoints",
          message: "Capture at least one repeated customer pain point.",
        });
      }
      break;

    case "supplier_sample":
      if (!hasText(input.sourceName)) {
        warnings.push({
          field: "sourceName",
          message: "Add the supplier name or sample identifier.",
        });
      }

      if (!hasText(input.findings)) {
        warnings.push({
          field: "findings",
          message:
            "Record quality, MOQ, pricing, lead time, or sample-test observations.",
        });
      }
      break;

    case "ad_test":
      if (!hasText(input.sourceName)) {
        warnings.push({
          field: "sourceName",
          message: "Name the ad platform, such as Meta Ads or TikTok Ads.",
        });
      }

      if (!hasText(input.findings)) {
        warnings.push({
          field: "findings",
          message:
            "Record the creative angle, audience, and early performance conclusion.",
        });
      }
      break;

    case "manual_research":
      if (!hasText(input.sourceName)) {
        warnings.push({
          field: "sourceName",
          message:
            "Name the source, such as Reddit, interview notes, or forum thread.",
        });
      }

      if (!hasText(input.findings)) {
        warnings.push({
          field: "findings",
          message: "Record the key customer insight or hypothesis you learned.",
        });
      }
      break;
  }

  return warnings;
}
