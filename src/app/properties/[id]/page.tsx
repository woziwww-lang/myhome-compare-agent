import { AppShell } from "@/components/app/AppShell";
import { AIAnalysisCard } from "@/components/ai/AIAnalysisCard";
import { PropertyFactsGrid } from "@/components/property/PropertyFactsGrid";
import { Card } from "@/components/ui/card";
import { copy } from "@/lib/i18n";

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm text-muted">Property ID {id}</p>
          <h1 className="mt-2 text-3xl font-semibold">{copy.property.detailTitle}</h1>
          <div className="mt-6"><PropertyFactsGrid facts={{ price: null, address: null, station: null, layout: null, age: null, area: null }} /></div>
        </div>
        <Card>
          <h2 className="font-semibold">{copy.property.monthlyPayment}</h2>
          <p className="mt-3 text-3xl font-semibold text-brand">-- JPY / month</p>
          <p className="mt-2 text-sm text-muted">{copy.property.monthlyHelp}</p>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card><h3 className="font-semibold">{copy.property.publicData}</h3><p className="mt-2 text-sm text-muted">{copy.property.publicDataHelp}</p></Card>
        <AIAnalysisCard />
      </div>
    </AppShell>
  );
}
