# Rate limiting and bot protection

Two layers of abuse protection: application-level rate limiting (always on, works without Cloudflare) and edge rules (Cloudflare, when enabled).

## Layer 1: Application rate limiter (`src/lib/rate-limit.ts`)

A fixed-window rate limiter backed by the Neon Postgres `rate_limits` table. Because state lives in the shared database, limits hold across every Vercel serverless instance and cold start — unlike in-memory limiters that reset per instance.

### How it works

- Each request computes a bucket key (usually `scope:clientIp`) and atomically upserts a row: `count` increments inside the window, resets when `reset_at` passes.
- `rateLimit(key, limit, windowSeconds)` returns `{ success, remaining, resetAt }`.
- Exceeding the limit returns HTTP **429** with a `Retry-After` header (API routes) or redirects with `?error=limited` (auth forms).
- Client IP resolution order: `cf-connecting-ip` (Cloudflare) → `x-forwarded-for` (Vercel/proxies) → `x-real-ip` → `unknown`.
- **Fails open**: if the database is unreachable or errors, requests are allowed — a DB outage cannot take the site offline. Abuse protection pauses, availability wins.
- Expired buckets are cleaned up opportunistically (~2% of calls delete rows older than 24h).

### Current limits

| Endpoint / action | Scope | Limit | Window | Response when exceeded |
| --- | --- | --- | --- | --- |
| `POST /api/leads` | IP | 5 requests | 10 min | 429 JSON |
| `POST /api/checkout` | IP | 10 requests | 1 hour | 429 JSON |
| `loginAction` | IP | 10 attempts | 15 min | redirect `/login?error=limited` |
| `registerAction` | IP | 5 attempts | 15 min | redirect `/register?error=limited` |

These thresholds are deliberately generous for humans (a real user submits a lead or checks out a handful of times) while stopping scripted abuse, credential stuffing, and order spam.

### Adding a limit to a new endpoint

```ts
import { getClientIp, rateLimit, rateLimitedResponse } from "@/lib/rate-limit";

const ip = await getClientIp();
const rl = await rateLimit(`my-scope:${ip}`, 10, 3600); // 10 per hour
if (!rl.success) return rateLimitedResponse(rl.resetAt);
```

For server actions, `redirect("/path?error=limited")` instead of `rateLimitedResponse`.

## Layer 2: Cloudflare edge rules (recommended on top)

The app limiter stops application abuse; Cloudflare stops volumetric/bot abuse before it ever reaches Vercel. Configure in **Cloudflare dashboard → Security**:

### Rate Limiting rule (free plan includes 1)

- **Name**: `api-and-auth-throttle`
- **When incoming requests match**: `(http.request.uri.path contains "/api/") or (http.request.uri.path in {"/login" "/register"})`
- **Rate**: 60 requests per 1 minute per IP
- **Action**: Block for 10 minutes

This is a coarse safety net above the finer app-level limits — bots get dropped at the edge, real users never notice.

### WAF custom rule (free, recommended)

- **Name**: `block-bad-bots`
- **When**: `cf.client.bot` is true **and** URI path starts with `/api/` or equals `/login` or `/register`
- **Action**: Block

### Bot Fight Mode

Security → Bots → enable **Bot Fight Mode** (free). Challenges known-bad automation before it reaches the app.

### Why both layers

- Cloudflare alone: app is unprotected if Cloudflare is bypassed (direct `*.vercel.app` URL) or misconfigured.
- App alone: volumetric floods still consume Vercel function invocations before the DB check runs.
- Together: edge drops the flood, app enforces precise per-endpoint limits even for traffic that looks legitimate.

### Optional: lock down the Vercel URL

To prevent bypassing Cloudflare via the `*.vercel.app` domain, in Vercel → Project → Settings → Domains, the deployment URL can be protected or the app can check a shared secret header injected by a Cloudflare Worker/Transform Rule. Lower priority — the app limiter already covers abuse on any hostname.

## Tuning guide

- Legitimate traffic growing? Raise limits gradually; watch `rate_limits` row counts and 429 rates in Vercel logs.
- Attack in progress? Lower windows first (e.g. leads 5/10min → 3/10min), then tighten Cloudflare rule to 30/min.
- Never rate-limit by email alone for login — attackers rotate emails; IP + optional email-hash keys (`auth-login:${ip}:${emailHash}`) can be combined for credential-stuffing detection later.
