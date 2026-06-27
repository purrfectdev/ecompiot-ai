"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Compass,
  Lightbulb,
  Search,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { getProductResearchReport } from "@/lib/supabase/get-research";

type ProductResearchAnalysis = {
  opportunity_score: number;
  competition_level: "low" | "medium" | "high";
  summary: string;
  target_customers: string[];
  demand_signals: string[];
  pain_points: string[];
  selling_angles: string[];
  risks: string[];
  validation_steps: string[];
};

type StoredResearch = {
  input: {
    keyword: string;
    targetMarket: string;
    platform?: string;
    notes?: string;
  };
  analysis: ProductResearchAnalysis;
  createdAt: string;
  projectId?: string;
  reportId?: string;
};

export default function ResearchReportPage() {
  const [research, setResearch] = useState<StoredResearch | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    queueMicrotask(async () => {
      const params = new URLSearchParams(window.location.search);
      const reportId = params.get("id");

      try {
        if (reportId) {
          const report = await getProductResearchReport(reportId);

          setResearch({
            input: {
              keyword: report.keyword,
              targetMarket: report.target_market,
              platform: report.platform || "",
              notes: report.notes || "",
            },
            analysis: report.analysis,
            createdAt: report.created_at,
            projectId: report.project_id,
            reportId: report.id,
          });

          setIsReady(true);
          return;
        }

        const raw = sessionStorage.getItem("ecompilot-product-research");

        if (raw) {
          setResearch(JSON.parse(raw) as StoredResearch);
        }
      } catch (error) {
        console.error("Unable to load saved research report:", error);
      } finally {
        setIsReady(true);
      }
    });
  }, []);

  if (!isReady) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
            <Sparkles className="animate-pulse" size={22} />
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Loading research report...
          </p>
        </div>
      </main>
    );
  }

  if (!research) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-300">
            <Search size={25} />
          </div>

          <h1 className="mt-6 text-2xl font-semibold">
            No research report found
          </h1>

          <p className="mt-3 leading-7 text-slate-400">
            Start a new product research to generate your first report.
          </p>

          <Link
            href="/research/new"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-semibold transition hover:bg-indigo-400"
          >
            <Sparkles size={17} />
            Start product research
          </Link>
        </div>
      </main>
    );
  }

  const { input, analysis } = research;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-slate-100"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <header className="mt-10 flex flex-col gap-6 border-b border-slate-800 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500">
              <Compass size={24} />
            </div>

            <p className="mt-6 text-sm font-medium text-indigo-300">
              PRODUCT OPPORTUNITY REPORT
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {input.keyword}
            </h1>

            <p className="mt-3 text-slate-400">
              {input.targetMarket}
              {input.platform ? ` · ${input.platform}` : ""}
            </p>
          </div>

          <Link
            href="/research/new"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
          >
            <Sparkles size={17} />
            New research
          </Link>
        </header>

        <section className="mt-8 grid gap-5 lg:grid-cols-[0.8fr_1.7fr]">
          <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-6">
            <p className="text-sm font-medium text-indigo-200">
              Opportunity score
            </p>

            <div className="mt-5 flex items-end gap-2">
              <p className="text-6xl font-semibold tracking-tight">
                {analysis.opportunity_score}
              </p>
              <p className="mb-2 text-lg text-indigo-200">/ 10</p>
            </div>

            <p className="mt-5 text-sm leading-6 text-indigo-100">
              AI preliminary assessment based on general market reasoning.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                Competition: {analysis.competition_level}
              </span>
              <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-200">
                Validate before purchasing
              </span>
            </div>

            <h2 className="mt-5 text-xl font-semibold">Executive summary</h2>
            <p className="mt-3 leading-7 text-slate-300">{analysis.summary}</p>
          </div>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <ReportCard
            title="Target customers"
            icon={<Users size={20} />}
            items={analysis.target_customers}
          />
          <ReportCard
            title="Demand signals"
            icon={<Search size={20} />}
            items={analysis.demand_signals}
          />
          <ReportCard
            title="Customer pain points"
            icon={<AlertTriangle size={20} />}
            items={analysis.pain_points}
          />
          <ReportCard
            title="Selling angles"
            icon={<Lightbulb size={20} />}
            items={analysis.selling_angles}
          />
          <ReportCard
            title="Risks to investigate"
            icon={<ShieldAlert size={20} />}
            items={analysis.risks}
          />
          <ReportCard
            title="Validation steps"
            icon={<CheckCircle2 size={20} />}
            items={analysis.validation_steps}
          />
        </section>

        <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="flex gap-3">
            <Sparkles className="mt-0.5 shrink-0 text-indigo-300" size={19} />
            <div>
              <h2 className="font-semibold">Important limitation</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                This report is an AI preliminary assessment, not live
                marketplace intelligence. Before sourcing inventory, validate
                demand, competition, reviews, pricing, logistics, and supplier
                quality using real marketplace and supplier data.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function ReportCard({
  title,
  icon,
  items,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
}) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex items-center gap-3 text-indigo-300">
        {icon}
        <h2 className="font-semibold text-slate-100">{title}</h2>
      </div>

      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-sm leading-6 text-slate-300"
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
