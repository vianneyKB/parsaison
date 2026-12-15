import type { Metadata } from "next";
import { PageHeader } from "@/components/section";
import { LINKS } from "@/lib/config";

export const metadata: Metadata = { title: "FAQ", description: "Delivery, payment, returns and selling on Par Saison." };

const FAQ: { q: string; a: React.ReactNode }[] = [
  { q: "Where do you deliver?", a: "DR Congo, South Africa, Zambia and Zimbabwe. We confirm the delivery cost and date for your address at checkout or by email." },
  { q: "How can I pay?", a: "Card and mobile money through Paystack, direct bank transfer, or cash on delivery in Kinshasa. All prices are in US dollars." },
  { q: "Some items say “on order”. What does that mean?", a: "We order these for you from our supplier once you buy. It takes a little longer, and we tell you the expected date after you order." },
  { q: "Can you buy something that isn’t on the site?", a: <>Yes. Use our <a href={LINKS.byOrder}>By Order</a> service, or <a href={LINKS.shein}>SHEIN shopping assistance</a>. Share the link and size, and we send you a quote. We never ask for your SHEIN password.</> },
  { q: "How do returns work?", a: <>See our <a href={LINKS.returns}>returns and refunds policy</a>, or contact us with your order number.</> },
  { q: "How do I track my order?", a: <>Use <a href={LINKS.orderTracking}>order tracking</a> with your order number and email, or sign in to <a href={LINKS.account}>your account</a>.</> },
  { q: "I want to sell on Par Saison. How do I start?", a: <>Apply through <a href={LINKS.vendorOnboarding}>vendor onboarding</a>. Once approved you get a store page and a dashboard to manage products and orders.</> },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader kicker="Help" title="Questions and answers" />
      <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
        <ul className="divide-y divide-line border-y border-line">
          {FAQ.map((item) => (
            <li key={item.q}>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {item.q}
                  <span className="text-xl text-muted transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <div className="prose-ps mt-3 leading-relaxed text-ink-2">{item.a}</div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
