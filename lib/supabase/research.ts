import type {
  ProductResearchAnalysis,
  ProductResearchInput,
} from "@/lib/ai/types";
import { createClient } from "./client";
import { ensureSupabaseUser } from "./ensure-user";

type SaveResearchInput = {
  input: ProductResearchInput;
  analysis: ProductResearchAnalysis;
  projectId?: string;
};

export async function saveProductResearch({
  input,
  analysis,
  projectId: existingProjectId,
}: SaveResearchInput) {
  const supabase = createClient();
  const user = await ensureSupabaseUser();

  let projectId = existingProjectId;

  if (projectId) {
    const { data: existingProject, error: existingProjectError } =
      await supabase
        .from("projects")
        .select("id")
        .eq("id", projectId)
        .eq("user_id", user.id)
        .single();

    if (existingProjectError || !existingProject) {
      throw new Error("The selected project is unavailable.");
    }
  } else {
    const normalizedKeyword = input.keyword.trim().toLowerCase();
    const normalizedMarket = input.targetMarket.trim().toLowerCase();

    const { data: existingProjects, error: existingProjectsError } =
      await supabase.from("projects").select("id, name").eq("user_id", user.id);

    if (existingProjectsError) {
      throw existingProjectsError;
    }

    const existingProject = (existingProjects ?? []).find(
      (project) =>
        project.name.trim().toLowerCase() ===
        `${normalizedKeyword} · ${normalizedMarket}`,
    );

    if (existingProject) {
      projectId = existingProject.id;
    } else {
      const projectName = `${input.keyword.trim()} · ${input.targetMarket.trim()}`;

      const { data: project, error: projectError } = await supabase
        .from("projects")
        .insert({
          user_id: user.id,
          name: projectName,
        })
        .select()
        .single();

      if (projectError) {
        throw projectError;
      }

      projectId = project.id;
    }
  }

  const { data: report, error: reportError } = await supabase
    .from("product_research_reports")
    .insert({
      project_id: projectId,
      user_id: user.id,

      keyword: input.keyword.trim(),
      target_market: input.targetMarket.trim(),
      platform: input.platform?.trim() || null,
      notes: input.notes?.trim() || null,

      opportunity_score: analysis.opportunity_score,
      competition_level: analysis.competition_level,
      analysis,

      ai_provider: "tencent-maas",
    })
    .select()
    .single();

  if (reportError) {
    throw reportError;
  }

  return {
    projectId,
    report,
  };
}
