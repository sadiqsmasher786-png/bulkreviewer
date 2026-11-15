# Vercel deployment

## Free-tier compatible setup

- Framework: Next.js
- Region: choose closest to your users
- Build command: `npm run build`
- Install command: `npm install`

## Required environment variables

Set these in Vercel Production:

- `DATABASE_URL`
- `DATABASE_URL_UNPOOLED`
- `JWT_SECRET`
- `NEXT_PUBLIC_SITE_URL`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_CURRENCY`

Optional:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`
- Cloudinary vars if media uploads are added later

## Post-deploy

1. Run migrations against production Neon.
2. Seed admin user and initial services.
3. Configure Stripe webhook URL.
4. Verify checkout and webhook flow in Stripe test mode.
