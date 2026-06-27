import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";
import type { EvidenceSummary as EvidenceSummaryType } from "@/lib/validation/evidence-summary";

const strengthConfig = {
  weak: {
    label: "Weak evidence",
    className: "border-amber-500/30 bg-amber-500/10 text-amber-200",
  },
  moderate: {
    label: "Moderate evidence",
    className: "border-blue-500/30 bg-blue-500/10 text-blue-200",
  },
  strong: {
    label: "Strong evidence",
    className: "border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
  },
};

export function EvidenceSummary({ summary }: { summary: EvidenceSummaryType }) {
  const strength = strengthConfig[summary.evidenceStrength];

  return (
    <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-indigo-300">
            <ClipboardCheck size={18} />
            <p className="text-sm font-semibold tracking-wide">
              EVIDENCE SUMMARY
            </p>
          </div>

          <h2 className="mt-3 text-2xl font-semibold text-white">
            What your validation evidence says
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            This summary is generated from the validation records in this
            project. It is rule-based, so every conclusion should be traceable
            back to evidence you collected.
          </p>
        </div>

        <span
          className={`inline-flex w-fit rounded-full border px-3 py-1 text-xs font-semibold ${strength.className}`}
        >
          {strength.label}
        </span>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Total records" value={summary.totalValidations} />
        <Metric label="Validated" value={summary.validatedCount} />
        <Metric label="In progress" value={summary.inProgressCount} />
        <Metric label="Rejected" value={summary.rejectedCount} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <SummaryList
          icon={<AlertTriangle size={18} />}
          title="Most repeated pain points"
          emptyText="No pain points recorded yet."
          items={summary.topPainPoints.map((item) => ({
            label: item.label,
            meta: `${item.count} record${item.count === 1 ? "" : "s"}`,
          }))}
          tone="amber"
        />

        <SummaryList
          icon={<Lightbulb size={18} />}
          title="Most repeated selling angles"
          emptyText="No selling angles recorded yet."
          items={summary.topSellingAngles.map((item) => ({
            label: item.label,
            meta: `${item.count} record${item.count === 1 ? "" : "s"}`,
          }))}
          tone="indigo"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <SummaryList
          icon={<ShieldAlert size={18} />}
          title="Risk signals"
          emptyText="No major risk signals detected yet."
          items={summary.riskSignals.map((item) => ({
            label: item,
          }))}
          tone="red"
        />

        <SummaryList
          icon={<CheckCircle2 size={18} />}
          title="Recommended next steps"
          emptyText="You have enough evidence to move to supplier validation."
          items={summary.nextSteps.map((item) => ({
            label: item,
          }))}
          tone="emerald"
        />
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}

function SummaryList({
  icon,
  title,
  emptyText,
  items,
  tone,
}: {
  icon: React.ReactNode;
  title: string;
  emptyText: string;
  items: Array<{
    label: string;
    meta?: string;
  }>;
  tone: "amber" | "indigo" | "red" | "emerald";
}) {
  const toneClasses = {
    amber: "text-amber-300",
    indigo: "text-indigo-300",
    red: "text-red-300",
    emerald: "text-emerald-300",
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-5">
      <div className={`flex items-center gap-2 ${toneClasses[tone]}`}>
        {icon}
        <h3 className="text-sm font-semibold">{title}</h3>
      </div>

      {items.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-slate-500">{emptyText}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li
              key={`${title}-${item.label}`}
              className="flex items-start justify-between gap-4 text-sm"
            >
              <span className="leading-6 text-slate-300">{item.label}</span>

              {item.meta ? (
                <span className="shrink-0 rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-400">
                  {item.meta}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
