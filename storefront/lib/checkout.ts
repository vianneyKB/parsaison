import { WC_STORE_URL } from "./config";

export type CartLine = {
  key: string;
  productId: number;
  variationId?: number;
  slug: string;
  name: string;
  image?: string;
  variationLabel?: string;
  unitPrice: number;
  symbol: string;
  qty: number;
};

/**
 * Hands the cart to WooCommerce on parsaison.com, where Paystack, bank transfer and
 * cash on delivery run. `ps_cart` is read by the mu-plugin in
 * wordpress/mu-plugins/ps-cart-handoff.php, which fills the Woo cart and redirects to
 * /checkout/. Until that plugin is installed, the native `add-to-cart` parameter still
 * adds the first line, so checkout degrades instead of breaking.
 */
export function checkoutUrl(lines: CartLine[]): string {
  if (lines.length === 0) return `${WC_STORE_URL}/cart/`;
  const first = lines[0];
  const params = new URLSearchParams({
    ps_cart: lines.map((l) => `${l.variationId ?? l.productId}:${l.qty}`).join(","),
    "add-to-cart": String(first.variationId ?? first.productId),
    quantity: String(first.qty),
  });
  return `${WC_STORE_URL}/?${params.toString()}`;
}
