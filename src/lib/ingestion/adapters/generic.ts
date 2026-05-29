import * as cheerio from "cheerio";
import type { AdapterParseResult, ParseInput, PropertySourceAdapter } from "./types";

const fieldPatterns = {
  price: /(?:価格|販売価格)\s*[:：]?\s*([0-9,]+)\s*(?:万円|円)/,
  address: /(?:所在地|住所)\s*[:：]?\s*([^\n]+)/,
  nearestStation: /(?:最寄り|交通)\s*[:：]?\s*([^\n]+)/,
  layout: /(?:間取り)\s*[:：]?\s*([0-9A-Za-zＬＤＫＳＲ＋+]+)/,
  exclusiveArea: /(?:専有面積|建物面積)\s*[:：]?\s*([0-9.]+)\s*m?²?/,
  landArea: /(?:土地面積)\s*[:：]?\s*([0-9.]+)\s*m?²?/,
  buildingAge: /(?:築年数|築年月)\s*[:：]?\s*([^\n]+)/
};

function moneyToYen(value?: string) {
  if (!value) return undefined;
  const n = Number(value.replace(/,/g, ""));
  return Number.isFinite(n) ? n * 10000 : undefined;
}

export function extractVisibleText(html: string) {
  const $ = cheerio.load(html);
  $("script,style,noscript,svg").remove();
  return $("body").text().replace(/\s+/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

export const genericAdapter: PropertySourceAdapter = {
  sourceName: "generic",
  canParse: () => true,
  async parse(input: ParseInput): Promise<AdapterParseResult> {
    const text = input.visibleText;
    const missingFields: string[] = [];
    const result = {
      title: input.title ?? "Untitled property",
      sourceName: "generic" as const,
      sourceUrl: input.url,
      price: moneyToYen(text.match(fieldPatterns.price)?.[1]),
      address: text.match(fieldPatterns.address)?.[1]?.trim(),
      nearestStation: text.match(fieldPatterns.nearestStation)?.[1]?.trim(),
      layout: text.match(fieldPatterns.layout)?.[1]?.trim(),
      exclusiveArea: Number(text.match(fieldPatterns.exclusiveArea)?.[1]) || undefined,
      landArea: Number(text.match(fieldPatterns.landArea)?.[1]) || undefined,
      buildingAge: text.match(fieldPatterns.buildingAge)?.[1]?.includes("新築") ? 0 : undefined,
      rawExtractedText: text.slice(0, 16000),
      extractionConfidence: 0.35,
      missingFields
    };
    for (const field of ["price", "address", "nearestStation", "layout"]) {
      if (!result[field as keyof typeof result]) missingFields.push(field);
    }
    return result;
  }
};
