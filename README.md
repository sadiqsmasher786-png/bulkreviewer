# BulkReviewer

Production-ready service-commerce website built with Next.js, React, Tailwind CSS, Neon Postgres, Drizzle ORM, Stripe, and Vercel.

## Stack

- Next.js 16
- React 19
- Tailwind CSS v4
- Neon Postgres + Drizzle ORM
- Stripe Checkout + webhooks
- Client accounts and admin dashboard

## Getting started

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

## Documentation

- `doc/architecture.md` — app structure and data flow
- `doc/vercel-deploy.md` — full Vercel deployment runbook
- `doc/caching-strategy.md` — per-route cache matrix and ISR strategy
- `doc/edge-caching-cloudflare.md` — CDN caching setup and Cloudflare runbook
- `doc/security.md` — security headers, auth, payments, and hardening checklist
- `doc/rate-limiting.md` — app + Cloudflare rate limiting and bot protection
- `doc/services-and-seo.md` — service catalog and SEO surfaces
- `doc/payments-stripe.md` — Stripe checkout and webhook setup

## Content and SEO

- Nineteen editorial guides under `/guides` covering SEO, Instagram and Facebook growth, app testing and release QA, app and website development, content writing, review growth, local SEO, and project assistance — all with JSON-LD, FAQ schema, and sitemap entries.
- Service catalog and pricing live in `scripts/catalog.ts`; run `npx tsx scripts/sync-catalog.ts` after changing packages to update the database.

## Deploy on Vercel

1. Import the repository into Vercel.
2. Set environment variables from `.env.example` (full list in `doc/vercel-deploy.md`).
3. Deploy.
4. Configure Stripe webhook endpoint (only if `CHECKOUT_PROVIDER=stripe`):
   - URL: `https://bulkreviewer.com/api/stripe/webhook`
   - Events: `checkout.session.completed`, `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`
5. Run migrations and seed against production Neon.
6. Optional: put Cloudflare in front per `doc/edge-caching-cloudflare.md`.

## Notes

- Review services are compliant reputation/review-growth systems only.
- No fake reviews or fabricated testimonials are sold.
