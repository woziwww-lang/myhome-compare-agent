import { z } from "zod";
import { requireUserId } from "@/lib/api/session";
import { fail, ok } from "@/lib/api/response";
import { prisma } from "@/lib/db/prisma";
import { getLlmProvider } from "@/lib/ai/provider";
import { SUPPORTED_OLLAMA_MODELS } from "@/lib/constants";

const llmSettingsSchema = z.object({
  llmModel: z.enum(SUPPORTED_OLLAMA_MODELS)
});

export async function GET() {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const settings = await prisma.userSetting.findUnique({ where: { userId } });
  const status = await getLlmProvider(settings?.llmModel).health();
  return ok({ settings, status, supportedModels: SUPPORTED_OLLAMA_MODELS });
}

export async function PATCH(request: Request) {
  const userId = await requireUserId();
  if (!userId) return fail("Authentication required.", 401, "AUTH_REQUIRED");
  const body = llmSettingsSchema.safeParse(await request.json());
  if (!body.success) return fail("Choose a supported Ollama model.", 422, "VALIDATION_ERROR");
  const settings = await prisma.userSetting.upsert({
    where: { userId },
    create: { userId, llmModel: body.data.llmModel },
    update: { llmModel: body.data.llmModel }
  });
  const status = await getLlmProvider(settings.llmModel).health();
  return ok({ settings, status });
}
