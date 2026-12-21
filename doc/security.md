# Security

Security posture of BulkReviewer: what is enforced in code, what the infrastructure provides, and what still needs attention before/after production launch.

## Implemented in code

### HTTP security headers (`next.config.ts`)

Applied to every response:

- `X-Frame-Options: DENY` — clickjacking protection
- `X-Content-Type-Options: nosniff` — MIME sniffing protection
- `Referrer-Policy: strict-origin-when-cross-origin` — limits referrer leakage
- `Permissions-Policy: camera=(), microphone=(), geolocation=()` — disables unused browser APIs
- `Strict-Transport-Security: max-age=63072000; includeSubDomains` — forces HTTPS for 2 years on all subdomains

Consider adding a Content-Security-Policy once analytics/marketing scripts are finalized; a strict CSP needs testing against Stripe Checkout redirects and WhatsApp/Telegram links.

### Authentication and sessions (`src/lib/auth.ts`, `src/app/(auth)/actions.ts`)

- Passwords hashed with **bcrypt, cost factor 12**
- Sessions are **JWT (HS256, 7 day expiry)** stored in an **httpOnly, Secure (in production), SameSite=Lax** cookie — not accessible to JavaScript, mitigating XSS token theft
- `JWT_SECRET` must be a long random value; it is server-only, never exposed to the client
- Admin and account areas check the session server-side on every request

### Payments (`src/app/api/stripe/webhook/route.ts`)

- Stripe webhook verifies the **`stripe-signature` header** with `STRIPE_WEBHOOK_SECRET` before processing — forged events are rejected
- Webhook (not the browser redirect) is the source of truth for marking orders paid
- Card checkout is **disabled by default** (`CHECKOUT_PROVIDER` must be `stripe` plus all Stripe env vars); default ordering is WhatsApp/Telegram with bank transfer or PayPal arranged manually

### Input validation

- All form input validated with **zod** schemas (`src/lib/validators.ts`) before touching the database
- Drizzle ORM parameterizes all queries — no string-concatenated SQL
- Error paths redirect generically; no stack traces or internals are exposed to users

### Data protection

- `.env` is gitignored; secrets never enter the repository
- Privacy policy documents collection, retention, and user rights (GDPR/UK GDPR aware)
- Only published services/packages are publicly visible; unpublished catalog items 404

## Infrastructure-provided

- **Vercel**: TLS termination, DDoS mitigation, isolated serverless functions
- **Neon Postgres**: encrypted connections, automated backups, point-in-time recovery on paid plans
- **Cloudflare** (when enabled): WAF, bot filtering, DDoS protection, edge TLS — see `doc/edge-caching-cloudflare.md`

## Known gaps / recommendations

| Item | Status | Action |
| --- | --- | --- |
| Rate limiting on `/api/leads`, `/api/checkout`, login/register | Implemented | Postgres-backed limiter in `src/lib/rate-limit.ts` — see `doc/rate-limiting.md` for limits and Cloudflare edge rules |
| Content-Security-Policy header | Not set | Add after auditing third-party scripts |
| Turnstile bot protection | Optional env vars exist, `NEXT_PUBLIC_DISABLE_TURNSTILE=true` currently | Enable Turnstile keys on lead/checkout forms when ready |
| Admin 2FA | Not implemented | Consider for the admin dashboard |
| Dependency auditing | Manual | Run `npm audit` in CI; keep dependencies updated |
| Secret rotation | Manual | Rotate `JWT_SECRET`, Stripe keys, and DB passwords periodically; the GitHub PAT shared during setup should be rotated/revoked after use |

## Incident notes

- If `JWT_SECRET` leaks: rotate it — all sessions invalidate immediately (users re-login).
- If Stripe keys leak: roll keys in the Stripe dashboard, update Vercel env vars, redeploy.
- If the database URL leaks: rotate the Neon password/connection string immediately.
