/**
 * Step 10 - Export Actions Bar
 *
 * Module footer toolbar.
 *
 * This component is intentionally different from the analysis cards.
 * It provides actions for the completed Product Intelligence report.
 */

import { Clipboard, Download, FileDown, FileText, Link2 } from "lucide-react";

import type { ProjectExport } from "@/lib/export/export-report";
import { downloadProjectJson } from "@/lib/utils/download";

import { buildExecutiveSummary } from "@/lib/export/export-summary";
import { copyText } from "@/lib/utils/clipboard";

type Props = {
  report: ProjectExport;
};

export function ExportActionsBar({ report }: Props) {
  // Step10.3 使用

  return (
    <section className="mt-12 border-t border-slate-700 pt-8">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <div className="inline-flex items-center gap-2">
            <FileDown className="h-5 w-5 text-sky-400" />

            <h2 className="text-lg font-semibold text-white">
              Save Your Report
            </h2>
          </div>

          <p className="mt-2 text-sm text-slate-400">
            Export or share the completed Product Intelligence report.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => downloadProjectJson(report)}
            className="inline-flex items-center gap-2 rounded-lg border border-sky-500 bg-sky-500/10 px-5 py-3 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20"
          >
            <Download className="h-4 w-4" />
            Export JSON
          </button>

          <button
            type="button"
            onClick={async () => {
              const summary = buildExecutiveSummary(report);

              await copyText(summary);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800/60 px-5 py-3 text-sm font-medium text-white transition hover:border-slate-500 hover:bg-slate-800"
          >
            <Clipboard className="h-4 w-4" />
            Copy Summary
          </button>
        </div>

        <div className="mt-10">
          <div className="mb-4 flex items-center justify-center">
            <div className="h-px flex-1 bg-slate-700" />

            <span className="mx-4 text-xs uppercase tracking-wider text-slate-500">
              Coming Soon
            </span>

            <div className="h-px flex-1 bg-slate-700" />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <div className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-2 text-sm text-slate-500">
              <FileText className="h-4 w-4" />
              PDF
            </div>

            <div className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-2 text-sm text-slate-500">
              <FileText className="h-4 w-4" />
              Markdown
            </div>

            <div className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/40 px-4 py-2 text-sm text-slate-500">
              <Link2 className="h-4 w-4" />
              Share Link
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
