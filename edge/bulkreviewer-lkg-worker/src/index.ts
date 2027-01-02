interface R2Object {
  body?: BodyInit;
  httpMetadata?: { contentType?: string };
  customMetadata?: Record<string, string>;
  json?: () => Promise<unknown>;
}

interface R2PutOptions {
  httpMetadata?: { contentType?: string };
  customMetadata?: Record<string, string>;
}

interface R2Bucket {
  get(key: string): Promise<R2Object | null>;
  head(key: string): Promise<R2Object | null>;
  put(key: string, value: BodyInit | string, options?: R2PutOptions): Promise<unknown>;
  delete(key: string): Promise<void>;
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

interface ScheduledEvent {
  cron?: string;
  scheduledTime?: number;
}

interface Env {
  LKG: R2Bucket;
  ORIGIN_TIMEOUT_MS?: string;
  LKG_EMERGENCY_MAX_AGE_S?: string;
  LKG_WRITE_MIN_INTERVAL_S?: string;
  LKG_MIN_BYTES?: string;
  WARM_BATCH_SIZE?: string;
  EDGE_CACHE_MAX_AGE_S?: string;
  EDGE_CACHE_VERSION?: string;
}

const COMPLETE_MARKER = "</html>";
const NOINDEX_RE = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i;
const NEXT_ERROR_RE = /(__next_error__|NEXT_HTTP_ERROR_FALLBACK|NEXT_NOT_FOUND)/i;
const TRACKING_PARAMS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "msclkid",
  "ref",
  "source",
]);
const ALLOWED_EXACT = new Set(["/", "/google-reviews", "/about", "/contact", "/resources"]);
const ALLOWED_PREFIXES = [
  "/services",
  "/guides",
  "/blog",
  "/tools",
  "/solutions",
  "/glossary",
  "/templates",
  "/compare",
  "/answers",
  "/cost",
];

// Programmatic SEO families are fully static between deploys, so they are safe
// to hold in the Cloudflare edge cache (Cache API) for a long fresh window.
// Catalog pages (/services, /guides, /blog, /tools) are excluded because their
// content changes hourly via ISR and they only need the R2 LKG safety net.
const EDGE_CACHE_PREFIXES = [
  "/solutions",
  "/glossary",
  "/answers",
  "/compare",
  "/cost",
  "/templates",
];

// Browser facing header restored on edge cache hits. Browsers must never pin
// HTML for weeks, so max-age stays 0 while s-maxage/SWR describe the edge copy.
const BROWSER_CACHE_CONTROL =
  "public, max-age=0, s-maxage=2592000, stale-while-revalidate=31536000, stale-if-error=2592000";

function num(env: Env, key: keyof Env, fallback: number): number {
  const value = Number(env[key]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function isAllowedHost(hostname: string): boolean {
  return hostname === "bulkreviewer.com" || hostname === "www.bulkreviewer.com";
}

function isAllowedPath(pathname: string): boolean {
  if (ALLOWED_EXACT.has(pathname)) return true;
  return ALLOWED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

function queryIsSafe(url: URL): boolean {
  for (const [key] of url.searchParams) {
    if (!TRACKING_PARAMS.has(key)) return false;
  }
  return true;
}

function normalizePath(pathname: string): string {
  if (pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

function isEdgeCacheablePath(pathname: string): boolean {
  return EDGE_CACHE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

function lkgKey(pathname: string): string {
  return `v1/bulkreviewer.com${normalizePath(pathname)}`;
}

function eligible(request: Request): boolean {
  if (request.method !== "GET") return false;
  const accept = request.headers.get("accept") || "";
  if (!accept.includes("text/html")) return false;
  if (request.headers.get("rsc") === "1") return false;
  if (request.headers.get("next-router-prefetch") || request.headers.get("next-router-state-tree")) {
    return false;
  }

  const url = new URL(request.url);
  if (!isAllowedHost(url.hostname)) return false;
  if (!isAllowedPath(url.pathname)) return false;
  if (!queryIsSafe(url)) return false;
  return true;
}

function htmlHeaders(contentType: string | null, extra: Record<string, string> = {}): Record<string, string> {
  return {
    "content-type": contentType || "text/html; charset=utf-8",
    "cache-control": "public, max-age=60, stale-while-revalidate=120",
    "x-content-type-options": "nosniff",
    ...extra,
  };
}

async function fetchWithTimeout(request: Request, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort("origin-timeout"), timeoutMs);
  const headers = new Headers(request.headers);
  headers.set("accept-encoding", "identity");
  const originRequest = new Request(request.url, {
    method: request.method,
    headers,
    redirect: "manual",
  });
  try {
    return await fetch(originRequest, { signal: controller.signal, redirect: "manual" });
  } finally {
    clearTimeout(timer);
  }
}

async function serveLkg(env: Env, key: string): Promise<Response | null> {
  const object = await env.LKG.get(key);
  if (!object) return null;

  const storedAt = Date.parse(object.customMetadata?.storedAt || "");
  const emergencyMaxAge = num(env, "LKG_EMERGENCY_MAX_AGE_S", 7776000) * 1000;
  if (!Number.isFinite(storedAt) || Date.now() - storedAt > emergencyMaxAge) {
    return null;
  }

  return new Response(object.body ?? null, {
    status: 200,
    headers: htmlHeaders(object.httpMetadata?.contentType || "text/html; charset=utf-8", {
      "x-bulkreviewer-lkg": "hit-r2",
      "x-bulkreviewer-lkg-stored-at": new Date(storedAt).toISOString(),
    }),
  });
}

async function maybePutLkg(
  env: Env,
  key: string,
  response: Response,
  requestUrl: string,
  forceWrite = false,
): Promise<void> {
  if (response.headers.has("set-cookie")) return;
  const cacheControl = response.headers.get("cache-control") || "";
  if (/no-store|private/i.test(cacheControl)) return;

  const minInterval = num(env, "LKG_WRITE_MIN_INTERVAL_S", 21600) * 1000;
  if (!forceWrite) {
    const head = await env.LKG.head(key).catch(() => null);
    const lastStored = Date.parse(head?.customMetadata?.storedAt || "");
    if (Number.isFinite(lastStored) && Date.now() - lastStored < minInterval) return;
  }

  const html = await response.text();
  const minBytes = num(env, "LKG_MIN_BYTES", 8000);
  if (html.length < minBytes) return;
  if (!html.includes(COMPLETE_MARKER)) return;
  if (!html.includes("<h1")) return;
  if (NOINDEX_RE.test(html)) return;
  if (NEXT_ERROR_RE.test(html)) return;

  const now = new Date().toISOString();
  await env.LKG.put(key, html, {
    httpMetadata: { contentType: "text/html; charset=utf-8" },
    customMetadata: {
      storedAt: now,
      url: requestUrl,
      status: "200",
    },
  });
}

interface EdgeCache {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
}

function edgeCacheStore(): EdgeCache {
  return (caches as unknown as { default: EdgeCache }).default;
}

// Cache API keys on the request URL. Appending a version param gives us a
// cheap global invalidation: bump EDGE_CACHE_VERSION after a deploy that
// changes page HTML and every stored copy becomes unreachable immediately.
function edgeCacheKey(request: Request, env: Env): Request {
  const url = new URL(request.url);
  url.searchParams.set("__bulkreviewer_edge_v", String(num(env, "EDGE_CACHE_VERSION", 1)));
  return new Request(url.toString(), request);
}

async function edgeCachePut(env: Env, request: Request, response: Response): Promise<void> {
  if (response.headers.has("set-cookie")) return;
  if (/vary:\s*\*/i.test(response.headers.get("vary") || "")) return;

  const maxAge = num(env, "EDGE_CACHE_MAX_AGE_S", 2592000);
  const headers = new Headers(response.headers);
  // The stored copy carries the long edge TTL; the copy returned to the
  // browser is rebuilt on every hit with browser safe headers.
  headers.set("cache-control", `public, max-age=${maxAge}`);
  headers.delete("set-cookie");

  const body = await response.arrayBuffer();
  if (body.byteLength < 2000) return;
  await edgeCacheStore().put(edgeCacheKey(request, env), new Response(body, { status: 200, headers }));
}

async function edgeCacheMatch(request: Request, env: Env): Promise<Response | null> {
  try {
    const hit = await edgeCacheStore().match(edgeCacheKey(request, env));
    if (!hit) return null;
    const headers = new Headers(hit.headers);
    headers.set("cache-control", BROWSER_CACHE_CONTROL);
    headers.set("x-bulkreviewer-edge-cache", "hit");
    return new Response(hit.body, { status: hit.status, statusText: hit.statusText, headers });
  } catch {
    return null;
  }
}

function sitemapLocs(xml: string, host: string): string[] {
  const urls: string[] = [];
  const regex = /<loc>([^<]+)<\/loc>/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(xml))) {
    try {
      const url = new URL(match[1].trim());
      if (url.hostname === host && isAllowedPath(url.pathname) && queryIsSafe(url)) {
        urls.push(url.toString());
      }
    } catch {
      // Ignore malformed sitemap URLs.
    }
  }
  return urls;
}

async function warmBatch(env: Env): Promise<void> {
  const host = "bulkreviewer.com";
  const sitemapResponse = await fetch(`https://${host}/sitemap.xml`, {
    headers: {
      accept: "application/xml,text/xml,*/*",
      "user-agent": "BulkReviewerLKGWarmer/1.0",
    },
  });
  if (!sitemapResponse.ok) return;

  const urls = sitemapLocs(await sitemapResponse.text(), host);
  if (urls.length === 0) return;

  const cursorKey = "_meta/warm-cursor.json";
  let offset = 0;
  const cursorObject = await env.LKG.get(cursorKey).catch(() => null);
  if (cursorObject?.json) {
    try {
      const parsed = (await cursorObject.json()) as { offset?: number };
      if (typeof parsed.offset === "number" && parsed.offset >= 0 && parsed.offset < urls.length) {
        offset = parsed.offset;
      }
    } catch {
      offset = 0;
    }
  }

  const batchSize = Math.min(num(env, "WARM_BATCH_SIZE", 18), 25);
  const batch: string[] = [];
  for (let index = 0; index < Math.min(batchSize, urls.length); index += 1) {
    batch.push(urls[(offset + index) % urls.length]);
  }

  const concurrency = 4;
  for (let index = 0; index < batch.length; index += concurrency) {
    const chunk = batch.slice(index, index + concurrency);
    await Promise.allSettled(
      chunk.map(async (targetUrl) => {
        const response = await fetch(targetUrl, {
          headers: {
            accept: "text/html",
            "user-agent": "BulkReviewerLKGWarmer/1.0",
            "x-bulkreviewer-lkg-warm": "1",
          },
          redirect: "manual",
        });
        await response.arrayBuffer();
      }),
    );
  }

  const nextOffset = (offset + batch.length) % urls.length;
  await env.LKG.put(
    cursorKey,
    JSON.stringify({ offset: nextOffset, total: urls.length, updatedAt: new Date().toISOString() }),
    { httpMetadata: { contentType: "application/json" } },
  );
}

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    ctx.passThroughOnException();
    if (!eligible(request)) return fetch(request);

    const url = new URL(request.url);
    const key = lkgKey(url.pathname);
    const isWarm = request.headers.get("x-bulkreviewer-lkg-warm") === "1";
    const edgeCacheable = isEdgeCacheablePath(url.pathname);
    const timeoutMs = num(env, "ORIGIN_TIMEOUT_MS", 8000);

    if (edgeCacheable && !isWarm) {
      const cached = await edgeCacheMatch(request, env);
      if (cached) return cached;
    }

    try {
      const upstream = await fetchWithTimeout(request, timeoutMs);

      if ([301, 302, 307, 308, 404, 410].includes(upstream.status)) {
        ctx.waitUntil(env.LKG.delete(key).catch(() => undefined));
        return upstream;
      }

      const contentType = upstream.headers.get("content-type") || "";
      if (upstream.status === 200 && contentType.includes("text/html")) {
        const snapshot = upstream.clone();
        const edgeSnapshot = edgeCacheable ? upstream.clone() : null;
        ctx.waitUntil(maybePutLkg(env, key, snapshot, request.url, isWarm).catch(() => undefined));
        if (edgeSnapshot) {
          ctx.waitUntil(edgeCachePut(env, request, edgeSnapshot).catch(() => undefined));
        }
        const headers = new Headers(upstream.headers);
        if (edgeCacheable) headers.set("x-bulkreviewer-edge-cache", "miss");
        return new Response(upstream.body, { status: upstream.status, statusText: upstream.statusText, headers });
      }

      if (upstream.status === 402 || upstream.status === 429 || upstream.status >= 500) {
        const lkg = await serveLkg(env, key);
        if (lkg) return lkg;
      }

      return upstream;
    } catch {
      const lkg = await serveLkg(env, key);
      if (lkg) return lkg;
      return new Response(
        "<!doctype html><html lang='en'><head><meta charset='utf-8'><title>BulkReviewer</title></head><body style='font-family:system-ui;max-width:560px;margin:80px auto;padding:0 16px'><h1>We will be right back</h1><p>BulkReviewer is experiencing a short technical interruption. Please refresh in a minute or contact us directly on WhatsApp.</p></body></html>",
        {
          status: 503,
          headers: htmlHeaders("text/html; charset=utf-8", { "retry-after": "60" }),
        },
      );
    }
  },

  async scheduled(_event: ScheduledEvent, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(warmBatch(env));
  },
};

export default worker;
