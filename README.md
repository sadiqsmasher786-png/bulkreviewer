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

## Deploy on Vercel

1. Import the repository into Vercel.
2. Set environment variables from `.env.example`.
3. Deploy.
4. Configure Stripe webhook endpoint:
   - URL: `https://your-domain.com/api/stripe/webhook`
   - Events: `checkout.session.completed`, `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`
5. Run migrations and seed against production Neon.

## Notes

- Review services are compliant reputation/review-growth systems only.
- No fake reviews or fabricated testimonials are sold.
