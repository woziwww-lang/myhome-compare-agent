import * as cheerio from "cheerio";
import { MAX_RAW_TEXT_LENGTH } from "@/lib/constants";
import { propertyExtractedSchema } from "@/lib/schemas/property";
import { validatePublicHttpUrl } from "./url-validator";
import { extractVisibleText, genericAdapter } from "./adapters/generic";
import { suumoAdapter } from "./adapters/suumo";
import { athomeAdapter } from "./adapters/athome";
import { lifullAdapter } from "./adapters/lifull";

const adapters = [suumoAdapter, athomeAdapter, lifullAdapter, genericAdapter];

export type IngestResult =
  | { status: "success"; extracted: unknown; text: string }
  | { status: "fallback_required"; reason: string; sourceUrl: string };

export async function ingestSingleUserUrl(inputUrl: string): Promise<IngestResult> {
  let url: URL;
  try {
    url = await validatePublicHttpUrl(inputUrl);
  } catch (error) {
    return { status: "fallback_required", reason: error instanceof Error ? error.message : "Invalid URL", sourceUrl: inputUrl };
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "user-agent": "MyHomeCompareAgent/0.1 (+user-initiated single URL comparison)",
        accept: "text/html,application/xhtml+xml"
      }
    });
    clearTimeout(timer);
    if (!response.ok) {
      return { status: "fallback_required", reason: `Fetch failed with ${response.status}`, sourceUrl: inputUrl };
    }
    const html = await response.text();
    const visibleText = extractVisibleText(html).slice(0, MAX_RAW_TEXT_LENGTH);
    const $ = cheerio.load(html);
    const title = $("title").text().trim() || $("meta[property='og:title']").attr("content");
    const adapter = adapters.find((candidate) => candidate.canParse(url)) ?? genericAdapter;
    const extracted = await adapter.parse({ url: inputUrl, html, visibleText, title });
    const parsed = propertyExtractedSchema.partial({ sourceUrl: true }).parse({ ...extracted, sourceUrl: inputUrl });
    return { status: "success", extracted: parsed, text: visibleText };
  } catch (error) {
    return {
      status: "fallback_required",
      reason: error instanceof Error ? error.message : "Page could not be fetched or parsed.",
      sourceUrl: inputUrl
    };
  }
}
