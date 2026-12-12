"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/types";
import { useCart } from "./cart-provider";

function norm(s: string) {
  return s.toLowerCase().replace(/^pa_/, "").replace(/[^a-z0-9]/g, "");
}

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const variable = product.type === "variable" && product.variations.length > 0;
  const options = product.attributes.filter((a) => a.hasVariations);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const match = useMemo(() => {
    if (!variable) return null;
    if (options.some((o) => !selected[o.name])) return null;
    return (
      product.variations.find((v) =>
        v.attributes.every((va) => {
          const opt = options.find((o) => norm(o.name) === norm(va.name) || norm(o.taxonomy) === norm(va.name));
          if (!opt) return true;
          if (va.value === "") return true;
          // Global attributes report the term slug, local ones the raw value ("Dark Chocolate").
          const term = opt.terms.find((t) => t.slug === selected[opt.name]);
          return norm(va.value) === norm(selected[opt.name]) || (term ? norm(va.value) === norm(term.name) : false);
        }),
      ) ?? null
    );
  }, [variable, options, selected, product.variations]);

  const ready = variable ? match !== null : product.purchasable;
  const label = options.map((o) => selected[o.name] && `${o.name}: ${o.terms.find((t) => t.slug === selected[o.name])?.name ?? selected[o.name]}`).filter(Boolean).join(", ");

  function onAdd() {
    if (!ready) return;
    add({
      productId: product.id,
      variationId: match?.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.src,
      variationLabel: label || undefined,
      unitPrice: product.money.price,
      symbol: product.money.symbol,
      qty,
    });
    setAdded(true);
  }

  return (
    <div className="space-y-6">
      {options.map((o) => (
        <fieldset key={o.name}>
          <legend className="mb-2 text-sm font-medium capitalize">
            {o.name}
            {selected[o.name] ? <span className="ml-2 font-normal text-ink-2">{o.terms.find((t) => t.slug === selected[o.name])?.name}</span> : null}
          </legend>
          <div className="flex flex-wrap gap-2">
            {o.terms.map((t) => {
              const active = selected[o.name] === t.slug;
              return (
                <button
                  key={t.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelected((s) => ({ ...s, [o.name]: t.slug }));
                    setAdded(false);
                  }}
                  className={`min-w-11 rounded-[var(--radius-ui)] border px-3 py-2 text-sm transition-colors ${
                    active ? "border-ink bg-ink text-paper" : "border-line-strong bg-card text-ink hover:border-ink"
                  }`}
                >
                  {t.name}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {variable && options.every((o) => selected[o.name]) && !match ? (
        <p className="text-sm text-accent">That combination isn’t available. Please choose another.</p>
      ) : null}

      <div className="flex items-stretch gap-3">
        <label className="flex items-center rounded-[var(--radius-ui)] border border-line-strong bg-card">
          <span className="sr-only">Quantity</span>
          <button type="button" className="px-3 py-3 text-ink-2 hover:text-ink" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <input
            type="number"
            min={1}
            max={99}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))}
            className="w-10 bg-transparent text-center tabular-nums [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button type="button" className="px-3 py-3 text-ink-2 hover:text-ink" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))}>
            +
          </button>
        </label>
        <button
          type="button"
          onClick={onAdd}
          disabled={!ready}
          className="flex-1 rounded-[var(--radius-ui)] bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:bg-muted/50"
        >
          {ready ? "Add to cart" : variable ? `Choose ${options.map((o) => o.name.toLowerCase()).join(" and ")}` : "Not available"}
        </button>
      </div>

      <p className="text-sm text-ink-2" aria-live="polite">
        {added ? (
          <>
            Added to your cart.{" "}
            <Link href="/cart" className="font-medium text-accent underline underline-offset-4">
              View cart
            </Link>
          </>
        ) : null}
      </p>
    </div>
  );
}
