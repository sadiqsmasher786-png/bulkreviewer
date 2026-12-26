import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Clock3, MessageCircle, Search, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "Technical SEO Checklist for Websites | Crawlability, Speed & Schema",
  description:
    "A practical technical SEO checklist for websites: crawlability, indexation, canonicals, sitemap, robots.txt, Core Web Vitals, mobile usability, structured data, and measurement.",
  keywords: [
    "technical seo checklist",
    "website seo audit",
    "crawlability seo",
    "indexation seo",
    "core web vitals",
    "schema markup seo",
    "sitemap robots.txt",
    "technical seo services",
  ],
  alternates: { canonical: "/guides/technical-seo-checklist" },
};

const SECTIONS = [
  {
    id: "crawl-index",
    title: "Crawlability and indexation",
    body: [
      "Before you chase rankings, make sure Google can find, crawl, and index the right pages. Technical SEO starts with access and control.",
      "Check that your robots.txt allows important pages, your XML sitemap lists canonical URLs, and your site returns clean status codes. Redirect chains, accidental noindex tags, and duplicate URL versions are common blockers.",
    ],
    bullets: [
      "Use HTTPS consistently and redirect http, www, and non-www variants to one canonical host.",
      "Submit an XML sitemap in Google Search Console and keep it limited to indexable, canonical pages.",
      "Fix 404s that matter, consolidate thin pages, and avoid parameter URLs unless they are intentional landing pages.",
      "Use canonicals correctly on paginated, filtered, and syndicated content so search engines index the right version.",
    ],
  },
  {
    id: "on-page",
    title: "On-page SEO fundamentals",
    body: ["On-page SEO helps search engines understand what each page is about and helps users decide whether to click."],
    bullets: [
      "Write unique title tags and meta descriptions that match search intent and include the primary keyword naturally.",
      "Use one clear H1 per page and structure content with descriptive H2 and H3 headings.",
      "Keep URLs short, readable, and keyword relevant where possible.",
      "Add descriptive alt text to images and use internal links to connect related services, guides, and proof pages.",
    ],
  },
  {
    id: "performance",
    title: "Speed, mobile, and Core Web Vitals",
    body: [
      "Page experience is part of SEO because slow, unstable, or hard to use pages lose rankings and conversions. Focus on the Core Web Vitals: LCP, INP, and CLS.",
      "Most local and ecommerce traffic starts on mobile, so test real templates on real devices rather than only desktop previews.",
    ],
    bullets: [
      "Compress images, use modern formats, and set explicit dimensions to prevent layout shift.",
      "Reduce render-blocking scripts and third-party tags on high-intent pages.",
      "Use caching, CDN delivery, and efficient hosting for static assets.",
      "Prioritize above-the-fold content and avoid heavy sliders or auto-playing media on landing pages.",
    ],
  },
  {
    id: "structured-data",
    title: "Structured data and rich results",
    body: [
      "Structured data does not directly boost rankings, but it helps search engines understand your business and can unlock richer results.",
      "For service businesses, the most useful schemas are usually Organization, Service, BreadcrumbList, FAQPage, and local business types where appropriate.",
    ],
    bullets: [
      "Add Organization and WebSite schema sitewide with accurate name, URL, logo, and contact details.",
      "Add Service schema on service pages with a clear name, description, provider, and offers where fixed-price packages exist.",
      "Use FAQ schema only when the page visibly answers those questions.",
      "Validate JSON-LD after every template change so markup stays accurate.",
    ],
  },
  {
    id: "content-authority",
    title: "Content, keywords, and authority",
    body: [
      "Technical SEO gets pages eligible. Content and authority decide whether they deserve to rank.",
      "Build pages around real search intent: service pages for commercial queries, guides for informational queries, and proof pages for trust signals.",
    ],
    bullets: [
      "Map keywords to specific pages instead of targeting the same term across multiple URLs.",
      "Publish helpful guides that answer follow-up questions and link naturally to service pages.",
      "Earn legitimate links through digital PR, partnerships, guest content, and useful tools.",
      "For local businesses, keep Google Business Profile, citations, reviews, and location pages aligned.",
    ],
  },
  {
    id: "measurement",
    title: "Measurement and iteration",
    body: [
      "SEO is ongoing. Track the metrics that connect to revenue: impressions, clicks, qualified leads, rankings for target keywords, and conversion rate by landing page.",
      "Review Search Console weekly, fix coverage issues quickly, and compare changes against a baseline before and after each sprint.",
    ],
    bullets: [
      "Monitor index coverage, canonical selections, and rich result errors in Search Console.",
      "Track keyword positions for money pages and track lead or checkout events in analytics.",
      "Prioritize fixes by impact: indexation blockers first, then conversion pages, then content expansion.",
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Technical SEO Checklist for Websites",
      description:
        "A practical technical SEO checklist covering crawlability, indexation, canonicals, sitemap, robots.txt, Core Web Vitals, mobile usability, structured data, and measurement.",
      author: { "@type": "Organization", name: "BulkReviewer" },
      publisher: { "@type": "Organization", name: "BulkReviewer" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: "Guides", item: "/guides" },
        { "@type": "ListItem", position: 3, name: "Technical SEO Checklist", item: "/guides/technical-seo-checklist" },
      ],
    },
  ],
};

export default function TechnicalSeoChecklistPage() {
  return (
    <div className="container-x py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-3xl">
        <nav className="flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-blue-600">Guides</Link>
          <span>/</span>
          <span className="font-semibold text-slate-800">Technical SEO</span>
        </nav>

        <div className="mt-8">
          <span className="badge badge-blue">Technical SEO guide</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Technical SEO checklist for websites
          </h1>
          <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> 9 min read</span>
            <span className="inline-flex items-center gap-1.5"><TrendingUp className="h-4 w-4" /> SEO</span>
            <span className="inline-flex items-center gap-1.5"><Search className="h-4 w-4" /> Checklist</span>
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Use this checklist to find the technical issues that quietly cap your rankings: crawl blockers, indexation
            problems, slow templates, weak schema, and missing measurement. It works for service sites, local businesses,
            blogs, and ecommerce stores.
          </p>
        </div>

        <div className="mt-12 space-y-12">
          {SECTIONS.map((section, i) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                {i + 1}. {section.title}
              </h2>
              {section.body.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-base leading-8 text-slate-600">{p}</p>
              ))}
              {section.bullets ? (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((b) => (
                    <li key={b.slice(0, 40)} className="flex items-start gap-3 text-base leading-7 text-slate-600">
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" />
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-blue-100 bg-blue-50 p-8">
          <h2 className="font-display text-2xl font-bold text-slate-950">Want a professional technical SEO audit?</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Our technical SEO audit covers robots, sitemaps, canonicals, structured data, page speed, mobile usability,
            and indexation blockers with a prioritized fix list. For local businesses, we also offer local SEO setup and
            growth retainers.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/services/technical-seo-audit" className="btn-primary">
              View SEO audit <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/services/local-seo-growth" className="btn-secondary">
              Explore local SEO
            </Link>
            <a
              href="https://wa.me/447424129299?text=Hi%2C%20I%20read%20your%20technical%20SEO%20checklist%20and%20want%20help%20with%20my%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
