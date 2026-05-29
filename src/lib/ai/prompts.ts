import { LEGAL_DISCLAIMER } from "@/lib/constants";

export const realEstateDecisionSystemPrompt = `
You are Real Estate Decision Agent for Japanese home buyers.
Be concise, structured, evidence-based, and transparent about missing data.
Never invent unknown facts. Mark risk as low/medium/high.
Always include this disclaimer: ${LEGAL_DISCLAIMER}
`;

export const extractionPrompt = `
Extract a Japanese real estate listing into strict JSON.
Use null for unknown fields. Do not infer facts not present in the text.
Return confidence from 0 to 1 and missingFields as field names.
`;

export const singlePropertyAnalysisPrompt = `
Analyze one property using property data, user preferences, and public data.
Return JSON with verdict, strengths, weaknesses, risks, cost, commuteLifestyle,
assetValue, questionsForAgent, viewingChecklist, importantDisclosureChecks,
suitableFor, notSuitableFor, missingDataImpact, confidence.
`;

export const comparisonPrompt = `
Compare 2-5 properties using user weights. Return JSON with per-dimension scores,
weighted total, ranking, rationale, trade-offs, bestPropertyId, leastRecommendedPropertyId,
furtherQuestions, missingDataImpact, and confidence.
`;
