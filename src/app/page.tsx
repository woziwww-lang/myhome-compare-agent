import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { copy } from "@/lib/i18n";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-sm font-medium text-brand">{copy.landing.eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-ink md:text-6xl">{APP_NAME}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            {copy.landing.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/api/auth/signin" className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 font-medium text-white">{copy.landing.primaryCta} <ArrowRight size={18} /></Link>
            <Link href="/dashboard" className="rounded-md border border-line bg-white px-5 py-3 font-medium">{copy.landing.secondaryCta}</Link>
          </div>
          <div className="mt-8 flex items-start gap-3 rounded-lg border border-line bg-white p-4 text-sm text-muted">
            <Shield className="mt-0.5 text-brand" size={18} />
            <p>{copy.landing.compliance}</p>
          </div>
        </div>
        <Card className="p-4">
          <div className="grid gap-3">
            {["Station 6 min walk condo", "Detached home with parking", "Newer 3LDK south-facing"].map((title, index) => (
              <div key={title} className="rounded-md border border-line p-4">
                <div className="flex justify-between">
                  <p className="font-medium">{title}</p>
                  <span className="text-sm font-semibold text-brand">#{index + 1}</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-canvas"><div className="h-2 rounded-full bg-brand" style={{ width: `${82 - index * 12}%` }} /></div>
                <p className="mt-3 flex items-center gap-2 text-sm text-muted"><CheckCircle2 size={15} /> {copy.landing.example}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </main>
  );
}
