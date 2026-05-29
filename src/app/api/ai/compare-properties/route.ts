import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { comparePropertiesWithAi } from "@/lib/ai/agent";

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const body = await request.json();
  return ok(await comparePropertiesWithAi(body, body.fallback));
}
