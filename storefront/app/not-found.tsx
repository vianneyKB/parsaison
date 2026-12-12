import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">Not found</p>
      <h1 className="font-display mt-3 text-4xl">This page is out of season</h1>
      <p className="mt-4 text-ink-2">The page you’re looking for has moved or no longer exists.</p>
      <Link href="/shop" className="mt-8 inline-block rounded-[var(--radius-ui)] bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover">
        Go to the shop
      </Link>
    </div>
  );
}
