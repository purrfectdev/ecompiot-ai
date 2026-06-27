import { createClient } from "./client";
import { ensureSupabaseUser } from "./ensure-user";
import type { ResearchListItem } from "./list-research";

export type ProjectDetail = {
  id: string;
  name: string;
  created_at: string;
  reports: ResearchListItem[];
};

export async function getProjectDetail(projectId: string) {
  const supabase = createClient();
  const user = await ensureSupabaseUser();

  const { data: project, error: projectError } = await supabase
    .from("projects")
    .select("id, name, created_at")
    .eq("id", projectId)
    .eq("user_id", user.id)
    .single();

  if (projectError) {
    throw projectError;
  }

  const { data: reports, error: reportsError } = await supabase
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
    .eq("project_id", projectId)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (reportsError) {
    throw reportsError;
  }

  return {
    ...project,
    reports: (reports ?? []) as ResearchListItem[],
  } as ProjectDetail;
}
