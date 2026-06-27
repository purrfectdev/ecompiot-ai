export type ProductResearchInput = {
  keyword: string;
  targetMarket: string;
  platform?: string;
  notes?: string;
};

export type CompetitionLevel = "low" | "medium" | "high";

export type ProductResearchAnalysis = {
  opportunity_score: number;
  competition_level: CompetitionLevel;
  summary: string;
  target_customers: string[];
  demand_signals: string[];
  pain_points: string[];
  selling_angles: string[];
  risks: string[];
  validation_steps: string[];
};

export type AIProviderName =
  | "tencent-maas"
  | "openai"
  | "deepseek"
  | "anthropic"
  | "ollama";

export interface ProductResearchProvider {
  generateProductResearch(
    input: ProductResearchInput,
  ): Promise<ProductResearchAnalysis>;
}
