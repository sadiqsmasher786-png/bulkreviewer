import type { MetadataRoute } from "next";

export const revalidate = 86400;

const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Paths that must never be crawled or indexed: authenticated areas, transactional
// checkout flows, auth pages, and all API endpoints.
const PRIVATE_PATHS = [
  "/admin",
  "/admin/",
  "/account",
  "/account/",
  "/api/",
  "/checkout",
  "/checkout/",
  "/login",
  "/register",
];

// Aggressive SEO/scraper bots that burn crawl budget and scrape content without
// sending traffic back. Blocking them is standard enterprise practice and does
// not affect Google, Bing, or AI answer engines.
const BLOCKED_BOTS = [
  "AhrefsBot",
  "SemrushBot",
  "SemrushBot-SA",
  "DotBot",
  "MJ12bot",
  "BLEXBot",
  "PetalBot",
  "DataForSeoBot",
  "Bytespider",
  "SerpstatBot",
  "ZoominfoBot",
  "Screaming Frog SEO Spider",
];

// AI crawlers that power answer engines and send referral traffic, allowed.
// AI *training* crawlers that do not send visitors are blocked separately below.
const AI_SEARCH_BOTS = [
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT browsing on demand
  "PerplexityBot",
  "Perplexity-User",
  "Claude-User",
  "Claude-SearchBot",
  "Google-CloudVertexBot",
  "Google-Extended", // controls Gemini training; treated as a crawler token here
  "Applebot-Extended",
  "meta-externalagent",
];

// Pure AI training crawlers with no referral benefit, blocked to protect content.
const AI_TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "GoogleOther",
  "cohere-ai",
  "AI2Bot",
  "Diffbot",
  "ImagesiftBot",
  "omgili",
  "Timpibot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // 1. Private paths are disallowed for every crawler, including the allowed bots.
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      // 2. Block scrapers and AI training crawlers explicitly.
      {
        userAgent: [...BLOCKED_BOTS, ...AI_TRAINING_BOTS],
        disallow: "/",
      },
      // 3. Reinforce the private-path block for major search engines so a future
      //    wildcard change can never accidentally expose admin/account/api.
      {
        userAgent: ["Googlebot", "Bingbot", "DuckDuckBot", "Slurp", "Baiduspider", "YandexBot", ...AI_SEARCH_BOTS],
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base.replace(/^https?:\/\//, ""),
  };
}
