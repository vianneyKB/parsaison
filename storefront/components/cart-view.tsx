"use client";

import Link from "next/link";
import { checkoutUrl } from "@/lib/checkout";
import { formatMoney } from "@/lib/format";
import { useCart } from "./cart-provider";

export function CartView() {
  const { lines, subtotal, setQty, remove, ready } = useCart();
  const symbol = lines[0]?.symbol ?? "$";

  if (!ready) return <div className="h-40 animate-pulse rounded-[var(--radius-card)] bg-raised" />;

  if (lines.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] border border-line bg-card px-6 py-14 text-center">
        <p className="font-display text-2xl">Your cart is empty</p>
        <p className="mt-2 text-ink-2">Find something you love in the shop.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-[var(--radius-ui)] bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <ul className="divide-y divide-line border-y border-line">
        {lines.map((l) => (
          <li key={l.key} className="flex gap-4 py-5">
            <Link href={`/product/${l.slug}`} className="block size-24 shrink-0 overflow-hidden rounded-[var(--radius-ui)] bg-raised">
              {l.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={l.image} alt="" className="h-full w-full object-contain p-1 mix-blend-multiply" />
              ) : null}
            </Link>
            <div className="flex flex-1 flex-col">
              <div className="flex justify-between gap-4">
                <div>
                  <Link href={`/product/${l.slug}`} className="font-medium hover:text-accent">{l.name}</Link>
                  {l.variationLabel ? <p className="mt-1 text-sm text-muted">{l.variationLabel}</p> : null}
                </div>
                <p className="font-medium tabular-nums">{formatMoney(l.unitPrice * l.qty, l.symbol)}</p>
              </div>
              <div className="mt-auto flex items-center gap-4 pt-3">
                <label className="flex items-center rounded-[var(--radius-ui)] border border-line-strong bg-card text-sm">
                  <span className="sr-only">Quantity for {l.name}</span>
                  <button type="button" className="px-2.5 py-1.5" aria-label="Decrease quantity" onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                  <span className="w-8 text-center tabular-nums">{l.qty}</span>
                  <button type="button" className="px-2.5 py-1.5" aria-label="Increase quantity" onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                </label>
                <button type="button" onClick={() => remove(l.key)} className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-[var(--radius-card)] border border-line bg-card p-6">
        <h2 className="font-medium">Order summary</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-ink-2">Subtotal</dt>
            <dd className="tabular-nums">{formatMoney(subtotal, symbol)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-2">Delivery</dt>
            <dd className="text-ink-2">Calculated at checkout</dd>
          </div>
        </dl>
        <a href={checkoutUrl(lines)} className="mt-6 block rounded-[var(--radius-ui)] bg-accent px-6 py-3 text-center text-sm font-medium text-white hover:bg-accent-hover">
          Checkout
        </a>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Secure checkout on parsaison.com: card and mobile money via Paystack, bank transfer, or cash on delivery.
        </p>
      </aside>
    </div>
  );
}
