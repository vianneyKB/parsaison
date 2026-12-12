import Link from "next/link";
import { Suspense } from "react";
import { GridSkeleton, Section } from "@/components/section";
import { ProductGrid } from "@/components/product-card";
import { PriceTag } from "@/components/price-tag";
import { getStores } from "@/lib/dokan";
import { getFeaturedCategories, getProducts } from "@/lib/woo";

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<HeroShell />}>
        <Hero />
      </Suspense>

      <Section title="Shop by category" kicker="Browse">
        <Suspense fallback={<div className="h-40 animate-pulse rounded-[var(--radius-card)] bg-raised" />}>
          <CategoryTiles />
        </Suspense>
      </Section>

      <Section title="New in" kicker="Just arrived" href="/shop" linkLabel="Shop all">
        <Suspense fallback={<GridSkeleton />}>
          <NewIn />
        </Suspense>
      </Section>

      <Section title="Shop by store" kicker="Independent sellers" href="/stores" linkLabel="All stores">
        <Suspense fallback={<div className="h-28 animate-pulse rounded-[var(--radius-card)] bg-raised" />}>
          <StoreStrip />
        </Suspense>
      </Section>

      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="grid overflow-hidden rounded-[var(--radius-card)] bg-ink text-paper md:grid-cols-2">
          <div className="p-8 sm:p-12">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-kraft">Can’t find it here?</p>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl">We buy it for you</h2>
            <p className="mt-4 max-w-md leading-relaxed text-paper/80">
              Send us a link from SHEIN or any online shop. We place the order, ship it to you and keep you updated until it arrives.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/we-buy-it-for-you" className="rounded-[var(--radius-ui)] bg-paper px-5 py-3 text-sm font-medium text-ink hover:bg-kraft">
                How it works
              </Link>
            </div>
          </div>
          <div className="hidden border-l border-paper/10 p-12 md:flex md:flex-col md:justify-center">
            <ol className="space-y-6 text-paper/85">
              {["Share the product link and size", "Get a quote in US dollars", "Pay by card, mobile money or transfer", "We deliver it to your door"].map((step, i) => (
                <li key={step} className="flex items-baseline gap-4">
                  <span className="font-display text-2xl text-kraft tabular-nums">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <TrustRow />
    </>
  );
}

function HeroShell() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
        <HeroCopy />
        <div className="aspect-[4/5] animate-pulse rounded-[var(--radius-card)] bg-raised" />
      </div>
    </section>
  );
}

function HeroCopy() {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">Par Saison</p>
      <h1 className="font-display mt-4 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">Curated for every season</h1>
      <p className="font-display mt-3 text-xl italic text-ink-2">Des collections pour chaque saison.</p>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-2">
        Fashion, home and everyday essentials from independent stores, delivered across DR Congo, South Africa, Zambia and Zimbabwe.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="rounded-[var(--radius-ui)] bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover">
          Shop the collection
        </Link>
        <Link href="/stores" className="rounded-[var(--radius-ui)] border border-line-strong px-6 py-3 text-sm font-medium text-ink hover:bg-card">
          Meet the stores
        </Link>
      </div>
    </div>
  );
}

async function Hero() {
  const products = await getProducts();
  const pick = products.find((p) => p.onSale && p.images[0]) ?? products.find((p) => p.images[0]);
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr]">
        <HeroCopy />
        {pick ? (
          <Link href={`/product/${pick.slug}`} className="group relative block">
            <div className="aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-raised">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pick.images[0].src} alt={pick.images[0].alt} className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.02]" />
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-[var(--radius-ui)] bg-card/95 px-4 py-3 backdrop-blur">
              <span className="line-clamp-1 text-sm font-medium">{pick.name}</span>
              <PriceTag money={pick.money} />
            </div>
          </Link>
        ) : (
          <div className="aspect-[4/5] rounded-[var(--radius-card)] bg-raised" />
        )}
      </div>
    </section>
  );
}

async function CategoryTiles() {
  const cats = (await getFeaturedCategories()).slice(0, 6);
  if (cats.length === 0) return <p className="text-ink-2">Categories are on their way.</p>;
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {cats.map((c) => (
        <li key={c.id}>
          <Link href={`/category/${c.slug}`} className="group block">
            <div className="aspect-square overflow-hidden rounded-[var(--radius-card)] bg-raised">
              {c.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.cover} alt="" loading="lazy" className="h-full w-full object-contain p-3 mix-blend-multiply transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]" />
              ) : null}
            </div>
            <p className="mt-3 text-sm font-medium">{c.name}</p>
            <p className="text-xs text-muted">{c.count} {c.count === 1 ? "item" : "items"}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function NewIn() {
  const products = (await getProducts()).slice(0, 8);
  return <ProductGrid products={products} />;
}

async function StoreStrip() {
  const stores = await getStores();
  if (stores.length === 0) return <p className="text-ink-2">Store profiles are coming soon.</p>;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stores.map((s) => (
        <li key={s.id}>
          <Link href={`/stores/${s.slug}`} className="flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-card p-5 transition-colors hover:border-line-strong">
            <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-raised font-display text-xl text-ink-2">
              {s.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.avatar} alt="" className="h-full w-full object-cover" />
              ) : (
                s.name.charAt(0)
              )}
            </span>
            <span>
              <span className="block font-medium">{s.name}</span>
              <span className="block text-sm text-muted">{s.productIds.length} products{s.city ? ` · ${s.city}` : ""}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function TrustRow() {
  const items = [
    ["Card and mobile money", "Secure payments through Paystack."],
    ["Bank transfer", "Pay directly to our account, we confirm by email."],
    ["Cash on delivery", "Available in Kinshasa."],
    ["Four countries", "DR Congo, South Africa, Zambia, Zimbabwe."],
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
      <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([title, body]) => (
          <li key={title} className="bg-card p-6">
            <p className="font-medium">{title}</p>
            <p className="mt-1 text-sm text-ink-2">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
