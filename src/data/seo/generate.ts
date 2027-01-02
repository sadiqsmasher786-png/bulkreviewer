import type { SeoFaq, SeoPage, SeoPageFamily, SeoSection } from "../seo-pages";
import { getIndustry, getService, INDUSTRIES, SERVICES } from "./profiles";
import type {
  AnswerPageEntry,
  ComparePageEntry,
  CostPageEntry,
  GlossaryTerm,
  MatrixEntry,
  ServiceProfile,
  TemplatePageEntry,
} from "./types";
import { GLOSSARY_TERMS_A } from "./glossary-a";
import { GLOSSARY_TERMS_B } from "./glossary-b";
import { GLOSSARY_TERMS_C } from "./glossary-c";
import { ANSWER_PAGES } from "./answers";
import { ANSWER_PAGES_B } from "./answers-b";
import { COMPARE_PAGES } from "./compare";
import { COST_PAGES } from "./cost";
import { TEMPLATE_PAGES } from "./templates";
import { MATRIX_ENTRIES } from "./matrix";

const UPDATED_AT = "2027-01-02T00:00:00.000Z";
const UPDATED_LABEL = "January 2027";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bulkreviewer.com";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function capFirst(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Clamp a meta description into the 90 to 165 char window at word boundaries. */
function fitDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 165 && clean.length >= 90) return clean;
  if (clean.length > 165) {
    const cut = clean.slice(0, 164);
    const lastSpace = cut.lastIndexOf(" ");
    const trimmed = (lastSpace > 90 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:]+$/, "");
    return `${trimmed}.`;
  }
  return `${clean} Message us on WhatsApp for a clear quote and timeline.`;
}

// The root layout appends " | BulkReviewer" (15 chars) to every title, so the
// stored title must stay <=55 chars for the rendered SERP title to stay <=70.
const MAX_TITLE_LENGTH = 55;

function fitTitle(text: string, fallback: string): string {
  const clean = (value: string) => {
    const trimmed = value.replace(/\s+/g, " ").trim();
    if (trimmed.length <= MAX_TITLE_LENGTH) return trimmed;
    const cut = trimmed.slice(0, MAX_TITLE_LENGTH);
    const lastSpace = cut.lastIndexOf(" ");
    return (lastSpace > 20 ? cut.slice(0, lastSpace) : cut)
      .replace(/[,:;&|]+$/, "")
      .replace(/(\s+(and|the|for|with|a|an|to|of|in|on|your))+$/i, "")
      .trim();
  };
  const primary = clean(text);
  if (primary.length >= 25) return primary;
  const alternate = clean(fallback);
  return alternate.length >= 25 ? alternate : primary;
}

function pageBase(input: {
  family: SeoPageFamily;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  linkedServiceSlugs: string[];
  sections: SeoSection[];
  faqs: SeoFaq[];
  related: { href: string; label: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaHref: string;
  ctaWhatsappMessage: string;
}): SeoPage {
  return {
    family: input.family,
    path: input.path,
    params: {},
    title: fitTitle(input.title, input.title),
    description: fitDescription(input.description),
    h1: input.h1,
    intro: input.intro,
    updatedAt: UPDATED_AT,
    updatedLabel: UPDATED_LABEL,
    linkedServiceSlugs: input.linkedServiceSlugs,
    sections: input.sections,
    faqs: input.faqs,
    related: input.related,
    ctaTitle: input.ctaTitle,
    ctaText: input.ctaText,
    ctaHref: input.ctaHref,
    ctaWhatsappMessage: input.ctaWhatsappMessage,
  };
}

function serviceCta(serviceSlug: string) {
  const service = getService(serviceSlug);
  return {
    href: `/services/${service?.catalogSlug ?? serviceSlug}`,
    label: service?.name ?? serviceSlug,
    whatsapp: `Hi BulkReviewer, I am interested in ${service?.name ?? serviceSlug}. Please share details.`,
  };
}

/* ------------------------------------------------------------------ */
/* Sibling internal links                                              */
/* ------------------------------------------------------------------ */

/** Pick `count` deterministic sibling entries spread across the family. */
function siblingLinks<T>(
  items: T[],
  index: number,
  href: (item: T) => string,
  label: (item: T) => string,
  count = 2,
): { href: string; label: string }[] {
  const self = href(items[index]);
  const out: { href: string; label: string }[] = [];
  for (let step = 1; out.length < count && step < items.length; step += 1) {
    const item = items[(index + step * 13) % items.length];
    const link = href(item);
    if (link === self) continue;
    out.push({ href: link, label: label(item) });
  }
  return out;
}

function shortLabel(text: string, max = 64): string {
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : text;
}

/* ------------------------------------------------------------------ */
/* Matrix: industry x service solution pages                           */
/* ------------------------------------------------------------------ */

function matrixPages(existingPaths: Set<string>): SeoPage[] {
  const pages: SeoPage[] = [];
  const liveMatrixPaths = new Set(MATRIX_ENTRIES.map((e) => `/solutions/${e.industry}/${e.service}`));
  for (const p of existingPaths) liveMatrixPaths.add(p);
  for (const entry of MATRIX_ENTRIES) {
    const industry = getIndustry(entry.industry);
    const service = getService(entry.service);
    if (!industry || !service) continue;

    const path = `/solutions/${industry.slug}/${service.slug}`;
    if (existingPaths.has(path)) continue;

    const cta = serviceCta(service.slug);
    const industryPlural = industry.audience;
    const serviceLower = service.name.toLowerCase();

    const title = `${service.name} for ${industry.label} Businesses`;
    const description = `${service.name} for ${industryPlural}. ${entry.angle} ${service.priceFrom} with WhatsApp support and clear deliverables.`;

    const faqs: SeoFaq[] = [
      {
        q: `How much does ${serviceLower} for ${industryPlural} cost?`,
        a: `${capFirst(service.faqs.cost)} For ${industryPlural}, we confirm scope on WhatsApp before work starts.`,
      },
      {
        q: `How long does ${serviceLower} for ${industryPlural} take?`,
        a: `${capFirst(service.faqs.timeline)} Timelines for ${industryPlural} are confirmed before work starts.`,
      },
      {
        q: `How do I order ${serviceLower} for my ${industry.label.toLowerCase()}?`,
        a: service.faqs.howToOrder,
      },
      {
        q: `Can ${serviceLower} be customized for ${industryPlural}?`,
        a: `${capFirst(service.faqs.customize)} For ${industryPlural} we adjust deliverables to your actual workflow.`,
      },
    ];

    const built = pageBase({
        family: "solution",
        path,
        title,
        description,
        h1: `${service.name} for ${industry.label} Businesses`,
        intro: `${industry.pain.charAt(0).toUpperCase() + industry.pain.slice(1)}. ${entry.angle} BulkReviewer provides ${serviceLower} built around how ${industryPlural} actually work.`,
        linkedServiceSlugs: [industry.websiteSlug, service.catalogSlug, "buy-google-reviews", "google-maps-setup", "local-seo-growth"],
        sections: [
          {
            heading: `Why ${industryPlural} need ${serviceLower}`,
            body: `${industry.pains[0]} ${industry.pains[1]} ${industry.pains[2]} ${service.blurb}`,
            bullets: entry.bullets,
          },
          {
            heading: `What ${service.name} includes`,
            body: `${service.blurb} Every engagement is scoped on WhatsApp before work starts so you know exactly what you get.`,
            bullets: service.deliverables.slice(0, 3),
          },
          {
            heading: `How it works for ${industryPlural}`,
            body: `Step 1: message us on WhatsApp or Telegram with your business name, location, and goals. Step 2: we confirm scope, pricing, and timeline in writing. Step 3: we deliver the work and share reports and assets on time. Step 4: we review results together and plan the next step.`,
          },
        ],
        faqs,
        related: [
          { href: "/solutions", label: "All solutions" },
          ...industry.services
            .filter((slug) => slug !== service.slug)
            .map((slug) => getService(slug))
            .filter((s): s is ServiceProfile => Boolean(s) && liveMatrixPaths.has(`/solutions/${industry.slug}/${s!.slug}`))
            .slice(0, 2)
            .map((s) => ({
              href: `/solutions/${industry.slug}/${s.slug}`,
              label: `${s.name} for ${industry.label}`,
            })),
          { href: `/services/${service.catalogSlug}`, label: `${service.name} packages` },
          { href: `/services/${industry.websiteSlug}`, label: `${industry.label} website package` },
          { href: "/google-reviews", label: "Google review growth packages" },
        ],
        ctaTitle: `Ready to grow your ${industry.label.toLowerCase()} business?`,
        ctaText: `${service.priceFrom}. Message us on WhatsApp to confirm scope and get started.`,
        ctaHref: cta.href,
        ctaWhatsappMessage: `Hi BulkReviewer, I run a ${industry.label.toLowerCase()} business and want help with ${serviceLower}.`,
      });
    built.params = { industry: industry.slug, service: service.slug };
    pages.push(built);
  }
  return pages;
}

/* ------------------------------------------------------------------ */
/* Glossary pages                                                      */
/* ------------------------------------------------------------------ */

const GLOSSARY_CATEGORY_LABEL: Record<string, string> = {
  seo: "SEO",
  "local-seo": "local SEO",
  reviews: "review growth",
  "social-media": "social media growth",
  "web-development": "web development",
  apps: "app development",
  marketing: "marketing",
  analytics: "analytics",
};

const GLOSSARY_CATEGORY_SERVICE: Record<string, string> = {
  seo: "seo-audit",
  "local-seo": "local-seo",
  reviews: "google-review-growth",
  "social-media": "social-growth",
  "web-development": "web-dev",
  apps: "app-dev",
  marketing: "copywriting",
  analytics: "seo-audit",
};

const GLOSSARY_TERMS: GlossaryTerm[] = [...GLOSSARY_TERMS_A, ...GLOSSARY_TERMS_B, ...GLOSSARY_TERMS_C];

function glossaryPages(): SeoPage[] {
  const pages: SeoPage[] = [];
  const allSlugs = new Set(GLOSSARY_TERMS.map((term) => term.slug));
  const seenSlugs = new Set<string>();
  const seenTerms = new Set<string>();
  for (const term of GLOSSARY_TERMS) {
    const termKey = term.term.trim().toLowerCase();
    if (seenSlugs.has(term.slug) || seenTerms.has(termKey)) continue;
    seenSlugs.add(term.slug);
    seenTerms.add(termKey);
    const catLabel = GLOSSARY_CATEGORY_LABEL[term.category] ?? term.category;
    const serviceSlug = GLOSSARY_CATEGORY_SERVICE[term.category] ?? "seo-audit";
    const cta = serviceCta(serviceSlug);

    const relatedLinks = (term.related ?? [])
      .filter((slug) => allSlugs.has(slug))
      .slice(0, 3)
      .map((slug) => {
        const rel = GLOSSARY_TERMS.find((t) => t.slug === slug);
        return { href: `/glossary/${slug}`, label: rel?.term ?? slug };
      });

    pages.push(
      pageBase({
        family: "glossary",
        path: `/glossary/${term.slug}`,
        title: `${term.term} Explained: Definition, Uses and Guide`,
        description: term.definition,
        h1: `${term.term} explained`,
        intro: `${term.definition} This guide covers what ${term.term} means in ${catLabel}, why it matters for your business, and how to put it into practice.`,
        linkedServiceSlugs: [serviceSlug],
        sections: [
          {
            heading: `What ${term.term} means`,
            body: `${term.definition} ${term.whyItMatters}`,
          },
          {
            heading: `How to use ${term.term}`,
            body: `${term.howToUse} For ${catLabel} work, the practical move is to review your current setup, fix the biggest gap first, and measure the change before scaling.`,
          },
          {
            heading: `Common ${term.term} mistakes`,
            body: `Most businesses get ${term.term} wrong in the same few ways. Avoid these and the rest of your ${catLabel} work gets easier.`,
            bullets: term.mistakes,
          },
        ],
        faqs: [
          { q: `What is ${term.term}?`, a: term.definition },
          { q: `Why does ${term.term} matter for my business?`, a: term.whyItMatters },
          { q: `How do I improve my ${term.term}?`, a: term.howToUse },
          { q: `Who can help me with ${term.term}?`, a: `BulkReviewer offers ${catLabel} services that cover ${term.term} as part of a clear package. Message us on WhatsApp to discuss your goals.` },
        ],
        related: [
          { href: "/glossary", label: "Full SEO glossary" },
          ...relatedLinks,
          { href: cta.href, label: `${GLOSSARY_CATEGORY_LABEL[term.category] ?? "SEO"} services` },
          { href: "/resources", label: "Guides and tools" },
        ].filter((item, index, arr) => arr.findIndex((x) => x.href === item.href) === index).slice(0, 4),
        ctaTitle: `Need help with ${term.term}?`,
        ctaText: `BulkReviewer handles ${catLabel} end to end. Message us on WhatsApp to see if we are a fit.`,
        ctaHref: cta.href,
        ctaWhatsappMessage: `Hi BulkReviewer, I have a question about ${term.term} for my business.`,
      }),
    );
  }
  return pages;
}

/* ------------------------------------------------------------------ */
/* Answer pages                                                        */
/* ------------------------------------------------------------------ */

const ALL_ANSWER_PAGES: AnswerPageEntry[] = [...ANSWER_PAGES, ...ANSWER_PAGES_B];

function answerPages(): SeoPage[] {
  const seenPaths = new Set<string>();
  const seenH1 = new Set<string>();
  const pages: SeoPage[] = [];
  const validEntries = ALL_ANSWER_PAGES.filter((entry) => {
    const path = `/answers/${entry.slug}`;
    if (seenPaths.has(path)) return false;
    seenPaths.add(path);
    return true;
  });
  for (const [index, entry] of validEntries.entries()) {
    const path = `/answers/${entry.slug}`;

    let h1 = entry.question;
    if (seenH1.has(h1.toLowerCase())) {
      h1 = `${entry.question} for your business`;
    }
    seenH1.add(h1.toLowerCase());

    let title = entry.question;
    if (title.length < 25) title = `${entry.question} | BulkReviewer`;

    const cta = serviceCta(entry.ctaServiceSlug);
    pages.push(
      pageBase({
        family: "answer",
        path,
        title,
        description: entry.description ?? entry.answer,
        h1,
        intro: entry.answer,
        linkedServiceSlugs: [entry.ctaServiceSlug],
        sections: [
          ...entry.sections,
          {
            heading: "What to do next",
            body: `The fastest way to act on this is to start small and measure. ${cta.label} packages give you a clear scope, fixed pricing, and WhatsApp support so you are never guessing. Message us with your goals and we will recommend the smallest package that fits.`,
          },
        ],
        faqs: [...entry.faqs],
        related: [
          { href: "/answers", label: "All questions and answers" },
          ...siblingLinks(
            validEntries,
            index,
            (item) => `/answers/${item.slug}`,
            (item) => shortLabel(item.question),
          ),
          { href: cta.href, label: `${cta.label} packages` },
          { href: "/resources", label: "Guides and tools" },
          { href: "/contact", label: "Contact us" },
        ],
        ctaTitle: entry.ctaLabel ?? `Get help with ${cta.label.toLowerCase()}`,
        ctaText: `Message us on WhatsApp or browse the packages to get started.`,
        ctaHref: cta.href,
        ctaWhatsappMessage: `Hi BulkReviewer, I have a question: ${entry.question}`,
      }),
    );
  }
  return pages;
}

/* ------------------------------------------------------------------ */
/* Compare pages                                                       */
/* ------------------------------------------------------------------ */

function comparePages(): SeoPage[] {
  return COMPARE_PAGES.map((entry: ComparePageEntry, index: number) => {
    const cta = serviceCta(entry.ctaServiceSlug);
    return pageBase({
      family: "compare",
      path: `/compare/${entry.slug}`,
      title: entry.title,
      description: entry.description,
      h1: entry.h1,
      intro: entry.intro,
      linkedServiceSlugs: [entry.ctaServiceSlug],
      sections: [
        ...entry.sections,
        { heading: "Our verdict", body: entry.verdict },
      ],
      faqs: [...entry.faqs],
      related: [
        { href: "/compare", label: "All comparisons" },
        ...siblingLinks(
          COMPARE_PAGES,
          index,
          (item) => `/compare/${item.slug}`,
          (item) => shortLabel(item.h1),
        ),
        { href: cta.href, label: `${cta.label} packages` },
        { href: "/services", label: "All services" },
        { href: "/resources", label: "Guides and tools" },
      ],
      ctaTitle: `Ready to choose ${cta.label.toLowerCase()}?`,
      ctaText: `Message us on WhatsApp and we will help you pick the right option for your business.`,
      ctaHref: cta.href,
      ctaWhatsappMessage: `Hi BulkReviewer, I read your comparison and want help choosing.`,
    });
  });
}

/* ------------------------------------------------------------------ */
/* Cost pages                                                          */
/* ------------------------------------------------------------------ */

function costPages(): SeoPage[] {
  const seenH1 = new Set<string>();
  return COST_PAGES.map((entry: CostPageEntry, index: number) => {
    const cta = serviceCta(entry.ctaServiceSlug);
    let h1 = entry.h1;
    if (seenH1.has(h1.toLowerCase())) {
      h1 = `${entry.h1.replace(/\?$/, "")} in 2027?`;
    }
    seenH1.add(h1.toLowerCase());
    return pageBase({
      family: "cost",
      path: `/cost/${entry.slug}`,
      title: entry.title,
      description: entry.description,
      h1,
      intro: entry.intro,
      linkedServiceSlugs: [entry.ctaServiceSlug],
      sections: [
        ...entry.sections,
        {
          heading: `How to budget for ${entry.subject.toLowerCase()}`,
          body: `A realistic budget for ${entry.subject.toLowerCase()} starts at ${entry.priceFrom.toLowerCase()} on BulkReviewer and scales with scope, locations, and timeline. Before you pay, ask what is included, what is excluded, and who owns the work after launch. Fixed price packages remove surprises. Message us on WhatsApp for a written quote before you commit.`,
        },
      ],
      faqs: [...entry.faqs],
      related: [
        { href: "/cost", label: "All pricing guides" },
        ...siblingLinks(
          COST_PAGES,
          index,
          (item) => `/cost/${item.slug}`,
          (item) => `${item.subject} cost`,
        ),
        { href: cta.href, label: `${cta.label} packages` },
        { href: "/services", label: "All services" },
        { href: "/contact", label: "Get a custom quote" },
      ],
      ctaTitle: `Get a clear quote for ${entry.subject.toLowerCase()}`,
      ctaText: `${entry.priceFrom}. Message us on WhatsApp and we will confirm scope and pricing before work starts.`,
      ctaHref: cta.href,
      ctaWhatsappMessage: `Hi BulkReviewer, I want a quote for ${entry.subject.toLowerCase()}.`,
    });
  });
}

/* ------------------------------------------------------------------ */
/* Template pages                                                      */
/* ------------------------------------------------------------------ */

function templatePages(): SeoPage[] {
  return TEMPLATE_PAGES.map((entry: TemplatePageEntry, index: number) => {
    return pageBase({
      family: "template",
      path: `/templates/${entry.slug}`,
      title: entry.title,
      description: entry.description,
      h1: entry.h1,
      intro: entry.intro,
      linkedServiceSlugs: [],
      sections: [...entry.sections],
      faqs: [...entry.faqs],
      related: [
        { href: "/templates", label: "All templates" },
        ...siblingLinks(
          TEMPLATE_PAGES,
          index,
          (item) => `/templates/${item.slug}`,
          (item) => shortLabel(item.h1.replace(/\s*\(copy and paste\)\s*/i, " ").trim()),
        ),
        { href: "/services", label: "Our services" },
        { href: "/resources", label: "Guides and tools" },
        { href: "/contact", label: "Contact us" },
      ],
      ctaTitle: "Want these templates customized for your business?",
      ctaText: "We can adapt any template to your brand, offers, and channels. Message us on WhatsApp.",
      ctaHref: "/contact",
      ctaWhatsappMessage: entry.whatsappMessage ?? "Hi BulkReviewer, I found your templates and want help customizing them for my business.",
    });
  });
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

let cached: SeoPage[] | null = null;

export function buildProgrammaticPages(existingPaths?: Set<string>): SeoPage[] {
  if (cached) return cached;
  const paths = existingPaths ?? new Set<string>();
  const pages = [
    ...matrixPages(paths),
    ...glossaryPages(),
    ...answerPages(),
    ...comparePages(),
    ...costPages(),
    ...templatePages(),
  ];
  cached = pages;
  return pages;
}

export { INDUSTRIES, SERVICES };
export const SITE_URL_FOR_SEO = SITE_URL;
