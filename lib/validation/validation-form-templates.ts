import type { ValidationType } from "@/lib/supabase/validation-types";

export type ValidationFormTemplate = {
  type: ValidationType;
  label: string;
  titlePlaceholder: string;
  sourceNamePlaceholder: string;
  findingsPlaceholder: string;
  painPointsPlaceholder: string;
  sellingAnglesPlaceholder: string;
  helperText: string;
  suggestedTitle: string;
  suggestedSourceName: string;
  recommendedFields: string[];
};

export const validationFormTemplates: Record<
  ValidationType,
  ValidationFormTemplate
> = {
  amazon_competitor: {
    type: "amazon_competitor",
    label: "Amazon competitor",
    titlePlaceholder: "e.g. BlendJet 2 Amazon listing",
    sourceNamePlaceholder: "e.g. Amazon US",
    findingsPlaceholder:
      "e.g. Strong portability reviews, but repeated complaints about leaking lids and weak battery life.",
    painPointsPlaceholder:
      "e.g. Leaking lid\nWeak battery\nHard to clean around blades",
    sellingAnglesPlaceholder:
      "e.g. Leak-proof travel lid\nUSB-C fast charging\nEasy-clean detachable blade",
    helperText:
      "Focus on price, rating, review count, low-star complaints, listing claims, and what customers repeatedly praise.",
    suggestedTitle: "Top Amazon competitor listing",
    suggestedSourceName: "Amazon US",
    recommendedFields: [
      "Product price",
      "Rating and review count",
      "1–3 star review patterns",
      "Main listing claims",
      "Differentiation opportunity",
    ],
  },

  google_trends: {
    type: "google_trends",
    label: "Google Trends",
    titlePlaceholder: "e.g. Portable blender US demand trend",
    sourceNamePlaceholder: "e.g. Google Trends",
    findingsPlaceholder:
      "e.g. Search interest is stable overall, with stronger demand in January and summer months.",
    painPointsPlaceholder:
      "e.g. Search demand is seasonal\nGeneric keyword is highly competitive",
    sellingAnglesPlaceholder:
      "e.g. Position around office smoothies\nUse travel blender keyword in summer campaigns",
    helperText:
      "Record the keyword, market, time range, trend direction, seasonality, and related-query insights.",
    suggestedTitle: "US demand trend check",
    suggestedSourceName: "Google Trends",
    recommendedFields: [
      "Primary keyword",
      "Market / region",
      "Time range",
      "Trend direction",
      "Seasonality",
    ],
  },

  tiktok_competitor: {
    type: "tiktok_competitor",
    label: "TikTok competitor",
    titlePlaceholder: "e.g. Portable blender TikTok creative scan",
    sourceNamePlaceholder: "e.g. TikTok",
    findingsPlaceholder:
      "e.g. Short demo videos showing ice crushing and self-cleaning get the strongest engagement.",
    painPointsPlaceholder:
      "e.g. Comments question battery life\nUsers complain about weak blending power",
    sellingAnglesPlaceholder:
      "e.g. Show real ice-crushing demo\nUse office desk smoothie hook",
    helperText:
      "Capture creative hooks, engagement signals, comment themes, creator angles, and product demonstrations.",
    suggestedTitle: "TikTok creative and comment scan",
    suggestedSourceName: "TikTok",
    recommendedFields: [
      "Video or account link",
      "Creative hook",
      "Views / likes / comments",
      "Comment sentiment",
      "Repeated objections",
    ],
  },

  customer_review: {
    type: "customer_review",
    label: "Customer review",
    titlePlaceholder: "e.g. Low-star review analysis for portable blenders",
    sourceNamePlaceholder: "e.g. Amazon reviews",
    findingsPlaceholder:
      "e.g. Low-star reviews repeatedly mention leaking seals, poor battery life, and weak ice crushing.",
    painPointsPlaceholder:
      "e.g. Lid leaks in bags\nBattery drains quickly\nFrozen fruit gets stuck",
    sellingAnglesPlaceholder:
      "e.g. Double-seal lid\nBattery indicator\nStronger blade design",
    helperText:
      "Use direct customer language. Focus on repeated complaints, desired improvements, and phrases worth reusing in marketing.",
    suggestedTitle: "Low-star customer review analysis",
    suggestedSourceName: "Marketplace customer reviews",
    recommendedFields: [
      "Review source",
      "Number of reviews sampled",
      "Repeated complaints",
      "Customer wording",
      "Feature requests",
    ],
  },

  supplier_sample: {
    type: "supplier_sample",
    label: "Supplier sample",
    titlePlaceholder: "e.g. Supplier A portable blender sample test",
    sourceNamePlaceholder: "e.g. Alibaba supplier",
    findingsPlaceholder:
      "e.g. Build quality is acceptable, but the lid seal feels weak and ice crushing is inconsistent.",
    painPointsPlaceholder:
      "e.g. Lid seal feels loose\nMotor slows with frozen fruit\nPackaging looks generic",
    sellingAnglesPlaceholder:
      "e.g. Upgrade silicone seal\nAdd premium carry case\nImprove packaging insert",
    helperText:
      "Record supplier details, MOQ, unit price, lead time, quality observations, defects, packaging, and improvement requests.",
    suggestedTitle: "Supplier sample quality test",
    suggestedSourceName: "Supplier sample",
    recommendedFields: [
      "Supplier name",
      "MOQ and unit price",
      "Lead time",
      "Quality test results",
      "Defects / risks",
    ],
  },

  ad_test: {
    type: "ad_test",
    label: "Ad test",
    titlePlaceholder: "e.g. Office smoothie ad angle test",
    sourceNamePlaceholder: "e.g. Meta Ads",
    findingsPlaceholder:
      "e.g. The office-worker angle received stronger click-through than the travel angle, but landing-page conversion needs more data.",
    painPointsPlaceholder:
      "e.g. CTR is low on generic product images\nTravel angle has weak engagement",
    sellingAnglesPlaceholder:
      "e.g. Lead with quiet office blending\nShow before-and-after cleanup demo",
    helperText:
      "Record platform, audience, creative angle, budget, impressions, CTR, CPC/CPA, and what the test suggests.",
    suggestedTitle: "Paid demand test",
    suggestedSourceName: "Ad platform",
    recommendedFields: [
      "Platform and audience",
      "Creative angle",
      "Budget",
      "CTR / CPC / CPA",
      "Decision from test",
    ],
  },

  shopify_competitor: {
    type: "shopify_competitor",
    label: "Shopify competitor",
    titlePlaceholder: "e.g. Portable blender Shopify store scan",
    sourceNamePlaceholder: "e.g. Competitor Shopify store",
    findingsPlaceholder:
      "e.g. The store uses a strong problem-solution landing page, bundle offers, and social proof near the add-to-cart section.",
    painPointsPlaceholder:
      "e.g. Product page lacks clear battery-life proof\nShipping time is unclear\nBundle value is weak",
    sellingAnglesPlaceholder:
      "e.g. Use a comparison chart\nAdd office-use bundle\nShow delivery estimate before checkout",
    helperText:
      "Review the store’s landing page, offer, pricing, bundles, product claims, social proof, checkout friction, and upsells.",
    suggestedTitle: "Shopify competitor store analysis",
    suggestedSourceName: "Competitor Shopify store",
    recommendedFields: [
      "Store URL",
      "Product price and offer",
      "Landing-page structure",
      "Bundles and upsells",
      "Conversion strengths or weaknesses",
    ],
  },

  manual_research: {
    type: "manual_research",
    label: "Manual research",
    titlePlaceholder: "e.g. Office worker smoothie needs research",
    sourceNamePlaceholder: "e.g. Reddit / forum / interview notes",
    findingsPlaceholder:
      "e.g. Office workers value quiet operation and easy cleaning more than maximum blending power.",
    painPointsPlaceholder:
      "e.g. Users avoid loud appliances at work\nCleaning is inconvenient without a sink\nProducts leak inside bags",
    sellingAnglesPlaceholder:
      "e.g. Quiet desk-friendly blending\nQuick rinse-clean workflow\nLeak-proof commute design",
    helperText:
      "Use this for forums, interviews, Reddit threads, YouTube comments, competitor FAQs, or any research source that does not fit another category.",
    suggestedTitle: "Manual customer research",
    suggestedSourceName: "Research notes",
    recommendedFields: [
      "Research source",
      "Who was observed or interviewed",
      "Key customer language",
      "Repeated needs or objections",
      "Decision or next hypothesis",
    ],
  },
};

export function getValidationFormTemplate(type: ValidationType) {
  return validationFormTemplates[type];
}
