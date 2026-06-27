import type { ProductBrief } from "@/lib/validation/product-brief";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  DollarSign,
  Package,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

function formatMoney(value: number | null) {
  if (value === null) {
    return "—";
  }

  return `$${value.toFixed(2)}`;
}

function formatRange(
  range: {
    min: number;
    max: number;
  } | null,
) {
  if (!range) {
    return "Not collected yet";
  }

  if (range.min === range.max) {
    return formatMoney(range.min);
  }

  return `${formatMoney(range.min)} – ${formatMoney(range.max)}`;
}

function ListCard({
  title,
  icon,
  items,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-5">
      <div className="flex items-center gap-2 text-slate-200">
        {icon}
        <h3 className="text-sm font-semibold">{title}</h3>
      </div>

      {items.length > 0 ? (
        <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-400">
          {items.map((item) => (
            <li key={item} className="flex gap-2">
              <CheckCircle2
                size={16}
                className="mt-1 shrink-0 text-slate-500"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-slate-500">No data collected yet.</p>
      )}
    </div>
  );
}

export function ProductBriefCard({ brief }: { brief: ProductBrief }) {
  return (
    <section className="mt-10 rounded-2xl border border-indigo-500/30 bg-slate-900 p-6 sm:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-indigo-300">
            PRODUCT BRIEF
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-white">
            {brief.productName}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            {brief.market}
            {brief.platform ? ` · ${brief.platform}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-100">
            {brief.decisionLabel}
          </span>

          <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
            Opportunity {brief.opportunityScore}/10
          </span>

          <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-semibold capitalize text-slate-300">
            Competition {brief.competitionLevel}
          </span>
        </div>
      </div>

      <div className="mt-7 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-5">
        <div className="flex gap-3">
          <TrendingUp size={20} className="mt-0.5 shrink-0 text-indigo-300" />

          <div>
            <p className="text-sm font-semibold text-indigo-100">
              {brief.decisionTitle}
            </p>

            <p className="mt-2 text-sm leading-6 text-indigo-100/75">
              {brief.decisionDescription}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Competitor price"
          value={formatRange(brief.competitorPriceRange)}
          icon={<DollarSign size={18} />}
        />

        <MetricCard
          label="Supplier unit cost"
          value={formatRange(brief.supplierUnitPriceRange)}
          icon={<Package size={18} />}
        />

        <MetricCard
          label="Supplier MOQ"
          value={
            brief.supplierMoqRange
              ? `${brief.supplierMoqRange.min} – ${brief.supplierMoqRange.max}`
              : "Not collected yet"
          }
          icon={<ClipboardList size={18} />}
        />

        <MetricCard
          label="Validated evidence"
          value={`${brief.evidenceCount} records`}
          icon={<BarChart3 size={18} />}
        />
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-2">
        <ListCard
          title="Target customers"
          icon={<Users size={18} className="text-indigo-300" />}
          items={brief.targetCustomers}
        />

        <ListCard
          title="Strongest pain points"
          icon={<AlertTriangle size={18} className="text-amber-300" />}
          items={brief.strongestPainPoints}
        />

        <ListCard
          title="Selling angles to test"
          icon={<Target size={18} className="text-emerald-300" />}
          items={brief.strongestSellingAngles}
        />

        <ListCard
          title="Key risks"
          icon={<AlertTriangle size={18} className="text-red-300" />}
          items={brief.keyRisks}
        />
      </div>

      <div className="mt-7 rounded-xl border border-slate-800 bg-slate-950/50 p-5">
        <p className="text-sm font-semibold text-slate-200">
          Recommended next actions
        </p>

        {brief.nextActions.length > 0 ? (
          <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-400">
            {brief.nextActions.map((action) => (
              <li key={action} className="flex gap-2">
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-indigo-300"
                />
                <span>{action}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-slate-500">
            No additional actions are required right now.
          </p>
        )}
      </div>
    </section>
  );
}

function MetricCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
      <div className="flex items-center gap-2 text-slate-500">
        {icon}
        <p className="text-xs font-medium">{label}</p>
      </div>

      <p className="mt-3 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}
