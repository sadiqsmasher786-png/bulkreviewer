import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
] as const;

// Hashed build assets under /_next/static already get `public, max-age=31536000, immutable`
// from the framework. These routes serve versioned or rarely changing files, so pin the same
// long-lived policy explicitly for browsers and CDNs.
const immutableCacheHeaders = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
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

// Metadata routes (sitemap/robots) do not emit s-maxage on their own; give CDNs a day of
// edge caching while browsers still revalidate.
const DAY_CACHE_HEADERS = [
  { key: "Cache-Control", value: "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800" },
] as const;

const DAY_CACHE_PATHS = ["/sitemap.xml", "/robots.txt"];

// Private routes must never be stored by a CDN or browser cache. Account and admin
// pages already emit this via dynamic rendering; pinning it here guarantees API
// responses (session config, checkout, leads, Stripe webhook) stay uncached even if
// rendering mode changes later.
const NO_STORE_HEADERS = [
  { key: "Cache-Control", value: "private, no-cache, no-store, max-age=0, must-revalidate" },
] as const;

const NO_STORE_PATHS = ["/api/:path*", "/admin/:path*", "/account/:path*"];

const nextConfig: NextConfig = {
  reactCompiler: true,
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
      ...NO_STORE_PATHS.map((source) => ({
        source,
        headers: [...NO_STORE_HEADERS],
      })),
    ];
  },
};

export default nextConfig;
