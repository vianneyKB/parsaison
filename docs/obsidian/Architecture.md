---
tags: [parsaison, architecture]
---
# Architecture

Back to [[Par Saison]].

```mermaid
flowchart LR
  shopper((Shopper)) --> sf[Storefront<br/>Next.js on Vercel]
  sf -- Store API, read --> wc[(WooCommerce<br/>parsaison.com)]
  sf -- Dokan API, read --> dk[(Dokan stores)]
  sf -- cart handoff ?ps_cart= --> co[Woo checkout<br/>parsaison.com/checkout]
  co --> ps[Paystack: card, MoMo]
  co --> bt[Bank transfer]
  co --> cod[Cash on delivery]
  vendor((Vendor)) --> dash[Dokan dashboard<br/>parsaison.com/dashboard]
```

## Why headless and not a full replacement
- Dokan already does vendor sign-up, dashboards, commissions and withdrawals. Rebuilding that is months of work.
- Paystack is already wired into WooCommerce; mobile money (pawaPay) can be added later the same way.
- Orders, stock and emails stay in one system.
- The storefront can be swapped in by pointing the domain (see [[Deployment]]) and rolled back just as fast.

## Trade-offs
- Checkout and "My account" still render with the WordPress theme until they are restyled or rebuilt on the Store API.
- Two systems to host (Vercel + the existing cPanel host).
- When the storefront takes over `parsaison.com`, WordPress needs its own hostname (for example `shop-admin.parsaison.com`) for checkout, accounts and wp-admin.
