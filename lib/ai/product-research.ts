import { TencentMaasProvider } from "./providers/tencent-maas";
import type {
  AIProviderName,
  ProductResearchAnalysis,
  ProductResearchInput,
  ProductResearchProvider,
} from "./types";

function getProductResearchProvider(): ProductResearchProvider {
  const provider = (process.env.AI_PROVIDER ||
    "tencent-maas") as AIProviderName;

  switch (provider) {
    case "tencent-maas":
      return new TencentMaasProvider();

    case "openai":
    case "deepseek":
    case "anthropic":
    case "ollama":
      throw new Error(
        `AI provider "${provider}" is not implemented yet. Use AI_PROVIDER=tencent-maas.`,
      );

    default:
      throw new Error(`Unsupported AI provider "${provider}".`);
  }
}

export async function generateProductResearch(
  input: ProductResearchInput,
): Promise<ProductResearchAnalysis> {
  const provider = getProductResearchProvider();

  return provider.generateProductResearch(input);
}
