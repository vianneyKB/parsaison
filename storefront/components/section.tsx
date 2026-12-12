import Link from "next/link";

export function Section({ title, kicker, href, linkLabel, children }: { title: string; kicker?: string; href?: string; linkLabel?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          {kicker ? <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-accent">{kicker}</p> : null}
          <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        </div>
        {href ? (
          <Link href={href} className="shrink-0 text-sm font-medium text-ink-2 underline-offset-4 hover:text-ink hover:underline">
            {linkLabel ?? "View all"}
          </Link>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export function PageHeader({ title, intro, kicker }: { title: string; intro?: string; kicker?: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-4 pt-12 sm:px-6 sm:pt-16">
      {kicker ? <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-accent">{kicker}</p> : null}
      <h1 className="font-display text-4xl sm:text-5xl">{title}</h1>
      {intro ? <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-2">{intro}</p> : null}
    </div>
  );
}

export function GridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }).map((_, i) => (
        <li key={i}>
          <div className="aspect-[4/5] animate-pulse rounded-[var(--radius-card)] bg-raised" />
          <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-raised" />
          <div className="mt-2 h-6 w-16 animate-pulse rounded bg-raised" />
        </li>
      ))}
    </ul>
  );
}
