import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { prisma } from "@/lib/db/prisma";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, ctx: Ctx) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const { id } = await ctx.params;
  const comparison = await prisma.propertyComparison.findFirst({ where: { id, userId }, include: { items: { include: { property: true } } } });
  if (!comparison) return fail("Comparison not found.", 404, "NOT_FOUND");
  return ok(comparison);
}
