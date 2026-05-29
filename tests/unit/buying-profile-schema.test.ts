import { describe, expect, it } from "vitest";
import { userPreferenceSchema } from "@/lib/schemas/preferences";

describe("Buying Profile schema", () => {
  it("validates persisted buying criteria fields", () => {
    const parsed = userPreferenceSchema.parse({
      budgetMax: 65000000,
      downPayment: 10000000,
      loanYears: 35,
      interestRate: 0.8,
      monthlyPaymentMax: 180000,
      workLocation: "Shinjuku",
      nearestPreferredStation: "Kichijoji",
      maxCommuteMinutes: 45,
      maxTransfers: 1,
      familySize: 3,
      riskTolerance: "medium",
      lifestyleJson: { needParking: true, preferQuietArea: true },
      importanceWeightsJson: { priceFit: 15, monthlyPayment: 15, commute: 15, lifestyle: 15, assetValue: 15, disasterRisk: 10, neighborhood: 10, maintenanceRisk: 5 }
    });

    expect(parsed.nearestPreferredStation).toBe("Kichijoji");
    expect(parsed.lifestyleJson?.needParking).toBe(true);
  });
});
