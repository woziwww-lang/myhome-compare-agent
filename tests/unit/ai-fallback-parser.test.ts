import { describe, expect, it } from "vitest";
import { safeJsonParse } from "@/lib/ai/fallback-parser";

describe("safeJsonParse", () => {
  it("extracts JSON from text around a model response", () => {
    expect(safeJsonParse("Here is JSON: {\"ok\":true} thanks")).toEqual({ ok: true });
  });

  it("returns null for invalid output", () => {
    expect(safeJsonParse("not json")).toBeNull();
  });
});
