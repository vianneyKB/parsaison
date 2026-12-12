import Link from "next/link";
import { COUNTRIES, LINKS } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl">Par Saison</p>
          <p className="mt-3 text-sm leading-relaxed text-ink-2">
            Collections chosen with care for every season, from independent stores across the region.
          </p>
          <p className="mt-4 text-sm text-muted">Delivering to {COUNTRIES.join(", ")}.</p>
        </div>
        <FooterCol title="Shop">
          <FooterLink href="/shop">Shop all</FooterLink>
          <FooterLink href="/stores">Stores</FooterLink>
          <FooterLink href="/we-buy-it-for-you">We buy it for you</FooterLink>
          <FooterLink href={LINKS.shein} external>Order from SHEIN</FooterLink>
        </FooterCol>
        <FooterCol title="Help">
          <FooterLink href="/faq">FAQ</FooterLink>
          <FooterLink href="/contact">Contact</FooterLink>
          <FooterLink href={LINKS.orderTracking} external>Track an order</FooterLink>
          <FooterLink href={LINKS.returns} external>Returns and refunds</FooterLink>
          <FooterLink href={LINKS.account} external>My account</FooterLink>
        </FooterCol>
        <FooterCol title="Sell with us">
          <FooterLink href={LINKS.vendorOnboarding} external>Open a store</FooterLink>
          <FooterLink href="/about">About Par Saison</FooterLink>
          <FooterLink href={LINKS.terms} external>Terms</FooterLink>
          <FooterLink href={LINKS.privacy} external>Privacy</FooterLink>
        </FooterCol>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:justify-between sm:px-6">
          <p>© Par Saison. Prices in US dollars.</p>
          <p>Card and mobile money by Paystack · Bank transfer · Cash on delivery in Kinshasa</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold text-ink">{title}</p>
      <ul className="mt-3 space-y-2 text-sm text-ink-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, external, children }: { href: string; external?: boolean; children: React.ReactNode }) {
  return (
    <li>
      {external ? (
        <a href={href} className="hover:text-ink">{children}</a>
      ) : (
        <Link href={href} className="hover:text-ink">{children}</Link>
      )}
    </li>
  );
}
