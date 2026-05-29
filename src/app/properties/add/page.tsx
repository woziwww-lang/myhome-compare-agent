import { AppShell } from "@/components/app/AppShell";
import { Card } from "@/components/ui/card";
import { AddPropertyUrlForm } from "@/components/property/AddPropertyUrlForm";
import { copy } from "@/lib/i18n";

export default function AddPropertyPage() {
  return (
    <AppShell>
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold">{copy.addProperty.title}</h1>
        <p className="mt-2 text-muted">{copy.addProperty.subtitle}</p>
        <Card className="mt-6"><AddPropertyUrlForm /></Card>
      </div>
    </AppShell>
  );
}
