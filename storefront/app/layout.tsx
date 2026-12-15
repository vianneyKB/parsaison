import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import { CartProvider } from "@/components/cart-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MenuProvider } from "@/components/menu-context";
import { MobileTabBar, TabBar } from "@/components/mobile-tab-bar";
import { Suspense } from "react";
import "./globals.css";

const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], display: "swap" });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], display: "swap", weight: ["400"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://parsaison.com"),
  title: { default: "Par Saison | Curated for every season", template: "%s | Par Saison" },
  description:
    "Fashion, home and everyday essentials from independent stores, delivered to DR Congo, South Africa, Zambia and Zimbabwe. Pay by card, mobile money, bank transfer or cash.",
  openGraph: { siteName: "Par Saison", type: "website", locale: "en" },
  // Preview build: keep it out of search engines until it replaces the live storefront.
  robots: process.env.ALLOW_INDEXING === "1" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f7f4ee", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrument.variable} ${newsreader.variable}`}>
      <body className="flex min-h-screen flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-ui)] focus:bg-card focus:px-4 focus:py-2">
          Skip to content
        </a>
        <CartProvider>
          <MenuProvider>
            <Header />
            <main id="main" className="flex-1">{children}</main>
            <Footer />
            <Suspense fallback={<TabBar pathname={null} />}>
              <MobileTabBar />
            </Suspense>
          </MenuProvider>
        </CartProvider>
      </body>
    </html>
  );
}
