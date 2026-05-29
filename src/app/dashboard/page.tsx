import Link from "next/link";
import { Plus, Scale } from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/states";
import { copy } from "@/lib/i18n";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{copy.dashboard.title}</h1>
          <p className="mt-2 text-muted">{copy.dashboard.subtitle}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/properties/new" className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-white"><Plus size={18} /> {copy.nav.addProperty}</Link>
          <Link href="/compare" className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2"><Scale size={18} /> Quick Compare</Link>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {["Saved properties", "Recent analyses", "Reports", copy.dashboard.preferenceCompletion].map((label) => (
          <Card key={label}><p className="text-sm text-muted">{label}</p><p className="mt-2 text-3xl font-semibold">0</p></Card>
        ))}
      </div>
      <div className="mt-8"><EmptyState title={copy.dashboard.emptyTitle} body={copy.dashboard.emptyBody} primaryCta={copy.nav.addProperty} href="/properties/new" /></div>
    </AppShell>
  );
}
