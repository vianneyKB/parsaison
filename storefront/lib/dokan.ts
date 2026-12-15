import { cacheLife, cacheTag } from "next/cache";
import { WC_STORE_URL } from "./config";
import { decodeEntities } from "./text";
import type { Store } from "./types";

const API = `${WC_STORE_URL}/wp-json/dokan/v1`;

/* eslint-disable @typescript-eslint/no-explicit-any */
async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, { headers: { Accept: "application/json" } });
    if (!res.ok) {
      console.error(`[dokan] ${path} -> ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`[dokan] ${path} failed`, err);
    return null;
  }
}

function cleanImage(src: unknown): string | null {
  if (typeof src !== "string" || !src) return null;
  // Dokan returns a Gravatar default when a vendor has no logo; treat it as none.
  if (src.includes("gravatar.com")) return null;
  return src;
}

export async function getStores(): Promise<Store[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("stores");
  const stores = await getJson<any[]>(`/stores?per_page=50`);
  if (!stores) return [];
  const withProducts = await Promise.all(
    stores.map(async (s) => {
      const products = (await getJson<any[]>(`/stores/${s.id}/products?per_page=100`)) ?? [];
      return {
        id: s.id,
        name: decodeEntities(s.store_name || "Store"),
        slug: String(s.id),
        banner: cleanImage(s.banner),
        avatar: cleanImage(s.gravatar),
        city: s.address?.city || null,
        country: s.address?.country || null,
        productIds: products.map((p) => p.id),
      } satisfies Store;
    }),
  );
  return withProducts.filter((s) => s.productIds.length > 0);
}

export async function getStore(id: string): Promise<Store | null> {
  const stores = await getStores();
  return stores.find((s) => s.slug === id) ?? null;
}

export async function getStoreForProduct(productId: number): Promise<Store | null> {
  const stores = await getStores();
  return stores.find((s) => s.productIds.includes(productId)) ?? null;
}
