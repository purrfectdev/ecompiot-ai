import type { ValidationType } from "@/lib/supabase/validation-types";

export type ValidationMetricField = {
  key: string;
  label: string;
  placeholder?: string;
  type?: "text" | "number";
  hint?: string;
};

export const validationMetricFields: Record<
  ValidationType,
  ValidationMetricField[]
> = {
  amazon_competitor: [
    {
      key: "price",
      label: "Price",
      placeholder: "29.99",
      type: "number",
    },
    {
      key: "rating",
      label: "Rating",
      placeholder: "4.4",
      type: "number",
    },
    {
      key: "reviewCount",
      label: "Review count",
      placeholder: "1200",
      type: "number",
    },
  ],

  shopify_competitor: [
    {
      key: "price",
      label: "Price",
      // label: "Product Price",
      placeholder: "39.99",
      type: "number",
    },
    {
      key: "rating",
      // label: "Store / product rating",
      label: "Rating",
      placeholder: "4.6",
      type: "number",
    },
    {
      key: "reviewCount",
      label: "Review count",
      placeholder: "8400",
      type: "number",
    },
    {
      key: "offer",
      label: "Offer / bundle",
      placeholder: "Buy 2, get 15% off",
    },
    {
      key: "shippingTime",
      label: "Shipping time",
      placeholder: "5–8 business days",
    },
  ],

  google_trends: [
    {
      key: "keyword",
      label: "Keyword",
      placeholder: "portable blender",
    },
    {
      key: "region",
      label: "Region",
      placeholder: "United States",
    },
    {
      key: "timeRange",
      label: "Time range",
      placeholder: "Past 12 months",
    },
    {
      key: "trendDirection",
      label: "Trend direction",
      placeholder: "Stable / rising / declining",
    },
  ],

  tiktok_competitor: [
    {
      key: "views",
      label: "Views",
      placeholder: "250000",
      type: "number",
    },
    {
      key: "likes",
      label: "Likes",
      placeholder: "18000",
      type: "number",
    },
    {
      key: "comments",
      label: "Comments",
      placeholder: "420",
      type: "number",
    },
    {
      key: "engagementNote",
      label: "Engagement note",
      placeholder: "High saves, repeated battery-life questions",
    },
  ],

  customer_review: [
    {
      key: "reviewsSampled",
      label: "Reviews sampled",
      placeholder: "50",
      type: "number",
    },
    {
      key: "lowStarReviewCount",
      label: "1–3 star reviews",
      placeholder: "18",
      type: "number",
    },
  ],

  supplier_sample: [
    {
      key: "supplierName",
      label: "Supplier name",
      placeholder: "Shenzhen Example Co.",
    },
    {
      key: "moq",
      label: "MOQ",
      placeholder: "300",
      type: "number",
    },
    {
      key: "unitPrice",
      label: "Unit price",
      placeholder: "12.80",
      type: "number",
    },
    {
      key: "leadTime",
      label: "Lead time",
      placeholder: "15 days",
    },
  ],

  ad_test: [
    {
      key: "platform",
      label: "Ad platform",
      placeholder: "Meta Ads",
    },
    {
      key: "budget",
      label: "Budget",
      placeholder: "50",
      type: "number",
    },
    {
      key: "impressions",
      label: "Impressions",
      placeholder: "12000",
      type: "number",
    },
    {
      key: "ctr",
      label: "CTR (%)",
      placeholder: "1.8",
      type: "number",
    },
    {
      key: "cpc",
      label: "CPC",
      placeholder: "0.72",
      type: "number",
    },
    {
      key: "cpa",
      label: "CPA",
      placeholder: "18.40",
      type: "number",
    },
  ],

  manual_research: [
    {
      key: "researchMethod",
      label: "Research method",
      placeholder: "Reddit thread analysis",
    },
    {
      key: "participants",
      label: "Participants / sources",
      placeholder: "12 comments from office workers",
    },
  ],
};

export function getValidationMetricFields(type: ValidationType) {
  return validationMetricFields[type];
}
