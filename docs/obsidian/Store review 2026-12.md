---
tags: [parsaison, review]
date: 2026-12-12
---
# Store review, December 2026

Read through the live site via the Novamira connector on 2026-12-12. Back to [[Par Saison]].

## Stack
WordPress 7.2, PHP 8.1.34, WooCommerce 11.3.2, Dokan 5.0.3, Elementor 4.0.9 + Pro 3.28.3, Bevesi theme + Bevesi Child. 14 active plugins, 22 inactive.

> [!danger] PHP 8.1
> No longer patched, and two critical PHP RCEs (CVE-2026-109618/109619) were published on 2026-10-21. Ask the host to confirm a backport or move to PHP 8.3+.

## Catalogue
- 33 published products + 1 pending ("Sandals Flip Flops", no price) + Dokan's internal "Reverse Withdrawal Payment" product.
- Three groups: Printful apparel (12, owned by admin), appliances and beds (14, all on backorder), women's fashion from Beirut’s Concept (8).
- **Four duplicate "Men's premium cotton t-shirt" products** (IDs 12431, 12418, 12405, 12392). Merge into one variable product.
- Apparel (t-shirts, hoodies, caps) sits under **Accessories**; it belongs under Men / Unisex clothing.
- 126 categories: an English demo tree from the theme (Electronics, Grocery, Pets...) next to a French tree (Mode et Accessoires...). Only ~15 have products. Pick one language tree and delete the empty demo ones.
- Prices only in USD; appliances are "on backorder", which reads oddly to shoppers. The new storefront labels them "On order".

## Vendors
- Par-Saison (admin, 27 products), Beirut’s Concept (8), AfricanManiac (0 products).

## Orders and payments
- 12 orders so far.
- Gateways on: Paystack ("Debit/Credit Cards/MoMo"), bank transfer, cash on delivery. Cheque off.
- **Paystack is in test mode**: real customers cannot pay by card yet.

## Shipping
- One zone: DR Congo, with free shipping and local pickup. Selling countries also include ZA, ZM, ZW, but **they have no shipping zone**, so checkout there shows no delivery method.

## Pages, menus, content
- About 15 theme demo pages (Pricing Table, Progress Bar, Gallery, Portfolio, Our Services...), duplicate Dashboard/My Orders/Store List/Wishlist pages, and 8 demo blog posts ("Best Game Controller for Android"...).
- Menus link to demo pages and `#`: top bar language/currency switcher (English/French/German/Spanish, USD/EUR/INR/GBP) does nothing; "Become an Par Saison Vendor" points to the Privacy Policy page; "Inverstor Relations" typo.
- Permalinks are `/blog/%postname%/`, so pages like About sit under odd URLs. Changing permalinks affects every link: plan redirects first.
- No site logo set in WordPress Customizer (theme logo is image 11850).

## What the rebuild changes
See [[Storefront]]. The new front end fixes the shopper-facing issues (dead links, demo content, category noise, duplicate menus) without touching WordPress. The backend issues above are in [[Cleanup checklist]].
