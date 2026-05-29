import { AppShell } from "@/components/app/AppShell";
import { Card } from "@/components/ui/card";
import { WeightEditor } from "@/components/compare/WeightEditor";
import { ComparisonTable } from "@/components/compare/ComparisonTable";
import { copy } from "@/lib/i18n";

export default function ComparePage() {
  return (
    <AppShell>
      <h1 className="text-3xl font-semibold">{copy.compare.title}</h1>
      <p className="mt-2 text-muted">{copy.compare.subtitle}</p>
      <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card><h2 className="font-semibold">{copy.compare.weights}</h2><div className="mt-4"><WeightEditor /></div></Card>
        <ComparisonTable />
      </div>
    </AppShell>
  );
}
