import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { extractFromTextSchema, propertyExtractedSchema } from "@/lib/schemas/property";
import { extractPropertyWithAi } from "@/lib/ai/agent";

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const body = extractFromTextSchema.safeParse(await request.json());
  if (!body.success) return fail("Invalid text extraction payload.", 422, "VALIDATION_ERROR");
  const fallback = propertyExtractedSchema.parse({
    title: body.data.text.split("\n").find(Boolean)?.slice(0, 120) ?? "Manual property",
    sourceName: body.data.sourceName,
    sourceUrl: body.data.sourceUrl ?? "https://manual.local/property",
    rawExtractedText: body.data.text,
    extractionConfidence: 0.25,
    missingFields: ["price", "address", "nearestStation"]
  });
  const settings = await (await import("@/lib/db/prisma")).prisma.userSetting.findUnique({ where: { userId } });
  return ok(await extractPropertyWithAi(body.data, fallback, settings?.llmModel));
}
