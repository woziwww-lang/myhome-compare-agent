import { ok } from "@/lib/api/response";
import { getLlmProvider } from "@/lib/ai/provider";
import { requireUserId } from "@/lib/api/session";
import { prisma } from "@/lib/db/prisma";

export async function GET() {
  const userId = await requireUserId();
  const settings = userId ? await prisma.userSetting.findUnique({ where: { userId } }) : null;
  const provider = getLlmProvider(settings?.llmModel);
  return ok(await provider.health());
}
