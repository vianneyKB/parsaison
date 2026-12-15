import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddToCart } from "@/components/add-to-cart";
import { Gallery } from "@/components/gallery";
import { PriceTag } from "@/components/price-tag";
import { ProductGrid } from "@/components/product-card";
import { Section } from "@/components/section";
import { getStoreForProduct } from "@/lib/dokan";
import { safeHtml, stripTags } from "@/lib/text";
import { getProduct, getProducts } from "@/lib/woo";

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: "Product" };
  const description = stripTags(p.shortDescription || p.description).slice(0, 160);
  return { title: p.name, description, openGraph: { images: p.images[0] ? [p.images[0].src] : [] } };
}

export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-10 sm:px-6 md:grid-cols-2">
      <div className="aspect-[4/5] animate-pulse rounded-[var(--radius-card)] bg-raised" />
      <div className="space-y-4">
        <div className="h-10 w-3/4 animate-pulse rounded bg-raised" />
        <div className="h-8 w-24 animate-pulse rounded bg-raised" />
      </div>
    </div>
  );
}

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const [store, all] = await Promise.all([getStoreForProduct(product.id), getProducts()]);
  const catIds = new Set(product.categories.map((c) => c.id));
  const related = all.filter((p) => p.id !== product.id && p.categories.some((c) => catIds.has(c.id))).slice(0, 4);
  const short = safeHtml(product.shortDescription);
  const long = safeHtml(product.description);
  const primaryCat = product.categories[0];

  return (
    <>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 pt-8 text-sm text-muted sm:px-6">
        <ol className="flex flex-wrap gap-2">
          <li><Link href="/shop" className="hover:text-ink">Shop</Link></li>
          {primaryCat ? (
            <li>
              <span aria-hidden="true">/ </span>
              <Link href={`/category/${primaryCat.slug}`} className="hover:text-ink">{primaryCat.name}</Link>
            </li>
          ) : null}
        </ol>
      </nav>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-6 sm:px-6 md:grid-cols-2 lg:gap-16">
        <Gallery images={product.images} name={product.name} />
        <div className="md:pt-4">
          {store ? (
            <Link href={`/stores/${store.slug}`} className="text-xs font-medium uppercase tracking-[0.14em] text-accent hover:text-accent-hover">
              Sold by {store.name}
            </Link>
          ) : null}
          <h1 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">{product.name}</h1>
          <div className="mt-5 flex items-center gap-4">
            <PriceTag money={product.money} size="lg" prefix={product.type === "variable" ? "from" : undefined} />
            {product.stockText ? <span className="text-sm text-ink-2">{product.stockText}</span> : null}
          </div>
          {short ? <div className="prose-ps mt-6 leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: short }} /> : null}
          <div className="mt-8">
            <AddToCart product={product} />
          </div>
          <ul className="mt-8 space-y-2 border-t border-line pt-6 text-sm text-ink-2">
            <li>Pay by card or mobile money (Paystack), bank transfer, or cash on delivery in Kinshasa.</li>
            <li>Delivery to DR Congo, South Africa, Zambia and Zimbabwe. We confirm the delivery date after you order.</li>
          </ul>
          {long && long !== short ? (
            <details className="group mt-6 border-t border-line pt-6" open>
              <summary className="cursor-pointer list-none text-sm font-medium">
                Details <span className="text-muted group-open:hidden">+</span>
              </summary>
              <div className="prose-ps mt-4 text-sm leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: long }} />
            </details>
          ) : null}
        </div>
      </div>
      {related.length > 0 ? (
        <Section title="You may also like" kicker="More like this">
          <ProductGrid products={related} />
        </Section>
      ) : null}
    </>
  );
}
