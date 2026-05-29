import type { PropertyExtracted } from "@/lib/schemas/property";

export type ParseInput = {
  url: string;
  html: string;
  visibleText: string;
  title?: string;
};

export type AdapterParseResult = Partial<PropertyExtracted> & {
  rawExtractedText: string;
  extractionConfidence: number;
  missingFields: string[];
};

export interface PropertySourceAdapter {
  sourceName: "suumo" | "athome" | "lifull" | "generic";
  canParse(url: URL): boolean;
  parse(input: ParseInput): Promise<AdapterParseResult>;
}
