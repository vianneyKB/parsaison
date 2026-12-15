# Par Saison storefront

Headless storefront for [parsaison.com](https://parsaison.com). Next.js (App Router, Cache Components) + Tailwind, deployed on Vercel.

WordPress stays the backend: WooCommerce holds products, orders and payments (Paystack, bank transfer, cash on delivery), Dokan holds vendors and their dashboards. This app only replaces what shoppers see.

## How it works

- Products and categories come from the public WooCommerce Store API (`/wp-json/wc/store/v1`), vendors from the Dokan API (`/wp-json/dokan/v1/stores`). No API keys.
- Data is cached with `"use cache"`: products for minutes, categories and stores for hours. Failed requests render empty states instead of breaking pages.
- The cart lives in the browser (localStorage). Checkout sends the cart to WooCommerce through `?ps_cart=ID:QTY,...`, read by `wordpress/mu-plugins/ps-cart-handoff.php`. Until that plugin is on the server, only the first item is carried over.

## Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `WC_STORE_URL` | `https://parsaison.com` | WordPress backend |
| `SITE_URL` | `https://parsaison.com` | Canonical URL for metadata |
| `ALLOW_INDEXING` | unset | Set to `1` when this replaces the live storefront; until then pages are `noindex` |

## Develop

```bash
npm install
npm run dev
```

See `../docs/obsidian/` for the full write-up.
