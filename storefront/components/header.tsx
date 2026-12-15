"use client";

import Link from "next/link";
import { LINKS } from "@/lib/config";
import { useCart } from "./cart-provider";
import { BagIcon, MenuIcon, SearchIcon, UserIcon } from "./icons";
import { useMenu } from "./menu-context";

export const NAV = [
  { href: "/shop", label: "Shop all" },
  { href: "/category/femme", label: "Women" },
  { href: "/category/accessories", label: "Men's basics" },
  { href: "/category/home-furniture", label: "Home" },
  { href: "/category/household-essentials", label: "Appliances" },
  { href: "/stores", label: "Stores" },
  { href: "/we-buy-it-for-you", label: "We buy it for you" },
];

export function Header() {
  const { count, ready } = useCart();
  const { open, setOpen } = useMenu();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur">
      <div className="bg-ink text-center text-xs text-paper/85">
        <p className="mx-auto max-w-7xl px-4 py-2">Delivering to DR Congo, South Africa, Zambia and Zimbabwe. Pay by card, mobile money, bank transfer or cash.</p>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <button
          type="button"
          className="-ml-2 rounded-[var(--radius-ui)] p-2 lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <MenuIcon />
        </button>
        <Link href="/" className="font-display text-2xl text-ink">
          Par Saison
        </Link>
        <nav aria-label="Main" className="ml-8 hidden lg:block">
          <ul className="flex items-center gap-6 text-sm font-medium text-ink-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <Link href="/shop?focus=search" aria-label="Search products" className="rounded-[var(--radius-ui)] p-2 text-ink-2 hover:text-ink">
            <SearchIcon />
          </Link>
          <a href={LINKS.account} aria-label="My account" className="hidden rounded-[var(--radius-ui)] p-2 text-ink-2 hover:text-ink sm:block">
            <UserIcon />
          </a>
          <Link href="/cart" aria-label={`Cart, ${count} items`} className="relative rounded-[var(--radius-ui)] p-2 text-ink-2 hover:text-ink">
            <BagIcon />
            {ready && count > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-medium text-white tabular-nums">
                {count}
              </span>
            ) : null}
          </Link>
        </div>
      </div>

    </header>
  );
}
