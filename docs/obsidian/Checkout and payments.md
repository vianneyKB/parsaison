---
tags: [parsaison, payments]
---
# Checkout and payments

Back to [[Par Saison]].

## Today
- Checkout runs on WooCommerce at `parsaison.com/checkout/`.
- Gateways: Paystack (card + mobile money where Paystack supports it), bank transfer, cash on delivery.
- Paystack plugin 5.8.3 is **in test mode**. Switch to live keys in WooCommerce > Settings > Payments > Paystack once the account is verified.
- No registered company yet: Paystack South Africa Starter / sole-prop account (R1M cap). pawaPay mobile money likely needs a registered company.

## Cart handoff from the storefront
1. Storefront builds `https://parsaison.com/?ps_cart=12384:1,12433:2&add-to-cart=12384&quantity=1`.
2. `ps-cart-handoff.php` (mu-plugin) empties the Woo cart, adds each line (variations included), redirects to `/checkout/`.
3. Without the plugin, WooCommerce's own `add-to-cart` adds just the first line.

Install: copy `wordpress/mu-plugins/ps-cart-handoff.php` to `wp-content/mu-plugins/` on the server (needs kb's approval; nothing is installed yet).

## Next
- Add shipping zones for ZA, ZM, ZW.
- Later: pawaPay or Flutterwave for MTN/Airtel/Orange/M-Pesa when the company is registered.
- Later: a fully custom checkout on the Store API `/checkout` endpoint, if the themed checkout becomes a bottleneck.
