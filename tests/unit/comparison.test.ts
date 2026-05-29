import { describe, expect, it } from "vitest";
import { deterministicComparison } from "@/lib/scoring/comparison";

describe("deterministicComparison", () => {
  it("ranks lower-risk available fields", () => {
    const result = deterministicComparison([
      { id: "a", price: 45000000, buildingAge: 5, walkMinutes: 5, managementFee: null, repairReserveFee: null },
      { id: "b", price: 65000000, buildingAge: 35, walkMinutes: 18, managementFee: null, repairReserveFee: null }
    ], undefined, { budgetMax: 50000000 });
    expect(result.items[0].propertyId).toBe("a");
    expect(result.items).toHaveLength(2);
    expect(result.items[0].scoreBreakdown).toHaveProperty("maintenanceRisk");
  });
});
