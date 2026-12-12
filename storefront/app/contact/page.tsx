import type { Metadata } from "next";
import { PageHeader } from "@/components/section";
import { LINKS } from "@/lib/config";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Par Saison." };

export default function ContactPage() {
  return (
    <>
      <PageHeader kicker="Contact" title="Talk to us" intro="Questions about an order, a product or selling with us? We usually reply within one working day." />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 pt-6 sm:px-6 md:grid-cols-3">
        <Card title="Email">
          <a href="mailto:sales@parsaison.com" className="text-accent underline underline-offset-4">sales@parsaison.com</a>
        </Card>
        <Card title="Your orders">
          <a href={LINKS.orderTracking} className="text-accent underline underline-offset-4">Track an order</a> or sign in to{" "}
          <a href={LINKS.account} className="text-accent underline underline-offset-4">your account</a>.
        </Card>
        <Card title="Sell with us">
          <a href={LINKS.vendorOnboarding} className="text-accent underline underline-offset-4">Apply to open a store</a>.
        </Card>
      </div>
    </>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-card p-6">
      <h2 className="font-medium">{title}</h2>
      <p className="mt-2 text-ink-2">{children}</p>
    </div>
  );
}
