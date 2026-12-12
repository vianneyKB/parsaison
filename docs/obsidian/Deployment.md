---
tags: [parsaison, deployment]
---
# Deployment

Back to [[Par Saison]].

## Storefront (Vercel)
- Vercel project `parsaison-storefront` (team "vianneykb's projects"), root directory `storefront`, linked to github.com/vianneyKB/parsaison.
- Every push to a branch gets a preview URL; `main` is production.
- Env: `WC_STORE_URL` (default https://parsaison.com), `SITE_URL`, `ALLOW_INDEXING`.

## Going live (not done; needs kb)
1. Move WordPress to its own hostname (for example `shop-admin.parsaison.com`) and set `WC_STORE_URL` to it.
2. Install the cart-handoff mu-plugin, switch Paystack to live.
3. Point `parsaison.com` at Vercel, set `ALLOW_INDEXING=1`.
4. Add redirects from old WordPress URLs (`/product/...`, `/product-category/...`) to the new routes.
5. Rollback: point the domain back to the cPanel host.

## WordPress child theme
Unchanged: see the repo README. Never push a local database over live.
