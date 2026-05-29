import Link from "next/link";

export function EmptyState({ title, body, primaryCta, href }: { title: string; body: string; primaryCta?: string; href?: string }) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-white p-8 text-center">
      <h3 className="font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-muted">{body}</p>
      {primaryCta && href ? <Link href={href} className="mt-5 inline-flex rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white">{primaryCta}</Link> : null}
    </div>
  );
}

export function LoadingCard() {
  return <div className="h-40 animate-pulse rounded-lg border border-line bg-white" />;
}

export function ErrorState({ message, action }: { message: string; action?: React.ReactNode }) {
  return <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-risk"><p>{message}</p>{action ? <div className="mt-3">{action}</div> : null}</div>;
}

export function AiSkeleton({ label = "Generating structured AI output" }: { label?: string }) {
  return (
    <div className="rounded-xl border border-line bg-white p-5 shadow-soft">
      <div className="h-5 w-48 animate-pulse rounded bg-slate-100" />
      <p className="mt-3 text-sm text-muted">{label}</p>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {[0, 1, 2, 3].map((item) => <div key={item} className="h-24 animate-pulse rounded-lg bg-slate-100" />)}
      </div>
      <div className="mt-4 h-16 animate-pulse rounded-lg bg-slate-100" />
    </div>
  );
}
