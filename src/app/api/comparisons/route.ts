import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { prisma } from "@/lib/db/prisma";

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  return ok(await prisma.propertyComparison.findMany({ where: { userId }, include: { items: true }, orderBy: { createdAt: "desc" } }));
}

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const body = await request.json();
  const saved = await prisma.propertyComparison.create({
    data: {
      userId,
      title: body.title ?? "Property comparison",
      weightsJson: JSON.stringify(body.weights ?? {}),
      resultJson: JSON.stringify(body.result ?? {})
    }
  });
  return ok(saved, { status: 201 });
}
