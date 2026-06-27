"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { compareProductResearchReports } from "@/lib/supabase/compare-research";
import type { ProductResearchAnalysis } from "@/lib/ai/types";

type ComparePageProps = {
  params: Promise<{
    projectId: string;
  }>;
};

type CompareData = {
  baseReport: {
    id: string;
    keyword: string;
    target_market: string;
    platform: string | null;
    notes: string | null;
    opportunity_score: number;
    competition_level: "low" | "medium" | "high";
    analysis: ProductResearchAnalysis;
    created_at: string;
  };
  currentReport: {
    id: string;
    keyword: string;
    target_market: string;
    platform: string | null;
    notes: string | null;
    opportunity_score: number;
    competition_level: "low" | "medium" | "high";
    analysis: ProductResearchAnalysis;
    created_at: string;
  };
};

function competitionClasses(level: "low" | "medium" | "high") {
  if (level === "low") {
    return "bg-emerald-500/15 text-emerald-300";
  }

  if (level === "medium") {
    return "bg-amber-500/15 text-amber-300";
  }

  return "bg-rose-500/15 text-rose-300";
}

function CompareList({
  title,
  baseItems,
  currentItems,
}: {
  title: string;
  baseItems: string[];
  currentItems: string[];
}) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <h2 className="text-base font-semibold text-white">{title}</h2>

      <div className="mt-4 grid gap-5 lg:grid-cols-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Earlier version
          </p>
          <ul className="mt-3 space-y-2">
            {baseItems.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-slate-800 bg-slate-950/50 px-3 py-2 text-sm leading-6 text-slate-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-indigo-300">
            Newer version
          </p>
          <ul className="mt-3 space-y-2">
            {currentItems.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-indigo-500/20 bg-indigo-500/5 px-3 py-2 text-sm leading-6 text-slate-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function CompareResearchPage({ params }: ComparePageProps) {
  const [projectId, setProjectId] = useState("");
  const [comparison, setComparison] = useState<CompareData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(async () => {
      const searchParams = new URLSearchParams(window.location.search);
      const baseReportId = searchParams.get("base");
      const currentReportId = searchParams.get("current");

      try {
        const resolvedParams = await params;
        setProjectId(resolvedParams.projectId);

        if (!baseReportId || !currentReportId) {
          throw new Error("Choose two research versions to compare.");
        }

        const data = await compareProductResearchReports(
          baseReportId,
          currentReportId,
        );

        setComparison(data);
      } catch (error) {
        console.error("Unable to compare research reports:", error);

        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Unable to compare research versions.",
        );
      } finally {
        setIsLoading(false);
      }
    });
  }, [params]);

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <p className="text-sm text-slate-400">Loading comparison…</p>
      </main>
    );
  }

  if (errorMessage || !comparison) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
          <p className="text-lg font-semibold text-white">
            Comparison unavailable
          </p>

          <p className="mt-2 text-sm text-slate-400">
            {errorMessage ?? "Unable to load this comparison."}
          </p>

          <Link
            href={projectId ? `/projects/${projectId}` : "/"}
            className="mt-6 inline-flex rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            Back to project
          </Link>
        </div>
      </main>
    );
  }

  const { baseReport, currentReport } = comparison;
  const scoreDifference =
    currentReport.opportunity_score - baseReport.opportunity_score;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
        <Link
          href={`/projects/${projectId}`}
          className="inline-flex text-sm text-slate-400 transition hover:text-slate-100"
        >
          ← Back to project
        </Link>

        <div className="mt-8">
          <p className="text-sm font-medium text-indigo-300">
            VERSION COMPARISON
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            Compare product research versions
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
            Review how your product positioning, opportunity assumptions, and
            validation priorities changed between two research versions.
          </p>
        </div>

        <section className="mt-8 grid gap-5 lg:grid-cols-2">
          {[baseReport, currentReport].map((report, index) => (
            <div
              key={report.id}
              className={`rounded-2xl border p-6 ${
                index === 0
                  ? "border-slate-800 bg-slate-900/60"
                  : "border-indigo-500/30 bg-indigo-500/10"
              }`}
            >
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {index === 0 ? "Earlier version" : "Newer version"}
              </p>

              <h2 className="mt-3 text-xl font-semibold text-white">
                {report.keyword}
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                {report.target_market}
                {report.platform ? ` · ${report.platform}` : ""}
              </p>

              <div className="mt-5 flex items-center gap-3">
                <div>
                  <p className="text-xs text-slate-500">Opportunity score</p>
                  <p className="text-3xl font-semibold text-white">
                    {report.opportunity_score}/10
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${competitionClasses(
                    report.competition_level,
                  )}`}
                >
                  {report.competition_level} competition
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-300">
                {report.analysis.summary}
              </p>

              {report.notes ? (
                <div className="mt-5 rounded-xl border border-slate-700/70 bg-slate-950/40 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    Research notes
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {report.notes}
                  </p>
                </div>
              ) : null}
            </div>
          ))}
        </section>

        <section className="mt-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <p className="text-sm font-medium text-slate-300">
            Opportunity score change
          </p>

          <p className="mt-2 text-3xl font-semibold text-white">
            {scoreDifference > 0 ? "+" : ""}
            {scoreDifference}
          </p>

          <p className="mt-2 text-sm text-slate-400">
            {scoreDifference > 0
              ? "The newer research produced a higher preliminary opportunity score."
              : scoreDifference < 0
                ? "The newer research produced a lower preliminary opportunity score."
                : "Both versions produced the same preliminary opportunity score."}
          </p>
        </section>

        <div className="mt-5 grid gap-5">
          <CompareList
            title="Target customers"
            baseItems={baseReport.analysis.target_customers}
            currentItems={currentReport.analysis.target_customers}
          />

          <CompareList
            title="Demand signals"
            baseItems={baseReport.analysis.demand_signals}
            currentItems={currentReport.analysis.demand_signals}
          />

          <CompareList
            title="Customer pain points"
            baseItems={baseReport.analysis.pain_points}
            currentItems={currentReport.analysis.pain_points}
          />

          <CompareList
            title="Selling angles"
            baseItems={baseReport.analysis.selling_angles}
            currentItems={currentReport.analysis.selling_angles}
          />

          <CompareList
            title="Risks to investigate"
            baseItems={baseReport.analysis.risks}
            currentItems={currentReport.analysis.risks}
          />

          <CompareList
            title="Validation steps"
            baseItems={baseReport.analysis.validation_steps}
            currentItems={currentReport.analysis.validation_steps}
          />
        </div>
      </div>
    </main>
  );
}
