import { describe, expect, it } from "vitest";
import { validatePublicHttpUrl } from "@/lib/ingestion/url-validator";

describe("validatePublicHttpUrl", () => {
  it("rejects localhost", async () => {
    await expect(validatePublicHttpUrl("http://localhost:3000")).rejects.toThrow();
  });

  it("rejects unsupported protocols", async () => {
    await expect(validatePublicHttpUrl("file:///etc/passwd")).rejects.toThrow();
  });
});
