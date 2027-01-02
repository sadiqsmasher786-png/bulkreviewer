import type { Guide } from "./types";
import { seoGuides } from "./seo";
import { localSeoGuides } from "./local-seo";
import { reviewGuides } from "./reviews";
import { socialGuides } from "./social";
import { androidGuides } from "./android";
import { iosGuides } from "./ios";
import { webGuides } from "./web";
import { softwareGuides } from "./software";
import { verticalGuides } from "./verticals";
import { aiGuides } from "./ai";
import { trendGuides } from "./trends";
import { contentGuides } from "./content";

export type { Guide, GuideSection, GuideFaq } from "./types";

/** Fallback ISO date for guides that do not set their own updatedAt. */
export const DEFAULT_GUIDE_UPDATED_AT = "2027-01-01T00:00:00.000Z";

/**
 * Slugs that already exist as hand written static pages under
 * src/app/(site)/guides/<slug>/page.tsx. The dynamic [slug] route skips
 * these so the richer static pages keep serving.
 */
export const STATIC_GUIDE_SLUGS = new Set([
  "seo-ranking-guide",
  "instagram-organic-growth",
  "facebook-page-growth",
  "android-app-testing-guide",
  "android-release-qa-guide",
  "website-development-guide",
  "instagram-followers-explained",
  "facebook-page-likes-vs-followers",
  "social-media-growth-strategy",
  "android-app-development-cost",
  "website-redesign-seo-guide",
  "seo-content-writing-guide",
  "technical-seo-checklist",
  "buy-google-reviews-guide",
  "google-maps-setup-guide",
  "google-maps-ranking-guide",
  "google-reviews-local-seo",
  "app-development-guide",
  "assignment-project-guide",
]);

export const DATA_GUIDES: Guide[] = [
  ...seoGuides,
  ...localSeoGuides,
  ...reviewGuides,
  ...socialGuides,
  ...androidGuides,
  ...iosGuides,
  ...webGuides,
  ...softwareGuides,
  ...verticalGuides,
  ...aiGuides,
  ...trendGuides,
  ...contentGuides,
];

export function getDataGuideBySlug(slug: string): Guide | undefined {
  return DATA_GUIDES.find((g) => g.slug === slug);
}

/** Guides served by the dynamic route (excludes hand written static pages). */
export const DYNAMIC_GUIDES = DATA_GUIDES.filter((g) => !STATIC_GUIDE_SLUGS.has(g.slug));

export function guideToIndexEntry(g: Guide) {
  return {
    href: `/guides/${g.slug}`,
    title: g.h1,
    description: g.description,
    tag: g.tag,
  };
}
