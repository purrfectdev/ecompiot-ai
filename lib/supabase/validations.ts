// lib/supabase/validations.ts
import { createClient } from "./client";
import { ensureSupabaseUser } from "./ensure-user";

import type {
  ProductValidation,
  ValidationStatus,
  ValidationType,
} from "./validation-types";

type CreateValidationInput = {
  projectId: string;
  reportId?: string | null;

  validationType: ValidationType;
  title: string;
  status?: ValidationStatus;

  sourceName?: string;
  sourceUrl?: string;

  price?: number | null;
  rating?: number | null;
  reviewCount?: number | null;

  findings?: string;
  painPoints?: string[];
  sellingAngles?: string[];
  metrics?: Record<string, string>;
};

type UpdateValidationInput = Partial<
  Omit<CreateValidationInput, "projectId" | "reportId">
>;

export async function getProjectValidations(projectId: string) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("product_validations")
    .select("*")
    .eq("project_id", projectId)
    .order("updated_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as ProductValidation[];
}

export async function createProductValidation(input: CreateValidationInput) {
  const supabase = createClient();

  const user = await ensureSupabaseUser();

  const { data, error } = await supabase
    .from("product_validations")
    .insert({
      user_id: user.id,

      project_id: input.projectId,
      report_id: input.reportId ?? null,

      validation_type: input.validationType,
      title: input.title,
      status: input.status ?? "not_started",

      source_name: input.sourceName || null,
      source_url: input.sourceUrl || null,

      price: input.price ?? null,
      rating: input.rating ?? null,
      review_count: input.reviewCount ?? null,

      findings: input.findings || null,
      pain_points: input.painPoints ?? [],
      selling_angles: input.sellingAngles ?? [],
      metrics: input.metrics,
    })
    .select()
    .single();

  if (error) {
    console.error("Supabase create validation error:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });

    throw new Error(
      `${error.message} ${error.details ?? ""} ${error.hint ?? ""}`.trim(),
    );
  }

  return data as ProductValidation;
}

export async function updateProductValidation(
  validationId: string,
  input: UpdateValidationInput,
) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("product_validations")
    .update({
      validation_type: input.validationType,
      title: input.title,
      status: input.status,

      source_name: input.sourceName || null,
      source_url: input.sourceUrl || null,

      price: input.price ?? null,
      rating: input.rating ?? null,
      review_count: input.reviewCount ?? null,

      findings: input.findings || null,
      pain_points: input.painPoints ?? [],
      selling_angles: input.sellingAngles ?? [],
      metrics: input.metrics,
    })
    .eq("id", validationId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data as ProductValidation;
}

export async function deleteProductValidation(validationId: string) {
  const supabase = createClient();

  const { error } = await supabase
    .from("product_validations")
    .delete()
    .eq("id", validationId);

  if (error) {
    throw error;
  }
}
