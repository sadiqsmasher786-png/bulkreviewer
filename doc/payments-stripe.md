# Stripe payments

BulkReviewer uses Stripe hosted Checkout for package purchases.

## Required env vars

- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_CURRENCY` (default `usd`)

## Webhook endpoint

`POST /api/stripe/webhook`

Recommended events:

- `checkout.session.completed`
- `payment_intent.succeeded`
- `payment_intent.payment_failed`
- `charge.refunded`

The webhook is the source of truth for marking orders paid. The browser success redirect only confirms UX state.
