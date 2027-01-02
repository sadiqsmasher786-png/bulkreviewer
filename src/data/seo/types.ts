import type { SeoFaq, SeoPage, SeoSection } from "../seo-pages";

export type { SeoFaq, SeoPage, SeoSection };

/* ------------------------------------------------------------------ */
/* Shared building blocks                                              */
/* ------------------------------------------------------------------ */

export type CtaTarget = {
  /** Catalog service slug under /services/<slug> */
  serviceSlug: string;
  label: string;
};

/* ------------------------------------------------------------------ */
/* Industry profiles (departments/verticals)                           */
/* ------------------------------------------------------------------ */

export type IndustryProfile = {
  /** URL slug, e.g. "restaurants" */
  slug: string;
  /** Short label, e.g. "Restaurant" */
  label: string;
  /** Plural audience phrase, e.g. "restaurants and cafes" */
  audience: string;
  /** One line pain statement used in intros */
  pain: string;
  /** 3 concrete pains this audience feels */
  pains: [string, string, string];
  /** Catalog website vertical slug (website-packages service) */
  websiteSlug: string;
  /** Service slugs (from SERVICES below) this industry pairs with */
  services: string[];
};

/* ------------------------------------------------------------------ */
/* Service profiles (departments)                                      */
/* ------------------------------------------------------------------ */

export type ServiceProfile = {
  /** URL slug used inside /solutions/<industry>/<service> */
  slug: string;
  /** Short name, e.g. "Google Review Growth" */
  name: string;
  /** Department label, e.g. "Review Growth" */
  dept: string;
  /** Catalog service slug for CTAs (/services/<slug>) */
  catalogSlug: string;
  /** One line description, 90 to 165 chars, doubles as meta description */
  blurb: string;
  /** Price anchor text, e.g. "From $300" or "Custom quote" */
  priceFrom: string;
  /** Core deliverables listed on solution pages */
  deliverables: string[];
  /** Templated FAQ answers keyed by topic; {industry} placeholder allowed */
  faqs: {
    cost: string;
    timeline: string;
    howToOrder: string;
    customize: string;
  };
};

/* ------------------------------------------------------------------ */
/* Matrix entries: industry x service combos                           */
/* ------------------------------------------------------------------ */

export type MatrixEntry = {
  industry: string;
  service: string;
  /** Unique angle sentence explaining the specific pain for this pair */
  angle: string;
  /** 3 bullets describing what the service does for this industry */
  bullets: [string, string, string];
};

/* ------------------------------------------------------------------ */
/* Glossary terms                                                      */
/* ------------------------------------------------------------------ */

export type GlossaryCategory =
  | "seo"
  | "local-seo"
  | "reviews"
  | "social-media"
  | "web-development"
  | "apps"
  | "marketing"
  | "analytics";

export type GlossaryTerm = {
  slug: string;
  term: string;
  category: GlossaryCategory;
  /** Definition, 90 to 165 chars; doubles as meta description */
  definition: string;
  /** Why it matters paragraph, 55 to 80 words */
  whyItMatters: string;
  /** How to apply it paragraph, 55 to 80 words */
  howToUse: string;
  /** 3 common mistakes bullets */
  mistakes: [string, string, string];
  /** Optional related term slugs for internal links */
  related?: string[];
};

/* ------------------------------------------------------------------ */
/* Answer (Q&A) pages                                                  */
/* ------------------------------------------------------------------ */

export type AnswerPageEntry = {
  slug: string;
  /** The question, used as H1 and FAQPage entity */
  question: string;
  /** Direct answer paragraph, 45 to 70 words */
  answer: string;
  /** Meta description override; if omitted, derived from answer */
  description?: string;
  sections: [SeoSection, SeoSection, SeoSection];
  faqs: [SeoFaq, SeoFaq, SeoFaq, SeoFaq];
  /** Catalog service slug for the CTA */
  ctaServiceSlug: string;
  ctaLabel?: string;
};

/* ------------------------------------------------------------------ */
/* Compare pages                                                       */
/* ------------------------------------------------------------------ */

export type ComparePageEntry = {
  slug: string;
  /** e.g. "Buying Google Reviews vs a Review Growth System" */
  h1: string;
  title: string;
  description: string;
  intro: string;
  /** Left side label, e.g. "Buy Google Reviews" */
  optionA: string;
  /** Right side label, e.g. "Review Growth System" */
  optionB: string;
  sections: [SeoSection, SeoSection, SeoSection];
  faqs: [SeoFaq, SeoFaq, SeoFaq, SeoFaq];
  verdict: string;
  ctaServiceSlug: string;
};

/* ------------------------------------------------------------------ */
/* Cost / pricing pages                                                */
/* ------------------------------------------------------------------ */

export type CostPageEntry = {
  slug: string;
  /** Subject, e.g. "Restaurant Website" */
  subject: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Price anchor, e.g. "From $350" */
  priceFrom: string;
  sections: [SeoSection, SeoSection, SeoSection];
  faqs: [SeoFaq, SeoFaq, SeoFaq, SeoFaq];
  ctaServiceSlug: string;
};

/* ------------------------------------------------------------------ */
/* Template pages                                                      */
/* ------------------------------------------------------------------ */

export type TemplatePageEntry = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Each section is a copy-paste template block or explanation */
  sections: [SeoSection, SeoSection, SeoSection];
  faqs: [SeoFaq, SeoFaq, SeoFaq, SeoFaq];
  /** Optional WhatsApp message prefilled on the CTA */
  whatsappMessage?: string;
};
