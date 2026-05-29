import { describe, expect, it } from "vitest";
import { detectSource } from "@/lib/ingestion/source-detector";

describe("detectSource", () => {
  it("detects major Japanese portals", () => {
    expect(detectSource("https://suumo.jp/ms/chuko/tokyo/")).toBe("suumo");
    expect(detectSource("https://www.athome.co.jp/mansion/")).toBe("athome");
    expect(detectSource("https://www.homes.co.jp/mansion/")).toBe("lifull");
    expect(detectSource("https://example.com/listing")).toBe("generic");
  });
});
