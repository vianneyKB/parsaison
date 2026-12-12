import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductGrid } from "@/components/product-card";
import { GridSkeleton, PageHeader } from "@/components/section";
import { getStore } from "@/lib/dokan";
import { getProducts } from "@/lib/woo";

export async function generateMetadata({ params }: PageProps<"/stores/[id]">): Promise<Metadata> {
  const { id } = await params;
  const store = await getStore(id);
  return { title: store?.name ?? "Store" };
}

export default function StorePage({ params }: PageProps<"/stores/[id]">) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6"><GridSkeleton /></div>}>
      <StoreContent params={params} />
    </Suspense>
  );
}

async function StoreContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const store = await getStore(id);
  if (!store) notFound();
  const ids = new Set(store.productIds);
  const products = (await getProducts()).filter((p) => ids.has(p.id));
  return (
    <>
      {store.banner ? (
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={store.banner} alt="" className="aspect-[4/1] w-full rounded-[var(--radius-card)] object-cover" />
        </div>
      ) : null}
      <PageHeader kicker="Store" title={store.name} intro={`${products.length} products${store.city ? ` · ${store.city}` : ""}`} />
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <ProductGrid products={products} />
      </div>
    </>
  );
}
