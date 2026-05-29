import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, ShieldAlert, Train } from "lucide-react";
import { Card } from "@/components/ui/card";
import { copy } from "@/lib/i18n";

type Props = {
  property: {
    id: string;
    title: string;
    price?: number | null;
    address?: string | null;
    nearestStation?: string | null;
    walkMinutes?: number | null;
    layout?: string | null;
    extractionConfidence?: number | null;
  };
};

export function PropertyCard({ property }: Props) {
  return (
    <Card className="group transition hover:-translate-y-0.5 hover:shadow-lift">
      <Link href={`/properties/${property.id}`}>
        <div className="aspect-[16/9] rounded-md bg-gradient-to-br from-emerald-50 via-white to-amber-50" />
        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="line-clamp-2 font-semibold">{property.title}</h3>
            <p className="mt-2 text-xl font-semibold text-brand">{property.price ? `JPY ${Math.round(property.price / 10000).toLocaleString()} man` : copy.property.priceUnknown}</p>
          </div>
          <span className="rounded-full bg-brandSoft px-2 py-1 text-xs font-medium text-brand">{Math.round((property.extractionConfidence ?? 0) * 100)}% confidence</span>
        </div>
        <div className="mt-3 space-y-1 text-sm text-muted">
          <p className="flex items-center gap-2"><MapPin size={15} />{property.address ?? copy.property.addressUnknown}</p>
          <p className="flex items-center gap-2"><Train size={15} />{property.nearestStation ?? copy.property.stationUnknown} {property.walkMinutes ? `${property.walkMinutes} min walk` : ""}</p>
          <p>{property.layout ?? copy.property.layoutUnknown}</p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm">
          <span className="inline-flex items-center gap-1 text-muted"><ShieldAlert size={15} /> Risk pending</span>
          <span className="inline-flex items-center gap-1 font-medium text-brand"><BadgeCheck size={15} /> Review <ArrowRight className="transition group-hover:translate-x-0.5" size={15} /></span>
        </div>
      </Link>
    </Card>
  );
}
