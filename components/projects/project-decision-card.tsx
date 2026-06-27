import type { ProjectDecisionResult } from "@/lib/validation/project-decision";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  PackageCheck,
  TrendingUp,
} from "lucide-react";

function getDecisionStyle(decision: ProjectDecisionResult["decision"]) {
  switch (decision) {
    case "not_ready":
      return {
        icon: CircleDashed,
        badgeClass: "border border-slate-700 bg-slate-800 text-slate-300",
        iconClass: "bg-slate-800 text-slate-300",
      };

    case "needs_validation":
      return {
        icon: AlertTriangle,
        badgeClass: "border border-amber-500/30 bg-amber-500/10 text-amber-200",
        iconClass: "bg-amber-500/10 text-amber-300",
      };

    case "promising":
      return {
        icon: TrendingUp,
        badgeClass:
          "border border-indigo-500/30 bg-indigo-500/10 text-indigo-200",
        iconClass: "bg-indigo-500/10 text-indigo-300",
      };

    case "ready_to_source":
      return {
        icon: PackageCheck,
        badgeClass:
          "border border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
        iconClass: "bg-emerald-500/10 text-emerald-300",
      };

    case "avoid":
      return {
        icon: AlertTriangle,
        badgeClass: "border border-red-500/30 bg-red-500/10 text-red-200",
        iconClass: "bg-red-500/10 text-red-300",
      };
  }
}

export function ProjectDecisionCard({
  decision,
}: {
  decision: ProjectDecisionResult;
}) {
  const style = getDecisionStyle(decision.decision);
  const Icon = style.icon;

  return (
    <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconClass}`}
          >
            <Icon size={21} />
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-500">
              PROJECT DECISION
            </p>

            <h2 className="mt-2 text-xl font-semibold text-white">
              {decision.title}
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              {decision.description}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${style.badgeClass}`}
        >
          {decision.label}
        </span>
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <p className="text-sm font-semibold text-slate-200">
            Why this status
          </p>

          <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-400">
            {decision.reasons.map((reason) => (
              <li key={reason} className="flex gap-2">
                <CheckCircle2
                  size={16}
                  className="mt-1 shrink-0 text-slate-500"
                />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
          <p className="text-sm font-semibold text-slate-200">
            Recommended next actions
          </p>

          <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-400">
            {decision.nextActions.map((action) => (
              <li key={action} className="flex gap-2">
                <ArrowRight
                  size={16}
                  className="mt-1 shrink-0 text-indigo-300"
                />
                <span>{action}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
