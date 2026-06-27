import type { ProductValidation } from "@/lib/supabase/validation-types";

export type EvidenceStrength = "weak" | "moderate" | "strong";

export type EvidenceSummary = {
  totalValidations: number;
  validatedCount: number;
  inProgressCount: number;
  rejectedCount: number;

  evidenceStrength: EvidenceStrength;

  topPainPoints: Array<{
    label: string;
    count: number;
  }>;

  topSellingAngles: Array<{
    label: string;
    count: number;
  }>;

  riskSignals: string[];
  nextSteps: string[];
};

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function countRepeatedItems(items: string[]) {
  const counts = new Map<string, { label: string; count: number }>();

  for (const item of items) {
    const label = item.trim();
    const key = normalize(item);

    if (!key) {
      continue;
    }

    const current = counts.get(key);

    counts.set(key, {
      label: current?.label ?? label,
      count: (current?.count ?? 0) + 1,
    });
  }

  return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, 5);
}

function getEvidenceStrength(
  totalValidations: number,
  validatedCount: number,
): EvidenceStrength {
  // 强：至少 8 条记录，其中至少 6 条已验证
  if (totalValidations >= 8 && validatedCount >= 6) {
    return "strong";
  }

  // 中：至少 4 条记录，其中至少 3 条已验证
  if (totalValidations >= 4 && validatedCount >= 3) {
    return "moderate";
  }

  return "weak";
}

export function buildEvidenceSummary(
  validations: ProductValidation[],
): EvidenceSummary {
  const totalValidations = validations.length;

  const validatedCount = validations.filter(
    (validation) => validation.status === "validated",
  ).length;

  const inProgressCount = validations.filter(
    (validation) => validation.status === "in_progress",
  ).length;

  const rejectedCount = validations.filter(
    (validation) => validation.status === "rejected",
  ).length;

  const topPainPoints = countRepeatedItems(
    validations.flatMap((validation) => validation.pain_points ?? []),
  );

  const topSellingAngles = countRepeatedItems(
    validations.flatMap((validation) => validation.selling_angles ?? []),
  );

  const riskSignals: string[] = [];

  if (totalValidations === 0) {
    riskSignals.push("No validation evidence has been collected yet.");
  }

  if (validatedCount < 3) {
    riskSignals.push(
      "Fewer than 3 validations are marked as validated, so the decision confidence is still low.",
    );
  }

  if (inProgressCount > validatedCount) {
    riskSignals.push(
      "More research is in progress than validated. Finish existing work before expanding the scope.",
    );
  }

  if (rejectedCount >= 2) {
    riskSignals.push(
      "Multiple validation attempts were rejected. Review whether the product hypothesis needs to change.",
    );
  }

  if (topPainPoints.length === 0) {
    riskSignals.push("No customer pain points have been recorded yet.");
  }

  if (topSellingAngles.length === 0) {
    riskSignals.push("No selling angles have been recorded yet.");
  }

  const nextSteps: string[] = [];

  if (validatedCount < 3) {
    nextSteps.push(
      "Validate at least 3 independent evidence records before making a sourcing decision.",
    );
  }

  const hasAmazonCompetitor = validations.some(
    (validation) => validation.validation_type === "amazon_competitor",
  );

  if (!hasAmazonCompetitor) {
    nextSteps.push(
      "Add an Amazon competitor validation using 1-star and 2-star reviews.",
    );
  }

  const hasGoogleTrends = validations.some(
    (validation) => validation.validation_type === "google_trends",
  );

  if (!hasGoogleTrends) {
    nextSteps.push(
      "Add a Google Trends validation to check demand direction and seasonality.",
    );
  }

  const hasCustomerVoice = validations.some(
    (validation) =>
      validation.validation_type === "customer_review" ||
      validation.validation_type === "tiktok_competitor",
  );

  if (!hasCustomerVoice) {
    nextSteps.push(
      "Collect direct customer language from reviews, TikTok comments, or community discussions.",
    );
  }

  const hasSupplierSample = validations.some(
    (validation) => validation.validation_type === "supplier_sample",
  );

  if (validatedCount >= 3 && !hasSupplierSample) {
    nextSteps.push(
      "Order supplier samples and test whether the strongest pain points can be solved in the product itself.",
    );
  }

  if (nextSteps.length === 0) {
    nextSteps.push(
      "Compare supplier samples, unit economics, and customer acquisition costs before committing to inventory.",
    );
  }

  return {
    totalValidations,
    validatedCount,
    inProgressCount,
    rejectedCount,
    evidenceStrength: getEvidenceStrength(totalValidations, validatedCount),
    topPainPoints,
    topSellingAngles,
    riskSignals,
    nextSteps: nextSteps.slice(0, 4),
  };
}
