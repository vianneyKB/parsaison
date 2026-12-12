import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/section";

export const metadata: Metadata = { title: "About", description: "Why Par Saison exists and how the marketplace works." };

export default function AboutPage() {
  return (
    <>
      <PageHeader kicker="About" title="Par Saison" intro="Votre destination pour des collections soigneusement sélectionnées qui célèbrent la beauté de chaque saison." />
      <div className="mx-auto max-w-3xl space-y-6 px-4 pt-6 text-lg leading-relaxed text-ink-2 sm:px-6">
        <p>Par Saison is a marketplace for fashion, home and everyday essentials. Independent stores list their products here, and we handle payment and keep every order in one place.</p>
        <p>We deliver to DR Congo, South Africa, Zambia and Zimbabwe, and you can pay the way that suits you: card or mobile money through Paystack, bank transfer, or cash on delivery in Kinshasa.</p>
        <p>When what you want isn’t in store yet, our team can buy it for you from SHEIN or another online shop and ship it to you.</p>
        <div className="flex flex-wrap gap-3 pt-4">
          <Link href="/shop" className="rounded-[var(--radius-ui)] bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover">Shop now</Link>
          <Link href="/contact" className="rounded-[var(--radius-ui)] border border-line-strong px-6 py-3 text-sm font-medium text-ink hover:bg-card">Contact us</Link>
        </div>
      </div>
    </>
  );
}
