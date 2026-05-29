import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { prisma } from "@/lib/db/prisma";
import { userPreferenceSchema } from "@/lib/schemas/preferences";

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  return ok(await prisma.userPreference.findUnique({ where: { userId } }));
}

export async function PATCH(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const body = userPreferenceSchema.partial().safeParse(await request.json());
  if (!body.success) return fail("Invalid preferences payload.", 422, "VALIDATION_ERROR");
  const { importanceWeightsJson, lifestyleJson, toleranceJson, ...data } = body.data;
  const saved = await prisma.userPreference.upsert({
    where: { userId },
    create: {
      userId,
      ...data,
      importanceWeightsJson: importanceWeightsJson ? JSON.stringify(importanceWeightsJson) : undefined,
      lifestyleJson: lifestyleJson ? JSON.stringify(lifestyleJson) : undefined,
      toleranceJson: toleranceJson ? JSON.stringify(toleranceJson) : undefined
    },
    update: {
      ...data,
      ...(importanceWeightsJson ? { importanceWeightsJson: JSON.stringify(importanceWeightsJson) } : {}),
      ...(lifestyleJson ? { lifestyleJson: JSON.stringify(lifestyleJson) } : {}),
      ...(toleranceJson ? { toleranceJson: JSON.stringify(toleranceJson) } : {})
    }
  });
  return ok(saved);
}
