import type { MetadataRoute } from "next";
import { existsSync, readdirSync } from "fs";
import { join } from "path";
import { getPublishedServices } from "@/lib/queries";
import { DATA_GUIDES, DEFAULT_GUIDE_UPDATED_AT } from "@/data/guides";
import { BLOG_POSTS } from "@/data/blog";
import { SEO_PAGES } from "@/data/seo-pages";

export const revalidate = 86400;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

const STATIC_ROUTES: { path: string; lastModified: string; priority: number }[] = [
  { path: "", lastModified: "2027-01-02T00:00:00.000Z", priority: 1 },
  { path: "/services", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.9 },
  { path: "/google-reviews", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.9 },
  { path: "/solutions", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.85 },
  { path: "/tools", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.85 },
  { path: "/tools/review-score-calculator", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.8 },
  { path: "/guides", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.8 },
  { path: "/blog", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.8 },
  { path: "/glossary", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.8 },
  { path: "/answers", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.8 },
  { path: "/compare", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.8 },
  { path: "/cost", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.8 },
  { path: "/templates", lastModified: "2027-01-02T00:00:00.000Z", priority: 0.7 },
  { path: "/resources", lastModified: "2027-01-01T00:00:00.000Z", priority: 0.7 },
  { path: "/about", lastModified: "2027-01-01T00:00:00.000Z", priority: 0.6 },
  { path: "/contact", lastModified: "2027-01-01T00:00:00.000Z", priority: 0.6 },
];

function safeIsoDate(value?: string | Date | null): Date | undefined {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/**
 * Hand written static guide pages live as folders under
 * src/app/(site)/guides/<slug>/page.tsx. Scan the directory at request time so a
 * new static guide is included in the sitemap automatically without editing
 * this file. Dynamic data driven guides come from DATA_GUIDES below.
 */
function staticGuideSlugs(): string[] {
  try {
    const dir = join(process.cwd(), "src/app/(site)/guides");
    return readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && entry.name !== "[slug]")
      .map((entry) => entry.name)
      .filter((slug) => existsSync(join(dir, slug, "page.tsx")));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  for (const route of STATIC_ROUTES) {
    entries.push({
      url: `${SITE_URL}${route.path}`,
      lastModified: safeIsoDate(route.lastModified),
      changeFrequency: route.path === "" ? "weekly" : "monthly",
      priority: route.priority,
    });
  }

  const dataGuideSlugs = new Set(DATA_GUIDES.map((guide) => guide.slug));
  for (const slug of staticGuideSlugs()) {
    if (dataGuideSlugs.has(slug)) continue;
    entries.push({
      url: `${SITE_URL}/guides/${slug}`,
      lastModified: safeIsoDate(DEFAULT_GUIDE_UPDATED_AT),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const guide of DATA_GUIDES) {
    entries.push({
      url: `${SITE_URL}/guides/${guide.slug}`,
      lastModified: safeIsoDate(guide.updatedAt ?? DEFAULT_GUIDE_UPDATED_AT),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const post of BLOG_POSTS) {
    entries.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: safeIsoDate(post.date),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const page of SEO_PAGES) {
    entries.push({
      url: `${SITE_URL}${page.path}`,
      lastModified: safeIsoDate(page.updatedAt),
      changeFrequency: "monthly",
      priority: page.family === "solution" || page.family === "tool" ? 0.8 : 0.7,
    });
  }

  try {
    const services = await getPublishedServices();
    for (const service of services as any[]) {
      entries.push({
        url: `${SITE_URL}/services/${service.slug}`,
        lastModified: safeIsoDate(service.updatedAt),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  } catch {
    // DB unavailable at build time; static routes still emit.
  }

  const unique = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of entries) {
    unique.set(entry.url, entry);
  }
  return Array.from(unique.values());
}
