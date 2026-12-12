import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";
import { PageHeader } from "@/components/section";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <>
      <PageHeader title="Your cart" />
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <CartView />
      </div>
    </>
  );
}
