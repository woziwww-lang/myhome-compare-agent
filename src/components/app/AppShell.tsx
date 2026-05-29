import Link from "next/link";
import { Home, Plus, Scale, Settings, SlidersHorizontal, FileText } from "lucide-react";
import { APP_NAME, LEGAL_DISCLAIMER } from "@/lib/constants";
import { copy } from "@/lib/i18n";

const nav = [
  { href: "/dashboard", label: copy.nav.dashboard, icon: Home },
  { href: "/properties/new", label: copy.nav.addProperty, icon: Plus },
  { href: "/compare", label: copy.nav.compare, icon: Scale },
  { href: "/buying-profile", label: copy.nav.buyingProfile, icon: SlidersHorizontal },
  { href: "/reports", label: copy.nav.reports, icon: FileText },
  { href: "/settings", label: copy.nav.settings, icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-10 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/dashboard" className="font-semibold text-ink">{APP_NAME}</Link>
          <nav className="hidden gap-1 md:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-canvas hover:text-ink">
                <item.icon size={16} /> {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      <footer className="mx-auto max-w-6xl px-4 pb-8 text-xs leading-5 text-muted">{LEGAL_DISCLAIMER}</footer>
    </div>
  );
}
