import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHeader } from "@/components/section";
import { LINKS } from "@/lib/config";
import { getStores } from "@/lib/dokan";

export const metadata: Metadata = { title: "Stores", description: "The independent stores selling on Par Saison." };

export default function StoresPage() {
  return (
    <>
      <PageHeader kicker="Marketplace" title="Our stores" intro="Par Saison brings together independent sellers. Every order is paid and tracked on Par Saison, whichever store ships it." />
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <Suspense fallback={<div className="h-48 animate-pulse rounded-[var(--radius-card)] bg-raised" />}>
          <StoreList />
        </Suspense>
        <div className="mt-12 rounded-[var(--radius-card)] border border-line bg-card p-8">
          <h2 className="font-display text-2xl">Sell on Par Saison</h2>
          <p className="mt-2 max-w-xl text-ink-2">Open your own store, list your products and get paid through Par Saison.</p>
          <a href={LINKS.vendorOnboarding} className="mt-5 inline-block rounded-[var(--radius-ui)] bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-ink-2">
            Open a store
          </a>
        </div>
      </div>
    </>
  );
}

async function StoreList() {
  const stores = await getStores();
  if (stores.length === 0) return <p className="text-ink-2">Store profiles are coming soon.</p>;
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {stores.map((s) => (
        <li key={s.id}>
          <Link href={`/stores/${s.slug}`} className="group block overflow-hidden rounded-[var(--radius-card)] border border-line bg-card transition-colors hover:border-line-strong">
            <div className="aspect-[3/1] bg-raised">
              {s.banner ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.banner} alt="" className="h-full w-full object-cover" />
              ) : null}
            </div>
            <div className="p-5">
              <p className="font-display text-2xl">{s.name}</p>
              <p className="mt-1 text-sm text-muted">{s.productIds.length} products{s.city ? ` · ${s.city}` : ""}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
