import { copy } from "@/lib/i18n";

export function PropertyFactsGrid({ facts }: { facts: Record<string, string | number | null | undefined> }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(facts).map(([key, value]) => (
        <div key={key} className="rounded-md border border-line bg-white p-3">
          <dt className="text-xs uppercase tracking-wide text-muted">{key}</dt>
          <dd className="mt-1 font-medium">{value ?? copy.common.unknown}</dd>
        </div>
      ))}
    </dl>
  );
}
