# Edge caching and Cloudflare

How caching works on BulkReviewer and how to configure Cloudflare in front of the Vercel deployment.

## How the app caches

Next.js sets `Cache-Control` per route automatically, and `next.config.ts` adds `Vercel-CDN-Cache-Control` plus `CDN-Cache-Control` (Cloudflare's native edge TTL header) on top. What each route type sends:

| Route type | Examples | Edge TTL | Browser |
| --- | --- | --- | --- |
| Programmatic SEO pages | `/solutions/*`, `/glossary/*`, `/answers/*`, `/compare/*`, `/cost/*`, `/templates/*` | `s-maxage=2592000` (30 days) + `stale-while-revalidate=31536000` (1 year) | `max-age=0`, revalidates every visit |
| ISR catalog and content | `/`, `/services*`, `/google-reviews`, `/checkout/*`, `/about`, `/contact`, `/resources`, `/tools*`, legal pages | `s-maxage=86400` (1 day) + `stale-while-revalidate=604800` (1 week) | `max-age=0`, revalidates every visit |
| Guides and blog | `/guides*`, `/blog*` | `s-maxage=604800` (7 days) + `stale-while-revalidate=31536000` (1 year) | `max-age=0`, revalidates every visit |
| Metadata routes | `/sitemap.xml`, `/robots.txt`, `/.well-known/*` | `s-maxage=86400` (1 day) + `stale-while-revalidate=604800` | `max-age=0`, revalidates every visit |
| Dynamic pages | `/account`, `/admin`, `/api/*`, `/track/*` | `private, no-cache, no-store` — never cached | never cached |
| Hashed assets | `/_next/static/*`, `/icon.svg`, `/manifest.webmanifest`, `/opengraph-image`, `/images/*`, `/fonts/*` | `public, max-age=31536000, immutable` | cached 1 year, never revalidated |

Notes:

- **1 year is the maximum** browsers and CDNs honor. There is no supported "3 year" TTL; `max-age=31536000` is the ceiling and is what immutable hashed assets use.
- ISR catalog pages regenerate at most once per hour (`revalidate = 3600`), programmatic SEO pages once per day (`revalidate = 86400`). Catalog changes made in `/admin` or via `npm run db:sync` appear within that window without a redeploy.
- Dynamic pages send `no-store`, so Cloudflare will never cache account, admin, checkout submission, or API responses even with aggressive cache rules. `/checkout/[package]` pages themselves are ISR and safe to cache; the order is submitted to `/api/checkout`, which is never cached.
- `/.well-known/security.txt` is served as plain text and edge cached for 1 day like `sitemap.xml` and `robots.txt`.
- `next.config.ts` emits `Vercel-CDN-Cache-Control` and `CDN-Cache-Control` on every public route family. Cloudflare reads `CDN-Cache-Control` directly for the edge TTL; the standard `s-maxage`/`max-age` values remain as the fallback, so both the Vercel edge and a Cloudflare proxy get identical TTLs. The Cache Rules below are still required for HTML eligibility — Cloudflare does not cache HTML by default regardless of TTL headers. In practice the `bulkreviewer-lkg` worker already caches the programmatic families via the Cache API, so the origin headers mainly govern catalog, guide, and blog HTML.

## Cloudflare setup

1. **Add the site** in the Cloudflare dashboard and pick the free plan.
2. **DNS**: replace the records Vercel shows with the Cloudflare-provided ones, or delegate nameservers to Cloudflare. Keep Vercel as the origin.
3. **SSL/TLS**: set encryption mode to **Full (strict)**. Vercel serves a valid certificate, so strict works.
4. **Caching**: leave the default "respect origin" behavior. The origin `Cache-Control` headers above already produce the right edge TTLs. Do **not** enable a blanket "Cache Everything" page rule — it would cache dynamic checkout, account, admin, and API responses. Use the Cache Rules below instead so only public pages are edge cached.

### Recommended Cache Rules

Cloudflare does **not** cache HTML pages by default, even when the origin sends `s-maxage`. To get every public page cached at the edge, create two Cache Rules (Caching → Cache Rules):

**Rule 1: cache eligible public pages at the edge**

- **Rule name**: `cache public pages at edge`
- **When incoming requests match**: `Hostname` equals your domain AND `URI Path` does not match regex `^/(api|admin|account)/`
- **Then**: Cache eligibility `Eligible for cache`, Edge TTL `Respect origin`

With Edge TTL set to respect origin, Cloudflare uses the `s-maxage`/`CDN-Cache-Control` values the app already sends: 30 days fresh plus 1 year stale window for programmatic SEO pages, 1 day fresh plus 1 week stale for catalog pages, 7 days fresh plus 1 year stale for guides and blog, and 1 day plus 7 day stale window for `sitemap.xml` and `robots.txt`.

**Rule 2: bypass private routes**

- **Rule name**: `bypass dynamic app routes`
- **When incoming requests match**: `URI Path` matches regex `^/(api|admin|account)/`
- **Then**: `Bypass cache`

The app also sends `Cache-Control: private, no-cache, no-store` on these paths from `next.config.ts`, so they stay uncached even if a rule is misconfigured.

A third rule can pin long edge TTLs for static assets if you want to be explicit:

- **When**: `URI Path` starts with `/_next/static/` or equals `/icon.svg`, `/manifest.webmanifest`, `/opengraph-image`, `/favicon.ico`
- **Edge TTL**: `1 year` (respect origin also works since the origin already sends it)

### Things Cloudflare must preserve

Next.js client-side navigation sends custom headers (`rsc`, `next-router-state-tree`, `next-router-prefetch`) and an `_rsc` query parameter. Cloudflare's default cache key includes the query string, which is required — do not strip query parameters, and do not remove these headers. Standard Cloudflare proxying preserves them.

### Purging

- Vercel deploys change `/_next/static` hashes automatically, so old assets simply age out; no purge needed for JS/CSS.
- After a deploy that changes page content, purge everything once: **Caching → Purge Everything** (or purge by URL/hostname). ISR pages self-heal within an hour regardless.
- Cloudflare free plan includes 30 custom cache purges per month via API if you automate deploy hooks later.

## Programmatic SEO edge cache (Worker)

The `bulkreviewer-lkg` worker adds a second caching layer for the static programmatic families (`/solutions`, `/glossary`, `/answers`, `/compare`, `/cost`, `/templates`):

- **Edge HTML cache (Cache API)**: eligible GET HTML responses are stored in the Cloudflare edge cache for `EDGE_CACHE_MAX_AGE_S` (default 30 days). On a hit the worker returns the stored body with browser safe headers (`max-age=0` plus the same s-maxage/SWR values the origin sends), so browsers never pin HTML while the edge serves the copy. Cache misses add `x-bulkreviewer-edge-cache: miss`, hits add `hit`.
- **R2 last known good**: unchanged. Every eligible HTML response is also written to R2 (throttled by `LKG_WRITE_MIN_INTERVAL_S`) and served for up to `LKG_EMERGENCY_MAX_AGE_S` (90 days) when the origin fails or returns 5xx/402/429.
- **Warm cron**: the scheduled handler rotates through `sitemap.xml` URLs in batches so every programmatic page stays warm in both caches.

Catalog paths (`/services`, `/guides`, `/blog`, `/tools`) intentionally skip the edge HTML cache because their content changes hourly via ISR; they still get the R2 safety net.

Why not "1 to 3 years" for HTML: browsers and CDNs cap meaningful HTML caching well below that, and immutable HTML would serve stale content forever after deploys. The practical maximum is long edge TTL + stale while revalidate (implemented as 30 days fresh + 1 year SWR in `next.config.ts` `CDN-Cache-Control`/`s-maxage` headers) plus the R2 copy. Only content hashed assets (`/_next/static`, images, fonts) get true 1 year immutable caching.

## What is intentionally not cached for a year

Only truly immutable files (content-hashed JS/CSS and stable brand assets) get the 1-year browser TTL. HTML pages rely on `s-maxage` so a stale page can never be pinned in a visitor's browser for a year — browsers revalidate HTML on the next visit while the CDN serves the edge copy.
