import { describe, expect, it } from "vitest";
import { calculateMonthlyPayment } from "@/lib/scoring/monthly-payment";

describe("calculateMonthlyPayment", () => {
  it("calculates zero interest payments", () => {
    expect(calculateMonthlyPayment(42000000, 0, 35)).toBe(100000);
  });

  it("calculates positive interest payments", () => {
    expect(calculateMonthlyPayment(42000000, 0.7, 35)).toBeGreaterThan(100000);
  });
});
