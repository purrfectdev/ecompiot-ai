/**
 * Step 8 - Financial Viability Card
 *
 * Displays the estimated financial viability of the project.
 */

import {
  AlertTriangle,
  CircleDollarSign,
  DollarSign,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";

import type { FinancialViability } from "@/lib/validation/financial-viability";
import { formatCurrency, formatPercent } from "@/lib/utils/format";
import {
  getFinancialRecommendationLabel,
  getPreliminaryLabel,
} from "@/lib/display-label";

type Props = {
  viability: FinancialViability;
};

export function FinancialViabilityCard({ viability }: Props) {
  const recommendationLabel = getFinancialRecommendationLabel(
    viability.recommendation,
  );
  const recommendation = viability.blockedByReadiness
    ? {
        label: getPreliminaryLabel(),
        color: "text-sky-200",
        bg: "bg-sky-500/10",
        border: "border-sky-500/30",
      }
    : viability.recommendation === "profitable"
      ? {
          label: recommendationLabel,
          color: "text-emerald-200",
          bg: "bg-emerald-500/10",
          border: "border-emerald-500/30",
        }
      : viability.recommendation === "borderline"
        ? {
            label: recommendationLabel,
            color: "text-amber-200",
            bg: "bg-amber-500/10",
            border: "border-amber-500/30",
          }
        : {
            label: recommendationLabel,
            color: "text-rose-200",
            bg: "bg-rose-500/10",
            border: "border-rose-500/30",
          };

  return (
    <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">
      {/* <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-sky-400" />

          <h2 className="text-lg font-semibold text-white">
            Financial Viability
          </h2>
        </div>

        <div
          className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${recommendation.bg} ${recommendation.border} ${recommendation.color}`}
        >
          <CircleDollarSign className="h-4 w-4" />
          {recommendation.label}
        </div>
      </div> */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CircleDollarSign className="h-5 w-5 text-sky-400" />

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                Financial Analysis
              </p>

              <h2 className="text-lg font-semibold text-white">
                Financial Viability
              </h2>
            </div>
          </div>

          <div
            className={`rounded-full border px-3 py-1 text-sm font-medium ${recommendation.bg} ${recommendation.border} ${recommendation.color}`}
          >
            {recommendation.label}
          </div>
        </div>

        <p className="mt-3 text-sm text-slate-400">
          Estimated profitability based on competitor pricing and supplier
          costs.
        </p>
      </div>

      {viability.blockedByReadiness && (
        <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />

            <div>
              <p className="font-medium text-amber-200">
                Preliminary Financial Analysis
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-300">
                Current profitability is estimated using the available market
                and supplier data. A final financial recommendation will be
                available once the project reaches{" "}
                <span className="font-medium text-white">
                  Investment Readiness: Ready
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="mb-2 flex items-center gap-2 text-slate-400">
            <DollarSign className="h-4 w-4" />
            <span className="text-sm">Estimated Selling Price</span>
          </div>

          <p className="text-3xl font-bold text-white">
            {formatCurrency(viability.estimatedSellingPrice)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="mb-2 flex items-center gap-2 text-slate-400">
            <DollarSign className="h-4 w-4" />
            <span className="text-sm">Estimated Unit Cost</span>
          </div>

          <p className="text-3xl font-bold text-white">
            {formatCurrency(viability.estimatedUnitCost)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="mb-2 flex items-center gap-2 text-slate-400">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm">Gross Margin</span>
          </div>

          <p className="text-3xl font-bold text-white">
            {formatPercent(viability.estimatedGrossMargin)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <div className="mb-2 flex items-center gap-2 text-slate-400">
            <ShieldAlert className="h-4 w-4" />
            <span className="text-sm">Financial Risk</span>
          </div>

          <p className="flex items-center gap-2 text-2xl font-bold text-white">
            <AlertTriangle className="h-5 w-5 text-amber-400" />
            {viability.risk.charAt(0).toUpperCase() + viability.risk.slice(1)}
          </p>
        </div>
      </div>
    </section>
  );
}
