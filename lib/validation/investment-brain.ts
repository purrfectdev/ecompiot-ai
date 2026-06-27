// lib/validation/investment-brain.ts
// =====================================================
// 🧠 Investment Brain Engine
// =====================================================
// 作用：
// 👉 将 metrics + validations + sourcing 统一为最终投资决策
// 👉 输出唯一 truth：invest_now / test_small / do_not_invest
// =====================================================

import type { ProjectMetricsSummary } from "./project-metrics";
import type { ProductValidation } from "@/lib/supabase/validation-types";
import type { SourcingResult } from "./sourcing-calculator";

// =====================================================
// 📥 Input Types（输入层）
// =====================================================

export type InvestmentBrainInput = {
  metrics: ProjectMetricsSummary;
  validations: ProductValidation[];
  sourcing: SourcingResult;
};

// =====================================================
// 📤 Output Types（输出层）
// =====================================================

export type InvestmentBrainResult = {
  decision: "invest_now" | "test_small" | "do_not_invest";

  confidence: number; // 0–100

  score: {
    demand: number;
    competition: number;
    margin: number;
    validation: number;
    financial: number;
  };

  reasoning: string[];

  riskFlags: string[];

  missingSignals: string[];
};

// =====================================================
// 🧮 Utility Functions（基础工具层）
// =====================================================

function clampScore(value: number) {
  return Math.max(0, Math.min(25, value));
}

// =====================================================
// 📊 1. Demand Score（市场需求）
// =====================================================

function calcDemand(metrics: ProjectMetricsSummary): number {
  let score = 0;

  if (metrics.googleTrends.count > 0) score += 10;
  if (metrics.googleTrends.directions.includes("rising")) score += 10;
  if (metrics.adTests.count > 0) score += 5;

  return clampScore(score);
}

// =====================================================
// ⚔️ 2. Competition Score（竞争强度）
// =====================================================

function calcCompetition(metrics: ProjectMetricsSummary): number {
  const range = metrics.competitorPriceRange;

  if (!range) return 10;

  const spread = range.max - range.min;

  if (spread > 20) return 20;
  if (spread > 10) return 15;
  return 8;
}

// =====================================================
// 💰 3. Margin Score（利润能力）
// =====================================================

function calcMargin(sourcing: SourcingResult): number {
  const m = sourcing.grossMargin;

  if (m > 40) return 25;
  if (m > 30) return 18;
  if (m > 20) return 10;
  return 5;
}

// =====================================================
// 🧪 4. Validation Score（验证强度）
// =====================================================

function calcValidation(validations: ProductValidation[]): number {
  if (validations.length >= 6) return 25;
  if (validations.length >= 4) return 18;
  if (validations.length >= 2) return 10;
  return 3;
}

// =====================================================
// 📈 5. Financial Score（单位经济模型）
// =====================================================

function calcFinancial(sourcing: SourcingResult): number {
  if (sourcing.isHealthy) return 20;
  if (sourcing.grossMargin > 25) return 10;
  return 0;
}

// =====================================================
// 🧠 6. Decision Engine（核心决策层）
// =====================================================

export function buildInvestmentBrain(
  input: InvestmentBrainInput,
): InvestmentBrainResult {
  const demand = calcDemand(input.metrics);
  const competition = calcCompetition(input.metrics);
  const margin = calcMargin(input.sourcing);
  const validation = calcValidation(input.validations);
  const financial = calcFinancial(input.sourcing);

  const total = demand + competition + margin + validation + financial;

  // =========================
  // 🎯 Final Decision Logic
  // =========================

  let decision: InvestmentBrainResult["decision"] = "do_not_invest";

  if (total >= 85) decision = "invest_now";
  else if (total >= 60) decision = "test_small";

  const confidence = Math.min(100, total);

  // =========================
  // 🧾 Reasoning Builder
  // =========================

  const reasoning: string[] = [];

  if (demand >= 20) reasoning.push("Strong market demand signals");
  if (margin >= 18) reasoning.push("Healthy profit margin");
  if (validation >= 18) reasoning.push("Strong validation coverage");
  if (financial >= 15) reasoning.push("Positive unit economics");

  // =========================
  // ⚠️ Risk Detection
  // =========================

  const riskFlags: string[] = [];

  if (competition < 10)
    riskFlags.push("Low pricing spread = high competition risk");

  if (validation < 10) riskFlags.push("Insufficient validation data");

  if (margin < 10) riskFlags.push("Weak profit margin");

  // =========================
  // ❗ Missing Signals Detection
  // =========================

  const missingSignals: string[] = [];

  if (input.metrics.googleTrends.count === 0)
    missingSignals.push("No trend data");

  if (input.validations.length < 3)
    missingSignals.push("Not enough validation types");

  // =========================
  // 📦 Final Output
  // =========================

  return {
    decision,
    confidence,
    score: {
      demand,
      competition,
      margin,
      validation,
      financial,
    },
    reasoning,
    riskFlags,
    missingSignals,
  };
}
