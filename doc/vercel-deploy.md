# Vercel deployment

Complete runbook for deploying BulkReviewer to Vercel (free Hobby tier) behind bulkreviewer.com, optionally fronted by Cloudflare.

## Prerequisites

- GitHub repository with this code pushed
- Neon Postgres database (production branch)
- Vercel account (free Hobby plan works)
- Domain `bulkreviewer.com` (registered anywhere; DNS pointed at Vercel or Cloudflare)

## Project settings

`vercel.json` is already configured:

- Framework preset: Next.js
- Build command: `npm run build` (`next build --webpack`)
- Install command: `npm install`
- Node version: pinned by `.nvmrc` (22)

## Environment variables

Set all of these in **Project → Settings → Environment Variables** for Production (and Preview if wanted). Values live in `.env.example`; copy real values from your local `.env`.

Required:

- `DATABASE_URL` — Neon pooled connection string
- `DATABASE_URL_UNPOOLED` — Neon direct connection string (used by migrations)
- `JWT_SECRET` — long random string
- `NEXT_PUBLIC_SITE_URL` — `https://bulkreviewer.com`
- `NEXT_PUBLIC_SITE_NAME` — `BulkReviewer`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — `447424129299` (digits only, no +)
- `NEXT_PUBLIC_DISABLE_TURNSTILE` — `true` (Turnstile is optional)

Ordering / payments:

- `CHECKOUT_PROVIDER` — `whatsapp` (default). Set to `stripe` only if you want card checkout.
- `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_CURRENCY` — required only when `CHECKOUT_PROVIDER=stripe`.

Admin:

- `ADMIN_EMAIL`, `ADMIN_PASSWORD` — seed/admin credentials

Optional (future media uploads):

- `CLOUDINARY_URL`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`

## Deploy steps

1. **Import** the repo in Vercel → Add New → Project. Framework and build settings are picked up automatically.
2. **Add the domain**: Project → Settings → Domains → add `bulkreviewer.com` and `www.bulkreviewer.com`. Vercel shows the DNS records to create.
3. **Set environment variables** (list above) before the first deploy, or redeploy after adding them.
4. **Deploy**. First build takes a few minutes.
5. **Run database setup against production Neon** from your local machine:

   ```bash
   DATABASE_URL_UNPOOLED=<prod-unpooled-url> npm run db:migrate
   DATABASE_URL=<prod-url> npm run db:seed
   ```

   `db:seed` syncs the service catalog (services, categories, packages) and upserts the admin user.
6. **Stripe webhook** (only if `CHECKOUT_PROVIDER=stripe`): Stripe Dashboard → Developers → Webhooks → add `https://bulkreviewer.com/api/stripe/webhook` with events `checkout.session.completed`, `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`.
7. **Cloudflare** (optional): follow `doc/edge-caching-cloudflare.md`.
8. **Verify**: load `/`, `/services`, `/google-reviews`, `/sitemap.xml`, `/robots.txt`; place a test order via WhatsApp; check `/admin` login.

## Post-deploy SEO checklist

- `NEXT_PUBLIC_SITE_URL` must be `https://bulkreviewer.com` so canonicals, OG URLs, sitemap, and robots emit the right domain.
- Submit `https://bulkreviewer.com/sitemap.xml` in Google Search Console after verifying the domain.
- Confirm `/sitemap.xml` lists all published services (it regenerates hourly via ISR).

## Common issues

- **Build fails on `@next/swc-*`**: delete `node_modules` and `package-lock.json` is fine to keep; run `npm install` again. The WASM fallback means builds still succeed, just slower.
- **Pages show stale catalog data**: ISR pages refresh within 1 hour; force a redeploy or purge the CDN to see changes immediately.
- **Checkout redirects missing**: `CHECKOUT_PROVIDER` defaults to WhatsApp ordering; card checkout requires the Stripe env vars above.
