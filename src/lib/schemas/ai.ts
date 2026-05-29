import { z } from "zod";
import { weightsSchema } from "@/lib/schemas/preferences";

export const riskLevelSchema = z.enum(["low", "medium", "high"]);

export const aiAnalysisSchema = z.object({
  verdict: z.enum(["worth_viewing", "cautious", "not_recommended"]),
  summary: z.string(),
  strengths: z.array(z.object({ title: z.string(), evidence: z.string() })),
  weaknesses: z.array(z.object({ title: z.string(), evidence: z.string() })),
  risks: z.array(z.object({ type: z.string(), level: riskLevelSchema, evidence: z.string() })),
  cost: z.object({ comment: z.string(), affordability: riskLevelSchema }),
  commuteLifestyle: z.object({ comment: z.string(), confidence: z.number().min(0).max(1) }),
  assetValue: z.object({ comment: z.string(), confidence: z.number().min(0).max(1) }),
  questionsForAgent: z.array(z.string()),
  viewingChecklist: z.array(z.string()),
  importantDisclosureChecks: z.array(z.string()),
  suitableFor: z.array(z.string()),
  notSuitableFor: z.array(z.string()),
  missingDataImpact: z.string(),
  confidence: z.number().min(0).max(1)
});

export const comparisonRequestSchema = z.object({
  propertyIds: z.array(z.string()).min(2).max(5),
  weights: weightsSchema
});

export const comparisonResultSchema = z.object({
  weights: weightsSchema,
  items: z.array(
    z.object({
      propertyId: z.string(),
      rank: z.number().int(),
      totalScore: z.number().min(0).max(100),
      scoreBreakdown: weightsSchema,
      rationale: z.string(),
      tradeOffs: z.array(z.string())
    })
  ),
  bestPropertyId: z.string(),
  leastRecommendedPropertyId: z.string(),
  recommendation: z.string(),
  furtherQuestions: z.array(z.string()),
  missingDataImpact: z.string(),
  confidence: z.number().min(0).max(1)
});
