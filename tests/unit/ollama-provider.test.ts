import { afterEach, describe, expect, it, vi } from "vitest";
import { OllamaProvider, resolveOllamaModel } from "@/lib/ai/provider";

describe("Ollama provider", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("resolves model priority from user setting first", () => {
    expect(resolveOllamaModel("qwen2.5:3b")).toBe("qwen2.5:3b");
  });

  it("reports a missing model with a pull command", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ models: [{ name: "qwen2.5:0.5b" }] }), { status: 200 })));
    const status = await new OllamaProvider("http://localhost:11434", "qwen2.5:7b").health();
    expect(status.running).toBe(true);
    expect(status.modelAvailable).toBe(false);
    expect(status.pullCommand).toBe("OLLAMA_MODEL=qwen2.5:7b pnpm ollama:pull");
  });
});
