import Link from "next/link";
import type { Product } from "@/lib/types";
import { PriceTag } from "./price-tag";

export function ProductCard({ product }: { product: Product }) {
  const img = product.images[0];
  const fromPrice = product.type === "variable";
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-raised">
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="h-full w-full object-contain p-4 mix-blend-multiply transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">No photo yet</div>
        )}
        {product.onSale ? (
          <span className="absolute left-3 top-3 rounded-full bg-card px-2.5 py-1 text-xs font-medium text-accent">Sale</span>
        ) : null}
        {!product.inStock || product.stockText.toLowerCase().includes("backorder") ? (
          <span className="absolute right-3 top-3 rounded-full bg-card/90 px-2.5 py-1 text-xs text-ink-2">On order</span>
        ) : null}
      </div>
      <div className="mt-3 space-y-2 px-0.5">
        <h3 className="line-clamp-2 text-[15px] font-medium leading-snug text-ink">{product.name}</h3>
        <PriceTag money={product.money} prefix={fromPrice ? "from" : undefined} />
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="rounded-[var(--radius-card)] border border-line bg-card px-6 py-10 text-center text-ink-2">
        Nothing to show here right now. Please check back soon.
      </p>
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
