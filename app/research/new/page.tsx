"use client";

import Link from "next/link";
import { ArrowLeft, Compass, Loader2, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { saveProductResearch } from "@/lib/supabase/research";
import { getProductResearchReport } from "@/lib/supabase/get-research";

const markets = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Other",
];

const platforms = [
  "Shopify",
  "Amazon",
  "TikTok Shop",
  "WooCommerce",
  "Independent store",
  "Not decided yet",
];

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

export default function NewResearchPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [projectId, setProjectId] = useState<string | null>(null);
  const [isPrefilling, setIsPrefilling] = useState(false);

  const [prefill, setPrefill] = useState({
    keyword: "",
    targetMarket: "",
    platform: "",
    notes: "",
  });

  useEffect(() => {
    queueMicrotask(async () => {
      const params = new URLSearchParams(window.location.search);
      const nextProjectId = params.get("projectId");
      const reportId = params.get("reportId");

      if (!nextProjectId) {
        return;
      }

      setProjectId(nextProjectId);

      if (!reportId) {
        return;
      }

      try {
        setIsPrefilling(true);

        const report = await getProductResearchReport(reportId);

        setPrefill({
          keyword: report.keyword,
          targetMarket: report.target_market,
          platform: report.platform ?? "",
          notes: report.notes ?? "",
        });
      } catch (error) {
        console.error("Unable to prefill research form:", error);
        setError("Unable to load the previous research input.");
      } finally {
        setIsPrefilling(false);
      }
    });
  }, []);
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    const payload = {
      keyword: String(formData.get("keyword") || "").trim(),
      targetMarket: String(formData.get("market") || "").trim(),
      platform: String(formData.get("platform") || "").trim(),
      notes: String(formData.get("notes") || "").trim(),
    };

    try {
      const response = await fetch("/api/product-research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        analysis?: ProductResearchAnalysis;
        error?: string;
        code?: string;
      };

      if (!response.ok || !data.analysis) {
        throw new Error(data.error || "Unable to generate research.");
      }

      const saved = await saveProductResearch({
        input: payload,
        analysis: data.analysis,
        projectId: projectId ?? undefined,
      });

      sessionStorage.setItem(
        "ecompilot-product-research",
        JSON.stringify({
          input: payload,
          analysis: data.analysis,
          createdAt: new Date().toISOString(),
          projectId: saved.projectId,
          reportId: saved.report.id,
        }),
      );

      window.location.href = `/research/report?id=${saved.report.id}`;
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-10 lg:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-slate-100"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <div className="mt-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500">
            <Compass size={24} />
          </div>

          <p className="mt-6 text-sm font-medium text-indigo-300">
            PRODUCT RESEARCH
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Find your next product opportunity
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Tell EcomPilot what you want to research. We will generate an AI
            preliminary assessment for demand, competition, customer pain
            points, and differentiation angles.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8"
        >
          <div className="grid gap-6">
            <Field
              label="Product keyword"
              hint="Use a clear product phrase, such as “portable blender”."
            >
              <input
                required
                name="keyword"
                placeholder="e.g. portable blender"
                value={prefill.keyword}
                onChange={(event) =>
                  setPrefill((current) => ({
                    ...current,
                    keyword: event.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-indigo-400"
              />
            </Field>

            <Field
              label="Target market"
              hint="Choose the first country or region you want to validate."
            >
              <select
                required
                name="market"
                value={prefill.targetMarket}
                onChange={(event) =>
                  setPrefill((current) => ({
                    ...current,
                    targetMarket: event.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none transition focus:border-indigo-400"
              >
                <option value="" disabled>
                  Select a market
                </option>
                {markets.map((market) => (
                  <option key={market} value={market}>
                    {market}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              label="Store platform"
              hint="Optional. This helps us tailor later recommendations."
            >
              <select
                name="platform"
                value={prefill.platform}
                onChange={(event) =>
                  setPrefill((current) => ({
                    ...current,
                    platform: event.target.value,
                  }))
                }
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none transition focus:border-indigo-400"
              >
                <option value="">Not selected</option>
                {platforms.map((platform) => (
                  <option key={platform} value={platform}>
                    {platform}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              label="Research notes"
              hint="Optional. Add target customers, price range, or constraints."
            >
              <textarea
                name="notes"
                rows={4}
                value={prefill.notes}
                onChange={(event) =>
                  setPrefill((current) => ({
                    ...current,
                    notes: event.target.value,
                  }))
                }
                placeholder="e.g. I want to target office workers and travelers. Price range: $25–$50."
                className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-indigo-400"
              />
            </Field>
          </div>

          <div className="mt-8 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-4">
            <div className="flex gap-3">
              <Sparkles className="mt-0.5 shrink-0 text-indigo-300" size={18} />
              <p className="text-sm leading-6 text-indigo-100">
                This is an AI preliminary assessment. Validate findings with
                real marketplace, advertising, and supplier data before making
                purchasing decisions.
              </p>
            </div>
          </div>

          {error ? (
            <p className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </p>
          ) : null}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-slate-500">
              Your research report will be saved to this workspace later.
            </p>

            <button
              type="submit"
              disabled={isSubmitting || isPrefilling}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-500 px-5 py-3 text-sm font-semibold transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isPrefilling ? (
                <>
                  <Loader2 className="animate-spin" size={17} />
                  Loading previous research...
                </>
              ) : isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={17} />
                  Generating analysis...
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  Generate research report
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <span className="mt-1 block text-xs text-slate-500">{hint}</span>
      <div className="mt-3">{children}</div>
    </label>
  );
}
