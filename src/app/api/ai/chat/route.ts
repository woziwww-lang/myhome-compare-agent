import { LEGAL_DISCLAIMER } from "@/lib/constants";
import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const { message } = await request.json();
  return ok({
    answer: `MVP chat placeholder. Question received: ${String(message ?? "").slice(0, 200)}\n\n${LEGAL_DISCLAIMER}`,
    cards: []
  });
}
