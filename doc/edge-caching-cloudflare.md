# Edge caching and Cloudflare

How caching works on BulkReviewer and how to configure Cloudflare in front of the Vercel deployment.

## How the app caches

Next.js sets `Cache-Control` per route automatically. What each route type sends:

| Route type | Examples | Cache-Control | Edge behavior |
| --- | --- | --- | --- |
| Static pages | `/about`, `/guides`, `/tools/*`, legal pages | `s-maxage=31536000` | CDN caches for 1 year |
| ISR pages (`revalidate = 3600`) | `/`, `/services`, `/services/[slug]`, `/google-reviews`, `/checkout/[packageSlug]`, `/sitemap.xml` | `s-maxage=3600, stale-while-revalidate` | CDN caches for 1 hour, serves stale while regenerating |
| Dynamic pages | `/account`, `/admin`, `/api/*` | `private, no-cache, no-store` | Never cached |
| Hashed assets | `/_next/static/*` | `public, max-age=31536000, immutable` | Cached 1 year, never revalidated |
| Metadata assets | `/icon.svg`, `/manifest.webmanifest`, `/opengraph-image` | `public, max-age=31536000, immutable` | Cached 1 year |

Notes:

- **1 year is the maximum** browsers and CDNs honor. There is no supported "3 year" TTL; `max-age=31536000` is the ceiling and is what immutable hashed assets use.
- ISR pages regenerate at most once per hour. Catalog changes made in `/admin` or via `npm run db:sync` appear within that window without a redeploy.
- Dynamic pages send `no-store`, so Cloudflare will never cache account, admin, or API responses even with aggressive cache rules. `/checkout/[package]` pages are ISR and safe to cache; the order itself is submitted to `/api/checkout`, which is never cached.
- `/.well-known/security.txt` is served as plain text and edge cached for 1 day like `sitemap.xml` and `robots.txt`.
- `next.config.ts` also emits `Vercel-CDN-Cache-Control` and `CDN-Cache-Control` (Cloudflare's native edge TTL header) on immutable assets, metadata routes, and ISR catalog paths. Cloudflare reads `CDN-Cache-Control` directly for the edge TTL; the standard `s-maxage`/`max-age` values remain as the fallback, so both the Vercel edge and a Cloudflare proxy get identical TTLs. The Cache Rules below are still required for HTML eligibility — Cloudflare does not cache HTML by default regardless of TTL headers.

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

With Edge TTL set to respect origin, Cloudflare uses the `s-maxage` values the app already sends: 1 hour fresh plus stale while revalidate for catalog pages, 1 year for static pages, and 1 day plus 7 day stale window for `sitemap.xml` and `robots.txt`.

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

## What is intentionally not cached for a year

Only truly immutable files (content-hashed JS/CSS and stable brand assets) get the 1-year browser TTL. HTML pages rely on `s-maxage` so a stale page can never be pinned in a visitor's browser for a year — browsers revalidate HTML on the next visit while the CDN serves the edge copy.
