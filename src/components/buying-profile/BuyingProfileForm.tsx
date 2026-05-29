"use client";

import { useEffect, useMemo, useState } from "react";
import { DEFAULT_WEIGHTS } from "@/lib/constants";
import { copy } from "@/lib/i18n";

type Status = "idle" | "loading" | "saving" | "saved" | "error";

const lifestyleFields = [
  ["needParking", "Need parking"],
  ["preferQuietArea", "Prefer a quiet area"],
  ["preferSupermarketNearby", "Prefer supermarket nearby"],
  ["preferParkNearby", "Prefer park nearby"],
  ["preferHospitalNearby", "Prefer hospital nearby"],
  ["preferSchoolNearby", "Prefer school nearby"]
] as const;

export function BuyingProfileForm() {
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [form, setForm] = useState<Record<string, string | number | boolean>>({
    loanYears: 35,
    interestRate: 0.7,
    riskTolerance: "medium",
    familySize: 2,
    ...Object.fromEntries(lifestyleFields.map(([key]) => [key, false])),
    ...Object.fromEntries(Object.entries(DEFAULT_WEIGHTS).map(([key, value]) => [`weight_${key}`, value]))
  });

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch("/api/preferences");
        const json = await response.json();
        if (!response.ok || !json.ok) throw new Error(json.error?.message ?? "Could not load Buying Profile.");
        const data = json.data;
        if (data) {
          const lifestyle = data.lifestyleJson ? JSON.parse(data.lifestyleJson) : {};
          const weights = data.importanceWeightsJson ? JSON.parse(data.importanceWeightsJson) : DEFAULT_WEIGHTS;
          setForm((current) => ({
            ...current,
            budgetMax: data.budgetMax ?? "",
            downPayment: data.downPayment ?? "",
            loanYears: data.loanYears ?? 35,
            interestRate: data.interestRate ?? 0.7,
            monthlyPaymentMax: data.monthlyPaymentMax ?? "",
            workLocation: data.workLocation ?? "",
            nearestPreferredStation: data.nearestPreferredStation ?? "",
            maxCommuteMinutes: data.maxCommuteMinutes ?? "",
            maxTransfers: data.maxTransfers ?? "",
            familySize: data.familySize ?? "",
            riskTolerance: data.riskTolerance ?? "medium",
            ...lifestyle,
            ...Object.fromEntries(Object.entries(weights).map(([key, value]) => [`weight_${key}`, value as number]))
          }));
          setLastUpdated(new Date(data.updatedAt).toLocaleString());
        }
        setStatus("idle");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load Buying Profile.");
        setStatus("error");
      }
    }
    void load();
  }, []);

  const weights = useMemo(
    () => Object.fromEntries(Object.keys(DEFAULT_WEIGHTS).map((key) => [key, Number(form[`weight_${key}`] || 0)])),
    [form]
  );

  function update(key: string, value: string | number | boolean) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("saving");
    setError("");
    const payload = {
      budgetMax: numberOrNull(form.budgetMax),
      downPayment: numberOrNull(form.downPayment),
      loanYears: Number(form.loanYears || 35),
      interestRate: Number(form.interestRate || 0.7),
      monthlyPaymentMax: numberOrNull(form.monthlyPaymentMax),
      workLocation: stringOrNull(form.workLocation),
      nearestPreferredStation: stringOrNull(form.nearestPreferredStation),
      maxCommuteMinutes: numberOrNull(form.maxCommuteMinutes),
      maxTransfers: numberOrNull(form.maxTransfers),
      familySize: numberOrNull(form.familySize),
      riskTolerance: String(form.riskTolerance || "medium"),
      lifestyleJson: Object.fromEntries(lifestyleFields.map(([key]) => [key, Boolean(form[key])])),
      toleranceJson: {
        disasterRiskTolerance: String(form.riskTolerance || "medium"),
        oldBuildingTolerance: "medium",
        repairCostTolerance: "medium",
        resaleRiskTolerance: "medium"
      },
      importanceWeightsJson: weights
    };
    try {
      const response = await fetch("/api/preferences", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await response.json();
      if (!response.ok || !json.ok) throw new Error(json.error?.message ?? "Could not save Buying Profile.");
      setLastUpdated(new Date(json.data.updatedAt).toLocaleString());
      setStatus("saved");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save Buying Profile.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {status === "error" ? <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-risk">{error}</p> : null}
      {lastUpdated ? <p className="text-sm text-muted">{copy.buyingProfile.lastUpdated}: {lastUpdated}</p> : null}

      <Section title={copy.buyingProfile.budget}>
        <Field label="Max purchase price" value={form.budgetMax} onChange={(value) => update("budgetMax", value)} suffix="JPY" />
        <Field label="Down payment" value={form.downPayment} onChange={(value) => update("downPayment", value)} suffix="JPY" />
        <Field label="Loan years" value={form.loanYears} onChange={(value) => update("loanYears", value)} />
        <Field label="Assumed interest rate" value={form.interestRate} onChange={(value) => update("interestRate", value)} suffix="%" />
        <Field label="Max monthly payment" value={form.monthlyPaymentMax} onChange={(value) => update("monthlyPaymentMax", value)} suffix="JPY" />
      </Section>

      <Section title={copy.buyingProfile.commute}>
        <Field label="Work location" value={form.workLocation} onChange={(value) => update("workLocation", value)} type="text" />
        <Field label="Preferred station" value={form.nearestPreferredStation} onChange={(value) => update("nearestPreferredStation", value)} type="text" />
        <Field label="Max commute minutes" value={form.maxCommuteMinutes} onChange={(value) => update("maxCommuteMinutes", value)} />
        <Field label="Max transfer count" value={form.maxTransfers} onChange={(value) => update("maxTransfers", value)} />
      </Section>

      <Section title={copy.buyingProfile.lifestyle}>
        <Field label="Family size" value={form.familySize} onChange={(value) => update("familySize", value)} />
        <div className="grid gap-3 sm:grid-cols-2">
          {lifestyleFields.map(([key, label]) => (
            <label key={key} className="flex items-center gap-3 rounded-lg border border-line bg-white p-3 text-sm">
              <input type="checkbox" checked={Boolean(form[key])} onChange={(event) => update(key, event.target.checked)} className="size-4 accent-brand" />
              {label}
            </label>
          ))}
        </div>
      </Section>

      <Section title={copy.buyingProfile.riskTolerance}>
        <label className="text-sm font-medium">
          Overall risk tolerance
          <select value={String(form.riskTolerance)} onChange={(event) => update("riskTolerance", event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-line bg-white px-3">
            <option value="low">Low risk tolerance</option>
            <option value="medium">Medium risk tolerance</option>
            <option value="high">High risk tolerance</option>
          </select>
        </label>
      </Section>

      <Section title={copy.buyingProfile.rankingWeights}>
        {Object.entries(DEFAULT_WEIGHTS).map(([key]) => (
          <label key={key} className="grid gap-2 text-sm sm:grid-cols-[220px_1fr_48px] sm:items-center">
            <span className="capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
            <input type="range" min="0" max="40" value={Number(form[`weight_${key}`] ?? 0)} onChange={(event) => update(`weight_${key}`, Number(event.target.value))} className="accent-brand" />
            <span className="text-muted">{Number(form[`weight_${key}`] ?? 0)}%</span>
          </label>
        ))}
      </Section>

      <div className="sticky bottom-4 flex items-center justify-between rounded-xl border border-line bg-white/95 p-4 shadow-lift backdrop-blur">
        <p className="text-sm text-muted">{status === "saved" ? "Buying Profile saved and ready for AI analysis." : "Save once and reuse it across analysis and comparisons."}</p>
        <button disabled={status === "saving" || status === "loading"} className="rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50">
          {status === "saving" ? copy.common.saving : copy.common.save}
        </button>
      </div>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-xl border border-line bg-white p-5 shadow-soft"><h2 className="font-semibold">{title}</h2><div className="mt-4 grid gap-4 md:grid-cols-2">{children}</div></section>;
}

function Field({ label, value, onChange, suffix, type = "number" }: { label: string; value: unknown; onChange: (value: string) => void; suffix?: string; type?: "number" | "text" }) {
  return (
    <label className="text-sm font-medium">
      {label}
      <div className="mt-2 flex h-11 items-center rounded-lg border border-line bg-white px-3">
        <input type={type} value={String(value ?? "")} onChange={(event) => onChange(event.target.value)} className="min-w-0 flex-1 outline-none" />
        {suffix ? <span className="text-xs text-muted">{suffix}</span> : null}
      </div>
    </label>
  );
}

function numberOrNull(value: unknown) {
  const number = Number(value);
  return Number.isFinite(number) && value !== "" ? number : null;
}

function stringOrNull(value: unknown) {
  const text = String(value ?? "").trim();
  return text ? text : null;
}
