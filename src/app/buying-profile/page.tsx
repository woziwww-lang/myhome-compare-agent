import { AppShell } from "@/components/app/AppShell";
import { Card } from "@/components/ui/card";
import { BuyingProfileForm } from "@/components/buying-profile/BuyingProfileForm";
import { copy } from "@/lib/i18n";

export default function BuyingProfilePage() {
  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-medium text-brand">Decision criteria</p>
          <h1 className="mt-2 text-3xl font-semibold">{copy.buyingProfile.title}</h1>
          <p className="mt-3 leading-7 text-muted">{copy.buyingProfile.subtitle}</p>
          <Card className="mt-6">
            <h2 className="font-semibold">{copy.buyingProfile.whyTitle}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{copy.buyingProfile.whyBody}</p>
          </Card>
        </div>
        <BuyingProfileForm />
      </div>
    </AppShell>
  );
}
