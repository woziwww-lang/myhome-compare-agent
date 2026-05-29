import { propertyExtractedSchema } from "@/lib/schemas/property";

export function safeJsonParse(text: string) {
  const first = text.indexOf("{");
  const last = text.lastIndexOf("}");
  if (first === -1 || last === -1 || last <= first) return null;
  try {
    return JSON.parse(text.slice(first, last + 1));
  } catch {
    return null;
  }
}

export function parseExtractionOrFallback(value: unknown, fallback: unknown) {
  const direct = propertyExtractedSchema.safeParse(value);
  if (direct.success) return direct.data;
  const backup = propertyExtractedSchema.safeParse(fallback);
  if (backup.success) return backup.data;
  throw new Error("AI extraction could not be validated.");
}
