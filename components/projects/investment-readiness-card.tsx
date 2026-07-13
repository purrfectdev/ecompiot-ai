/**
 * Step 7 - Investment Readiness Card
 *
 * Display the overall investment readiness of a project.
 */

import { AlertTriangle, CheckCircle2, Clock3, TrendingUp } from "lucide-react";
import { getInvestmentReadinessLabel } from "@/lib/display-label";

import type { InvestmentReadiness } from "@/lib/validation/investment-readiness";

type Props = {
  readiness: InvestmentReadiness;
};

export function InvestmentReadinessCard({ readiness }: Props) {
  const status =
    readiness.readiness === "ready"
      ? {
          label: getInvestmentReadinessLabel(readiness.readiness),
          color: "text-emerald-200",
          bg: "bg-emerald-500/10",
          border: "border-emerald-500/30",
          icon: CheckCircle2,
        }
      : readiness.readiness === "almost_ready"
        ? {
            label: getInvestmentReadinessLabel(readiness.readiness),
            color: "text-amber-200",
            bg: "bg-amber-500/10",
            border: "border-amber-500/30",
            icon: Clock3,
          }
        : {
            label: getInvestmentReadinessLabel(readiness.readiness),
            color: "text-rose-200",
            bg: "bg-rose-500/10",
            border: "border-rose-500/30",
            icon: AlertTriangle,
          };

  const StatusIcon = status.icon;

  return (
    <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-sky-400" />

          <h2 className="text-lg font-semibold text-white">
            Investment Readiness
          </h2>
        </div>

        <div
          className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${status.bg} ${status.border} ${status.color}`}
        >
          <StatusIcon className="h-4 w-4" />
          {status.label}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <p className="text-sm text-slate-400">Readiness Score</p>

          <p className="mt-2 text-3xl font-bold text-white">
            {readiness.score}
            <span className="ml-1 text-lg text-slate-500">/100</span>
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <p className="text-sm text-slate-400">Confidence</p>

          <p className="mt-2 text-3xl font-bold text-white">
            {readiness.confidence}
            <span className="ml-1 text-lg text-slate-500">%</span>
          </p>
        </div>
      </div>
    </section>
  );
}
