# parsaison

Multi-store ecommerce: [parsaison.com](https://parsaison.com), a WordPress + WooCommerce + Dokan marketplace on the Bevesi theme.

Only custom code is tracked here: `wp-content/themes/bevesi-child`, the headless storefront in `storefront/` (Next.js on Vercel), and small WordPress add-ons in `wordpress/`. WordPress core, uploads, plugins and the database stay on the server (see `.gitignore`). Plugin inventory: [docs/plugins.md](docs/plugins.md). Project notes (Obsidian-ready): [docs/obsidian/](docs/obsidian/).

## Branches

- `main` mirrors what is live.
- `design` holds the redesign (tokens, header, product cards, footer, coded homepage).

## Deploying the child theme

1. Take a full backup (files + database) first.
2. Copy `wp-content/themes/bevesi-child/` to the server (cPanel File Manager, SFTP or Novamira file tools). Never push a database.
3. For the homepage: create a page using the template **Par Saison home** (or switch the current front page to it), then set it under Settings > Reading. Keep the old Elementor page as a draft to switch back.
4. Clear any cache, check home, shop, a product, cart and checkout on desktop and phone.
5. Merge `design` into `main` once it's live.

Database exports are kept outside this repo.

## Working safely

- Local or staging copy and the push/pull rules: [docs/local-staging.md](docs/local-staging.md)
- Weekly and monthly checks: [docs/maintenance.md](docs/maintenance.md)
