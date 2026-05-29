import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { comparePropertiesWithAi } from "@/lib/ai/agent";
import { prisma } from "@/lib/db/prisma";
import { comparisonRequestSchema } from "@/lib/schemas/ai";
import { deterministicComparison } from "@/lib/scoring/comparison";

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const body = comparisonRequestSchema.safeParse(await request.json());
  if (!body.success) return fail("Select 2 to 5 properties and valid weights.", 422, "VALIDATION_ERROR");
  const properties = await prisma.property.findMany({ where: { userId, id: { in: body.data.propertyIds } } });
  if (properties.length !== body.data.propertyIds.length) return fail("Some properties were not found.", 404, "NOT_FOUND");
  const preferences = await prisma.userPreference.findUnique({ where: { userId } });
  const settings = await prisma.userSetting.findUnique({ where: { userId } });
  const savedWeights = preferences?.importanceWeightsJson ? JSON.parse(preferences.importanceWeightsJson) : undefined;
  const weights = savedWeights ?? body.data.weights;
  const fallback = deterministicComparison(properties, weights, preferences ?? {});
  const result = await comparePropertiesWithAi({ properties, buyingProfile: preferences, weights }, fallback, settings?.llmModel);
  const saved = await prisma.propertyComparison.create({
    data: {
      userId,
      title: `Comparison ${new Date().toISOString().slice(0, 10)}`,
      weightsJson: JSON.stringify(body.data.weights),
      resultJson: JSON.stringify(result),
      items: {
        create: result.items.map((item) => ({
          propertyId: item.propertyId,
          rank: item.rank,
          totalScore: item.totalScore,
          scoreBreakdownJson: JSON.stringify(item.scoreBreakdown)
        }))
      }
    },
    include: { items: true }
  });
  return ok(saved);
}
