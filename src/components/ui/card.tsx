import { cn } from "@/lib/ui";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <section className={cn("rounded-xl border border-line bg-surface p-5 shadow-soft", className)}>{children}</section>;
}
