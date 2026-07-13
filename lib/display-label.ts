/**
 * Display Labels
 *
 * Centralized user-facing labels.
 *
 * NOTE:
 * This file only converts internal enum values into
 * display text.
 *
 * Module1 Polish:
 * Future i18n will replace these strings with translations.
 */

import type { InvestmentReadinessStatus } from "@/lib/validation/investment-readiness";
import type { FinancialRecommendation } from "@/lib/validation/financial-viability";
import type { ValidationStatus } from "@/lib/supabase/validation-types";

export function getInvestmentReadinessLabel(status: InvestmentReadinessStatus) {
  switch (status) {
    case "ready":
      return "Ready";

    case "almost_ready":
      return "Almost Ready";

    case "not_ready":
      return "Not Ready";

    default:
      return status;
  }
}

export function getFinancialRecommendationLabel(
  recommendation: FinancialRecommendation,
) {
  switch (recommendation) {
    case "profitable":
      return "Profitable";

    case "borderline":
      return "Borderline";

    case "not_profitable":
      return "Not Profitable";

    default:
      return recommendation;
  }
}

export function getValidationStatusLabel(status: ValidationStatus) {
  switch (status) {
    case "not_started":
      return "Not Started";

    case "in_progress":
      return "In Progress";

    case "validated":
      return "Validated";

    case "rejected":
      return "Rejected";

    default:
      return status;
  }
}
