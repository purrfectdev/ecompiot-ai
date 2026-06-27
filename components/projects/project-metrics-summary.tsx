import {
  BarChart3,
  Boxes,
  DollarSign,
  Megaphone,
  Star,
  TrendingUp,
} from "lucide-react";
import type { ProjectMetricsSummary } from "@/lib/validation/project-metrics";

function formatRange(
  range: { min: number; max: number } | null,
  prefix = "",
  suffix = "",
) {
  if (!range) {
    return "No data yet";
  }

  if (range.min === range.max) {
    return `${prefix}${range.min.toFixed(2)}${suffix}`;
  }

  return `${prefix}${range.min.toFixed(2)}–${prefix}${range.max.toFixed(2)}${suffix}`;
}

function formatNumber(value: number | null, digits = 2) {
  if (value === null) {
    return "No data yet";
  }

  return value.toLocaleString(undefined, {
    maximumFractionDigits: digits,
  });
}

export function ProjectMetricsSummary({
  summary,
}: {
  summary: ProjectMetricsSummary;
}) {
  const hasAnyData =
    summary.competitorPriceRange ||
    summary.competitorAverageRating !== null ||
    summary.competitorReviewCountTotal !== null ||
    summary.adTests.count > 0 ||
    summary.googleTrends.count > 0 ||
    summary.suppliers.count > 0;

  if (!hasAnyData) {
    return null;
  }

  return (
    <section className="mt-8">
      <div>
        <p className="text-sm font-medium text-indigo-300">METRICS SNAPSHOT</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
          Evidence metrics at a glance
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Aggregated from your saved validation records. Treat these as
          directional evidence, not final market truth.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          icon={<DollarSign size={19} />}
          label="Competitor price range"
          value={formatRange(summary.competitorPriceRange, "$")}
          detail="Amazon and Shopify competitor records"
        />

        <MetricCard
          icon={<Star size={19} />}
          label="Average competitor rating"
          value={
            summary.competitorAverageRating === null
              ? "No data yet"
              : `${summary.competitorAverageRating.toFixed(1)} / 5`
          }
          detail={
            summary.competitorReviewCountTotal === null
              ? "Add ratings and review counts"
              : `${formatNumber(
                  summary.competitorReviewCountTotal,
                  0,
                )} total reviews observed`
          }
        />

        <MetricCard
          icon={<Megaphone size={19} />}
          label="Ad test performance"
          value={
            summary.adTests.count === 0
              ? "No ad tests yet"
              : `${summary.adTests.count} test${
                  summary.adTests.count === 1 ? "" : "s"
                }`
          }
          detail={
            summary.adTests.averageCtr === null
              ? "Add CTR, CPC, and CPA metrics"
              : `CTR ${summary.adTests.averageCtr.toFixed(
                  2,
                )}% · CPC $${formatNumber(
                  summary.adTests.averageCpc,
                  2,
                )} · CPA $${formatNumber(summary.adTests.averageCpa, 2)}`
          }
        />

        <MetricCard
          icon={<TrendingUp size={19} />}
          label="Google Trends"
          value={
            summary.googleTrends.count === 0
              ? "No trend checks yet"
              : `${summary.googleTrends.count} trend check${
                  summary.googleTrends.count === 1 ? "" : "s"
                }`
          }
          detail={
            summary.googleTrends.directions.length > 0
              ? summary.googleTrends.directions.join(" · ")
              : "Add a trend direction"
          }
        />

        <MetricCard
          icon={<Boxes size={19} />}
          label="Supplier MOQ"
          value={formatRange(summary.suppliers.moqRange)}
          detail={
            summary.suppliers.count === 0
              ? "No supplier samples yet"
              : `Unit price ${formatRange(
                  summary.suppliers.unitPriceRange,
                  "$",
                )}`
          }
        />

        <MetricCard
          icon={<BarChart3 size={19} />}
          label="Supplier lead time"
          value={
            summary.suppliers.leadTimes.length > 0
              ? summary.suppliers.leadTimes.join(" · ")
              : "No data yet"
          }
          detail={
            summary.suppliers.count === 0
              ? "Add supplier samples"
              : `${summary.suppliers.count} supplier record${
                  summary.suppliers.count === 1 ? "" : "s"
                }`
          }
        />
      </div>
    </section>
  );
}

function MetricCard({
  icon,
  label,
  value,
  detail,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex items-center gap-2 text-indigo-300">
        {icon}
        <p className="text-sm font-medium">{label}</p>
      </div>

      <p className="mt-5 text-2xl font-semibold tracking-tight text-white">
        {value}
      </p>

      <p className="mt-2 text-sm leading-6 text-slate-400">{detail}</p>
    </article>
  );
}
