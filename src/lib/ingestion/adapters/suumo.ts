import type { PropertySourceAdapter } from "./types";
import { genericAdapter } from "./generic";

export const suumoAdapter: PropertySourceAdapter = {
  sourceName: "suumo",
  canParse: (url) => url.hostname.includes("suumo.jp"),
  async parse(input) {
    const parsed = await genericAdapter.parse(input);
    return { ...parsed, sourceName: "suumo", extractionConfidence: Math.max(parsed.extractionConfidence, 0.45) };
  }
};
