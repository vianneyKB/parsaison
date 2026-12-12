---
tags: [parsaison, storefront]
---
# Storefront

Code: `storefront/` in the repo. Back to [[Par Saison]] · [[Architecture]].

## Stack
Next.js 16 (App Router, Cache Components / `"use cache"`), React 19, Tailwind 4, TypeScript. `sanitize-html` for vendor-written descriptions. No database, no keys.

## Pages
| Route | What |
| --- | --- |
| `/` | Hero, category tiles, New in, stores, "We buy it for you", payment and delivery row |
| `/shop` | All products, search, category chips, sort, on-sale filter |
| `/category/[slug]` | Products in a WooCommerce category (slug as on WordPress) |
| `/product/[slug]` | Gallery, swing-tag price, variation picker, add to cart, sold-by store, related |
| `/stores`, `/stores/[id]` | Dokan vendors and their products |
| `/cart` | Local cart, hands off to Woo checkout |
| `/we-buy-it-for-you`, `/faq`, `/about`, `/contact` | Content pages; forms stay on WordPress |

## Data
- `lib/woo.ts`: Store API products (all pages, newest first) and categories with products. Hides Dokan's "Reverse Withdrawal Payment" and anything priced 0.
- `lib/dokan.ts`: stores and which product IDs each store sells.
- Cache: products 1 min fresh / revalidated in the background, categories and stores 1 h.

## Design
Same direction as the child theme redesign: warm paper neutrals (#f7f4ee), ink #1f1b16, one terracotta accent (#a9481f), kraft swing-tag prices, Instrument Sans + Newsreader. Tokens live in `app/globals.css`.

## Known gaps
- Cart handoff needs `wordpress/mu-plugins/ps-cart-handoff.php` on the server; without it only the first cart line reaches checkout. See [[Checkout and payments]].
- Pages are `noindex` until `ALLOW_INDEXING=1`.
- English only; French copy is limited to the tagline. Language is still an open [[Decisions|decision]].
