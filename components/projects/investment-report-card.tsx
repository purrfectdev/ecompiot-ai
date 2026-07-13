/**
 * Step 9 - Investment Report Card
 *
 * Display the final executive summary of the project.
 */
import { ClipboardList, ChevronRight } from "lucide-react";

import type { InvestmentReport } from "@/lib/validation/investment-report";

import { formatCurrency, formatNumber } from "@/lib/utils/format";

type Props = {
  report: InvestmentReport;
};

export function InvestmentReportCard({ report }: Props) {
  return (
    <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-sky-500/20 bg-sky-500/10 p-2">
            <ClipboardList className="h-5 w-5 text-sky-400" />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Executive Summary
            </p>

            <h2 className="text-xl font-semibold text-white">
              Investment Report
            </h2>
          </div>
        </div>

        <p className="mt-4 leading-7 text-slate-400">
          {report.executiveSummary}
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-5">
          <p className="text-sm text-slate-400">Market Opportunity</p>

          <p className="mt-3 text-3xl font-bold text-white">
            {report.marketOpportunity.score}
            <span className="ml-1 text-lg text-slate-500">/10</span>
          </p>

          <p className="mt-2 text-sm text-slate-400">
            {report.marketOpportunity.decision}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-5">
          <p className="text-sm text-slate-400">Investment Readiness</p>

          <p className="mt-3 text-3xl font-bold text-white">
            {report.readiness.score}
            <span className="ml-1 text-lg text-slate-500">/100</span>
          </p>

          <p className="mt-2 text-sm text-slate-400">
            {report.readiness.status}
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-5">
          <p className="text-sm text-slate-400">Gross Margin</p>

          <p className="mt-3 text-3xl font-bold text-white">
            {report.financial.grossMargin !== null
              ? `${formatCurrency(report.financial.grossMargin)}%`
              : "--"}
          </p>

          <p className="mt-2 text-sm text-slate-400">
            {report.financial.recommendation}
          </p>
        </div>
      </div>

      {/* Final Recommendation */}
      <div className="mt-8 rounded-xl border border-sky-500/20 bg-sky-500/10 p-5">
        <div className="flex items-start gap-3">
          <ChevronRight className="mt-0.5 h-5 w-5 text-sky-400" />

          <div>
            <p className="font-medium text-sky-200">Final Recommendation</p>

            <p className="mt-2 leading-7 text-slate-300">
              {report.finalRecommendation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
