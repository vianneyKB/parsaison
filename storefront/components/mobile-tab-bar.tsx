"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./cart-provider";
import { BagIcon, HomeIcon, MenuIcon, SearchIcon, GridIcon } from "./icons";
import { useMenu } from "./menu-context";

/** Thumb-reach navigation for phones. Hidden from lg up, where the header nav shows. */
export function MobileTabBar() {
  return <TabBar pathname={usePathname()} />;
}

export function TabBar({ pathname }: { pathname: string | null }) {
  const { count, ready } = useCart();
  const { open, setOpen } = useMenu();
  const is = (p: string) => !open && (p === "/" ? pathname === "/" : pathname?.startsWith(p));
  const item = "flex flex-1 flex-col items-center justify-center gap-1 text-[11px] font-medium";
  const tone = (active: boolean | undefined) => (active ? "text-accent" : "text-ink-2");

  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <ul className="mx-auto flex h-16 max-w-lg">
        <li className="flex flex-1">
          <Link href="/" className={`${item} ${tone(is("/"))}`} aria-current={is("/") ? "page" : undefined}>
            <HomeIcon />Home
          </Link>
        </li>
        <li className="flex flex-1">
          <Link href="/shop" className={`${item} ${tone(is("/shop") || is("/category") || is("/product"))}`}>
            <GridIcon />Shop
          </Link>
        </li>
        <li className="flex flex-1">
          <Link href="/shop?focus=search" className={`${item} text-ink-2`}>
            <SearchIcon />Search
          </Link>
        </li>
        <li className="flex flex-1">
          <Link href="/cart" className={`${item} ${tone(is("/cart"))}`} aria-label={`Cart, ${count} items`}>
            <span className="relative">
              <BagIcon />
              {ready && count > 0 ? (
                <span className="absolute -right-2.5 -top-1.5 flex min-w-4.5 items-center justify-center rounded-full bg-accent px-1 text-[10px] leading-4 text-white tabular-nums">
                  {count}
                </span>
              ) : null}
            </span>
            Cart
          </Link>
        </li>
        <li className="flex flex-1">
          <button type="button" onClick={() => setOpen(true)} aria-expanded={open} className={`${item} ${tone(open)}`}>
            <MenuIcon />Menu
          </button>
        </li>
      </ul>
    </nav>
  );
}
