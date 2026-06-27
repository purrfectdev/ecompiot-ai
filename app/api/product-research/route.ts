import { z } from "zod";
import { generateProductResearch } from "@/lib/ai/product-research";

const requestSchema = z.object({
  keyword: z.string().min(2).max(120),
  targetMarket: z.string().min(2).max(80),
  platform: z.string().max(80).optional(),
  notes: z.string().max(1000).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = requestSchema.parse(body);

    const analysis = await generateProductResearch(input);

    return Response.json({ analysis });
  } catch (error) {
    console.error("Product research API error:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Unable to generate the product analysis.";

    if (message.includes("429")) {
      return Response.json(
        {
          error:
            "AI provider rate limit reached. Please try again in a moment.",
          code: "AI_RATE_LIMIT",
        },
        { status: 429 },
      );
    }

    if (message.includes("ZodError")) {
      return Response.json(
        {
          error:
            "The AI returned an invalid report format. Please generate again.",
          code: "AI_INVALID_OUTPUT",
        },
        { status: 422 },
      );
    }

    return Response.json(
      {
        error: "Unable to generate the product analysis. Please try again.",
        code: "AI_PROVIDER_ERROR",
      },
      { status: 502 },
    );
  }
}
