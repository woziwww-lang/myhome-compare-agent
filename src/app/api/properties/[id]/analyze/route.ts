import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { prisma } from "@/lib/db/prisma";
import { analyzeProperty } from "@/lib/ai/agent";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(_: Request, ctx: Ctx) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const { id } = await ctx.params;
  const property = await prisma.property.findFirst({
    where: { id, userId },
    include: { publicData: { orderBy: { fetchedAt: "desc" }, take: 1 } }
  });
  if (!property) return fail("Property not found.", 404, "NOT_FOUND");
  const preferences = await prisma.userPreference.findUnique({ where: { userId } });
  const settings = await prisma.userSetting.findUnique({ where: { userId } });
  const result = await analyzeProperty({ property, buyingProfile: preferences, publicData: property.publicData[0] }, settings?.llmModel);
  const saved = await prisma.propertyAnalysis.create({
    data: {
      propertyId: id,
      userId,
      aiResultJson: JSON.stringify(result),
      publicDataUsedJson: property.publicData[0]?.dataJson,
      model: process.env.OLLAMA_MODEL ?? "fallback",
      confidence: result.confidence
    }
  });
  return ok(saved);
}
