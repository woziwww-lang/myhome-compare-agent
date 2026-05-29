import Link from "next/link";
import { Card } from "@/components/ui/card";
import { copy } from "@/lib/i18n";

export function AuthGuard({ children, signedIn = true }: { children: React.ReactNode; signedIn?: boolean }) {
  if (signedIn) return <>{children}</>;
  return (
    <Card className="mx-auto max-w-lg text-center">
      <h2 className="text-xl font-semibold">{copy.auth.requiredTitle}</h2>
      <p className="mt-2 text-sm text-muted">{copy.auth.requiredBody}</p>
      <Link href="/api/auth/signin" className="mt-5 inline-flex rounded-md bg-brand px-4 py-2 text-sm font-medium text-white">{copy.auth.signIn}</Link>
    </Card>
  );
}
