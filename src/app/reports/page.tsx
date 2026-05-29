import { AppShell } from "@/components/app/AppShell";
import { EmptyState } from "@/components/ui/states";
import { copy } from "@/lib/i18n";

export default function ReportsPage() {
  return <AppShell><h1 className="text-3xl font-semibold">{copy.reports.title}</h1><div className="mt-6"><EmptyState title={copy.reports.emptyTitle} body={copy.reports.emptyBody} /></div></AppShell>;
}
