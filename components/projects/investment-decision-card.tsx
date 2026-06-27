// components/projects/investment-decision-card.tsx
// =====================================================
// 💰 Investment Decision Card
// =====================================================
// 作用：
// 👉 展示最终投资决策（唯一 truth UI）
// 👉 替代所有 scattered decision UI
// =====================================================

import type { InvestmentBrainResult } from "@/lib/validation/investment-brain";

type Props = {
  result: InvestmentBrainResult;
};

export default function InvestmentDecisionCard({ result }: Props) {
  const decisionColor =
    result.decision === "invest_now"
      ? "text-green-400"
      : result.decision === "test_small"
        ? "text-yellow-400"
        : "text-red-400";

  return (
    <section className="mt-10 rounded-2xl border border-indigo-500/20 bg-slate-900 p-6">
      {/* =========================
          🧠 HEADER (FINAL DECISION)
      ========================= */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className={`text-2xl font-bold ${decisionColor}`}>
            {result.decision === "invest_now"
              ? "✔ INVEST NOW"
              : result.decision === "test_small"
                ? "⚠ TEST SMALL"
                : "✖ DO NOT INVEST"}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Confidence Score: {result.confidence}/100
          </p>
        </div>

        <div className="text-right">
          <div className="text-sm text-slate-400">Risk Level</div>
          <div className="font-semibold text-white">
            {result.score.validation >= 18
              ? "Low"
              : result.score.validation >= 10
                ? "Medium"
                : "High"}
          </div>
        </div>
      </div>

      {/* =========================
          📊 SCORE BREAKDOWN
      ========================= */}
      <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
        <Score label="Demand" value={result.score.demand} />
        <Score label="Competition" value={result.score.competition} />
        <Score label="Margin" value={result.score.margin} />
        <Score label="Validation" value={result.score.validation} />
        <Score label="Financial" value={result.score.financial} />
      </div>

      {/* =========================
          🧾 REASONING
      ========================= */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-slate-300">Key Reasons</h3>

        <ul className="mt-2 space-y-1 text-sm text-slate-400">
          {result.reasoning.map((r, i) => (
            <li key={i}>• {r}</li>
          ))}
        </ul>
      </div>

      {/* =========================
          ⚠ RISK FLAGS
      ========================= */}
      {result.riskFlags.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-red-400">Risk Flags</h3>

          <ul className="mt-2 space-y-1 text-sm text-red-300">
            {result.riskFlags.map((r, i) => (
              <li key={i}>• {r}</li>
            ))}
          </ul>
        </div>
      )}

      {/* =========================
          ❗ MISSING SIGNALS
      ========================= */}
      {result.missingSignals.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-yellow-400">
            Missing Signals
          </h3>

          <ul className="mt-2 space-y-1 text-sm text-yellow-300">
            {result.missingSignals.map((m, i) => (
              <li key={i}>• {m}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

// =========================
// 🧩 Small Component
// =========================

function Score({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-slate-800 p-3">
      <div className="text-slate-400">{label}</div>
      <div className="text-lg font-semibold text-white">{value}</div>
    </div>
  );
}
