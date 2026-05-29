import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { analyzeProperty } from "@/lib/ai/agent";

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  return ok(await analyzeProperty(await request.json()));
}
