"use client";

import { useState } from "react";
import { LinkIcon, Sparkles } from "lucide-react";
import { copy } from "@/lib/i18n";

export function AddPropertyUrlForm() {
  const [status, setStatus] = useState<"idle" | "extracting" | "fallback" | "done">("idle");
  const [url, setUrl] = useState("");

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("extracting");
    const response = await fetch("/api/properties/ingest-url", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url })
    });
    const json = await response.json();
    setStatus(json.data?.status === "fallback_required" ? "fallback" : "done");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="text-sm font-medium">{copy.addProperty.urlLabel}</label>
      <div className="flex gap-2">
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-line bg-white px-3 shadow-sm">
          <LinkIcon size={18} className="text-muted" />
          <input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://..." className="h-12 flex-1 outline-none" />
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 font-medium text-white transition hover:brightness-95">
          <Sparkles size={18} /> {copy.addProperty.extract}
        </button>
      </div>
      {status === "extracting" && (
        <div className="rounded-xl border border-line bg-white p-4 text-sm text-muted">
          <div className="h-4 w-48 animate-pulse rounded bg-slate-100" />
          <p className="mt-3 font-medium text-ink">{copy.addProperty.extracting}</p>
          <p className="mt-1">{copy.addProperty.extractingBody}</p>
        </div>
      )}
      {status === "fallback" && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-medium text-ink">{copy.addProperty.fallbackTitle}</p>
          <p className="mt-1 text-sm text-muted">{copy.addProperty.fallbackBody}</p>
          <textarea className="mt-3 min-h-44 w-full rounded-lg border border-line bg-white p-3 outline-none" placeholder={copy.addProperty.fallbackPlaceholder} />
        </div>
      )}
      {status === "done" && <p className="text-sm text-brand">{copy.addProperty.previewReady}</p>}
    </form>
  );
}
