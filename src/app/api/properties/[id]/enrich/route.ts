import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { enrichPropertyPublicData } from "@/lib/mlit/enrichment-service";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(_: Request, ctx: Ctx) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const { id } = await ctx.params;
  return ok(await enrichPropertyPublicData(id, userId));
}
