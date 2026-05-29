import { DEFAULT_WEIGHTS } from "@/lib/constants";

type WeightMap = Record<keyof typeof DEFAULT_WEIGHTS, number>;

type PropertyLike = {
  id: string;
  price: number | null;
  buildingAge: number | null;
  walkMinutes: number | null;
  managementFee: number | null;
  repairReserveFee: number | null;
};

type PreferenceLike = {
  budgetMax?: number | null;
  monthlyPaymentMax?: number | null;
  importanceWeightsJson?: string | null;
};

export function normalizeWeights(weights: Record<string, number> = DEFAULT_WEIGHTS) {
  const total = Object.values(weights).reduce((sum, value) => sum + value, 0) || 1;
  return Object.fromEntries(Object.entries(weights).map(([key, value]) => [key, value / total]));
}

function clampScore(value: number) {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function deterministicComparison(properties: PropertyLike[], weights: WeightMap = DEFAULT_WEIGHTS, preferences: PreferenceLike = {}) {
  const normalized = normalizeWeights(weights);
  const items = properties.map((property) => {
    const budget = preferences.budgetMax ?? property.price ?? 1;
    const priceFit = property.price ? clampScore(100 - Math.max(0, property.price - budget) / budget * 100) : 45;
    const commute = property.walkMinutes != null ? clampScore(100 - property.walkMinutes * 3) : 50;
    const maintenanceRisk = property.buildingAge != null ? clampScore(100 - property.buildingAge * 2) : 45;
    const lifestyle = property.walkMinutes != null ? clampScore(80 - property.walkMinutes) : 55;
    const assetValue = property.buildingAge != null ? clampScore(85 - property.buildingAge * 1.3) : 50;
    const monthlyPayment = priceFit;
    const disasterRisk = 55;
    const neighborhood = commute;
    const scoreBreakdown = { priceFit, monthlyPayment, commute, lifestyle, assetValue, disasterRisk, neighborhood, maintenanceRisk };
    const totalScore = clampScore(
      Object.entries(scoreBreakdown).reduce((sum, [key, score]) => sum + score * (normalized[key] ?? 0), 0)
    );
    return { propertyId: property.id, totalScore, scoreBreakdown };
  });
  const ranked = items.sort((a, b) => b.totalScore - a.totalScore).map((item, index) => ({
    ...item,
    rank: index + 1,
    rationale: "Deterministic fallback score based on available price, walk minutes, and building age.",
    tradeOffs: ["AI provider unavailable or insufficient data; verify ranking after enrichment."]
  }));
  return {
    weights,
    items: ranked,
    bestPropertyId: ranked[0]?.propertyId,
    leastRecommendedPropertyId: ranked.at(-1)?.propertyId,
    recommendation: "Fallback ranking generated from structured fields. Treat it as a draft until AI analysis and public data are available.",
    furtherQuestions: ["Confirm flood/landslide risk, repair reserve adequacy, loan pre-screening, and legal disclosures."],
    missingDataImpact: "Missing commute, disaster, and public transaction data may change the ranking.",
    confidence: 0.35
  };
}
