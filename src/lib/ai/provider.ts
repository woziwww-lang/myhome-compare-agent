import { DEFAULT_OLLAMA_MODEL } from "@/lib/constants";

type GenerateJsonInput = {
  system: string;
  prompt: string;
  data: unknown;
  schemaName: string;
};

export interface LlmProvider {
  name: string;
  health(): Promise<OllamaStatus>;
  generateJson(input: GenerateJsonInput): Promise<unknown>;
}

export type OllamaStatus = {
  ok: boolean;
  running: boolean;
  baseUrl: string;
  model: string;
  modelAvailable: boolean;
  availableModels: string[];
  detail: string;
  startCommand: string;
  pullCommand: string;
};

export class OllamaProvider implements LlmProvider {
  name = "ollama";
  constructor(
    private baseUrl = process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
    private model = process.env.OLLAMA_MODEL ?? DEFAULT_OLLAMA_MODEL
  ) {}

  async health() {
    try {
      const response = await fetch(`${this.baseUrl}/api/tags`, { cache: "no-store" });
      if (!response.ok) return this.status(false, false, [], `HTTP ${response.status}`);
      const payload = (await response.json()) as { models?: Array<{ name: string; model?: string }> };
      const availableModels = payload.models?.map((item) => item.model ?? item.name).filter(Boolean) ?? [];
      const modelAvailable = availableModels.includes(this.model);
      return this.status(modelAvailable, true, availableModels, modelAvailable ? "Ollama is ready." : "Selected model is not installed locally.");
    } catch (error) {
      return this.status(false, false, [], error instanceof Error ? error.message : "Ollama is not running.");
    }
  }

  async generateJson(input: GenerateJsonInput) {
    const health = await this.health();
    if (!health.running) throw new Error(`Ollama is not running. Start it with: ${health.startCommand}`);
    if (!health.modelAvailable) throw new Error(`Ollama model "${this.model}" is missing. Pull it with: ${health.pullCommand}`);
    const response = await fetch(`${this.baseUrl}/api/generate`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: this.model,
        stream: false,
        format: "json",
        prompt: `${input.system}\n${input.prompt}\nSchema: ${input.schemaName}\nData:\n${JSON.stringify(input.data)}`
      })
    });
    if (!response.ok) throw new Error(`Ollama failed: ${response.status}`);
    const json = await response.json();
    return JSON.parse(json.response);
  }

  private status(ok: boolean, running: boolean, availableModels: string[], detail: string): OllamaStatus {
    return {
      ok,
      running,
      baseUrl: this.baseUrl,
      model: this.model,
      modelAvailable: availableModels.includes(this.model),
      availableModels,
      detail,
      startCommand: "pnpm ollama:up",
      pullCommand: `OLLAMA_MODEL=${this.model} pnpm ollama:pull`
    };
  }
}

export function resolveOllamaModel(userModel?: string | null) {
  return userModel || process.env.OLLAMA_MODEL || DEFAULT_OLLAMA_MODEL;
}

export function getLlmProvider(userModel?: string | null): LlmProvider {
  return new OllamaProvider(process.env.OLLAMA_BASE_URL ?? "http://localhost:11434", resolveOllamaModel(userModel));
}
