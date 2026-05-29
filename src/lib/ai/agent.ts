import { LEGAL_DISCLAIMER } from "@/lib/constants";
import { aiAnalysisSchema, comparisonResultSchema } from "@/lib/schemas/ai";
import { propertyExtractedSchema } from "@/lib/schemas/property";
import { getLlmProvider } from "./provider";
import {
  comparisonPrompt,
  extractionPrompt,
  realEstateDecisionSystemPrompt,
  singlePropertyAnalysisPrompt
} from "./prompts";

export async function extractPropertyWithAi(input: unknown, fallback: unknown, userModel?: string | null) {
  const provider = getLlmProvider(userModel);
  try {
    const result = await provider.generateJson({
      system: realEstateDecisionSystemPrompt,
      prompt: extractionPrompt,
      data: input,
      schemaName: "PropertyExtracted"
    });
    return propertyExtractedSchema.parse(result);
  } catch {
    return propertyExtractedSchema.parse(fallback);
  }
}

export async function analyzeProperty(input: unknown, userModel?: string | null) {
  const provider = getLlmProvider(userModel);
  try {
    const result = await provider.generateJson({
      system: realEstateDecisionSystemPrompt,
      prompt: singlePropertyAnalysisPrompt,
      data: input,
      schemaName: "AIAnalysis"
    });
    return aiAnalysisSchema.parse(result);
  } catch {
    return aiAnalysisSchema.parse({
      verdict: "cautious",
      summary: `LLM is unavailable. ${LEGAL_DISCLAIMER}`,
      strengths: [],
      weaknesses: [{ title: "Analysis unavailable", evidence: "The configured LLM provider is not reachable or the selected model is missing." }],
      risks: [{ type: "data", level: "medium", evidence: "AI analysis could not be generated." }],
      cost: { comment: "Affordability was not evaluated because AI analysis is unavailable.", affordability: "medium" },
      commuteLifestyle: { comment: "Commute and lifestyle fit need more confirmed data.", confidence: 0.2 },
      assetValue: { comment: "Asset value needs public data and market comparables.", confidence: 0.2 },
      questionsForAgent: ["Confirm price, management fees, repair reserve fees, disaster risks, and key disclosure items with the agent."],
      viewingChecklist: ["Check sunlight, noise, building management condition, and daily walking routes during viewing."],
      importantDisclosureChecks: ["Confirm rights, zoning, repair history, reserve fund status, and official hazard information."],
      suitableFor: [],
      notSuitableFor: [],
      missingDataImpact: "LLM unavailable; only a fallback warning was produced.",
      confidence: 0.15
    });
  }
}

export async function comparePropertiesWithAi(input: unknown, deterministicFallback: unknown, userModel?: string | null) {
  const provider = getLlmProvider(userModel);
  try {
    const result = await provider.generateJson({
      system: realEstateDecisionSystemPrompt,
      prompt: comparisonPrompt,
      data: input,
      schemaName: "ComparisonResult"
    });
    return comparisonResultSchema.parse(result);
  } catch {
    return comparisonResultSchema.parse(deterministicFallback);
  }
}
