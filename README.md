# Foolad Machine Website

Initial website redesign and a reversible static deployment package for https://www.fooladmachine.com/.

## Confirmed hosting constraints

- Hosting panel: DirectAdmin
- Node.js runtime: unavailable
- Repository: `lllidon/fooladmachine`
- Production strategy: upload a standalone HTML file; no Node.js process, PHP dependency in the new page, build step, or frontend framework runtime is required on the host.

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
git clone https://github.com/lllidon/fooladmachine.git
cd fooladmachine
npm install
npm run dev
```

Open `http://127.0.0.1:3000` in your browser. Stop the local server with `Ctrl+C`.

This repository uses a zero-dependency Node.js preview server. The server reads the same `directadmin-upload/index.html` file that is intended for DirectAdmin, so the local preview and upload artifact stay in sync. You do not need to install Next.js, React, Vite, or any global npm package.

To use another port:

```bash
PORT=3001 npm run dev
```

On Windows PowerShell:

```powershell
$env:PORT=3001
npm run dev
```

The `/health` endpoint returns `ok` for a simple server check.

## Deployment package

The upload-ready folder is:

```
directadmin-upload/
└── index.html
```

The folder intentionally contains only `index.html`. CSS and page structure are embedded in that file. Images currently load from existing public WordPress media URLs. The WordPress installation, its PHP files, database, uploads, plugins, and admin panel are not included in this package and must not be deleted or overwritten.

## Reversible activation

The intended activation is to place `index.html` in the domain document root while keeping the existing `index.php` and all WordPress files intact. Apache must resolve `index.html` before `index.php` while the new page is active (for example, through the existing `DirectoryIndex index.html index.php` setting in the site's existing Apache configuration). Do not replace the existing `.htaccess` wholesale. Confirm the effective document root and current rewrite rules before changing it.

Rollback: remove or rename only the deployed `index.html`. With the original `index.php` and WordPress files untouched, the existing WordPress site can become the directory index again. If a temporary DirectoryIndex change was made, it can also be reverted to the original order.

## WordPress REST API finding

A public WordPress REST API response was supplied and inspected. It confirms that the API is returning page data with rendered Elementor HTML, metadata, and absolute media URLs under `/wp-content/uploads/`. The supplied sample is a page titled «هنرستان فنی فولاد ماشین», not proof that the homepage and all public content have been inventoried. The API can therefore be used as a content source, but route, media, menu, and content-type discovery remains a follow-up task.

## Current page scope

The initial page is a responsive Persian RTL landing-page concept. It includes a company introduction, initial engineering/forging/manufacturing capability sections, a process overview, and a technical-school section. Text and sections that are not verified against approved company materials are provisional and must be reviewed before production activation.

## Next implementation steps

1. Inspect the live homepage, current navigation, all public page routes, and existing SEO metadata.
2. Inventory WordPress REST API pages, posts, media, custom post types, and taxonomies.
3. Replace provisional text with verified company content and map every legacy URL.
4. Test the standalone HTML and all remote media on desktop and mobile.
5. Back up the current document root and database before deployment.
6. Confirm Apache DirectoryIndex behavior and deploy only `index.html`.
7. Verify homepage, WordPress admin, REST API, old URLs, HTTPS, and rollback.

## Safety and compatibility

- Never upload the repository root to the live host.
- Never delete or overwrite `index.php`, `wp-admin/`, `wp-includes/`, `wp-content/`, or the existing `.htaccess`.
- The package currently consists of one HTML file, with media loaded from the current WordPress site. It is not yet a full offline mirror.
- The initial page is a design/implementation baseline, not a final content-approved production release.
