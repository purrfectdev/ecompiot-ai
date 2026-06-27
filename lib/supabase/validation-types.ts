export type ValidationStatus =
  | "not_started"
  | "in_progress"
  | "validated"
  | "rejected";

export type ValidationType =
  | "amazon_competitor"
  | "shopify_competitor"
  | "tiktok_competitor"
  | "google_trends"
  | "customer_review"
  | "supplier_sample"
  | "ad_test"
  | "manual_research";

export type ProductValidation = {
  id: string;
  project_id: string;
  report_id: string | null;

  validation_type: ValidationType;
  title: string;
  status: ValidationStatus;

  source_name: string | null;
  source_url: string | null;

  price: number | null;
  rating: number | null;
  review_count: number | null;

  findings: string | null;
  pain_points: string[];
  selling_angles: string[];

  metrics: Record<string, string>;

  created_at: string;
  updated_at: string;
};

export const validationTypeLabels: Record<ValidationType, string> = {
  amazon_competitor: "Amazon competitor",
  shopify_competitor: "Shopify competitor",
  tiktok_competitor: "TikTok competitor",
  google_trends: "Google Trends",
  customer_review: "Customer review analysis",
  supplier_sample: "Supplier sample",
  ad_test: "Ad test",
  manual_research: "Manual research",
};

export const validationStatusLabels: Record<ValidationStatus, string> = {
  not_started: "Not started",
  in_progress: "In progress",
  validated: "Validated",
  rejected: "Rejected",
};
