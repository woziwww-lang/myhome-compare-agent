import { AppShell } from "@/components/app/AppShell";
import { Card } from "@/components/ui/card";
import { OllamaSettingsCard } from "@/components/settings/OllamaSettingsCard";
import { copy } from "@/lib/i18n";

export default function SettingsPage() {
  return (
    <AppShell>
      <div>
        <h1 className="text-3xl font-semibold">{copy.settings.title}</h1>
        <p className="mt-2 max-w-2xl text-muted">{copy.settings.subtitle}</p>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <OllamaSettingsCard />
        <Card>
          <h2 className="font-semibold">{copy.settings.language}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{copy.settings.languageHelp}</p>
          <select disabled className="mt-4 h-11 w-full rounded-lg border border-line bg-canvas px-3 text-muted">
            <option>English</option>
          </select>
        </Card>
        {[copy.settings.account, copy.settings.mlit, copy.settings.privacy].map((title) => (
          <Card key={title}><h2 className="font-semibold">{title}</h2><p className="mt-2 text-sm text-muted">Configuration-ready MVP section. Detailed controls will be added when authentication, MLIT production keys, and data deletion workflows are enabled.</p></Card>
        ))}
      </div>
    </AppShell>
  );
}
