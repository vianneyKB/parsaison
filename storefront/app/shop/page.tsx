import type { Metadata } from "next";
import { Suspense } from "react";
import { GridSkeleton, PageHeader } from "@/components/section";
import { ShopBrowser } from "@/components/shop-browser";
import { getCategories, getProducts } from "@/lib/woo";

export const metadata: Metadata = { title: "Shop all", description: "Browse every product on Par Saison." };

export default function ShopPage() {
  return (
    <>
      <PageHeader kicker="Shop" title="Everything in store" intro="Fashion, home, appliances and essentials from our stores. Prices in US dollars." />
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <Suspense fallback={<GridSkeleton count={12} />}>
          <ShopData />
        </Suspense>
      </div>
    </>
  );
}

async function ShopData() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  return <ShopBrowser products={products} categories={categories} />;
}
