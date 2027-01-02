import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "X-Download-Options", value: "noopen" },
  { key: "Origin-Agent-Cluster", value: "?1" },
  // same-origin-allow-popups keeps Stripe/OAuth-style popups working while
  // still isolating this origin from cross-origin window references.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
] as const;

// Hashed build assets under /_next/static already get `public, max-age=31536000, immutable`
// from the framework. These routes serve versioned or rarely changing files, so pin the same
// long-lived policy explicitly for browsers, the Vercel edge (Vercel-CDN-Cache-Control),
// and any CDN sitting in front (Cloudflare reads the standard s-maxage/max-age values).
const immutableCacheHeaders = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
  { key: "Vercel-CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
  // Cloudflare's native edge TTL header — explicit 1-year edge caching without
  // needing a Cache Rule, while browsers still honor the standard max-age.
  { key: "CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
] as const;

const IMMUTABLE_ASSET_PATHS = [
  "/icon.svg",
  "/favicon.ico",
  "/manifest.webmanifest",
  "/opengraph-image",
  "/images/:path*",
  "/fonts/:path*",
  "/assets/:path*",
];

// Metadata routes (sitemap/robots/security.txt) do not emit s-maxage on their own; give
// CDNs a day of edge caching plus a week of stale-while-revalidate while browsers
// still revalidate on every visit.
const DAY_CACHE_HEADERS = [
  { key: "Cache-Control", value: "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=604800" },
  { key: "Vercel-CDN-Cache-Control", value: "public, s-maxage=86400, stale-while-revalidate=604800" },
  { key: "CDN-Cache-Control", value: "public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=604800" },
] as const;

// Guide and blog pages use 7-day ISR; give CDNs a longer edge TTL with SWR so
// content stays fresh at the edge while origin revalidates in background.
const WEEK_CACHE_HEADERS = [
  { key: "Cache-Control", value: "public, max-age=0, s-maxage=604800, stale-while-revalidate=31536000, stale-if-error=86400" },
  { key: "Vercel-CDN-Cache-Control", value: "public, s-maxage=604800, stale-while-revalidate=31536000" },
  { key: "CDN-Cache-Control", value: "public, s-maxage=604800, stale-while-revalidate=31536000, stale-if-error=86400" },
] as const;

const DAY_CACHE_PATHS = ["/sitemap.xml", "/robots.txt", "/.well-known/:path*"];

const WEEK_CACHE_PATHS = ["/guides", "/guides/:path*", "/blog", "/blog/:path*"];

// ISR catalog and content pages (/, /services*, /solutions*, /tools*,
// /google-reviews, /checkout/[package], static pages). Services revalidate
// hourly while programmatic SEO pages revalidate daily; giving the edge a full
// day of fresh TTL plus a week of stale-while-revalidate keeps HTML fast at
// Cloudflare and Vercel without serving meaningfully stale content. Guides and
// blog are intentionally absent here: they have their own 7 day policy in
// WEEK_CACHE_PATHS above.
const ISR_EDGE_HEADERS = [
  { key: "Cache-Control", value: "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400" },
  { key: "Vercel-CDN-Cache-Control", value: "public, s-maxage=86400, stale-while-revalidate=604800" },
  { key: "CDN-Cache-Control", value: "public, s-maxage=86400, stale-while-revalidate=604800, stale-if-error=86400" },
] as const;

const ISR_EDGE_PATHS = [
  "/",
  "/services",
  "/services/:path*",
  "/google-reviews",
  "/checkout/:path*",
  "/about",
  "/contact",
  "/resources",
  "/tools",
  "/tools/:path*",
  "/privacy-policy",
  "/terms",
  "/login",
  "/register",
];

// Programmatic SEO pages are fully static between deploys: content only changes
// when the site is redeployed or data files are updated. Give the edge a long
// fresh TTL plus a year of stale while revalidate so Cloudflare and the Vercel
// edge serve these pages from cache almost always. HTML can never be truly
// immutable for years safely, so 30 days fresh + 1 year SWR is the practical
// maximum; deploys and the daily ISR revalidate keep content correct.
const PROGRAMMATIC_CACHE_HEADERS = [
  { key: "Cache-Control", value: "public, max-age=0, s-maxage=2592000, stale-while-revalidate=31536000, stale-if-error=2592000" },
  { key: "Vercel-CDN-Cache-Control", value: "public, s-maxage=2592000, stale-while-revalidate=31536000" },
  { key: "CDN-Cache-Control", value: "public, s-maxage=2592000, stale-while-revalidate=31536000, stale-if-error=2592000" },
] as const;

const PROGRAMMATIC_CACHE_PATHS = [
  "/solutions",
  "/solutions/:path*",
  "/glossary",
  "/glossary/:path*",
  "/answers",
  "/answers/:path*",
  "/compare",
  "/compare/:path*",
  "/cost",
  "/cost/:path*",
  "/templates",
  "/templates/:path*",
];

// Private routes must never be stored by a CDN or browser cache. Account and admin
// pages already emit this via dynamic rendering; pinning it here guarantees API
// responses (session config, checkout, leads, Stripe webhook) stay uncached even if
// rendering mode changes later.
const NO_STORE_HEADERS = [
  { key: "Cache-Control", value: "private, no-cache, no-store, max-age=0, must-revalidate" },
] as const;

const NO_STORE_PATHS = ["/api", "/api/:path*", "/account", "/account/:path*", "/track/:path*"];

const assetPrefix = process.env.NEXT_PUBLIC_ASSET_PREFIX?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  ...(assetPrefix ? { assetPrefix } : {}),
  reactCompiler: true,
  poweredByHeader: false,
  compiler: process.env.NODE_ENV === "production" ? { removeConsole: { exclude: ["error", "warn"] } } : undefined,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async headers() {
    return [
      { source: "/(.*)", headers: [...securityHeaders] },
      ...IMMUTABLE_ASSET_PATHS.map((source) => ({
        source,
        headers: [...immutableCacheHeaders],
      })),
      ...DAY_CACHE_PATHS.map((source) => ({
        source,
        headers: [...DAY_CACHE_HEADERS],
      })),
      ...WEEK_CACHE_PATHS.map((source) => ({
        source,
        headers: [...WEEK_CACHE_HEADERS],
      })),
      ...ISR_EDGE_PATHS.map((source) => ({
        source,
        headers: [...ISR_EDGE_HEADERS],
      })),
      ...PROGRAMMATIC_CACHE_PATHS.map((source) => ({
        source,
        headers: [...PROGRAMMATIC_CACHE_HEADERS],
      })),
      ...NO_STORE_PATHS.map((source) => ({
        source,
        headers: [...NO_STORE_HEADERS],
      })),
    ];
  },
};

export default nextConfig;
