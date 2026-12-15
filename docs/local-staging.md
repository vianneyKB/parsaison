# Local and staging copies

Work on a copy, never directly on live. Live is the source of truth for the **database**; this repo is the source of truth for **custom code** (child theme, mu-plugins, storefront).

## Make a local copy (LocalWP)

1. On the server, take a full backup (cPanel > Backup > Download a full backup, or All-in-One WP Migration export).
2. Install [LocalWP](https://localwp.com/) and create a site from the backup (drag the `.zip`/`.wpress` onto Local, or import the database with *Database > Adminer* and copy `wp-content`).
3. Replace the URLs: in Local's site shell run `wp search-replace 'https://parsaison.com' 'http://parsaison.local' --skip-columns=guid`.
4. Turn off anything that talks to the outside world:
   - Paystack: set to **test mode** (Woo > Settings > Payments).
   - Emails: install a mail catcher (Local's Mailpit is on by default) so no customer gets an email.
   - Jetpack: enable offline mode (`define( 'JETPACK_DEV_DEBUG', true );` in `wp-config.php`).
5. Link the child theme to this repo: replace `wp-content/themes/bevesi-child` with a symlink (or junction on Windows) to the repo folder, so edits are tracked in git.

## Staging subdomain (optional)

If the host offers a staging tool (Softaculous "Staging" or cPanel WP Toolkit), use it to clone to `staging.parsaison.com`. Then:

- Settings > Reading > tick **Discourage search engines from indexing this site**.
- Protect it with a password (cPanel > Directory Privacy).
- Paystack in test mode, as above.

## Moving changes

| Change | From copy to live |
|---|---|
| Child theme / mu-plugins | Merge to `main`, then upload the changed files (cPanel File Manager, SFTP or Novamira) |
| Storefront | Merge to `main`; Vercel deploys it |
| Settings, pages, products, menus | Redo them on live by hand or with Novamira. **Never push the local database over live**: it would wipe orders, customers and vendor data created since the copy. |
| Live data to local | Take a new backup and re-import whenever the local copy is out of date |
