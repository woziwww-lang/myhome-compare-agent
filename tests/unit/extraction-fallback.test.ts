import { describe, expect, it } from "vitest";
import { propertyExtractedSchema } from "@/lib/schemas/property";

describe("property extraction fallback", () => {
  it("accepts manual fallback payloads with missing field tracking", () => {
    const parsed = propertyExtractedSchema.parse({
      title: "Manual listing",
      sourceName: "manual",
      sourceUrl: "https://manual.local/property",
      extractionConfidence: 0.25,
      missingFields: ["price", "address"]
    });

    expect(parsed.sourceName).toBe("manual");
    expect(parsed.missingFields).toContain("price");
  });
});
