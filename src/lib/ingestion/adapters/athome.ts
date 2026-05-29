import type { PropertySourceAdapter } from "./types";
import { genericAdapter } from "./generic";

export const athomeAdapter: PropertySourceAdapter = {
  sourceName: "athome",
  canParse: (url) => url.hostname.includes("athome.co.jp"),
  async parse(input) {
    const parsed = await genericAdapter.parse(input);
    return { ...parsed, sourceName: "athome", extractionConfidence: Math.max(parsed.extractionConfidence, 0.45) };
  }
};
