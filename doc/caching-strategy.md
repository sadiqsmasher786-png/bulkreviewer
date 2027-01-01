# Caching strategy

How every route type on BulkReviewer is cached, what is deliberately never cached, and how to operate the cache safely.

## Route cache matrix

| Route | Rendering | Cache-Control sent | Edge TTL | Browser TTL |
| --- | --- | --- | --- | --- |
| `/`, `/services`, `/google-reviews` | ISR (`revalidate = 3600`) | `s-maxage=3600, stale-while-revalidate=31532400` + `Vercel-CDN-Cache-Control` pin | 1 hour fresh, ~1 year stale-while-revalidate | revalidate each visit |
| `/services/[slug]`, `/checkout/[packageSlug]` | SSG + ISR | same as above | same | same |
| `/sitemap.xml`, `/robots.txt`, `/.well-known/security.txt` | ISR/static + header override | `public, max-age=0, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=604800` + `Vercel-CDN-Cache-Control` | 1 day fresh, 7 days stale | revalidate each visit |
| `/about`, `/guides*`, `/resources`, `/contact`, `/tools/*`, `/privacy-policy`, `/terms`, `/login`, `/register`, `/checkout/success`, `/checkout/cancel` | static | `s-maxage=31536000` | 1 year | revalidate each visit |
| `/_next/static/*` (hashed JS/CSS) | build assets | `public, max-age=31536000, immutable` + `Vercel-CDN-Cache-Control` | 1 year, never revalidated | 1 year immutable |
| `/icon.svg`, `/favicon.ico`, `/manifest.webmanifest`, `/opengraph-image` | metadata assets | `public, max-age=31536000, immutable` + `Vercel-CDN-Cache-Control` (set in `next.config.ts`) | 1 year | 1 year immutable |
| `/account*`, `/admin*` | dynamic | `private, no-cache, no-store` | never | never |
| `/api/*` (checkout, leads, config, admin, stripe webhook) | dynamic | `private, no-cache, no-store, max-age=0, must-revalidate` (enforced in `next.config.ts`) | never | never |

## Rules that must never change

These exist for correctness and security. Do not add cache headers or "Cache Everything" rules for them:

- **`/api/config`** returns the logged-in session user. Caching it would leak one user's session to another visitor.
- **`/api/checkout`, `/api/leads`** are POST endpoints that create orders and leads. Cached responses would drop submissions.
- **`/api/stripe/webhook`** must receive every Stripe event exactly once, freshly, with signature verification.
- **`/api/admin/*`** mutates catalog data and must stay authenticated and uncached.
- **`/account*` and `/admin*`** render per-user private data.

If a Cloudflare "Cache Everything" rule is ever enabled, pair it with the bypass rule in `doc/edge-caching-cloudflare.md` for `^/(api|admin|account)/`. `/checkout/[package]` HTML pages are safe to cache (the form markup is identical for every visitor); only `/api/checkout` must bypass, and it is covered by the `/api/` prefix.

## Why ISR instead of long HTML caching

Catalog pages (`/`, `/services`, `/services/[slug]`, `/google-reviews`, `/checkout/[packageSlug]`) read pricing and packages from Neon Postgres. `revalidate = 3600` means:

- The CDN serves the cached page for up to 1 hour with zero database hits.
- After 1 hour the next request triggers regeneration in the background while visitors get the stale copy (`stale-while-revalidate` up to ~1 year).
- Admin catalog edits, `npm run db:sync`, and seed changes propagate within 1 hour without a redeploy.

Static marketing pages (`/about`, guides, tools) send `s-maxage=31536000`: the edge caches them for a year. They only change on deploy, and a deploy + CDN purge refreshes them.

`Vercel-CDN-Cache-Control` is pinned explicitly in `next.config.ts` for immutable assets, metadata routes, and ISR catalog paths so the Vercel edge TTL is auditable and survives rendering-mode changes. `CDN-Cache-Control` (the Cloudflare-native edge TTL header) is emitted with the same values, so a Cloudflare proxy gets explicit edge TTLs even before any Cache Rule eligibility is configured. Cloudflare ignores `Vercel-CDN-Cache-Control` and vice versa — both layers get the same policy.

## The "3 year" question

`max-age=31536000` (1 year) is the maximum TTL browsers and CDNs honor. Hashed `/_next/static` assets already get `immutable` for a year — new deploys produce new hashes, so there is never a stale-asset problem. HTML is intentionally not pinned for a year in browsers; only the CDN edge copy is long-lived.

## Operating the cache

- **After a deploy**: purge Cloudflare once (Caching → Purge Everything, or per-URL). Vercel's own edge picks up the new deployment automatically.
- **After catalog changes**: wait up to 1 hour for ISR pages, or purge the affected URLs for instant updates.
- **Emergency stale content**: Vercel dashboard → Deployments → instant rollback also invalidates its edge cache.
- **Verify headers**: `curl -sI https://bulkreviewer.com/` should show `s-maxage`; `curl -sI https://bulkreviewer.com/api/config` should show `no-store`.

## Client-side navigation caveat

Next.js App Router sends `rsc`, `next-router-state-tree`, `next-router-prefetch` headers and an `_rsc` query param on client navigations. Cloudflare's default cache key includes the query string, which is required. Never strip query params or these headers at the edge, and never cache `/api/*` — doing so breaks navigation and leaks session data.
