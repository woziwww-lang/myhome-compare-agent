"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Cpu, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SUPPORTED_OLLAMA_MODELS } from "@/lib/constants";
import { copy } from "@/lib/i18n";

type LlmSettingsPayload = {
  settings: { llmModel?: string | null } | null;
  status: {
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
};

export function OllamaSettingsCard() {
  const [data, setData] = useState<LlmSettingsPayload | null>(null);
  const [model, setModel] = useState("qwen2.5:7b");
  const [status, setStatus] = useState<"loading" | "idle" | "saving" | "error">("loading");
  const [error, setError] = useState("");

  async function load() {
    setStatus("loading");
    try {
      const response = await fetch("/api/settings/llm");
      const json = await response.json();
      if (!response.ok || !json.ok) throw new Error(json.error?.message ?? "Could not load LLM settings.");
      setData(json.data);
      setModel(json.data.status.model);
      setStatus("idle");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load LLM settings.");
      setStatus("error");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function save(nextModel: string) {
    setModel(nextModel);
    setStatus("saving");
    try {
      const response = await fetch("/api/settings/llm", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ llmModel: nextModel })
      });
      const json = await response.json();
      if (!response.ok || !json.ok) throw new Error(json.error?.message ?? "Could not save model.");
      setData(json.data);
      setStatus("idle");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save model.");
      setStatus("error");
    }
  }

  const ollama = data?.status;
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 font-semibold"><Cpu size={18} /> {copy.settings.ollama}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Use Docker + Ollama for local, low-cost AI extraction, analysis, and comparison.</p>
        </div>
        <button onClick={() => void load()} className="rounded-lg border border-line p-2 text-muted transition hover:bg-canvas" aria-label="Refresh Ollama status"><RefreshCw size={16} /></button>
      </div>

      {status === "error" ? <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-risk">{error}</p> : null}

      <div className="mt-5 grid gap-3 text-sm">
        <Row label={copy.settings.currentBaseUrl} value={ollama?.baseUrl ?? "http://localhost:11434"} />
        <label className="grid gap-2">
          <span className="font-medium">{copy.settings.currentModel}</span>
          <select value={model} onChange={(event) => void save(event.target.value)} className="h-11 rounded-lg border border-line bg-white px-3" disabled={status === "saving"}>
            {SUPPORTED_OLLAMA_MODELS.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <StatusRow label={copy.settings.connectionStatus} ok={Boolean(ollama?.running)} text={ollama?.running ? "Ollama is running" : copy.settings.offline} />
        <StatusRow label={copy.settings.modelStatus} ok={Boolean(ollama?.modelAvailable)} text={ollama?.modelAvailable ? "Selected model is available" : copy.settings.missingModel} />
      </div>

      {!ollama?.running ? <Command title={copy.settings.runCommand} command="pnpm ollama:up" /> : null}
      {ollama?.running && !ollama.modelAvailable ? <Command title={copy.settings.pullCommand} command={ollama.pullCommand} /> : null}
      {ollama?.availableModels?.length ? <p className="mt-4 text-xs text-muted">Installed models: {ollama.availableModels.join(", ")}</p> : null}
    </Card>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex items-center justify-between gap-4 rounded-lg bg-canvas px-3 py-2"><span className="text-muted">{label}</span><code className="text-xs">{value}</code></div>;
}

function StatusRow({ label, ok, text }: { label: string; ok: boolean; text: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-canvas px-3 py-2">
      <span className="text-muted">{label}</span>
      <span className={ok ? "inline-flex items-center gap-1 text-success" : "inline-flex items-center gap-1 text-accent"}>
        {ok ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />} {text}
      </span>
    </div>
  );
}

function Command({ title, command }: { title: string; command: string }) {
  return <div className="mt-4 rounded-lg border border-line bg-slate-950 p-3 text-sm text-white"><p className="text-slate-300">{title}</p><code className="mt-1 block overflow-x-auto">{command}</code></div>;
}
