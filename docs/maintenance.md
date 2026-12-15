# Maintenance runbook

How parsaison.com is kept healthy. Claude can do the checks marked **(Claude)** through the Novamira connector; every change it makes waits for kb's approval in wp-admin > Novamira > AI Activity.

## Weekly (about 15 minutes)

1. **Uptime and hosting**: check the uptime monitor for outages in the last week. Check the hosting invoice/renewal date once a month.
2. **Updates (Claude)**: list pending core, plugin and theme updates. Apply them only after a fresh backup, one plugin at a time for WooCommerce, Dokan, Elementor and Paystack, then check home, a product, cart and checkout.
3. **Orders (Claude)**: list orders stuck in *pending payment* or *on hold* for more than 48 hours; check Paystack payouts match paid orders.
4. **Vendors (Claude)**: list vendor registrations waiting for approval and withdrawal requests.
5. **Forms**: check the order inbox for "We buy it for you" requests; quotes are answered within 24 hours.
6. **Security (Claude)**: list administrator accounts, look for unknown users or new files in `wp-content/uploads` ending in `.php`.

## Monthly

- **Backup**: confirm the automatic backup ran and that a copy exists off the server. Restore test once a quarter on LocalWP (see [local-staging.md](local-staging.md)).
- **Broken links (Claude)**: scan menus, footer and pages for links to deleted pages or `#`.
- **Speed and SEO**: run PageSpeed Insights on home, a category and a product page; check Google Search Console for errors.
- **Storefront**: check the latest Vercel production deployment is green.

## Before any big change

1. Full backup (cPanel > Backup, or the backup plugin), stored off the server.
2. Try it on LocalWP or staging first.
3. Never push a local database over live: move content changes by hand or with Novamira.
4. Note what changed in the related GitHub issue.

## What can be automated

| Task | How | Status |
|---|---|---|
| Uptime alerts | UptimeRobot (free, 5-minute checks, email/WhatsApp alerts) | to set up (#1) |
| Backups | cPanel scheduled backups or UpdraftPlus to Google Drive | to set up (#2) |
| Update + health report | Scheduled Claude task, weekly, read-only, posts a summary | optional |
| Broken-link scan | Part of the weekly Claude report | optional |

Updates themselves stay manual: an automatic WooCommerce or Dokan update can break checkout without anyone noticing.
