import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { prisma } from "@/lib/db/prisma";
import { propertyCreateSchema } from "@/lib/schemas/property";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, ctx: Ctx) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const { id } = await ctx.params;
  const property = await prisma.property.findFirst({
    where: { id, userId },
    include: { publicData: { orderBy: { fetchedAt: "desc" }, take: 1 }, analyses: { orderBy: { createdAt: "desc" }, take: 3 } }
  });
  if (!property) return fail("Property not found.", 404, "NOT_FOUND");
  return ok(property);
}

export async function PATCH(request: Request, ctx: Ctx) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const { id } = await ctx.params;
  const body = propertyCreateSchema.partial().safeParse(await request.json());
  if (!body.success) return fail("Invalid property payload.", 422, "VALIDATION_ERROR");
  const { images, missingFields, rawText, ...property } = body.data;
  const updated = await prisma.property.updateMany({
    where: { id, userId },
    data: {
      ...property,
      ...(images ? { imagesJson: JSON.stringify(images) } : {}),
      ...(missingFields ? { missingFieldsJson: JSON.stringify(missingFields) } : {}),
      ...(rawText ? { rawText: rawText.slice(0, 16000) } : {})
    }
  });
  if (!updated.count) return fail("Property not found.", 404, "NOT_FOUND");
  return ok({ id });
}

export async function DELETE(_: Request, ctx: Ctx) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const { id } = await ctx.params;
  await prisma.property.deleteMany({ where: { id, userId } });
  return ok({ id });
}
