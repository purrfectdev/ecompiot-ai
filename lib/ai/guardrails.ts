import type { ProductResearchAnalysis } from "./types";

const forbiddenPatterns = [
  /google trends (shows|showed|indicates|indicated|growth)/i,
  /amazon (best seller|bestseller|ranking|rankings|choice badge)/i,
  /tiktok (data|sales|shows|showed)/i,
  /search volume (is|has|shows|grew|growing)/i,
  /media coverage (is|has|growing|increasing)/i,
  /increasing number of (blogs|youtube channels|reviews)/i,
  /customers are saying/i,
  /reviews show/i,
  /market data shows/i,
  /sales data/i,
  /ad costs are/i,
];

function containsUnsupportedClaim(text: string) {
  return forbiddenPatterns.some((pattern) => pattern.test(text));
}

function sanitizeList(items: string[], fallbackPrefix: string) {
  return items.map((item) => {
    if (!containsUnsupportedClaim(item)) {
      return item;
    }

    return `${fallbackPrefix}. Verify this using real marketplace, search, review, or advertising data.`;
  });
}

export function applyResearchGuardrails(
  analysis: ProductResearchAnalysis,
): ProductResearchAnalysis {
  return {
    ...analysis,

    summary: containsUnsupportedClaim(analysis.summary)
      ? `Preliminary hypothesis: ${analysis.summary}`
      : analysis.summary,

    demand_signals: sanitizeList(
      analysis.demand_signals,
      "Hypothesis to validate",
    ),

    target_customers: sanitizeList(
      analysis.target_customers,
      "Potential customer segment",
    ),

    pain_points: sanitizeList(
      analysis.pain_points,
      "Possible pain point to validate",
    ),

    selling_angles: sanitizeList(
      analysis.selling_angles,
      "Possible differentiation angle",
    ),

    risks: sanitizeList(analysis.risks, "Risk to investigate"),

    validation_steps: sanitizeList(
      analysis.validation_steps,
      "Validation action",
    ),
  };
}
