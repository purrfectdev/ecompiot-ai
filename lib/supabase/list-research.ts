import { createClient } from "./client";
import { ensureSupabaseUser } from "./ensure-user";

export type ResearchListItem = {
  id: string;
  project_id: string;
  keyword: string;
  target_market: string;
  platform: string | null;
  opportunity_score: number;
  competition_level: "low" | "medium" | "high";
  created_at: string;
};

export async function listProductResearchReports() {
  const supabase = createClient();
  const user = await ensureSupabaseUser();

  const { data, error } = await supabase
    .from("product_research_reports")
    .select(
      `
        id,
        project_id,
        keyword,
        target_market,
        platform,
        opportunity_score,
        competition_level,
        created_at
      `,
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as ResearchListItem[];
}
