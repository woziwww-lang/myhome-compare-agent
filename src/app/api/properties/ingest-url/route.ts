import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { ingestUrlSchema } from "@/lib/schemas/property";
import { ingestSingleUserUrl } from "@/lib/ingestion/service";

export async function POST(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const body = ingestUrlSchema.safeParse(await request.json());
  if (!body.success) return fail("Invalid URL payload.", 422, "VALIDATION_ERROR");
  return ok(await ingestSingleUserUrl(body.data.url));
}
