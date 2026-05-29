"use client";

import { DEFAULT_WEIGHTS } from "@/lib/constants";

const labels: Record<keyof typeof DEFAULT_WEIGHTS, string> = {
  priceFit: "Price fit",
  monthlyPayment: "Monthly payment pressure",
  commute: "Commute convenience",
  lifestyle: "Lifestyle fit",
  assetValue: "Asset value",
  disasterRisk: "Disaster risk",
  neighborhood: "Neighborhood convenience",
  maintenanceRisk: "Maintenance risk"
};

export function WeightEditor({ values = DEFAULT_WEIGHTS }: { values?: typeof DEFAULT_WEIGHTS }) {
  return (
    <div className="space-y-3">
      {Object.entries(values).map(([key, value]) => (
        <label key={key} className="grid grid-cols-[1fr_160px_40px] items-center gap-3 text-sm">
          <span>{labels[key as keyof typeof DEFAULT_WEIGHTS]}</span>
          <input type="range" min="0" max="40" defaultValue={value} className="accent-brand" />
          <span className="text-muted">{value}%</span>
        </label>
      ))}
    </div>
  );
}
