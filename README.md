# Foolad Machine Website

Headless WordPress + Next.js static export frontend for https://www.fooladmachine.com/.

## Hosting decision

The production host is DirectAdmin shared hosting without a Node.js runtime. The frontend must therefore be built outside the hosting account and deployed as static files.

## Architecture

- WordPress remains the CMS and source of truth for pages, posts, media, and editorial content.
- Next.js App Router with TypeScript provides the React frontend.
- `output: "export"` produces the static `out/` directory.
- WordPress REST API is queried at build time; no WordPress credentials or secrets are shipped to the browser.
- All public routes must be generated during the build. Dynamic routes use `generateStaticParams()`.
- Images use remote URLs or a custom/static strategy; the default Next.js image optimizer is not available in static export.

## Deployment outline

1. Back up the current WordPress site and document its URL structure.
2. Verify public REST API endpoints and inventory all public content types, pages, media, menus, and taxonomies.
3. Implement the frontend while preserving existing canonical paths and metadata.
4. Run production build and link/content checks outside DirectAdmin.
5. Upload the contents of `out/` to the domain document root (usually `public_html/`) after confirming the actual document root in DirectAdmin.
6. Keep a complete backup of the current document root and a rollback procedure.
7. Validate HTTPS, redirects, 404 handling, forms, mobile layouts, canonical URLs, sitemap, robots.txt, and representative old URLs.

## Static export constraints

Static export does not support request-time server features such as SSR, ISR, Server Actions, request-dependent Route Handlers, or on-demand generation of unknown dynamic paths. Content changes in WordPress require a new build and deployment.

## Current blockers to implementation

- Confirm the WordPress REST API is reachable from the build environment and identify the actual custom post types / taxonomies used by the site.
- The GitHub repository was empty at initial inspection; this README establishes the initial commit.
- Confirm the exact DirectAdmin document root and whether the existing WordPress installation is in the domain root or a subdirectory before deployment.

## Safety

Do not overwrite the live document root until a restorable backup exists and the static build has passed validation.
