"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import type { Category, Product } from "@/lib/types";
import { ProductGrid } from "./product-card";
import { SearchIcon } from "./icons";

type Sort = "new" | "price-asc" | "price-desc";

export function ShopBrowser({ products, categories }: { products: Product[]; categories: Category[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const searchRef = useRef<HTMLInputElement>(null);

  const q = params.get("q") ?? "";
  const cat = params.get("cat") ?? "";
  const sort = (params.get("sort") as Sort) ?? "new";
  const sale = params.get("sale") === "1";

  useEffect(() => {
    if (params.get("focus") === "search") searchRef.current?.focus();
  }, [params]);

  function update(next: Record<string, string | null>) {
    const sp = new URLSearchParams(params.toString());
    sp.delete("focus");
    for (const [k, v] of Object.entries(next)) {
      if (v === null || v === "") sp.delete(k);
      else sp.set(k, v);
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = products.filter((p) => {
      if (cat && !p.categories.some((c) => c.slug === cat)) return false;
      if (sale && !p.onSale) return false;
      if (needle && !`${p.name} ${p.categories.map((c) => c.name).join(" ")}`.toLowerCase().includes(needle)) return false;
      return true;
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.money.price - b.money.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.money.price - a.money.price);
    return list;
  }, [products, q, cat, sort, sale]);

  const chips = categories.filter((c) => c.parent === 0);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
        <label className="relative block md:w-80">
          <span className="sr-only">Search products</span>
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            ref={searchRef}
            type="search"
            defaultValue={q}
            placeholder="Search dresses, hoodies, microwaves..."
            onChange={(e) => update({ q: e.target.value })}
            className="h-11 w-full rounded-[var(--radius-ui)] border border-line bg-card pl-9 pr-3 text-sm placeholder:text-muted focus:border-line-strong focus:outline-none"
          />
        </label>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-ink-2">
            <input type="checkbox" checked={sale} onChange={(e) => update({ sale: e.target.checked ? "1" : null })} className="size-4 accent-[var(--color-accent)]" />
            On sale
          </label>
          <label className="text-sm text-ink-2">
            <span className="sr-only">Sort by</span>
            <select
              value={sort}
              onChange={(e) => update({ sort: e.target.value === "new" ? null : e.target.value })}
              className="h-11 rounded-[var(--radius-ui)] border border-line bg-card px-3 text-sm text-ink"
            >
              <option value="new">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto py-5" role="group" aria-label="Filter by category">
        <Chip active={!cat} onClick={() => update({ cat: null })}>All</Chip>
        {chips.map((c) => (
          <Chip key={c.id} active={cat === c.slug} onClick={() => update({ cat: c.slug })}>
            {c.name}
          </Chip>
        ))}
      </div>

      <p className="mb-6 text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "product" : "products"}
      </p>
      <ProductGrid products={visible} />
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
        active ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink-2 hover:border-line-strong hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}
