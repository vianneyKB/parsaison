import { cacheLife, cacheTag } from "next/cache";
import { WC_STORE_URL } from "./config";
import { decodeEntities } from "./text";
import type { Category, Product } from "./types";

const API = `${WC_STORE_URL}/wp-json/wc/store/v1`;

/** Products that exist for plugin plumbing, not for sale. */
const HIDDEN_NAMES = new Set(["reverse withdrawal payment"]);

/* eslint-disable @typescript-eslint/no-explicit-any */
async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, { headers: { Accept: "application/json" } });
    if (!res.ok) {
      console.error(`[woo] ${path} -> ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`[woo] ${path} failed`, err);
    return null;
  }
}

function toMinor(value: string | undefined, unit: number): number {
  const n = Number(value ?? 0);
  return Number.isFinite(n) ? n / 10 ** unit : 0;
}

function mapProduct(p: any): Product {
  const unit = Number(p.prices?.currency_minor_unit ?? 2);
  const price = toMinor(p.prices?.price, unit);
  const regular = toMinor(p.prices?.regular_price, unit) || price;
  const sale = p.on_sale ? toMinor(p.prices?.sale_price, unit) : null;
  return {
    id: p.id,
    name: decodeEntities(p.name ?? ""),
    slug: p.slug,
    type: p.type,
    permalink: p.permalink,
    shortDescription: p.short_description ?? "",
    description: p.description ?? "",
    money: { price, regular, sale, symbol: decodeEntities(p.prices?.currency_symbol ?? "$") },
    onSale: Boolean(p.on_sale),
    images: (p.images ?? []).map((i: any) => ({ src: i.src, alt: decodeEntities(i.alt || p.name || "") })),
    categories: (p.categories ?? []).map((c: any) => ({ id: c.id, name: decodeEntities(c.name), slug: c.slug })),
    attributes: (p.attributes ?? []).map((a: any) => ({
      name: decodeEntities(a.name),
      taxonomy: a.taxonomy ?? "",
      hasVariations: Boolean(a.has_variations),
      terms: (a.terms ?? []).map((t: any) => ({ name: decodeEntities(t.name), slug: t.slug })),
    })),
    variations: (p.variations ?? []).map((v: any) => ({ id: v.id, attributes: v.attributes ?? [] })),
    inStock: Boolean(p.is_in_stock),
    stockText: decodeEntities(p.stock_availability?.text ?? ""),
    purchasable: Boolean(p.is_purchasable),
  };
}

function isListed(p: Product): boolean {
  return !HIDDEN_NAMES.has(p.name.toLowerCase()) && p.money.price > 0 && p.slug !== "";
}

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  const all: Product[] = [];
  for (let page = 1; page <= 5; page++) {
    const batch = await getJson<any[]>(`/products?per_page=100&page=${page}&orderby=date&order=desc`);
    if (!batch || batch.length === 0) break;
    all.push(...batch.map(mapProduct));
    if (batch.length < 100) break;
  }
  return all.filter(isListed);
}

export async function getProduct(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  const data = await getJson<any[]>(`/products/categories?per_page=100`);
  if (!data) return [];
  return data
    .filter((c) => c.count > 0 && c.slug !== "uncategorized")
    .map((c) => ({
      id: c.id,
      name: decodeEntities(c.name),
      slug: c.slug,
      parent: c.parent,
      count: c.count,
      image: c.image?.src ?? null,
    }));
}

/**
 * Categories worth showing as tiles: top-level ones that hold products, with the
 * first product image as a fallback picture. The live catalogue has English and
 * French trees side by side; both are kept until the catalogue is cleaned up.
 */
export async function getFeaturedCategories(): Promise<(Category & { cover: string | null })[]> {
  const [cats, products] = await Promise.all([getCategories(), getProducts()]);
  return cats
    .filter((c) => c.parent === 0)
    .sort((a, b) => b.count - a.count)
    .map((c) => ({
      ...c,
      cover: c.image ?? products.find((p) => p.categories.some((pc) => pc.id === c.id))?.images[0]?.src ?? null,
    }));
}

export async function getProductsInCategory(slug: string): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.categories.some((c) => c.slug === slug));
}
