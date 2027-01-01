import type { MetadataRoute } from "next";
import { existsSync, readdirSync } from "fs";
import { join } from "path";
import { getPublishedServices } from "@/lib/queries";
import { DATA_GUIDES } from "@/data/guides";
import { BLOG_POSTS } from "@/data/blog";

export const revalidate = 86400;

const BASE_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/google-reviews", priority: 0.9, changeFrequency: "weekly" },
  { path: "/tools/review-score-calculator", priority: 0.8, changeFrequency: "monthly" },
  { path: "/guides", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/resources", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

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
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  const entries: MetadataRoute.Sitemap = BASE_ROUTES.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Static guide pages (hand written folders), auto discovered.
  const dataGuideSlugs = new Set(DATA_GUIDES.map((g) => g.slug));
  for (const slug of staticGuideSlugs()) {
    if (dataGuideSlugs.has(slug)) continue;
    entries.push({
      url: `${base}/guides/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Data driven guides (src/data/guides/*) served by /guides/[slug].
  for (const guide of DATA_GUIDES) {
    entries.push({
      url: `${base}/guides/${guide.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Blog posts (src/data/blog.ts) served by /blog/[slug].
  for (const post of BLOG_POSTS) {
    entries.push({
      url: `${base}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  try {
    const services = await getPublishedServices();
    for (const service of services as any[]) {
      entries.push({
        url: `${base}/services/${service.slug}`,
        lastModified: service.updatedAt ? new Date(service.updatedAt) : now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  } catch {
    // DB unavailable at build time; static routes still emit.
  }

  return entries;
}
