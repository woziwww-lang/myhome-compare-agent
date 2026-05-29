import type { PropertySourceAdapter } from "./types";
import { genericAdapter } from "./generic";

export const lifullAdapter: PropertySourceAdapter = {
  sourceName: "lifull",
  canParse: (url) => url.hostname.includes("homes.co.jp"),
  async parse(input) {
    const parsed = await genericAdapter.parse(input);
    return { ...parsed, sourceName: "lifull", extractionConfidence: Math.max(parsed.extractionConfidence, 0.45) };
  }
};
