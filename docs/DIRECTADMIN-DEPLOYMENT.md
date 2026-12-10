# DirectAdmin deployment and rollback

## Package

Upload package path in the repository: `directadmin-upload/index.html`

It is deliberately a single-file package. Do not upload the repository root or the `README.md` file to the website.

## Before activation

1. In DirectAdmin, confirm the document root for `www.fooladmachine.com` (commonly `domains/fooladmachine.com/public_html`, but verify it).
2. Download a full backup of the current document root and a database backup.
3. Confirm that the current WordPress homepage is served by `index.php`.
4. Inspect the existing `.htaccess` and Apache DirectoryIndex behavior. Keep the existing WordPress rewrite rules.
5. Verify the standalone HTML and its linked WordPress media URLs.

## Activation

1. Upload only `directadmin-upload/index.html` to the verified domain document root.
2. Ensure Apache's directory index order prefers the new HTML page while it exists. If needed, add or adjust only the DirectoryIndex directive in the existing configuration:
   
   ```apache
   DirectoryIndex index.html index.php
   ```

3. Do not replace the complete `.htaccess` file with a generic example.
4. Test the root domain in a private browser window and verify that `/wp-admin/` and `/wp-json/` remain available.

## Rollback

Remove or rename only the deployed `index.html`. Keep `index.php` and all WordPress files untouched. If DirectoryIndex order was changed solely for this deployment, restore its prior value. Then verify that the WordPress homepage loads again.

## Acceptance checklist

- [ ] Existing files and WordPress database backed up
- [ ] Exact DirectAdmin document root confirmed
- [ ] Only `index.html` uploaded
- [ ] HTML index takes precedence while active
- [ ] WordPress admin remains accessible
- [ ] WordPress REST API remains accessible
- [ ] Existing media URLs load over HTTPS
- [ ] Mobile and desktop layouts checked
- [ ] Rollback by removing `index.html` tested or documented
