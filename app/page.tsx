"use client";

import {
  BarChart3,
  Bot,
  Compass,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  Sparkles,
  Store,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  listProductResearchReports,
  type ResearchListItem,
} from "@/lib/supabase/list-research";

// const recentProjects = [
//   {
//     name: "Portable Blender Research",
//     market: "United States",
//     status: "Research ready",
//     updated: "Just now",
//   },
//   {
//     name: "Travel Neck Pillow",
//     market: "United Kingdom",
//     status: "Draft",
//     updated: "2 days ago",
//   },
//   {
//     name: "Pet Grooming Tool",
//     market: "Germany",
//     status: "Research ready",
//     updated: "5 days ago",
//   },
// ];

const stats = [
  {
    label: "Active Projects",
    value: "3",
    icon: Store,
  },
  {
    label: "Research Reports",
    value: "12",
    icon: Search,
  },
  {
    label: "Marketing Assets",
    value: "28",
    icon: Sparkles,
  },
  {
    label: "Support Questions",
    value: "146",
    icon: Bot,
  },
];

export default function Home() {
  const [reports, setReports] = useState<ResearchListItem[]>([]);
  const [isLoadingReports, setIsLoadingReports] = useState(true);
  const [reportsError, setReportsError] = useState<string | null>(null);

  useEffect(() => {
    queueMicrotask(async () => {
      try {
        const data = await listProductResearchReports();
        setReports(data);
      } catch (error) {
        console.error("Unable to load research reports:", error);
        setReportsError("Unable to load saved research reports.");
      } finally {
        setIsLoadingReports(false);
      }
    });
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 border-r border-slate-800 bg-slate-900/70 p-5 lg:block">
          <div className="flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500">
              <Compass size={21} />
            </div>
            <div>
              <p className="font-semibold tracking-tight">EcomPilot AI</p>
              <p className="text-xs text-slate-400">Commerce intelligence</p>
            </div>
          </div>

          <nav className="mt-10 space-y-2">
            <SidebarItem
              icon={<LayoutDashboard size={18} />}
              label="Dashboard"
              active
            />
            <SidebarItem icon={<Store size={18} />} label="Projects" />
            <SidebarItem icon={<Search size={18} />} label="Product Research" />
            <SidebarItem icon={<BarChart3 size={18} />} label="Store Health" />
            <SidebarItem icon={<Bot size={18} />} label="AI Support" />
          </nav>

          <div className="mt-auto pt-16">
            <SidebarItem icon={<Settings size={18} />} label="Settings" />
          </div>
        </aside>

        <section className="flex-1">
          <header className="flex items-center justify-between border-b border-slate-800 px-6 py-5 lg:px-10">
            <div>
              <p className="text-sm text-slate-400">Welcome back</p>
              <h1 className="text-2xl font-semibold tracking-tight">
                Your commerce workspace
              </h1>
            </div>

            <Link
              href="/research/new"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium transition hover:bg-indigo-400"
            >
              <Plus size={17} />
              New research
            </Link>
          </header>

          <div className="mx-auto max-w-7xl space-y-8 p-6 lg:p-10">
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-400">{stat.label}</p>
                      <div className="rounded-lg bg-slate-800 p-2 text-indigo-300">
                        <Icon size={18} />
                      </div>
                    </div>
                    <p className="mt-5 text-3xl font-semibold">{stat.value}</p>
                  </div>
                );
              })}
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-indigo-300">
                    Research history
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-white">
                    Your saved product research
                  </h2>
                </div>

                <Link
                  href="/research/new"
                  className="rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
                >
                  New research
                </Link>
              </div>

              {isLoadingReports ? (
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 text-sm text-slate-400">
                  Loading saved research…
                </div>
              ) : reportsError ? (
                <div className="rounded-xl border border-rose-900/60 bg-rose-950/30 p-5 text-sm text-rose-200">
                  {reportsError}
                </div>
              ) : reports.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-8 text-center">
                  <p className="text-base font-medium text-slate-200">
                    No saved research yet
                  </p>
                  <p className="mt-2 text-sm text-slate-400">
                    Generate your first product opportunity report to start
                    building your research library.
                  </p>

                  <Link
                    href="/research/new"
                    className="mt-5 inline-flex rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
                  >
                    Start product research
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {reports.map((report) => (
                    <Link
                      key={report.id}
                      href={`/projects/${report.project_id}`}
                      className="block rounded-xl border border-slate-800 bg-slate-950/50 p-4 transition hover:border-indigo-500/60 hover:bg-slate-950"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-semibold text-white">
                              {report.keyword}
                            </h3>
                            <span className="rounded-full border border-slate-700 px-2 py-0.5 text-xs text-slate-300">
                              {report.target_market}
                            </span>

                            {report.platform ? (
                              <span className="rounded-full border border-slate-700 px-2 py-0.5 text-xs text-slate-400">
                                {report.platform}
                              </span>
                            ) : null}
                          </div>

                          <p className="mt-2 text-sm text-slate-400">
                            Saved{" "}
                            {new Date(report.created_at).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-xs text-slate-500">
                              Opportunity score
                            </p>
                            <p className="text-lg font-semibold text-white">
                              {report.opportunity_score}/10
                            </p>
                          </div>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              report.competition_level === "low"
                                ? "bg-emerald-500/15 text-emerald-300"
                                : report.competition_level === "medium"
                                  ? "bg-amber-500/15 text-amber-300"
                                  : "bg-rose-500/15 text-rose-300"
                            }`}
                          >
                            {report.competition_level} competition
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

function SidebarItem({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
        active
          ? "bg-indigo-500/15 text-indigo-200"
          : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
