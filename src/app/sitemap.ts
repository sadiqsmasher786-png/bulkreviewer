import type { MetadataRoute } from "next";
import { getPublishedServices } from "@/lib/queries";
import { DATA_GUIDES } from "@/data/guides";

export const revalidate = 3600;

const BASE_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/google-reviews", priority: 0.9, changeFrequency: "weekly" },
  { path: "/tools/review-score-calculator", priority: 0.8, changeFrequency: "monthly" },
  { path: "/guides", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/seo-ranking-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/instagram-organic-growth", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/facebook-page-growth", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/android-app-testing-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/android-release-qa-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/website-development-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/instagram-followers-explained", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/facebook-page-likes-vs-followers", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/social-media-growth-strategy", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/android-app-development-cost", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/website-redesign-seo-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/seo-content-writing-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/buy-google-reviews-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/technical-seo-checklist", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/google-reviews-local-seo", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/google-maps-setup-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/google-maps-ranking-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/app-development-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/assignment-project-guide", priority: 0.7, changeFrequency: "monthly" },
  { path: "/resources", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  const entries: MetadataRoute.Sitemap = BASE_ROUTES.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Content guides are fully static; list them all so new guides are picked up
  // automatically without editing this file.
  for (const guide of DATA_GUIDES) {
    entries.push({
      url: `${base}/guides/${guide.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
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
