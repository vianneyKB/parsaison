import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductGrid } from "@/components/product-card";
import { GridSkeleton, PageHeader } from "@/components/section";
import { getCategories, getProductsInCategory } from "@/lib/woo";

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = (await getCategories()).find((c) => c.slug === slug);
  return { title: cat?.name ?? "Category" };
}

export default function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6"><GridSkeleton /></div>}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [cats, products] = await Promise.all([getCategories(), getProductsInCategory(slug)]);
  const cat = cats.find((c) => c.slug === slug);
  if (!cat && products.length === 0) notFound();
  return (
    <>
      <PageHeader kicker="Category" title={cat?.name ?? slug} intro={`${products.length} ${products.length === 1 ? "product" : "products"}`} />
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <ProductGrid products={products} />
      </div>
    </>
  );
}
