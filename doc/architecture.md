# Architecture

BulkReviewer uses a standard Next.js App Router architecture:

- `src/app/(site)` for public marketing and service pages
- `src/app/(auth)` for login/register
- `src/app/account` for client portal
- `src/app/admin` for admin operations
- `src/app/api` for checkout, leads, Stripe webhook, and config endpoints
- `src/db` for Drizzle schema/client
- `src/lib` for auth, queries, Stripe, validation, and utilities

## Data flow

1. Public users browse services and packages.
2. Checkout creates an order and Stripe Checkout Session.
3. Stripe redirects back to success/cancel pages.
4. Stripe webhook verifies payment and marks the order paid.
5. Invoice is generated after successful payment.
6. Client users can view orders and invoices in `/account`.
7. Admin users manage services, packages, orders, leads, and users.
