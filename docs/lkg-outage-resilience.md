# LKG outage resilience for BulkReviewer

This document describes the free Cloudflare and R2 layer that keeps public pages available when Vercel is down, paused, or slow.

## What it does

- Cloudflare Worker `bulkreviewer-lkg` runs only on public HTML routes.
- Healthy origin responses are saved to private R2 bucket `bulkreviewer-html-lkg` at most once every 6 hours per path.
- If Vercel returns `402`, `429`, `5xx`, or times out, the Worker serves the last saved HTML snapshot for up to 90 days.
- Deleted or redirected pages are removed from R2 so stale URLs do not come back.
- A cron warmer rotates through `sitemap.xml` and keeps snapshots fresh within Cloudflare Workers Free limits.
- When `NEXT_PUBLIC_ASSET_PREFIX` is set, `assets.bulkreviewer.com` R2 custom domain serves `/_next/static` files so LKG pages still render with CSS and JS during a Vercel outage.

## Free tier budget

| Service | Free allowance | How this design stays inside it |
| --- | --- | --- |
| Cloudflare Workers | 100k requests/day, 50 subrequests per invocation, 3 cron triggers per Worker | Only public HTML routes are attached. Cron warms 18 URLs per tick, 3 times per day. |
| Cloudflare R2 | 10 GB storage, 1M Class A writes/month, 10M Class B reads/month, zero egress fees | HTML snapshots are small. Static assets are served through Cloudflare cache in front of R2. |
| Vercel Hobby | 100 GB bandwidth, 1M CDN requests | Cloudflare edge cache and R2 assets absorb most traffic. Hobby is for non commercial use, so review Vercel terms as revenue grows. |

## One time setup

### 1. Create R2 buckets

In Cloudflare Dashboard, create:

- `bulkreviewer-html-lkg` for HTML snapshots. Keep public access off.
- `bulkreviewer-assets` for `/_next/static` files.

Set a lifecycle rule on `bulkreviewer-html-lkg` to delete objects under `v1/` after 90 days.

### 2. Create R2 API token for asset sync

Create an R2 API token with read and write access to `bulkreviewer-assets`. Store these values in Vercel or your local env only:

```bash
R2_ACCOUNT_ID=...
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_BUCKET=bulkreviewer-assets
```

### 3. Configure `bulkreviewer-assets`

1. In R2, open `bulkreviewer-assets` and connect custom domain `assets.bulkreviewer.com`.
2. Apply this CORS policy so fonts and scripts load from `bulkreviewer.com`:

```json
[
  {
    "AllowedOrigins": ["https://bulkreviewer.com", "https://www.bulkreviewer.com"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedHeaders": ["*"],
    "MaxAgeSeconds": 86400
  }
]
```

3. Add a Cloudflare Cache Rule for `http.host eq "assets.bulkreviewer.com"` with cache enabled and edge TTL respecting origin. The included `scripts/cloudflare-setup.sh` adds this rule.

### 4. Deploy the HTML LKG Worker

```bash
cd edge/bulkreviewer-lkg-worker
npm install
npx wrangler login
npx wrangler deploy
```

The Worker binds to `bulkreviewer-html-lkg` and attaches routes only to public content paths. It does not touch `/api`, `/account`, `/track`, `/checkout`, `/login`, or `/register`.

### 5. Upload static assets after each build

Build the app, then sync `/_next/static` to R2:

```bash
npm run build
R2_ACCOUNT_ID=... R2_ACCESS_KEY_ID=... R2_SECRET_ACCESS_KEY=... npm run assets:r2
```

Set `NEXT_PUBLIC_ASSET_PREFIX=https://assets.bulkreviewer.com` in Vercel production env and redeploy so new HTML references assets on the R2 domain.

## Verification

1. Open `https://bulkreviewer.com/` and `https://bulkreviewer.com/services` in a browser.
2. Check R2 `bulkreviewer-html-lkg` for objects under `v1/bulkreviewer.com/`.
3. Check Worker logs for `x-bulkreviewer-lkg` only on fallback responses. Normal responses should not carry that header.
4. In DevTools Network, confirm `.js`, `.css`, and `.woff2` files load from `assets.bulkreviewer.com` with status `200` and no CORS errors.
5. Test a missing solution URL such as `/solutions/not-real/not-real` and confirm it returns HTTP `404`, not a soft 404.

## Safety rules

- Never route private or transactional paths through the Worker.
- Never store responses with `set-cookie`, `no-store`, `private`, `noindex`, Next error markers, or bodies under 8 KB.
- Never serve snapshots older than 90 days.
- Keep `dynamicParams = false` on programmatic routes so unknown URLs return real 404s.
