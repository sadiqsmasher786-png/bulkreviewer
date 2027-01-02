export type GuideSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type GuideFaq = {
  q: string;
  a: string;
};

export type Guide = {
  /** URL slug under /guides/ */
  slug: string;
  /** Short badge label, e.g. "SEO", "App QA" */
  tag: string;
  /** Visible H1 */
  h1: string;
  /** Meta <title> */
  title: string;
  /** Meta description (~150 chars) */
  description: string;
  /** Comma separated meta keywords */
  keywords: string;
  /** Hero paragraph under the H1 */
  intro: string;
  readMinutes: number;
  /** e.g. "January 2027" */
  updated: string;
  /** ISO date for sitemap lastmod and Article schema. Falls back to DEFAULT_GUIDE_UPDATED_AT. */
  updatedAt?: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  /** Bottom CTA */
  ctaTitle: string;
  ctaText: string;
  /** Prefilled WhatsApp/Telegram message */
  ctaMessage: string;
  /** Optional internal links rendered above the CTA */
  related?: { href: string; label: string }[];
};
