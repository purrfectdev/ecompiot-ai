// =====================================================
// 💰 Investment Report System
// =====================================================
// 作用：
// 👉 将 metrics + validations + sourcing + decision
// 👉 统一生成“可交付投资报告”（SaaS核心产物）
// =====================================================

import {
  buildInvestmentBrain,
  type InvestmentBrainResult,
} from "./investment-brain";
import type { ProjectMetricsSummary } from "./project-metrics";
import type { ProductValidation } from "@/lib/supabase/validation-types";
import type { SourcingResult } from "./sourcing-calculator";

// =====================================================
// 📦 Report Type Definition
// =====================================================

export type InvestmentReport = {
  id: string;
  title: string;
  createdAt: string;

  decision: InvestmentBrainResult;

  summary: {
    productIdea: string;
    marketInsight: string;
    keyRisks: string[];
    keyOpportunities: string[];
  };

  data: {
    metrics: ProjectMetricsSummary;
    validations: ProductValidation[];
  };

  conclusion: {
    goToMarket: boolean;
    recommendedAction: string;
    nextStep: string[];
  };
};

// =====================================================
// 🧠 Report Builder Function
// =====================================================

export function buildInvestmentReport(input: {
  projectTitle: string;
  metrics: ProjectMetricsSummary;
  validations: ProductValidation[];
  sourcing: SourcingResult;
}): InvestmentReport {
  const decision = buildInvestmentBrain({
    metrics: input.metrics,
    validations: input.validations,
    sourcing: input.sourcing,
  });

  const goToMarket = decision.decision !== "do_not_invest";

  // =====================================================
  // 🧾 Build Summary Layer (Narrative Layer)
  // =====================================================

  const summary = {
    productIdea: input.projectTitle,

    marketInsight:
      decision.reasoning.length > 0
        ? decision.reasoning.join(". ")
        : "Insufficient insight data",

    keyRisks: decision.riskFlags,

    keyOpportunities: decision.reasoning,
  };

  // =====================================================
  // 🎯 Conclusion Layer (Action Layer)
  // =====================================================

  const conclusion = {
    goToMarket,

    recommendedAction:
      decision.decision === "invest_now"
        ? "Launch immediately"
        : decision.decision === "test_small"
          ? "Run small validation campaign"
          : "Stop and improve validation",

    nextStep: goToMarket
      ? ["Launch MVP", "Run marketing tests", "Collect real sales data"]
      : [
          "Increase validation coverage",
          "Analyze competitors deeper",
          "Re-run investment brain",
        ],
  };

  // =====================================================
  // 📦 Final Report Output
  // =====================================================

  return {
    id: crypto.randomUUID(),
    title: input.projectTitle,
    createdAt: new Date().toISOString(),

    decision,

    summary,

    data: {
      metrics: input.metrics,
      validations: input.validations,
    },

    conclusion,
  };
}
