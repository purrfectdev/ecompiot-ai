import Link from "next/link";
import { ArrowLeft, Loader2, Sparkles } from "lucide-react";

export default function DemoResearchPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-300">
          <Sparkles size={25} />
        </div>

        <h1 className="mt-6 text-2xl font-semibold">
          Preparing your product research
        </h1>

        <p className="mt-3 leading-7 text-slate-400">
          In the next task, this page will call the AI API and show a real
          structured market opportunity report.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3 text-sm text-indigo-300">
          <Loader2 className="animate-spin" size={18} />
          AI analysis module coming next
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-slate-100"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}
