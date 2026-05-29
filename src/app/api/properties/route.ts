import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { prisma } from "@/lib/db/prisma";
import { propertyCreateSchema } from "@/lib/schemas/property";

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const properties = await prisma.property.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
  return ok(properties);
}

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const body = propertyCreateSchema.safeParse(await request.json());
  if (!body.success) return fail("Invalid property payload.", 422, "VALIDATION_ERROR");
  const { images, missingFields, rawText, ...property } = body.data;
  const saved = await prisma.property.create({
    data: {
      ...property,
      userId,
      imagesJson: JSON.stringify(images ?? []),
      missingFieldsJson: JSON.stringify(missingFields ?? []),
      rawText: rawText?.slice(0, 16000)
    }
  });
  return ok(saved, { status: 201 });
}
