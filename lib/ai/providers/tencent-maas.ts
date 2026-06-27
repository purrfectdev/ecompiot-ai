import OpenAI from "openai";
import { z } from "zod";
import { buildProductResearchMessages } from "../product-research-prompt";
import { applyResearchGuardrails } from "../guardrails";

import type {
  ProductResearchAnalysis,
  ProductResearchInput,
  ProductResearchProvider,
} from "../types";

const analysisSchema = z.object({
  opportunity_score: z.number().min(0).max(10),
  competition_level: z.enum(["low", "medium", "high"]),
  summary: z.string(),
  target_customers: z.array(z.string()).min(2).max(5),
  demand_signals: z.array(z.string()).min(2).max(5),
  pain_points: z.array(z.string()).min(2).max(5),
  selling_angles: z.array(z.string()).min(2).max(5),
  risks: z.array(z.string()).min(2).max(5),
  validation_steps: z.array(z.string()).min(2).max(5),
});

export class TencentMaasProvider implements ProductResearchProvider {
  private client: OpenAI;

  constructor() {
    const apiKey = process.env.TENCENT_MAAS_API_KEY;

    if (!apiKey) {
      throw new Error("Missing TENCENT_MAAS_API_KEY.");
    }

    this.client = new OpenAI({
      apiKey,
      baseURL: "https://tokenhub.tencentmaas.com/v1",
    });
  }

  async generateProductResearch(
    input: ProductResearchInput,
  ): Promise<ProductResearchAnalysis> {
    const messages = buildProductResearchMessages(input);

    const response = await this.client.chat.completions.create({
      model: "deepseek-v4-flash-202605",
      temperature: 0.3,
      messages: [
        {
          role: "system",
          content: messages.system,
        },
        {
          role: "user",
          content: messages.user,
        },
      ],
    });

    const rawOutput = response.choices[0]?.message?.content;

    if (!rawOutput) {
      throw new Error("Tencent MaaS returned an empty response.");
    }

    const rawAnalysis = JSON.parse(rawOutput);

    const normalizedAnalysis = {
      ...rawAnalysis,
      target_customers: Array.isArray(rawAnalysis.target_customers)
        ? rawAnalysis.target_customers.slice(0, 5)
        : [],
      demand_signals: Array.isArray(rawAnalysis.demand_signals)
        ? rawAnalysis.demand_signals.slice(0, 5)
        : [],
      pain_points: Array.isArray(rawAnalysis.pain_points)
        ? rawAnalysis.pain_points.slice(0, 5)
        : [],
      selling_angles: Array.isArray(rawAnalysis.selling_angles)
        ? rawAnalysis.selling_angles.slice(0, 5)
        : [],
      risks: Array.isArray(rawAnalysis.risks)
        ? rawAnalysis.risks.slice(0, 5)
        : [],
      validation_steps: Array.isArray(rawAnalysis.validation_steps)
        ? rawAnalysis.validation_steps.slice(0, 5)
        : [],
    };

    const analysis = analysisSchema.parse(normalizedAnalysis);

    const guardedAnalysis = applyResearchGuardrails(analysis);

    console.log(
      "Product research analysis:",
      JSON.stringify(guardedAnalysis, null, 2),
    );

    return guardedAnalysis;
  }
}
