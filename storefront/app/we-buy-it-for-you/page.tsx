import type { Metadata } from "next";
import { PageHeader } from "@/components/section";
import { LINKS } from "@/lib/config";

export const metadata: Metadata = { title: "We buy it for you", description: "Send us a link from SHEIN or any online shop and we order and deliver it for you." };

const STEPS = [
  ["Send the link", "Copy the product link from SHEIN or any online shop, with the size and colour you want."],
  ["Get a quote", "We reply with the full price in US dollars, delivery included."],
  ["Pay your way", "Card or mobile money through Paystack, or bank transfer."],
  ["We deliver", "We place the order, track it and bring it to you."],
];

export default function WeBuyPage() {
  return (
    <>
      <PageHeader kicker="Service" title="We buy it for you" intro="Can’t find it on Par Saison? Tell us what you want and we handle the rest." />
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <ol className="grid gap-6 md:grid-cols-4">
          {STEPS.map(([title, body], i) => (
            <li key={title} className="rounded-[var(--radius-card)] border border-line bg-card p-6">
              <span className="font-display text-3xl text-accent tabular-nums">{i + 1}</span>
              <h2 className="mt-3 font-medium">{title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-2">{body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={LINKS.byOrder} className="rounded-[var(--radius-ui)] bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover">Request an item</a>
          <a href={LINKS.shein} className="rounded-[var(--radius-ui)] border border-line-strong px-6 py-3 text-sm font-medium text-ink hover:bg-card">SHEIN shopping assistance</a>
        </div>
        <p className="mt-6 text-sm text-muted">We will never ask for your SHEIN or shop password.</p>
      </div>
    </>
  );
}
