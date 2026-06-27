import {
  CheckCircle2,
  CircleDashed,
  ClipboardList,
  Circle,
} from "lucide-react";
import Link from "next/link";
import type {
  CoverageItem,
  ResearchCoverage,
} from "@/lib/validation/research-coverage";

const statusConfig = {
  complete: {
    label: "Complete",
    icon: CheckCircle2,
    className: "text-emerald-300",
    badgeClassName: "border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
  },
  in_progress: {
    label: "In progress",
    icon: CircleDashed,
    className: "text-amber-300",
    badgeClassName: "border-amber-500/30 bg-amber-500/10 text-amber-200",
  },
  missing: {
    label: "Missing",
    icon: Circle,
    className: "text-slate-500",
    badgeClassName: "border-slate-700 bg-slate-800/70 text-slate-300",
  },
};

export function ResearchCoverageChecklist({
  coverage,
  projectId,
}: {
  coverage: ResearchCoverage;
  projectId: string;
}) {
  return (
    <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-indigo-300">
            <ClipboardList size={18} />
            <p className="text-sm font-semibold tracking-wide">
              RESEARCH COVERAGE
            </p>
          </div>

          <h2 className="mt-3 text-2xl font-semibold text-white">
            What evidence is still missing?
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            A product decision should not rely on one source. This checklist
            shows whether your research covers competition, demand, customer
            voice, product quality, and paid validation.
          </p>
        </div>

        <div className="flex gap-2">
          <CoverageBadge
            label={`${coverage.completeCount} complete`}
            className="border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
          />
          {coverage.inProgressCount > 0 ? (
            <CoverageBadge
              label={`${coverage.inProgressCount} in progress`}
              className="border-amber-500/30 bg-amber-500/10 text-amber-200"
            />
          ) : null}
        </div>
      </div>

      <div className="mt-7 grid gap-3">
        {coverage.items.map((item) => (
          <CoverageRow key={item.id} item={item} projectId={projectId} />
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-4">
        <p className="text-sm leading-6 text-indigo-100">
          {coverage.nextPriority}
        </p>
      </div>
    </section>
  );
}

function CoverageRow({
  item,
  projectId,
}: {
  item: CoverageItem;
  projectId: string;
}) {
  const config = statusConfig[item.status];
  const Icon = config.icon;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-3">
        <Icon className={`mt-0.5 shrink-0 ${config.className}`} size={19} />

        <div>
          <p className="text-sm font-medium text-slate-100">{item.label}</p>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            {item.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
        {item.recordCount > 0 ? (
          <span className="text-xs text-slate-500">
            {item.recordCount} record{item.recordCount === 1 ? "" : "s"}
          </span>
        ) : null}

        <CoverageBadge label={config.label} className={config.badgeClassName} />

        {item.status !== "complete" ? (
          <Link
            href={`/projects/${projectId}/validations?type=${item.id}&add=1`}
            className="inline-flex rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
          >
            Add validation
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function CoverageBadge({
  label,
  className,
}: {
  label: string;
  className: string;
}) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${className}`}
    >
      {label}
    </span>
  );
}
