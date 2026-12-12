"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LINKS } from "@/lib/config";
import { CloseIcon, SearchIcon } from "./icons";

const SHOP_LINKS = [
  { href: "/shop", label: "Shop all" },
  { href: "/category/femme", label: "Women" },
  { href: "/category/accessories", label: "Men's basics" },
  { href: "/category/home-furniture", label: "Home and bedroom" },
  { href: "/category/household-essentials", label: "Appliances" },
  { href: "/shop?sale=1", label: "On sale" },
];

const MORE_LINKS = [
  { href: "/stores", label: "Stores" },
  { href: "/we-buy-it-for-you", label: "We buy it for you" },
  { href: "/faq", label: "Help and FAQ" },
  { href: "/contact", label: "Contact us" },
];

/**
 * Full-height menu sheet. Rendered into <body> through a portal: the sticky header uses
 * backdrop-blur, which makes it the containing block for fixed children and used to
 * squash the old drawer into the header's height.
 */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- portals need document, so wait for mount
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    // Focus the close button, not the search box, so phones don't pop the keyboard open.
    panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>("a, button, input");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, onClose]);

  if (!mounted) return null;

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchRef.current?.value.trim() ?? "";
    onClose();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  return createPortal(
    <div
      className={`fixed inset-0 z-[60] lg:hidden ${open ? "visible" : "invisible"}`}
      aria-hidden={!open}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close menu"
        onClick={onClose}
        className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) onClose();
        }}
        className={`absolute inset-y-0 left-0 flex w-[88vw] max-w-sm flex-col bg-card shadow-2xl transition-transform duration-300 ease-[var(--ease-out-soft)] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
          <span className="font-display text-2xl">Par Saison</span>
          <button type="button" data-autofocus onClick={onClose} aria-label="Close menu" className="-mr-2 flex size-11 items-center justify-center rounded-full hover:bg-raised">
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <form onSubmit={onSearch} role="search" className="px-5 pt-5">
            <label className="relative block">
              <span className="sr-only">Search products</span>
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                ref={searchRef}
                type="search"
                enterKeyHint="search"
                placeholder="Search the shop"
                className="h-12 w-full rounded-[var(--radius-ui)] border border-line bg-paper pl-10 pr-3 text-base placeholder:text-muted focus:border-line-strong focus:outline-none"
              />
            </label>
          </form>

          <MenuGroup title="Shop">
            {SHOP_LINKS.map((l) => (
              <MenuLink key={l.href} href={l.href}>{l.label}</MenuLink>
            ))}
          </MenuGroup>

          <MenuGroup title="Par Saison">
            {MORE_LINKS.map((l) => (
              <MenuLink key={l.href} href={l.href}>{l.label}</MenuLink>
            ))}
          </MenuGroup>

          <div className="mx-5 mt-6 grid grid-cols-2 gap-3">
            <a href={LINKS.account} className="flex h-12 items-center justify-center rounded-[var(--radius-ui)] border border-line-strong text-sm font-medium">
              My account
            </a>
            <a href={LINKS.orderTracking} className="flex h-12 items-center justify-center rounded-[var(--radius-ui)] border border-line-strong text-sm font-medium">
              Track order
            </a>
          </div>

          <p className="mx-5 mt-6 text-xs leading-relaxed text-muted">
            Delivering to DR Congo, South Africa, Zambia and Zimbabwe. Card and mobile money, bank transfer or cash on delivery.
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function MenuGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <p className="px-5 pb-1 text-xs font-medium uppercase tracking-[0.14em] text-muted">{title}</p>
      <ul>{children}</ul>
    </div>
  );
}

function MenuLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="flex min-h-12 items-center justify-between px-5 text-[17px] text-ink active:bg-raised">
        {children}
        <span aria-hidden="true" className="text-muted">›</span>
      </Link>
    </li>
  );
}
