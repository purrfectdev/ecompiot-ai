import type { ProductResearchAnalysis } from "@/lib/ai/types";
import { createClient } from "./client";
import { ensureSupabaseUser } from "./ensure-user";

type ProductResearchReportRow = {
  id: string;
  project_id: string;
  user_id: string;
  keyword: string;
  target_market: string;
  platform: string | null;
  notes: string | null;
  opportunity_score: number;
  competition_level: "low" | "medium" | "high";
  analysis: ProductResearchAnalysis;
  ai_provider: string;
  created_at: string;
};

export async function getProductResearchReport(reportId: string) {
  const supabase = createClient();
  const user = await ensureSupabaseUser();

  const { data, error } = await supabase
    .from("product_research_reports")
    .select("*")
    .eq("id", reportId)
    .eq("user_id", user.id)
    .single();

  if (error) {
    throw error;
  }

  return data as ProductResearchReportRow;
}
